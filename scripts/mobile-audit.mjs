import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '..', 'mobile-audit');
fs.mkdirSync(outputDir, { recursive: true });

const CHROME = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const BASE = process.env.BASE_URL || 'http://localhost:3000';

const IPHONE_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const PIXEL_UA =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';

const viewports = [
  {
    name: 'iphone',
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    ua: IPHONE_UA,
  },
  {
    name: 'pixel',
    width: 412,
    height: 915,
    deviceScaleFactor: 2.625,
    isMobile: true,
    hasTouch: true,
    ua: PIXEL_UA,
  },
  {
    name: 'desktop',
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
    ua: null,
  },
];

const pages = [
  { slug: 'home', url: `${BASE}/` },
  { slug: 'discord', url: `${BASE}/discord-font-generator` },
  { slug: 'instagram', url: `${BASE}/instagram-font-generator` },
];

const issues = [];

async function shoot(browser, vp, pg) {
  const page = await browser.newPage();
  if (vp.ua) await page.setUserAgent(vp.ua);
  await page.setViewport({
    width: vp.width,
    height: vp.height,
    deviceScaleFactor: vp.deviceScaleFactor,
    isMobile: vp.isMobile,
    hasTouch: vp.hasTouch,
  });

  let typed = false;
  let err = null;
  try {
    await page.goto(pg.url, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 1000));

    // Try to find input
    const selectors = ['#input-text', 'textarea', 'input[type="text"]', 'input:not([type])'];
    for (const sel of selectors) {
      const el = await page.$(sel);
      if (el) {
        try {
          await el.click({ clickCount: 3 });
          await el.type('Hello World', { delay: 10 });
          typed = true;
          break;
        } catch (e) {
          // try next
        }
      }
    }
    await new Promise(r => setTimeout(r, 500));

    // Check horizontal scroll
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
    }));
    if (overflow.scrollWidth > overflow.clientWidth + 1) {
      issues.push(
        `${vp.name}-${pg.slug}: horizontal scroll (scrollW=${overflow.scrollWidth}, clientW=${overflow.clientWidth})`,
      );
    }

    const outPath = path.join(outputDir, `${vp.name}-${pg.slug}.png`);
    await page.screenshot({ path: outPath, fullPage: true });
    console.log(`OK ${vp.name}-${pg.slug} typed=${typed} -> ${outPath}`);
  } catch (e) {
    err = e.message;
    console.log(`FAIL ${vp.name}-${pg.slug}: ${err}`);
    issues.push(`${vp.name}-${pg.slug}: ${err}`);
  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: CHROME,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--no-proxy-server'],
  });

  for (const vp of viewports) {
    for (const pg of pages) {
      await shoot(browser, vp, pg);
    }
  }

  await browser.close();
  console.log('\n=== ISSUES ===');
  issues.forEach(i => console.log(' - ' + i));
}

main().catch(e => {
  console.error('FATAL', e);
  process.exit(1);
});
