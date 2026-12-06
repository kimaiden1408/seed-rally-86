// each mapped surface under the brakes: Silverstone's straightest 300 m given that surface, the car run up to 110 km/h
// before it and braked hard on it, dry and soaked: the mean deceleration from where it brakes to rest
const out = []; let best = -1;
for (const wet of [0, 1]) for (const [kind, base] of [['(asphalt)', 'tarmac'], ['chipseal', 'tarmac'], ['(game concrete)', 'concrete'], ['concrete', 'concrete'], ['(setts)', 'stone'], ['paving_stones', 'stone'], ['cobblestone', 'stone'], ['unhewn_cobblestone', 'stone'], ['metal', 'tarmac'], ['wood', 'tarmac']]) {
  const T = await LAY75('silverstone'), P = T.pts, K = S75[kind] || null; dressRoad(T, { time: 'midday', wx: wet ? 'rain' : 'clear', wet }, regionOf(T), 12.5);
  if (best < 0) { let bk = 1e9; for (let i = 300; i < (T.rwLoopM || T.finishIdx) - 300; i += 5) { let k = 0; for (let j = i - 120; j < i + 150; j++) k += Math.abs(wrapAngle(P[j + 1].h - P[j].h)); if (k < bk) { bk = k; best = i; } } }
  for (let i = best - 5; i < best + 150; i++) { P[i].surf = base; P[i].s75 = K || undefined; } T.s75 = true;
  const S = CAR75(T), c = makeCar(S, T, best - 120); initTyres(c, T, S, 0); const dt = 1 / 240; let steer = 0, v0 = 0, x0 = 0, z0 = 0, braking = false, t = 0;
  for (; t < 60; t += dt) { const i = c.hint | 0, q = P[Math.min(P.length - 1, i + 10)], d = wrapAngle(Math.atan2(q.x - c.x, q.z - c.z) - c.psi); steer += (clamp(d * 2, -1, 1) - steer) * 0.3; const sp = Math.hypot(c.u, c.v);
    if (!braking && c.hint >= best + 5) { braking = true; v0 = sp; x0 = c.x; z0 = c.z; }
    stepCar(c, S, { steer, throttle: braking ? 0 : sp < 30 ? 0.8 : 0.1, brake: braking ? 1 : 0, handbrake: false, auto: true }, dt, T, {}); if (braking && Math.hypot(c.u, c.v) < 0.5) break; }
  const dist = Math.hypot(c.x - x0, c.z - z0); out.push(`${wet ? 'wet' : 'dry'} ${kind}: from ${(v0 * 3.6).toFixed(0)} km/h in ${dist.toFixed(1)} m, ${(v0 * v0 / (2 * dist) / 9.81).toFixed(2)} g (on ${c.w[0].surf}/${c.w[2].surf})`); }
return out.join('\n');
