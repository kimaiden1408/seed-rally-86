// ==== ROUND 65: AIR-COOLED ENGINES COOLED AS THEY ARE BUILT; FUMES WHERE THEY COME FROM ====
// An air-cooled engine has no water: a fan driven from the crankshaft blows air through a housing over the finned
// cylinders and heads and through an oil cooler, and the oil (which carries much of the heat) is what its gauge reads.
// The fan's air is in proportion to the engine's speed (it turns at a fixed ratio to the crank: the fan law), so it
// cools most flat out and least lugging in a high gear; a car's speed adds little to it (the intake sits in the
// housing). A 911's oil also goes, once warm, through a cooler in the nose in the car's own airstream; a Volkswagen's
// cooler sits in the fan's air inside the housing, whose thermostatic flaps hold the air back until the engine is warm;
// a 911's oil thermostat sends its oil through the cooler on the engine only once it is warm.
// Each is set from what its maker published:
//   p911: the 911's fan, 1,390 litres a second at 6,100 rpm (the 2.0-litre 911 S's workshop manual; the SC's smaller
//     226 mm fan 1,380, the 930's 1,500); from the 1969 S on, the oil through the engine's own cooler in the fan's air
//     once past 83 °C, and on to a cooler in the nose, in the car's own airstream, once past 87 °C (the 993's manual:
//     83 °C) - each fully open some 12 °C on, est.; with its thermostat shut, the fins alone: 45% of the fan path, est.;
//     a rally car's front cooler 0.07 m2 est. (the Group B car's 0.08 m2 est.), a third of the car's speed through it est.;
//   vw1: the Type 1's fan, 20 cubic feet (566 litres) a second at 4,000 rpm (the 1300-1600 engines without the
//     'doghouse' cooler), its cooler inside the housing (where a Formula Vee must keep it), the flaps opening from 65 to
//     80 °C est. (shut, 30% of the air);
//   any other air-cooled engine built in the Workshop: a fan of 10.5 litres a second for each kW at the revs of its
//     most power (the 2.0-litre 911 S's fan gives about 12, a 993's about 5, the 917's flat-12 about 5: 2,400 litres a
//     second for 630 hp), a front cooler where it is given one (0.35 cm2 for each kW of core, est.).
// How near the fins bring the air to the engine's heat (their transfer units, falling as the air through them rises,
// to the -0.3 power: their film coefficient goes as the flow to the 0.7) is set for each engine so that held flat out
// at 150 km/h on a 25 °C day its oil settles at 110 °C: the hard-driving figure owners and racers of these cars give.
// An air-cooled engine's limits are its oil's, as they give them: a 911 about 90 °C on the road, 110-120 °C on a track,
// time to ease off at 121 °C, 125-130 °C too hot - so warm from 115 °C, hot from 121 °C, overheating from 125 °C,
// losing power from 128 °C and wearing from 132 °C; a Volkswagen 90 °C best, up to 120 °C, critical beyond - so warm
// from 110 °C, hot from 116 °C, overheating from 120 °C, losing power from 124 °C and wearing from 128 °C (a
// water-cooled engine's are as they were).
const COOL65_TL = { water: { air: false, hot: 112, cool: 104, derate: 112, wear: 118, hud: [100, 104, 115], lab: [105, 115] },
  air: { air: true, hot: 125, cool: 115, derate: 128, wear: 132, fume: 128, hud: [115, 121, 128], lab: [121, 128] },
  vw: { air: true, hot: 120, cool: 110, derate: 124, wear: 128, fume: 124, hud: [110, 116, 124], lab: [116, 124] } };
const COOL65_FAN = { p911: { V: 1.39, n: 6100, kind: 'axial', blades: 11, d: 0.245, ot: [87, 99], flap: [83, 95, 0.45], T0: 110 },
  vw1: { V: 0.566, n: 4000, kind: 'radial', blades: 16, d: 0.225, flap: [65, 80, 0.3], shroud: 1, T0: 110, tl: 'vw' } };
