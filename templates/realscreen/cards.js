const { chromium } = require('playwright');
require('fs').mkdirSync('cards', { recursive: true });
const head = `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:1080px;overflow:hidden;font-family:'DM Sans',sans-serif}
.card{width:1920px;height:1080px;background:radial-gradient(circle at 30% 20%,#243260,#1a2744 70%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative}
.logo{font-family:'Playfair Display',serif;font-size:72px;font-weight:800;color:#e8b85a;letter-spacing:1px}
.logo span{color:#fff}
.big{font-family:'Playfair Display',serif;font-size:110px;font-weight:800;line-height:1.1;margin-top:30px}
.sub{font-size:46px;color:#f5ede0;margin-top:34px;font-weight:500}
.bar{width:160px;height:8px;background:#c8973a;border-radius:4px;margin:36px auto 0}
.tag{position:absolute;top:40px;right:48px;background:#c8973a;color:#1a2744;font-weight:800;font-size:26px;padding:10px 22px;border-radius:30px}
.row{display:flex;align-items:center;gap:60px;margin-top:70px}
.box{background:#fdf8f0;color:#1a2744;border-radius:28px;padding:40px 54px;font-size:46px;font-weight:800;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.box small{display:block;font-size:28px;font-weight:500;color:#6b7280;margin-top:8px}
.arrow{font-size:90px;color:#e8b85a;font-weight:800}
.x{position:relative;opacity:.55}
.x:after{content:'';position:absolute;left:-20px;right:-20px;top:50%;height:12px;background:#dc2626;transform:rotate(-14deg);border-radius:6px}
.price{display:flex;gap:50px;margin-top:60px}
.pc{background:#fdf8f0;color:#1a2744;border-radius:30px;padding:46px 60px;width:620px;text-align:left;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.pc h3{font-size:34px;color:#c8973a;font-weight:800;text-transform:uppercase;letter-spacing:2px}
.pc .n{font-family:'Playfair Display',serif;font-size:84px;font-weight:800;margin-top:10px}
.pc p{font-size:32px;color:#2c2c2c;margin-top:8px}
.note{font-size:32px;color:#f5ede0;margin-top:46px}
.wa{display:inline-flex;align-items:center;gap:30px;background:#25D366;color:#fff;border-radius:80px;padding:34px 70px;font-size:84px;font-weight:800;margin-top:50px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.wa svg{width:90px;height:90px}
.cap{position:absolute;left:0;right:0;bottom:0;height:170px;background:rgba(26,39,68,.94);border-top:6px solid #c8973a;display:flex;align-items:center;justify-content:center;color:#fff;font-size:68px;font-weight:800;letter-spacing:.5px}
.ov{background:transparent}
</style>`;
const waIcon = `<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>`;
const cards = {
 s1: `<div class="card"><div class="logo">ReportCard <span>AI</span></div><div class="big">Progress reports<br>due Friday?</div><div class="bar"></div></div>`,
 s2: `<div class="card"><div class="logo">ReportCard <span>AI</span></div><div class="big">Short notes in.<br>Parent report out.</div><div class="sub">English &nbsp;·&nbsp; 中文 &nbsp;·&nbsp; or both</div></div>`,
 s8: `<div class="card"><div class="big" style="font-size:84px">Your notes stay private</div>
   <div class="row"><div class="box">Your browser<small>notes typed here</small></div><div class="arrow">→</div><div class="box">Anthropic AI<small>writes the report</small></div></div>
   <div class="row" style="margin-top:50px"><div class="box x">Our server<small>not used</small></div></div>
   <div class="cap">Sent straight to the AI. Not stored by us.</div></div>`,
 s9: `<div class="card"><div class="big" style="font-size:84px">Simple pricing</div>
   <div class="price"><div class="pc"><h3>Free plan</h3><div class="n">5 reports</div><p>every month</p></div>
   <div class="pc"><h3>Paid plan</h3><div class="n">SGD $39</div><p>a month</p></div></div>
   <div class="note">AI use is billed by Anthropic to you (pay as you go). Needs your own Anthropic AI account.</div></div>`,
 s10:`<div class="card"><div class="logo">ReportCard <span>AI</span></div><div class="big" style="font-size:90px">WhatsApp us to get it</div>
   <div class="wa">${waIcon}+65 8840 2273</div><div class="sub">We'll send you ReportCard AI</div></div>`,
};
const caps = {
 c3:'Step 1: student info.', c4:'Step 2: score, attendance, two short notes.', c4b:'First names only.',
 c5:'Step 3: add your key, pick a language, Generate.', c6:'Full sentences, in English and Chinese.', c7:'Step 4: WhatsApp or PDF.',
 c1:'Writing them all can take hours.', c2:'English, Chinese, or both.'
};
(async()=>{
 const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1920,height:1080}});
 for (const [k,v] of Object.entries(cards)) { await p.setContent(head+v,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready); await p.screenshot({path:`cards/${k}.png`}); }
 for (const [k,v] of Object.entries(caps)) { await p.setContent(head+`<body class="ov"><div class="cap">${v}</div></body>`,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready); await p.screenshot({path:`cards/${k}.png`,omitBackground:true}); }
 await b.close();
})();
