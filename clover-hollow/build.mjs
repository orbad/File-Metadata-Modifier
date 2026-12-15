// Bundles src/main.js into dist/game.js and copies the HTML shell.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync } from 'node:fs';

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
