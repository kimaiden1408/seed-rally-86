// ==== ROUND 61: TYRES AND WHEELS OF ONE'S OWN ====
// A Workshop build may run tyres of its own design in place of the rally sets chosen stage by stage: front and rear
// each built from a construction (the carcass: a beaded-edge tyre's canvas plies, high-pressure cotton cord, a
// balloon's, a crossply's rayon or nylon, a bias-belted tyre's, a radial's textile or steel belts, a rally tyre's
// reinforced radial, a racing radial), a size (section width, profile, rim diameter and width), a tread pattern and its
// depth, a rubber compound, and the wheel it is mounted on (wooden artillery spokes to carbon fibre). Each axle's
// design is worked into the data sheet the tyre models are built from (as tyreSheet's for the rally tyres) and into a
// compound (as TYRE_C's), so the brush and the flexible ring run it as they run the rally tyres:
//   its size, mass and inertia (its tread's rubber, its carcass's plies by their mass per square metre, its rim's
//   metal), its stiffnesses (radial: the air at its pressure and its sidewalls, stiffer on a crossply; across and
//   along: its carcass, softer on a crossply with no belt; its tread's blocks: their rubber and depth, less its grooves),
//   its rated load at its pressure (the Tire and Rim Association's load formula), its grip on each surface (its rubber,
//   its construction and its tread together, against each surface's own tyre), on a wet road and in standing water, its
//   temperature window, its heat capacity and its cooling (by its mass and its area), the heat of its own flexing (its
//   rolling resistance: a crossply's plies rub, a radial's do not), the life of its tread (its rubber's volume, its
//   compound's wear, a crossply's tread squirming in the patch), how readily it punctures;
//   and each axle its own radius (the wheels' rolling speed, the car's stance), inertia, compound and pressure.
// The figures each is built from are listed with each table; where a figure is the game's own estimate rather than a
// published one, it says so (see the round's notes).
// B.tyd: '' (the rally sets, as before) or '1|' + front + '|' + rear, each axle 'con,W,AR,rim,rw,pat,td,rub,whl'.

