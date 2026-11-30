// ==== ROUND 59: THE MAP'S BUILDINGS AS BUILT, AND WHAT STANDS BY ITS ROADS ====
// What a course keeps of its place besides its roads (round 46's buildings, land, walls, trees, lamps and power lines):
// - each building's tags that shape it and say what it is for (its roof's direction, its use), and the map's building
//   parts (a church's tower, a block's upper floors over a passage, a tower on its podium), drawn as the map's 3D
//   building scheme has them;
// - car parks, their bays where the map draws them;
// - what stands by the roads as the map has it, each where it is: street lamps as they are mounted, traffic signals,
//   signs by their codes, bus stops, bollards, gates and barriers, benches, bins, post boxes, phones, hydrants,
//   advertising columns and boards, flagpoles, street cabinets, crosses; power lines with their towers and poles, their
//   wires by the circuits they carry; and from further off, what stands on the skyline: wind turbines as tall as their
//   makers built them, masts, chimneys and water towers;
// - on the Ring's courses (Rhineland-Palatinate), every building as the state survey measured it in 3D (its LoD2
//   model: walls, roof faces, use): see rw59L2Draw.

// ---- the map's extra things (the pack builder's, rwBuildPack, and the harness's for the game's own courses) ----
// (the query for a box: buildings and their parts with all their tags, car parks and bays, the roads (for the way a sign
// faces), and every point the game draws)
function rw59Query(bb) {
  return `[out:json][timeout:180][maxsize:536870912];(way[building](${bb});relation[building][type=multipolygon](${bb});way["building:part"](${bb});relation["building:part"][type=multipolygon](${bb});` +
    `way[amenity~"^(parking|parking_space|fuel)$"](${bb});relation[amenity=parking][type=multipolygon](${bb});way[highway](${bb});way[power~"^(line|minor_line)$"](${bb});way[barrier=bollard](${bb});` +
    `node[highway~"^(street_lamp|traffic_signals|stop|give_way|crossing|bus_stop|milestone|speed_camera)$"](${bb});node[traffic_sign](${bb});node[power~"^(pole|tower|portal)$"](${bb});` +
    `node[barrier~"^(bollard|gate|lift_gate|swing_gate|tyres|block|cycle_barrier)$"](${bb});node[amenity~"^(bench|post_box|telephone|waste_basket|recycling|vending_machine|charging_station|shelter)$"](${bb});` +
    `node[emergency=fire_hydrant](${bb});node[advertising](${bb});node[man_made~"^(flagpole|street_cabinet|cross)$"](${bb});node[historic=wayside_cross](${bb});node[tourism=information](${bb});node[leisure=picnic_table](${bb});node[natural=tree](${bb});node[public_transport=platform][bus=yes](${bb}););out body geom qt;`;
}
// (and from further off, what stands high enough to be seen from the course: turbines, masts, towers, chimneys)
function rw59WideQuery(bb) {
  return `[out:json][timeout:180];(node[power=generator]["generator:source"=wind](${bb});way[power=generator]["generator:source"=wind](${bb});node[man_made~"^(mast|tower|chimney|water_tower)$"][height](${bb});way[man_made~"^(chimney|water_tower|tower)$"][height](${bb}););out body geom qt;`;
}
// (a building's use, for the shape it is built to: the map's own words for what it is and what it holds)
function rw59Use(t) {
  const b = t.building, a = t.amenity || '', s = t.shop, o = t.office, tu = t.tourism || '', mm = t.man_made || '';
  if (a === 'fuel' || b === 'fuel') return 'fuel';
  if (b === 'parking' || t.parking === 'multi-storey' || a === 'parking' && /^(multi-storey|rooftop)$/.test(t.parking || '')) return 'park';
  if (b === 'grandstand' || t.leisure === 'stadium' && b === 'roof') return 'stand';
  if (a === 'place_of_worship' || /^(church|chapel|cathedral|basilica|mosque|temple|shrine|synagogue)$/.test(b || '')) return 'church';
  if (b === 'transformer_tower' || t.power === 'substation' && b !== 'yes' && b !== 'roof') return 'trafo';
  if (b === 'greenhouse' || b === 'glasshouse') return 'green';
  if (b === 'garage' || b === 'garages' || b === 'carport') return b === 'carport' ? 'roof' : 'garage';
  if (b === 'roof' || b === 'canopy') return 'roof';
  if (/^(barn|cowshed|stable|farm_auxiliary|sty|silo)$/.test(b || '')) return 'barn';
  if (/^(industrial|warehouse|factory|manufacture|hangar|storage_tank)$/.test(b || '') || t.landuse === 'industrial') return 'ind';
  if (s || /^(retail|supermarket|kiosk|commercial)$/.test(b || '') || /^(restaurant|cafe|fast_food|pub|bar|bank|pharmacy)$/.test(a)) return /^(supermarket|wholesale|doityourself|car|furniture)$/.test(s || '') || b === 'supermarket' ? 'mall' : 'shop';
  if (o || b === 'office' || b === 'government' || a === 'townhall') return 'office';
  if (/^(hotel|motel|hostel|guest_house)$/.test(tu) || b === 'hotel') return 'hotel';
  if (/^(school|college|university|kindergarten)$/.test(a) || /^(school|college|university|kindergarten)$/.test(b || '')) return 'school';
  if (/^(hospital|clinic)$/.test(a) || b === 'hospital') return 'hosp';
  if (a === 'fire_station' || b === 'fire_station') return 'fire';
  if (mm === 'tower' || b === 'tower' || mm === 'water_tower') return 'tower';
  if (b === 'apartments' || b === 'residential' && (rwNum(t['building:levels']) >= 4)) return 'apt';
  if (b === 'ruins' || t.ruins === 'yes') return 'ruin';
  if (/^(house|detached|semidetached_house|terrace|bungalow|residential|farm)$/.test(b || '')) return 'house';
  if (/^(shed|hut|cabin|kiosk|service|toilets|bunker)$/.test(b || '')) return 'shed';
  return '';
}
// (a compass bearing in the map's degrees, or its letters, as the pack's heading: x east, z south; null if none)
function rw59Bear(v) {
  if (v == null) return null; const s = String(v).trim().toUpperCase(), L = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5, S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5 };
  const d = s in L ? L[s] : parseFloat(s); if (!isFinite(d)) return null; return d * Math.PI / 180; // (atan2(x, -z) of the direction: the game's heading for "toward bearing d" is d with z flipped: see rw59Hd)
}
// (a heading as the game measures it, atan2(dx, dz), for a bearing d: east is +x, north is -z)
const rw59Hd = d => Math.atan2(Math.sin(d), -Math.cos(d));
// what kind of thing a point is (the kinds the game draws); '' for none
function rw59PtKind(t) {
  if (t.natural === 'tree') return 'tree';
  const hw = t.highway || '', ba = t.barrier || '', am = t.amenity || '', mm = t.man_made || '';
  if (hw === 'street_lamp') return 'lamp'; if (hw === 'traffic_signals') return 'signals'; if (hw === 'stop') return 'stop'; if (hw === 'give_way') return 'giveway'; if (hw === 'crossing') return 'crossing';
  if (hw === 'bus_stop' || t.public_transport === 'platform' && t.bus === 'yes') return 'bus'; if (hw === 'milestone') return 'mile'; if (hw === 'speed_camera') return 'camera';
  if (t.traffic_sign && !/^(none|no)$/.test(t.traffic_sign) && !t.highway && !t.barrier) return 'sign';
  if (t.power === 'tower' || t.power === 'portal') return 'tower'; if (t.power === 'pole') return 'pole';
  if (ba === 'tyres') return 'tyres'; if (ba === 'bollard') return 'bollard'; if (ba === 'lift_gate') return 'lift'; if (/gate/.test(ba)) return 'gate'; if (ba === 'block') return 'block'; if (ba === 'cycle_barrier') return 'cycleb';
  if (am === 'bench') return 'bench'; if (am === 'post_box') return 'postbox'; if (am === 'telephone') return 'phone'; if (am === 'waste_basket') return 'bin'; if (am === 'recycling' && t.recycling_type !== 'centre') return 'recycle';
  if (am === 'vending_machine') return 'vend'; if (am === 'charging_station') return 'charge'; if (am === 'shelter') return 'shelter';
  if (t.emergency === 'fire_hydrant') return /^(underground|wall|pipe)$/.test(t['fire_hydrant:type'] || '') ? '' : 'hydrant';
  if (t.advertising === 'column') return 'adcol'; if (/^(billboard|board|poster_box)$/.test(t.advertising || '')) return 'board';
  if (mm === 'flagpole') return 'flag'; if (mm === 'street_cabinet') return 'cabinet'; if (mm === 'cross' || t.historic === 'wayside_cross') return 'cross';
  if (t.tourism === 'information' && /^(board|map)$/.test(t.information || '')) return 'info'; if (t.leisure === 'picnic_table') return 'picnic';
  return '';
}
// a road's width as the map gives it, else by its class (for where a sign or signal stands beside it)
function rw59RoadW(t) { const w = rwNum(t.width); if (w > 1) return w; const l = rwNum(t.lanes); if (l > 0) return l * 3.1;
  return { motorway: 11, trunk: 9, primary: 7.5, secondary: 7, tertiary: 6.2, unclassified: 5, residential: 5.5, living_street: 4.5, service: 3.5, track: 3, path: 1.5, footway: 2, cycleway: 2, pedestrian: 5, raceway: 9 }[(t.highway || '').replace('_link', '')] || 4; }
