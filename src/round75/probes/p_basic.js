// a gravel stage driven 40 s by fixed inputs: what the tyres swept, the tyres' temperatures, the road's
const out = {};
for (const [name, wx, time, hour] of [['midday clear', 'clear', 'midday', 12.5], ['night clear', 'clear', 'night', 23], ['midday overcast', 'overcast', 'midday', 12.5]]) {
  for (const on of [false, true]) { RT75.on = on; GS75.on = on;
    const T0 = generateStage('1'), Rg = REGIONS[T0.type.id] || REGIONS.fast, T = dressRoad(T0, { time, wx, wet: 0 }, Rg, hour), env = { surface: T.surface, air: T.air, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(CARS[0], setupRec(CARS[0], env), env), c = makeCar(S, T, T.startIdx), dt = 1 / 240;
    initTyres(c, T, S);
    let seed = 12345; const rnd = Math.random; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    try { for (let k = 0; k < 240 * 40; k++) { const P = T.pts[Math.min(T.pts.length - 1, (c.hint | 0) + 8)], want = Math.atan2(P.x - c.x, P.z - c.z), d = wrapAngle(want - c.psi); stepCar(c, S, { steer: clamp(-d * 2, -1, 1), throttle: 0.7, brake: 0, handbrake: false, auto: true }, dt, T, {}); } } finally { Math.random = rnd; }
    out[name + (on ? ' on' : ' off')] = { surf: T.surface, air: +T.air.toFixed(1), road: T.rt75 ? +r75RoadT(T, c.hint | 0).toFixed(1) : null, roadOpen: T.rt75 ? +(T.rt75.air + 0.7 * T.rt75.sun + T.rt75.sky).toFixed(1) : null, tyres: c.tyre.map(t => +t.T.toFixed(1)), swept: T.lay.sw75 ? T.lay.sw75.size : 0, dist: Math.round(c.hint * 2), u: +c.u.toFixed(2) }; } }
RT75.on = true; GS75.on = true; return out;
