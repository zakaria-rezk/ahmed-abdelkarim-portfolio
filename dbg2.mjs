import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('https://ahmed-abdelkarim-portfolio.vercel.app/', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.fonts.ready);
await new Promise(r => setTimeout(r, 800));
await p.evaluate(() => document.querySelector('#stack').scrollIntoView());
await new Promise(r => setTimeout(r, 3000));
console.log(await p.evaluate(() => {
  const dg = document.querySelector('.dg');
  const edge = dg.querySelector('.dg__desktop .dg-edge');
  const node = dg.querySelector('.dg__desktop .dg-node');
  const cs = getComputedStyle(edge);
  return { cls: dg.className, edgeOpacity: cs.opacity, dash: cs.strokeDasharray, anim: cs.animationName + ' ' + cs.animationPlayState, nodeOpacity: getComputedStyle(node).opacity };
}));
await b.close();
