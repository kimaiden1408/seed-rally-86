// Round 57: the game's real courses brought up to date - each side road's pit lane flag (the map's tags for every raceway
// and service road the pack keeps, fetched by id, read by the game's own rwIsPit) and each building's part in the pits
// by the pit lanes (rwPitBldOf from the map's tags, matched to the pack's outline by its middle), with what is published
// of the pit buildings' floors (FACTS, by the map's way id; sources beside each). Everything else in the pack is left as
// it was. Writes work/r57/packs/<name>.json and prints what each course has. NAMES env: the packs (default all)
const L = require('./lib50'), fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '../work/site56/real'), OUT = path.join(__dirname, '../work/r57/packs');
const NAMES = (process.env.NAMES || fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => f.replace('.json', '')).join(' ')).split(/\s+/).filter(Boolean);
// pit: 1 the pit garages, 2 a race control or start and finish tower; pl: floors above the garages; tr: a terrace on the
// roof; lv: a tower's floors
const FACTS = {
  32923562: { pit: 1, pl: 1 }, // Nürburgring, Boxengebäude: the VIP lounges "directly above the pit lane" (nuerburgring.de, VIP lounges)
  33076412: { pit: 2, lv: 4 }, // Nürburgring, Start- und Zielhaus (TÜV Rheinland Tower): no published height found - four floors by rule
  77352246: { pit: 1, pl: 2, tr: 1 }, // Spa, Stand F1: "offices and hospitality facilities above" (Autosport, 2007); the F1 terrace "on the roofs of the Pit Building" (spa-francorchamps.be)
  77352249: { pit: 1, pl: 1 }, // Spa, Stand Endurance: one floor above (its mezzanines) - by rule
  826321354: { pit: 1 }, // Inje, 피트 빌딩: three levels on the map
  826321353: { pit: 2 } // Inje, 컨트롤타워: five levels on the map
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(path.join(__dirname, '../work/site57/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwIsPit === 'function' && typeof RWNet === 'object', { timeout: 120000 });
  for (const name of NAMES) {
    const txt = fs.readFileSync(path.join(SRC, name + '.json'), 'utf8'), t0 = Date.now();
    const r = await H.page.evaluate(async (txt, FACTS) => {
      const K = JSON.parse(txt), F = rwFrame(K.o[0], K.o[1]);
      // (the tags of every raceway and service road the pack keeps)
      const ids = (K.net || []).filter(l => /^(raceway|service)$/.test(l.hw)).map(l => l.id), tags = new Map();
      for (let a = 0; a < ids.length; a += 250) { const J = await RWNet.overpass(`[out:json][timeout:120];way(id:${ids.slice(a, a + 250).join(',')});out tags;`, 150000); for (const el of J.elements || []) tags.set(el.id, el.tags || {}); }
      let nPit = 0; const pitIds = [];
      for (const l of K.net || []) { delete l.pit; const t = tags.get(l.id); if (t && rwIsPit(t)) { l.pit = 1; nPit++; pitIds.push(l.id); } }
      // (the buildings round the pit lanes: their tags, matched to the pack's outlines by their middles)
      const bldOut = []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      for (const l of K.net || []) if (l.pit) for (let k = 0; k < l.x.length; k++) { x0 = Math.min(x0, l.x[k]); x1 = Math.max(x1, l.x[k]); z0 = Math.min(z0, l.z[k]); z1 = Math.max(z1, l.z[k]); }
      for (const b of K.bld || []) { delete b.pit; delete b.pl; delete b.tr; }
      if (nPit) { const a = F.ll(x0 - 120, z1 + 120), b = F.ll(x1 + 120, z0 - 120), bb = [a[0], a[1], b[0], b[1]].map(v => v.toFixed(5)).join(',');
        const J = await RWNet.overpass(`[out:json][timeout:150];way[building](${bb});out tags geom;`, 180000), OB = [];
        for (const el of J.elements || []) { const g = el.geometry; if (!g || g.length < 4 || g.some(p => !p)) continue; let cx = 0, cz = 0, A = 0; const P = g.map(p => F.xz(p.lat, p.lon));
          for (let k = 0; k < P.length - 1; k++) { cx += P[k][0]; cz += P[k][1]; A += P[k][0] * P[k + 1][1] - P[k + 1][0] * P[k][1]; } cx /= P.length - 1; cz /= P.length - 1; OB.push({ id: el.id, t: el.tags || {}, cx, cz, a: Math.abs(A) / 2 }); }
        for (const b of K.bld || []) { if (b.cx < x0 - 120 || b.cx > x1 + 120 || b.cz < z0 - 120 || b.cz > z1 + 120) continue; let best = null, bd = 1e18;
          for (const o of OB) { const d = (o.cx - b.cx) ** 2 + (o.cz - b.cz) ** 2; if (d < bd) { bd = d; best = o; } }
          if (!best || Math.sqrt(bd) > Math.max(12, Math.sqrt(b.a) / 2) || best.a > b.a * 2.5 || best.a < b.a / 2.5) { const p = b.name ? rwPitBldOf({ name: b.name }) : 0; if (p) { b.pit = p; bldOut.push({ name: b.name, osm: null, pit: p, lv: b.lv, a: b.a }); } continue; } // (unmatched: by the pack's own name)
          const f = FACTS[best.id], pit = f && f.pit != null ? f.pit : rwPitBldOf(best.t) || rwPitBldOf({ name: b.name }); if (!pit) continue; b.pit = pit;
          if (f && f.pl != null) b.pl = f.pl; if (f && f.tr) b.tr = 1; if (f && f.lv && !(b.lv > 1)) b.lv = f.lv;
          bldOut.push({ name: b.name || best.t.description || '', osm: best.id, pit, pl: b.pl, tr: b.tr, lv: b.lv, a: b.a, off: +Math.sqrt(bd).toFixed(1) }); } }
      // (the map's barriers drawn as areas - a wall's footprint - along the course: as their middle lines, as rwBuildPack now
      // keeps them; the round 56 packs had each as a line of no length)
      const RX = K.r.x, RZ = K.r.z, areas = [];
      for (const bx of rwSvBoxes(RX, RZ, F, RW_COR + 40, 2500)) { const bb = bx.map(v => v.toFixed(5)).join(',');
        const J = await RWNet.overpass(`[out:json][timeout:150];way[barrier][area=yes](${bb});out tags geom;`, 180000); for (const el of J.elements || []) if (!areas.some(a => a.id === el.id)) areas.push(el); }
      const addB = [], old = (K.bar || []).length;
      for (const el of areas) { const t = el.tags || {}, o = rwBarOf(t), g = el.geometry; if (!o || !g || g.length < 5 || g.some(p => !p)) continue; const X0 = [], Z0 = []; for (const p of g) { const q = F.xz(p.lat, p.lon); X0.push(rwR(q[0])); Z0.push(rwR(q[1])); }
        const [X1, Z1] = rwBarLine(X0, Z0, t), [X, Z] = rwSimp(X1, Z1, 0.3); let L2 = 0; for (let k = 1; k < X.length; k++) L2 += Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]); if (L2 < 2) continue;
        K.bar = (K.bar || []).filter(b => { if (b.k !== o.k) return true; let Lb = 0; for (let k = 1; k < b.x.length; k++) Lb += Math.hypot(b.x[k] - b.x[k - 1], b.z[k] - b.z[k - 1]); if (Lb > 1) return true; return !X.some((x, k) => Math.hypot(x - b.x[0], Z[k] - b.z[0]) < 8); });
        const e = { k: o.k, x: X.map(rwR), z: Z.map(rwR), h: rwNum(t.height) || 0, wt: o.st }; K.bar.push(e); addB.push({ id: el.id, k: o.k, wt: o.st, len: Math.round(L2) }); }
      return { json: JSON.stringify(K), out: { pitWays: pitIds, bld: bldOut, tagsOf: tags.size, areaBars: addB, bars: [old, K.bar.length] } };
    }, txt, FACTS);
    fs.writeFileSync(path.join(OUT, name + '.json'), r.json);
    console.log(name.padEnd(13), ((Date.now() - t0) / 1000).toFixed(0) + ' s', (r.json.length / 1e6).toFixed(2) + ' MB', JSON.stringify(r.out));
  }
  console.log('net', JSON.stringify(L.stats), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4));
  await H.close();
})();
