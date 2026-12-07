// Round 76: test scenes for the body's sounds, written at the game's 60 frames a second
const fs = require('fs'), out = process.argv[2] || 'results/r76/scenes';
const CARS = { // as r76Body makes them (harness/body76.js)
  wrc: { key: 'vireo_4t:0', seed: 0.8899, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.9, age: 0.2, strut: 1, race: 1, dF: 0.3, dR: 0.3, wing: 0.615, canard: 0, scoop: 1, mirror: 1, cyl: 4 },
  g4: { key: 'xebec_24v:0', seed: 0.8213, road: 0, fm: 0, cage: 1, trim: 0, guard: 1, flaps: 1, spare: 2, rose: 0.3, age: 0.6, strut: 0, race: 1, dF: 0.28, dR: 0.26, wing: 0, canard: 0, scoop: 0, mirror: 1, cyl: 6 },
  road: { key: 'palanquin_25d:0', seed: 0.5847, road: 1, fm: 0, cage: 0, trim: 1, guard: 0, flaps: 0, spare: 1, rose: 0, age: 0.5, strut: 1, race: 0, dF: 0.28, dR: 0.26, wing: 0, canard: 0, scoop: 0, mirror: 1, cyl: 4 } };
const W0 = (q) => [0, 1, 2, 3].map(i => Object.assign({ on: 1, s: 1, ld: 1, vr: 15, vs: 0.2, rho: 0.3, dv: 0, fl: 0, pan: i % 2 ? -0.35 : 0.35, gl: i % 2 ? 0.57 : 0.82, gr: i % 2 ? 0.82 : 0.57, ga: 1, bp: 0, bt: 300, dl: 0, fy: 0 }, typeof q === 'function' ? q(i) : q || {}));
function scene(name, secs, base, frame, events) {
  const steps = []; for (let f = 0; f <= secs * 60; f++) { const t = f / 60, p = frame(t, f); steps.push({ t, p: f === 0 ? Object.assign({}, base, p, { w: p.w || base.w }) : p }); }
  fs.writeFileSync(out + '/' + name + '.json', JSON.stringify({ secs, seed: 4242, steps, events: events || [] }));
}
const B = (car, o) => Object.assign({ v: 15, view: 1, open: 0, carG: 1, rough: 0.05, shake: 0.3, scr: 0, scrK: 0, surf: 1, on: 1, wet: 0, b76s: CARS[car], b76: { tw: 0, ay: 0, rpm: 2500, thr: 0.3, run: 1, dmg: 0 } }, o || {});
// T1: four tyres sliding on tarmac (outside), and one
for (const car of ['wrc']) { scene('sq4_' + car, 4, B(car, { view: 0, w: W0(i => ({ vs: 4, rho: 1.4, ld: [1.2, 0.8, 1.1, 0.7][i] })) }), () => ({}));
  scene('sq1_' + car, 4, B(car, { view: 0, w: W0(i => i === 0 ? { vs: 4, rho: 1.4, ld: 1.2 } : { vs: 0.1, rho: 0.3 }) }), () => ({})); }
