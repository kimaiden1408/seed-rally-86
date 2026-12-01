// ==== ROUND 64: EVERY SERIES' TYRES AND WHEELS ====
// The tyres four-wheeled racing runs on, class by class, as round 61's designs: each a construction, a size, a tread, a
// rubber compound and a wheel, so the data sheet, both tyre models, the heat, the wear, the drawing and the Workshop
// take them as they take any design. What is published is used as published (sizes, rims, the number and names of the
// compounds, working temperatures and pressures where a maker or a rule book gives them: see the round's write-up and
// notes/tyres64_research.md); what no one publishes (a compound's grip, its wear for the work put through it, most
// working temperatures) is est. and says so there. No maker's name or tread drawing is used: the treads are of each
// kind (four straight grooves, a V-grooved wet, a cut slick, an all-terrain block), not copies of anyone's pattern.
//
// Sizes outside round 61's limits (a kart's 5-inch rim, a truck's 22.5, a fuel dragster's 555 mm section):
TY61_LIM.W = [75, 560, 5]; TY61_LIM.rim = [5, 24, 0.5];
// ---- constructions (fields as TY61_CON's; dim: how its size is written) ----
// endur: a GT's or prototype's racing radial, built heavier than a Grand Prix tyre to last stint after stint (a GT4
// 305/660-18 slick weighs 10.6 kg, where round 61's racing radial, fitted to Formula One's tyres, gives 8.8);
// oval: a stock car's or an Indy car's oval radial, run hard on the right side (28 psi left and 50 right at a
// superspeedway: 2.9 bar between them); drag: a fuel dragster's wrinkle-wall crossply at 6-10 psi, its sidewalls made to
// wind up and squat at the launch and its tread to grow at speed; dirt: a sprint car's or late model's crossply at
// 4-12 psi; kart: a kart's small crossply at 0.6-1.0 bar; truck: a racing truck's radial at 7-8 bar; xcr: a
// cross-country radial with reinforced sidewalls
Object.assign(TY61_CON, {
  endur: { n: 'Endurance and GT racing radial', y: '1990-today', bias: 0, Cc: 1.05, Ky: 1.05, EI: 1, EIy: 1, GJ: 1, rf: 1.2, crr: 1, life: 1.1, ext: 0.6, K: 1, pD: 2.0, pl: [1.2, 2.8], mu: 1, rK: 0, vdK: 1, sig: 5.5, punct: 1, ps: 0.4, blk: 1, wetK: 1, dim: 'slick' },
  oval: { n: 'Oval racing radial', y: '1989-today', bias: 0, Cc: 1.1, Ky: 1.1, EI: 1, EIy: 1, GJ: 1, rf: 1.3, crr: 1, life: 1, ext: 0.5, K: 1, pD: 2.9, pl: [1.2, 4.0], mu: 1, rK: 0, vdK: 1, sig: 5.2, punct: 1.1, ps: 0.45, blk: 1, wetK: 1, dim: 'metric' },
  drag: { n: 'Drag slick, wrinkle wall', y: '1960-today', bias: 1, Cc: 0.4, Ky: 0.5, EI: 0.35, EIy: 0.4, GJ: 0.35, rf: 0.6, crr: 2.2, life: 0.5, ext: 4.0, K: 0.6, pD: 0.55, pl: [0.4, 1.0], mu: 1, rK: 0, vdK: 1, sig: 4.6, punct: 1.2, ps: 0.1, blk: 1, wetK: 1, dim: 'in' },
  dirt: { n: 'Dirt oval crossply', y: '1970-today', bias: 1, Cc: 0.6, Ky: 0.75, EI: 0.45, EIy: 0.5, GJ: 0.6, rf: 1, crr: 1.4, life: 0.6, ext: 2.5, K: 0.5, pD: 0.7, pl: [0.3, 1.4], mu: 0.97, rK: 0.04, vdK: 1.2, sig: 3.2, punct: 1, ps: 0.15, blk: 0.9, wetK: 1, dim: 'circ' },
  kart: { n: 'Kart tyre', y: '1960-today', bias: 1, Cc: 0.8, Ky: 0.9, EI: 0.6, EIy: 0.6, GJ: 0.7, rf: 1.2, crr: 1.3, life: 0.8, ext: 1.5, K: 1, pD: 0.85, pl: [0.5, 1.4], mu: 0.98, rK: 0, vdK: 1, sig: 3.2, punct: 1, ps: 0.2, blk: 1, wetK: 1, dim: 'kart' },
  truck: { n: 'Truck racing radial', y: '1985-today', bias: 0, Cc: 1.3, Ky: 1.3, EI: 1.6, EIy: 1.5, GJ: 1.5, rf: 1.6, crr: 0.9, life: 1.5, ext: 0.6, K: 1.1, pD: 7.5, pl: [5.5, 9], mu: 0.95, rK: 0, vdK: 1, sig: 14, punct: 0.6, ps: 0.6, blk: 1, wetK: 1, dim: 'metric' },
  xcr: { n: 'Cross-country radial, reinforced', y: '1990-today', bias: 0, Cc: 0.9, Ky: 0.9, EI: 1.1, EIy: 1.1, GJ: 1, rf: 1.6, crr: 1.15, life: 1.2, ext: 0.8, K: 1, pD: 2.2, pl: [1, 3.5], mu: 0.98, rK: 0, vdK: 1, sig: 9.5, punct: 0.45, ps: 0.6, blk: 1, wetK: 1, dim: 'flot' }
});
// its size as its class writes it: a drag slick's diameter by its tread's width (inches), a dirt tyre's circumference
// over its tread, a kart tyre's diameter by its section, a flotation size, or section/profile
function ty64Dim(d, K, D) {
  const P = TY61_PAT[d.pat] || { tw: 0.9 }, tw = Math.min(0.96, P.tw) * d.W / 25.4, h = v => (Math.round(v * 2) / 2).toFixed(1);
  if (K.dim === 'in') return `${h(D / 25.4)} x ${h(tw)}-${d.rim}`;
  if (K.dim === 'circ') return `${Math.round(Math.PI * D / 25.4)}/${h(tw)}-${d.rim}`;
  if (K.dim === 'kart') return `${Math.round(D / 25.4)} x ${(Math.round(d.W / 2.54) / 10).toFixed(2)}-${d.rim}`;
  if (K.dim === 'flot') return `${Math.round(D / 25.4)} x ${h(d.W / 25.4)} R${d.rim}`;
  if (K.dim === 'slick') return `${d.W}/${Math.round(D / 5) * 5}-${d.rim}`;
  return `${d.W}/${d.AR} R${d.rim}`;
}
// ---- treads (fields as TY61_PAT's) ----
// gp4: the 1998-2008 Grand Prix rules' four straight grooves, each at least 14 mm wide and 2.5 mm deep, 50 mm apart;
// wetv: a racing full wet's deep V; gtwet: a GT or prototype wet (a rib between two channels, angled grooves to the
// shoulders); aw: the single treaded tyre an electric single-seater races on, dry or wet; rwet: a rally rain tyre;
// rx: a rallycross tyre, a slick with moulded cuts; at: a cross-country all-terrain; dirtb: a dirt oval's bars;
// drag: a drag slick's narrow flat tread on a wide section; trib: a racing truck's ribs; ff: a treaded control crossply
Object.assign(TY61_PAT, {
  gp4: { n: 'Four straight grooves', fam: 'tarmac', vd: 0.17, blk: 0.92, tw: 0.94, td: 3, wet: 1.15, aqua: 1.1, mT: 0.95, wv: 'gp4' },
  wetv: { n: 'Racing wet, deep V', fam: 'tarmac', vd: 0.32, blk: 0.7, tw: 0.94, td: 5, wet: 0.48, aqua: 0.42, mT: 0.89, wv: 'wetv' },
  gtwet: { n: 'Racing wet, channels and angled grooves', fam: 'tarmac', vd: 0.26, blk: 0.75, tw: 0.94, td: 6, wet: 0.52, aqua: 0.48, mT: 0.9, wv: 'gtwet' },
  aw: { n: 'All-weather racing tread', fam: 'tarmac', vd: 0.2, blk: 0.85, tw: 0.92, td: 5, wet: 0.68, aqua: 0.65, mT: 0.94, wv: 'aw' },
  rwet: { n: 'Rally rain', fam: 'tarmac', vd: 0.28, blk: 0.75, tw: 0.92, td: 8, wet: 0.55, aqua: 0.5, mT: 0.9, wv: 'rwet' },
  rx: { n: 'Rallycross cut slick', fam: 'tarmac', vd: 0.14, blk: 0.92, tw: 0.93, td: 6, wet: 0.95, aqua: 0.9, mT: 0.98, wv: 'rx' },
  at: { n: 'Cross-country all-terrain', fam: 'xc', vd: 0.42, blk: 0.7, tw: 0.85, td: 14, wet: 0.8, aqua: 0.8, mT: 0.6, wv: 'at' },
  dirtb: { n: 'Dirt oval bars', fam: 'gravel', vd: 0.3, blk: 0.8, tw: 0.88, td: 6, wet: 0.85, aqua: 0.9, mT: 0.8, wv: 'dirt' },
  drag: { n: 'Drag slick', fam: 'tarmac', vd: 0, blk: 1, tw: 0.8, td: 3, wet: 1.5, aqua: 1.6, mT: 1.06, wv: 'slick' },
  trib: { n: 'Truck racing ribs', fam: 'tarmac', vd: 0.18, blk: 0.9, tw: 0.9, td: 6, wet: 0.9, aqua: 0.85, mT: 0.95, wv: 'rib' },
  ff: { n: 'Treaded control crossply', fam: 'tarmac', vd: 0.2, blk: 0.85, tw: 0.9, td: 5, wet: 0.85, aqua: 0.8, mT: 0.95, wv: 'ff' }
});
TY61_PAT.inter.wv = 'inter'; TY61_PAT.wet.wv = 'wetv'; // (round 61's intermediate and full wet drawn as such)
// ---- rubber compounds, class by class (fields as TY61_RUB's, and:) ----
// g, cn: its class and its name in it; gr: how readily it grains (its surface torn into rolls when it slides cold);
// bl: how readily it blisters (its tread overheated from inside); cl: how worn it is when its grip begins to fall away
// (the cliff); warm: the temperature it leaves its warmers at (0: none allowed); band: its sidewall's colour.
// Published: Formula One's working ranges (C1 110-140 C, C2 110-135, C3 105-135, C4 90-120, C5 85-115: the maker,
// 2019), its warmers at 70 C for slicks; the Le Mans prototypes' soft for a track at 0-15 C, medium 15-25 C, hard over
// 25 C, no warmers; Formula 2's steps wanted of its maker (the medium 1% a lap quicker than the hard, the soft 2%); an
// Indy car's alternate softer than its primary, quicker and shorter-lived; a fuel dragster's rear tyres lasting about
// eight runs. The rest - each compound's grip, every wear figure, the other classes' temperatures - est., set between
// those and round 61's slick compounds (a GT slick's window 71-104 C).
const ty64R = (g, cn, y, mu, sh, Topt, win, wear, o) => Object.assign({ n: `${g} · ${cn}`, g, cn, y, mu, sh, Topt, win, wear, wetK: 1.15, cut: 1.2, crr: 1.9, gk: 0.7, gr: 0.5, bl: 0.5, cl: 0.75 }, o || {});
const TY64_BAND = { w: '#f2f2f2', y: '#f5d20a', r: '#e0241b', g: '#3fae49', b: '#1f6fd0', p: '#8a3fb0' };
Object.assign(TY61_RUB, {
  rallySS: { n: 'Rally, supersoft', y: '2012-today', mu: 1.5, sh: 62, Topt: 28, win: 28, wear: 1.9, wetK: 0.95, cut: 1.2, crr: 1 },
  rallyWt: { n: 'Rally, rain', y: '1987-today', mu: 1.47, sh: 60, Topt: 35, win: 30, wear: 1.3, wetK: 0.8, cut: 1.1, crr: 1 },
  f1c0: ty64R('Formula One', 'C0', '2023-24', 1.58, 64, 125, 30, 0.65, { crr: 2.0, hk: 1.5, gk: 0.75, gr: 0.25, bl: 0.45, cl: 0.82, warm: 70, band: 'w' }),
  f1c1: ty64R('Formula One', 'C1', '2019-today', 1.6, 63, 125, 30, 0.75, { crr: 2.0, hk: 1.5, gk: 0.75, gr: 0.3, bl: 0.45, cl: 0.8, warm: 70, band: 'w' }),
  f1c2: ty64R('Formula One', 'C2', '2019-today', 1.63, 62, 122, 25, 0.9, { crr: 2.05, hk: 1.5, gk: 0.75, gr: 0.4, cl: 0.78, warm: 70, band: 'w' }),
  f1c3: ty64R('Formula One', 'C3', '2019-today', 1.66, 60, 120, 30, 1.1, { crr: 2.15, hk: 1.5, gk: 0.75, gr: 0.5, cl: 0.76, warm: 70, band: 'y' }),
  f1c4: ty64R('Formula One', 'C4', '2019-today', 1.69, 58, 105, 30, 1.4, { crr: 2.25, hk: 1.5, gk: 0.75, gr: 0.6, cl: 0.74, warm: 70, band: 'r' }),
  f1c5: ty64R('Formula One', 'C5', '2019-today', 1.72, 56, 100, 30, 1.8, { crr: 2.3, hk: 1.5, gk: 0.75, gr: 0.75, cl: 0.7, warm: 70, band: 'r' }),
  f1c6: ty64R('Formula One', 'C6', '2025', 1.74, 55, 95, 30, 2.3, { crr: 2.35, hk: 1.5, gk: 0.75, gr: 0.8, cl: 0.68, warm: 70, band: 'r' }),
  f1in: ty64R('Formula One', 'Intermediate', '2011-today', 1.45, 54, 55, 25, 1.3, { wetK: 0.85, gr: 0, bl: 0.8, cl: 0.8, warm: 60, band: 'g' }),
  f1wt: ty64R('Formula One', 'Full wet', '2011-today', 1.38, 52, 45, 25, 1.2, { wetK: 0.8, gr: 0, bl: 0.9, cl: 0.8, warm: 0, band: 'b' }),
  gpgr: ty64R('Formula One', 'Grooved era, tyre-war compound', '1998-2008', 1.62, 57, 95, 18, 1.4, { gr: 0.8, cl: 0.72, warm: 80 }),
  rint: ty64R('Circuit racing', 'Intermediate compound', '1990-today', 1.42, 54, 55, 25, 1.3, { wetK: 0.85, gr: 0, bl: 0.8, cl: 0.8, warm: 0, band: 'g' }),
  rwet: ty64R('Circuit racing', 'Wet-weather compound', '1990-today', 1.36, 52, 45, 25, 1.2, { wetK: 0.8, gr: 0, bl: 0.9, cl: 0.8, warm: 0, band: 'b' }),
  f2h: ty64R('Formula 2', 'Hard', '2020-today', 1.5, 62, 105, 18, 1, { gr: 0.5, bl: 0.6, cl: 0.7, warm: 0, band: 'w' }),
  f2m: ty64R('Formula 2', 'Medium', '2020-today', 1.53, 60, 100, 18, 1.3, { gr: 0.6, bl: 0.6, cl: 0.68, warm: 0, band: 'y' }),
  f2s: ty64R('Formula 2', 'Soft', '2020-today', 1.56, 58, 95, 18, 1.7, { gr: 0.65, bl: 0.6, cl: 0.66, warm: 0, band: 'r' }),
  f2ss: ty64R('Formula 2', 'Supersoft', '2020-today', 1.59, 56, 90, 18, 2.2, { gr: 0.7, bl: 0.6, cl: 0.64, warm: 0, band: 'p' }),
  f3h: ty64R('Formula 3', 'Hard', '2019-today', 1.47, 63, 95, 20, 0.9, { bl: 0.55, cl: 0.72, warm: 0, band: 'w' }),
  f3m: ty64R('Formula 3', 'Medium', '2019-today', 1.5, 61, 90, 20, 1.2, { gr: 0.55, bl: 0.55, cl: 0.7, warm: 0, band: 'y' }),
  f3s: ty64R('Formula 3', 'Soft', '2019-today', 1.53, 59, 85, 20, 1.6, { gr: 0.6, bl: 0.55, cl: 0.68, warm: 0, band: 'r' }),
  sfm: ty64R('Super Formula', 'Dry', '2016-today', 1.62, 58, 95, 18, 1, { gr: 0.4, warm: 80 }),
  icp: ty64R('Indy car', 'Primary', '2009-today', 1.56, 60, 100, 20, 0.9, { gr: 0.3, cl: 0.78, warm: 0 }),
  ica: ty64R('Indy car', 'Alternate', '2009-today', 1.61, 57, 92, 18, 1.8, { gr: 0.6, cl: 0.68, warm: 0, band: 'r' }),
  ico: ty64R('Indy car', 'Oval', '2009-today', 1.5, 62, 105, 22, 0.55, { gr: 0.2, bl: 0.7, cl: 0.8, warm: 0 }),
  fea: ty64R('Formula E', 'All-weather', '2023-today', 1.32, 66, 60, 30, 0.35, { wetK: 0.9, crr: 0.8, gk: 0.8, gr: 0.2, bl: 0.3, cl: 0.85, warm: 0 }),
  hys: ty64R('Le Mans Hypercar', 'Soft, for a cool track', '2021-today', 1.58, 58, 75, 20, 0.5, { gr: 0.3, bl: 0.8, cl: 0.8, warm: 0, band: 'w' }),
  hym: ty64R('Le Mans Hypercar', 'Medium', '2021-today', 1.57, 60, 88, 18, 0.42, { gr: 0.4, cl: 0.8, warm: 0, band: 'y' }),
  hyh: ty64R('Le Mans Hypercar', 'Hard, for a hot track', '2021-today', 1.55, 62, 100, 18, 0.36, { gr: 0.5, bl: 0.3, cl: 0.8, warm: 0, band: 'r' }),
  lp2: ty64R('LMP2', 'Dry', '2021-today', 1.55, 60, 90, 18, 0.45, { gr: 0.4, cl: 0.8, warm: 0 }),
  lg3: ty64R('LMGT3', 'Medium', '2024-today', 1.5, 60, 88, 20, 0.5, { gr: 0.4, cl: 0.8, warm: 0, band: 'y' }),
  gt3: ty64R('GT3', 'Slick', '2006-today', 1.52, 60, 88, 18, 0.8, { gr: 0.4, warm: 0 }),
  gt4: ty64R('GT4', 'Slick', '2007-today', 1.45, 62, 82, 20, 0.7, { gr: 0.35, warm: 0 }),
  tcr: ty64R('TCR touring car', 'Slick', '2015-today', 1.42, 62, 78, 22, 0.8, { gr: 0.35, warm: 0 }),
  g5: ty64R('GT500', 'Tyre-war slick', '2014-today', 1.68, 56, 95, 14, 1.3, { gr: 0.7, bl: 0.6, cl: 0.7, warm: 80 }),
  scr: ty64R('Stock car', 'Short track and road course', '2022-today', 1.38, 60, 105, 22, 0.9, { gr: 0.3, bl: 0.6, warm: 0 }),
  sci: ty64R('Stock car', 'Intermediate oval', '1989-today', 1.33, 62, 110, 22, 0.6, { gr: 0.25, bl: 0.6, cl: 0.78, warm: 0 }),
  scs: ty64R('Stock car', 'Superspeedway', '1989-today', 1.25, 66, 115, 24, 0.3, { gr: 0.2, bl: 0.7, cl: 0.82, warm: 0 }),
  sco: ty64R('Stock car', 'Option, softer', '2024-today', 1.42, 58, 100, 20, 1.8, { gr: 0.4, bl: 0.6, cl: 0.68, warm: 0, band: 'r' }),
  rxd: { n: 'Rallycross · Control compound', g: 'Rallycross', cn: 'Control compound', y: '2014-today', mu: 1.5, sh: 60, Topt: 55, win: 28, wear: 1.4, wetK: 1, cut: 1, crr: 1.05, gk: 0.8 },
  xcd: { n: 'Cross-country · All-terrain compound', g: 'Cross-country', cn: 'All-terrain compound', y: '1990-today', mu: 1.1, sh: 68, Topt: 50, win: 40, wear: 0.25, wetK: 1, cut: 0.4, crr: 1.1 },
  trk: { n: 'Truck racing · Control compound', g: 'Truck racing', cn: 'Control compound', y: '1994-today', mu: 1.15, sh: 66, Topt: 70, win: 30, wear: 0.3, wetK: 1, cut: 0.8, crr: 0.95 },
  kh: ty64R('Kart', 'Hard', '1990-today', 1.55, 62, 80, 22, 0.6, { cl: 0.78, warm: 0, band: 'w' }),
  km: ty64R('Kart', 'Medium', '1990-today', 1.68, 57, 72, 22, 1.2, { warm: 0, band: 'y' }),
  ks: ty64R('Kart', 'Soft', '1990-today', 1.8, 52, 65, 20, 2.2, { gr: 0.6, cl: 0.7, warm: 0, band: 'r' }),
  kw: ty64R('Kart', 'Wet', '1990-today', 1.5, 48, 35, 25, 1.5, { wetK: 0.75, gr: 0, bl: 0.9, cl: 0.8, warm: 0, band: 'b' }),
  dtf: ty64R('Drag racing', 'Fuel slick', '1990-today', 2, 45, 90, 35, 30, { wetK: 1.6, gk: 0.6, gr: 0, bl: 0, cl: 0.9, warm: 85 }),
  dps: ty64R('Drag racing', 'Pro Stock slick', '1990-today', 1.9, 47, 80, 35, 18, { wetK: 1.6, gk: 0.6, gr: 0, bl: 0, cl: 0.9, warm: 75 }),
  dts: { n: 'Dirt oval · Soft', g: 'Dirt oval', cn: 'Soft', y: '1980-today', mu: 1.34, sh: 50, Topt: 60, win: 30, wear: 1.6, wetK: 1, cut: 0.9, crr: 1.2, gk: 0.8 },
  dtm: { n: 'Dirt oval · Medium', g: 'Dirt oval', cn: 'Medium', y: '1980-today', mu: 1.3, sh: 55, Topt: 72, win: 30, wear: 1, wetK: 1, cut: 0.9, crr: 1.15, gk: 0.8 },
  dth: { n: 'Dirt oval · Hard', g: 'Dirt oval', cn: 'Hard', y: '1980-today', mu: 1.26, sh: 60, Topt: 85, win: 30, wear: 0.6, wetK: 1.05, cut: 0.9, crr: 1.1, gk: 0.8 },
  ffc: { n: 'Formula Ford · Control compound', g: 'Formula Ford', cn: 'Control compound', y: '1985-today', mu: 1.36, sh: 62, Topt: 55, win: 30, wear: 0.5, wetK: 1, cut: 1.1, crr: 1.05, gk: 0.82 }
});
for (const k in TY61_RUB) { const R = TY61_RUB[k]; if (R.band && TY64_BAND[R.band]) R.band = TY64_BAND[R.band]; }
// ---- wheels (fields as TY61_WHL's) ----
Object.assign(TY61_WHL, {
  mgcover: { n: 'Forged magnesium, one nut, covered face', y: '2022-today', c: 6.9, rg: 0.86, rim: ['dish', 0, '#17181a'] },
  alu1: { n: 'Forged aluminium, one nut', y: '2022-today', c: 8.8, rg: 0.86, rim: ['split', 5, '#141516'] },
  steel5: { n: 'Steel racing wheel, five nuts', y: '1970-2021', c: 13, rg: 0.84, rim: ['steel', 5, '#18191b'] },
  rallyw: { n: 'Rally wheel, reinforced cast alloy', y: '1990-today', c: 11.5, rg: 0.85, rim: ['spokes', 8, '#e9e9e6'] },
  beadlock: { n: 'Beadlock, forged aluminium', y: '1975-today', c: 9.8, rg: 0.87, rim: ['dish', 0, '#c7cacd'] },
  spindle: { n: 'Spindle-mount front runner', y: '1970-today', c: 5.2, rg: 0.82, spk: 1, rim: ['wire', 16, '#cfd1d4'] },
  truckal: { n: 'Truck racing wheel, forged alloy', y: '1990-today', c: 17, rg: 0.86, rim: ['steel', 10, '#b9bcc0'] }
});
// ---- what a compound's surface and bulk do to it as it is raced (the racing compounds': x64) ----
// Graining: slid while its surface is under its window (half the window below its best and colder), a racing compound's
// surface tears into rolls of rubber that it then rides on - up to a tenth of its grip gone, more readily the softer it
// is; it cleans up again as the tyre works, soonest in its window. A racing compound's sliding also heats its tread more than a road rubber's (hk: more of the work stays in the rubber). Blistering: run a whole window and more over its best, its
// tread overheats from inside and breaks up - grip lost for good, up to 14%. The cliff: worn past the share of its
// tread its compound has (cl), its grip falls away, by nearly half as the last of it goes. State on each tyre: gr, bl.
function ty64Comp(C, d) { const R = TY61_RUB[d.rub]; if (R && R.gr != null) C.x64 = { gr: R.gr, bl: R.bl, cl: R.cl, hk: R.hk || 1.25 }; return C; }
function ty64K(tw, TC, w) {
  const X = TC.x64, ww = w != null ? w : tw.w; let k = 1 - 0.1 * (tw.gr || 0) - 0.14 * (tw.bl || 0);
  if (ww > X.cl) { const u = Math.min(1, (ww - X.cl) / (1 - X.cl)); k *= 1 - 0.45 * u * Math.sqrt(u); }
  return k;
}
function ty64Step(tw, TC, Pw, dt) {
  const X = TC.x64, dT = (tw.T - TC.Topt) / TC.win, s = Math.min(1.5, Math.max(0, Pw) / 12000);
  let gr = tw.gr || 0, bl = tw.bl || 0;
  if (X.gr > 0) { const cold = clamp(-dT - 0.5, 0, 1); gr += dt * s * (X.gr * cold / 22 - gr / (dT > -0.3 ? 25 : 70)); tw.gr = clamp(gr, 0, 1); } // (the torn layer wears off as it works, sooner in its window)
  if (X.bl > 0 && dT > 1) { const hot = Math.min(2, dT - 1); tw.bl = Math.min(1, bl + dt * X.bl * hot * hot / 40); }
}
// (the end of a stage's line about them)
function ty64Report(c, S) {
  if (!c || !c.tyre || !S || !S.tyreC || !S.tyreC.x64) return ''; const t = c.tyre, m = k => [(t[0][k] || 0) + (t[1][k] || 0), (t[2][k] || 0) + (t[3][k] || 0)].map(v => Math.round(v * 50)), g = m('gr'), b = m('bl'), out = [];
  if (g[0] >= 5 || g[1] >= 5) out.push(`Grained ${g[0]}% front and ${g[1]}% rear.`); if (b[0] >= 5 || b[1] >= 5) out.push(`Blistered ${b[0]}% front and ${b[1]}% rear.`);
  return out.length ? ' ' + out.join(' ') : '';
}
// ---- the classes' tyres (TY64_SER: [class, [[tyre, front axle, rear axle], ...]]) ----
const ty64X = (f, r, whl, list) => list.map(([nm, rub, pat, td, o]) => { const F = (o && o.f) || f, Rr = (o && o.r) || r || F, w = (o && o.whl) || whl, rf = (o && o.rubF) || rub, pf = (o && o.patF) || pat, tf = (o && o.tdF) || td;
  return [nm, ty61A(F[0], F[1], F[2], F[3], F[4], pf, tf, rf, (o && o.whlF) || w), ty61A(Rr[0], Rr[1], Rr[2], Rr[3], Rr[4], pat, td, rub, w)]; });