// The extras from a fetch's elements (els: a Map of the map's elements; F the pack's frame; near(x, z) the distance from
// the course's line; R the corridor kept), and each of the pack's buildings (bld) given its map's tags. Returns
// { bpart, pk, ps, pt, pw }.
function rw59Extras(els, F, near, R, bld, look) {
  const xz = (la, lo) => { const q = F.xz(la, lo); return [rwR(q[0]), rwR(q[1])]; }, ringA = (X, Z) => { let a = 0; for (let k = 0, j = X.length - 1; k < X.length; j = k++) a += (X[j] + X[k]) * (Z[j] - Z[k]); return a / 2; };
  const inRing = (x, z, X, Z) => { let c = false; for (let k = 0, j = X.length - 1; k < X.length; j = k++) if ((Z[k] > z) !== (Z[j] > z) && x < (X[j] - X[k]) * (z - Z[k]) / (Z[j] - Z[k]) + X[k]) c = !c; return c; };
  const ringsOf = el => { if (el.type === 'relation') { if (!el.members) return null; const rr = rwRings(el.members); return rr.outer.map(g => g.map(p => xz(p.lat, p.lon))); }
    const g = el.geometry; if (!g || g.length < 4 || g.some(p => !p) || g[0].lat !== g[g.length - 1].lat || g[0].lon !== g[g.length - 1].lon) return null; return [g.map(p => xz(p.lat, p.lon))]; };
  const nearAny = P => P.some((p, k) => k % Math.max(1, P.length >> 4) === 0 && near(p[0], p[1]) <= R);
  // (the roads: each node's place on its ways, so a sign there knows the way it faces)
  const nodeWays = new Map();
  for (const el of els.values()) { if (el.type !== 'way' || !el.tags || !el.tags.highway || !el.nodes || !el.geometry) continue;
    el.nodes.forEach((id, k) => { (nodeWays.get(id) || nodeWays.set(id, []).get(id)).push({ el, k }); }); }
  const headOf = (el, k) => { const g = el.geometry, a = g[Math.max(0, k - 1)], b = g[Math.min(g.length - 1, k + 1)]; if (!a || !b) return 0; const p = F.xz(a.lat, a.lon), q = F.xz(b.lat, b.lon); return Math.atan2(q[0] - p[0], q[1] - p[1]); };
  // buildings: the map's tags each of the pack's outlines stands for (matched by its middle, as round 57 matched them)
  const OB = [];
  for (const el of els.values()) { const t = el.tags || {}; if (!t.building || t.building === 'no') continue; const RR = ringsOf(el); if (!RR || !RR.length) continue;
    const P = RR[0]; let cx = 0, cz = 0; for (const p of P) { cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length; OB.push({ el, t, cx, cz, a: Math.abs(ringA(P.map(p => p[0]), P.map(p => p[1]))) }); }
  const OH = new SHash(30); OB.forEach((o, k) => OH.add(o.cx, o.cz, k));
  // the parts, each drawn as the map's 3D scheme has it (its own height, base, roof); their building drawn by them
  const bpart = [];
  for (const el of els.values()) { const t = el.tags || {}; if (!t['building:part'] || t['building:part'] === 'no') continue; const RR = ringsOf(el); if (!RR) continue;
    for (const P0 of RR) { if (!nearAny(P0)) continue; const [X, Z] = rwSimpRing(P0.map(p => p[0]), P0.map(p => p[1]), 0.15); if (X.length < 4) continue; X.pop(); Z.pop(); const A = Math.abs(ringA(X, Z)); if (A < 2) continue;
      let cx = 0, cz = 0; for (let k = 0; k < X.length; k++) { cx += X[k]; cz += Z[k]; } cx /= X.length; cz /= X.length;
      const B = rwBuilding(Object.assign({}, t, { building: t['building:part'] === 'yes' ? (t.building || 'yes') : t['building:part'] }), A, look); if (!(rwNum(t.height) > 0) && !(rwNum(t['building:levels']) > 0)) continue; // (a part without a height is not drawn by the 3D scheme's renderers either)
      bpart.push(Object.assign({ x: X.map(rwR), z: Z.map(rwR), cx: rwR(cx), cz: rwR(cz), a: Math.round(A), u: rw59Use(Object.assign({}, t, { building: t['building:part'] })) || undefined, rs: /^(dome|onion)$/.test(t['roof:shape'] || '') ? t['roof:shape'] : undefined, rd: rw59Bear(t['roof:direction']) != null ? +rw59Bear(t['roof:direction']).toFixed(3) : undefined, ro: t['roof:orientation'] === 'across' ? 1 : undefined, pk: t['building:part'] }, B)); } }
  // (each of the pack's buildings: its map tags' use, roof direction, and whether parts stand for it; a filling station's
  // forecourt, for the canopy over it)
  const fuelR = []; for (const el of els.values()) { const t = el.tags || {}; if (t.amenity !== 'fuel' || el.type === 'node') continue; const RR = ringsOf(el); if (RR) for (const P of RR) fuelR.push([P.map(p => p[0]), P.map(p => p[1])]); }
  for (const b of bld || []) { let best = -1, bd = 1e18; OH.query(b.cx, b.cz, 20, k => { const o = OB[k], d = (o.cx - b.cx) ** 2 + (o.cz - b.cz) ** 2; if (d < bd && o.a < b.a * 2.5 && o.a > b.a / 2.5) { bd = d; best = k; } });
    if (best >= 0 && bd < Math.max(9, b.a * 0.1)) { const o = OB[best], t = o.t; b.id = o.el.id; const u = rw59Use(t); if (u) b.u = u; const rd = rw59Bear(t['roof:direction']); if (rd != null) b.rd = +rd.toFixed(3); if (t['roof:orientation'] === 'across') b.ro = 1; if (t.name && !b.name) b.name = String(t.name).slice(0, 40);
      if (/^(dome|onion)$/.test(t['roof:shape'] || '')) b.rs = t['roof:shape']; if (u === 'stand') { const hs = rwNum(t.height) || rwNum(t['building:levels']) * 3; if (hs > 0) b.hs = hs; } }
    if ((b.u === 'roof' || !b.u && b.k === 8) && fuelR.some(P => inRing(b.cx, b.cz, P[0], P[1]))) b.u = 'fuel'; // (a canopy over a filling station's forecourt: its pumps under it)
    b.bp = bpart.some(p => inRing(p.cx, p.cz, b.x, b.z)) ? 1 : undefined; }
  // car parks (their outlines, what kind) and the bays the map draws
  const pk = [], ps = [];
  for (const el of els.values()) { const t = el.tags || {}; if (t.amenity !== 'parking' && t.amenity !== 'parking_space') continue; const RR = ringsOf(el); if (!RR) continue;
    for (const P0 of RR) { if (!nearAny(P0)) continue; const [X, Z] = rwSimpRing(P0.map(p => p[0]), P0.map(p => p[1]), 0.15); if (X.length < 4) continue; X.pop(); Z.pop(); const A = Math.abs(ringA(X, Z)); if (A < 6) continue;
      if (t.amenity === 'parking_space') ps.push({ x: X.map(rwR), z: Z.map(rwR), dis: t.wheelchair === 'yes' || t['parking_space'] === 'disabled' ? 1 : undefined });
      else { const kind = t.parking || 'surface'; if (/^(underground|multi-storey|rooftop)$/.test(kind) || t.building) continue; pk.push({ x: X.map(rwR), z: Z.map(rwR), a: Math.round(A), cap: rwNum(t.capacity) || undefined, k: kind === 'surface' ? undefined : kind.slice(0, 12), sf: t.surface ? String(t.surface).slice(0, 12) : undefined }); } } }
  // the points, each where it is, with what decides how it looks and which way it faces
  const pt = [];
  for (const el of els.values()) { if (el.type !== 'node' || !el.tags) continue; const t = el.tags, k = rw59PtKind(t); if (!k) continue; const q = xz(el.lat, el.lon); if (near(q[0], q[1]) > R) continue;
    const o = { k, x: q[0], z: q[1] }, h = rwNum(t.height); if (h > 0) o.h = h;
    const dv = t.direction || t['traffic_sign:direction'] || t['traffic_signals:direction'] || t['light:direction'] || t['camera:direction'];
    const W = nodeWays.get(el.id) || [], main = W.find(w => w.el.tags.highway !== 'footway' && w.el.tags.highway !== 'path' && w.el.tags.highway !== 'cycleway') || W[0];
    if (main) { o.ww = +rw59RoadW(main.el.tags).toFixed(1); o.rh = +headOf(main.el, main.k).toFixed(3); } // (the road it stands on: its width and its way's heading there)
    if (/^(forward|backward|both)$/.test(dv || '')) o.dd = dv[0]; else { const b = rw59Bear(dv); if (b != null) o.d = +rw59Hd(b).toFixed(3); }
    if (k === 'signals' || k === 'stop' || k === 'giveway') o.ap = W.filter(w => !/^(footway|path|cycleway|steps)$/.test(w.el.tags.highway)).map(w => [+headOf(w.el, w.k).toFixed(3), w.k === 0 ? 1 : w.k === w.el.nodes.length - 1 ? 2 : 0]); // (the ways through it: their heading there, and whether one starts (1) or ends (2) at it)
    if (k === 'sign' || t.traffic_sign) o.ts = String(t.traffic_sign || '').slice(0, 60) || undefined;
    if (/city_limit/.test(t.traffic_sign || '')) { o.nm = String(t.name || t['city_limit:name'] || '').slice(0, 24) || undefined; o.cl = /^(begin|end)$/.test(t.city_limit || '') ? t.city_limit[0] : undefined; }
    if (/maxspeed/.test(t.traffic_sign || '') && rwNum(t.maxspeed) > 0) o.ms = Math.round(rwNum(t.maxspeed));
    if (k === 'lamp') { o.lm = (t.lamp_mount || t['light:mount'] || '').slice(0, 20) || undefined; o.s = (t.support || '').slice(0, 20) || undefined; const n = rwNum(t['light:count']); if (n > 1) o.n = n; }
    if (k === 'bus') { if (t.shelter === 'yes') o.sh = 1; if (t.bench === 'yes') o.bn = 1; }
    if (k === 'pole' || k === 'tower') { o.m = (t.material || '').slice(0, 12) || undefined; o.ds = (t.design || t['tower:type'] || t.structure || '').slice(0, 20) || undefined; if (t.power === 'portal') o.pt = 1; }
    if (t.colour) o.c = String(t.colour).slice(0, 12); if (k === 'hydrant' && t['fire_hydrant:type']) o.ty = t['fire_hydrant:type'].slice(0, 12); if (k === 'cabinet' && t.utility) o.ty = t.utility.slice(0, 12); if (t.support && k !== 'lamp') o.s = String(t.support).slice(0, 16);
    if (k === 'bench' && t.backrest === 'no') o.nb = 1;
    if (k === 'crossing') { const cr = t['crossing:markings'] === 'no' ? 'unmarked' : t.crossing || ''; if (cr) o.cr = cr.slice(0, 14); }
    pt.push(o); }
  // bollards the map draws as lines (a row of them): one every 1.5 m along it
  for (const el of els.values()) { if (el.type !== 'way' || !el.tags || el.tags.barrier !== 'bollard' || !el.geometry) continue; const P = el.geometry.map(p => xz(p.lat, p.lon));
    for (let k = 0; k + 1 < P.length; k++) { const L = Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]), m = Math.max(1, Math.round(L / 1.5)); for (let q = 0; q < m; q++) { const x = rwR(P[k][0] + (P[k + 1][0] - P[k][0]) * q / m), z = rwR(P[k][1] + (P[k + 1][1] - P[k][1]) * q / m); if (near(x, z) <= R) pt.push({ k: 'bollard', x, z }); } } }
  // power lines: each line's points, each a tower or pole as the map has it (its kind, height, material), the line's
  // voltage and circuits
  const pw = [], sup = new Map(); for (const el of els.values()) if (el.type === 'node' && el.tags && /^(tower|pole|portal)$/.test(el.tags.power || '')) sup.set(el.id, el.tags);
  for (const el of els.values()) { const t = el.tags || {}; if (el.type !== 'way' || !/^(line|minor_line)$/.test(t.power || '') || !el.geometry || /underground|underwater/.test(t.location || '')) continue;
    const P = el.geometry.map(p => xz(p.lat, p.lon)); if (!nearAny(P)) continue; const V = String(t.voltage || '').split(/;/).map(v => rwNum(v) / 1000).filter(v => v > 0), cab = String(t.cables || '').split(/;/).map(v => rwNum(v)).filter(v => v > 0);
    const s = (el.nodes || []).map(id => { const g = sup.get(id); if (!g) return 0; return g.power === 'tower' || g.power === 'portal' ? (/tub|monopole|concrete/.test((g.structure || '') + (g.material || '') + (g.design || '')) ? 4 : 3) : (/wood/.test(g.material || '') || !g.material && t.power === 'minor_line' ? 1 : 2); });
    const hh = (el.nodes || []).map(id => { const g = sup.get(id); return g ? rwNum(g.height) || 0 : 0; });
    // (kept where it runs within reach of the course - a tall line's towers further, as they are seen further - its runs
    // there, a support beyond each end)
    const reach = t.power === 'line' ? R + 300 : R + 40, ds = (() => { for (const id of el.nodes || []) { const g = sup.get(id); if (g && g.design) return g.design.slice(0, 20); } return undefined; })(), base = { k: t.power === 'line' ? 'line' : 'minor', v: V.length ? Math.max(...V) : undefined, c: cab.length ? cab.reduce((a, b) => a + b, 0) : undefined, ds };
    let run = null; const flush = () => { if (run && run.length > 1) pw.push(Object.assign({ x: run.map(k => P[k][0]), z: run.map(k => P[k][1]), s: run.map(k => s[k] || 0), h: run.some(k => hh[k] > 0) ? run.map(k => hh[k] || 0) : undefined }, base)); run = null; };
    for (let k = 0; k < P.length; k++) { const inn = near(P[k][0], P[k][1]) <= reach; if (inn) { if (!run) { run = k > 0 ? [k - 1] : []; } run.push(k); } else if (run) { run.push(k); flush(); } } flush(); }
  return { bpart, pk, ps, pt, pw };
}
// the skyline's things from the wide fetch: turbines (their hub's height and rotor's diameter, from the map or, where it
// gives only the model, the maker's figures) and tall masts, towers, chimneys and water towers, within D m of the course
const RW59_TURB = { 'E-70': [85, 71], 'E-82': [98, 82], 'E-101': [135, 101], 'E-115': [135, 115], 'E-126': [135, 127], 'E-40': [65, 40], 'E-66': [86, 70], 'V90': [105, 90], 'V112': [119, 112], 'V126': [137, 126], 'V136': [149, 136], 'V80': [100, 80], 'V52': [74, 52],
  'MM82': [80, 82], 'MM92': [100, 92], 'MM100': [100, 100], 'S70': [85, 70], 'S77': [90, 77], 'D6/64': [68, 64], 'N117': [141, 117], 'N131': [134, 131], 'N149': [164, 149], 'GE 2.5-120': [139, 120], 'SWT-3.0-113': [115, 113], '3.XM': [100, 104], '3.2M114': [143, 114] };
function rw59Wide(els, F, near, D) {
  const wt = [], lm = [];
  for (const el of els.values()) { const t = el.tags || {}; let la = el.lat, lo = el.lon; if (el.type === 'way' && el.geometry && el.geometry.length) { la = 0; lo = 0; let n = 0; for (const p of el.geometry) { if (!p) continue; la += p.lat; lo += p.lon; n++; } if (!n) continue; la /= n; lo /= n; }
    if (la == null) continue; const q = F.xz(la, lo), d = near(q[0], q[1]); if (d > D) continue;
    if (t.power === 'generator' && t['generator:source'] === 'wind') {
      const mdl = String(t.model || t['generator:model'] || '').replace(/^(Enercon|Vestas|Nordex|Senvion|REpower|Südwind|DeWind)\s*/i, ''), M = RW59_TURB[mdl] || null;
      let hub = rwNum(t['height:hub']) || rwNum(t.hub_height) || rwNum(t.height), dia = rwNum(t['rotor:diameter']), q2 = hub > 10 && dia > 5 ? 0 : M ? 1 : 2; if (!(dia > 5)) dia = M ? M[1] : 82; if (!(hub > 10)) hub = M ? M[0] : Math.round(dia * 1.15);
      wt.push({ x: rwR(q[0]), z: rwR(q[1]), hh: hub, rd: dia, q: q2 || undefined }); continue; } // (q: 0 both from the map, 1 from the maker's figures for its model, 2 by rule)
    const mm = t.man_made || '', h = rwNum(t.height); if (!(h > 25)) continue; // (only those the map gives a height: none drawn as tall as a guess)
    lm.push({ k: mm === 'chimney' ? 'chimney' : mm === 'water_tower' ? 'water' : mm === 'mast' ? 'mast' : t['tower:type'] === 'communication' ? 'tvtower' : 'tower', x: rwR(q[0]), z: rwR(q[1]), h, st: (t['tower:construction'] || t.structure || '').slice(0, 16) || undefined }); }
  return { wt, lm };
}

// (paved surfaces, by the map's words)
const RW59_PAVED = /^(asphalt|paved|concrete|concrete:plates|concrete:lanes|paving_stones?|sett|cobblestone|unhewn_cobblestone|bricks|metal|wood|chipseal)$/;
// (a car park's land cover as the map surfaces it: a field's grass, gravel, earth; paved otherwise)
function rw59ParkLc(sf) { sf = sf || ''; if (/^(grass|grass_paver|meadow)$/.test(sf)) return 'grass'; if (/^(gravel|fine_gravel|pebblestone|compacted|rock|shells|stone)$/.test(sf)) return 'gravel'; if (/^(dirt|ground|earth|mud|sand|unpaved|soil)$/.test(sf)) return 'yard'; return 'paved'; }
// ---- drawing: the buildings ----
// (a footprint's main direction: its edges' angles folded into a quarter turn, weighted by length)
function rw59Dir(X, Z) { let sx = 0, sy = 0; for (let k = 0; k < X.length; k++) { const k2 = (k + 1) % X.length, ex = X[k2] - X[k], ez = Z[k2] - Z[k], L = Math.hypot(ex, ez), a = Math.atan2(ez, ex) * 4; sx += L * Math.cos(a); sy += L * Math.sin(a); } return Math.atan2(sy, sx) / 4; }
// A roof over any outline whose walls meet square (within 12 degrees), as a house is roofed: the outline cut into the
// fewest rectangles that cover it, each the longest it can be, each with its own roof of one pitch, so the wings of an L
// or a T meet in valleys where their roofs cross. Returns the rectangles [{cx, cz, w, d, ry}] (w across the ridge), or
// null for an outline that is not square-cornered or too broken up to be roofed so.
function rw59Rects(X, Z) {
  const n = X.length; if (n < 4 || n > 40) return null; const th = rw59Dir(X, Z), c = Math.cos(th), s = Math.sin(th);
  const U = [], V = []; for (let k = 0; k < n; k++) { U.push(X[k] * c + Z[k] * s); V.push(-X[k] * s + Z[k] * c); }
  for (let k = 0; k < n; k++) { const k2 = (k + 1) % n, du = U[k2] - U[k], dv = V[k2] - V[k], L = Math.hypot(du, dv); if (L < 0.4) continue; const a = Math.atan2(Math.abs(dv), Math.abs(du)); if (a > 0.21 && a < Math.PI / 2 - 0.21) return null; }
  // (the outline's lines, its corners' u and v merged within 0.6 m)
  const snap = A => { const s2 = A.slice().sort((a, b) => a - b), out = []; for (const v of s2) { if (out.length && v - out[out.length - 1][1] < 0.6) { out[out.length - 1][1] = v; out[out.length - 1][2].push(v); } else out.push([v, v, [v]]); } return out.map(e => e[2].reduce((a, b) => a + b, 0) / e[2].length); };
  const us = snap(U), vs = snap(V), nu = us.length - 1, nv = vs.length - 1; if (nu < 1 || nv < 1 || nu * nv > 144) return null;
  const inside = (u, v) => { let cc = false; for (let k = 0, j = n - 1; k < n; j = k++) if ((V[k] > v) !== (V[j] > v) && u < (U[j] - U[k]) * (v - V[k]) / (V[j] - V[k]) + U[k]) cc = !cc; return cc; };
  const cell = []; for (let i = 0; i < nu; i++) { cell.push([]); for (let j = 0; j < nv; j++) cell[i].push(inside((us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2)); }
  const full = (i0, i1, j0, j1) => { for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) if (!cell[i][j]) return false; return true; };
  // (every rectangle of cells inside, kept if no larger one holds it; then the fewest that cover every cell, largest first)
  const R = []; for (let i0 = 0; i0 < nu; i0++) for (let j0 = 0; j0 < nv; j0++) { if (!cell[i0][j0]) continue; for (let i1 = i0; i1 < nu && cell[i1][j0]; i1++) for (let j1 = j0; j1 < nv; j1++) { if (!full(i0, i1, j0, j1)) break; R.push([i0, i1, j0, j1]); } }
  const max = R.filter(r => !R.some(q => q !== r && q[0] <= r[0] && q[1] >= r[1] && q[2] <= r[2] && q[3] >= r[3] && (q[0] < r[0] || q[1] > r[1] || q[2] < r[2] || q[3] > r[3])));
  const area = r => (us[r[1] + 1] - us[r[0]]) * (vs[r[3] + 1] - vs[r[2]]), cov = cell.map(r => r.map(() => false)), pick = [];
  for (let guard = 0; guard < 8; guard++) { let best = null, bs = 0; for (const r of max) { let s2 = 0; for (let i = r[0]; i <= r[1]; i++) for (let j = r[2]; j <= r[3]; j++) if (!cov[i][j]) s2 += (us[i + 1] - us[i]) * (vs[j + 1] - vs[j]); if (s2 > bs + 1e-6) { bs = s2; best = r; } }
    if (!best || bs < 0.5) break; pick.push(best); for (let i = best[0]; i <= best[1]; i++) for (let j = best[2]; j <= best[3]; j++) cov[i][j] = true; }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) if (cell[i][j] && !cov[i][j] && (us[i + 1] - us[i]) * (vs[j + 1] - vs[j]) > 2) return null;
  if (!pick.length || pick.length > 6) return null;
  return pick.map(r => { const u0 = us[r[0]], u1 = us[r[1] + 1], v0 = vs[r[2]], v1 = vs[r[3] + 1], cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, du = u1 - u0, dv = v1 - v0;
    // (the box's own axes as gable() takes them: ry turns its local z (the ridge) to the longer side)
    const longU = du >= dv, cx = cu * c - cv * s, cz = cu * s + cv * c, ax = longU ? c : -s, az = longU ? s : c;
    return { cx, cz, w: Math.min(du, dv), d: Math.max(du, dv), ry: Math.atan2(ax, az), a: du * dv }; });
}
// (an outline near enough its bounding rectangle - turned to its main direction - to be roofed as that rectangle: an
// outline with a corner cut or a wall a little out of square)
function rw59Obb(X, Z) { const th = rw59Dir(X, Z), c = Math.cos(th), s = Math.sin(th); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9, A = 0;
  for (let k = 0, j = X.length - 1; k < X.length; j = k++) { const u = X[k] * c + Z[k] * s, v = -X[k] * s + Z[k] * c; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); A += (X[j] + X[k]) * (Z[j] - Z[k]); }
  const du = u1 - u0, dv = v1 - v0; if (Math.abs(A / 2) < 0.85 * du * dv) return null; const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, longU = du >= dv, ax = longU ? c : -s, az = longU ? s : c;
  return [{ cx: cu * c - cv * s, cz: cu * s + cv * c, w: Math.min(du, dv), d: Math.max(du, dv), ry: Math.atan2(ax, az), a: du * dv }]; }