// T2: a stop from 14 m/s with light pressure, cold pads (inside), and the same hot
for (const [n, bt] of [['cold', 60], ['hot', 420]]) scene('brk_' + n, 6, B('wrc', { v: 14, w: W0({ vr: 14, bp: 0.08, bt }) }), t => { const v = Math.max(0, 14 - 14 * t / 5); return { v, w: W0({ vr: v, bp: t < 5.2 ? 0.08 : 0.3, bt }) }; });
// T3: a slow bounce (2 Hz) at walking pace: a road car's rubber bushes, a rally car's rose joints
for (const car of ['road', 'wrc']) scene('bounce_' + car, 5, B(car, { v: 2, w: W0({ vr: 2 }) }), t => ({ w: W0(i => ({ vr: 2, dv: 0.16 * Math.sin(2 * Math.PI * 2 * t + (i % 2) * 0.3), ld: 1 + 0.25 * Math.sin(2 * Math.PI * 2 * t) })) }));
// T4: the shell twisting back and forth (a crest taken diagonally, again and again)
for (const car of ['wrc', 'g4']) scene('twist_' + car, 5, B(car, { v: 8 }), t => ({ b76: { tw: 0.35 * Math.sin(2 * Math.PI * 0.7 * t), ay: 0, rpm: 2500, thr: 0.3, run: 1, dmg: 0 } }));
// T5: rough gravel at 20 m/s and smooth tarmac at 30 (inside): the loose parts
scene('rough_wrc', 6, B('wrc', { v: 20, surf: 2, rough: 0.85, shake: 6, w: W0({ s: 2, vr: 20 }) }), (t, f) => ({ shake: 4 + 4 * Math.abs(Math.sin(f * 0.37)) }));
scene('smooth_wrc', 6, B('wrc', { v: 30, surf: 1, rough: 0.08, shake: 0.6, w: W0({ s: 1, vr: 30 }) }), () => ({}));
scene('rough_road', 6, B('road', { v: 20, surf: 2, rough: 0.85, shake: 6, w: W0({ s: 2, vr: 20 }) }), (t, f) => ({ shake: 4 + 4 * Math.abs(Math.sin(f * 0.37)) }));
// T6: the dampers working hard (wheel hop at 12 Hz, 1 m/s), outside
scene('damp_wrc', 4, B('wrc', { v: 20, view: 0, surf: 2, rough: 0.3, w: W0({ s: 2, vr: 20 }) }), t => ({ w: W0(i => ({ s: 2, vr: 20, dv: 1.0 * Math.sin(2 * Math.PI * 12 * t + i) })) }));
// T7: the floor scraping along tarmac (outside): the old shell-on-tarmac kind and the new floor's
scene('scr_old', 4, B('wrc', { v: 10, view: 0, scr: 7, scrK: 4, w: W0({ vr: 10 }) }), () => ({}));
scene('scr_floor', 4, B('wrc', { v: 10, view: 0, scr: 7, scrK: 6, w: W0({ vr: 10 }) }), () => ({}));
// T8: the air, 10 to 55 m/s, outside and inside
for (const view of [0, 1]) scene('aero_' + view, 12, B('wrc', { v: 10, view, rough: 0.05, w: W0({ vr: 10 }) }), t => { const v = 10 + 45 * t / 12; return { v, w: W0({ vr: v }) }; });
// T9: the steering swept at walking pace, a strut car (its spring's top bearing)
scene('steer_wrc', 6, B('wrc', { v: 1.5, w: W0({ vr: 1.5 }) }), t => ({ w: W0(i => ({ vr: 1.5, dl: i < 2 ? 0.45 * Math.sin(2 * Math.PI * 0.3 * t) : 0 })) }));
// T10: a slalom at 20 m/s (the lateral force turning over every second)
scene('slalom_wrc', 6, B('wrc', { v: 20, w: W0({ vr: 20 }) }), t => ({ w: W0(i => ({ vr: 20, fy: 0.9 * Math.sin(2 * Math.PI * 0.5 * t), ld: 1 + (i % 2 ? -1 : 1) * 0.3 * Math.sin(2 * Math.PI * 0.5 * t) })), b76: { tw: 0.08 * Math.sin(2 * Math.PI * 0.5 * t), ay: 0.9 * Math.sin(2 * Math.PI * 0.5 * t), rpm: 5000, thr: 0.7, run: 1, dmg: 0 } }));
// T11: a stone caught in the front left's brake on gravel at 15 m/s
scene('stone_wrc', 5, B('wrc', { v: 15, surf: 2, rough: 0.4, shake: 2, w: W0({ s: 2, vr: 15 }) }), () => ({}), [{ t: 0.5, js: 'd.B76.C[0].sq.st = 30' }]);
// T12: the heat shield: revs swept 1500 to 7000 at full throttle (inside, standing)
scene('rev_wrc', 8, B('wrc', { v: 0, w: W0({ vr: 0 }) }), t => ({ b76: { tw: 0, ay: 0, rpm: 1500 + 5500 * t / 8, thr: 1, run: 1, dmg: 0 } }));
console.log('scenes written');
// ---- isolated: the tyres' own sounds switched off in the model, so the body's can be measured alone ----
const ISO = [{ t: 0, js: 'd.tyre = function () {}; d.squealSnd = function () {};' }];
scene('iso_rough_wrc', 8, B('wrc', { v: 20, surf: 2, rough: 0.85, shake: 6, w: W0({ s: 2, vr: 20 }) }), (t, f) => ({ shake: 4 + 4 * Math.abs(Math.sin(f * 0.37)), w: W0(i => ({ s: 2, vr: 20, dv: 0.6 * Math.sin(2 * Math.PI * (9 + i) * t), ld: 1 + 0.3 * Math.sin(2 * Math.PI * 1.3 * t + i), fy: 0.4 * Math.sin(2 * Math.PI * 0.4 * t) })), b76: { tw: 0.15 * Math.sin(2 * Math.PI * 1.1 * t) + 0.1 * Math.sin(2 * Math.PI * 2.3 * t), ay: 0.4 * Math.sin(2 * Math.PI * 0.4 * t), rpm: 5500, thr: 0.8, run: 1, dmg: 0 } }), ISO);
scene('iso_rough_g4', 8, B('g4', { v: 20, surf: 2, rough: 0.85, shake: 6, w: W0({ s: 2, vr: 20 }) }), (t, f) => ({ shake: 4 + 4 * Math.abs(Math.sin(f * 0.37)), w: W0(i => ({ s: 2, vr: 20, dv: 0.6 * Math.sin(2 * Math.PI * (9 + i) * t), ld: 1 + 0.3 * Math.sin(2 * Math.PI * 1.3 * t + i), fy: 0.4 * Math.sin(2 * Math.PI * 0.4 * t) })), b76: { tw: 0.15 * Math.sin(2 * Math.PI * 1.1 * t) + 0.1 * Math.sin(2 * Math.PI * 2.3 * t), ay: 0.4 * Math.sin(2 * Math.PI * 0.4 * t), rpm: 5500, thr: 0.8, run: 1, dmg: 0 } }), ISO);
scene('iso_smooth_wrc', 6, B('wrc', { v: 30, surf: 1, rough: 0.08, shake: 0.6, w: W0({ s: 1, vr: 30 }) }), () => ({}), ISO);
scene('iso_damp_wrc', 4, B('wrc', { v: 20, view: 0, w: W0({ vr: 20 }) }), t => ({ w: W0(i => ({ vr: 20, dv: 1.0 * Math.sin(2 * Math.PI * 12 * t + i) })) }), ISO);
scene('iso_slalom_wrc', 6, B('wrc', { v: 20, w: W0({ vr: 20 }) }), t => ({ w: W0(i => ({ vr: 20, fy: 0.9 * Math.sin(2 * Math.PI * 0.5 * t), ld: 1 + (i % 2 ? -1 : 1) * 0.3 * Math.sin(2 * Math.PI * 0.5 * t) })), b76: { tw: 0.08 * Math.sin(2 * Math.PI * 0.5 * t), ay: 0.9 * Math.sin(2 * Math.PI * 0.5 * t), rpm: 5000, thr: 0.7, run: 1, dmg: 0 } }), ISO);
scene('iso_steer_g4', 8, B('g4', { v: 1.5, w: W0({ vr: 1.5 }) }), t => ({ w: W0(i => ({ vr: 1.5, dl: i < 2 ? 0.45 * Math.sin(2 * Math.PI * 0.3 * t) : 0 })) }), ISO);
scene('iso_scr_floor', 4, B('wrc', { v: 10, view: 0, scr: 7, scrK: 6, w: W0({ vr: 10 }) }), () => ({}), ISO);
scene('iso_scr_old', 4, B('wrc', { v: 10, view: 0, scr: 7, scrK: 4, w: W0({ vr: 10 }) }), () => ({}), ISO);
scene('iso_stone_wrc', 5, B('wrc', { v: 15, surf: 2, rough: 0.05, shake: 0.2, w: W0({ s: 2, vr: 15 }) }), () => ({}), ISO.concat([{ t: 0.5, js: 'd.B76.C[0].sq.st = 30' }]));
scene('iso_land_wrc', 4, B('wrc', { v: 15, w: W0({ vr: 15 }) }), () => ({}), ISO.concat([{ t: 0.5, k: 'land', a: { v: 5, loose: false } }, { t: 2.0, k: 'impact', a: { kind: 'belly', v: 6, pan: 0, surf: 1, loose: false } }]));
scene('iso_steer_wrc', 8, B('wrc', { v: 1.5, w: W0({ vr: 1.5 }) }), t => ({ w: W0(i => ({ vr: 1.5, dl: i < 2 ? 0.45 * Math.sin(2 * Math.PI * 0.3 * t) : 0 })) }), ISO);
scene('iso_twist_g4', 6, B('g4', { v: 8 }), t => ({ b76: { tw: 0.35 * Math.sin(2 * Math.PI * 0.7 * t), ay: 0, rpm: 2500, thr: 0.3, run: 1, dmg: 0 } }), ISO);
scene('iso_bounce_road', 5, B('road', { v: 2, w: W0({ vr: 2 }) }), t => ({ w: W0(i => ({ vr: 2, dv: 0.16 * Math.sin(2 * Math.PI * 2 * t + (i % 2) * 0.3), ld: 1 + 0.25 * Math.sin(2 * Math.PI * 2 * t) })) }), ISO);
