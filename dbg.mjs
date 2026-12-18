import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.fonts.ready);
await p.evaluate(() => document.querySelector('#stack').scrollIntoView());
await new Promise(r => setTimeout(r, 2200));
const out = await p.evaluate(() => {
  const dg = document.querySelector('.dg');
  const node = dg.querySelector('.dg__desktop .dg-node');
  const edge = dg.querySelector('.dg__desktop .dg-edge');
  const cs = (el) => getComputedStyle(el);
  return {
    dgClass: dg.className,
    nodeOpacity: cs(node).opacity,
    nodeTransform: cs(node).transform,
    edgeOpacity: cs(edge).opacity,
    edgeDash: cs(edge).strokeDasharray,
    edgeStroke: cs(edge).stroke,
    desktopDisplay: cs(dg.querySelector('.dg__desktop')).display,
    mobileDisplay: cs(dg.querySelector('.dg__mobile')).display,
    svgBox: JSON.stringify(dg.querySelector('.dg__desktop').getBoundingClientRect()),
  };
});
console.log(out);
await p.screenshot({ path: '/downloads/qa/dbg-stack.png' });
await b.close();
