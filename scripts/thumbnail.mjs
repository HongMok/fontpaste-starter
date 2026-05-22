import puppeteer from 'puppeteer-core';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '..', 'screenshots');

async function main() {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args: ['--no-proxy-server'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 240, height: 240, deviceScaleFactor: 2 });

  await page.setContent(`
    <html>
    <head>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          width: 240px;
          height: 240px;
          background: #6366f1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          border-radius: 48px;
          overflow: hidden;
        }
        .letter {
          font-size: 100px;
          font-weight: 800;
          color: white;
          line-height: 1;
          margin-bottom: 4px;
        }
        .cursive {
          font-size: 28px;
          color: rgba(255,255,255,0.85);
          letter-spacing: 1px;
        }
      </style>
    </head>
    <body>
      <div class="letter">𝐅</div>
      <div class="cursive">𝒫𝒶𝓈𝓉𝑒</div>
    </body>
    </html>
  `, { waitUntil: 'networkidle0' });

  await page.screenshot({
    path: path.join(outputDir, 'thumbnail-240.png'),
    fullPage: false,
  });
  console.log('✓ Thumbnail generated: thumbnail-240.png (480x480 @2x)');

  await browser.close();
}

main().catch(console.error);
