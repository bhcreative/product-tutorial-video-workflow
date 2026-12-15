import json, subprocess, os
os.makedirs('build', exist_ok=True)
B=[0,5.1,12.8,21.4,34.1,42.2,47.3,53.2,59.6,65.9,73.75]
names=['s1','s2','s3','s4','s5','s6','s7','s8','s9','s10']
caps={'s1':[('c1',2.3,None)],'s3':[('c3',0,None)],'s4':[('c4',0,8.6),('c4b',8.6,None)],
      's5':[('c5',0,None)],'s6':[('c6',0,None)],'s7':[('c7',0,None)]}
enc=['-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r','30']
def run(a): subprocess.run(['ffmpeg','-loglevel','error','-y']+a,check=True)
for i,n in enumerate(names):
    T=round(B[i+1]-B[i],3); out=f'build/{n}.mp4'
    if os.path.isdir(n):
        log=json.load(open(f'{n}/frames.json')); ts=[t for _,t in log]
        rec=ts[-1]-ts[0]+0.05; k=min(1.0,(T-0.4)/rec)  # speed up if too long, keep 0.4s hold min
        lines=[]
        for j,(idx,t) in enumerate(log):
            d=((ts[j+1]-t) if j+1<len(log) else 0.05)*k
            lines.append(f"file '{os.path.abspath(n)}/{idx:05d}.jpg'\nduration {d:.4f}")
        lines.append(f"file '{os.path.abspath(n)}/{log[-1][0]:05d}.jpg'")
        open(f'build/{n}.txt','w').write('\n'.join(lines)+'\n')
        inp=['-f','concat','-safe','0','-i',f'build/{n}.txt']
        base='[0:v]fps=30,tpad=stop_mode=clone:stop_duration=10,trim=duration=%s,setpts=PTS-STARTPTS[b]'%T
        print(n,'rec',round(rec,2),'target',T,'speed',round(1/k,2))
    else:
        inp=['-loop','1','-framerate','30','-i',f'cards/{n}.png']
        base='[0:v]trim=duration=%s,setpts=PTS-STARTPTS,fade=in:st=0:d=0.3[b]'%T
    fc=[base]; last='b'; extra=[]
    for m,(c,st,en) in enumerate(caps.get(n,[])):
        extra+=['-loop','1','-framerate','30','-i',f'cards/{c}.png']
        en=en if en is not None else T
        fc.append(f"[{last}][{m+1}:v]overlay=0:0:enable='between(t,{st},{en})':shortest=1[o{m}]"); last=f'o{m}'
    run(inp+extra+['-filter_complex',';'.join(fc),'-map',f'[{last}]','-t',str(T)]+enc+[out])
open('build/all.txt','w').write(''.join(f"file '{os.path.abspath('build/'+n+'.mp4')}'\n" for n in names))
run(['-f','concat','-safe','0','-i','build/all.txt','-i','narration.mp3','-filter_complex','[1:a]apad,afade=t=out:st=72.6:d=1[a]',
     '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t','73.75','-movflags','+faststart','build/final.mp4'])