// (window styles for the wall shader: see RW59_WIN_GLSL)
const RW59_WS = { house: 0, shop: 1, office: 2, ind: 3, garage: 4, church: 5, park: 6, green: 7, plain: 8 };
// The map's buildings (and their parts) as rwBuildings drew them, now: roofed over any square-cornered outline, its roof's
// direction as the map gives it, a mono-pitch roof falling the way the map says, a pyramid, cone or dome over a compact
// outline; standing on their base where the map lifts them; built to their use. On the Ring's courses those the survey
// has in 3D are drawn from it instead (rw59L2Draw), and the map's outline only where the survey has none.
function rwBuildings59(ctx, H) {
  const { T, E, gY, snowy } = ctx, C = T.real, atlas = typeof AtlasBaker !== 'undefined' && H.BH() instanceof AtlasBaker, Bk = rwWinBaker(atlas ? houseAtlas() : null), use = k => atlas ? Bk.use(k) : Bk;
  const sty0 = (E.houses && E.houses.style) || 'stone', sty = sty0 === 'rondavel' ? 'adobe' : sty0 === 'chapel' ? 'white' : sty0, base = HOUSE_STYLE[sty] || HOUSE_STYLE.stone, cells = HOUSE_CELLS[sty] || ['plaster', 'slate'];
  const col = h => new THREE.Color(h), door = col('#4a3a2e'), flatC = col('#77766f'), glassC = col('#5d7480'), steelC = col('#8c9094'), concC = col('#b4b0a6'), lo = Gfx.lo();
  const nearPt = (x, z) => { const r = T.fieldAt(x, z); return r && r.np ? r.np : null; };
  const st = { osm: 0, parts: 0, l2: 0, rect: 0, flat: 0, skill: 0, dome: 0, pumps: 0, stands: 0 };
  // (a body: walls from yb to the eaves, windows by the use's style; its roof; one for a building or for each of its parts)
  const body = (b, X, Z, isPart) => {
    const m = X.length; if (m < 3) return;
    let y0 = 1e9, y1 = -1e9; for (let k = 0; k < m; k++) { const y = gY(X[k], Z[k]); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } let ccx = 0, ccz = 0; for (let k = 0; k < m; k++) { ccx += X[k]; ccz += Z[k]; } ccx /= m; ccz /= m;
    { const y = gY(ccx, ccz); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (!(y0 > -1e8)) return;
    const R = mulberry32(strHash('bld:' + Math.round(ccx * 10) + ':' + Math.round(ccz * 10))), u = b.u || '';
    // (its materials: the country's for a house; a farm's barn, a shed, a garage, a works, a shop, an office in theirs)
    let wallK, roofK, wallC, roofC; const light = () => (wallC.r + wallC.g + wallC.b) / 3 > 0.62;
    if (u === 'green') { wallC = col('#c8d8d8'); wallK = HA.plaster; roofK = HA.plaster; roofC = col('#c8d8d8'); }
    else if (b.k === 9 || u === 'ind' || b.k === 10 && b.a > 900 || u === 'mall') { wallC = col(b.col ? '#' + b.col : pickW([['#b8b9b4', 0.5], ['#9aa0a4', 0.3], ['#c9c2b0', 0.2]], R)); wallK = HA[R() < 0.5 ? 'corr' : 'seam']; roofK = HA.seam; roofC = col(b.rcol ? '#' + b.rcol : '#8a8e90'); }
    else if (b.k === 5 || u === 'barn') { wallC = col(b.col ? '#' + b.col : pickW([['#8a2c22', 0.3], ['#9a8c74', 0.4], ['#7a6a58', 0.3]], R)); wallK = HA.boardsV; roofK = HA.corr; roofC = col(b.rcol ? '#' + b.rcol : '#8e9294'); }
    else if (u === 'park' || u === 'stand') { wallC = col(b.col ? '#' + b.col : '#b8b4aa'); wallK = HA.plaster; roofK = HA.flat; roofC = col(b.rcol ? '#' + b.rcol : '#8a8a86'); }
    else if (u === 'office' || u === 'hotel' || u === 'school' || u === 'hosp' || u === 'shop' || u === 'fire') { wallC = col(b.col ? '#' + b.col : pickW([['#e6e2d8', 0.4], ['#d8d2c4', 0.3], ['#c8c8c4', 0.3]], R)); wallK = HA.plaster; roofK = b.rf > 0 ? HA[cells[1]] : HA.flat; roofC = col(b.rcol ? '#' + b.rcol : b.rf > 0 ? (base.roof ? base.roof[Math.floor(R() * base.roof.length)] : '#666') : '#7a7a76'); }
    else if (u === 'trafo') { wallC = col(b.col ? '#' + b.col : '#9a5a44'); wallK = HA.rubble; roofK = HA.slate; roofC = col(b.rcol ? '#' + b.rcol : '#4a4e54'); }
    else if (b.k === 6 || b.k === 7 || b.k === 8 || u === 'garage' || u === 'shed' || u === 'roof') { wallC = col(b.col ? '#' + b.col : pickW([['#a89c88', 0.4], ['#8a7a64', 0.3], ['#c8c4b8', 0.3]], R)); wallK = HA[R() < 0.5 ? 'boardsV' : 'plaster']; roofK = HA.corr; roofC = col(b.rcol ? '#' + b.rcol : '#80847e'); }
    else if (b.k === 4 || u === 'church') { wallC = col(b.col ? '#' + b.col : '#cdc6b6'); wallK = HA.ashlar; roofK = HA.slate; roofC = col(b.rcol ? '#' + b.rcol : (base.roof ? base.roof[0] : '#4a4e54')); }
    else { wallC = col(b.col ? '#' + b.col : pickW(base.walls, R)).multiplyScalar(0.92 + 0.12 * R()); const lk = Array.isArray(cells[0]) ? cells[0][light() ? 0 : 1] : cells[0]; wallK = HA[lk]; roofK = HA[cells[1]]; roofC = col(b.rcol ? '#' + b.rcol : base.roof ? base.roof[Math.floor(R() * base.roof.length)] : '#888').multiplyScalar(0.9 + 0.15 * R()); }
    if (b.mat === 1) wallK = HA.rubble; else if (b.mat === 2) wallK = HA.ashlar; else if (b.mat === 3) wallK = HA.boardsH; else if (b.mat === 5) wallK = HA.seam; else if (b.mat === 6) { wallC = glassC; }
    if (b.rm === 2) roofK = HA.slate; else if (b.rm === 3) roofK = HA.seam; else if (b.rm === 4) roofK = HA.thatch; else if (b.rm === 1) roofK = HA.barrel;
    if (b.rcp) roofC = col('#' + b.rcp); // (its roof's colour from the state's aerial photo, where it was measured - see harness/roof59.py)
    if (snowy && snowy(ccx, y1, ccz) > 0.4) roofC = col('#eef2f6');
    // (heights: the map's, the eaves at the height less the roof's; a part or a building the map lifts stands on its base)
    const canopy = (b.k === 8 || u === 'roof' || u === 'fuel' && b.h < 7) && b.h < 7 && u !== 'stand', H0 = b.h || 6, base0 = b.mh > 0 ? b.mh : 0;
    let wallTop = y0 + Math.max(canopy ? 2.4 : 2.3, H0 - (b.rh || 0)) + (isPart || base0 > 0 ? 0 : (y1 - y0) * 0.6); if (u === 'trafo') wallTop = Math.max(wallTop, y0 + 7.5);
    const yb = base0 > 0 ? y0 + base0 + (y1 - y0) * 0.6 : y0 - 0.5;
    const ws = u === 'shop' || u === 'mall' ? RW59_WS.shop : u === 'office' || u === 'hosp' || u === 'school' ? RW59_WS.office : u === 'ind' || b.k === 9 ? RW59_WS.ind : u === 'garage' || b.k === 7 ? RW59_WS.garage : u === 'church' || b.k === 4 ? RW59_WS.church : u === 'park' ? RW59_WS.park : u === 'green' ? RW59_WS.green : b.k === 6 || u === 'shed' || u === 'trafo' || u === 'barn' || b.k === 5 ? RW59_WS.plain : RW59_WS.house;
    // (its walls: each edge's face looking away from its middle; the windows set by the wall's shader, a style each)
    const np = nearPt(ccx, ccz); let doorK = -1, doorD = 1e9;
    for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, ax = X[k], az = Z[k], bx = X[k2], bz = Z[k2], ex = bx - ax, ez = bz - az, L = Math.hypot(ex, ez); if (L < 0.3) continue; let nx = ez / L, nz = -ex / L;
      if (nx * ((ax + bx) / 2 - ccx) + nz * ((az + bz) / 2 - ccz) < 0) { nx = -nx; nz = -nz; }
      const lvT = Math.max(1, Math.min(Math.round(b.lv || 2), Math.floor((wallTop - yb - 0.6) / 2.9) + 1)), bay = ws === RW59_WS.shop ? 4.2 : ws === RW59_WS.garage ? 3.0 : ws === RW59_WS.church ? 4.0 : ws === RW59_WS.park ? 5.0 : 2.6, nw = Math.floor((L - (ws === RW59_WS.park ? 0 : 1.4)) / bay);
      // (a shopfront only on a wall toward a road; a garage's doors on its wall toward the road; the rest windows)
      let w2 = ws; const toRoad = np ? ((np.x - (ax + bx) / 2) * nx + (np.z - (az + bz) / 2) * nz) > 0 : false; if ((ws === RW59_WS.shop || ws === RW59_WS.garage) && !toRoad) w2 = ws === RW59_WS.shop ? RW59_WS.house : RW59_WS.plain;
      if (ws === RW59_WS.house && u === 'apt' && lvT > 3) w2 = RW59_WS.house;
      const plainW = canopy || w2 === RW59_WS.plain || nw < 1 || lo && w2 !== RW59_WS.house;
      Bk.wn = plainW ? null : (x, y, z) => [clamp(((x - ax) * ex + (z - az) * ez) / (L * L), 0, 1) * nw, (y - Math.max(yb, y1 - 0.3)) / 2.9, lvT + 100 * w2];
      if (!canopy) use(u === 'green' ? HA.plaster : wallK).quad([ax, yb, az], [bx, yb, bz], [bx, wallTop, bz], [ax, wallTop, az], wallC, [nx, 0, nz]);
      Bk.wn = null;
      if (np) { const d = Math.hypot((ax + bx) / 2 - np.x, (az + bz) / 2 - np.z); if (d < doorD && L > 2.4) { doorD = d; doorK = k; } } }
    // (its door: on the side nearest the road, at the ground there; none for a works, a garage block, a shop's glass)
    if (doorK >= 0 && !canopy && !isPart && base0 <= 0 && !/^(ind|garage|park|green|shop|mall|stand)$/.test(u) && b.k !== 9 && b.k !== 7) { const k = doorK, k2 = (k + 1) % m, ax = X[k], az = Z[k], ex = X[k2] - ax, ez = Z[k2] - az, L = Math.hypot(ex, ez), nw = Math.max(1, Math.floor((L - 1.4) / 2.6)), uu = (Math.floor(nw / 2) + 0.5) / nw;
      let nx = ez / L, nz = -ex / L; if (nx * (ax + ex * 0.5 - ccx) + nz * (az + ez * 0.5 - ccz) < 0) { nx = -nx; nz = -nz; }
      const cx = ax + ex * uu + nx * 0.04, cz = az + ez * uu + nz * 0.04, gy = gY(cx + nx * 0.6, cz + nz * 0.6), hx = ex / L * 0.5, hz = ez / L * 0.5, a = [cx - hx, gy, cz - hz], bb = [cx + hx, gy, cz + hz], c2 = [cx + hx, gy + 2.05, cz + hz], d2 = [cx - hx, gy + 2.05, cz - hz];
      if (atlas) { use(HA.door); Bk.tri(a, bb, c2, door, [nx, 0, nz], null, HA_Q[0], HA_Q[1], HA_Q[2]); Bk.tri(a, c2, d2, door, [nx, 0, nz], null, HA_Q[0], HA_Q[2], HA_Q[3]); } else Bk.quad(a, bb, c2, d2, door, [nx, 0, nz]); }
    // (its roof)
    const rf = canopy ? 0 : b.rf, rh0 = b.rh || 0; let roofed = false;
    if (rf === 1 || rf === 2) { // (gabled, hipped: over the outline's rectangles, one pitch for all)
      const RC = rw59Rects(X, Z) || rw59Obb(X, Z);
      if (RC && rh0 > 0.3) { RC.sort((a, b2) => b2.a - a.a); let main = RC[0]; if (atlas) Bk.wallK = wallK; // (the gable ends in the walls' own texture)
        if (b.ro && RC.length === 1) main = Object.assign({}, main, { w: main.d, d: main.w, ry: main.ry + Math.PI / 2 }); // (the ridge across the long side, as the map says)
        if (b.rd != null && RC.length === 1 && rf === 1) { const hd = rw59Hd(b.rd), dx = Math.sin(hd), dz = Math.cos(hd), along = Math.abs(dx * Math.sin(main.ry) + dz * Math.cos(main.ry)); if (along > 0.7) main = Object.assign({}, main, { w: main.d, d: main.w, ry: main.ry + Math.PI / 2 }); } // (the roof's slopes face the way the map says: the ridge square to it)
        const slope = Math.min(1.4, rh0 / Math.max(1.5, main.w / 2));
        for (const r of (RC.length === 1 ? [main] : RC)) { const rh = Math.min(rh0 * 1.6, slope * r.w / 2);
          if (rf === 2) use(roofK).hip(r.cx, wallTop, r.cz, r.w, r.d, rh, r.ry, roofC, 0.35); else { use(roofK); Bk.gable(r.cx, wallTop, r.cz, r.w, r.d, rh, r.ry, roofC, wallC, 0.4); } }
        roofed = true; st.rect++; } }
    else if (rf === 4 && rh0 > 0.2) { // (a mono-pitch roof: its plane falling the way the map says, else across the short side; the walls up to it)
      const RC = rw59Rects(X, Z); let hd; if (b.rd != null) hd = rw59Hd(b.rd); else if (RC && RC.length) { const r = RC.sort((a, b2) => b2.a - a.a)[0]; hd = r.ry + Math.PI / 2; } else hd = rw59Dir(X, Z) + Math.PI / 2;
      const dx = Math.sin(hd), dz = Math.cos(hd); let s0 = 1e9, s1 = -1e9; for (let k = 0; k < m; k++) { const s2 = X[k] * dx + Z[k] * dz; s0 = Math.min(s0, s2); s1 = Math.max(s1, s2); } const span = Math.max(0.5, s1 - s0), yOf = (x, z) => wallTop + rh0 * (1 - ((x * dx + z * dz) - s0) / span);
      for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, ax = X[k], az = Z[k], bx = X[k2], bz = Z[k2], ex = bx - ax, ez = bz - az, L = Math.hypot(ex, ez); if (L < 0.3) continue; let nx = ez / L, nz = -ex / L; if (nx * ((ax + bx) / 2 - ccx) + nz * ((az + bz) / 2 - ccz) < 0) { nx = -nx; nz = -nz; }
        use(wallK).quad([ax, wallTop - 0.02, az], [bx, wallTop - 0.02, bz], [bx, yOf(bx, bz), bz], [ax, yOf(ax, az), az], wallC, [nx, 0, nz]); }
      let tr = []; try { tr = THREE.ShapeUtils.triangulateShape(X.map((x, k) => new THREE.Vector2(x, Z[k])), []); } catch (e) { tr = []; }
      use(roofK); for (const [a, b2, c] of tr) Bk.tri([X[a], yOf(X[a], Z[a]) + 0.02, Z[a]], [X[b2], yOf(X[b2], Z[b2]) + 0.02, Z[b2]], [X[c], yOf(X[c], Z[c]) + 0.02, Z[c]], roofC, [0, 1, 0]);
      roofed = tr.length > 0; st.skill++; }
    else if (rf === 3 && rh0 > 0.3) { // (pyramid, cone, dome, onion: up from the outline to a point over its middle; a dome and an onion round)
      const prof = b.rs === 'dome' ? (t => [Math.cos(t * Math.PI / 2), Math.sin(t * Math.PI / 2)]) : b.rs === 'onion' ? (t => [t < 0.5 ? 1 + 0.35 * Math.sin(t * Math.PI * 2) : Math.cos((t - 0.5) * Math.PI) * 0.9 * (1 - (t - 0.5)), t]) : (t => [1 - t, t]);
      const rings = b.rs === 'dome' || b.rs === 'onion' ? 6 : 1; use(roofK);
      for (let q = 0; q < rings; q++) { const [s0, h0] = prof(q / rings), [s1, h1] = prof((q + 1) / rings);
        for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, P = (kk, sx, hy) => [ccx + (X[kk] - ccx) * sx, wallTop + rh0 * hy, ccz + (Z[kk] - ccz) * sx], nx = (X[k] + X[k2]) / 2 - ccx, nz = (Z[k] + Z[k2]) / 2 - ccz;
          if (s1 > 0.01) Bk.quad(P(k, s0, h0), P(k2, s0, h0), P(k2, s1, h1), P(k, s1, h1), roofC, [nx, 1, nz]); else Bk.tri(P(k, s0, h0), P(k2, s0, h0), [ccx, wallTop + rh0, ccz], roofC, [nx, 1, nz]); } }
      roofed = true; st.dome++; }
    if (!roofed) { // (flat, over the outline as it is)
      let tr = []; try { tr = THREE.ShapeUtils.triangulateShape(X.map((x, k) => new THREE.Vector2(x, Z[k])), []); } catch (e) { tr = []; }
      const top = wallTop + (canopy ? 0.15 : 0.02), rc = b.rcp ? roofC : /^(ind|mall|office|shop|apt|hotel|school|hosp|park|stand)$/.test(u) || b.k === 9 || b.k === 10 || b.k === 3 || b.k === 11 ? flatC : roofC;
      use(u === 'green' ? HA.plaster : HA.flat); for (const [a, bq, c] of tr) Bk.tri([X[a], top, Z[a]], [X[bq], top, Z[bq]], [X[c], top, Z[c]], u === 'green' ? col('#a8c4c4') : rc, [0, 1, 0]);
      if (canopy) for (const [a, bq, c] of tr) Bk.tri([X[a], top - 0.3, Z[a]], [X[c], top - 0.3, Z[c]], [X[bq], top - 0.3, Z[bq]], col('#d8d8d4'), [0, -1, 0]); // (its underside, lit)
      // (a flat roof's parapet: a low upstand round its edge on a block, a works or a car park)
      if (!canopy && !lo && (b.k === 3 || b.k === 10 || b.k === 11 || /^(office|apt|hotel|park|mall|school|hosp)$/.test(u))) for (let k = 0; k < m; k++) { const k2 = (k + 1) % m; use(wallK).quad([X[k], top, Z[k]], [X[k2], top, Z[k2]], [X[k2], top + 0.6, Z[k2]], [X[k], top + 0.6, Z[k]], wallC, [ (Z[k2] - Z[k]), 0, -(X[k2] - X[k]) ]); }
      st.flat++; }
    // (a canopy's posts; under a filling station's canopy its pump islands, along its length)
    if (canopy) { for (let k = 0; k < m; k += Math.max(1, Math.floor(m / 6))) { use(HA.plaster); Bk.cyl(X[k] + (ccx - X[k]) * 0.08, y0, Z[k] + (ccz - Z[k]) * 0.08, 0.12, wallTop - y0, 6, col('#c8c8c4')); }
      if (u === 'fuel' && b.a > 60) { const RC = rw59Rects(X, Z); if (RC && RC.length) { const r = RC.sort((a, b2) => b2.a - a.a)[0], ux = Math.sin(r.ry), uz = Math.cos(r.ry), vx = Math.cos(r.ry), vz = -Math.sin(r.ry), n2 = Math.max(1, Math.min(4, Math.floor(r.d / 7)));
        for (let q = 0; q < n2; q++) { const t = (q + 0.5) / n2 - 0.5, px = r.cx + ux * r.d * t, pz = r.cz + uz * r.d * t, gy = gY(px, pz); use(HA.plaster); Bk.box(px, gy, pz, Math.min(1.2, r.w * 0.25), 3.6, 0.22, r.ry, concC);
          for (const s2 of [-0.9, 0.9]) Bk.box(px + ux * s2, gy + 0.22, pz + uz * s2, 0.55, 0.85, 1.75, r.ry, col(q % 2 ? '#d8dcde' : '#e4e4e0'), col('#3a3e42'));
          st.pumps++; } } } }
    H.keep.add(ccx, ccz, { x: ccx, z: ccz, r: Math.sqrt(b.a || 20) * 0.62 + 1 });
  };
  // (a grandstand: rows of seats rising from the front, toward the course, to its back wall; a roof over it on its back
  // posts where the map roofs it or it stands over 8 m)
  const stand = (b, X, Z) => {
    const RC = rw59Rects(X, Z); if (!RC || !RC.length) return false; const r = RC.sort((a, b2) => b2.a - a.a)[0]; if (r.w < 3 || r.d < 6) return false;
    // (which long side faces the course: the one nearer it)
    const vx = Math.cos(r.ry), vz = -Math.sin(r.ry), ux = Math.sin(r.ry), uz = Math.cos(r.ry), np = nearPt(r.cx, r.cz); let f = 1; if (np) f = ((np.x - r.cx) * vx + (np.z - r.cz) * vz) > 0 ? 1 : -1;
    const Hs = b.hs > 0 ? b.hs : r.w > 15 ? 12 : 8, rows = Math.max(3, Math.min(40, Math.floor((r.w - 0.6) / 0.85))), rise = Math.min(0.55, (Hs - 2.2) / rows), gy = gY(r.cx, r.cz) - 0.3, seat = col(pickW([['#2a5aa8', 0.4], ['#c82a2a', 0.2], ['#8a8e92', 0.4]], mulberry32(strHash('st:' + Math.round(r.cx)))));
    const P = (a, c2, y) => [r.cx + vx * a + ux * c2, y, r.cz + vz * a + uz * c2];
    use(HA.plaster);
    for (let q = 0; q < rows; q++) { const a0 = f * (r.w / 2 - q * 0.85), a1 = f * (r.w / 2 - (q + 1) * 0.85), y = gy + 1.2 + q * rise;
      Bk.quad(P(a0, -r.d / 2, y), P(a0, r.d / 2, y), P(a0, r.d / 2, y + rise), P(a0, -r.d / 2, y + rise), concC, [f * vx, 0, f * vz]); // (the riser)
      Bk.quad(P(a0, -r.d / 2, y + rise), P(a0, r.d / 2, y + rise), P(a1, r.d / 2, y + rise), P(a1, -r.d / 2, y + rise), q % 2 ? concC : concC, [0, 1, 0]); // (the tread)
      if (!lo) Bk.quad(P(a0 - f * 0.12, -r.d / 2 + 0.3, y + rise + 0.05), P(a0 - f * 0.12, r.d / 2 - 0.3, y + rise + 0.05), P(a0 - f * 0.45, r.d / 2 - 0.3, y + rise + 0.45), P(a0 - f * 0.45, -r.d / 2 + 0.3, y + rise + 0.45), seat, [f * vx, 0.6, f * vz]); } // (the seats' backs, a row's colour)
    const back = -f * r.w / 2, top = gy + 1.2 + rows * rise;
    Bk.quad(P(back, -r.d / 2, gy), P(back, r.d / 2, gy), P(back, r.d / 2, top + 1.1), P(back, -r.d / 2, top + 1.1), concC, [-f * vx, 0, -f * vz]); // (its back wall)
    for (const e of [-1, 1]) { const c2 = e * r.d / 2; Bk.quad(P(f * r.w / 2, c2, gy), P(back, c2, gy), P(back, c2, top + 1.1), P(f * r.w / 2, c2, gy + 1.25), concC, [ux * e, 0, uz * e]); } // (its ends)
    Bk.quad(P(f * r.w / 2, -r.d / 2, gy), P(f * r.w / 2, r.d / 2, gy), P(f * r.w / 2, r.d / 2, gy + 1.2), P(f * r.w / 2, -r.d / 2, gy + 1.2), concC, [f * vx, 0, f * vz]); // (its front wall)
    if (b.rf > 0 || b.u === 'stand' && Hs >= 8 || (b.h || 0) >= 10) { const ry2 = top + 3.4; use(HA.seam); Bk.quad(P(back - f * 0.4, -r.d / 2 - 0.4, ry2), P(back - f * 0.4, r.d / 2 + 0.4, ry2), P(f * (r.w / 2 + 0.6), r.d / 2 + 0.4, ry2 - 1.1), P(f * (r.w / 2 + 0.6), -r.d / 2 - 0.4, ry2 - 1.1), col('#b8bcc0'), [0, 1, 0]);
      Bk.quad(P(back - f * 0.4, -r.d / 2 - 0.4, ry2 - 0.2), P(f * (r.w / 2 + 0.6), -r.d / 2 - 0.4, ry2 - 1.3), P(f * (r.w / 2 + 0.6), r.d / 2 + 0.4, ry2 - 1.3), P(back - f * 0.4, r.d / 2 + 0.4, ry2 - 0.2), col('#d0d2d4'), [0, -1, 0]);
      for (let c2 = -r.d / 2; c2 <= r.d / 2 + 0.01; c2 += Math.max(6, r.d / Math.ceil(r.d / 12))) { const p = P(back + f * 0.3, c2, gy); use(HA.plaster); Bk.box(p[0], gy, p[2], 0.35, 0.35, ry2 - gy, r.ry, steelC); } }
    H.keep.add(r.cx, r.cz, { x: r.cx, z: r.cz, r: Math.sqrt(r.a) * 0.62 + 1 }); st.stands++; return true;
  };
  const partOf = new Map(); for (const p of C.bpart || []) { const k = Math.round(p.cx / 50) + ',' + Math.round(p.cz / 50); (partOf.get(k) || partOf.set(k, []).get(k)).push(p); }
  for (const b of C.bld || []) {
    const X = b.x, Z = b.z; if (b.l2c && !b._pf && b.rem) for (const r of b.rem) { body(Object.assign({}, b, { x: r.x, z: r.z, a: r.a, bp: undefined, rd: undefined, ro: undefined }), r.x, r.z, false); st.rem = (st.rem || 0) + 1; } // (a part of its outline the survey leaves out: from the map - see harness/enrich59.js)
    if (X.length < 3 || b._pf || b.l2c) continue; // (round 57: a pit building, see rwPitBld; round 59: the survey's own, see rw59L2Draw)
    if (b.bp) continue; // (its parts stand for it: below)
    if ((b.u === 'stand' || b.k === 8 && /stand|tribüne|tribune/i.test(b.name || '')) && stand(b, X, Z)) continue;
    body(b, X, Z, false); st.osm++;
  }
  for (const p of C.bpart || []) { if (p.l2c) continue; body(p, p.x, p.z, true); st.parts++; }
  st.l2 = rw59L2Draw(ctx, H, Bk, use, { base, cells, col });
  Bk.build(ctx.G, stageChunks, true); // (its own baker, built here, as buildProps builds its own)
  T.rwBld59 = st; return st.osm + st.parts + st.l2 + st.stands;
}
// The survey's 3D buildings (the pack's l2: walls and roof faces as measured, see harness/lod2_59.py), each set on the
// game's ground at its lowest corner, its walls a little into the ground; built to its use (the cadastre's function):
// a house's walls and roof in the country's colours with its windows and door, a works in metal, a garage plain, a
// canopy as its roof on posts; its roof pitched or flat as surveyed.
function rw59L2Draw(ctx, H, Bk, use, S) {
  const { T, gY, snowy } = ctx, C = T.real, L2 = C.l2; if (!L2 || !L2.length) return 0; const col = S.col, lo = Gfx.lo(), base = S.base, cells = S.cells;
  const nearPt = (x, z) => { const r = T.fieldAt(x, z); return r && r.np ? r.np : null; }, drawn = rw59Drawn(C); let n = 0;
  for (const u of L2) {
    if (rw59L2Skip(C, u)) continue; const cx = u.c[0], cz = u.c[1], g = u.g || []; if (!u.w.length && !u.r.length) continue;
    // (its lowest corner on the game's ground)
    let y0 = 1e9; const gp = []; for (let k = 0; k + 1 < g.length; k += 2) { const x = cx + g[k] / 10, z = cz + g[k + 1] / 10; gp.push([x, z]); y0 = Math.min(y0, gY(x, z)); } if (!gp.length) { y0 = gY(cx, cz); } if (!(y0 > -1e8)) continue;
    const R = mulberry32(strHash('l2:' + u.id)), f = u.f || 0, struct = f >= 50000, osm = u.o || {}, uu = osm.u || (f === 2463 || f === 2460 || f === 2461 ? 'garage' : f === 1000 || f === 1010 || f === 1020 || f === 1100 ? 'house' : f >= 2700 && f < 2800 ? 'barn' : f >= 2100 && f < 2200 ? 'ind' : f === 2130 ? 'fuel' : f >= 3040 && f < 3050 ? 'church' : f >= 2000 && f < 3000 ? 'biz' : f >= 3000 && f < 4000 ? 'office' : '');
    let wallC, wallK, roofK, roofC; const pitched = u.rt >= 2100 && u.rt !== 9999;
    if (uu === 'ind' || uu === 'mall' || (uu === 'biz' && (u.a || 0) > 600)) { wallC = col(osm.col ? '#' + osm.col : pickW([['#b8b9b4', 0.5], ['#9aa0a4', 0.3], ['#c9c2b0', 0.2]], R)); wallK = HA[R() < 0.5 ? 'corr' : 'seam']; roofK = HA.seam; roofC = col('#8a8e90'); }
    else if (uu === 'barn') { wallC = col(pickW([['#8a2c22', 0.2], ['#9a8c74', 0.5], ['#7a6a58', 0.3]], R)); wallK = HA.boardsV; roofK = HA.corr; roofC = col('#7e8284'); }
    else if (uu === 'garage' || struct) { wallC = col(pickW([['#c8c4b8', 0.5], ['#b0aca2', 0.3], ['#a89c88', 0.2]], R)); wallK = HA.plaster; roofK = pitched ? HA.slate : HA.flat; roofC = col(pitched ? '#5a5650' : '#7a7a76'); }
    else if (uu === 'church') { wallC = col('#d4ccbc'); wallK = HA.ashlar; roofK = HA.slate; roofC = col('#3e4248'); }
    else { wallC = col(osm.col ? '#' + osm.col : pickW(base.walls, R)).multiplyScalar(0.92 + 0.12 * R()); const lk = Array.isArray(cells[0]) ? cells[0][(wallC.r + wallC.g + wallC.b) / 3 > 0.62 ? 0 : 1] : cells[0]; wallK = HA[lk];
      roofK = pitched ? HA.slate : HA.flat; roofC = col(osm.rcol ? '#' + osm.rcol : pitched ? pickW([['#3d3f44', 0.45], ['#6b4a3a', 0.25], ['#8e4632', 0.2], ['#55504a', 0.1]], R) : '#7a7a76').multiplyScalar(0.92 + 0.12 * R()); }
    if (u.rc) roofC = col('#' + u.rc); // (its roof's colour from the state's aerial photo - see harness/roof59.py)
    if (snowy && snowy(cx, y0, cz) > 0.4) roofC = col('#eef2f6');
    const ws = uu === 'garage' ? RW59_WS.garage : uu === 'ind' || uu === 'mall' ? RW59_WS.ind : uu === 'church' ? RW59_WS.church : osm.u === 'shop' ? RW59_WS.shop : osm.u === 'office' || uu === 'office' ? RW59_WS.office : uu === 'biz' ? RW59_WS.office : uu === 'barn' || struct ? RW59_WS.plain : RW59_WS.house;
    const lv = Math.max(1, u.st || Math.round(((u.h || 6) - (pitched ? 2.5 : 0)) / 2.9)), np = nearPt(cx, cz);
    // (each face: its corners in the frame, a wall's foot sunk into the ground; cut into triangles flat on its own plane)
    const face = (A, isRoof) => { const P = []; for (let k = 0; k + 2 < A.length; k += 3) P.push([cx + A[k] / 10, y0 + A[k + 1] / 10, cz + A[k + 2] / 10]); if (P.length < 3) return;
      { let mx = 0, mz = 0; for (const p of P) { mx += p[0]; mz += p[2]; } if (drawn(mx / P.length, mz / P.length)) return; } // (over an outline the game draws: see rw59Drawn)
      let nx = 0, ny = 0, nz = 0; for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); }
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      // (a wall's foot - its corners in its lower half within 2 m of the game's ground - taken half a metre into the ground, wherever
      // the ground lies under it; a wall higher up - a tower's over its podium's roof - left where the survey has it)
      if (!isRoof) { let ylo = 1e9, yhi = -1e9; for (const p of P) { ylo = Math.min(ylo, p[1]); yhi = Math.max(yhi, p[1]); } const ym = ylo + (yhi - ylo) * 0.5;
        for (const p of P) { if (p[1] > ym && p[1] > ylo + 0.25) continue; const gq = gY(p[0], p[2]); if (p[1] < gq + 2.0) p[1] = Math.min(p[1], gq) - 0.5; } }
      const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz), V2 = P.map(p => ay >= ax && ay >= az ? new THREE.Vector2(p[0], p[2]) : ax >= az ? new THREE.Vector2(p[1], p[2]) : new THREE.Vector2(p[0], p[1]));
      let tr = []; try { tr = THREE.ShapeUtils.triangulateShape(V2, []); } catch (e) { tr = []; } if (!tr.length) return;
      if (isRoof) { use(Math.abs(ny) > 0.97 ? (pitched && !struct ? roofK : HA.flat) : roofK); for (const [a, b, c] of tr) Bk.tri(P[a], P[b], P[c], roofC, [nx, ny, nz]); return; }
      // (a wall: its windows along it (bays of 2.6 m) and up it (storeys of 2.9 m) - the wall's shader draws them)
      let s0 = 1e9, s1 = -1e9; const tx = -nz, tz = nx, tl = Math.hypot(tx, tz) || 1; for (const p of P) { const s2 = (p[0] * tx + p[2] * tz) / tl; s0 = Math.min(s0, s2); s1 = Math.max(s1, s2); } const Lw = s1 - s0;
      const toRoad = np ? ((np.x - cx) * nx + (np.z - cz) * nz) > 0 : false; let w2 = ws; if ((ws === RW59_WS.shop || ws === RW59_WS.garage) && !toRoad) w2 = ws === RW59_WS.shop ? RW59_WS.house : RW59_WS.plain;
      const bay = w2 === RW59_WS.shop ? 4.2 : w2 === RW59_WS.garage ? 3.0 : w2 === RW59_WS.church ? 4.0 : 2.6, nw = Math.floor((Lw - 1.4) / bay);
      Bk.wn = w2 === RW59_WS.plain || nw < 1 || Lw < 2 || (lo && w2 !== RW59_WS.house) ? null : (x, y, z) => [clamp(((x * tx + z * tz) / tl - s0) / Lw, 0, 1) * nw, (y - y0) / 2.9, lv + 100 * w2];
      use(wallK); for (const [a, b, c] of tr) Bk.tri(P[a], P[b], P[c], wallC, [nx, 0, nz]); Bk.wn = null; };
    if (!struct) for (const A of u.w) face(A, false);
    for (const A of u.r) face(A, true);
    // (a canopy: its roof on posts at the corners of its ground outline)
    if (struct && gp.length >= 3) { let top = 0; for (const A of u.r) for (let k = 1; k < A.length; k += 3) top = Math.max(top, A[k] / 10); for (let k = 0; k < gp.length; k += Math.max(1, Math.floor(gp.length / 6))) { if (drawn(gp[k][0], gp[k][1])) continue; use(HA.plaster); Bk.cyl(gp[k][0] + (cx - gp[k][0]) * 0.06, y0, gp[k][1] + (cz - gp[k][1]) * 0.06, 0.12, Math.max(2.2, top - 0.15), 6, col('#c8c8c4')); } }
    H.keep.add(cx, cz, { x: cx, z: cz, r: Math.sqrt(u.a || 20) * 0.62 + 1 }); n++;
  }
  return n;
}
// The wall shader's windows by style (vWn.z: storeys + 100 x style): 0 a house's (one a bay, framed by the wall), 1 a
// shopfront (the ground storey glazed nearly its whole height and width under a fascia; windows above), 2 an office's
// bands of glass, 3 a works' high strip windows, 4 garage doors (a storey high, the bay's width less its piers), 5 a
// church's tall windows, 6 a car park's open decks (the floor slab's edge and the dark between), 7 glass all over in
// mullioned panes, 8 none
const RW59_WIN_GLSL = `
  if (vWn.z > 0.5) { float sty = floor(vWn.z / 100.0 + 0.001), nl = vWn.z - sty * 100.0; vec2 f = fract(vWn.xy), fw = fwidth(vWn.xy);
    float far = smoothstep(0.18, 0.45, max(fw.x, fw.y)); float ax = 0.0, ay = 0.0, win = 0.0; vec3 gc = vec3(0.105, 0.12, 0.14);
    float inS = step(0.0, vWn.y) * (1.0 - step(nl, vWn.y));
    #define RW59BX(a, b) (smoothstep(a - fw.x, a + fw.x, f.x) * (1.0 - smoothstep(b - fw.x, b + fw.x, f.x)))
    #define RW59BY(a, b) (smoothstep(a - fw.y, a + fw.y, f.y) * (1.0 - smoothstep(b - fw.y, b + fw.y, f.y)))
    if (sty < 0.5) { win = mix(RW59BX(0.32, 0.68) * RW59BY(0.33, 0.72), 0.13, far) * inS; }
    else if (sty < 1.5) { float g0 = 1.0 - step(1.0, vWn.y); win = g0 * mix(RW59BX(0.05, 0.95) * RW59BY(0.06, 0.74), 0.55, far) + (1.0 - g0) * mix(RW59BX(0.32, 0.68) * RW59BY(0.33, 0.72), 0.13, far) * inS; gc = mix(vec3(0.16, 0.2, 0.23), gc, 1.0 - g0); }
    else if (sty < 2.5) { win = mix(RW59BX(0.04, 0.96) * RW59BY(0.28, 0.86), 0.5, far) * inS; gc = vec3(0.17, 0.22, 0.26); }
    else if (sty < 3.5) { float top = step(nl - 1.0, vWn.y) * step(vWn.y, nl); win = top * mix(RW59BX(0.06, 0.94) * RW59BY(0.55, 0.8), 0.18, far); gc = vec3(0.2, 0.24, 0.27); }
    else if (sty < 4.5) { float g0 = 1.0 - step(0.82, vWn.y); win = g0 * step(0.0, vWn.y) * mix(RW59BX(0.08, 0.92) * RW59BY(0.0, 0.82 * 1.0), 0.6, far); gc = vec3(0.62, 0.62, 0.6); if (fract(vWn.y * 8.0 / 0.82) < 0.12 && g0 > 0.5) gc *= 0.8; }
    else if (sty < 5.5) { float tall = step(0.0, vWn.y) * (1.0 - step(nl, vWn.y)); vec2 g2 = vec2(f.x, vWn.y / max(1.0, nl)); win = tall * mix(RW59BX(0.42, 0.58) * smoothstep(0.12, 0.13, g2.y) * (1.0 - smoothstep(0.8, 0.81, g2.y + pow(abs(f.x - 0.5) * 6.25, 2.0) * 0.06)), 0.08, far); gc = vec3(0.12, 0.14, 0.2); }
    else if (sty < 6.5) { win = mix(RW59BX(0.05, 0.95) * RW59BY(0.3, 0.88), 0.55, far) * inS; gc = vec3(0.07, 0.07, 0.075); }
    else if (sty < 7.5) { vec2 m = fract(vWn.xy * vec2(2.0, 3.0)), mw = fwidth(vWn.xy * vec2(2.0, 3.0)); float mull = smoothstep(0.0, mw.x * 1.5, m.x) * smoothstep(0.0, mw.y * 1.5, m.y); win = mix(mull, 0.8, far) * step(0.0, vWn.y); gc = vec3(0.55, 0.66, 0.68); }
    diffuseColor.rgb = mix(diffuseColor.rgb, gc, clamp(win, 0.0, 1.0) * 0.92); }`;

