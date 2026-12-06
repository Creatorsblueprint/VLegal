import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch (err) {
    for (const channel of ['chrome', 'msedge']) {
      try {
        return await chromium.launch({ headless: true, channel });
      } catch {
        // try next channel
      }
    }
    throw err;
  }
}

async function waitForPageReady(page) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 6000);
        });
      })
    );
  });
  await page.waitForTimeout(1200);
}

async function dismissCookiesIfPresent(page) {
  const selectors = [
    'button:has-text("Accept")',
    'button:has-text("Accept All")',
    'button:has-text("Got it")',
    '.cmplz-accept',
    '#cookie_action_close_header',
  ];
  for (const sel of selectors) {
    const btn = page.locator(sel).first();
    if (await btn.isVisible({ timeout: 400 }).catch(() => false)) {
      await btn.click({ timeout: 1000 }).catch(() => {});
      await page.waitForTimeout(300);
      break;
    }
  }
}

async function capture() {
  const beforeDir = path.join(projectRoot, 'exports', 'before');
  const proposalImgDir = path.join(projectRoot, 'public', 'images', 'proposal');
  await fs.mkdir(beforeDir, { recursive: true });
  await fs.mkdir(proposalImgDir, { recursive: true });

  const browser = await launchBrowser();
  const sourceUrl = 'https://vlegal-amber.vercel.app';
  const capturedAt = new Date().toISOString();

  try {
    // 1. Desktop 1440 x 900
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const desktopPage = await desktopCtx.newPage();
    await desktopPage.goto(sourceUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await waitForPageReady(desktopPage);
    await dismissCookiesIfPresent(desktopPage);

    const desktopExport = path.join(beforeDir, 'VLegal_Before_Desktop.png');
    await desktopPage.screenshot({ path: desktopExport, fullPage: false });
    await fs.copyFile(desktopExport, path.join(proposalImgDir, 'before-desktop.png'));
    await desktopCtx.close();

    // 2. Mobile 390 x 844
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(sourceUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await waitForPageReady(mobilePage);
    await dismissCookiesIfPresent(mobilePage);

    const mobileExport = path.join(beforeDir, 'VLegal_Before_Mobile.png');
    await mobilePage.screenshot({ path: mobileExport, fullPage: false });
    await fs.copyFile(mobileExport, path.join(proposalImgDir, 'before-mobile.png'));
    await mobileCtx.close();

    console.log(
      JSON.stringify(
        {
          status: 'ok',
          sourceUrl,
          capturedAt,
          files: [desktopExport, mobileExport],
        },
        null,
        2
      )
    );
  } finally {
    await browser.close();
  }
}

capture().catch((err) => {
  console.error('capture-existing failed:', err);
  process.exit(1);
});
