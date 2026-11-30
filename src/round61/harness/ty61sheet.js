// Round 61: the tyres a build can design, worked out as the game works them out - each real tyre the Workshop offers
// to start from, its data sheet (size, mass, rated load, stiffnesses, rolling resistance) and its grip on a level road
// (the brush at its nominal load, the most held across up to 25 degrees of slip at 20 m/s), set against the published
// figures it is checked by; and the game's own rally tyres against the designs that copy them.
// node harness/ty61sheet.js [PAGE] [out.json]
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.argv[2] || 'work/site61/index.html', { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof ty61Sheet === 'function' && typeof TYRE_C !== 'undefined' && typeof CARS !== 'undefined' && CARS.length > 5, { timeout: 180000 });
  const R = await H.page.evaluate(() => {
    const out = { presets: [], checks: [], rally: [] }, r2 = v => Math.round(v * 100) / 100, r1 = v => Math.round(v * 10) / 10;
    const sheetOf = d => { const C = ty61Comp(d), S = ty61Sheet(d, C), c = ty61Corner(d); return { C, S, c }; };
    // (its rated load at a pressure (bar), by the same formula as the sheet's)
    const loadAt = (d, p) => { const K = TY61_CON[d.con], A = clamp(d.AR / 100, 0.2, 1.1), Sd = (0.34848 + 0.6497 * A) * d.W; return K.K * 6.67e-5 * Math.sqrt(p * 100) * Math.pow(Sd, 1.39) * (d.rim * 25.4 + Sd); };
    for (const P of TY61_PRE) { const ax = [P[1], P[2] || P[1]].map(a => ty61Axle(ty61AxStr(a)));
      out.presets.push({ name: P[0], axles: ax.map(d => { const { C, S, c } = sheetOf(d); return { code: ty61AxStr(d), dim: S.dim, Dmm: Math.round(S.D * 1000), secMm: Math.round(S.sec * 1000), twMm: Math.round(S.tw * 1000),
        tyreKg: r2(S.mass), rimKg: r2(S.mRim), I: r2(S.I), pD: S.pD, LIkg: Math.round(S.LI / 9.81), Fz0: Math.round(S.Fz0), kz: Math.round(S.kz / 1000), clat: Math.round(S.clat / 1000), clong: Math.round(S.clong / 1000),
          crr: Math.round(S.crr * 10000) / 10000, CyNdeg: Math.round(c.Cy), pkDeg: c.pk, CyPerFz: r2(c.Cy / S.Fz0 * 57.3), Topt: C.Topt, win: C.win, wear: r2(C.wear), lifeVsTarmac: r2(S.vol / TY61_VREF / C.wear * TYRE_C.tS.wear),
          mu: { tarmac: r2(ty61Peak(d, 'tarmac', 0)), wet: r2(ty61Peak(d, 'tarmac', 1)), gravel: r2(ty61Peak(d, 'gravel', 0)), snow: r2(ty61Peak(d, 'snow', 0)), ice: r2(ty61Peak(d, 'ice', 0)) } }; }) }); }
    // ---- against published figures ----
    const A = (...a) => ty61Axle(a.join(','));
    const chk = (what, got, want, src, tol) => out.checks.push({ what, got, want, src, ok: tol == null ? null : Math.abs(got - want) <= tol * Math.abs(want) });
    { const f = sheetOf(A('race', 305, 56, 13, 12, 'slick', 3.5, 'slkM', 'forgedmg')).S, r = sheetOf(A('race', 405, 42, 13, 13.75, 'slick', 3.5, 'slkM', 'forgedmg')).S;
      chk('F1 2017-21 front tyre mass, kg (fitted)', r2(f.mass), 9.5, 'motorsport.com: 9.5 kg front, 11.5 kg rear without rims', 0.05); chk('F1 2017-21 rear tyre mass, kg (fitted)', r2(r.mass), 11.5, 'same', 0.05);
      chk('F1 2017-21 diameter, mm', Math.round(f.D * 1000), 670, 'formula1.com: 305/670-13, 405/670-13', 0.01); }
    { const f = sheetOf(A('race', 305, 43, 18, 12, 'slick', 3.5, 'slkM', 'forgedmg')).S, r = sheetOf(A('race', 405, 32, 18, 13.75, 'slick', 3.5, 'slkM', 'forgedmg')).S;
      chk('F1 2022 front tyre and rim, kg (+ about 1 kg of cover and sensors not modelled)', r2(f.mass + f.mRim), 17, 'Pirelli (Isola): 18 kg front with rim, cover and sensors', 0.12);
      chk('F1 2022 rear tyre and rim, kg (same)', r2(r.mass + r.mRim), 20, 'Pirelli: 21 kg rear', 0.12); chk('F1 2022 diameter, mm', Math.round(f.D * 1000), 720, 'Pirelli: 720 mm', 0.01); }
    { const c = sheetOf(A('radS', 295, 30, 18, 10.5, 'tarmac', 6, 'semi', 'forged')).S; chk('295/30 R18 track tyre mass, kg (fitted)', r2(c.mass), 11.3, 'Tire Rack via Rennlist: Michelin Sport Cup 295/30-18 25 lb', 0.08); }
    { const d = A('hpcord', 90, 100, 23, 2, 'nonskid', 8, 'natB', 'wood'); chk('30 x 3½ clincher rated load at 65 psi, lb', Math.round(loadAt(d, 65 / 14.504) * 2.2046), 800, 'Coker Tire: 800 lb at 65 psi', 0.08);
      chk('30 x 3½ overall diameter, in', r1(sheetOf(d).S.D / 0.0254), 30, 'Coker Tire: 30 in', 0.02); }
    { const d = A('balloon', 114, 105, 21, 2.75, 'nonskid', 9.5, 'natB', 'wire'); chk('4.50-21 balloon rated load at 32 psi, lb', Math.round(loadAt(d, 32 / 14.504) * 2.2046), 855, 'Coker Tire (Goodyear All-Weather 4.50-21): 855 lb at 32 psi', 0.12);
      chk('4.50-21 overall diameter, in', r1(sheetOf(d).S.D / 0.0254), 30.42, 'Coker Tire: 30.42 in', 0.02); }
    { const d = A('balloon', 152, 105, 16, 4, 'nonskid', 9.5, 'natB', 'steel'); chk('6.00-16 rated load at 32 psi, lb', Math.round(loadAt(d, 32 / 14.504) * 2.2046), 1400, 'Coker Tire (Firestone 6.00-16): 1,400 lb at 32 psi', 0.15);
      chk('6.00-16 overall diameter, in', r1(sheetOf(d).S.D / 0.0254), 28.56, 'Coker Tire: 28.56 in', 0.02); }
    { const d = A('radS', 205, 55, 16, 6.5, 'allS', 8.5, 'allS', 'steel'); chk('205/55 R16 rated load at 2.5 bar, kg', Math.round(loadAt(d, 2.5)), 615, 'ETRTO load index 91: 615 kg', 0.06); }
    { const d = A('radS', 205, 65, 15, 6, 'road', 8, 'road', 'steel'); chk('205/65 R15 rated load at 2.5 bar, kg', Math.round(loadAt(d, 2.5)), 670, 'ETRTO load index 94: 670 kg', 0.06); }
    { const a = A('xply', 205, 68, 15, 4, 'rib', 7, 'race60', 'castmg'), b = A('xply', 240, 68, 15, 5.5, 'rib', 7, 'race60', 'castmg');
      chk('Dunlop 5.50L15 diameter, mm', Math.round(sheetOf(a).S.D * 1000), 659, 'Dunlop racing sizes: 659 mm', 0.02); chk('Dunlop 6.50L15 diameter, mm', Math.round(sheetOf(b).S.D * 1000), 706, 'Dunlop: 706 mm', 0.02); }
    { const a = A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), b = A('race', 310, 41, 18, 13, 'slick', 4, 'slkM', 'forged');
      chk('GT3 30/68-18 diameter, mm', Math.round(sheetOf(a).S.D * 1000), 680, 'Michelin: 680 mm', 0.01); chk('GT3 31/71-18 diameter, mm', Math.round(sheetOf(b).S.D * 1000), 710, 'Michelin: 710 mm', 0.01); }
    // (a radial against a crossply of the same size, rubber and tread: rolling resistance, cornering stiffness, tread life)
    { const rad = A('radS', 185, 70, 14, 5.5, 'road', 8, 'syn', 'steel'), bias = A('xply', 185, 70, 14, 5.5, 'road', 8, 'syn', 'steel'), R = sheetOf(rad), B = sheetOf(bias);
      chk('crossply against radial: rolling resistance, radial as a share of the crossply', r2(R.S.crr / B.S.crr), 0.74, 'SAE 800087: radial 12-60% lower; Wong: a radial dissipates as little as 60% of a crossply', 0.35);
      chk('radial against crossply: cornering stiffness at nominal load (ratio)', r2(R.c.Cy / B.c.Cy), 1.3, 'HSRI: radials corner with clearly smaller equivalent slip angles (ratio is this model\'s, not published)', null);
      chk('radial against crossply: tread life (ratio)', r2((R.S.lifeK / R.C.wear) / (B.S.lifeK / B.C.wear)), 2, 'Wong: a radial lasts up to twice a crossply', 0.05); }
    // (grip by era, on dry tarmac: the period's racing tyre against the published figures)
    { const pk = d => r2(ty61Peak(d, 'tarmac', 0));
      chk('late-1950s racing tyre (5.50-16 crossply, natural rubber), peak grip', pk(A('xply', 140, 95, 16, 4, 'rib', 8, 'race30', 'wirea')), 0.95, 'Motor Sport: F1 tyres of the late 1950s 0.9-1.0', 0.06);
      chk('1962-68 racing tyre (5.50L15 crossply, synthetic), peak grip', pk(A('xply', 205, 68, 15, 4, 'rib', 7, 'race60', 'castmg')), 1.15, 'Motor Sport: 1.15 by 1968', 0.06);
      chk('1940s road tyre (6.00-16 balloon, natural rubber), peak grip', pk(A('balloon', 152, 105, 16, 4, 'nonskid', 9.5, 'natB', 'steel')), 0.85, 'Highway Research Board 1946-47: 0.79 g stopping on dry concrete (a vehicle, so below its tyres\' peak)', 0.12); }
    // (grip against load, a slick at 900, 1350 and 1800 lbf (4.0, 6.0, 8.0 kN), against its grip at 900: Milliken's racing tyre)
    { const d = A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), C = ty61Comp(d), S = ty61Sheet(d, C), TB = tyreBuildOf(C, S.W, { Fz0: S.Fz0 }, S), MX = { n: 1, k: ['tarmac'], w: [1], wet: 0, pool: 0 };
      const at = Fz => { const P = Object.assign({}, TP); tyreSurf(P, TB, C.fam, MX, C.wet, 1, 1, 1, 0, 0); P.Fz = Fz; P.w = 0; tyreStiff(TB, Fz, S.pD, S.pD, S.R0, S.kz, TB.Topt, 0, P); tyreLevels(P, TB, C.mu, 1, S.R0);
        let best = 0; for (let g = 1; g <= 25; g++) { const al = g * Math.PI / 180; P.vx = 20 * Math.cos(al); P.vy = 20 * Math.sin(al); P.slipV = 0; P.R = S.R0; P.sx = 0; P.sy = Math.tan(al); tyreForce(P); best = Math.max(best, -(P.fy + P.py) / Fz); } return best; };
      const a = at(4003), b = at(6005), c = at(8007); chk('slick grip at 1350 lbf against 900 lbf', r2(b / a), r2(1.08 / 1.10), 'Milliken, Race Car Vehicle Dynamics fig. 2.9: 1.10, 1.08, 0.97', 0.06); chk('slick grip at 1800 lbf against 900 lbf', r2(c / a), r2(0.97 / 1.10), 'same', 0.06); }
    // ---- the game's own rally tyres against the designs that copy them ----
    const S = CARS.find(c => c.cls === 'R2') || CARS.find(c => c.cls === 'WRC');
    for (const [k, d] of [['gS', A('rally', 205, 65, 15, 7, 'gravel', 13, 'rallyS', 'forged')], ['tS', A('rally', 235, 40, 18, 8, 'tarmac', 7, 'rallyS', 'forged')], ['sn', A('rally', 205, 65, 15, 7, 'snow', 14, 'rallyS', 'forged')]]) {
      const g = tyreSheet(S, k, 0), C0 = tyreCompound(S, k), y = sheetOf(d), refPk = s => { const T0 = TYRE_C[k]; return r2(tyreRefPeak(T0.fam, s)); };
      out.rally.push({ car: S.id, compound: k, game: { dim: g.dim, D: Math.round(g.D * 1000), mass: r2(g.mass), kz: Math.round(g.kz / 1000), crr: g.crr, mu: C0.mu, Topt: C0.Topt, wear: C0.wear, wet: C0.wet },
        design: { dim: y.S.dim, D: Math.round(y.S.D * 1000), mass: r2(y.S.mass), kz: Math.round(y.S.kz / 1000), crr: y.S.crr, mu: r2(y.C.mu), Topt: y.C.Topt, wear: r2(y.C.wear), wet: r2(y.C.wet), life: r2(y.S.lifeK),
          pk: { tarmac: r2(ty61Peak(d, 'tarmac', 0)), gravel: r2(ty61Peak(d, 'gravel', 0)), snow: r2(ty61Peak(d, 'snow', 0)) } }, gameRefPeak: { tarmac: refPk('tarmac'), gravel: refPk('gravel'), snow: refPk('snow') } }); }
    return out;
  });
  R.errors = H.errors; await H.close();
  const o = process.argv[3]; if (o) fs.writeFileSync(o, JSON.stringify(R, null, 1));
  for (const c of R.checks) console.log((c.ok == null ? '  ·' : c.ok ? ' ok' : ' NO') + ' ' + c.what + ': ' + c.got + ' (published/expected ' + c.want + ') — ' + c.src);
  for (const p of R.presets) { console.log('\n' + p.name); for (const a of p.axles) console.log(`  ${a.dim} ${a.Dmm} mm, sec ${a.secMm}, tread ${a.twMm}; tyre ${a.tyreKg} kg, wheel ${a.rimKg} kg; ${a.pD} bar, rated ${a.LIkg} kg, Fz0 ${a.Fz0} N; kz ${a.kz} kN/m; Cy ${a.CyNdeg} N/deg (${a.CyPerFz}/rad per Fz0), peak at ${a.pkDeg} deg; crr ${a.crr}; window ${a.Topt}±${a.win}; life ${a.lifeVsTarmac}x; mu dry ${a.mu.tarmac} wet ${a.mu.wet} gravel ${a.mu.gravel} snow ${a.mu.snow} ice ${a.mu.ice}`); }
  console.log('\nrally tyres, game against design:'); for (const r of R.rally) console.log(JSON.stringify(r));
  console.log('page errors:', R.errors.length, R.errors.slice(0, 3));
})().catch(e => { console.error(e); process.exit(1); });
