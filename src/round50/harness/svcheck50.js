// Round 50: each survey checked against the map where the map has its own width (width, width:carriageway, est_width):
// in sample areas of each country with a survey, every car road within 1.2 km read by the game's own code (rwSvFetch,
// rwSvRoad) and its readings' median set beside the map's width; and the readings' median by lane count and sidewalks
// (what the survey's width takes in). Prints a table; writes results/svcheck50.json
const L = require('./lib50'), fs = require('fs'), path = require('path');
const AREAS = [
  ['FR', 'Ardeche', 44.735, 4.355], ['FR', 'Paris Opera', 48.8708, 2.332], ['FR', 'Lyon', 45.76, 4.834], ['FR', 'Grenoble', 45.1885, 5.7245],
  ['NL', 'Amsterdam', 52.3676, 4.9041], ['NL', 'Utrecht', 52.0907, 5.1214], ['NL', 'Zeeland', 51.4988, 3.6109],
  ['JP', 'Shibuya', 35.6595, 139.7005], ['JP', 'Osaka Namba', 34.666, 135.501], ['JP', 'Sapporo', 43.0618, 141.3545],
  ['BE', 'Liege', 50.6326, 5.5797], ['BE', 'Namur', 50.4674, 4.8718], ['BE', 'Spa', 50.492, 5.864] ];
(async () => {
  const H = await L.open(path.join(__dirname, '../work/site50/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwSurveyPack === 'function' && typeof RWNet === 'object', { timeout: 120000 });
  const all = [];
  for (const [cc, name, la, lo] of (process.env.ONLY ? AREAS.filter(a => a[0] === process.env.ONLY) : AREAS)) {
    const r = await H.page.evaluate(async (cc, la, lo) => {
      const F = rwFrame(la, lo), K = { o: [la, lo], cc }; rwUseRules(K);
      const J = await RWNet.overpass(`[out:json][timeout:90];way[highway~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link|road)$"](around:1200,${la},${lo});out tags geom;`, 120000);
      const d = 0.0115, b = [la - d, lo - d / Math.cos(la * D2R), la + d, lo + d / Math.cos(la * D2R)];
      const src = RW_SVS[cc]; let IX; try { IX = await rwSvFetch(src, [b], F, null); } catch (e) { return { err: String(e).slice(0, 80) }; }
      const rows = []; let km = 0, kmR = 0;
      for (const e of J.elements || []) { const t = e.tags || {}, g = e.geometry || []; if (g.length < 2) continue; const X = [], Z = []; for (const p of g) { const q = F.xz(p.lat, p.lon); X.push(q[0]); Z.push(q[1]); }
        let inside = true; for (const p of g) if (Math.abs(p.lat - la) > d * 0.9 || Math.abs(p.lon - lo) > d * 0.9 / Math.cos(la * D2R)) { inside = false; break; } if (!inside) continue;
        const exp = rwWidthOf(t, false), R = rwSvRoad(IX, X, Z, exp); let c = 0; const v = []; for (let i = 0; i < R.N; i++) if (R.W[i] > 0) { c++; v.push(R.W[i]); }
        km += R.len / 1000; if (c < 4) { rows.push({ hw: t.highway, n: 0 }); continue; } kmR += c * RW_SVD / 1000; v.sort((a, b) => a - b);
        const wt = parseFloat(String(t.width || t['width:carriageway'] || t.est_width || '').replace(',', '.'));
        rows.push({ hw: t.highway, ln: parseInt(t.lanes, 10) || 0, one: rwLaneTags(t).one ? 1 : 0, sw: t.sidewalk || (t['sidewalk:both'] ? 'both' : '') || '', exp: +exp.toFixed(2), sv: +v[v.length >> 1].toFixed(2), osm: wt > 1 && wt < 60 ? wt : null, est: t.est_width ? 1 : 0, nIGN: R.n, len: +R.len.toFixed(0) }); }
      return { items: IX.n, km: +km.toFixed(1), kmR: +kmR.toFixed(1), rows };
    }, cc, la, lo);
    if (r.err) { console.log(cc, name, 'failed', r.err); continue; }
    const pairs = r.rows.filter(x => x.n !== 0 && x.osm != null), d = pairs.map(x => x.sv - x.osm).sort((a, b) => a - b), ad = d.map(Math.abs).sort((a, b) => a - b);
    const byLanes = {}; for (const x of r.rows) { if (x.n === 0) continue; const k = (x.one ? 'one ' : '') + (x.ln || '?') + (x.sw && x.sw !== 'no' && x.sw !== 'none' && x.sw !== 'separate' ? '+sw' : ''); (byLanes[k] = byLanes[k] || []).push(x.sv); }
    const med = a => { const s = a.slice().sort((p, q) => p - q); return s.length ? +s[s.length >> 1].toFixed(1) : null; };
    const line = { cc, name, items: r.items, km: r.km, read: r.km ? Math.round(100 * r.kmR / r.km) : 0, pairs: pairs.length, medAbs: ad.length ? +ad[ad.length >> 1].toFixed(2) : null, medDiff: d.length ? +d[d.length >> 1].toFixed(2) : null, within1: ad.length ? Math.round(100 * ad.filter(v => v <= 1).length / ad.length) : null,
      byLanes: Object.fromEntries(Object.entries(byLanes).filter(([k, v]) => v.length >= 3).map(([k, v]) => [k, med(v) + ' (' + v.length + ')'])) };
    all.push(Object.assign({}, line, { rows: r.rows })); console.log(JSON.stringify(line));
  }
  fs.writeFileSync(path.join(__dirname, '../results/svcheck50.json'), JSON.stringify(all));
  console.log('net', JSON.stringify(L.stats)); await H.close();
})();
