import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entry = path.join(root, 'src/client.js');
const outFile = path.join(root, 'client.js');

const result = await build({
  entryPoints: [entry],
  absWorkingDir: root,
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  external: ['react'],
  loader: { '.png': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  legalComments: 'inline',
  charset: 'utf8',
  logLevel: 'info',
});

const bundled = result.outputFiles[0].text;
const banner = [
  '/**',
  ' * dsh-awa-bloub-alive — built Web Client bundle.',
  ' *',
  ' * Includes the official @meowsora/bloub-core WebGL player and animation',
  ' * engine. Source lives in src/client.js; rebuild with `npm run build:client`.',
  ' * Official Bloub material: Copyright (c) 2026 Jérémy Perret and MeowSora, MIT.',
  ' * Original DSH plugin contributions: Copyright (c) 2026 dsh-awa-bloub-pet contributors, MIT.',
  ' * See THIRD_PARTY_NOTICES.md and licenses/ for the complete notices.',
  ' */',
  'window.__ModuleLoader__.load({',
  "  id: 'dsh-awa-bloub-alive',",
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  "    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });",
  '',
].join('\n');

const footer = [
  '',
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n');

await writeFile(outFile, banner + bundled + footer, 'utf8');
const bytes = Buffer.byteLength(banner + bundled + footer);
console.log(`Wrote ${path.relative(root, outFile)} (${(bytes / 1024).toFixed(1)} KiB)`);
