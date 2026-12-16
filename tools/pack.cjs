'use strict';
// Regenerate the browser artifacts from the root page. The historical round
// scripts are independent snapshots and do not need to be run.
const fs = require('node:fs');
const path = require('node:path');
const z = require('node:zlib');
const file = path.join(__dirname, '..', 'index.html');
const source = fs.readFileSync(file);
const raw = require('../src/round110c/page.cjs')(source);
const br = z.brotliCompressSync(raw, { params: {
  [z.constants.BROTLI_PARAM_QUALITY]: 11,
  [z.constants.BROTLI_PARAM_SIZE_HINT]: raw.length
} });
const gz = z.gzipSync(raw, { level: 9 });
if (!z.brotliDecompressSync(br).equals(raw) || !z.gunzipSync(gz).equals(raw)) throw Error('Page compression failed');
if (source !== raw) fs.writeFileSync(file, raw);
fs.writeFileSync(file + '.br', br);
fs.writeFileSync(file + '.gz', gz);
console.log('Page bytes', raw.length, 'Brotli', br.length, 'gzip', gz.length);
