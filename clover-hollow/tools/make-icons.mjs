// Renders the launcher icons (tools/icon.js) in headless Chromium and writes them into the
// Android apps' res/mipmap-* folders and the iOS app's AppIcon set. Needs Playwright with Chromium.
// Set ICON_PREVIEW_DIR to also save preview PNGs there.
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { crc32, deflateSync } from 'node:zlib';

const { chromium } = createRequire(import.meta.url)('playwright');
const RES = ['android/app/src/main/res', 'mobile/android/app/src/main/res'].filter((d) => existsSync(d));
const IOS = 'mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset';
// Pixel size of each iOS icon file, from the icon set's own list.
const iosFiles = existsSync(IOS)
  ? Object.fromEntries(
      JSON.parse(readFileSync(join(IOS, 'Contents.json'), 'utf8')).images.map((i) => [
        i.filename,
        Math.round(parseFloat(i.size) * parseFloat(i.scale)),
      ]),
    )
  : {};

// An RGB PNG (no alpha channel), as the App Store requires for icons.
function pngRGB(size, rgb) {
  const row = size * 3 + 1;
  const raw = Buffer.alloc(row * size);
  for (let y = 0; y < size; y++) rgb.copy(raw, y * row + 1, y * size * 3, (y + 1) * size * 3);
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolour, no alpha
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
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
  const sizes = [...new Set(Object.values(iosFiles))];
  const files = await page.evaluate((s) => window.makeIcons(s), sizes);
  let n = 0;
  const write = (out, data) => {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, data);
    n++;
  };
  for (const [name, value] of Object.entries(files)) {
    if (name.startsWith('ios/')) {
      const png = pngRGB(value.size, Buffer.from(value.rgb, 'base64'));
      for (const [file, px] of Object.entries(iosFiles)) if (px === value.size) write(join(IOS, file), png);
      continue;
    }
    const data = Buffer.from(value.split(',')[1], 'base64');
    if (name.startsWith('preview/')) {
      if (previewDir) write(join(previewDir, name.slice('preview/'.length)), data);
      continue;
    }
    for (const res of RES) write(join(res, name), data);
  }
  console.log(`Wrote ${n} icon files`);
} finally {
  await browser.close();
}
