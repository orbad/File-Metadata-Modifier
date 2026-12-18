// Bundles src/main.js into dist/game.js and copies the HTML shell.
// Also writes an offline copy for the Android app into android/app/src/main/assets,
// with the Fredoka font embedded so the app never needs the network, and a single
// self-contained page (dist/CloverHollow.html) to share: game, font and all in one file.
// The Flutter app (mobile/, Android and iOS) runs that same one-file page.
import { build } from 'esbuild';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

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

// ---------- one shareable file ----------
// The same offline page with the game inlined. Each browser keeps its own save, so everyone
// who opens a copy gets their own farm.
const js = readFileSync('dist/game.js', 'utf8');
if (js.includes('<!--')) throw new Error('game.js holds "<!--", which would break an inline script');
const inline = js.replace(/<\/script/gi, '<\\/script');
const tag = '<script src="game.js"></script>';
if (!html.includes(tag)) throw new Error('index.html no longer loads game.js the expected way');
const notice = `<!--\n${notices.replace(/--/g, '- -')}-->\n`;
const single = html.replace(tag, () => `<script>${inline}</script>`).replace('<!DOCTYPE html>', () => `<!DOCTYPE html>\n${notice}`);
writeFileSync('dist/CloverHollow.html', single);
console.log(`Shareable page written to dist/CloverHollow.html (${(single.length / 1048576).toFixed(1)} MB)`);

// ---------- Flutter app (mobile/) ----------
if (existsSync('mobile/pubspec.yaml')) {
  mkdirSync('mobile/assets/game', { recursive: true });
  writeFileSync('mobile/assets/game/index.html', single);
  // iOS reads its AdMob app ID from Info.plist at launch, so it goes into the Xcode build settings.
  const xc = 'mobile/ios/Flutter/Monetization.xcconfig';
  const monet = existsSync('mobile/monetization.json') ? JSON.parse(readFileSync('mobile/monetization.json', 'utf8')) : {};
  const iosApp = String(monet.ADMOB_APP_ID_IOS || '').trim();
  if (iosApp) writeFileSync(xc, `// Written by build.mjs from mobile/monetization.json. Not in git.\nADMOB_APP_ID = ${iosApp}\n`);
  else rmSync(xc, { force: true });
  console.log(`Flutter app game written to mobile/assets/game/index.html${iosApp ? ' (with your iOS AdMob app ID)' : ''}`);
}

