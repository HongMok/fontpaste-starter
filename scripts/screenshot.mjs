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

  // === Image 1: Hero Banner with brand message ===
  // Create a custom HTML page with dark background showcasing font effects
  await page.setViewport({ width: 1270, height: 760, deviceScaleFactor: 2 });
  await page.setContent(`
    <html>
    <head>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          width: 1270px;
          height: 760px;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          color: white;
          padding: 60px;
        }
        .logo {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 40px;
          opacity: 0.9;
          letter-spacing: -0.5px;
        }
        .tagline {
          font-size: 42px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 50px;
          line-height: 1.3;
        }
        .font-showcase {
          display: flex;
          flex-direction: column;
          gap: 18px;
          align-items: center;
        }
        .font-row {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .font-label {
          font-size: 14px;
          color: rgba(255,255,255,0.5);
          width: 100px;
          text-align: right;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .font-text {
          font-size: 32px;
          color: rgba(255,255,255,0.95);
          background: rgba(255,255,255,0.08);
          padding: 10px 24px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .cta {
          margin-top: 40px;
          font-size: 16px;
          color: rgba(255,255,255,0.6);
        }
        .cta span {
          color: #a5b4fc;
          font-weight: 600;
        }
      </style>
    </head>
    <body>
      <div class="logo">FontPaste</div>
      <div class="tagline">Transform Your Text Into<br/>Beautiful Unicode Fonts</div>
      <div class="font-showcase">
        <div class="font-row">
          <span class="font-label">Cursive</span>
          <span class="font-text">𝒯𝓎𝓅𝑒 𝒶𝓃𝓎𝓉𝒽𝒾𝓃𝑔, 𝒸𝑜𝓅𝓎 𝒾𝓃𝓈𝓉𝒶𝓃𝓉𝓁𝓎</span>
        </div>
        <div class="font-row">
          <span class="font-label">Gothic</span>
          <span class="font-text">𝔗𝔶𝔭𝔢 𝔞𝔫𝔶𝔱𝔥𝔦𝔫𝔤, 𝔠𝔬𝔭𝔶 𝔦𝔫𝔰𝔱𝔞𝔫𝔱𝔩𝔶</span>
        </div>
        <div class="font-row">
          <span class="font-label">Bold</span>
          <span class="font-text">𝗧𝘆𝗽𝗲 𝗮𝗻𝘆𝘁𝗵𝗶𝗻𝗴, 𝗰𝗼𝗽𝘆 𝗶𝗻𝘀𝘁𝗮𝗻𝘁𝗹𝘆</span>
        </div>
        <div class="font-row">
          <span class="font-label">Bubble</span>
          <span class="font-text">Ⓣⓨⓟⓔ ⓐⓝⓨⓣⓗⓘⓝⓖ, ⓒⓞⓟⓨ ⓘⓝⓢⓣⓐⓝⓣⓛⓨ</span>
        </div>
      </div>
      <div class="cta">Free online tool — <span>fontpaste.net</span></div>
    </body>
    </html>
  `, { waitUntil: 'networkidle0' });
  await page.screenshot({
    path: path.join(outputDir, '01-hero-banner.png'),
    fullPage: false,
  });
  console.log('✓ Image 1: Hero banner with font showcase');

  // === Image 2: Product in action — focused on results ===
  await page.goto('http://localhost:3099', { waitUntil: 'networkidle0' });
  await page.type('#input-text', 'Your brand deserves better fonts');
  await new Promise(r => setTimeout(r, 500));
  // Clip to just the input + first few results, skip the nav
  const inputBox = await page.$('#input-text');
  const inputRect = await inputBox.boundingBox();
  await page.screenshot({
    path: path.join(outputDir, '02-product-in-action.png'),
    clip: {
      x: 0,
      y: Math.max(0, inputRect.y - 30),
      width: 1270,
      height: 760,
    },
  });
  console.log('✓ Image 2: Product in action (focused crop)');

  // === Image 3: Copy interaction — show "Copied!" state ===
  await page.setViewport({ width: 1270, height: 760, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3099', { waitUntil: 'networkidle0' });
  await page.type('#input-text', 'Hello Instagram');
  await new Promise(r => setTimeout(r, 300));
  // Click the first copy button
  const copyButtons = await page.$$('button');
  for (const btn of copyButtons) {
    const text = await btn.evaluate(el => el.textContent);
    if (text.trim() === 'Copy') {
      await btn.click();
      break;
    }
  }
  await new Promise(r => setTimeout(r, 300));
  // Crop to show the copied state
  await page.screenshot({
    path: path.join(outputDir, '03-copy-interaction.png'),
    clip: {
      x: 0,
      y: Math.max(0, inputRect.y - 30),
      width: 1270,
      height: 760,
    },
  });
  console.log('✓ Image 3: Copy interaction with Copied! state');

  // === Image 4: Multiple styles showcase (full page scroll capture) ===
  await page.setViewport({ width: 1270, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3099', { waitUntil: 'networkidle0' });
  await page.type('#input-text', 'Stand out on social media');
  await new Promise(r => setTimeout(r, 500));
  // Scroll to show middle section with many styles
  await page.evaluate(() => window.scrollTo(0, 350));
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({
    path: path.join(outputDir, '04-all-styles.png'),
    clip: { x: 0, y: 0, width: 1270, height: 760 },
  });
  console.log('✓ Image 4: Multiple styles showcase');

  await browser.close();
  console.log(`\nAll optimized screenshots saved to: ${outputDir}`);
}

main().catch(console.error);