const TY64_F1 = [['C1', 'f1c1', 'slick', 3.5], ['C2', 'f1c2', 'slick', 3.5], ['C3', 'f1c3', 'slick', 3.5], ['C4', 'f1c4', 'slick', 3.5], ['C5', 'f1c5', 'slick', 3.5], ['Intermediate', 'f1in', 'inter', 4], ['Full wet', 'f1wt', 'wetv', 5]];
const TY64_WET = ['Wet', 'rwet', 'gtwet', 6];
const TY64_SER = [
  ['Formula One, 2026 · 280/705-18, 375/710-18', ty64X(['race', 280, 44, 18, 11], ['race', 375, 34, 18, 12.75], 'mgcover', TY64_F1)],
  ['Formula One, 2022-25 · 305/720-18, 405/720-18', ty64X(['race', 305, 43, 18, 12], ['race', 405, 32, 18, 13.75], 'mgcover', [['C0', 'f1c0', 'slick', 3.5]].concat(TY64_F1.slice(0, 5), [['C6', 'f1c6', 'slick', 3.5]], TY64_F1.slice(5)))],
  ['Formula One, 2017-21 · 305/670-13, 405/670-13', ty64X(['race', 305, 56, 13, 12], ['race', 405, 42, 13, 13.75], 'forgedmg', TY64_F1)],
  ['Formula One, 2011-16 · 245/660-13, 325/660-13', ty64X(['race', 245, 67, 13, 10.5], ['race', 325, 51, 13, 13.75], 'forgedmg', [['Hard', 'f1c1', 'slick', 3.5], ['Medium', 'f1c2', 'slick', 3.5], ['Soft', 'f1c3', 'slick', 3.5], ['Supersoft', 'f1c4', 'slick', 3.5]].concat(TY64_F1.slice(5)))],
  ['Formula One, 1998-2008 · four grooves', ty64X(['race', 265, 62, 13, 11.25], ['race', 340, 49, 13, 13.75], 'forgedmg', [['Dry, grooved', 'gpgr', 'gp4', 3], ['Wet', 'rwet', 'wetv', 5]])],
  ['Formula 2 · 275/705-18, 325/705-18', ty64X(['race', 275, 45, 18, 11.5], ['race', 325, 38, 18, 13.5], 'forgedmg', [['Hard', 'f2h', 'slick', 3.5], ['Medium', 'f2m', 'slick', 3.5], ['Soft', 'f2s', 'slick', 3.5], ['Supersoft', 'f2ss', 'slick', 3.5], ['Wet', 'rwet', 'wetv', 5, { f: ['race', 245, 51, 18, 10.5] }]])],
  ['Formula 3, 2025 on · 250/640-16, 290/640-16', ty64X(['race', 250, 47, 16, 10], ['race', 290, 40, 16, 11.5], 'forgedmg', [['Hard', 'f3h', 'slick', 3.5], ['Medium', 'f3m', 'slick', 3.5], ['Soft', 'f3s', 'slick', 3.5], ['Wet', 'rwet', 'wetv', 5]])],
  ['Formula 3, 2019-24 · 250/575-13, 290/590-13', ty64X(['race', 250, 49, 13, 10], ['race', 290, 45, 13, 12], 'forgedmg', [['Hard', 'f3h', 'slick', 3.5], ['Medium', 'f3m', 'slick', 3.5], ['Soft', 'f3s', 'slick', 3.5], ['Wet', 'rwet', 'wetv', 5]])],
  ['Super Formula · 270/620 R13, 360/620 R13', ty64X(['race', 270, 54, 13, 11.5], ['race', 360, 40, 13, 14], 'forgedmg', [['Dry', 'sfm', 'slick', 3.5], ['Wet', 'rwet', 'wetv', 5]])],
  ['Indy car · 15 x 10 and 15 x 14 inch wheels', ty64X(['race', 305, 44, 15, 10], ['race', 400, 38, 15, 14], 'forged', [['Primary', 'icp', 'slick', 3.5], ['Alternate', 'ica', 'slick', 3.5], ['Oval', 'ico', 'slick', 3.5, { f: ['oval', 305, 44, 15, 10], r: ['oval', 400, 38, 15, 14] }], ['Rain', 'rwet', 'gtwet', 6]])],
  ['Formula E · 255/40 R18, 315/40 R18', ty64X(['race', 255, 40, 18, 9.5], ['race', 315, 40, 18, 11.5], 'forged', [['All-weather', 'fea', 'aw', 5]])],
  ['Le Mans Hypercar · 29/71-18, 34/71-18', ty64X(['endur', 290, 44, 18, 12.5], ['endur', 340, 37, 18, 13.5], 'forgedmg', [['Soft, for a cool track', 'hys', 'slick', 4], ['Medium', 'hym', 'slick', 4], ['Hard, for a hot track', 'hyh', 'slick', 4], TY64_WET])],
  ['Le Mans Hypercar, four-wheel drive · 31/71-18 all round', ty64X(['endur', 310, 41, 18, 13], null, 'forgedmg', [['Soft, for a cool track', 'hys', 'slick', 4], ['Medium', 'hym', 'slick', 4], ['Hard, for a hot track', 'hyh', 'slick', 4], TY64_WET])],
  ['LMP2 · 30/68-18, 31/71-18', ty64X(['endur', 300, 37, 18, 12.5], ['endur', 310, 41, 18, 13], 'forged', [['Dry', 'lp2', 'slick', 4], TY64_WET])],
  ['LMGT3 · 30/68-18, 31/71-18', ty64X(['endur', 300, 37, 18, 12.5], ['endur', 310, 41, 18, 13], 'forged', [['Medium', 'lg3', 'slick', 4], TY64_WET])],
  ['GT3 · 325/680-18, 325/705-18', ty64X(['endur', 325, 34, 18, 12], ['endur', 325, 38, 18, 13], 'forged', [['Slick', 'gt3', 'slick', 4], TY64_WET])],
  ['GT4 · 265/645-18, 305/660-18', ty64X(['endur', 265, 36, 18, 10], ['endur', 305, 33, 18, 11], 'forged', [['Slick', 'gt4', 'slick', 4], TY64_WET])],
  ['TCR touring car · 265/660-18', ty64X(['endur', 265, 38, 18, 10], null, 'forged', [['Slick', 'tcr', 'slick', 4], TY64_WET])],
  ['GT500 · 330/710 R18', ty64X(['endur', 330, 38, 18, 13], null, 'forgedmg', [['Tyre-war slick', 'g5', 'slick', 4], TY64_WET])],
  ['Stock car, Cup, 2022 on · 365/35 R18', ty64X(['oval', 365, 37, 18, 12], null, 'alu1', [['Short track and road course', 'scr', 'slick', 4], ['Intermediate oval', 'sci', 'slick', 4], ['Superspeedway', 'scs', 'slick', 4], ['Option, softer', 'sco', 'slick', 4], ['Wet', 'rwet', 'road', 6]])],
  ['Stock car on 15-inch steel wheels', ty64X(['oval', 325, 49, 15, 9.5], null, 'steel5', [['Intermediate oval', 'sci', 'slick', 4], ['Superspeedway', 'scs', 'slick', 4]])],
  ['Rally1 and Rally2 · gravel 205/65 R15, tarmac 235/40 R18', ty64X(['rally', 205, 65, 15, 7], null, 'rallyw', [['Gravel, hard', 'rallyH', 'gravel', 13], ['Gravel, soft', 'rallyS', 'gravel', 13],
    ['Tarmac, hard', 'rallyH', 'tarmac', 7, { f: ['rally', 235, 40, 18, 8] }], ['Tarmac, soft', 'rallyS', 'tarmac', 7, { f: ['rally', 235, 40, 18, 8] }], ['Tarmac, supersoft', 'rallySS', 'tarmac', 7, { f: ['rally', 235, 40, 18, 8] }], ['Tarmac, rain', 'rallyWt', 'rwet', 8, { f: ['rally', 235, 40, 18, 8] }],
    ['Snow, 384 studs', 'rallyW', 'snow', 14], ['Winter, studded', 'rallyW', 'stud', 9, { f: ['rally', 235, 40, 18, 8] }], ['Winter, no studs', 'rallyW', 'winter', 9, { f: ['rally', 235, 40, 18, 8] }]])],
  ['Rally3 and Rally4 · gravel 195/65 R15, tarmac 205/45 R17 or 195/50 R16', ty64X(['rally', 195, 65, 15, 6], null, 'rallyw', [['Gravel, hard', 'rallyH', 'gravel', 13], ['Gravel, soft', 'rallyS', 'gravel', 13],
    ['Rally3 tarmac, hard', 'rallyH', 'tarmac', 7, { f: ['rally', 205, 47, 17, 7] }], ['Rally3 tarmac, soft', 'rallyS', 'tarmac', 7, { f: ['rally', 205, 47, 17, 7] }], ['Rally4 tarmac, hard', 'rallyH', 'tarmac', 7, { f: ['rally', 195, 50, 16, 6.5] }], ['Rally4 tarmac, soft', 'rallyS', 'tarmac', 7, { f: ['rally', 195, 50, 16, 6.5] }]])],
  ['Rallycross · 225/640 R17', ty64X(['rally', 225, 46, 17, 8], null, 'rallyw', [['Dry', 'rxd', 'rx', 6], ['Wet', 'rxd', 'gravel', 10]])],
  ['Cross-country · 37 x 12.5 R17', ty64X(['xcr', 320, 80, 17, 8.5], null, 'beadlock', [['All-terrain', 'xcd', 'at', 14]])],
  ['Trophy truck · 40 x 13.5 R17', ty64X(['xcr', 345, 85, 17, 10], null, 'beadlock', [['All-terrain', 'xcd', 'at', 16]])],
  ['Truck racing · 315/70 R22.5', ty64X(['truck', 315, 70, 22.5, 9], null, 'truckal', [['Control tyre', 'trk', 'trib', 6]])],
  ['Kart · 10 x 4.50-5, 11 x 7.10-5', ty64X(['kart', 115, 55, 5, 4.75], ['kart', 180, 42, 5, 7.75], 'forgedmg', [['Hard', 'kh', 'slick', 3.5], ['Medium', 'km', 'slick', 3.5], ['Soft', 'ks', 'slick', 3.5], ['Wet', 'kw', 'wetv', 4, { f: ['kart', 105, 60, 5, 4.5], r: ['kart', 150, 50, 5, 6.25] }]])],
  ['Top Fuel and Funny Car · 36.0 x 17.5-16 rear', ty64X(['xply', 90, 70, 17, 2.5], ['drag', 555, 47, 16, 16], 'beadlock', [['Fuel slick', 'dtf', 'drag', 3, { rubF: 'syn', patF: 'rib', tdF: 4, whlF: 'spindle' }]])],
  ['Pro Stock · 33.0 x 17.0-16 rear', ty64X(['xply', 115, 110, 15, 3.5], ['drag', 535, 40, 16, 16], 'beadlock', [['Pro Stock slick', 'dps', 'drag', 3, { rubF: 'syn', patF: 'rib', tdF: 4, whlF: 'spindle' }]])],
  ['Sprint car, dirt · 86/8.0-15 front, 105/16.0-15 rear', ty64X(['dirt', 255, 62, 15, 8], ['dirt', 470, 50, 15, 18], 'beadlock', [['Soft', 'dts', 'dirtb', 6], ['Medium', 'dtm', 'dirtb', 6], ['Hard', 'dth', 'dirtb', 6]])],
  ['Dirt late model · 90/11.0-15', ty64X(['dirt', 330, 52, 15, 13], null, 'beadlock', [['Soft', 'dts', 'dirtb', 6], ['Medium', 'dtm', 'dirtb', 6], ['Hard', 'dth', 'dirtb', 6]])],
  ['Formula Ford 1600 · 5.0/22.0-13, 6.5/23.0-13', ty64X(['xply', 160, 72, 13, 5.5], ['xply', 205, 62, 13, 7], 'cast', [['Control tyre', 'ffc', 'ff', 5]])]
];
// ---- in the Workshop ----
// (the words of the new constructions, treads, rubbers and wheels; a rubber's note: its class's own behaviour)
TY61_WORDS.con = Object.keys(TY61_CON).map(k => [k, `${TY61_CON[k].n} (${TY61_CON[k].y})`]); TY61_WORDS.pat = Object.keys(TY61_PAT).map(k => [k, TY61_PAT[k].n]);
TY61_WORDS.rub = Object.keys(TY61_RUB).map(k => [k, `${TY61_RUB[k].n} (${TY61_RUB[k].y})`]); TY61_WORDS.whl = Object.keys(TY61_WHL).map(k => [k, `${TY61_WHL[k].n} (${TY61_WHL[k].y})`]);
Object.assign(TY61_NOTE.con, { endur: 'A racing radial built to last several stints: heavier than a Grand Prix tyre.', oval: 'Built for banked ovals: stiff, and run at high pressure on the loaded side.', drag: 'Soft sidewalls that wind up and squat at the launch, at a few psi; it grows taller as it spins.',
  dirt: 'A soft crossply at very low pressure, made to bite into a dirt track.', kart: 'A small, low-pressure crossply: the kart has no other spring.', truck: 'Carries several tonnes at truck pressures.', xcr: 'Thick, reinforced sidewalls against rocks, for days of desert.' });
