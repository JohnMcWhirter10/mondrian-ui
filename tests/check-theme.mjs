import { build } from 'vite';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const dir = resolve('node_modules/.cache/theme-check');
await build({
  configFile: false,
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: dir,
    emptyOutDir: false,
    lib: {
      entry: 'tests/theme.jsx',
      name: 'ThemeCheck',
      formats: ['iife'],
      fileName: () => 'theme.js',
      cssFileName: 'theme',
    },
  },
});
const page = join(dir, 'index.html');
writeFileSync(
  page,
  `<!doctype html><link rel="stylesheet" href="theme.css">
  <main></main><pre></pre><script src="theme.js"></script>`
);
const dom = execFileSync(
  process.env.CHROME_BIN || 'google-chrome',
  [
    '--headless',
    '--dump-dom',
    '--virtual-time-budget=5000',
    pathToFileURL(page).href,
  ],
  { encoding: 'utf8', timeout: 30000 }
);
assert.match(dom, /<html\b[^>]*\bdata-result="passed"/);
