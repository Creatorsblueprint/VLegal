import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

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

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(rootDir, reqPath === '/' ? 'index.html' : reqPath);
      try {
        const stat = await fs.stat(filePath);
        if (stat.isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        }
      } catch {
        filePath = path.join(rootDir, 'index.html');
      }

      try {
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          'Content-Type': mimeTypes[ext] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function waitForAssets(page) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 6000);
        });
      })
    );
  });
  await page.waitForTimeout(250);
}

async function main() {
  console.log('1. Building production bundle...');
  execSync('npx vite build', { cwd: projectRoot, stdio: 'inherit' });

  const afterDir = path.join(projectRoot, 'exports', 'after');
  const beforeDir = path.join(projectRoot, 'exports', 'before');
  const proposalOutDir = path.join(projectRoot, 'exports', 'proposal');
  const publicProposalDir = path.join(projectRoot, 'public', 'images', 'proposal');
  const distProposalDir = path.join(distDir, 'images', 'proposal');

  await fs.mkdir(afterDir, { recursive: true });
  await fs.mkdir(proposalOutDir, { recursive: true });
  await fs.mkdir(publicProposalDir, { recursive: true });
  await fs.mkdir(distProposalDir, { recursive: true });

  // Sync authentic before screenshots into public & dist proposal image folders
  for (const [srcName, dstName] of [
    ['VLegal_Before_Desktop.png', 'before-desktop.png'],
    ['VLegal_Before_Mobile.png', 'before-mobile.png'],
  ]) {
    const srcPath = path.join(beforeDir, srcName);
    try {
      await fs.copyFile(srcPath, path.join(publicProposalDir, dstName));
      await fs.copyFile(srcPath, path.join(distProposalDir, dstName));
    } catch {
      console.warn(`Warning: missing ${srcPath}. Run npm run capture:before first.`);
    }
  }

  const { server, port } = await startStaticServer(distDir);
  const browser = await launchBrowser();

  try {
    // 2. Capture After Desktop (1440 x 900)
    console.log('2. Capturing redesigned desktop hero (1440x900)...');
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      reducedMotion: 'reduce',
    });
    const desktopPage = await desktopCtx.newPage();
    const errors = [];
    desktopPage.on('pageerror', (e) => errors.push(String(e)));
    desktopPage.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });

    await desktopPage.goto(`http://127.0.0.1:${port}/?export=true`, { waitUntil: 'networkidle' });
    await waitForAssets(desktopPage);
    const afterDesktopPath = path.join(afterDir, 'VLegal_After_Desktop.png');
    await desktopPage.screenshot({ path: afterDesktopPath, fullPage: false });
    await fs.copyFile(afterDesktopPath, path.join(publicProposalDir, 'after-desktop.png'));
    await fs.copyFile(afterDesktopPath, path.join(distProposalDir, 'after-desktop.png'));
    await desktopCtx.close();

    // 3. Capture After Mobile (390 x 844)
    console.log('3. Capturing redesigned mobile hero (390x844)...');
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    const mobilePage = await mobileCtx.newPage();
    mobilePage.on('pageerror', (e) => errors.push(String(e)));
    mobilePage.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });

    await mobilePage.goto(`http://127.0.0.1:${port}/?export=true`, { waitUntil: 'networkidle' });
    await waitForAssets(mobilePage);
    const afterMobilePath = path.join(afterDir, 'VLegal_After_Mobile.png');
    await mobilePage.screenshot({ path: afterMobilePath, fullPage: false });
    await fs.copyFile(afterMobilePath, path.join(publicProposalDir, 'after-mobile.png'));
    await fs.copyFile(afterMobilePath, path.join(distProposalDir, 'after-mobile.png'));
    await mobileCtx.close();

    // 4. Render 5-Page Proposal PNGs & PDF
    console.log('4. Generating 4-page Daydream proposal PNGs and PDF...');
    const propCtx = await browser.newContext({
      viewport: { width: 1600, height: 900 },
      deviceScaleFactor: 2,
      reducedMotion: 'reduce',
    });
    const propPage = await propCtx.newPage();
    propPage.on('pageerror', (e) => errors.push(String(e)));
    propPage.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });

    await propPage.goto(`http://127.0.0.1:${port}/design-proposal?export=true`, {
      waitUntil: 'networkidle',
    });
    await waitForAssets(propPage);

    const imgIntegrity = await propPage.evaluate(() =>
      Array.from(document.querySelectorAll('img')).map((i) => ({
        alt: i.alt,
        ok: i.complete && i.naturalWidth > 0,
        w: i.naturalWidth,
      }))
    );

    const slideFilenames = [
      'VLegal_Proposal_Page_01_Cover.png',
      'VLegal_Proposal_Page_02_The_Vision.png',
      'VLegal_Proposal_Page_03_The_Website_Experience.png',
      'VLegal_Proposal_Page_04_Investment.png',
    ];

    for (const existing of await fs.readdir(proposalOutDir)) {
      if (existing.endsWith('.png') || existing.endsWith('.pdf')) {
        await fs.unlink(path.join(proposalOutDir, existing));
      }
    }

    const slides = propPage.locator('.proposal-slide');
    const slideCount = await slides.count();
    if (slideCount !== 4) {
      throw new Error(`Expected exactly 4 proposal slides, found ${slideCount}`);
    }
    for (let i = 0; i < slideCount; i++) {
      const targetName = slideFilenames[i];
      await slides.nth(i).screenshot({
        path: path.join(proposalOutDir, targetName),
      });
    }

    await propPage.emulateMedia({ media: 'print' });
    await propPage.waitForTimeout(200);

    const pdfPath = path.join(
      proposalOutDir,
      'Daydream_x_VLegal_Website_Redesign_Proposal.pdf'
    );
    await propPage.pdf({
      path: pdfPath,
      width: '1600px',
      height: '900px',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await propCtx.close();

    console.log(
      JSON.stringify(
        {
          status: 'ok',
          slideCount,
          errors,
          imgIntegrity,
          pdfPath,
        },
        null,
        2
      )
    );

    if (errors.length > 0) {
      throw new Error(`Console/page errors detected: ${errors.join(' | ')}`);
    }
    if (imgIntegrity.some((i) => !i.ok)) {
      throw new Error(`Failed image integrity check: ${JSON.stringify(imgIntegrity)}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('export-preview failed:', err);
  process.exit(1);
});