// ---- the buildings near the course, solid: the survey's outlines where it has them (their true place), else the map's ----
function rw59L2Skip(C, u) { return !!u.skip; }
// (the map outlines the game draws itself where the survey has buildings too - one the survey covers too little of, a
// grandstand, a pit building (rwPits, as the course is laid): a survey face over one is left out, so the two do not
// stand in each other; returns inside(x, z))
function rw59Drawn(C) { const G = new Map(), cell = 40, L = (C.bld || []).filter(b => b.x && b.x.length > 2 && (!b.l2c || b._pf));
  for (const b of L) { const x0 = Math.min(...b.x), x1 = Math.max(...b.x), z0 = Math.min(...b.z), z1 = Math.max(...b.z); for (let i = Math.floor(x0 / cell); i <= Math.floor(x1 / cell); i++) for (let j = Math.floor(z0 / cell); j <= Math.floor(z1 / cell); j++) { const k = i + ',' + j; (G.get(k) || G.set(k, []).get(k)).push(b); } }
  const inR = (x, z, X, Z) => { let c = false; for (let k = 0, j = X.length - 1; k < X.length; j = k++) if ((Z[k] > z) !== (Z[j] > z) && x < (X[j] - X[k]) * (z - Z[k]) / (Z[j] - Z[k]) + X[k]) c = !c; return c; };
  return (x, z) => (G.get(Math.floor(x / cell) + ',' + Math.floor(z / cell)) || []).some(b => inR(x, z, b.x, b.z)); }
