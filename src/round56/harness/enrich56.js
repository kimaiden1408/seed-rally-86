// Round 56: the game's real courses brought up to date - the map's barriers fetched again along each course (every
// barrier line within the course's reach, RW_COR, and the map's tyre stacks as points) and kept by kind as the game's own
// builder keeps them now (rwBarOf: guard rails with their material and two_sided, concrete barriers, wire ropes, tyres,
// walls, noise barriers and retaining walls, fences, hedges); rows of trees and every other part of the pack left as they
// were. Writes work/r56/packs/<name>.json and prints what each course has, by kind (km). NAMES env: the packs (default all)
const L = require('./lib50'), fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '../work/site55/real'), OUT = path.join(__dirname, '../work/r56/packs');
const NAMES = (process.env.NAMES || fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => f.replace('.json', '')).join(' ')).split(/\s+/).filter(Boolean);
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(path.join(__dirname, '../work/site56/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwBarOf === 'function' && typeof RWNet === 'object', { timeout: 120000 });
  for (const name of NAMES) {
    const txt = fs.readFileSync(path.join(SRC, name + '.json'), 'utf8'), t0 = Date.now();
    const r = await H.page.evaluate(async (txt) => {
      const K = JSON.parse(txt), F = rwFrame(K.o[0], K.o[1]), RX = K.r.x, RZ = K.r.z, els = new Map();
      for (const b of rwSvBoxes(RX, RZ, F, RW_COR + 40, 2500)) { const bb = b.map(v => v.toFixed(5)).join(',');
        const J = await RWNet.overpass(`[out:json][timeout:150];(way[barrier](${bb});node[barrier=tyres](${bb}););out body geom qt;`, 180000); for (const el of J.elements || []) els.set(el.type[0] + el.id, el); }
      // (the course's line in cells, how far a point is from it: as rwBuildPack keeps what is near the course)
      const SH = new SHash(40); for (let k = 0; k < RX.length - 1; k++) { const Lk = Math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]); for (let d = 0; d <= Lk; d += 10) { const f = Lk ? d / Lk : 0; SH.add(RX[k] + (RX[k + 1] - RX[k]) * f, RZ[k] + (RZ[k + 1] - RZ[k]) * f, k); } }
      const nearLine = (x, z, r) => { let best = 1e9; SH.query(x, z, r, k => { const ax = RX[k], az = RZ[k], ex = RX[k + 1] - ax, ez = RZ[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); best = Math.min(best, Math.hypot(x - ax - ex * t, z - az - ez * t)); }); return best; };
      const toXZ = g => { const X = [], Z = []; for (const p of g) { const q = F.xz(p.lat, p.lon); X.push(rwR(q[0])); Z.push(rwR(q[1])); } return [X, Z]; };
      const clipRuns = (X, Z) => { const out = []; let cur = null; const r = RW_COR + 40; for (let k = 0; k < X.length; k++) { const inn = nearLine(X[k], Z[k], r) <= r;
          if (inn) { if (!cur) { cur = [[], []]; if (k > 0) { cur[0].push(X[k - 1]); cur[1].push(Z[k - 1]); } } cur[0].push(X[k]); cur[1].push(Z[k]); } else if (cur) { cur[0].push(X[k]); cur[1].push(Z[k]); if (cur[0].length > 1) out.push(cur); cur = null; } }
        if (cur && cur[0].length > 1) out.push(cur); return out; };
      const near = (X, Z, r) => { for (let k = 0; k < X.length; k += Math.max(1, X.length >> 6)) if (nearLine(X[k], Z[k], r) <= r) return true; let cx = 0, cz = 0; for (let k = 0; k < X.length; k++) { cx += X[k]; cz += Z[k]; } return nearLine(cx / X.length, cz / X.length, r) <= r; };
      const bar = [], pt = [], tags = {};
      for (const el of els.values()) { const t = el.tags || {};
        if (el.type === 'node') { if (t.barrier !== 'tyres') continue; const q = F.xz(el.lat, el.lon); if (nearLine(q[0], q[1], RW_COR) > RW_COR) continue; pt.push({ k: 'tyres', x: rwR(q[0]), z: rwR(q[1]), h: rwNum(t.height) || 0, d: rwNum(t.direction) }); continue; }
        const g = el.geometry; if (!g || g.length < 2 || g.some(p => !p)) continue; const [X1, Z1] = toXZ(g); if (!near(X1, Z1, RW_COR)) continue; const o = rwBarOf(t); if (!o) continue;
        for (const [X0, Z0] of clipRuns(X1, Z1)) { const [X, Z] = rwSimp(X0, Z0, 0.3); bar.push({ k: o.k, x: X, z: Z, h: rwNum(t.height) || 0, wt: o.st }); }
        const tk = o.k + (o.st ? ':' + o.st : ''); tags[tk] = (tags[tk] || 0) + 1; }
      const old = {}, nw = {}, km = (L, b) => { let d = 0; for (let k = 1; k < b.x.length; k++) d += Math.hypot(b.x[k] - b.x[k - 1], b.z[k] - b.z[k - 1]); const key = b.k + (b.wt ? ':' + b.wt : ''); L[key] = +((L[key] || 0) + d / 1000).toFixed(3); };
      for (const b of K.bar || []) km(old, b); const trees = (K.bar || []).filter(b => b.k === 'trees');
      K.bar = trees.concat(bar); K.pt = (K.pt || []).filter(q => q.k !== 'tyres').concat(pt); for (const b of K.bar) km(nw, b);
      return { json: JSON.stringify(K), out: { els: els.size, ways: bar.length, tyresPts: pt.length, old, nw } };
    }, txt);
    fs.writeFileSync(path.join(OUT, name + '.json'), r.json);
    console.log(name.padEnd(13), ((Date.now() - t0) / 1000).toFixed(0) + ' s', (r.json.length / 1e6).toFixed(2) + ' MB (was ' + (txt.length / 1e6).toFixed(2) + ')', JSON.stringify(r.out));
  }
  console.log('net', JSON.stringify(L.stats), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4));
  await H.close();
})();
