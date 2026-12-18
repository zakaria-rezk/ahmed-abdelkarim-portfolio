import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('https://ahmed-abdelkarim-portfolio.vercel.app/', { waitUntil: 'networkidle0' });
await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
await new Promise(r => setTimeout(r, 1500));
await p.evaluate(() => { const el = document.querySelector('.dg'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40); });
await new Promise(r => setTimeout(r, 2500));
const info = await p.evaluate(() => {
  const e = document.querySelector('.dg__desktop .dg-edge');
  const bb = e.getBBox();
  return { bbox: [bb.x, bb.y, bb.width, bb.height], totalLength: e.getTotalLength(), cs: getComputedStyle(e).strokeDasharray, attr: e.getAttribute('pathLength') };
});
console.log(info);
await p.evaluate(() => {
  document.querySelectorAll('.dg-edge').forEach((e) => { e.style.strokeDasharray = 'none'; e.style.strokeDashoffset = '0'; e.style.stroke = 'rgba(255,255,255,0.6)'; });
});
await new Promise(r => setTimeout(r, 300));
const dg = await p.$('.dg__desktop');
await dg.screenshot({ path: '/downloads/live/dbg-nodash.png' });
await b.close();