function rw59SolidBld(C) {
  if (!C.l2 || !C.l2.length) return C.bld || [];
  const out = (C.bld || []).filter(b => !b.l2c || b._pf), drawn = rw59Drawn(C);
  for (const b of C.bld || []) if (b.l2c && !b._pf && b.rem) for (const r of b.rem) { let cx = 0, cz = 0; for (let k = 0; k < r.x.length; k++) { cx += r.x[k]; cz += r.z[k]; } out.push({ x: r.x, z: r.z, cx: cx / r.x.length, cz: cz / r.x.length, a: r.a, k: b.k }); } // (the parts the survey leaves out, from the map)
  for (const u of C.l2) { if (rw59L2Skip(C, u) || u.f >= 50000) continue;
    for (const g of [u.g || []].concat(u.g2 || [])) { if (g.length < 6) continue; const x = [], z = []; let ax = 0, az = 0, A = 0;
      for (let k = 0; k + 1 < g.length; k += 2) { x.push(u.c[0] + g[k] / 10); z.push(u.c[1] + g[k + 1] / 10); }
      for (let k = 0, j = x.length - 1; k < x.length; j = k++) { A += (x[j] + x[k]) * (z[j] - z[k]); ax += x[k]; az += z[k]; }
      if (drawn(ax / x.length, az / x.length)) continue; // (inside an outline the game draws: that outline's solid)
      out.push({ x, z, cx: ax / x.length, cz: az / x.length, a: Math.max(4, Math.abs(A / 2)), k: u.f === 2463 ? 7 : 1, l2: 1 }); } }
  return out;
}

// (the distance from a course's line - its points about every 25 m - for things as far as the skyline's)
function rw59NearFar(RX, RZ) { const X = [], Z = []; let acc = 1e9; for (let k = 0; k < RX.length; k++) { if (k) acc += Math.hypot(RX[k] - RX[k - 1], RZ[k] - RZ[k - 1]); if (acc >= 25 || k === RX.length - 1) { X.push(RX[k]); Z.push(RZ[k]); acc = 0; } }
  return (x, z) => { let b = 1e18; for (let k = 0; k < X.length; k++) { const d = (X[k] - x) ** 2 + (Z[k] - z) ** 2; if (d < b) b = d; } return Math.sqrt(b); }; }
