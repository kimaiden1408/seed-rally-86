// (probes' own) a pack laid as the menu lays it, and a careful driver: holds vmax km/h, slows for bends to ay m/s2
// across; returns what the car met. o: { vmax, ay, tmax, from, to (points), each(c, T, i, t) }
const LAY75 = async (name) => { const K = rwPackIn(await rwGunzip(await (await fetch('real/' + name + '.json')).arrayBuffer())); COND.time = COND.time || 'midday'; const T = rwStageOf(K); rwUseStage(T); return T; };
const CAR75 = (T, id) => { const base = (id && CARS.find(s => s.id === id)) || CARS[0], env = { surface: T.surface, air: T.air != null ? T.air : 15, wet: T.wet || 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env); return S; };
const DRV75 = (T, S, o) => { o = o || {}; const P = T.pts, N = P.length, dt = 1 / 240, fin = o.to != null ? o.to : T.finishIdx, c = makeCar(S, T, o.from != null ? o.from : T.startIdx); c.dmg = newDamage('real'); initTyres(c, T, S, 0);
  const hits = [], was = dmgHit; dmgHit = function (cc, kind, x, yy, z, nx, ny, nz, dv) { if (cc === c) hits.push({ k: kind, dv: +(+dv).toFixed(1), i: Math.round(cc.hint) }); return was.apply(this, arguments); };
  const kap = i => { const a = P[Math.max(0, i - 4)], b = P[Math.min(N - 1, i + 4)]; return Math.abs(wrapAngle(b.h - a.h)) / (8 * STEP); };
  let t = 0, steer = 0, air = 0, frames = 0, ldMax = 0, jumps = 0, wasAir = false, airLong = 0, airNow = 0; const vmax = (o.vmax || 90) / 3.6, ay = o.ay || 2, i0 = c.hint | 0;
  try { for (; t < (o.tmax || 1500) && c.hint < fin; t += dt) { const i = c.hint | 0, spd0 = Math.hypot(c.u, c.v), k = Math.min(N - 1, i + Math.max(2, Math.round(spd0 * 0.3 / STEP))), q = P[k], want = Math.atan2(q.x - c.x, q.z - c.z), d = wrapAngle(want - c.psi);
      let vt = vmax; for (let j = i; j < Math.min(N - 1, i + 60); j += 3) { const kk = kap(j), dist = (j - i) * STEP; if (kk > 1e-4) vt = Math.min(vt, Math.sqrt(ay / kk + 2 * 3 * dist)); }
      const sp = Math.hypot(c.u, c.v); steer += (clamp(d * 3, -1, 1) - steer) * 0.5;
      stepCar(c, S, { steer, throttle: sp < vt ? clamp((vt - sp) * 0.6, 0, 1) : 0, brake: sp > vt + 1 ? clamp((sp - vt) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, {}); frames++;
      for (const w of c.w) { const v = Math.abs(w.Ld || 0); if (v > ldMax) ldMax = v; }
      if (!c.grounded) { air += dt; airNow += dt; if (!wasAir) jumps++; } else { if (airNow > airLong) airLong = airNow; airNow = 0; } wasAir = !c.grounded;
      if (o.each && frames % 24 === 0) o.each(c, T, i, t); if (c.dmg && c.dmg.dead) break; } } finally { dmgHit = was; }
  return { c, done: c.hint >= fin, t: +t.toFixed(1), km: +((Math.min(c.hint, fin) - i0) * STEP / 1000).toFixed(2), air: +air.toFixed(2), jumps, airLong: +airLong.toFixed(2), hits: hits.length, hard: hits.filter(h => h.dv >= 4).slice(0, 5), dead: c.dmg.dead || null, tyres: c.tyre.map(q => +q.T.toFixed(1)), ldMax: +ldMax.toFixed(2) }; };
