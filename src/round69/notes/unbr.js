// Prints the sha256 and length of a brotli file's unpacked content (the file's path is the one argument).
const z = require('zlib'), fs = require('fs'), c = require('crypto');
try { const b = z.brotliDecompressSync(fs.readFileSync(process.argv[2])); console.log(c.createHash('sha256').update(b).digest('hex'), b.length); }
catch (e) { console.log('unreadable', 0); }
