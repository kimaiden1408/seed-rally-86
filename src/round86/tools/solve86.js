// Round 86: one height solution for the whole Shuto network - the game's own solver (rw84Solve, pulled from the page by
// tools/jsx86.py into tools/rw84solve_x86.js) run once over every way of the network and every road and railway within
// 45 m of it, with GSI's ground heights (tools/dem86.js) and PLATEAU's measured decks (work/r86/obs_shuto.json).
// Heights are metres above Tokyo Peil (y0 = 0). Writes work/r86/solve86.json: the frame's origin, and for each of the
// network's ways its points as the solver laid them [x, z, s, h, g, node|0] and its structure (br, tu, L).
// usage: node tools/solve86.js
const fs = require('fs'), path = require('path'), W = p => path.join(__dirname, '..', p), DEM = require('./dem86.js');
const D2R = Math.PI / 180, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
// (the frame: the game's - rwFrame - with its origin in the middle of the network)
const RW_R = 6378137; function rwMerc(lat, lon) { const f = clamp(lat, -85.05, 85.05) * D2R; return [RW_R * lon * D2R, RW_R * Math.log(Math.tan(Math.PI / 4 + f / 2))]; }
function rwFrame(lat0, lon0) { const m0 = rwMerc(lat0, lon0), c = Math.cos(lat0 * D2R); return { lat0, lon0, c, xz: (lat, lon) => { const m = rwMerc(lat, lon); return [(m[0] - m0[0]) * c, -(m[1] - m0[1]) * c]; }, ll: (x, z) => { const mx = x / c + m0[0], my = -z / c + m0[1]; return [(2 * Math.atan(Math.exp(my / RW_R)) - Math.PI / 2) / D2R, mx / RW_R / D2R]; } }; }
// (a way's width for what passes under it - the solver's clearance - by its class where the map gives no width)
function rwWidthOf(t) { const w = parseFloat(String(t.width || '').replace(',', '.')); if (w > 2 && w < 30) return w; const hw = t.highway || 'road', ln = parseInt(t.lanes, 10);
  const base = { motorway: 8.2, motorway_link: 6.2, trunk: 10, trunk_link: 6, primary: 9, primary_link: 6, secondary: 7, secondary_link: 5.5, tertiary: 6, tertiary_link: 5, residential: 5, unclassified: 5, living_street: 4, service: 3.5, track: 3 }[hw] || 4;
  return ln > 0 && ln < 9 ? Math.max(base, ln * 3.25 + 1.5) : base; }
let SRC = fs.readFileSync(path.join(__dirname, 'rw84solve_x86.js'), 'utf8');
// (without the streets and railways under the network - the map's mirror would not give them - a deck clears the ground
// by a street's clearance everywhere: Tokyo's viaducts stand over streets wherever they go)
if (!fs.existsSync(W('work/r86/osm/around45.json'))) { SRC = SRC.replace('none: 4.5', 'none: 6.7'); console.log('no streets under the network: decks clear the ground by 6.7 m'); }
// (a deck held at one end and seen on a few measured points, nowhere else: the smoother carried its slope on from the last
// of them to the free end - Route 3 by Takagicho climbed 150 m into the air. Every point free of a hold or a measure is
// drawn, lightly, to its bound - a deck to the least height it may have, a tube to the least depth - as a way held
// nowhere is)
SRC = SRC.replace('let y = rwWhit(wt, d, lam);', 'for (let j = 0; j < N; j++) if (!wt[j]) { wt[j] = 0.02; d[j] = w.br ? lo[j] : hi[j]; } let y = rwWhit(wt, d, lam);');
eval(SRC);
const O = [35.65, 139.75], F = rwFrame(O[0], O[1]);
const net = JSON.parse(fs.readFileSync(W('work/r86/net/shuto.json'))), keep = new Set(net.ways.map(w => w.id));
const els = new Map();
for (const e of JSON.parse(fs.readFileSync(W('work/r86/osm/motorways.json'))).elements) if (e.type === 'way' && keep.has(e.id)) els.set(e.id, e);
const aro = W('work/r86/osm/around45.json'); if (fs.existsSync(aro)) for (const e of JSON.parse(fs.readFileSync(aro)).elements) if (e.type === 'way' && !els.has(e.id)) els.set(e.id, e);
const obsF = W('work/r86/obs_shuto.json'), obs = fs.existsSync(obsF) ? JSON.parse(fs.readFileSync(obsF)) : [];
// (the game's Shuto courses' own decks, as their packs laid them - with the streets and railways under them, which the
// mirror would not give here - taken as measured: the network's heights agree with the courses' along them)
let nPack = 0; for (const nm of ['shuto_c1_out', 'shuto_c1_in', 'shuto_bay', 'shuto_wangan']) { const fn = W('work/site84/real/' + nm + '.json'); if (!fs.existsSync(fn)) continue; const P = JSON.parse(fs.readFileSync(fn)), Fp = rwFrame(P.o[0], P.o[1]);
  for (const L of P.net || []) { if (!L.y || !L.br || !keep.has(L.id)) continue; for (let k = 0; k < L.x.length; k++) { const [la, lo] = Fp.ll(L.x[k], L.z[k]); obs.push([la, lo, L.y[k] + P.y0]); nPack++; } } }
console.log('course decks taken as measured', nPack);
console.log('ways', els.size, 'network', keep.size, 'deck points', obs.length);
let nh = 0, nn = 0; const hAt = (x, z) => { const [la, lo] = F.ll(x, z), h = DEM.at(la, lo); nh++; if (h === null) { nn++; return 0.5; } return h; }; // (the sea: half a metre over Tokyo Peil, as the seawalls' feet)
const t0 = Date.now(), S = rw84Solve(els, F, 0, hAt, () => true, obs);
console.log('solved', ((Date.now() - t0) / 1000).toFixed(1), 's; heights asked', nh, 'without land', nn, 'on decks', S.nob);
const out = { o: O, ways: {} }; let nb = 0, nt = 0;
for (const w of S.all) { if (!keep.has(+w.id)) continue; if (w.br) nb++; if (w.tu) nt++;
  out.ways[w.id] = { br: w.br, tu: w.tu, L: w.L, nob: w.nob || 0, V: w.V.map(v => [Math.round(v.x * 100) / 100, Math.round(v.z * 100) / 100, Math.round(v.s * 100) / 100, Math.round(v.h * 100) / 100, Math.round(v.g * 100) / 100, v.n || 0]) }; }
fs.writeFileSync(W('work/r86/solve86.json'), JSON.stringify(out));
console.log('network ways out', Object.keys(out.ways).length, 'bridges', nb, 'tunnels', nt);
