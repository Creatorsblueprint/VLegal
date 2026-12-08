import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const outDir = path.join(projectRoot, 'exports', 'seo-plan');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

async function launchBrowser() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ headless: true, channel });
    } catch {
      // try next browser channel
    }
  }
  return await chromium.launch({ headless: true });
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath =
        reqPath === '/' || reqPath === '/seo-plan'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, reqPath.replace(/^\/+/, ''));

      try {
        const stat = await fs.stat(filePath);
        if (stat.isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        }
      } catch {
        filePath = path.join(distDir, 'index.html');
      }

      try {
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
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
  execSync('npm run build', { cwd: projectRoot, stdio: 'inherit' });

  await fs.mkdir(outDir, { recursive: true });
  for (const file of await fs.readdir(outDir)) {
    if (file.endsWith('.png') || file.endsWith('.pdf')) {
      await fs.unlink(path.join(outDir, file));
    }
  }

  const { server, port } = await startStaticServer();
  const browser = await launchBrowser();

  try {
    const context = await browser.newContext({ viewport: { width: 1600, height: 900 } });
    const page = await context.newPage();
    const errors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto(`http://127.0.0.1:${port}/seo-plan?export=true`, {
      waitUntil: 'networkidle',
    });
    await waitForAssets(page);

    const slides = page.locator('.proposal-slide');
    const slideCount = await slides.count();
    if (slideCount !== 3) {
      throw new Error(`Expected exactly 3 slides, found ${slideCount}`);
    }

    const slideBounds = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.proposal-slide')).map((el, i) => ({
        slide: i + 1,
        clientHeight: el.clientHeight,
        scrollHeight: el.scrollHeight,
        overflow: el.scrollHeight > el.clientHeight + 2,
      }))
    );

    const filenames = [
      'VLegal_SEO_Plan_Page_01_Cover.png',
      'VLegal_SEO_Plan_Page_02_Search_Appearance.png',
      'VLegal_SEO_Plan_Page_03_Pages_and_Launch.png',
    ];

    for (let i = 0; i < slideCount; i++) {
      await slides.nth(i).screenshot({ path: path.join(outDir, filenames[i]) });
    }

    await page.emulateMedia({ media: 'print' });
    await page.waitForTimeout(200);

    const pdfPath = path.join(outDir, 'Daydream_x_VLegal_SEO_Plan.pdf');
    await page.pdf({
      path: pdfPath,
      width: '1600px',
      height: '900px',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await context.close();

    console.log(
      JSON.stringify(
        {
          status: 'ok',
          slideCount,
          slideBounds,
          errors,
          pdfPath,
        },
        null,
        2
      )
    );

    if (errors.length > 0) {
      throw new Error(`Browser errors detected: ${errors.join(' | ')}`);
    }
    if (slideBounds.some((s) => s.overflow)) {
      throw new Error(`Vertical slide overflow detected: ${JSON.stringify(slideBounds)}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('export-seo-plan failed:', err);
  process.exit(1);
});
