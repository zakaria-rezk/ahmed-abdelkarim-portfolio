import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const BASE = 'https://ahmed-abdelkarim-portfolio.vercel.app';
const OUT = '/downloads/live';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'] });
const errors = [];
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
for (const vp of [{ n: '1440', w: 1440, h: 900 }, { n: '390', w: 390, h: 844, mobile: true }]) {
  await page.setViewport({ width: vp.w, height: vp.h, deviceScaleFactor: 1, isMobile: !!vp.mobile, hasTouch: !!vp.mobile });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  await new Promise(r => setTimeout(r, 2200));
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.4);
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 140)); }
  });
  await new Promise(r => setTimeout(r, 2600));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1200));
  const m = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
  console.log(vp.n, JSON.stringify(m), m.w > m.c + 1 ? 'OVERFLOW' : 'ok');
  await page.screenshot({ path: `${OUT}/full-${vp.n}.png`, fullPage: true });
  for (const sel of ['#stack', '#experience', '#contact']) {
    const el = await page.$(sel);
    if (!el) continue;
    await el.evaluate(n => n.scrollIntoView({ block: 'start' }));
    await new Promise(r => setTimeout(r, 2600));
    await el.screenshot({ path: `${OUT}/${sel.slice(1)}-${vp.n}.png` });
  }
}
console.log('errors:', errors.length ? errors.slice(0, 5) : 'none');
await browser.close();
