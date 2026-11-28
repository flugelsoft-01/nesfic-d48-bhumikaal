#!/usr/bin/env node

/**
 * Autonomous Gemini Pro Image Generation Bot using Chrome DevTools Protocol & Puppeteer
 * Saves 16:9 widescreen technological infographics into docs/infographics/
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const BASE_DIR = path.resolve(__dirname, '..');
const PROMPTS_FILE = path.join(BASE_DIR, 'scripts', 'image_prompts.json');
const ASSETS_DIR = path.join(BASE_DIR, 'docs', 'infographics');

const args = process.argv.slice(2);
let port = 9222;
let forceOverwrite = false;

args.forEach((arg) => {
  if (arg.startsWith('--port=')) {
    port = parseInt(arg.replace('--port=', '').trim(), 10);
  } else if (arg === '--force') {
    forceOverwrite = true;
  }
});

if (!fs.existsSync(PROMPTS_FILE)) {
  console.error(`Error: Prompts file not found at ${PROMPTS_FILE}`);
  process.exit(1);
}

if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

const allPrompts = JSON.parse(fs.readFileSync(PROMPTS_FILE, 'utf8'));
const queue = allPrompts.filter((item) => {
  const targetPath = path.join(ASSETS_DIR, item.filename);
  if (fs.existsSync(targetPath) && !forceOverwrite) return false;
  return true;
});

console.log(`Target Chrome Port: ${port}`);
console.log(`Target Output Dir : ${ASSETS_DIR}`);
console.log(`Prompts in Queue  : ${queue.length} of ${allPrompts.length}`);

if (queue.length === 0) {
  console.log('All infographics already exist! Use --force to regenerate.');
  process.exit(0);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const browser = await puppeteer.connect({
    browserURL: `http://127.0.0.1:${port}`,
    defaultViewport: null,
  });
  console.log('Connected to Google Chrome!');

  const pages = await browser.pages();
  let geminiPage = pages.find((p) => p.url().includes('gemini.google.com'));

  if (!geminiPage) {
    geminiPage = await browser.newPage();
    await geminiPage.goto('https://gemini.google.com/app', { waitUntil: 'networkidle2' });
  } else {
    console.log(`Found active Gemini tab: ${geminiPage.url()}`);
    await geminiPage.bringToFront();
  }

  await geminiPage
    .waitForSelector('rich-textarea, div[contenteditable="true"], textarea', { timeout: 30000 })
    .catch(() => console.log('Notice: Ensure Gemini Pro is logged in on Chrome.'));

  let successCount = 0;
  let failureCount = 0;

  for (let i = 0; i < queue.length; i++) {
    const item = queue[i];
    const targetFile = path.join(ASSETS_DIR, item.filename);
    console.log(`\n[${i + 1}/${queue.length}] Generating ${item.filename}: ${item.title}`);

    try {
      await geminiPage.goto('https://gemini.google.com/app', { waitUntil: 'networkidle2' });
      await sleep(2000);
      await geminiPage
        .waitForSelector('rich-textarea, div[contenteditable="true"], textarea', { timeout: 20000 })
        .catch(() => {});

      const existingImageUrls = await geminiPage.evaluate(() => {
        return Array.from(document.querySelectorAll('img'))
          .map((img) => img.src)
          .filter(Boolean);
      });

      const promptFull = `Generate a high-quality 16:9 widescreen infographic image: ${item.prompt}`;

      await geminiPage.evaluate((text) => {
        const input = document.querySelector(
          'rich-textarea p, rich-textarea div[contenteditable="true"], div[contenteditable="true"] p, div[contenteditable="true"], textarea'
        );
        if (input) {
          input.focus();
          input.innerText = text;
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, promptFull);

      await sleep(1000);

      const clicked = await geminiPage.evaluate(() => {
        const sendBtn = document
          .querySelector(
            'button[aria-label="Send message"], button.send-button, mat-icon[data-mat-icon-name="send"]'
          )
          ?.closest('button');
        if (sendBtn && !sendBtn.disabled) {
          sendBtn.click();
          return true;
        }
        return false;
      });

      if (!clicked) {
        await geminiPage.keyboard.press('Enter');
      }

      console.log('Prompt submitted. Waiting for image generation...');
      let imageBuffer = null;
      let waitAttempts = 0;

      while (!imageBuffer && waitAttempts < 35) {
        await sleep(3000);
        waitAttempts++;

        const newImageData = await geminiPage.evaluate((existingUrls) => {
          const allImages = Array.from(document.querySelectorAll('img'));
          const candidates = allImages.filter(
            (img) =>
              img.src &&
              !existingUrls.includes(img.src) &&
              (img.src.includes('googleusercontent.com') ||
                img.src.startsWith('blob:') ||
                img.src.startsWith('data:image')) &&
              img.naturalWidth > 350
          );
          if (candidates.length > 0) {
            const latest = candidates[candidates.length - 1];
            return { src: latest.src, width: latest.naturalWidth, height: latest.naturalHeight };
          }
          return null;
        }, existingImageUrls);

        if (newImageData) {
          console.log(`Image detected (${newImageData.width}x${newImageData.height})! Extracting bytes...`);
          const base64Data = await geminiPage.evaluate((imgSrc) => {
            const img = Array.from(document.querySelectorAll('img')).find((i) => i.src === imgSrc);
            if (!img || !img.complete || img.naturalWidth === 0) return null;
            try {
              const canvas = document.createElement('canvas');
              canvas.width = img.naturalWidth;
              canvas.height = img.naturalHeight;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
              return dataUrl.split(',')[1];
            } catch (e) {
              return null;
            }
          }, newImageData.src);

          if (base64Data) {
            imageBuffer = Buffer.from(base64Data, 'base64');
          }
        }
      }

      if (imageBuffer) {
        fs.writeFileSync(targetFile, imageBuffer);
        console.log(`Saved: ${targetFile} (${(imageBuffer.length / 1024).toFixed(1)} KB)`);
        successCount++;
      } else {
        console.error(`Timed out waiting for ${item.filename}`);
        failureCount++;
      }
    } catch (err) {
      console.error(`Error: ${err.message}`);
      failureCount++;
    }

    if (i < queue.length - 1) {
      await sleep(5000);
    }
  }

  console.log(`\nRUN COMPLETE: ${successCount} Saved, ${failureCount} Failed`);
  browser.disconnect();
}

main().catch((err) => {
  console.error(`Fatal Error: ${err.message}`);
  process.exit(1);
});
