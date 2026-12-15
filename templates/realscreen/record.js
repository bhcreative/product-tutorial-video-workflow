const { chromium } = require('playwright');
const fs = require('fs');
const URL = 'https://www.indesignmarketingservices.com/Tools/reportcardai/trial/';
const EN = `Dear Parents/Guardians,

Chloe has had a strong Term 4 in English, scoring 96 (A) in her Year End Exam. She attended every lesson and always handed in her homework on time.

Chloe writes with a wide vocabulary and reads with care. Her essays are well planned, and she takes part actively in class discussions.

Our next goal is to help Chloe express her ideas more clearly and simply, so that her strong ideas reach the reader with ease. We will practise short, focused paragraphs in the coming term.

Thank you for your continued support. We look forward to seeing Chloe grow even further.

Yours sincerely,
English Tutor`;
const ZH = `亲爱的家长：

Chloe 本学期英文表现优秀，年终考试取得 96 分（A）。她全勤出席，并按时完成所有作业。

Chloe 的词汇量丰富，阅读认真细致。她的作文结构清晰，在课堂讨论中也积极参与。

我们下一步的目标，是帮助 Chloe 把想法表达得更清楚、更简洁，让读者更容易理解她的好想法。下学期我们会练习写简短而有重点的段落。

感谢您一直以来的支持，期待 Chloe 继续进步。

此致
英文导师`;

async function cursorTo(p, sel, opts = {}) {
  await p.evaluate(async ({ sel, click }) => {
    const el = document.querySelector(sel); if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    await new Promise(r => setTimeout(r, 650));
    const r = el.getBoundingClientRect();
    const c = document.getElementById('__cur');
    c.style.left = (r.left + Math.min(r.width / 2, 120)) + 'px';
    c.style.top = (r.top + r.height / 2) + 'px';
    await new Promise(r => setTimeout(r, 600));
    if (click) { c.classList.add('tap'); await new Promise(r => setTimeout(r, 250)); c.classList.remove('tap'); }
  }, { sel, click: !!opts.click });
}

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'https://www.indesignmarketingservices.com' });
  const p = await ctx.newPage();
  await p.route(URL, r => r.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync('app.html') }));
  await p.route('https://api.anthropic.com/**', async r => {
    await new Promise(res => setTimeout(res, 2200));
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({ content: [{ type: 'text', text: EN + '\n---DIVIDER---\n' + ZH }], stop_reason: 'end_turn' }) });
  });
  await p.goto(URL, { waitUntil: 'networkidle' });
  await p.evaluate(() => {
    const s = document.createElement('style');
    s.textContent = `html{zoom:1.92}#__cur{zoom:0.5208;position:fixed;z-index:99999;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;background:rgba(212,160,23,.55);border:6px solid #1e2a4a;pointer-events:none;transition:left .55s ease,top .55s ease,transform .2s}#__cur.tap{transform:scale(.6)}
    #__tag{position:fixed;z-index:99998;top:78px;right:12px;background:#1e2a4a;color:#fff;font:600 13px DM Sans,sans-serif;padding:5px 10px;border-radius:6px;opacity:.9}`;
    document.head.appendChild(s);
    const c = document.createElement('div'); c.id = '__cur'; c.style.left = '960px'; c.style.top = '576px'; document.body.appendChild(c);
    const t = document.createElement('div'); t.id = '__tag'; t.textContent = 'Sample data'; document.body.appendChild(t);
  });
  const cdp = await ctx.newCDPSession(p);
  let dir = null, t0 = 0, n = 0, log = [];
  cdp.on('Page.screencastFrame', async f => {
    if (dir) { const ts = f.metadata.timestamp; fs.writeFileSync(`${dir}/${String(n).padStart(5,'0')}.jpg`, Buffer.from(f.data, 'base64')); log.push([n, ts]); n++; }
    try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  async function scene(name, fn) {
    fs.rmSync(name, { recursive: true, force: true }); fs.mkdirSync(name);
    n = 0; log = []; dir = name;
    await p.evaluate(() => { const c = document.getElementById('__cur'); c.style.left = (parseFloat(c.style.left) + 1) + 'px'; });
    await p.waitForTimeout(300);
    await fn();
    await p.waitForTimeout(500);
    dir = null;
    fs.writeFileSync(`${name}/frames.json`, JSON.stringify(log));
  }
  // Step 1
  await scene('s3', async () => {
    await p.evaluate(() => window.scrollTo({ top: 0 }));
    await cursorTo(p, '#student-name', { click: true });
    await p.type('#student-name', 'Chloe', { delay: 110 });
    await cursorTo(p, '#subject', { click: true }); await p.selectOption('#subject', 'English');
    await cursorTo(p, '#level', { click: true }); await p.selectOption('#level', 'Secondary 3');
    await cursorTo(p, '#period', { click: true }); await p.type('#period', 'Term 4 2026', { delay: 80 });
  });
  // Step 2
  await scene('s4', async () => {
    await cursorTo(p, '#test-name', { click: true }); await p.type('#test-name', 'Year End Exam', { delay: 50 });
    await cursorTo(p, '#score', { click: true }); await p.type('#score', '96', { delay: 120 });
    await cursorTo(p, '#grade', { click: true }); await p.type('#grade', 'A', { delay: 120 });
    await cursorTo(p, '#attendance', { click: true }); await p.selectOption('#attendance', { index: 1 });
    await cursorTo(p, '#homework', { click: true }); await p.selectOption('#homework', { index: 1 });
    await cursorTo(p, '#strengths', { click: true }); await p.type('#strengths', 'Wide vocabulary, careful reader, well-planned essays.', { delay: 28 });
    await cursorTo(p, '#weaknesses', { click: true }); await p.type('#weaknesses', 'Express ideas more clearly and simply.', { delay: 32 });
  });
  // Step 3
  await scene('s5', async () => {
    await cursorTo(p, '#api-key', { click: true }); await p.type('#api-key', 'sk-ant-demo-key-not-real-000', { delay: 25 });
    await cursorTo(p, '#lang-both', { click: true }); await p.click('#lang-both');
    await p.waitForTimeout(500);
    await cursorTo(p, '#generate-btn', { click: true }); await p.click('#generate-btn');
    await p.waitForTimeout(1600);
  });
  // Result
  await scene('s6', async () => {
    await p.waitForSelector('#report-section', { state: 'visible', timeout: 15000 });
    await p.waitForTimeout(1200);
    await p.evaluate(() => window.scrollTo({ top: 500, behavior: 'smooth' })); await p.waitForTimeout(1500);
    await p.evaluate(() => window.scrollTo({ top: 1728, behavior: 'smooth' })); await p.waitForTimeout(1800);
  });
  // Step 4
  await scene('s7', async () => {
    await cursorTo(p, '.btn-whatsapp'); await p.waitForTimeout(300);
    await cursorTo(p, '.btn-whatsapp', { click: true }); await p.click('.btn-whatsapp');
    await p.waitForTimeout(1800);
    await cursorTo(p, '.btn-pdf'); await p.waitForTimeout(1200);
  });
  await cdp.send('Page.stopScreencast');
  await p.screenshot({ path: 'final-state.png' });
  await b.close();
})();
