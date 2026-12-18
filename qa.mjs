import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = '/downloads/qa';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

// og image
const og = await browser.newPage();
await og.setViewport({ width: 1200, height: 630 });
await og.goto('file:///tmp/pf/og.html', { waitUntil: 'networkidle0' });
await og.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 300));
await og.screenshot({ path: '/tmp/pf/public/og.png' });
console.log('og written');

const errors = [];
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));

for (const vp of [{ n: '1440', w: 1440, h: 900 }, { n: '390', w: 390, h: 844, mobile: true }]) {
  await page.setViewport({ width: vp.w, height: vp.h, deviceScaleFactor: 1, isMobile: !!vp.mobile, hasTouch: !!vp.mobile });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.5);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 1400));
  const m = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }));
  console.log(vp.n, JSON.stringify(m), m.scrollW > m.clientW + 1 ? 'OVERFLOW' : 'ok');
  await page.screenshot({ path: `${OUT}/full-${vp.n}.png`, fullPage: true });

  await page.addStyleTag({ content: '.hdr{position:static!important}' });
  for (const sel of ['#stack', '#experience', '#credentials', '#contact']) {
    const el = await page.$(sel);
    if (!el) continue;
    await el.evaluate((n) => n.scrollIntoView({ block: 'start' }));
    await new Promise((r) => setTimeout(r, 1700));
    await el.screenshot({ path: `${OUT}/${sel.slice(1)}-${vp.n}.png` });
  }
  await page.reload({ waitUntil: 'networkidle0' });
}

console.log('console errors:', errors.length ? errors.slice(0, 8) : 'none');
await browser.close();
