import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = '/downloads/qa';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const FORCE = `
  .reveal{opacity:1!important;transform:none!important}
  .dg-node,.dg-edge__label,.dg-wan{opacity:1!important;transform:none!important}
  .dg-edge{opacity:1!important;animation:none!important;stroke-dasharray:0!important}
  .dg-edge--backup{stroke-dasharray:4 5!important}
  .hdr{position:static!important}
`;
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'] });
const errors = [];
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));

for (const vp of [{ n: '1440', w: 1440, h: 900 }, { n: '390', w: 390, h: 844, mobile: true }]) {
  await page.setViewport({ width: vp.w, height: vp.h, deviceScaleFactor: 1, isMobile: !!vp.mobile, hasTouch: !!vp.mobile });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: FORCE });
  await new Promise((r) => setTimeout(r, 400));
  const m = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
  console.log(vp.n, JSON.stringify(m), m.w > m.c + 1 ? 'OVERFLOW' : 'ok');
  await page.screenshot({ path: `${OUT}/full-${vp.n}.png`, fullPage: true });
  for (const sel of ['#stack', '#experience', '#capabilities', '#credentials', '#contact']) {
    const el = await page.$(sel);
    if (!el) continue;
    await el.screenshot({ path: `${OUT}/${sel.slice(1)}-${vp.n}.png` });
  }
}
console.log('errors:', errors.length ? errors.slice(0, 6) : 'none');
await browser.close();