// ---- drawing: what stands by the roads ----
// (the countries that drive on the left: their signs and signals on the left of the road)
const RW59_LHT = /^(GB|IE|IM|JE|GG|MT|CY|JP|AU|NZ|ZA|IN|ID|MY|SG|TH|HK|MO|BN|LK|BD|NP|BT|PK|KE|UG|TZ|ZM|ZW|MW|MZ|BW|NA|LS|SZ|MU|SC|JM|TT|BB|BS|GY|SR|FJ|PG|SB|WS|TO|KI|TV|NR|VG|KY|BM|AI|MS|LC|VC|GD|DM|AG|KN|FK|SH|TL)$/;
// (where a thing beside a road stands for the traffic with heading h: the map's point - where that is a junction's middle,
// moved back along the way in as far as the road across is wide - then out to the road's edge on the traffic's own side,
// gap beyond it; off the course's own surface)
function rw59At(T, o, h, gap) {
  const C = T.real, lht = RW59_LHT.test((C && C.cc || '').toUpperCase()), sd = lht ? -1 : 1, w = (o.ww || 6) / 2 + (gap == null ? 0.7 : gap), rx = -Math.cos(h) * sd, rz = Math.sin(h) * sd;
  const junc = (o.ap || []).reduce((n, a) => n + (a[1] ? 1 : 2), 0) >= 3, back = junc ? (o.ww || 6) / 2 + 1.5 : 0;
  let x = o.x - Math.sin(h) * back + rx * w, z = o.z - Math.cos(h) * back + rz * w;
  const g = T.fieldAt(x, z); if (g && g.np && !g.np.spur && g.nd < g.np.w / 2 + 0.6) { const p = g.np, lat = (x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h), s2 = lat >= 0 ? 1 : -1, L = p.w / 2 + 0.8;
    x = p.x + Math.cos(p.h) * s2 * L; z = p.z - Math.sin(p.h) * s2 * L; }
  return { x, z };
}
// (the headings of the traffic a sign or signal at o is for: the map's direction (a bearing it faces, or forward and
// backward along its way), else each way into it; a stop or give-way sign the side roads' ways that end at it)
function rw59Approaches(T, o) {
  if (o.d != null) return [o.d + Math.PI];
  if (o.dd && o.rh != null) return o.dd === 'b' ? [o.rh + Math.PI] : o.dd === 'f' ? [o.rh] : [o.rh, o.rh + Math.PI];
  const ap = o.ap || [];
  if ((o.k === 'stop' || o.k === 'giveway') && ap.length > 1) { const ends = ap.filter(a => a[1]); if (ends.length && ends.length < ap.length) return ends.map(a => a[1] === 2 ? a[0] : a[0] + Math.PI); }
  if (ap.length) { const out = []; for (const a of ap) { if (a[1] !== 1) out.push(a[0]); if (a[1] !== 2) out.push(a[0] + Math.PI); } return o.k === 'signals' ? out.slice(0, 4) : out.slice(0, 2); }
  if (o.rh != null) return [o.rh];
  // (none: the traffic on the course past it, on whichever side it stands)
  const g = T.fieldAt(o.x, o.z); if (g && g.np) { const p = g.np, lat = (o.x - p.x) * Math.cos(p.h) - (o.z - p.z) * Math.sin(p.h); return [lat > 0 ? p.h + Math.PI : p.h]; }
  return [0];
}
// A real sign's face, painted from its code (the country's catalogue: Germany's StVO numbers, France's, Belgium's): a
// speed limit with its figure, the end of one, give way, stop, no entry, no overtaking, the priority road, a warning
// triangle, a blue mandatory disc, parking, a crossing, a place's name board in its country's colours; returns
// { tex, key, shape, w, h }, or null for a code it does not know
// (the map's words for the commonest signs, as each country's catalogue numbers them)
const RW59_GEN = { CITY_LIMIT: { DE: '310', FR: 'EB10', BE: 'F1' }, CITY_LIMIT_END: { DE: '311', FR: 'EB20', BE: 'F3' }, STOP: { DE: '206', FR: 'AB4', BE: 'B5' }, GIVE_WAY: { DE: '205', FR: 'AB3A', BE: 'B1' }, MAXSPEED: { DE: '274', FR: 'B14', BE: 'C43' } };
function rw59SignFace(code, name, cc, ms) {
  const c = String(code || '').split(/[;,]/)[0].trim(), U0 = c.toUpperCase(), c0 = /^(FR|MC)$/.test(cc || '') ? 'FR' : cc === 'BE' ? 'BE' : 'DE', GEN = RW59_GEN[U0],
    U = GEN ? (c0 === 'DE' && cc && cc !== 'DE' && cc !== 'AT' ? 'DE' : c0 === 'FR' ? 'FR' : c0) + ':' + GEN[c0] + (U0 === 'MAXSPEED' ? '[' + (ms || 50) + ']' : '') : U0, num = (U.match(/\[(\d+)\]/) || U.match(/-(\d{2,3})$/) || [])[1] || (ms ? String(ms) : undefined), ctry = (U.match(/^([A-Z]{2}):/) || [])[1] || cc || 'DE', id = U.replace(/^[A-Z]{2}:/, '').replace(/\[.*$/, '');
  const DE = ctry === 'DE' || ctry === 'AT', FR = ctry === 'FR' || ctry === 'MC', BE = ctry === 'BE';
  let kind = null;
  if (DE && /^274(\.1)?$/.test(id) || FR && /^B14$/.test(id) || BE && /^C43$/.test(id) || /^(KR):(224)/.test(U)) kind = id === '274.1' ? 'zone' : 'lim';
  else if (DE && /^278/.test(id) || FR && /^B33$/.test(id) || BE && /^C45$/.test(id)) kind = 'limx';
  else if (DE && id === '205' || FR && id === 'AB3A' || BE && id === 'B1') kind = 'give';
  else if (DE && id === '206' || FR && id === 'AB4' || BE && id === 'B5') kind = 'stop';
  else if (DE && id === '267' || FR && id === 'B1' || BE && id === 'C1') kind = 'noentry';
  else if (DE && id === '276' || FR && id === 'B3' || BE && id === 'C35') kind = 'nopass';
  else if (DE && /^(250|251|260)$/.test(id) || FR && /^B[0-9]$/.test(id) || BE && /^C[0-9]+$/.test(id)) kind = 'nov';
  else if (DE && id === '306' || FR && id === 'AB6' || BE && id === 'B9') kind = 'prio';
  else if (DE && /^30[17]$/.test(id) || FR && /^AB1$/.test(id)) kind = 'prionext';
  else if (DE && /^1\d\d($|[.-])/.test(id) || FR && /^A\d+[A-Z]?$/.test(id) || BE && /^A\d+$/.test(id)) kind = 'warn';
  else if (DE && /^2(09|1\d|2\d|3\d|4\d)($|[.-])/.test(id) || FR && /^B21/.test(id) || BE && /^D\d/.test(id)) kind = 'blue';
  else if (DE && /^(314|315)($|[.-])/.test(id) || FR && /^C1[A-Z]?$/.test(id) || BE && /^E9[A-Z]?$/.test(id)) kind = 'park';
  else if (DE && id === '350' || FR && /^C20/.test(id) || BE && /^F49/.test(id)) kind = 'xing';
  else if (DE && /^31[01]($|[.-])/.test(id) || FR && /^EB[12]0/.test(id) || BE && /^F[13][ab]?$/.test(id)) kind = /^(311|EB20|F3)/.test(id) ? 'townx' : 'town';
  else if (DE && /^(283|286)$/.test(id) || FR && /^B6/.test(id) || BE && /^E[13]$/.test(id)) kind = 'nostop';
  if (!kind) return null;
  const key = 'rw59s:' + kind + ':' + (num || '') + ':' + (kind === 'town' || kind === 'townx' ? String(name || '').slice(0, 24) + ':' + ctry : ctry);
  if (TEX[key]) return TEX[key];
  const disc = /^(lim|limx|zone|noentry|nopass|nov|blue|nostop)$/.test(kind), W = kind === 'town' || kind === 'townx' ? 512 : 256, Hh = kind === 'town' || kind === 'townx' ? 256 : 256, [cv, g] = cnv(W, Hh); g.clearRect(0, 0, W, Hh);
  const red = '#c8202a', blue = '#1f4fa0', white = '#f7f7f2', black = '#141414', yel = '#f2c414';
  const circle = (r, col) => { g.beginPath(); g.arc(128, 128, r, 0, 7); g.fillStyle = col; g.fill(); }, text = (s, size, col, y) => { g.fillStyle = col; g.font = '700 ' + size + 'px "Saira Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, y || 136); };
  if (kind === 'lim' || kind === 'zone') { circle(126, white); circle(126, red); circle(98, white); text(num || '50', num && num.length > 2 ? 96 : 120, black); }
  else if (kind === 'limx') { circle(126, white); g.strokeStyle = black; g.lineWidth = 3; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.stroke(); text(num || '', 104, '#6a6a6a'); g.strokeStyle = black; g.lineWidth = 9; for (const o of [-14, 0, 14]) { g.beginPath(); g.moveTo(40 + o, 216 + o); g.lineTo(216 + o, 40 + o); g.stroke(); } }
  else if (kind === 'give') { const tri = (r, col) => { g.beginPath(); g.moveTo(128, 128 + r); g.lineTo(128 + r * 0.866, 128 - r * 0.5); g.lineTo(128 - r * 0.866, 128 - r * 0.5); g.closePath(); g.fillStyle = col; g.fill(); }; g.save(); g.translate(0, -26); tri(146, red); tri(104, white); g.restore(); }
  else if (kind === 'stop') { const oct = (r, col) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * Math.PI * 2; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); g.fillStyle = col; g.fill(); }; oct(128, white); oct(118, red); text('STOP', 80, white, 132); }
  else if (kind === 'noentry') { circle(126, red); g.fillStyle = white; g.fillRect(38, 108, 180, 40); }
  else if (kind === 'nopass' || kind === 'nov') { circle(126, red); circle(98, white); if (kind === 'nopass') { g.fillStyle = red; g.fillRect(70, 100, 52, 64); g.fillStyle = black; g.fillRect(136, 100, 52, 64); } }
  else if (kind === 'nostop') { circle(126, red); circle(100, blue); g.strokeStyle = red; g.lineWidth = 26; g.beginPath(); g.moveTo(58, 58); g.lineTo(198, 198); if (true) { g.moveTo(198, 58); g.lineTo(58, 198); } g.stroke(); }
  else if (kind === 'prio' || kind === 'prionext') { if (kind === 'prio') { g.save(); g.translate(128, 128); g.rotate(Math.PI / 4); g.fillStyle = white; g.fillRect(-88, -88, 176, 176); g.fillStyle = black; g.fillRect(-84, -84, 168, 168); g.fillStyle = white; g.fillRect(-76, -76, 152, 152); g.fillStyle = yel; g.fillRect(-56, -56, 112, 112); g.restore(); }
    else { const tri = (r, col) => { g.beginPath(); g.moveTo(128, 128 - r); g.lineTo(128 + r * 0.866, 128 + r * 0.5); g.lineTo(128 - r * 0.866, 128 + r * 0.5); g.closePath(); g.fillStyle = col; g.fill(); }; g.save(); g.translate(0, 26); tri(146, red); tri(108, white); g.restore(); g.fillStyle = black; g.fillRect(120, 110, 16, 90); g.fillRect(96, 110, 64, 14); } }
  else if (kind === 'warn') { const tri = (r, col) => { g.beginPath(); g.moveTo(128, 128 - r); g.lineTo(128 + r * 0.866, 128 + r * 0.5); g.lineTo(128 - r * 0.866, 128 + r * 0.5); g.closePath(); g.fillStyle = col; g.fill(); }; g.save(); g.translate(0, 26); tri(146, red); tri(108, white); g.restore(); g.fillStyle = black; g.fillRect(120, 116, 16, 60); g.fillRect(120, 186, 16, 16); }
  else if (kind === 'blue') { circle(126, white); circle(120, blue); g.strokeStyle = white; g.lineWidth = 22; g.beginPath(); g.moveTo(128, 200); g.lineTo(128, 80); g.stroke(); g.fillStyle = white; g.beginPath(); g.moveTo(128, 50); g.lineTo(170, 96); g.lineTo(86, 96); g.closePath(); g.fill(); }
  else if (kind === 'park') { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.fillStyle = blue; g.fillRect(8, 8, 240, 240); text('P', 190, white, 134); }
  else if (kind === 'xing') { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.fillStyle = blue; g.fillRect(8, 8, 240, 240); g.beginPath(); g.moveTo(128, 30); g.lineTo(228, 220); g.lineTo(28, 220); g.closePath(); g.fillStyle = white; g.fill(); g.fillStyle = black; g.fillRect(118, 110, 20, 70); g.beginPath(); g.arc(128, 92, 12, 0, 7); g.fill(); }
  else { const V = DE ? [yel, black, black] : FR || ctry === 'MC' ? [white, red, black] : BE ? [white, red, black] : [white, black, black]; g.fillStyle = V[0]; g.fillRect(0, 0, W, Hh); g.strokeStyle = V[1]; g.lineWidth = 14; g.strokeRect(10, 10, W - 20, Hh - 20);
    let s = String(name || '').slice(0, 24); let size = 92; g.font = '700 ' + size + 'px "Saira Condensed", Arial, sans-serif'; while (size > 30 && g.measureText(s).width > W - 60) { size -= 6; g.font = '700 ' + size + 'px "Saira Condensed", Arial, sans-serif'; }
    text(s || '', size, V[2], Hh / 2 + 4); if (kind === 'townx') { g.strokeStyle = red; g.lineWidth = 16; g.beginPath(); g.moveTo(26, Hh - 30); g.lineTo(W - 26, 30); g.stroke(); } }
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
  const shape = disc ? 'disc' : kind === 'give' || kind === 'warn' || kind === 'prionext' ? 'tri' : kind === 'prio' ? 'dia' : kind === 'stop' ? 'disc' : 'rect';
  const sz = kind === 'town' || kind === 'townx' ? [1.6, 0.8] : kind === 'park' || kind === 'xing' ? [0.6, 0.6] : kind === 'warn' || kind === 'give' || kind === 'prionext' ? [0.9, 0.9] : [0.6, 0.6];
  return TEX[key] = { tex, key, shape, w: sz[0], h: sz[1] };
}
// The map's signs - its traffic signs by code, its stop and give-way signs - each where the map has it, beside the road
// it stands on for the traffic it is for, on the game's breakable sign posts (signBuilder). Called with the stage's own
// signs (see the stage's signs: warningSigns), before they are drawn.
function rw59Signs(T, SB) {
  const C = T.real, P = T.pts; if (!C || !C.pt) return 0; let n = 0; const cc = (C.cc || 'DE').toUpperCase();
  // (which way the place lies from a place sign: the side along the road with more of the map's buildings near it)
  const BH = new SHash(60); for (const b of C.bld || []) BH.add(b.cx, b.cz, 1);
  const dens = (x, z) => { let m = 0; BH.query(x, z, 120, () => { m++; }); return m; };
  for (const o of C.pt) {
    if (o.k !== 'sign' && o.k !== 'stop' && o.k !== 'giveway') continue;
    const town = /city_limit/.test(o.ts || '') || /^[A-Z]{2}:(310|311|EB10|EB20|F1|F3)/i.test(o.ts || '');
    const codes = o.k === 'stop' ? ['STOP'] : o.k === 'giveway' ? ['GIVE_WAY'] : town ? ['CITY_LIMIT'] : String(o.ts || '').split(/[;,]/).filter(Boolean).slice(0, 2);
    const hs = rw59Approaches(T, o).slice(0, 2);
    // (a place sign: toward the traffic coming in, the name; toward those leaving, the end of it - one board, two faces)
    if (town) { const h0 = o.rh != null ? o.rh : hs[0] || 0, ahead = dens(o.x + Math.sin(h0) * 150, o.z + Math.cos(h0) * 150), behind = dens(o.x - Math.sin(h0) * 150, o.z - Math.cos(h0) * 150), hin = ahead >= behind ? h0 : h0 + Math.PI;
      const at = rw59At(T, o, hin, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z);
      for (const [face, th] of [[o.cl === 'e' ? 'CITY_LIMIT_END' : 'CITY_LIMIT', hin + Math.PI], [o.cl === 'b' ? null : 'CITY_LIMIT_END', hin]]) { if (!face) continue; const F = rw59SignFace(face, o.nm, cc); if (!F) continue;
        SB.add({ i, x: at.x - Math.sin(th) * 0.02, z: at.z - Math.cos(th) * 0.02, fy, yb: fy + 1.5, th, sd: 1 }, F.key, 'rect', F.w, F.h, { tex: F.tex, key: F.key, two: true }); n++; }
      continue; }
    const faces = codes.map(c => rw59SignFace(c, o.nm, cc, o.ms)).filter(Boolean); if (!faces.length) continue;
    for (const h of hs) {
      const at = rw59At(T, o, h, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z);
      let yb = fy + 2.0; const th = h + Math.PI; // (the lowest board's foot 2 m up, a pavement's height: as Germany's and France's rules set them; one over another)
      for (let q = faces.length - 1; q >= 0; q--) { const F = faces[q]; SB.add({ i, x: at.x, z: at.z, fy, yb, th, sd: 1 }, F.key, F.shape, F.w, F.h, { tex: F.tex, key: F.key }); yb += F.h + 0.08; n++; }
    }
  }
  return n;
}
// (the ground's height anywhere: on the stage's land where it reaches, beyond it the far land's, as the landmarks find it)
function rw59FarY(T, x, z, gY) { const g = T.terrain; if (g) { const gx1 = g.x0 + (g.nx - 1) * g.cell, gz1 = g.z0 + (g.nz - 1) * g.cell; if (x > g.x0 + 1 && x < gx1 - 1 && z > g.z0 + 1 && z < gz1 - 1) return gY(x, z); }
  if (typeof landBeyondY === 'function') { const y = landBeyondY(T, x, z); if (y === y && y > -1e8) return y; } return gY(x, z); }
