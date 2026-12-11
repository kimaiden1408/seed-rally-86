// Round 86: ground heights from the cached GSI elevation tiles (work/r84/dem: dem5a z15, dem10b z14 where none, dem10b
// z12 farther out), bilinear between the tiles' pixels, in metres above Tokyo Peil. null where no tile has a height.
const fs = require('fs'), path = require('path'), { PNG } = require('/home/claude/n86/node_modules/pngjs');
const DIR = path.join(__dirname, '../work/r84/dem'), cache = new Map();
function tile(kind, z, x, y) {
  const k = kind + '_' + z + '_' + x + '_' + y; if (cache.has(k)) return cache.get(k);
  let T = null; const fn = path.join(DIR, k + '.png');
  if (fs.existsSync(fn)) { const b = fs.readFileSync(fn); if (b.length) { try { const p = PNG.sync.read(b), H = new Float32Array(256 * 256);
    for (let i = 0; i < 65536; i++) { const r = p.data[i * 4], g = p.data[i * 4 + 1], bl = p.data[i * 4 + 2], v = r * 65536 + g * 256 + bl; H[i] = v === 8388608 ? NaN : (v > 8388608 ? v - 16777216 : v) * 0.01; } T = H; } catch (e) { T = null; } } }
  cache.set(k, T); return T;
}
function px(kind, z, fx, fy) { const x = Math.floor(fx), y = Math.floor(fy), T = tile(kind, z, x >> 8, y >> 8); if (!T) return NaN; return T[(y & 255) * 256 + (x & 255)]; }
function at(lat, lon) {
  for (const [kind, z] of [['dem5a', 15], ['dem', 14], ['dem', 12]]) {
    const n = Math.pow(2, z) * 256, fx = (lon + 180) / 360 * n - 0.5, fy = (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0, a = px(kind, z, x0, y0), b = px(kind, z, x0 + 1, y0), c = px(kind, z, x0, y0 + 1), d = px(kind, z, x0 + 1, y0 + 1);
    const w = [(1 - tx) * (1 - ty), tx * (1 - ty), (1 - tx) * ty, tx * ty], v = [a, b, c, d]; let s = 0, sw = 0; for (let i = 0; i < 4; i++) if (v[i] === v[i]) { s += v[i] * w[i]; sw += w[i]; }
    if (sw > 0.3) return s / sw;
  }
  return null;
}
module.exports = { at };