const COOL65_CAR = { ketch_30: { fan: 'p911', oc: 0.07 }, tasman_6r: { fan: 'p911', oc: 0.08 } };
// (kh: how much further above the air the heads and fins run than the oil does - about 175 °C heads with 110 °C oil on a
// 25 °C day, est. - so the fan's air leaves them hotter than the oil is)
const COOL65_REF = { v: 150 / 3.6, Ta: 25, rho: 1.225 * 288.15 / 298.15, ocN: 0.9, ocK: 0.3, kh: 1.7 };
// (at engLayout: the engine's limits, and an air-cooled engine's fan and coolers - E.ac - set to its maker's figures)
function cool65Prep(S, L, E) {
  E.tl = E.cool === 'air' ? COOL65_TL.air : COOL65_TL.water; if (E.cool !== 'air') return;
  // (its most power and the revs it comes at; the heat is the engine's whole work, its own friction's too: the torque the
  // game burns, engineTorque times throttleShare, before the friction is taken off)
  let pk = 0, npk = S.redline || 6000, pkG = 0; for (let r = 1000; r <= (S.redline || 7000) + 1; r += 100) { const p = engineTorque(S, r, 1) * r * Math.PI / 30; if (p > pk) { pk = p; npk = r; pkG = p * throttleShare(S, r, 1); } }
  const kw = Math.max(5, pk / 1000), own = COOL65_CAR[S.id], kind = own ? own.fan : L.layout === 'flat' && L.cyl === 6 ? 'p911' : L.layout === 'flat' && L.cyl === 4 && (L.litres || E.litres) <= 2.1 ? 'vw1' : null;
  const F = kind ? COOL65_FAN[kind] : { V: 0.0105 * kw * 4000 / npk, n: 4000, kind: 'axial', blades: 0, d: 0, ot: [83, 95], flap: [75, 88, 0.4], T0: 110 };
  const ocA = own ? own.oc : kind === 'vw1' ? (L.oilc ? 0.00035 * kw : 0) : L.oilc ? 0.00035 * kw : kind === 'p911' ? 0.06 : 0;
  const A = { kind: kind || 'own', fanKind: F.kind, blades: F.blades, d: F.d, V: F.V, n: F.n, ram: 0, flap: F.flap || null, shroud: !!F.shroud, ot: F.ot || [83, 95], T0: F.T0, oc: null, N: 1, m0: 1 };
  const R = COOL65_REF, rho = R.rho;
  if (ocA > 0) { const m0 = rho * 27.8 * ocA * R.ocK; A.oc = [ocA, R.ocK, R.ocN, m0]; }
  // (the fins' transfer units: what leaves the oil at 110 °C holding the heat of full power at 150 km/h)
  const Qin = 3000 + (E.turbo ? 0.75 : 0.85) * pkG, mf = rho * A.V * npk / A.n, mo = A.oc ? rho * R.v * A.oc[0] * A.oc[1] : 0;
  const Go = mo > 0 ? mo * 1005 * (1 - Math.exp(-A.oc[2] * Math.pow(mo / A.oc[3], -0.3))) : 0, need = Qin / (A.T0 - R.Ta) - 40 - Go;
  const eps = clamp(need / Math.max(1e-6, R.kh * mf * 1005), 0.1, 0.97); A.N = -Math.log(1 - eps); A.m0 = mf; A.npk = npk; A.Pk = pk; A.PkG = pkG;
  E.ac = A; E.tl = Object.assign({}, COOL65_TL[F.tl || 'air'], { shroud: A.shroud });
}
// the heat an air-cooled engine sheds each second (W): through its fins and housing's cooler by the fan's air (held
// back by the flaps while cold), through a front cooler in the car's airstream once its thermostat opens, off the
// engine itself, and to water splashed on it or the cooler (as before). Also keeps es.cAir: the fan's air (m3/s)
function cool65Out(E, es, c, T, D, v, Ta, Tw, subRadF, wetRad, expHot) {
  const A = E.ac, Tc = es.Tc, rho = 1.225 * (typeof paAt === 'function' ? paAt(T, c.y) : 1) * 288.15 / (Ta + 273.15), keep = D ? D.cool : 1;
  const vf = Math.max(0, c.rpm || 0) / A.n * A.V, mf = rho * (vf + A.ram * v), Gf = mf > 1e-5 ? COOL65_REF.kh * mf * 1005 * (1 - Math.exp(-A.N * Math.pow(mf / A.m0, -0.3))) : 0;
  const mo = A.oc ? rho * v * A.oc[0] * A.oc[1] : 0, Go = mo > 1e-5 ? mo * 1005 * (1 - Math.exp(-A.oc[2] * Math.pow(mo / A.oc[3], -0.3))) : 0;
  const flap = A.flap ? A.flap[2] + (1 - A.flap[2]) * smooth(A.flap[0], A.flap[1], Tc) : 1, thO = A.oc ? smooth(A.ot[0], A.ot[1], Tc) : 0, holed = D ? 1 - 0.55 * D.rad : 1;
  es.cAir = vf; es.cOc = rho > 0 ? mo / rho : 0;
  return flap * Gf * keep * (A.shroud ? holed : 1) * (Tc - Ta) + thO * Go * keep * holed * (1 - subRadF) * (Tc - Ta)
    + flap * E.UAw * wetRad * (Tc - Tw) * 0.3 + 40 * (Tc - Ta) + 1500 * expHot * Math.max(0, Tc - Tw);
}
// how hard a car's cooling smokes or steams (as the damage has it, D): a radiator's steam as before; an air-cooled
// engine's oil smoke off its heads once the oil is past its limit, and from a cooler in its fan housing that is holed
function cool65Fume(D) {
  const L = D && D.tl; if (!L || !L.air) return clamp(D.rad * 1.5 + (D.temp - 105) / 20, 0, 2.2);
  return clamp((D.temp - L.fume) / 12 + (L.shroud ? D.rad * 0.9 : 0), 0, 1.6);
}
// a puff of it, from where it comes out (in the body's frame, M its matrix; heights over the road): a radiator's steam
// out of the vents over it - a single-seater's out of the tops of its sidepods, either side, or its nose where it has
// none; an air-cooled engine's blue-grey oil smoke where its fan's air leaves it - out under the back of the engine,
// as the air that came in through the grille over it goes down past the cylinders and out under the car (most of it),
// and seeping up through the grille itself
const OIL65C = new THREE.Color('#78808b');
function cool65Puff(S, M, vx, vz, P) {
  const E = engLayout(S); let x, y, z;
  if (E.cool === 'air') { const e = M.elements;
    // (out under the back of the engine, where its fan's air leaves the car, blown back and out and then rising; and
    // some of it up through the grille over it)
    for (let n = 0; n < 2; n++) { const dn = n === 0 || Math.random() < 0.4;
      x = (Math.random() - 0.5) * (dn ? 1.1 : 0.7); y = dn ? 0.2 + 0.12 * Math.random() : E.bay[1] + 0.35; z = dn ? E.bay[0] - 0.55 - 0.3 * Math.random() : E.bay[0] + (Math.random() - 0.5) * 0.5;
      P.set(x, y, z).applyMatrix4(M); const ol = dn ? x * 1.2 + (Math.random() - 0.5) * 0.4 : (Math.random() - 0.5) * 0.4, ob = dn ? 0.8 + 0.8 * Math.random() : 0;
      Particles.spawn(P.x, P.y, P.z, vx * 0.7 + e[0] * ol - e[8] * ob, (dn ? 0.3 : 0.55) + Math.random() * 0.5, vz * 0.7 + e[2] * ol - e[10] * ob, OIL65C, 0.65 + Math.random() * 0.5, 2.2, 0, 0.6); }
    return; }
  if (S.formula && typeof fm63P === 'function') { const Q = fm63P(S), Mz = fm63M(Q.wb), aF = S.wb * (1 - S.wf);
    if (Q.pods === 'full') { x = (Math.random() < 0.5 ? -1 : 1) * (0.42 + 0.22 * Math.random()); y = 0.56; z = Mz(-2.25 + 0.45 * Math.random()) + aF; }
    else { x = (Math.random() - 0.5) * 0.3; y = 0.42; z = Mz(0.45) + aF; } }
  else { x = (Math.random() - 0.5) * 0.6; y = Math.max(0.6, E.rad[2] + 0.1); z = E.rad[0] + (Math.random() - 0.5) * 0.2; }
  P.set(x, y, z).applyMatrix4(M);
  Particles.spawn(P.x, P.y, P.z, vx * 0.7 + (Math.random() - 0.5), 0.8 + Math.random(), vz * 0.7 + (Math.random() - 0.5), STEAMC, 0.7 + Math.random() * 0.5, 1.4, 0, 0.4);
}
// ==== ROUND 65: NO GROUND THROUGH A BRIDGE'S DECK; NOTHING STANDING IN A TUNNEL ====
// Under a real course's bridge the ground is the map's (its heights), and where the map's ground under a short bridge is
// as high as the road (a small stream's banks, smoothed in the heights) it stood up through the deck: a band of grass
// across the road. Under the deck and its parapets the ground is now kept at least 0.35 m below the deck's underside,
// rising beside it no steeper than 0.9 in 1 to the map's ground.
function rwDeckClear65(T, p, L, y) {
  const f = p.fi != null && p.fi >= 0 ? T.feats[p.fi] : null; if (!f || f.type !== 'bridge' || !f.rw) return y;
  const under = p.y - (f.depth || 1.1) - 0.35, edge = p.w / 2 + 0.85; return Math.min(y, L <= edge ? under : under + (L - edge) * 0.9);
}
// (a point inside a real tunnel's tube, as a person or the crowd would stand: not a place to stand)
function rwInTube65(T, x, z) { return !!(T && T.rwTun && rwTunFloor(T, x, z) !== null); }
