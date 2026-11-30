// Round 59: what each course's pack now holds of its buildings and of what stands by its roads (work/r59/packs).
// node harness/stats59.js > results/stats59.txt
const fs = require('fs'), path = require('path');
for (const f of fs.readdirSync('work/r59/packs').filter(f => f.endsWith('.json')).sort()) {
  const K = JSON.parse(fs.readFileSync(path.join('work/r59/packs', f), 'utf8')), n = f.replace('.json', ''), cnt = (L, k) => { const o = {}; for (const x of L) { const v = k(x); if (v != null) o[v] = (o[v] || 0) + 1; } return o; };
  const B = K.bld || [], U = K.l2 || [];
  const out = {
    buildings: { map: B.length, matchedNow: B.filter(b => b.id).length, withUse: B.filter(b => b.u).length, uses: cnt(B, b => b.u || null), roofPhoto: B.filter(b => b.rcp).length, parts: (K.bpart || []).length },
    survey: U.length ? { units: U.length, drawn: U.filter(u => !u.skip).length, standsForMap: B.filter(b => b.l2c).length, notInMap: U.filter(u => !(u.bi >= 0)).length, leftOut: U.filter(u => u.skip).length, underDrawnOutline: U.filter(u => !u.skip && u.bi >= 0 && !B[u.bi].l2c).length, remainders: B.filter(b => b.rem).reduce((a, b) => a + b.rem.length, 0), roofPhoto: U.filter(u => u.rc).length, uses: cnt(U, u => u.f >= 50000 ? 'structure' : u.f === 1000 || u.f === 1010 || u.f === 1020 || u.f === 1100 ? 'residential' : u.f === 2463 || u.f === 2460 || u.f === 2461 ? 'garage' : u.f >= 2700 && u.f < 2800 ? 'farm' : u.f >= 2100 && u.f < 2200 ? 'industry' : u.f >= 2000 && u.f < 3000 ? 'commerce' : u.f >= 3000 && u.f < 4000 ? 'public' : 'other'), roofs: cnt(U, u => ({ 1000: 'flat', 2100: 'mono', 3100: 'gable', 3200: 'hip', 3300: 'half-hip', 3400: 'mansard', 3500: 'pyramid', 5000: 'mixed', 9999: 'other' })[u.rt] || String(u.rt)) } : null,
    carParks: { n: (K.pk || []).length, surfaces: cnt(K.pk || [], p => p.sf || '?'), mappedBays: (K.ps || []).length },
    points: cnt(K.pt || [], p => p.k), signsCoded: (K.pt || []).filter(p => p.k === 'sign').map(p => p.ts).slice(0, 12),
    power: { lines: (K.pw || []).length, supports: cnt([].concat(...(K.pw || []).map(l => l.s || [])), s => ['unmapped', 'wood pole', 'concrete/steel pole', 'lattice tower', 'tubular tower'][s]) },
    turbines: { n: (K.wt || []).length, sizeFrom: cnt(K.wt || [], w => ['map', 'model', 'rule'][w.q || 0]) }, landmarks: cnt(K.lm || [], m => m.k)
  };
  console.log(n.padEnd(13), JSON.stringify(out));
}
