// Round 76, second pass: scenes for matching the body's sounds to the footage measured (results/r76b): the air inside
// from 36 to 270 km/h (as the ID.R's lap), knocks of free play alone, landings, a strut's top turned at a standstill,
// rough tarmac. Written at the game's 60 frames a second, as scenes76.js.
const fs = require('fs'), out = process.argv[2] || 'results/r76b/scenes';
const CARS = {
  wrc: { key: 'vireo_4t:0', seed: 0.8899, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.9, age: 0.2, strut: 1, race: 1, dF: 0.3, dR: 0.3, wing: 0.615, canard: 0, scoop: 1, mirror: 1, cyl: 4 },
  g4: { key: 'xebec_24v:0', seed: 0.8213, road: 0, fm: 0, cage: 1, trim: 0, guard: 1, flaps: 1, spare: 2, rose: 0.3, age: 0.6, strut: 0, race: 1, dF: 0.28, dR: 0.26, wing: 0, canard: 0, scoop: 0, mirror: 1, cyl: 6 },
  road: { key: 'palanquin_25d:0', seed: 0.5847, road: 1, fm: 0, cage: 0, trim: 1, guard: 0, flaps: 0, spare: 1, rose: 0, age: 0.5, strut: 1, race: 0, dF: 0.28, dR: 0.26, wing: 0, canard: 0, scoop: 0, mirror: 1, cyl: 4 } };
const W0 = (q) => [0, 1, 2, 3].map(i => Object.assign({ on: 1, s: 1, ld: 1, vr: 15, vs: 0.2, rho: 0.3, dv: 0, fl: 0, pan: i % 2 ? -0.35 : 0.35, gl: i % 2 ? 0.57 : 0.82, gr: i % 2 ? 0.82 : 0.57, ga: 1, bp: 0, bt: 300, dl: 0, fy: 0 }, typeof q === 'function' ? q(i) : q));
function scene(name, secs, base, frame, events) {
  const steps = []; for (let f = 0; f <= secs * 60; f++) { const t = f / 60, p = frame(t, f); steps.push({ t, p: f === 0 ? Object.assign({}, base, p, { w: p.w || base.w }) : p }); }
  fs.writeFileSync(out + '/' + name + '.json', JSON.stringify({ secs, seed: 4242, steps, events: events || [] }));
}
const B = (car, o) => Object.assign({ v: 15, view: 1, open: 0, carG: 1, rough: 0.05, shake: 0.3, scr: 0, scrK: 0, surf: 1, on: 1, wet: 0, b76s: CARS[car], b76: { tw: 0, ay: 0, rpm: 2500, thr: 0.3, run: 1, dmg: 0 } }, o || {});
const NOTYRE = 'd.tyre = function () {}; d.squealSnd = function () {};';
const NORAT = 'if (d.B76) d.B76.R.length = 0;';
// A1: inside, smooth tarmac, 10 -> 75 m/s over 16 s (36 to 270 km/h): everything; without the tyres; without the body
const vA = t => 10 + 65 * t / 16;
scene('air_in_all', 16, B('wrc', { v: 10, rough: 0.05, w: W0({ vr: 10 }) }), t => ({ v: vA(t), w: W0({ vr: vA(t) }) }));
scene('air_in_notyre', 16, B('wrc', { v: 10, rough: 0.05, w: W0({ vr: 10 }) }), t => ({ v: vA(t), w: W0({ vr: vA(t) }) }), [{ t: 0, js: NOTYRE }]);
scene('air_in_road', 16, B('road', { v: 10, rough: 0.05, w: W0({ vr: 10 }) }), t => ({ v: vA(t), w: W0({ vr: vA(t) }) }));
// K1: knocks of free play alone (the joints' modes; the rattles stopped so only the knock sounds), a road car and a WRC
for (const car of ['road', 'wrc']) scene('knock_' + car, 6, B(car, { v: 8, rough: 0, shake: 0, w: W0({ vr: 8 }) }), () => ({}),
  [{ t: 0, js: NOTYRE }, { t: 0.1, js: NORAT }].concat([1, 2, 3, 4, 5].map((t, k) => ({ t, js: 'd.B76.pend.push([0, "joint", ' + (k % 4) + ', ' + (0.4 + 0.15 * k) + ']);' }))));
// L1: landings (a crest at 25 m/s: 3, 5, 7 m/s down) and a blow to the floor, the car on gravel, inside, tyres on
scene('land_wrc', 9, B('wrc', { v: 25, surf: 2, rough: 0.3, shake: 1.5, w: W0({ s: 2, vr: 25 }) }), () => ({}),
  [{ t: 1.5, k: 'land', a: { v: 3, loose: true } }, { t: 3.5, k: 'land', a: { v: 5, loose: true } }, { t: 5.5, k: 'land', a: { v: 7, loose: true } }, { t: 7.5, k: 'impact', a: { kind: 'belly', v: 6, pan: 0, surf: 2, loose: true } }]);
scene('land_wrc_iso', 9, B('wrc', { v: 25, surf: 2, rough: 0.0, shake: 0, w: W0({ s: 2, vr: 25 }) }), () => ({}),
  [{ t: 0, js: NOTYRE }, { t: 1.5, k: 'land', a: { v: 3, loose: false } }, { t: 3.5, k: 'land', a: { v: 5, loose: false } }, { t: 5.5, k: 'land', a: { v: 7, loose: false } }, { t: 7.5, k: 'impact', a: { kind: 'belly', v: 6, pan: 0, surf: 1, loose: false } }]);
// S1: the steering turned to and fro at a standstill (0.2 m/s), a strut road car whose top bearings bind
scene('steer_road', 10, B('road', { v: 0.2, rough: 0, shake: 0, w: W0({ vr: 0.2 }) }), t => ({ w: W0(i => ({ vr: 0.2, dl: i < 2 ? 0.5 * Math.sin(2 * Math.PI * 0.25 * t) : 0 })) }), [{ t: 0, js: NOTYRE }, { t: 0.1, js: 'd.B76.bind = true;' }]);
// R1: rough tarmac at 20 m/s (a broken B-road), and smooth at 30 (inside, tyres off: the loose parts and knocks)
scene('rough_tar_wrc', 10, B('wrc', { v: 20, surf: 1, rough: 0.5, shake: 3, w: W0({ s: 1, vr: 20 }) }), (t, f) => ({ shake: 2 + 2 * Math.abs(Math.sin(f * 0.37)), w: W0(i => ({ s: 1, vr: 20, dv: 0.35 * Math.sin(2 * Math.PI * (8 + i) * t), ld: 1 + 0.2 * Math.sin(2 * Math.PI * (1.3 + 0.2 * i) * t) })) }), [{ t: 0, js: NOTYRE }]);
scene('rough_grv_wrc', 10, B('wrc', { v: 20, surf: 2, rough: 0.85, shake: 6, w: W0({ s: 2, vr: 20 }) }), (t, f) => ({ shake: 4 + 4 * Math.abs(Math.sin(f * 0.37)), w: W0(i => ({ s: 2, vr: 20, dv: 0.6 * Math.sin(2 * Math.PI * (9 + i) * t), ld: 1 + 0.3 * Math.sin(2 * Math.PI * (1.3 + 0.2 * i) * t) })) }), [{ t: 0, js: NOTYRE }]);
console.log('scenes written');
