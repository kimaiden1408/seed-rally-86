// ==== round 76: what a car's body is built of, for its own sounds (see Body76 in the chassis sound model) ====
// Kept on the car (S._b76). Its parts by its build (its class's kit, or the player's own build: the cage, the trim, the
// skid plate, the mud flaps, the spare wheels), its suspension's joints (the rally classes' arms on rose joints, the
// oldest cars' and the road cars' in rubber bushes; how worn, by the cars' age), a strut's top bearing, its brakes (race
// pads or road pads; the discs' size, see brakeHW), its aero parts (the wings' downforce area, dive planes, a roof
// scoop: see ae66Sheet), its mirrors and its engine's cylinders. seed: the car's own draw of the many small differences
// (which of its discs' modes its pads lock onto, its tyres' squeal pitch, its heat shield's pitch)
function r76Hash(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 100003) / 100003; }
function r76Body(S) {
  const key = (S.id || '') + ':' + (S.cuV || 0); if (S._b76 && S._b76.key === key) return S._b76;
  let B = null; try { B = S.cu || (typeof cuBare === 'function' && cuBody(S.id) ? cuBare(S).B : null); } catch (e) { B = null; }
  const cls = S.cls || 'A', fm = !!S.formula, road = cls === 'SP' && !fm, K = (typeof CU_KIT0 !== 'undefined' && (CU_KIT0[cls] || CU_KIT0.A)) || {}, b = B || K;
  let HW = null; try { HW = brakeHW(S); } catch (e) { HW = null; }
  const su = S.suspT || (typeof SUSP_TYPE !== 'undefined' && SUSP_TYPE[S.id]) || ['strut', 'strut'];
  let wing = 0, canard = 0, scoop = 0;
  try { const sh = ae66Sheet(S); for (const o of sh.C || []) { const nm = o.nm || o.src || ''; if (o.k === AE66_K.WG) wing += Math.abs(o.cl || 0); if (nm === 'x35Canards') canard = 1; if (nm === 'roofScoopAir' || nm === 'roofVent') scoop = 1; } } catch (e) { }
  const AGE = { G4: 0.6, B: 0.45, A: 0.35, F2: 0.3, WRC: 0.2, R2: 0.15, SP: 0.5 }, ROSE = { WRC: 0.9, R2: 0.8, F2: 0.7, B: 0.6, A: 0.5, G4: 0.3 };
  const CAGE = { none: 0, light: 1, lite: 1, full: 2, fia: 2 }, GUARD = { none: 0, light: 1, full: 2 };
  return S._b76 = { key, seed: r76Hash(S.id || ''), road: road ? 1 : 0, fm: fm ? 1 : 0, cage: fm ? 0 : CAGE[b.cage] != null ? CAGE[b.cage] : road ? 0 : 2, trim: b.trim === 'full' ? 1 : 0,
    guard: fm ? 0 : GUARD[b.guard] != null ? GUARD[b.guard] : road ? 0 : 2, flaps: fm ? 0 : b.flaps != null ? +b.flaps : road ? 0 : 1, spare: fm ? 0 : b.spare != null ? +b.spare : 1,
    rose: road ? 0 : ROSE[cls] != null ? ROSE[cls] : 0.5, age: AGE[cls] != null ? AGE[cls] : 0.35, strut: su[0] === 'strut' ? 1 : 0, race: HW || fm ? 1 : 0, dF: HW ? HW.F.d : 0.28, dR: HW ? HW.R.d : 0.26,
    wing: Math.min(2, wing), canard, scoop, mirror: fm ? 0 : 1, cyl: S.cyl || 4 };
}
// each frame: how the shell is being twisted (the diagonal of the four wheels' loads, over the car's weight), its lateral
// acceleration, the engine's speed and throttle (what shakes the heat shield) and how loose its damaged panels are
function r76Frame(c, S) {
  const m = S.mass || 1200, Fz = i => (c.w[i] && c.w[i].Fz) || 0, D = c.dmg && c.dmg.mode === 'real' ? c.dmg : null;
  return { tw: ((Fz(0) - Fz(1)) - (Fz(2) - Fz(3))) / (m * 9.81), ay: (c.ay || 0) / 9.81, rpm: c.rpm || 0, thr: c.lastThr || 0, run: !c.es || !c.es.run || c.es.run === 'run' ? 1 : 0,
    dmg: D ? clamp(((D.dents && D.dents.length) || 0) / 14 + (D.aero || 0) * 0.5, 0, 1) : 0 };
}
