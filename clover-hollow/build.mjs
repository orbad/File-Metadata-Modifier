// Bundles src/main.js into dist/game.js and copies the HTML shell.
// Also writes an offline copy for the Android app into android/app/src/main/assets,
// with the Fredoka font embedded so the app never needs the network.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  outfile: 'dist/game.js',
  legalComments: 'none',
  logLevel: 'info',
});
copyFileSync('src/index.html', 'dist/index.html');

// ---------- Android assets ----------
const ASSETS = 'android/app/src/main/assets';
const FONT_DIR = 'node_modules/@fontsource/fredoka';
mkdirSync(ASSETS, { recursive: true });

const faces = [500, 600, 700]
  .map((w) => {
    const b64 = readFileSync(`${FONT_DIR}/files/fredoka-latin-${w}-normal.woff2`).toString('base64');
    return `@font-face{font-family:Fredoka;font-style:normal;font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${b64}) format('woff2')}`;
  })
  .join('\n');

let html = readFileSync('src/index.html', 'utf8');
const fontLinks = /<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>\n?/g;
const found = html.match(fontLinks) || [];
if (found.length !== 3) throw new Error(`Expected 3 Google Fonts links in src/index.html, found ${found.length}`);
html = html.replace(fontLinks, '').replace('</title>', `</title>\n<style>\n${faces}\n</style>`);
writeFileSync(`${ASSETS}/index.html`, html);
copyFileSync('dist/game.js', `${ASSETS}/game.js`);

const notices = [
  'Clover Hollow uses the following open source software.',
  '',
  '== three.js ==',
  readFileSync('node_modules/three/LICENSE', 'utf8').trim(),
  '',
  '== Fredoka font ==',
  readFileSync(`${FONT_DIR}/LICENSE`, 'utf8').trim(),
  '',
].join('\n');
writeFileSync(`${ASSETS}/licenses.txt`, notices);
console.log(`Android assets written to ${ASSETS}`);
