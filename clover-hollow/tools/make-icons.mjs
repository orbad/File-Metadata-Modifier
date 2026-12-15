// Renders the Android launcher icons (tools/icon.js) in headless Chromium and writes them
// into android/app/src/main/res/mipmap-*. Needs Playwright with a Chromium browser.
// Set ICON_PREVIEW_DIR to also save preview PNGs there.
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const RES = 'android/app/src/main/res';
const previewDir = process.env.ICON_PREVIEW_DIR;

const bundle = await build({
  entryPoints: ['tools/icon.js'],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  write: false,
  logLevel: 'warning',
});
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.setContent(`<!DOCTYPE html><html><body><script>${bundle.outputFiles[0].text.replace(/<\/script/g, '<\\/script')}</script></body></html>`);
  const files = await page.evaluate(() => window.makeIcons());
  let n = 0;
  for (const [name, url] of Object.entries(files)) {
    const isPreview = name.startsWith('preview/');
    if (isPreview && !previewDir) continue;
    const out = isPreview ? join(previewDir, name.slice('preview/'.length)) : join(RES, name);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
    n++;
  }
  console.log(`Wrote ${n} icon files`);
} finally {
  await browser.close();
}