// (a thin prism from a to b, a beam of a lattice or an arm, of half-width r, in colour col)
function rw59Beam(B, a, b, r, col) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); if (L < 1e-3) return; const ux = dx / L, uy = dy / L, uz = dz / L;
  let px = -uz, py = 0, pz = ux; if (Math.abs(uy) > 0.9) { px = 1; py = 0; pz = 0; } const pl = Math.hypot(px, py, pz); px /= pl; py /= pl; pz /= pl; const qx = uy * pz - uz * py, qy = uz * px - ux * pz, qz = ux * py - uy * px;
  const C = [[px, py, pz], [qx, qy, qz], [-px, -py, -pz], [-qx, -qy, -qz]];
  for (let k = 0; k < 4; k++) { const c0 = C[k], c1 = C[(k + 1) % 4], n = [(c0[0] + c1[0]), (c0[1] + c1[1]), (c0[2] + c1[2])];
    B.quad([a[0] + c0[0] * r, a[1] + c0[1] * r, a[2] + c0[2] * r], [b[0] + c0[0] * r, b[1] + c0[1] * r, b[2] + c0[2] * r], [b[0] + c1[0] * r, b[1] + c1[1] * r, b[2] + c1[2] * r], [a[0] + c1[0] * r, a[1] + c1[1] * r, a[2] + c1[2] * r], col, n); }
}
// (an upright tube narrowing from r0 at y to r1 at y+h: a turbine's tower, a chimney)
function rw59Frustum(B, x, y, z, r0, r1, h, n, col, y0) {
  const yb = y0 != null ? y0 : y - 0.5;
  for (let k = 0; k < n; k++) { const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2, am = (a0 + a1) / 2;
    B.quad([x + Math.cos(a0) * r0, yb, z + Math.sin(a0) * r0], [x + Math.cos(a1) * r0, yb, z + Math.sin(a1) * r0], [x + Math.cos(a1) * r1, y + h, z + Math.sin(a1) * r1], [x + Math.cos(a0) * r1, y + h, z + Math.sin(a0) * r1], col, [Math.cos(am), (r0 - r1) / h, Math.sin(am)]); }
}
// The map's street furniture, power lines, car parks, and the skyline's turbines and towers (from rwProps)
function rwScenery59(ctx, H) {
  const { T, E, gY } = ctx, C = T.real, B = H.B, lo = Gfx.lo(), st = { lamps: 0, signals: 0, poles: 0, towers: 0, wires: 0, bollards: 0, furniture: 0, turbines: 0, landmarks: 0, bays: 0, bus: 0 };
  const col = h => new THREE.Color(h), grey = col('#6e7174'), dark = col('#2a2c2e'), white = col('#eceae4'), red = col('#c8202a'), yel = col('#f2c200'), galv = col('#9a9ea2'), wood = col('#5e5448'), conc = col('#b8b4aa'), green = col('#2e6a3e');
  const cc = (C.cc || '').toUpperCase(), postC = cc === 'BE' || cc === 'KR' || cc === 'GB' ? red : yel;
  const clear = (x, z, r) => { const g = T.fieldAt(x, z); if (g && g.np && !g.np.spur && g.nd < g.np.w / 2 + (r || 0.3)) return false; return !rwInTube(C, x, z, gY(x, z), (r || 0.3) + 2.5); };
  const solid = (x, z, r, reach) => { const g = T.fieldAt(x, z); const gi = g && g.np && g.np.i >= 0 && !g.np.spur && g.nd < g.np.w / 2 + (reach || 6) ? g.np.i : -1; if (gi >= 0) (T.colAt[gi] || (T.colAt[gi] = [])).push({ i: gi, x, z, r, kind: 'post' }); };
  const faceRoad = (x, z, d) => { if (d != null) return d; const g = T.fieldAt(x, z); if (g && g.np) return Math.atan2(g.np.x - x, g.np.z - z); return 0; };
  for (const o of C.pt || []) {
    const k = o.k; if (k === 'tree' || k === 'crossing' || k === 'tyres' || k === 'sign' || k === 'stop' || k === 'giveway' || k === 'pole' || k === 'tower') continue;
    if (k === 'signals') { // (a post at the right of each way in, its head of three lamps turned to the traffic, a second head high over the far side on a main road)
      for (const h of rw59Approaches(T, o)) { const at = rw59At(T, o, h, 0.8); if (!clear(at.x, at.z, 0.25)) continue; const y = gY(at.x, at.z), th = h + Math.PI, fx = Math.sin(th), fz = Math.cos(th);
        B.cyl(at.x, y, at.z, 0.07, 3.3, 8, grey, null, y - 0.4); B.box(at.x + fx * 0.14, y + 2.2, at.z + fz * 0.14, 0.34, 0.2, 1.05, th, dark, dark, y + 2.2);
        const lx = Math.cos(th) * 0.1, lz = -Math.sin(th) * 0.1, ox = at.x + fx * 0.245, oz = at.z + fz * 0.245;
        for (const [q, lc] of [[0.87, '#b8262c'], [0.53, '#c8861e'], [0.19, '#2a9a52']]) { const y1 = y + 2.2 + q - 0.1, y2 = y1 + 0.2; B.quad([ox - lx, y1, oz - lz], [ox + lx, y1, oz + lz], [ox + lx, y2, oz + lz], [ox - lx, y2, oz - lz], col(lc), [fx, 0, fz]); }
        solid(at.x, at.z, 0.08, 6); st.signals++; }
      continue; }
    if (!clear(o.x, o.z, 0.3)) continue; const y = gY(o.x, o.z);
    if (k === 'lamp') { // (as mounted: a mast with its arm out over the road (the usual), a straight mast with its lantern on top, a cast mast with its lantern, on a wall)
      const hh = o.h > 2 ? Math.min(14, o.h) : 6.5, g = T.fieldAt(o.x, o.z); let hx = 0, hz = 0; if (g && g.np) { const d = Math.hypot(g.np.x - o.x, g.np.z - o.z) || 1; hx = (g.np.x - o.x) / d; hz = (g.np.z - o.z) / d; }
      const lm = o.lm || '', lc = col('#d8d4c4');
      if (/wall/.test(lm + (o.s || ''))) { B.box(o.x, y + hh - 0.6, o.z, 0.08, 0.6, 0.08, Math.atan2(hx, hz), grey); B.box(o.x + hx * 0.6, y + hh - 0.7, o.z + hz * 0.6, 0.25, 0.4, 0.15, Math.atan2(hx, hz), lc); }
      else if (/straight|top|post_top/.test(lm)) { B.cyl(o.x, y, o.z, 0.07, hh, 6, grey, false, y - 0.3); B.cyl(o.x, y + hh, o.z, 0.22, 0.35, 8, lc); B.cyl(o.x, y + hh + 0.35, o.z, 0.26, 0.06, 8, grey); }
      else if (/cast|decor|historic/.test(lm)) { B.cyl(o.x, y, o.z, 0.09, hh * 0.75, 8, dark, false, y - 0.3); B.box(o.x, y + hh * 0.75, o.z, 0.38, 0.38, 0.6, 0, lc); B.box(o.x, y + hh * 0.75 + 0.6, o.z, 0.46, 0.46, 0.1, 0, dark); }
      else { B.cyl(o.x, y, o.z, 0.08, hh - 0.3, 6, grey, null, y - 0.3); for (const s2 of (o.n >= 2 ? [1, -1] : [1])) { const ax = hx * s2, az = hz * s2; B.box(o.x + ax * 0.7, y + hh - 0.5, o.z + az * 0.7, 0.12, 1.5, 0.08, Math.atan2(ax, az), grey, null, y + hh - 0.58); B.box(o.x + ax * 1.35, y + hh - 0.68, o.z + az * 1.35, 0.3, 0.5, 0.18, Math.atan2(ax, az), lc, null, y + hh - 0.86); } }
      solid(o.x, o.z, 0.12, 6); st.lamps++; continue; }
    const th = faceRoad(o.x, o.z, o.d), fx = Math.sin(th), fz = Math.cos(th);
    if (k === 'bollard') { const cl = o.c ? col(/^#?[0-9a-f]{6}$/i.test(o.c) ? '#' + o.c.replace('#', '') : o.c) : grey; B.cyl(o.x, y, o.z, 0.075, 0.95, 8, cl, null, y - 0.3); if (!lo) B.cyl(o.x, y + 0.72, o.z, 0.08, 0.1, 8, white); solid(o.x, o.z, 0.08, 4); st.bollards++; continue; }
    if (k === 'block') { B.box(o.x, y, o.z, 1.0, 0.6, 0.6, th, conc); solid(o.x, o.z, 0.5, 4); st.bollards++; continue; }
    if (k === 'gate' || k === 'lift') { // (across the way it closes, its posts at the way's edges; open where the course goes through)
      const hw = o.rh != null ? o.rh : th, w = Math.max(2.5, o.ww || 3.5), lx = Math.cos(hw), lz = -Math.sin(hw), g = T.fieldAt(o.x, o.z); if (g && g.np && g.nd < g.np.w / 2 + 1) continue;
      const a = [o.x - lx * w / 2, o.z - lz * w / 2], b = [o.x + lx * w / 2, o.z + lz * w / 2];
      if (k === 'lift') { B.box(a[0], gY(a[0], a[1]), a[1], 0.25, 0.25, 1.0, hw, white); for (let q = 0; q < 6; q++) { const t0 = q / 6, t1 = (q + 1) / 6; rw59Beam(B, [a[0] + (b[0] - a[0]) * t0, gY(a[0], a[1]) + 0.95, a[1] + (b[1] - a[1]) * t0], [a[0] + (b[0] - a[0]) * t1, gY(a[0], a[1]) + 0.95, a[1] + (b[1] - a[1]) * t1], 0.05, q % 2 ? white : red); } }
      else { for (const p of [a, b]) B.box(p[0], gY(p[0], p[1]), p[1], 0.12, 0.12, 1.3, hw, galv); for (const yy of [0.35, 1.1]) rw59Beam(B, [a[0], gY(a[0], a[1]) + yy, a[1]], [b[0], gY(b[0], b[1]) + yy, b[1]], 0.03, galv); }
      st.furniture++; continue; }
    if (k === 'cycleb') { for (const s of [-0.7, 0.7]) { const px = o.x + fx * s, pz = o.z + fz * s; rw59Beam(B, [px - Math.cos(th) * 0.9, y, pz + Math.sin(th) * 0.9], [px - Math.cos(th) * 0.9, y + 1.0, pz + Math.sin(th) * 0.9], 0.03, galv); rw59Beam(B, [px - Math.cos(th) * 0.9, y + 1.0, pz + Math.sin(th) * 0.9], [px + Math.cos(th) * 0.9, y + 1.0, pz - Math.sin(th) * 0.9], 0.03, galv); rw59Beam(B, [px + Math.cos(th) * 0.9, y + 1.0, pz - Math.sin(th) * 0.9], [px + Math.cos(th) * 0.9, y, pz - Math.sin(th) * 0.9], 0.03, galv); } st.furniture++; continue; }
    if (k === 'bench' || k === 'picnic') { const bc = col('#7a5a3a'); B.box(o.x, y + 0.42, o.z, 1.8, 0.42, 0.05, th, bc); if (!o.nb) B.box(o.x - fx * 0.2, y + 0.5, o.z - fz * 0.2, 1.8, 0.05, 0.42, th, bc); for (const s of [-0.75, 0.75]) B.box(o.x + Math.cos(th) * s, y, o.z - Math.sin(th) * s, 0.06, 0.4, 0.42, th, dark);
      if (k === 'picnic') { B.box(o.x + fx * 0.6, y + 0.72, o.z + fz * 0.6, 1.8, 0.8, 0.05, th, bc); B.box(o.x + fx * 1.2, y + 0.42, o.z + fz * 1.2, 1.8, 0.42, 0.05, th, bc); } st.furniture++; continue; }
    if (k === 'postbox') { B.cyl(o.x, y, o.z, 0.05, 0.9, 6, grey, false, y - 0.3); B.box(o.x, y + 0.9, o.z, 0.42, 0.3, 0.6, th, postC); st.furniture++; continue; }
    if (k === 'phone') { B.box(o.x, y, o.z, 0.45, 0.45, 2.2, th, col('#8a8e92'), col('#c80a7a')); st.furniture++; continue; }
    if (k === 'bin') { B.cyl(o.x, y, o.z, 0.04, 0.6, 6, grey, false, y - 0.3); B.cyl(o.x + fx * 0.1, y + 0.45, o.z + fz * 0.1, 0.22, 0.55, 8, col(cc === 'DE' ? '#e06a1a' : '#4a5a4a')); st.furniture++; continue; }
    if (k === 'recycle') { const cs = ['#2e6a3e', '#2a4a8a', '#7a5a3a', '#6a6e72']; for (let q = 0; q < 3; q++) B.box(o.x + Math.cos(th) * (q - 1) * 1.8, y, o.z - Math.sin(th) * (q - 1) * 1.8, 1.6, 1.4, 1.7, th, col(cs[q])); st.furniture++; continue; }
    if (k === 'hydrant') { B.cyl(o.x, y, o.z, 0.11, 0.85, 8, red, null, y - 0.3); B.cyl(o.x, y + 0.85, o.z, 0.13, 0.12, 8, cc === 'DE' ? col('#b8bcc0') : red); solid(o.x, o.z, 0.13, 4); st.furniture++; continue; }
    if (k === 'adcol') { B.cyl(o.x, y, o.z, 0.62, 2.8, 12, col('#e0dcd0'), null, y - 0.3); B.cyl(o.x, y + 2.8, o.z, 0.7, 0.3, 12, green); solid(o.x, o.z, 0.62, 6); st.furniture++; continue; }
    if (k === 'board') { const w = 3.6, hh = 2.6; for (const s of [-1.2, 1.2]) B.box(o.x + Math.cos(th) * s, y, o.z - Math.sin(th) * s, 0.12, 0.12, 2.4, th, grey); B.box(o.x, y + 2.4, o.z, w, 0.12, hh, th, col('#d8d0c0')); st.furniture++; continue; }
    if (k === 'flag') { B.cyl(o.x, y, o.z, 0.05, o.h > 3 ? o.h : 8, 6, white, false, y - 0.3); st.furniture++; continue; }
    if (k === 'cabinet') { B.box(o.x, y, o.z, 0.9, 0.35, 1.25, th, col('#a8aca4')); st.furniture++; continue; }
    if (k === 'cross') { B.box(o.x, y, o.z, 0.6, 0.6, 0.6, th, conc); B.box(o.x, y + 0.6, o.z, 0.12, 0.12, 2.0, th, col('#6a5a4a')); B.box(o.x, y + 2.0, o.z, 0.9, 0.1, 0.12, th, col('#6a5a4a')); st.furniture++; continue; }
    if (k === 'info') { for (const s of [-0.6, 0.6]) B.box(o.x + Math.cos(th) * s, y, o.z - Math.sin(th) * s, 0.1, 0.1, 1.9, th, col('#6a5a4a')); B.box(o.x, y + 1.0, o.z, 1.3, 0.06, 0.9, th, col('#3a5a3a')); st.furniture++; continue; }
    if (k === 'vend' || k === 'charge') { B.box(o.x, y, o.z, 0.7, 0.5, 1.8, th, k === 'charge' ? col('#e8eae8') : col('#c83a2a'), dark); st.furniture++; continue; }
    if (k === 'shelter') { for (const s of [-1.3, 1.3]) for (const t2 of [-0.7, 0.7]) B.box(o.x + Math.cos(th) * s + fx * t2, y, o.z - Math.sin(th) * s + fz * t2, 0.1, 0.1, 2.3, th, col('#6a5a4a')); B.box(o.x, y + 2.3, o.z, 3.0, 1.8, 0.12, th, col('#7a6a5a')); st.furniture++; continue; }
    if (k === 'mile') { B.box(o.x, y, o.z, 0.28, 0.18, 0.55, th, white, red); st.furniture++; continue; }
    if (k === 'camera') { B.box(o.x, y, o.z, 0.45, 0.45, 2.7, th, col('#c8ccd0'), dark); B.box(o.x + fx * 0.23, y + 1.6, o.z + fz * 0.23, 0.3, 0.02, 0.5, th, dark); solid(o.x, o.z, 0.3, 6); st.furniture++; continue; }
    if (k === 'bus') { // (its pole and sign: Germany's green H on yellow, elsewhere the country's colours; a shelter where the map has one)
      const h = o.rh != null ? (o.dd === 'b' ? o.rh + Math.PI : o.rh) : th + Math.PI / 2, at = o.rh != null ? rw59At(T, Object.assign({}, o, { ap: null }), h, 1.2) : o, ay = gY(at.x, at.z), sth = h + Math.PI;
      if (!clear(at.x, at.z, 0.3)) continue; B.cyl(at.x, ay, at.z, 0.04, 2.75, 6, galv, false, ay - 0.3); B.box(at.x, ay + 2.3, at.z, 0.45, 0.04, 0.45, sth + Math.PI / 2, cc === 'DE' ? yel : col('#1f4fa0')); B.box(at.x, ay + 2.4, at.z, 0.2, 0.05, 0.25, sth + Math.PI / 2, cc === 'DE' ? green : white);
      if (o.sh) { const bx = at.x - Math.cos(h) * 1.0, bz = at.z + Math.sin(h) * 1.0, sy = gY(bx, bz), ux = Math.sin(h), uz = Math.cos(h), rx = -Math.cos(h), rz = Math.sin(h), gl = col('#a8b8bc');
        B.box(bx + rx * 0.7, sy, bz + rz * 0.7, 3.2, 0.06, 2.4, h, gl); for (const s of [-1.6, 1.6]) B.box(bx + ux * s, sy, bz + uz * s, 0.06, 1.4, 2.4, h, gl); B.box(bx, sy + 2.4, bz, 3.4, 1.7, 0.1, h, galv); B.box(bx + rx * 0.45, sy + 0.42, bz + rz * 0.45, 2.4, 0.4, 0.05, h, col('#6a6e72')); }
      solid(at.x, at.z, 0.05, 6); st.bus++; continue; }
  }
  // (power lines: at each of its points the map's tower or pole - a lattice tower as tall as its voltage needs, a wooden
  // or concrete pole with its cross-arm - and its wires, three to a circuit and the earth wire over them, sagging between)
  for (const L of C.pw || []) {
    const X = L.x, Z = L.z, n = X.length; if (n < 2) continue; const hv = L.k === 'line', kv = L.v || (hv ? 110 : 20), nc = Math.max(1, Math.min(4, Math.round((L.c || (hv ? 6 : 3)) / 3)));
    const Hdef = hv ? (kv >= 300 ? 55 : kv >= 200 ? 45 : kv >= 100 ? 32 : 22) : kv >= 10 ? 11 : 9;
    // (where each conductor hangs on a support of this kind: across (from its middle) and down from its top)
    const att = hv ? (nc >= 2 ? [[-7.5, -15], [-4, -9], [-3.5, -15], [3.5, -15], [4, -9], [7.5, -15]] : [[-5, -9], [5, -9], [0, -4]]).concat([[0, 0.3]]) : (kv >= 10 ? [[-0.9, -0.15], [0, 0.25], [0.9, -0.15]] : [[-0.6, -0.4], [-0.2, -0.4], [0.2, -0.4], [0.6, -0.4]]);
    const prev = { pts: null }; let lastOk = false;
    for (let k = 0; k < n; k++) {
      const x = X[k], z = Z[k], s = L.s ? L.s[k] : (hv ? 3 : 1), h0 = L.h && L.h[k] > 3 ? L.h[k] : Hdef, okHere = clear(x, z, 2);
      const a = X[Math.max(0, k - 1)], b = X[Math.min(n - 1, k + 1)], c2 = Z[Math.max(0, k - 1)], d2 = Z[Math.min(n - 1, k + 1)], dir = Math.atan2(b - a, d2 - c2), ax = Math.cos(dir), az = -Math.sin(dir);
      if (!okHere) { prev.pts = null; continue; } const y = rw59FarY(T, x, z, gY), top = y + h0;
      if (s === 3 || s === 4 || hv && s === 0) { // (a lattice tower: four legs from a wide foot to a narrow waist, braced on each face; its cross-arms)
        if (s === 4) { rw59Frustum(B, x, y, z, 1.1, 0.5, h0, 8, galv); }
        else { const b0 = Math.max(2.2, h0 / 7), b1 = 0.8, legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]], ux = Math.sin(dir), uz = Math.cos(dir), P = (sx, sz, hh2) => { const w2 = (b0 + (b1 - b0) * Math.min(1, hh2 / (h0 * 0.85))) / 2; return [x + (ax * sx + ux * sz) * w2, y + hh2, z + (az * sx + uz * sz) * w2]; };
          const lv = lo ? 2 : 5; for (const [sx, sz] of legs) rw59Beam(B, P(sx, sz, -0.5), P(sx, sz, h0), 0.09, galv);
          if (!lo) for (let f2 = 0; f2 < 4; f2++) { const [sx0, sz0] = legs[f2], [sx1, sz1] = legs[(f2 + 1) % 4]; for (let q = 0; q < lv; q++) { const h1 = h0 * 0.85 * q / lv, h2 = h0 * 0.85 * (q + 1) / lv; rw59Beam(B, P(sx0, sz0, h1), P(sx1, sz1, h2), 0.04, galv); rw59Beam(B, P(sx1, sz1, h1), P(sx0, sz0, h2), 0.04, galv); } } }
        for (const yy of hv ? (nc >= 2 ? [-15, -9] : [-9]) : [-0.3]) { const half = hv ? (yy === -15 ? 8.2 : 5.2) : 1.2; rw59Beam(B, [x - ax * half, top + yy + 0.4, z - az * half], [x + ax * half, top + yy + 0.4, z + az * half], hv ? 0.3 : 0.06, galv); }
        if (hv) rw59Beam(B, [x, top - 4, z], [x, top + 0.5, z], 0.25, galv); st.towers++; }
      else { const pc = s === 1 || s === 0 ? wood : conc; B.cyl(x, y, z, s === 1 || s === 0 ? 0.13 : 0.16, h0, 6, pc, null, y - 0.3); rw59Beam(B, [x - ax * 1.1, top - 0.35, z - az * 1.1], [x + ax * 1.1, top - 0.35, z + az * 1.1], 0.05, s === 1 || s === 0 ? wood : galv); st.poles++; solid(x, z, 0.16, 4); }
      // (its wires from the last support: each conductor hung an insulator's length below its arm, sagging by its span)
      const pts = att.map(([u, dy], q) => { const ins = hv && q < att.length - 1 ? 2.6 : 0.15; return [x + ax * u, top + dy - ins, z + az * u]; });
      if (prev.pts && !lo) { const span = Math.hypot(x - prev.x, z - prev.z), sag = span * span * (hv ? 0.00011 : 0.00018) + span * 0.004;
        for (let q = 0; q < pts.length; q++) { const p0 = prev.pts[q], p1 = pts[q]; for (let m = 0; m < 10; m++) { const t0 = m / 10, t1 = (m + 1) / 10, f = t => Math.sin(Math.PI * t) * sag;
          H.wires.push(p0[0] + (p1[0] - p0[0]) * t0, p0[1] + (p1[1] - p0[1]) * t0 - f(t0), p0[2] + (p1[2] - p0[2]) * t0, p0[0] + (p1[0] - p0[0]) * t1, p0[1] + (p1[1] - p0[1]) * t1 - f(t1), p0[2] + (p1[2] - p0[2]) * t1); } st.wires++; } }
      prev.pts = pts; prev.x = x; prev.z = z; }
  }
  // (the map's power poles and towers that no line of the pack runs through: each as it is, without wires)
  { const onLine = new SHash(20); for (const L of C.pw || []) for (let k = 0; k < L.x.length; k++) onLine.add(L.x[k], L.z[k], 1);
    for (const o of C.pt || []) { if (o.k !== 'pole' && o.k !== 'tower') continue; let near = false; onLine.query(o.x, o.z, 3, () => { near = true; }); if (near || !clear(o.x, o.z, 1)) continue; const y = gY(o.x, o.z);
      if (o.k === 'pole') { B.cyl(o.x, y, o.z, 0.14, o.h > 3 ? o.h : 9, 6, /wood/.test(o.m || 'wood') ? wood : conc, null, y - 0.3); st.poles++; solid(o.x, o.z, 0.15, 4); } else { rw59Frustum(B, o.x, y, o.z, 1.6, 0.5, o.h > 5 ? o.h : 28, 4, galv); st.towers++; } } }
  // (wind turbines: the tower as tall as its hub, tapering, its nacelle and rotor turning into the wind (see lmAnimate),
  // as big as the map or the maker says; a red light over the nacelle after dark)
  if (C.wt && C.wt.length) { const rot = [], lamps = [];
    for (const w of C.wt) { const y = rw59FarY(T, w.x, w.z, gY); if (!(y > -1e8)) continue; const hh = w.hh || 100, s = (w.rd || 82) / 80;
      rw59Frustum(B, w.x, y, w.z, Math.max(1.8, hh / 34), Math.max(1.0, hh / 70), hh - 1.5, lo ? 8 : 14, col('#e8eae8'), y - 1);
      rot.push({ x: w.x, y: y + hh, z: w.z, ph: (strHash('wt:' + Math.round(w.x)) % 628) / 100, w: Math.min(2.2, 75 / Math.max(15, (w.rd || 82) / 2)), s, kind: 'turbine' }); lamps.push({ x: w.x, y: y + hh + 3 * s, z: w.z, kind: 'red', r: 0.3 }); st.turbines++; }
    T.rwSpin = rot; T.rwLamps = lamps; }
  // (masts, towers, chimneys, water towers on the skyline: as tall as the map says)
  for (const m of C.lm || []) { const y = rw59FarY(T, m.x, m.z, gY); if (!(y > -1e8)) continue; const h = m.h || 60;
    if (m.k === 'mast') { rw59Frustum(B, m.x, y, m.z, Math.max(0.6, h / 120), 0.3, h, 4, h > 60 ? white : galv); if (h > 60) for (let q = 1; q < 7; q += 2) rw59Frustum(B, m.x, y + h * q / 7, m.z, Math.max(0.62, h / 118) - (Math.max(0.6, h / 120) - 0.3) * q / 7, 0.31, h / 7, 4, red, y + h * q / 7); }
    else if (m.k === 'chimney') rw59Frustum(B, m.x, y, m.z, Math.max(1.2, h / 22), Math.max(0.8, h / 40), h, 12, col('#9a5a44'));
    else if (m.k === 'water') { rw59Frustum(B, m.x, y, m.z, Math.max(1.5, h / 14), Math.max(1.2, h / 18), h * 0.72, 12, conc); rw59Frustum(B, m.x, y + h * 0.72, m.z, Math.max(4, h / 5), Math.max(4, h / 5), h * 0.24, 16, conc, y + h * 0.7); }
    else if (m.k === 'tvtower') { rw59Frustum(B, m.x, y, m.z, Math.max(3, h / 30), Math.max(1.5, h / 70), h * 0.72, 16, conc); rw59Frustum(B, m.x, y + h * 0.72, m.z, Math.max(5, h / 18), Math.max(5, h / 18), h * 0.06, 16, conc, y + h * 0.7); rw59Frustum(B, m.x, y + h * 0.78, m.z, 0.8, 0.3, h * 0.22, 6, white, y + h * 0.78); }
    else rw59Frustum(B, m.x, y, m.z, Math.max(1.5, h / 20), Math.max(0.8, h / 40), h, 10, conc);
    st.landmarks++; }
  // (car parks: the bays the map draws as white lines; where it draws none and it is paved, rows of them along its edges,
  // 2.5 m wide and 5 m deep, where they fit within it - inferred, the lines' places not mapped)
  if (!lo) { const line = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az); if (L < 0.3) return; const nx = -(bz - az) / L * 0.06, nz = (bx - ax) / L * 0.06, ya = gY(ax, az) + 0.05, yb = gY(bx, bz) + 0.05; B.quad([ax + nx, ya, az + nz], [bx + nx, yb, bz + nz], [bx - nx, yb, bz - nz], [ax - nx, ya, az - nz], white, [0, 1, 0]); };
    const inR = (x, z, X, Z) => { let c2 = false; for (let k = 0, j = X.length - 1; k < X.length; j = k++) if ((Z[k] > z) !== (Z[j] > z) && x < (X[j] - X[k]) * (z - Z[k]) / (Z[j] - Z[k]) + X[k]) c2 = !c2; return c2; };
    for (const s of C.ps || []) { for (let k = 0; k < s.x.length; k++) { const k2 = (k + 1) % s.x.length; line(s.x[k], s.z[k], s.x[k2], s.z[k2]); } st.bays++; }
    for (const p of C.pk || []) { if (p.a < 150 || !RW59_PAVED.test(p.sf || '')) continue; // (only on a car park the map says is paved: a field's or a gravel one's has no lines) let cx = 0, cz = 0; for (let k = 0; k < p.x.length; k++) { cx += p.x[k]; cz += p.z[k]; } cx /= p.x.length; cz /= p.x.length;
      if ((C.ps || []).some(s => inR(s.x[0], s.z[0], p.x, p.z))) continue; let ccw = 0; for (let k = 0, j = p.x.length - 1; k < p.x.length; j = k++) ccw += (p.x[j] + p.x[k]) * (p.z[j] - p.z[k]);
      for (let k = 0; k < p.x.length; k++) { const k2 = (k + 1) % p.x.length, ax = p.x[k], az = p.z[k], ex = p.x[k2] - ax, ez = p.z[k2] - az, L = Math.hypot(ex, ez); if (L < 10) continue;
        let nx = -ez / L, nz = ex / L; if (!inR((ax + p.x[k2]) / 2 + nx * 2.5, (az + p.z[k2]) / 2 + nz * 2.5, p.x, p.z)) { nx = -nx; nz = -nz; }
        const nb = Math.floor((L - 2) / 2.5), off = (L - nb * 2.5) / 2;
        for (let q = 0; q <= nb; q++) { const t = (off + q * 2.5) / L, bx = ax + ex * t, bz = az + ez * t; if (!inR(bx + nx * 5, bz + nz * 5, p.x, p.z) || !clear(bx + nx * 2.5, bz + nz * 2.5, 0.5)) continue; line(bx + nx * 0.2, bz + nz * 0.2, bx + nx * 5, bz + nz * 5); }
        st.bays += nb; } } }
  return st;
}
// (the landmarks' turning rotors and night lamps for a real course: its turbines' (rwScenery59), set turning by lmAnimate
// as the stages' own are; the red lamps blinking together after dark)
function rw59LmMerge(T, G, out) {
  if (!T.rwSpin || !T.rwSpin.length) return out; out.spin = out.spin || [];
  const mat = new THREE.MeshLambertMaterial({ color: 0xe6e8e8, side: THREE.DoubleSide }), L = T.rwSpin, mk = g => { const m = new THREE.InstancedMesh(g, mat, L.length); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); G.add(m); return m; };
  out.spin.push({ m: mk(lmRotorGeo('turbine')), still: mk(lmRotorGeo('turbine', true)), L });
  if (T.rwLamps && T.rwLamps.length && out.glowRed) { const A = out.glowRed.geometry.attributes.position.array, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...A, ...T.rwLamps.flatMap(l => [l.x, l.y, l.z])], 3)); out.glowRed.geometry.dispose(); out.glowRed.geometry = g; }
  else if (T.rwLamps && T.rwLamps.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T.rwLamps.flatMap(l => [l.x, l.y, l.z]), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xff3a2a, size: 7, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    p.frustumCulled = false; p.visible = false; G.add(p); out.glowRed = p; }
  return out;
}