// ---- the constructions ----
// n, y: its name and its years; bias: a crossply (its cords crossing at an angle, no belt) or bias-belted; Cc, Ky: its
// carcass's own stiffness against a steel radial's, twisting under the patch and pushed sideways under the rim (a
// crossply's is softer: radial tyres corner with clearly smaller equivalent slip angles than crossply and bias-belted ones,
// which overlap - Schuring and others, HSRI, about 160 car tyres); EI, EIy, GJ: its tread band's bending in its plane,
// across and its twist against a steel belt's (the ring's own); rf: its sidewalls' share of its radial stiffness against
// a road radial's (a crossply's plies make a stiffer sidewall); crr: its rolling resistance against a steel radial's (a
// radial dissipates as little as 60% of a crossply's power, Wong; 12-60% less resistance in SAE 800087); life: its
// tread's life against a radial's (a radial lasts up to twice a crossply, Wong; a canvas tyre about a third of a cord
// tyre: 2,500 miles against 7,500); ext: its circumference's growth at 200 km/h (%); K: its rated load against the TRA
// formula's (period ratings: a 30 x 3 1/2 clincher 800 lb at 65 psi, a 4.50-21 balloon 855 lb at 32 psi, a 6.00-16
// 1,400 lb at 32 psi); pD: the pressure it works at, hot (bar), pl: the range its cold pressure is set in (a clincher
// 55-80 psi, a balloon 25-35 psi, a racing radial 1.4-2.2 bar); mu: its grip against a radial's (a crossply's tread
// wipes across the patch, its pressure uneven over it, Wong); rK, vdK: how much of its grip it keeps sliding, and over
// what speed it falls (older tyres fall away more gently); sig: its carcass's mass per square metre (plies, sidewall
// rubber, beads: kg/m2, fitted to the published masses of a Formula One tyre and a road tyre, see ty61Sheet); punct:
// how readily it punctures against a rally tyre; ps: what its carcass carries besides its air (bar); blk: its tread's
// blocks' stiffness against a radial's (a crossply's tread squirms); wetK: its wet grip against a radial's
const TY61_CON = {
  canvas: { n: 'Beaded-edge, canvas plies', y: '1895-1920', bias: 1, Cc: 0.5, Ky: 0.8, EI: 0.3, EIy: 0.35, GJ: 0.5, rf: 1.8, crr: 2.0, life: 0.3, ext: 3.0, K: 0.7, pD: 4.8, pl: [3.4, 6.6], mu: 0.94, rK: 0.1, vdK: 1.5, sig: 8.5, punct: 2.6, ps: 0.25, blk: 0.8, wetK: 1.05 },
  hpcord: { n: 'High-pressure cord', y: '1910-1930', bias: 1, Cc: 0.55, Ky: 0.85, EI: 0.35, EIy: 0.4, GJ: 0.55, rf: 1.7, crr: 1.6, life: 0.5, ext: 2.6, K: 0.75, pD: 4.4, pl: [3.0, 6.2], mu: 0.95, rK: 0.09, vdK: 1.45, sig: 8.0, punct: 1.9, ps: 0.25, blk: 0.82, wetK: 1.05 },
  balloon: { n: 'Balloon cord', y: '1923-1950', bias: 1, Cc: 0.6, Ky: 0.75, EI: 0.38, EIy: 0.45, GJ: 0.6, rf: 1.5, crr: 1.5, life: 0.55, ext: 2.4, K: 0.88, pD: 2.3, pl: [1.4, 3.2], mu: 0.96, rK: 0.08, vdK: 1.4, sig: 7.0, punct: 1.4, ps: 0.3, blk: 0.82, wetK: 1.05 },
  xply: { n: 'Crossply, rayon or nylon', y: '1935-1985', bias: 1, Cc: 0.7, Ky: 0.9, EI: 0.45, EIy: 0.5, GJ: 0.7, rf: 1.4, crr: 1.35, life: 0.5, ext: 2.0, K: 1, pD: 2.4, pl: [1.4, 3.4], mu: 0.96, rK: 0.06, vdK: 1.3, sig: 6.5, punct: 1.1, ps: 0.35, blk: 0.85, wetK: 1.03 },
  belted: { n: 'Bias-belted', y: '1967-1982', bias: 1, Cc: 0.8, Ky: 0.92, EI: 0.7, EIy: 0.65, GJ: 0.8, rf: 1.3, crr: 1.2, life: 0.7, ext: 1.6, K: 1, pD: 2.2, pl: [1.4, 3.2], mu: 0.98, rK: 0.04, vdK: 1.2, sig: 6.2, punct: 1.05, ps: 0.3, blk: 0.9, wetK: 1.02 },
  radT: { n: 'Textile-belted radial', y: '1951-1985', bias: 0, Cc: 0.85, Ky: 0.85, EI: 0.75, EIy: 0.7, GJ: 0.85, rf: 1, crr: 1.05, life: 0.9, ext: 1.6, K: 1, pD: 2.2, pl: [1.4, 3.2], mu: 1, rK: 0.03, vdK: 1.15, sig: 5.6, punct: 1, ps: 0.25, blk: 1, wetK: 1 },
  radS: { n: 'Steel-belted radial', y: '1946-today', bias: 0, Cc: 1, Ky: 1, EI: 1, EIy: 1, GJ: 1, rf: 1, crr: 1, life: 1, ext: 0.8, K: 1, pD: 2.4, pl: [1.5, 3.5], mu: 1, rK: 0, vdK: 1, sig: 5.4, punct: 1, ps: 0.3, blk: 1, wetK: 1 },
  rally: { n: 'Rally radial, reinforced', y: '1980-today', bias: 0, Cc: 1, Ky: 1, EI: 1, EIy: 1, GJ: 1, rf: 1.45, crr: 1.05, life: 1, ext: 0.8, K: 1, pD: 2.0, pl: [1.3, 2.8], mu: 1, rK: 0, vdK: 1, sig: 6.8, punct: 0.8, ps: 0.45, blk: 1, wetK: 1 },
  race: { n: 'Racing radial', y: '1977-today', bias: 0, Cc: 1.05, Ky: 1.05, EI: 1, EIy: 1, GJ: 1, rf: 1.1, crr: 1, life: 1, ext: 0.6, K: 1, pD: 2.0, pl: [1.1, 2.8], mu: 1, rK: 0, vdK: 1, sig: 4.3, punct: 1.2, ps: 0.4, blk: 1, wetK: 1 }
};
// ---- the tread patterns ----
// fam: the kind of tyre it makes on each surface (TYRE_FAM's: a road tyre's grip on gravel, a slick's on snow); vd: the
// share of its face that is grooves; blk: its blocks' stiffness against solid rubber of their height; tw: its tread's
// width against its section (a vintage tyre's round crown narrower); td: its depth new (mm); wet, aqua: how much of a
// wet road's grip it loses and what standing water costs it (as TYRE_C's: a grooved rain tyre's least, a slick's most);
// mT: its grip on dry tarmac against a rally tarmac tyre's tread on the same rubber (a slick's whole face on the road a
// little more, blocks and grooves less: a gravel tyre's 0.84, as TYRE_FAM has it); wv: its look (WheelViz)
const TY61_PAT = {
  smooth: { n: 'Smooth', fam: 'road', vd: 0.02, blk: 1, tw: 0.68, td: 6, wet: 1.4, aqua: 1.35, mT: 0.98, wv: 'slick' },
  rib: { n: 'Ribbed', fam: 'road', vd: 0.2, blk: 0.85, tw: 0.72, td: 8, wet: 1.1, aqua: 1, mT: 0.95, wv: 'rib' },
  nonskid: { n: 'Non-skid blocks', fam: 'road', vd: 0.32, blk: 0.75, tw: 0.74, td: 9.5, wet: 0.95, aqua: 0.85, mT: 0.9, wv: 'block' },
  road: { n: 'Road, summer', fam: 'road', vd: 0.28, blk: 0.85, tw: 0.84, td: 8, wet: 0.62, aqua: 0.75, mT: 0.95, wv: 'road' },
  allS: { n: 'All-season', fam: 'road', vd: 0.32, blk: 0.75, tw: 0.84, td: 8.5, wet: 0.6, aqua: 0.72, mT: 0.93, wv: 'road' },
  winter: { n: 'Winter', fam: 'winter', vd: 0.35, blk: 0.6, tw: 0.84, td: 9, wet: 0.75, aqua: 0.6, mT: 0.77, wv: 'winter' },
  stud: { n: 'Winter, short studs', fam: 'stud', vd: 0.35, blk: 0.6, tw: 0.84, td: 9, wet: 0.85, aqua: 0.7, mT: 0.7, wv: 'stud', studs: 1 },
  gravel: { n: 'Rally gravel', fam: 'gravel', vd: 0.4, blk: 0.85, tw: 0.88, td: 13, wet: 0.82, aqua: 0.9, mT: 0.84, wv: 'gravel' },
  tarmac: { n: 'Rally tarmac', fam: 'tarmac', vd: 0.12, blk: 1, tw: 0.94, td: 7, wet: 1.08, aqua: 1, mT: 1, wv: 'tarmac' },
  snow: { n: 'Rally snow, long studs', fam: 'snow', vd: 0.45, blk: 0.6, tw: 0.8, td: 14, wet: 1, aqua: 1, mT: 0.6, wv: 'snow', studs: 2 },
  slick: { n: 'Slick', fam: 'tarmac', vd: 0, blk: 1, tw: 0.95, td: 3.5, wet: 1.35, aqua: 1.5, mT: 1.04, wv: 'slick' },
  gslick: { n: 'Grooved slick', fam: 'tarmac', vd: 0.1, blk: 0.97, tw: 0.94, td: 3.5, wet: 1.2, aqua: 1.2, mT: 1, wv: 'groove' },
  inter: { n: 'Intermediate, for a drying road', fam: 'tarmac', vd: 0.18, blk: 0.8, tw: 0.94, td: 5, wet: 0.7, aqua: 0.6, mT: 0.95, wv: 'road' },
  wet: { n: 'Full wet', fam: 'tarmac', vd: 0.3, blk: 0.7, tw: 0.94, td: 8, wet: 0.5, aqua: 0.45, mT: 0.9, wv: 'winter' },
  xc: { n: 'Cross-country lugs', fam: 'xc', vd: 0.5, blk: 0.6, tw: 0.85, td: 18, wet: 0.8, aqua: 0.8, mT: 0.56, wv: 'mt' },
  mt: { n: 'Mud-terrain', fam: 'mt', vd: 0.45, blk: 0.65, tw: 0.85, td: 15, wet: 0.8, aqua: 0.85, mT: 0.62, wv: 'mt' }
};
// ---- the rubber compounds ----
// mu: its grip on dry tarmac with a rally tarmac tyre's tread, on a radial, new, at its working temperature and nominal
// load (the game's rally tarmac rubber 1.5). Published: Formula One tyres of the late 1950s 0.9-1.0, 1.15 by 1968, over
// 1.2 by 1969 (Motor Sport, "Gripping yarns"); a 1940s car on dry concrete stopped from 20 mph in 17 ft (0.79 g,
// Highway Research Board, 1946-47). The rest are the game's estimates between them and today's tyres (natural rubber
// grips less than synthetic, especially wet: Wong). sh: its hardness (Shore A at 20 C); Topt, win: the tread
// temperature it works at and the width of its window (C; a Michelin GT slick works over 71-104 C, the medium here set
// at its middle, the soft and hard either side - Pirelli's Formula One compounds, worked by a car of far more load and
// downforce, over 85-140 C); wear: how fast it wears for the work its tread does sliding (the game's rally tarmac soft 1.1); wetK: its wet grip's loss
// against a rally compound's; cut: how readily stones cut it; crr: its hysteresis' share of the rolling resistance
// (a silica road compound's least, a racing compound's most); gk: the least of its grip it keeps far out of its window (a
// racing slick cold or overheated keeps much less than a road tyre). Wear: a cord tyre of carbon-black rubber about a
// fifth of a road radial's life (8-12,000 miles against 40-60,000: half of that the crossply's construction), white
// rubber on canvas a quarter of a cord tyre's (2,500 miles against 7,500 and more). A racing compound's wear is set so
// its tyre lasts its era's race distance on its own kind of car, reckoned against a road summer tyre driven at the
// limit on a track (about 600-900 km) by each car's weight, grip and its tyres' slip at the limit: a 1950s Grand Prix of
// 500 km on the Nordschleife, a set lasting half of it to all of it; the 1960s' and 1970s', 320-340 km there without a
// change; a GT3 tyre's three stints, about 400 km; a Formula One medium of 2017-21, 150-200 km. Estimates, each within
// a factor of about two: no one publishes a tyre's wear for the energy put through it. Winter: a road winter tyre's rubber
// about 0.95 on dry tarmac with its own tread (it grips snow and ice as the game's winter tyres do, scaled by that)
const TY61_RUB = {
  nat: { n: 'Natural rubber, white', y: '1895-1915', mu: 0.85, sh: 58, Topt: 25, win: 30, wear: 2.5, wetK: 1.2, cut: 1.5, crr: 1 },
  natB: { n: 'Natural rubber, carbon black', y: '1912-1945', mu: 0.95, sh: 60, Topt: 30, win: 32, wear: 1, wetK: 1.1, cut: 1.25, crr: 1 },
  race30: { n: 'Racing, natural rubber', y: '1930-1960', mu: 1.03, sh: 60, Topt: 55, win: 28, wear: 0.75, wetK: 1.15, cut: 1.25, crr: 1.1, gk: 0.8 },
  syn: { n: 'Synthetic, road', y: '1945-1990', mu: 1, sh: 64, Topt: 30, win: 38, wear: 0.5, wetK: 1, cut: 1.1, crr: 1 },
  race60: { n: 'Racing, synthetic', y: '1962-1972', mu: 1.22, sh: 60, Topt: 70, win: 26, wear: 0.7, wetK: 1.05, cut: 1.1, crr: 1.15, gk: 0.78 },
  race70: { n: 'Racing, 1970s-80s', y: '1971-1992', mu: 1.4, sh: 58, Topt: 85, win: 24, wear: 0.8, wetK: 1.1, cut: 1.1, crr: 1.2, gk: 0.75 },
  road: { n: 'Road, summer', y: '1992-today', mu: 1.22, sh: 66, Topt: 35, win: 38, wear: 0.4, wetK: 0.85, cut: 1, crr: 0.85 },
  allS: { n: 'All-season', y: '1977-today', mu: 1.1, sh: 62, Topt: 15, win: 42, wear: 0.35, wetK: 0.9, cut: 1, crr: 0.88 },
  winter: { n: 'Winter', y: '1970-today', mu: 1.23, sh: 52, Topt: 0, win: 32, wear: 0.65, wetK: 0.8, cut: 1, crr: 1 },
  semi: { n: 'Semi-slick, track', y: '1990-today', mu: 1.38, sh: 60, Topt: 60, win: 30, wear: 1, wetK: 1.15, cut: 1.1, crr: 1.1, gk: 0.8 },
  rallyS: { n: 'Rally, soft', y: '1987-today', mu: 1.5, sh: 67, Topt: 52, win: 25, wear: 1.2, wetK: 1, cut: 1.1, crr: 1 },
  rallyH: { n: 'Rally, hard', y: '1987-today', mu: 1.46, sh: 70, Topt: 66, win: 27, wear: 0.68, wetK: 1.25, cut: 0.8, crr: 0.95 },
  rallyW: { n: 'Rally, winter', y: '1987-today', mu: 1.5, sh: 64, Topt: 15, win: 36, wear: 0.6, wetK: 0.9, cut: 1, crr: 1 },
  slkS: { n: 'Racing slick, soft', y: '1990-today', mu: 1.6, sh: 56, Topt: 80, win: 18, wear: 1.6, wetK: 1.15, cut: 1.2, crr: 1.25, gk: 0.7 },
  slkM: { n: 'Racing slick, medium', y: '1990-today', mu: 1.55, sh: 59, Topt: 88, win: 18, wear: 1.1, wetK: 1.15, cut: 1.2, crr: 1.2, gk: 0.7 },
  slkH: { n: 'Racing slick, hard', y: '1990-today', mu: 1.5, sh: 62, Topt: 96, win: 18, wear: 0.75, wetK: 1.15, cut: 1.2, crr: 1.15, gk: 0.7 }
};
// ---- the wheels ----
// c: the mass of an 18 x 8 inch wheel made this way (kg; a wheel of another size scales with its rim's barrel and its
// face: c (D/18) (w/16 + D/36), a spoked wheel's face by its spokes' length, c (D/18) (w/16 + 1/2)) - cast aluminium 10.5, forged 8.5, magnesium a quarter to a third lighter
// than aluminium (forged magnesium a quarter lighter than cast), a set of wire wheels about 50 lb lighter than wooden
// artillery wheels of their size, alloy-rimmed wire wheels about a quarter lighter than all-steel ones; rg: its mass's
// radius of gyration against the rim's (a wooden or spoked wheel's hub and spokes carry more of it inside); rim: how it
// is drawn where its build's own look does not say (style, spokes, colour: see lkKitRim and wvRimGeo; null keeps the
// body's own alloy wheel)
const TY61_WHL = {
  wood: { n: 'Wooden artillery spokes', y: '1900-1930', c: 16, rg: 0.72, spk: 1, rim: ['wood', 12, '#6e4a2c'] },
  wire: { n: 'Wire spokes, steel rim', y: '1905-1970', c: 12.5, rg: 0.8, spk: 1, rim: ['wire', 20, '#c4c6c9'] },
  wirea: { n: 'Wire spokes, alloy rim', y: '1930-1965', c: 9.4, rg: 0.82, spk: 1, rim: ['wire', 18, '#d5d6d3'] },
  steel: { n: 'Pressed steel', y: '1925-today', c: 13.5, rg: 0.84, rim: ['steel', 8, '#2d2e30'] },
  cast: { n: 'Cast aluminium', y: '1955-today', c: 10.5, rg: 0.85, rim: null },
  castmg: { n: 'Cast magnesium', y: '1950-1990', c: 7.9, rg: 0.85, rim: null },
  forged: { n: 'Forged aluminium', y: '1980-today', c: 8.5, rg: 0.86, rim: null },
  forgedmg: { n: 'Forged magnesium', y: '1990-today', c: 6.6, rg: 0.86, rim: null },
  carbon: { n: 'Carbon fibre', y: '2015-today', c: 6, rg: 0.88, rim: null }
};
// (each kind of tyre's dry tarmac grip at its own reference compound, as the game is calibrated: TYRE's tarmac grip
// times TYRE_FAM's for the kind; and the tread rubber's volume of the game's rally tarmac tyre, m3, the measure of a
// tread's life)
const TY61_FREF = {}; for (const f in TYRE_FAM) TY61_FREF[f] = TYRE.tarmac.mu * (TYRE_FAM[f].tarmac || 1);
const TY61_VREF = 2.94e-3; // (a 235/40 R18 rally tarmac tyre's: 7 mm deep over 235 mm of tread, a tenth of it grooves)
// ---- a design as its code, and back ----
const TY61_LIM = { W: [75, 420, 5], AR: [20, 110, 1], rim: [10, 24, 1], rw: [1.5, 18, 0.25], td: [0.5, 20, 0.5] };
const TY61_F = ['con', 'W', 'AR', 'rim', 'rw', 'pat', 'td', 'rub', 'whl'];
function ty61Axle(s) {
  const a = String(s || '').split(','); if (a.length !== 9) return null;
  const num = (v, L) => { const x = +v; return v !== '' && isFinite(x) ? cuR3(clamp(Math.round(x / L[2]) * L[2], L[0], L[1])) : null; };
  const d = { con: a[0], W: num(a[1], TY61_LIM.W), AR: num(a[2], TY61_LIM.AR), rim: num(a[3], TY61_LIM.rim), rw: num(a[4], TY61_LIM.rw), pat: a[5], td: num(a[6], TY61_LIM.td), rub: a[7], whl: a[8] };
  if (!TY61_CON[d.con] || !TY61_PAT[d.pat] || !TY61_RUB[d.rub] || !TY61_WHL[d.whl] || [d.W, d.AR, d.rim, d.rw, d.td].some(v => v == null)) return null;
  // (a rim a tyre of its section mounts on: 45% to 110% of its width, in quarter inches)
  d.rw = cuR3(clamp(d.rw, Math.max(1.5, Math.ceil(d.W / 25.4 * 0.45 * 4) / 4), Math.min(18, Math.floor(d.W / 25.4 * 1.1 * 4) / 4)));
  return d;
}
const ty61AxStr = d => TY61_F.map(k => d[k]).join(',');
function ty61Parse(s) { if (typeof s !== 'string' || !s) return null; const p = s.split('|'); if (p.length !== 3 || p[0] !== '1') return null; const f = ty61Axle(p[1]), r = ty61Axle(p[2]); return f && r ? [f, r] : null; }
const ty61Code = D => D ? '1|' + ty61AxStr(D[0]) + '|' + ty61AxStr(D[1]) : '';
const ty61Clean = s => ty61Code(ty61Parse(s));
// ---- its size as written ----
// the period's way where it was written so: a beaded-edge or high-pressure tyre by its overall diameter and section
// in inches (30 x 3 1/2), a balloon or a crossply of full profile by its section and rim (4.50-21), a racing slick by
// its width and overall diameter (305/720-18); else the metric size (225/45 R17, a crossply's with a dash)
const ty61In = x => { const q = Math.round(x * 4) / 4, w = Math.floor(q), f = q - w; return (w || '') + (f === 0.25 ? '¼' : f === 0.5 ? '½' : f === 0.75 ? '¾' : '') || '0'; };
function ty61Dim(d) {
  const K = TY61_CON[d.con], D = d.rim * 25.4 + 2 * d.AR / 100 * d.W;
  if ((d.con === 'canvas' || d.con === 'hpcord') && d.AR >= 85) return `${Math.round(D / 25.4)} x ${ty61In(d.W / 25.4)}`;
  if (K.bias && d.AR >= 82) return `${(Math.round(d.W / 25.4 * 20) / 20).toFixed(2)}-${d.rim}`;
  if (d.pat === 'slick' || d.pat === 'gslick') return `${d.W}/${Math.round(D / 5) * 5}-${d.rim}`;
  return `${d.W}/${d.AR}${K.bias ? '-' : ' R'}${d.rim}`;
}
// ---- one axle's compound ----
const _ty61C = new Map();
function ty61Comp(d) {
  const key = ty61AxStr(d); let C = _ty61C.get(key); if (C) return C;
  const K = TY61_CON[d.con], P = TY61_PAT[d.pat], R = TY61_RUB[d.rub], fam = P.fam, muT = R.mu * K.mu * P.mT;
  C = { name: `${P.n} · ${R.n}`, fam, own: 1, d, muT, mu: muT / (TY61_FREF[fam] || 1.5), G: Math.round(tyreShoreG(R.sh, R.Topt) * 1000) / 1000, shore: R.sh,
    wet: P.wet * R.wetK * K.wetK, aqua: P.aqua, Topt: R.Topt, win: R.win, gkMin: R.gk || 0.86, wear: R.wear / K.life, cut: R.cut * K.punct, void: P.vd, tread: d.td / 1000, popt: K.pD, plim: K.pl.slice(),
    note: `${K.n} · ${ty61Dim(d)}` };
  _ty61C.set(key, C); return C;
}
// ---- one axle's data sheet (as tyreSheet's) ----
// mass: its tread's rubber (its depth, less its grooves, over the rubber under them: 1,150 kg/m3) over its crown, and
// its carcass - crown and sidewalls - at its construction's mass per square metre (fitted to a 2017-21 Formula One
// tyre's published 9.5 kg front and 11.5 kg rear, 305/670-13 and 405/670-13, without rims: 4.3 kg/m2, and a road
// tyre's 11.3 kg in 295/30 R18: 5.4); its section on its rim (5 mm wider per half inch of rim, ETRTO's rule, about a
// rim 70% of its width; a racing slick's size is its section on its own rim); its rated load by the TRA's formula L = K P^0.5 Sd^1.39 (Dr + Sd), Sd = (0.34848 + 0.6497 A)
// S (kg, kPa, mm), at its working pressure, and the load its figures are quoted at, Fz0, 0.42 of that (as a rally tyre's)
const _ty61S = new Map();
function ty61Sheet(d, C) {
  const id = ty61AxStr(d); let X = _ty61S.get(id); if (X) return X;
  const K = TY61_CON[d.con], P = TY61_PAT[d.pat], R = TY61_RUB[d.rub], Wh = TY61_WHL[d.whl];
  const W = d.W / 1000, rimD = d.rim * 0.0254, H = d.AR / 100 * W, D = rimD + 2 * H, R0 = D / 2, pD = K.pD, rwM = d.rw * 0.0254;
  const sec = P.vd < 0.11 && P.td < 5 ? W : clamp(W + 0.4 * (rwM - 0.7 * W), 0.82 * W, 1.12 * W), tw = Math.min(0.96, P.tw) * sec, td = d.td / 1000, vd = P.vd, tb = K.bias ? 0.004 : 0.0028;
  const crown = Math.PI * D * tw, side = Math.PI / 2 * (D * D - rimD * rimD), mass = 1150 * crown * (td * (1 - vd) + tb) + K.sig * (crown + side);
  const mRim = Wh.c * (d.rim / 18) * (d.rw / 16 + (Wh.spk ? 0.5 : d.rim / 36));
  const I = mass * (0.88 * R0) * (0.88 * R0) * 0.92 + mRim * (Wh.rg * rimD / 2) * (Wh.rg * rimD / 2) + 0.12;
  const kz = 255.1 * pD * Math.sqrt(d.W * D * 1000) + 35500 * K.rf * (d.W / 205) * (0.123 / Math.max(H, 0.03));
  const A = clamp(d.AR / 100, 0.2, 1.1), Sd = (0.34848 + 0.6497 * A) * d.W, LIkg = K.K * 6.67e-5 * Math.sqrt(pD * 100) * Math.pow(Sd, 1.39) * (d.rim * 25.4 + Sd), LI = 9.81 * LIkg, Fz0 = 0.42 * LI;
  const rimDist = clamp(0.52 * H, 0.035, 0.09), d1 = Fz0 / kz, d2 = 2 * d1, shore = R.sh, Ey = 218300 * Math.pow(1.0482792, shore) / 1e6, blk = P.blk * K.blk, ps = K.ps;
  const Cc0 = 120000 * Math.pow(W / 0.205, 1.5) * Math.sqrt(0.13 / Math.max(H, 0.03)) * K.Cc, Ky0 = 115000 * Math.pow(W / 0.205, 0.6) * Math.pow(0.13 / Math.max(H, 0.03), 1.6) * K.Ky;
  const kcy = Ky0 * Math.exp(0.7 * Math.log((pD + ps) / 2.5)), pa = R0 * (0.67 * Math.sqrt(d1 / R0) + 0.73 * d1 / R0), ktr = C.G * 1e6 * (1 - vd) * blk / (td + 0.003) * 2 * pa * tw;
  const ser = (x, y) => x * y / (x + y), cvQ = 0.05, Fz2 = kz * Math.min(2 * d1, rimDist) * (1 + cvQ * (Math.min(2 * d1, rimDist) / d1 - 1)) + (2 * d1 > rimDist ? 3 * kz * (2 * d1 - rimDist) : 0);
  const crr = 0.014 * K.crr * R.crr * (1 + 0.025 * (d.td - 7)) * (P.studs ? 1.05 : 1);
  const studs = P.studs === 2 ? [Math.round(189 * Math.PI * D), 0.0075] : P.studs === 1 ? [234, 0.002] : [0, 0];
  // (its heat and its wear against a rally tyre's: its capacity by its mass (TYRE_CAP is an 11 kg tyre's), its cooling
  // by its area in the air stream (a 235/40 R18's 0.82 m2), its own flexing's heat by its rolling resistance (the rally
  // tyre's 0.014), its tread's life by its rubber's volume against the rally tarmac tyre's)
  const area = crown + side, vol = crown * td * (1 - vd);
  X = { key: '', own: 1, era: 'own', eraY: 'own design', dim: ty61Dim(d), rimIn: d.rim, rw: d.rw, D, R0, H, W, sec, tw, mass, mRim, I, mousse: false,
    td, tb, pos: 1 - vd, void: vd, shore, E: Ey, G: C.G, Topt: C.Topt, win: C.win, pD, kz, Fz0, LI, d1, d2, Fz1: Fz0, Fz2, cvQ, rimDist,
    clat: ser(kcy, ktr), clong: ser(4 * kcy, ktr), clatC: kcy, clongC: 4 * kcy, ktr, len: 2 * pa, Cc0, Ky0, blk, ps, crr, ext: K.ext, dynK: 0.1, vDyn: 60 / 3.6,
    studs: studs[0], sh: studs[1], EI: K.EI, EIy: K.EIy, GJ: K.GJ, rK: K.rK, vdK: K.vdK,
    capK: (mass + 0.2 * mRim) / 11, coolK: area / 0.82, heatK: crr / 0.014, vol, lifeK: Math.max(0.05, vol / TY61_VREF), wv: P.wv, whl: d.whl, con: d.con, pat: d.pat, rub: d.rub };
  _ty61S.set(id, X); return X;
}
// ---- a car's own tyres among the compounds ----
// A design is registered as a compound of its own (TYRE_C, under a key from its code), its front axle's figures, both
// axles' compounds (ax) and data sheets (shs): the setup screen, the drivers' pace and the physics find it as they find
// the rally compounds (see tyreFor, tyresFor, tyreCompound, tyreSheet)
const _ty61K = new Map();
function ty61Reg(D) {
  const code = ty61Code(D); let k = _ty61K.get(code); if (k) return k;
  let h = 7; for (let i = 0; i < code.length; i++) h = (Math.imul(h, 31) + code.charCodeAt(i)) >>> 0;
  k = 'y' + h.toString(36);
  const Cf = ty61Comp(D[0]), Cr = ty61Comp(D[1]), same = ty61AxStr(D[0]) === ty61AxStr(D[1]);
  const shs = [Object.assign({}, ty61Sheet(D[0], Cf), { key: k }), Object.assign({}, ty61Sheet(D[1], Cr), { key: k })];
  // (its words, each part on its own between dots so the languages' tables take each whole: a compound's name has a comma)
  TYRE_C[k] = Object.assign({}, Cf, { name: 'Your own tyres', note: same ? `${Cf.note} · ${Cf.name}` : `Front · ${Cf.note} · ${Cf.name}; Rear · ${Cr.note} · ${Cr.name}`, ax: [Cf, Cr], shs, code });
  _ty61K.set(code, k); return k;
}
// a car run on its own tyres (setupSpec): each axle's compound, working pressure, radius, heat, cooling and wear (the
// physics' per axle: see stepCar), how readily each punctures (at its own working pressure, by its construction)
function ty61Spec(E, C) {
  const [a, b] = C.shs, ax = C.ax;
  E.tyreCx = ax; E.pOptAx = [tyrePopt(ax[0]), tyrePopt(ax[1])]; E.tyRAx = [a.R0, b.R0]; E._wha = null;
  E.tyTk = [a, b].map(h => [h.capK, h.coolK, h.lifeK, h.heatK]);
  E.punct = E.pCold.map((p, i) => { const j = i < 2 ? 0 : 1; return clamp(Math.pow(0.85 * E.pOptAx[j] / Math.max(0.3, p), 2.5), 0.5, 2.5) * ax[j].cut; });
}
// each axle's wheel for the flexible ring (its own radius), kept with the car as set up
function ty61WH(S, WH, j) { const A = S._wha && S._wha.WH === WH ? S._wha : (S._wha = { WH, w: [0, 1].map(k => Object.assign({}, WH, { R: S.tyRAx[k] })) }); return A.w[j]; }
// the cold pressures that bring each axle's tyres to their working pressure at their working temperature
function ty61Cold(su, env, S) {
  const k = ty61Reg(S.tyDesign), X = TYRE_C[k], air = env.air != null ? env.air : 15;
  const cold = C => { const L = tyrePlim(C); return clamp(Math.round(((tyrePopt(C) + P_ATM) * (air + 273.15) / (C.Topt + 273.15) - P_ATM) * 20) / 20, L[0], L[1]); };
  su.c = k; su.pF = cold(X.ax[0]); su.pR = cold(X.ax[1]);
}
// the pressure range the setup screen offers a car on its own tyres (both axles')
function ty61PLim(S, k) { const X = TYRE_C[k]; if (!X || !X.ax) return [1.3, 2.8]; const a = tyrePlim(X.ax[0]), b = tyrePlim(X.ax[1]); return [Math.min(a[0], b[0]), Math.max(a[1], b[1])]; }
// a build's own tyres onto its car (cuSpec): their widths and sizes as the car's, the rally sets' rim size and make set aside
function ty61Apply(S, B) {
  const D = ty61Parse(B.tyd); if (!D) return;
  // (the radius each axle's suspension was built round: the body's own gravel tyres, the game's rally set - a taller tyre
  // lifts that end of the car, a smaller one lowers it, as on a real car; see carSetup)
  let rr = null; try { const k = tyreFor({ surface: 'gravel', air: 15, wet: 0 }, S), a = tyreSheet(S, k, 0), b = tyreSheet(S, k, 1); if (a && b && a.R0 > 0.1 && b.R0 > 0.1) rr = [a.R0, b.R0]; } catch (e) { rr = null; }
  if (!rr) { const own = ty61Own(S); if (own) rr = own.map(d => ty61Sheet(d, ty61Comp(d)).R0); }
  if (rr) S.tyRref = rr;
  S.tyDesign = D; S.tyres = [D[0].W, D[1].W]; S.tyreSize = [ty61Dim(D[0]), ty61Dim(D[1])]; delete S.rimD; delete S.rimK;
}
// and onto its look (cuDesign): its rims' size against its wheels', its tyres' widths, and how its wheels are made
// where its look leaves them as built (wire, wooden or steel wheels drawn so)
function ty61Design(D, B) {
  const Z = ty61Parse(B.tyd); if (!Z) return;
  const r = Z.map(d => (d.rim * 0.0127) / ((d.rim * 25.4 + 2 * d.AR / 100 * d.W) / 2000));
  D.rimR = +(WHEEL.R * (r[0] + r[1]) / 2).toFixed(4); D.tyreHalf = [Z[0].W / 2000, Z[1].W / 2000];
  const w = TY61_WHL[Z[0].whl]; if (w && w.rim) D.rim = w.rim.slice();
  D.kitKey = (D.kitKey || '') + '|t' + Z.map(d => d.rim + d.whl + d.W).join('');
}
// a build on its own tyres as its wheels are drawn before a stage sets it up (the Workshop's car, the garage's): each axle's
// sheet, width and radius, as setupSpec gives them (tyreMeshFit)
const ty61MeshOf = S => { const X = TYRE_C[ty61Reg(S.tyDesign)]; if (!X || !X.shs) return S; return Object.assign({}, S, { tySh: X.shs, tyres: X.shs.map(h => Math.round(h.W * 1000)), tyRAx: [X.shs[0].R0, X.shs[1].R0] }); };
// the Workshop's car on tyres of its own, standing as it will on a stage (showroomCar): each axle's wheels at their own
// size and width, the car lifted or lowered and pitched so that both axles' tyres stand on the ground (the model is built
// on wheels of the rally size, m.wheelR, its origin on the ground)
function ty61Show(m, S) {
  tyreMeshFit(m, S); const P = ty61MeshOf(S), R = m.wheelR || WHEEL.R, W = m.wheels; if (!P.tyRAx || !W || !W[0] || !W[2] || !W[0].piv || !W[2].piv) return;
  const zf = W[0].piv.position.z, zr = W[2].piv.position.z, df = P.tyRAx[0] - R, dr = P.tyRAx[1] - R; if (Math.abs(zf - zr) < 0.5) return;
  const s = (df - dr) / (zf - zr); m.root.rotation.order = 'YXZ'; m.root.rotation.x = -Math.atan(s); m.root.position.y += df - s * zf;
}
// the grip the drivers plan on, against the game's own tyres (tyreEraMu's): the front axle's compound
const ty61EraMu = S => { const X = TYRE_C[ty61Reg(S.tyDesign)]; return X ? X.mu : 1; };
// ---- what a design gives, for the Workshop ----
// its grip on a surface: the brush on a level road at its nominal load and working pressure, new and in its window,
// the most it holds across up to 25 degrees of slip angle at 20 m/s (as tyreRefPeak); wet: the road soaked
function ty61Peak(d, surf, wet) {
  const C = ty61Comp(d), SH = ty61Sheet(d, C), TB = tyreBuildOf(C, SH.W, { Fz0: SH.Fz0 }, SH), P = Object.assign({}, TP), MX = { n: 1, k: [surf], w: [1], wet: wet || 0, pool: 0 };
  tyreSurf(P, TB, C.fam, MX, C.wet, 1, 1, 1, 0, 0); P.Fz = SH.Fz0; P.w = 0; tyreStiff(TB, P.Fz, SH.pD, SH.pD, SH.R0, SH.kz, TB.Topt, 0, P); tyreLevels(P, TB, C.mu, 1, SH.R0);
  let best = 0; for (let g = 1; g <= 25; g++) { const al = g * Math.PI / 180, ca = Math.cos(al), sa = Math.sin(al); P.vx = 20 * ca; P.vy = 20 * sa; P.slipV = 0; P.R = SH.R0; P.sx = 0; P.sy = sa / ca; tyreForce(P); best = Math.max(best, -(P.fy + P.py) / P.Fz); }
  return best;
}
// its cornering stiffness at its nominal load (N/deg) and the slip angle its grip peaks at (deg), on dry tarmac
function ty61Corner(d) {
  const C = ty61Comp(d), SH = ty61Sheet(d, C), TB = tyreBuildOf(C, SH.W, { Fz0: SH.Fz0 }, SH), P = Object.assign({}, TP), MX = { n: 1, k: ['tarmac'], w: [1], wet: 0, pool: 0 };
  tyreSurf(P, TB, C.fam, MX, C.wet, 1, 1, 1, 0, 0); P.Fz = SH.Fz0; P.w = 0; tyreStiff(TB, P.Fz, SH.pD, SH.pD, SH.R0, SH.kz, TB.Topt, 0, P); tyreLevels(P, TB, C.mu, 1, SH.R0);
  let best = 0, at = 0; for (let g = 0.5; g <= 25; g += 0.5) { const al = g * Math.PI / 180, ca = Math.cos(al), sa = Math.sin(al); P.vx = 20 * ca; P.vy = 20 * sa; P.slipV = 0; P.R = SH.R0; P.sx = 0; P.sy = sa / ca; tyreForce(P); const f = -(P.fy + P.py); if (f > best) { best = f; at = g; } }
  return { Cy: P.Cy * Math.PI / 180, pk: at };
}
// ---- the real tyres a design can start from ----
// sizes as published (Coker Tire's reproductions' data for the veteran and vintage sizes; Dunlop's racing sizes;
// Goodyear's and Pirelli's Formula One sizes and the regulations' rim widths; Michelin's GT sizes; the ETRTO sizes of
// today's road and rally tyres). Their constructions, compounds and wheels are the period's; where a period's rim
// width is not published it is the size's usual one
const ty61A = (con, W, AR, rim, rw, pat, td, rub, whl) => ({ con, W, AR, rim, rw, pat, td, rub, whl });
const TY61_PRE = [
  ['Veteran beaded-edge, 30 x 3 front, 30 x 3½ rear (1905-15)', ty61A('canvas', 75, 100, 24, 1.75, 'smooth', 6, 'nat', 'wood'), ty61A('canvas', 90, 100, 23, 2, 'smooth', 6, 'nat', 'wood')],
  ['Vintage cord, 30 x 3 and 30 x 3½ non-skid (1915-28)', ty61A('hpcord', 75, 100, 24, 1.75, 'nonskid', 8, 'natB', 'wood'), ty61A('hpcord', 90, 100, 23, 2, 'nonskid', 8, 'natB', 'wood')],
  ['Balloon 4.50-21 on wire wheels (1928-29)', ty61A('balloon', 114, 105, 21, 2.75, 'nonskid', 9.5, 'natB', 'wire')],
  ['Balloon 6.00-16 on steel wheels (1933-50)', ty61A('balloon', 152, 105, 16, 4, 'nonskid', 9.5, 'natB', 'steel')],
  ['1930s Grand Prix, 5.25-19 front, 7.00-19 rear', ty61A('xply', 133, 95, 19, 3, 'rib', 8, 'race30', 'wire'), ty61A('xply', 178, 95, 19, 4, 'rib', 8, 'race30', 'wire')],
  ['1950s Grand Prix, 5.50-16 front, 6.50-16 rear', ty61A('xply', 140, 95, 16, 4, 'rib', 8, 'race30', 'wirea'), ty61A('xply', 165, 95, 16, 4.5, 'rib', 8, 'race30', 'wirea')],
  ['1962 racing, 5.50L15 front, 6.50L15 rear', ty61A('xply', 205, 68, 15, 4, 'rib', 7, 'race60', 'castmg'), ty61A('xply', 240, 68, 15, 5.5, 'rib', 7, 'race60', 'castmg')],
  ['1960s crossply road tyre, 5.60-15', ty61A('xply', 142, 92, 15, 4, 'road', 9, 'syn', 'steel')],
  ['1970s textile radial, 165/80 R13', ty61A('radT', 165, 80, 13, 4.5, 'road', 8, 'syn', 'steel')],
  ['1975 Formula One slicks, 20.0 x 9.2-13 front, 26.0 x 16.2-13 rear', ty61A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), ty61A('xply', 410, 40, 13, 18, 'slick', 4, 'race70', 'castmg')],
  ['Formula One slicks, 1981-92 sizes: 25.0 x 10.0-13 front, 26.0 x 15.0-13 rear', ty61A('race', 255, 60, 13, 11.5, 'slick', 4, 'race70', 'forgedmg'), ty61A('race', 380, 43, 13, 16, 'slick', 4, 'race70', 'forgedmg')],
  ['Formula One 2017-21, 305/670-13 front, 405/670-13 rear', ty61A('race', 305, 56, 13, 12, 'slick', 3.5, 'slkM', 'forgedmg'), ty61A('race', 405, 42, 13, 13.75, 'slick', 3.5, 'slkM', 'forgedmg')],
  ['Formula One 2022-25, 305/720-18 front, 405/720-18 rear', ty61A('race', 305, 43, 18, 12, 'slick', 3.5, 'slkM', 'forgedmg'), ty61A('race', 405, 32, 18, 13.75, 'slick', 3.5, 'slkM', 'forgedmg')],
  ['Formula One 2026, 280/705-18 front, 375/710-18 rear', ty61A('race', 280, 44, 18, 11, 'slick', 3.5, 'slkM', 'forgedmg'), ty61A('race', 375, 34, 18, 12.75, 'slick', 3.5, 'slkM', 'forgedmg')],
  ['GT3 slicks, 30/68-18 front, 31/71-18 rear', ty61A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), ty61A('race', 310, 41, 18, 13, 'slick', 4, 'slkM', 'forged')],
  ['Cup car slicks, 30/65-18 front, 31/71-18 rear', ty61A('race', 300, 32, 18, 12, 'slick', 4, 'slkM', 'forged'), ty61A('race', 310, 40, 18, 13, 'slick', 4, 'slkM', 'forged')],
  ['Track-day semi-slick, 255/40 R17', ty61A('radS', 255, 40, 17, 9, 'tarmac', 6, 'semi', 'forged')],
  ['Road summer tyre, 225/45 R17', ty61A('radS', 225, 45, 17, 7.5, 'road', 8, 'road', 'cast')],
  ['All-season tyre, 205/55 R16', ty61A('radS', 205, 55, 16, 6.5, 'allS', 8.5, 'allS', 'steel')],
  ['Winter tyre, 205/55 R16', ty61A('radS', 205, 55, 16, 6.5, 'winter', 9, 'winter', 'steel')],
  ['Rally gravel, 205/65 R15', ty61A('rally', 205, 65, 15, 7, 'gravel', 13, 'rallyS', 'forged')],
  ['Rally tarmac, 235/40 R18', ty61A('rally', 235, 40, 18, 8, 'tarmac', 7, 'rallyS', 'forged')],
  ['Rally snow, long studs, 205/65 R15', ty61A('rally', 205, 65, 15, 7, 'snow', 14, 'rallyW', 'forged')]
];
// a body's own rally tyres as a design to start from: its gravel size, rally rubber, forged wheels
function ty61Own(S0) {
  const z = (S0.tyreSize || []).map(t => tzOk(t) ? tz(t) : null); const ax = j => { const q = z[j] || z[0]; const W = (S0.tyres && S0.tyres[j]) || (q ? q.W : 205);
    return ty61A('rally', clamp(Math.round(W / 5) * 5, 145, 335), q ? clamp(Math.round(q.AR * 100), 25, 85) : 65, q ? clamp(q.rim, 13, 18) : 15, q ? q.rw : 7, 'gravel', 13, 'rallyS', 'forged'); };
  const D = [ty61Axle(ty61AxStr(ax(0))), ty61Axle(ty61AxStr(ax(1)))]; return D[0] && D[1] ? D : null;
}
// ---- the Workshop's Tyres tab ----
// The rally sets (the car's own sizes, chosen for each stage on the setup screen) or tyres of its own: front and rear
// each designed, or both alike; a real tyre to start from; and what the design gives, worked out as the physics will run it
const TY61_WORDS = {
  con: Object.keys(TY61_CON).map(k => [k, `${TY61_CON[k].n} (${TY61_CON[k].y})`]), pat: Object.keys(TY61_PAT).map(k => [k, TY61_PAT[k].n]),
  rub: Object.keys(TY61_RUB).map(k => [k, `${TY61_RUB[k].n} (${TY61_RUB[k].y})`]), whl: Object.keys(TY61_WHL).map(k => [k, `${TY61_WHL[k].n} (${TY61_WHL[k].y})`])
};
const TY61_NOTE = {
  con: { canvas: 'Square-woven canvas plies: they rub against each other as the tyre flexes, so it runs hot, rolls heavily and wears out fast.', hpcord: 'Cotton cords laid side by side: cooler and longer-lived than canvas, still pumped hard.', balloon: 'A big, soft section at low pressure: comfort and grip, but soft sidewalls and slow response.', xply: 'Plies crossing at an angle, no belt: its tread squirms in the patch, it heats up and wears faster than a radial.', belted: 'A crossply with belts under the tread: between a crossply and a radial.', radT: 'Radial cords under a textile belt: a flat, steady tread.', radS: 'Radial cords under steel belts: the modern road tyre.', rally: 'A radial with reinforced sidewalls for rocks and landings.', race: 'A light racing radial: stiff, quick to respond, little to spare.' },
  rub: { nat: 'Pale, unfilled rubber: soft, but it wears very quickly.', natB: 'Carbon black made tyres black and many times longer-lived.', race30: 'Soft natural racing rubber: grip for a race distance.', syn: 'Hard-wearing synthetic rubber.', race60: 'The first synthetic racing compounds: much more grip, wanting heat.', race70: 'Slick-era racing rubber: needs heat to work, falls away when cold.', road: 'Silica road rubber: grips well wet and dry, lasts.', allS: 'Works from cold to warm, lasts; less grip at the limit.', winter: 'Soft at freezing; greasy when warm.', semi: 'A track compound in a road tyre: needs some warmth.', rallyS: 'A rally soft compound.', rallyH: 'A rally hard compound for heat and long stages.', rallyW: 'A rally winter compound: soft in the cold, for snow and ice.', slkS: 'Soft racing slick rubber: the most grip, the shortest life.', slkM: 'Medium racing slick rubber.', slkH: 'Hard racing slick rubber: for heat and distance.' }
};
function ws61Tab(W, add, B, S, S0) {
  const sp = S0.cls === 'SP', D = ty61Parse(B.tyd), el2 = (t, k) => el('div', {}, el('small', { text: t }), el('b', { text: k }));
  if (sp) { add(el('p', { class: 'small', text: 'This vehicle runs on its own tyres, made for it.' })); return; }
  const mode = el('div', { class: 'assist wsSeg', role: 'group', 'aria-label': 'Tyres' });
  for (const [v, t] of [['rally', 'Rally tyres for each stage'], ['own', 'Tyres of my own design']]) mode.append(el('button', { type: 'button', 'aria-pressed': (v === 'own') === !!D ? 'true' : 'false', text: t, onclick: () => {
    if (v === 'rally') W.set('tyd', ''); else if (!D) W.set('tyd', ty61Code(ty61Own(S0) || [TY61_PRE[20][1], TY61_PRE[20][1]])); } }));
  add(W.sec('Tyres'), W.row('Tyres', mode, D ? 'One design on every stage: what suits the road is yours to judge.' : 'Gravel, tarmac, snow and wet tyres in the car’s own sizes, picked for each stage on the setup screen.'));
  if (!D) return;
  // (a real tyre to start from)
  const opt = (v, t) => el('option', { value: v, text: t }), pre = el('select', { class: 'wsSel', 'aria-label': 'Start from a real tyre' });
  pre.append(opt('', 'Pick one…')); TY61_PRE.forEach((p, i) => pre.append(opt(String(i), p[0])));
  pre.addEventListener('change', () => { const p = TY61_PRE[+pre.value]; if (!p) return; const f = ty61Axle(ty61AxStr(p[1])), r = ty61Axle(ty61AxStr(p[2] || p[1])); if (f && r) { W.ty61ax = p[2] ? 0 : 2; W.set('tyd', ty61Code([f, r])); } });
  add(W.row('Start from a real tyre', pre, 'Sets both axles to it; change anything after.'));
  // (which axle the controls change)
  const same = ty61AxStr(D[0]) === ty61AxStr(D[1]); if (W.ty61ax == null) W.ty61ax = same ? 2 : 0; if (W.ty61ax === 2 && !same) W.ty61ax = 0;
  const axs = el('div', { class: 'assist wsSeg', role: 'group', 'aria-label': 'Axle' });
  for (const [v, t] of [[2, 'Both alike'], [0, 'Front'], [1, 'Rear']]) axs.append(el('button', { type: 'button', 'aria-pressed': W.ty61ax === v ? 'true' : 'false', text: t, onclick: () => {
    if (v === 2 && !same) { W.ty61ax = 2; W.set('tyd', ty61Code([D[0], D[0]])); } else { W.ty61ax = v; W.body(); } } }));
  add(W.row('Designing', axs, W.ty61ax === 2 ? 'Front and rear the same.' : W.ty61ax === 0 ? 'The front tyres; the rear stay as they are.' : 'The rear tyres; the front stay as they are.'));
  const j = W.ty61ax === 1 ? 1 : 0, d = D[j];
  const put = (k, v) => { const n = D.map(q => Object.assign({}, q)); if (W.ty61ax === 2) { n[0][k] = v; n[1][k] = v; } else n[j][k] = v;
    if (k === 'pat') for (const q of (W.ty61ax === 2 ? n : [n[j]])) q.td = TY61_PAT[v].td; // (a new pattern at its own depth)
    const f = ty61Axle(ty61AxStr(n[0])), r = ty61Axle(ty61AxStr(n[1])); if (f && r) W.set('tyd', ty61Code([f, r])); };
  const sel = (k, label) => { const s = el('select', { class: 'wsSel', 'aria-label': label }); for (const [v, t] of TY61_WORDS[k]) s.append(opt(v, t)); s.value = d[k]; s.addEventListener('change', () => put(k, s.value)); return s; };
  const rng = (k, label, fmt) => { const L = TY61_LIM[k], out = el('output'), r = el('input', { type: 'range', min: L[0], max: L[1], step: L[2], value: d[k], 'aria-label': label }), show = () => { out.textContent = fmt(+r.value); };
    r.addEventListener('input', show); r.addEventListener('change', () => put(k, +r.value)); show(); return el('div', { class: 'wsRange' }, r, out); };
  add(W.sec('Construction'), W.row('Carcass', sel('con', 'Carcass'), TY61_NOTE.con[d.con]));
  add(W.sec('Size'), W.row('Section width', rng('W', 'Section width', v => `${v} mm (${(v / 25.4).toFixed(1)} in)`)), W.row('Profile', rng('AR', 'Profile', v => `${v}% of its width`), 'The sidewall’s height against the width: tall and soft, or short and stiff'),
    W.row('Rim diameter', rng('rim', 'Rim diameter', v => `${v} in`)), W.row('Rim width', rng('rw', 'Rim width', v => `${v} in`), 'A wider rim stretches the tyre a little wider and stiffer'));
  add(W.sec('Tread'), W.row('Pattern', sel('pat', 'Tread pattern')), W.row('Depth', rng('td', 'Tread depth', v => `${v} mm`), 'Deeper: lasts longer and clears more water, but the blocks squirm and it runs hotter'),
    W.row('Rubber', sel('rub', 'Rubber compound'), TY61_NOTE.rub[d.rub]));
  add(W.sec('Wheels'), W.row('Made of', sel('whl', 'Wheels')));
  // (what it gives, front and rear)
  const sheet = q => { const C = ty61Comp(q), H = ty61Sheet(q, C), K = TY61_CON[q.con], Wh = TY61_WHL[q.whl], c = ty61Corner(q), pk = s => ty61Peak(q, s, 0).toFixed(2);
    return el('div', { class: 'wsEngF' }, el2('Size', `${H.dim}, ${Math.round(H.D * 1000)} mm across`), el2('Weight', `tyre ${H.mass.toFixed(1)} kg, wheel ${H.mRim.toFixed(1)} kg`),
      el2('Rated load', `${Math.round(H.LI / 9.81)} kg at ${K.pD.toFixed(1)} bar`), el2('Pressure', `${K.pl[0].toFixed(1)}-${K.pl[1].toFixed(1)} bar cold, ${K.pD.toFixed(1)} hot`),
      el2('Grip, dry tarmac', pk('tarmac')), el2('Grip, wet tarmac', ty61Peak(q, 'tarmac', 1).toFixed(2)), el2('Grip, gravel', pk('gravel')), el2('Grip, packed snow', pk('snow')),
      el2('Cornering stiffness', `${Math.round(c.Cy)} N per degree; grip peaks at ${c.pk.toFixed(1)}°`), el2('Works at', `${C.Topt}°C, ±${Math.round(C.win)}°C`),
      el2('Rolling resistance', `${(H.crr * 1000).toFixed(1)} kg per tonne`), el2('Tread life', `${(v => v < 0.095 ? v.toFixed(2) : v.toFixed(1))(H.vol / TY61_VREF / C.wear * TYRE_C.tS.wear)}× a rally tarmac tyre’s`)); };
  const sz = q => (q.rim * 25.4 + 2 * q.AR / 100 * q.W) / 1000, D0 = (() => { const z = (S0.tyreSize || []).map(t => tzOk(t) ? tz(t) : null).filter(Boolean)[0]; return z ? (z.D || z.rim * 25.4 + 2 * z.AR * z.W) / 1000 : 0.645; })();
  const tall = Math.max(sz(D[0]), sz(D[1])) / D0, hint = [];
  if (tall > 1.12) hint.push(`They stand ${Math.round((tall - 1) * 100)}% taller than the body’s own: the car rides higher, and they fill its arches.`);
  if (tall < 0.85) hint.push('They are much smaller than the body’s own: the car sits lower, closer to the road.');
  if (Math.abs(sz(D[0]) - sz(D[1])) > 0.01) hint.push(`Front and rear differ in diameter by ${Math.round(Math.abs(sz(D[0]) - sz(D[1])) * 1000)} mm: each axle turns at its own speed, and on four-wheel drive the two final drives are geared to suit.`);
  add(W.sec('What it gives'), el('div', { class: 'wsEng' }, same ? sheet(D[0]) : el('div', {}, el('p', { class: 'small', text: 'Front' }), sheet(D[0]), el('p', { class: 'small', text: 'Rear' }), sheet(D[1])),
    el('p', { class: 'small', text: 'Grip at its nominal load, new and warm, the most held across up to 25° of slip at 72 km/h. It falls with load, heat, cold, wear and water as the stage goes.' }),
    hint.length ? el('p', { class: 'small', text: hint.join(' ') }) : null));
}