// its tyres to start from, class by class: the class, then its tyres (round 61's road and historic tyres as one more class)
function ty64Pick(W, add, opt) {
  const all = TY64_SER.concat([['Road and historic tyres', TY61_PRE.map(p => [p[0], p[1], p[2] || p[1]])]]);
  if (W.ty64g == null) W.ty64g = -1;
  const g = el('select', { class: 'wsSel', 'aria-label': 'Racing class' }); g.append(opt('', 'Pick a class…')); all.forEach((s, i) => g.append(opt(String(i), s[0]))); g.value = W.ty64g >= 0 ? String(W.ty64g) : '';
  g.addEventListener('change', () => { W.ty64g = g.value === '' ? -1 : +g.value; W.body(); });
  add(W.row('Start from a class’s tyres', g, 'The tyres a class races on: its sizes, its compounds, its treads and its wheels.'));
  if (W.ty64g < 0 || !all[W.ty64g]) return;
  const L = all[W.ty64g][1], pre = el('select', { class: 'wsSel', 'aria-label': 'Start from a real tyre' }); pre.append(opt('', 'Pick one…'));
  L.forEach((p, i) => pre.append(opt(String(i), W.ty64g < TY64_SER.length ? `${p[0]} · ${ty61Dim(p[1])}${ty61AxStr(p[1]) === ty61AxStr(p[2]) ? '' : ' · ' + ty61Dim(p[2])}` : p[0])));
  pre.addEventListener('change', () => { const p = L[+pre.value]; if (!p || pre.value === '') return; const f = ty61Axle(ty61AxStr(p[1])), r = ty61Axle(ty61AxStr(p[2])); if (f && r) { W.ty61ax = ty61AxStr(f) === ty61AxStr(r) ? 2 : 0; W.set('tyd', ty61Code([f, r])); } });
  add(W.row('Its tyres', pre, 'Sets both axles to it; change anything after.'));
}
// (the rubbers' list, the classes' compounds under their classes)
function ty64RubSel(s, opt) {
  let grp = s, cur = '';
  for (const k in TY61_RUB) { const R = TY61_RUB[k], g = R.g || ''; if (g !== cur) { cur = g; grp = g ? el('optgroup', { label: I18N.text(g) }) : s; if (g) s.append(grp); } grp.append(opt(k, `${R.g ? R.cn : R.n} (${R.y})`)); }
}
// (the sheet's lines for a racing compound)
function ty64Rows(q, C, el2) {
  const R = TY61_RUB[q.rub] || {}, out = [], lv = v => v <= 0 ? 'none' : v < 0.35 ? 'slight' : v < 0.65 ? 'moderate' : 'marked';
  if (C.x64) out.push(el2('Graining when cold', lv(C.x64.gr)), el2('Blistering when overheated', lv(C.x64.bl)), el2('Grip falls away', `from ${Math.round(C.x64.cl * 100)}% worn`));
  if (R.warm != null) out.push(el2('Tyre warmers', R.warm ? `${R.warm}°C` : 'none'));
  return out;
}
// ==== ROUND 64: THE SINGLE-SEATER MEETS THINGS BY ITS OWN SHAPE ====
// Until now a tree, a post, a rock or another car met one box as wide as the car over its tyres from nose to tail (the
// air beside the nose and between the wheels struck things), and a wall met each wheel as a ball of the wheel's radius,
// 18 cm proud of the tyre's side. Now: its boxes are its own parts' - the tub with its sidepods, the cockpit's sides and
// engine cover, the nose, the engine and gearbox, each wing it has - and each wheel a box of its own (fm64Boxes); a wall
// meets each wheel as its tyre lies, half its width to the side and its radius fore and aft (fm64WheelBars). A blow on
// a wheel is that corner's (no dent in bodywork that is not there), and its open suspension gives way far sooner than a
// saloon's under its wing: the arms bend from 3 m/s, break by about 8 and the wheel is torn off past 8.5 (est.).
const FM64 = { ow: false };
function fm64Boxes(S, K, y0, boxes) {
  const Q = fm63P(S), M = fm63M(Q.wb), aF = S.wb * (1 - S.wf), dcg = (K.sp.rhF || 0) * S.wf + (K.sp.rhR || 0) * (1 - S.wf), Y = y => y0 + y + dcg, Zu = u => M(u) + aF, pods = Q.pods === 'full';
  const bx = (hw, ya, yb, ua, ub) => [-hw, Y(ya), Math.min(Zu(ua), Zu(ub)), hw, Y(yb), Math.max(Zu(ua), Zu(ub))];
  boxes.length = 0;
  boxes.push(bx(pods ? 0.7 : 0.42, 0.045, 0.58, -1.12, -2.55), bx(0.34, 0.5, Q.cover === 'airbox' ? 0.95 : 0.78, -1.25, Q.cover === 'none' ? -2.1 : -2.9), bx(0.2, 0.12, 0.5, 0.95, -1.12), bx(0.33, 0.05, 0.5, -2.55, -3.42));
  if (FM63_FW[Q.fw]) boxes.push(bx(Q.fws / 2, 0.04, 0.3, 0.9, 0.5));
  if (FM63_RW[Q.rw]) boxes.push(bx(Q.rws / 2, Math.max(0.3, Q.rwh - 0.35), Q.rwh, -3.1, -3.47));
  K.W.forEach((G, i) => { const T = G.lz > 0 ? Q.tyF : Q.tyR, R = T.D / 2, hw = T.W / 2, b = [G.lx - hw, y0, G.lz - R, G.lx + hw, y0 + 2 * R, G.lz + R]; b.cw = i; boxes.push(b); });
}
// (round 64: a single-seater's wheel torn off takes its upright and its brake with it; the wishbones, rods and shaft that
// held it are left on the car as broken stubs, each snapped at its own length. Put back when the wheel is.)
function fm64Torn(rig, M) {
  const own = M.own || rig, L = own.dv && own.dv.lost; let key = 0; if (L) for (let i = 0; i < 4; i++) if (L[i]) key |= 1 << i;
  if (key === (M.torn || 0)) return; M.torn = key;
  const fr = e => e && typeof e.f === 'string' && (e.f[0] === 'w' || e.f[0] === 's') ? +e.f[1] : -1, gone = i => i >= 0 && (key & (1 << i)) !== 0;
  for (const p of M.P) {
    if (p.a0) { p.a = p.a0; p.b = p.b0; p.a0 = p.b0 = null; } p.hid = false;
    if (p.t === 'tube' || p.t === 'cone' || p.t === 'coil') { const ia = fr(p.a), ib = fr(p.b);
      if (!gone(ia) && !gone(ib)) continue;
      if (p.t === 'coil' || (ia >= 0 && ib >= 0)) { p.hid = true; continue; }
      p.a0 = p.a; p.b0 = p.b; const t = 0.28 + 0.34 * ((p.o * 7919) % 97) / 97;
      if (gone(ib)) p.b = { m: [p.a, p.b], t }; else p.a = { m: [p.b, p.a], t }; }
    else if (typeof p.f === 'string' && gone(p.f[0] === 'w' || p.f[0] === 's' ? +p.f[1] : -1)) p.hid = true;
  }
}

function fm64WheelBars(c, S, M, bar) {
  const Q = fm63P(S), fl = Math.hypot(M[6], M[8]) || 1, fx = M[6] / fl, fz = M[8] / fl, D = c.dmg;
  for (let i = 0; i < 4; i++) { const wh = c.w[i]; if (!wh.C || (D && D.w && D.w[i] && D.w[i].off)) continue; const T = i < 2 ? Q.tyF : Q.tyR, R = T.D / 2, hw = Math.min(R, T.W / 2);
    for (const s of [-1, 0, 1]) { const px = wh.C[0] + s * (R - hw) * fx, pz = wh.C[2] + s * (R - hw) * fz; bar(px, wh.C[1], pz, hw, [px - c.x, wh.C[1] - c.yb, pz - c.z], null, i + 1); } }
}
