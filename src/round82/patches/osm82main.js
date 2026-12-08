// ==== ROUND 82: THE MAP'S PLANTS AND SIGNS, AS IT RECORDS THEM ====
// What the pack keeps besides round 59's points, for every course the builder makes (rwBuildPack: the map editor's and the
// game's own alike) - all of it from OpenStreetMap, nothing guessed:
// - the woods, scrub, orchards and vineyards whose map tags say what grows there (leaf type, leaf cycle, genus or species,
//   an orchard's trees): K.vg, each area's outline with its tags;
// - every tree the map has, with its species, height, crown and girth where the map gives them: K.tr; every row of
//   trees with its: K.trw;
// - what stands by the roads besides round 59's points: level crossings, traffic calming, hazards marked at a point,
//   milestones with their distance, guideposts, mountain passes with their names and heights, the places' names (for the
//   signs at their limits), and the signs the map hangs on whole roads (a traffic_sign on a way): K.sg;
// - every road's tags that say what signs stand along it - its speed limit (each way, and why: a sign, or a town's or
//   the country's rule), overtaking, height, weight and width limits, hazards, one-way, priority, name and number: K.nt,
//   by the way's map id.
// (the map's query for these, for a box: the same as the builder's own box query asks for, so a course made before this
// round can be brought up to date - see the pack enrichment)
function rw82Query(bb) {
  return `[out:json][timeout:170][maxsize:536870912];(way[landuse~"^(forest|orchard|plant_nursery|vineyard)$"](${bb});relation[landuse~"^(forest|orchard|vineyard)$"][type=multipolygon](${bb});` +
    `way[natural~"^(wood|scrub|heath|tree_row)$"](${bb});relation[natural~"^(wood|scrub|heath)$"][type=multipolygon](${bb});node[natural~"^(tree|shrub)$"](${bb});` +
    `way[traffic_sign](${bb});node[traffic_sign](${bb});node[railway=level_crossing](${bb});node[traffic_calming](${bb});node[hazard](${bb});node[highway~"^(milestone|stop|give_way)$"](${bb});` +
    `node[place~"^(city|town|village|hamlet|suburb|quarter|neighbourhood|isolated_dwelling|locality)$"](${bb});node[tourism=information][information~"^(guidepost|route_marker)$"](${bb});node[mountain_pass=yes](${bb});` +
    `);out body geom qt;way[highway](${bb});out tags qt;`;
}
// (the clauses the builder's own box query adds for them)
const RW82_BOXQ = (bb) => `way[traffic_sign](${bb});node[railway=level_crossing](${bb});node[traffic_calming](${bb});node[hazard](${bb});node[natural=shrub](${bb});node[place~"^(city|town|village|hamlet|suburb|quarter|neighbourhood|isolated_dwelling|locality)$"](${bb});node[mountain_pass=yes](${bb});`;
// (the map's words for a plant's leaves: n needles, b broad, m mixed, x none; e evergreen, d deciduous, m mixed)
function rw82Leaf(t) {
  const L = (t.leaf_type || '').toLowerCase(), C = (t.leaf_cycle || '').toLowerCase(), W = (t.wood || '').toLowerCase();
  const lt = /^needle/.test(L) ? 'n' : /^broad/.test(L) ? 'b' : L === 'mixed' ? 'm' : L === 'leafless' ? 'x' : W === 'coniferous' ? 'n' : W === 'deciduous' ? 'b' : W === 'mixed' ? 'm' : '';
  const cy = C === 'evergreen' ? 'e' : C === 'deciduous' ? 'd' : /^(semi_|mixed)/.test(C) ? 'm' : W === 'deciduous' ? 'd' : '';
  return { lt, cy };
}
// (its genus and species as the map writes them, lower case: 'pinus sylvestris', 'quercus', ...)
function rw82Taxon(t) { const s = String(t.species || t.taxon || t.genus || t['species:en'] || t['genus:en'] || '').toLowerCase().replace(/[^a-z \-]/g, ' ').trim().split(/\s+/).slice(0, 2).join(' '); return s.slice(0, 32); }
function rw82Extras(els, F, near, R, ids, nearFar) {
  const xz = (la, lo) => { const q = F.xz(la, lo); return [rwR(q[0]), rwR(q[1])]; }, toXZ = g => { const X = [], Z = []; for (const p of g) { const q = F.xz(p.lat, p.lon); X.push(rwR(q[0])); Z.push(rwR(q[1])); } return [X, Z]; };
  const vg = [], tr = [], trw = [], sg = [], nt = {}, num = v => { const n = rwNum(v); return n > 0 ? n : undefined; };
  const nearAny = (X, Z, r) => { for (let k = 0; k < X.length; k += Math.max(1, X.length >> 6)) if (near(X[k], Z[k]) <= r) return true; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < X.length; k++) { x0 = Math.min(x0, X[k]); x1 = Math.max(x1, X[k]); z0 = Math.min(z0, Z[k]); z1 = Math.max(z1, Z[k]); } const h = Math.hypot(x1 - x0, z1 - z0) / 2; return near((x0 + x1) / 2, (z0 + z1) / 2) <= r + h; };
  for (const el of els.values()) {
    const t = el.tags || {};
    if (el.type === 'node') {
      if (el.lat == null) continue; const q = xz(el.lat, el.lon), d = near(q[0], q[1]);
      if ((t.natural === 'tree' || t.natural === 'shrub') && d <= R) { const L = rw82Leaf(t); tr.push({ x: q[0], z: q[1], h: num(t.height), cd: num(t.diameter_crown), cf: num(t.circumference), g: rw82Taxon(t) || undefined, lt: L.lt || undefined, cy: L.cy || undefined, dn: /^(avenue|urban|landmark|natural_monument|park)$/.test(t.denotation || '') ? t.denotation.slice(0, 16) : undefined, sh: t.natural === 'shrub' ? 1 : undefined }); continue; }
      if (t.railway === 'level_crossing' && d <= R) { sg.push({ k: 'rlx', x: q[0], z: q[1], b: (t['crossing:barrier'] || '').slice(0, 10) || undefined, l: t['crossing:light'] === 'yes' ? 1 : undefined, bl: t['crossing:bell'] === 'yes' ? 1 : undefined, ts: t.traffic_sign ? String(t.traffic_sign).slice(0, 40) : undefined }); continue; }
      if (t.traffic_calming && t.traffic_calming !== 'no' && d <= R) { sg.push({ k: 'calm', x: q[0], z: q[1], ty: String(t.traffic_calming).slice(0, 14) }); continue; }
      if (t.hazard && d <= R) { sg.push({ k: 'hz', x: q[0], z: q[1], ty: String(t.hazard).slice(0, 24), dd: /^(forward|backward|both)$/.test(t.direction || '') ? t.direction[0] : undefined }); continue; }
      if (t.highway === 'milestone' && d <= R) { sg.push({ k: 'mile', x: q[0], z: q[1], ds: (String(t.distance || t.pk || t['railway:position'] || '').match(/[0-9]+([.,][0-9]+)?/) || [])[0], rf: t.ref ? String(t.ref).slice(0, 14) : undefined, op: t.operator ? String(t.operator).slice(0, 20) : undefined }); continue; }
      if (t.place && t.name && (nearFar ? nearFar(q[0], q[1]) : d) <= R + 3000) { sg.push({ k: 'place', x: q[0], z: q[1], nm: String(t.name).slice(0, 30), ty: t.place, pop: num(t.population) }); continue; }
      if (t.tourism === 'information' && /^(guidepost|route_marker)$/.test(t.information || '') && d <= R) { sg.push({ k: 'guide', x: q[0], z: q[1], nm: t.name ? String(t.name).slice(0, 30) : undefined, ele: num(t.ele) }); continue; }
      if (t.mountain_pass === 'yes' && d <= R) { sg.push({ k: 'pass', x: q[0], z: q[1], nm: t.name ? String(t.name).slice(0, 30) : undefined, ele: num(t.ele) }); continue; }
      continue;
    }
    // (a road: its tags that tell of its signs, by its id - kept for the roads the pack has)
    if (el.type === 'way' && t.highway && (!ids || ids.has(el.id))) {
      const o = {}, put = (k, v) => { if (v != null && v !== '') o[k] = v; };
      put('ms', t.maxspeed && String(t.maxspeed).slice(0, 14)); put('msf', t['maxspeed:forward'] && String(t['maxspeed:forward']).slice(0, 14)); put('msb', t['maxspeed:backward'] && String(t['maxspeed:backward']).slice(0, 14));
      put('mst', String(t['maxspeed:type'] || t['source:maxspeed'] || t['zone:traffic'] || t['zone:maxspeed'] || '').slice(0, 20)); put('ot', t.overtaking && String(t.overtaking).slice(0, 10));
      put('mh', num(t.maxheight)); put('mw', num(t.maxweight)); put('mwd', num(t.maxwidth)); put('hz', t.hazard && String(t.hazard).slice(0, 24)); put('pr', t.priority_road && String(t.priority_road).slice(0, 12));
      put('nm', t.name && String(t.name).slice(0, 30)); put('ref', t.ref && String(t.ref).slice(0, 14)); put('ow', t.oneway && String(t.oneway).slice(0, 4)); put('jn', t.junction && String(t.junction).slice(0, 12));
      put('ts', t.traffic_sign && String(t.traffic_sign).slice(0, 60)); put('tsf', t['traffic_sign:forward'] && String(t['traffic_sign:forward']).slice(0, 60)); put('tsb', t['traffic_sign:backward'] && String(t['traffic_sign:backward']).slice(0, 60));
      if (Object.keys(o).length) nt[el.id] = o;
    }
    // (a way the map hangs a sign on: the sign at its start for the way's own direction, at its end for the other)
    if (el.type === 'way' && el.geometry && el.geometry.length > 1 && !el.geometry.some(p => !p) && (t.traffic_sign || t['traffic_sign:forward'] || t['traffic_sign:backward']) && t.highway) {
      const g = el.geometry, n = g.length;
      for (const [code, a, b, dd] of [[t['traffic_sign:forward'] || (t['traffic_sign:backward'] ? null : t.traffic_sign), 0, 1, 'f'], [t['traffic_sign:backward'], n - 1, n - 2, 'b']]) {
        if (!code) continue; const p = xz(g[a].lat, g[a].lon), q2 = xz(g[b].lat, g[b].lon); if (near(p[0], p[1]) > R) continue;
        sg.push({ k: 'wsign', x: p[0], z: p[1], ts: String(code).slice(0, 60), rh: +Math.atan2(q2[0] - p[0], q2[1] - p[1]).toFixed(3), ms: num(t.maxspeed), nm: /city_limit/.test(code) ? (t.name ? String(t.name).slice(0, 24) : undefined) : undefined }); } }
    // (areas: what grows there as the map says)
    const lk = rwLcOf(t); if (!lk || !/^(forest|scrub|heath|orchard|vineyard|park)$/.test(lk)) continue;
    const L = rw82Leaf(t), g = rw82Taxon(t), trs = t.trees ? String(t.trees).slice(0, 30) : '', crop = t.crop ? String(t.crop).slice(0, 20) : '';
    const tagged = L.lt || L.cy || g || trs || crop || (lk === 'orchard' && t.landuse === 'plant_nursery'); if (!tagged) continue;
    let rings = null; if (el.type === 'relation') { if (!el.members) continue; const rr = rwRings(el.members); if (!rr.outer.length) continue; rings = { o: rr.outer.map(toXZ), in: rr.inner.map(toXZ) }; }
    else { const gm = el.geometry; if (!gm || gm.length < 4 || gm.some(p => !p) || gm[0].lat !== gm[gm.length - 1].lat || gm[0].lon !== gm[gm.length - 1].lon) continue; rings = { o: [toXZ(gm)], in: [] }; }
    const keep = rings.o.filter(([X, Z]) => X.length > 3 && nearAny(X, Z, R + 200)); if (!keep.length) continue;
    const S = r => r.map(([X, Z]) => rwSimpRing(X, Z, 1)).filter(([X]) => X.length > 3);
    vg.push({ k: lk, o: S(keep), in: S(rings.in || []), lt: L.lt || undefined, cy: L.cy || undefined, g: g || undefined, tr: trs || undefined, cr: crop || undefined, nu: t.landuse === 'plant_nursery' ? 1 : undefined });
  }
  // (rows of trees: each run of one within reach, with its tags)
  for (const el of els.values()) { const t = el.tags || {}; if (el.type !== 'way' || t.natural !== 'tree_row' || !el.geometry || el.geometry.length < 2 || el.geometry.some(p => !p)) continue;
    const [X, Z] = toXZ(el.geometry); if (!nearAny(X, Z, R)) continue; const [SX, SZ] = rwSimp(X, Z, 0.5), L = rw82Leaf(t);
    trw.push({ x: SX, z: SZ, h: num(t.height), g: rw82Taxon(t) || undefined, lt: L.lt || undefined, cy: L.cy || undefined, dn: t.denotation ? String(t.denotation).slice(0, 12) : undefined }); }
  return { vg, tr, trw, sg, nt, r82: 1 };
}
