// Round 82: the game's own real courses given what the pack builder (rwBuildPack) now keeps - the map's woods with their
// leaf types, cycles and species, its trees and rows of trees with theirs, its orchards' fruit, its signs on points and
// ways, level crossings, traffic calming, hazards, milestones, guideposts, passes and places, and every road's tags that
// put signs along it (rw82Extras) - fetched now in the boxes the pack's own were (rwSvBoxes), through the same code a
// course made in the map editor goes through. Nothing else in the pack is touched. Writes data82/osm82/<name>.json (the
// new fields only: tools/merge82.py puts them into the packs). NAMES env: the packs (default all)
const L = require('./lib50'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const SRC = path.join(__dirname, '../work/art81/real'), OUT = path.join(__dirname, '../data82/osm82');
const NAMES = (process.env.NAMES || fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => f.replace('.json', '')).join(' ')).split(/\s+/).filter(Boolean);
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(path.join(__dirname, '../work/art82/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rw82Extras === 'function' && typeof RWNet === 'object', { timeout: 180000 });
  for (const name of NAMES) {
    if (process.env.SKIP && fs.existsSync(path.join(OUT, name + '.json'))) { console.log(name, 'done before'); continue; }
    const raw = fs.readFileSync(path.join(SRC, name + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8'), t0 = Date.now();
    let r = null;
    for (let attempt = 0; attempt < 3 && !r; attempt++) {
      try {
        r = await H.page.evaluate(async (txt) => {
          const K = JSON.parse(txt), F = rwFrame(K.o[0], K.o[1]), RX = K.r.x, RZ = K.r.z;
          const SH = new SHash(40); for (let k = 0; k < RX.length - 1; k++) { const L = Math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]); for (let d = 0; d <= L; d += 10) { const f = L ? d / L : 0; SH.add(RX[k] + (RX[k + 1] - RX[k]) * f, RZ[k] + (RZ[k + 1] - RZ[k]) * f, k); } }
          const nearLine = (x, z, r) => { let best = 1e9; SH.query(x, z, r, (k) => { const ax = RX[k], az = RZ[k], ex = RX[k + 1] - ax, ez = RZ[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); best = Math.min(best, Math.hypot(x - ax - ex * t, z - az - ez * t)); }); return best; };
          const els = new Map(); let nb = 0;
          for (const bx of rwSvBoxes(RX, RZ, F, RW_COR + 40, 2500)) { const bb = bx.map(v => v.toFixed(5)).join(','); const J = await RWNet.overpass(rw82Query(bb), 240000); for (const el of J.elements || []) { const key = el.type[0] + el.id, o = els.get(key); els.set(key, o && o.geometry && !el.geometry ? Object.assign({}, o, { tags: Object.assign({}, o.tags, el.tags) }) : el); } nb++; }
          const ids = new Set((K.ways || []).map(w => +w.id).concat((K.net || []).map(n => +n.id)));
          const ex = rw82Extras(els, F, (x, z) => nearLine(x, z, RW_COR + 320), RW_COR, ids, (x, z) => nearLine(x, z, 3400));
          const kinds = {}; for (const q of ex.sg) kinds[q.k] = (kinds[q.k] || 0) + 1;
          const signs = (K.pt || []).filter(q => /^(sign|stop|giveway)$/.test(q.k)).length, ntN = Object.keys(ex.nt).length, ms = Object.values(ex.nt).filter(o => o.ms || o.msf || o.msb).length;
          return { json: JSON.stringify(ex), out: { boxes: nb, els: els.size, vg: ex.vg.length, vgLeaf: ex.vg.filter(a => a.lt || a.cy).length, vgTaxon: ex.vg.filter(a => a.g).length, orch: ex.vg.filter(a => a.tr).length, tr: ex.tr.length, trTagged: ex.tr.filter(t => t.g || t.lt || t.h).length, trw: ex.trw.length, sg: kinds, pt59signs: signs, nt: ntN, ntSpeed: ms } };
        }, txt);
      } catch (e) { console.log(name, 'attempt', attempt, String(e).slice(0, 160)); await new Promise(z => setTimeout(z, 20000)); }
    }
    if (!r) { console.log(name, 'FAILED'); continue; }
    fs.writeFileSync(path.join(OUT, name + '.json'), r.json);
    console.log(name.padEnd(26), ((Date.now() - t0) / 1000).toFixed(0) + ' s', (r.json.length / 1024).toFixed(0) + ' KB', JSON.stringify(r.out));
  }
  console.log('net', JSON.stringify(L.stats || {}), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
