// Round 80: scenes for comparing the game's tyre, suspension, brake and crash sounds with the tyre bank's clips
// (notes/r80-analysis.md). Written at 60 frames a second as scenes78.js; the car's other sounds kept out where noted.
const fs = require('fs'), out = process.argv[2] || 'results/r80/scenes';
const CAR = { key: 'vireo_4t:0', seed: 0.8899, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.9, age: 0.2, strut: 1, race: 1, dF: 0.3, dR: 0.3, wing: 0.615, canard: 0, scoop: 1, mirror: 1, cyl: 4 };
// (round 80: the tyres as the game describes them - a tarmac rally tyre 235/40-18 and a gravel one 205/65-15 - and the shell)
const TT = { w: 0.235, d: 0.65, h: 0.094, td: 0.007, vd: 0.12, g: 1.7, fr: 55.9, fc: 196 }, TG = { w: 0.205, d: 0.648, h: 0.133, td: 0.013, vd: 0.4, g: 1.8, fr: 38.7, fc: 212 };
CAR.ty80 = [TT, TT]; CAR.mat80 = { comp: 0, pl: 0.12 };
const CARG = Object.assign({}, CAR, { key: 'g', ty80: [TG, TG] }), CARC = Object.assign({}, CAR, { key: 'c', mat80: { comp: 0.9, pl: 0.05 } }), CARP = Object.assign({}, CAR, { key: 'p', mat80: { comp: 0, pl: 0.35 } });
const W0 = (q) => [0, 1, 2, 3].map(i => Object.assign({ on: 1, s: 1, ld: 1, vr: 15, vs: 0.2, rho: 0.3, dv: 0, fl: 0, pan: i % 2 ? -0.35 : 0.35, gl: i % 2 ? 0.57 : 0.82, gr: i % 2 ? 0.82 : 0.57, ga: 1, bp: 0, bt: 300, dl: 0, fy: 0, kb: 0 }, typeof q === 'function' ? q(i) : q));
function scene(name, secs, base, frame, events) {
  const steps = []; for (let f = 0; f <= secs * 60; f++) { const t = f / 60, p = frame(t, f); steps.push({ t, p: f === 0 ? Object.assign({}, base, p, { w: p.w || base.w }) : p }); }
  fs.writeFileSync(out + '/' + name + '.json', JSON.stringify({ secs, seed: 4242, steps, events: events || [] }));
}
const B = (o) => Object.assign({ v: 15, view: 0, open: 0, carG: 1, rough: 0.05, shake: 0.3, scr: 0, scrK: 0, surf: 1, on: 1, wet: 0, wind: 0, rain: 0, crowd: 0, woods: 0, b76s: CAR, b76: { tw: 0, ay: 0, rpm: 2500, thr: 0.3, run: 1, dmg: 0 } }, o || {});
// (the tyres alone: no wind past the camera, no country, the loose parts' knocks out)
const TYRES = 'd.airSnd = function () {}; d.country = function () {}; d.crowdSnd = function () {}; d.songs = function () {}; d.next.plane78 = 1e9; d.next.bird = 1e9; d.next.owl = 1e9; if (d.B76) d.B76.R.length = 0;';
const QUIET = 'd.tyre = function () {}; d.squealSnd = function () {}; ' + TYRES;
const S = (name, secs, base, frame, ev) => scene(name, secs, base, frame, [{ t: 0, js: TYRES }].concat(ev || []));
// rolling on tarmac: 10-60 m/s, smooth and rough, outside and inside
for (const v of [10, 20, 30, 45, 60]) for (const view of [0, 1]) for (const [rn, rough] of [['s', 0.05], ['r', 0.35]])
  S(`tar${v}${rn}${view ? '_in' : ''}`, 4, B({ v, view, rough, w: W0({ s: 1, vr: v }) }), () => ({ w: W0({ s: 1, vr: v }) }));
for (const v of [10, 25, 45]) S(`tarG${v}`, 4, B({ v, b76s: CARG, w: W0({ s: 1, vr: v }) }), () => ({ w: W0({ s: 1, vr: v }) }));
// sliding: four tyres past their grip at 8, 15, 25 m/s (rho 1.3), one tyre (front left), locked wheels at 15 m/s, wheelspin
for (const v of [8, 15, 25]) for (const view of [0, 1]) S(`slide${v}${view ? '_in' : ''}`, 4, B({ v, view, w: W0({ s: 1, vr: v, rho: 1.3, vs: 4 }) }), () => ({ w: W0({ s: 1, vr: v, rho: 1.3, vs: 4 }) }));
S('slide1', 4, B({ v: 15, w: W0({ s: 1, vr: 15 }) }), () => ({ w: W0(i => ({ s: 1, vr: 15, rho: i === 0 ? 1.3 : 0.4, vs: i === 0 ? 4 : 0.3 })) }));
S('lock15', 4, B({ v: 15, w: W0({ s: 1, vr: 0, rho: 1.2, vs: 15 }) }), () => ({ w: W0({ s: 1, vr: 0.05, rho: 1.2, vs: 15 }) }));
S('spin5', 4, B({ v: 5, w: W0({ s: 1, vr: 5 }) }), () => ({ w: W0(i => ({ s: 1, vr: i >= 2 ? 25 : 5, rho: i >= 2 ? 1.5 : 0.3, vs: i >= 2 ? 20 : 0.2 })) }));
// loose: grass and gravel at 15 m/s, rolling and sliding
for (const [nm, s] of [['grass', 4], ['gravel', 2]]) for (const [sl, rho] of [['', 0.4], ['_slide', 1.6]]) for (const view of [0, 1])
  S(`${nm}15${sl}${view ? '_in' : ''}`, 4, B({ v: 15, view, surf: s, rough: 0.3, shake: 1, w: W0({ s, vr: 15, rho, vs: rho > 1 ? 6 : 0.3 }) }), () => ({ w: W0({ s, vr: 15, rho, vs: rho > 1 ? 6 : 0.3 }) }));
// a cold brake applied lightly at walking pace (its squeal), inside
S('brake_sq', 5, B({ v: 4, view: 1, w: W0({ s: 1, vr: 4, bp: 0.06, bt: 60 }) }), () => ({ w: W0({ s: 1, vr: 4, bp: 0.06, bt: 60 }) }));
// the suspension working hard on a rough road at 15 m/s: each corner's travel speed swinging +-1 m/s at 9-12 Hz, inside
S('susp_rough', 4, B({ v: 15, view: 1, rough: 0.8, shake: 6, w: W0({ s: 1, vr: 15 }) }), (t) => ({ w: W0(i => ({ s: 1, vr: 15, dv: 1.0 * Math.sin(2 * Math.PI * (9 + i) * t) })) }));
// crashes: another car, a concrete wall, a stone wall - at 4, 8, 14, 20 m/s, each 2 s apart, the car stopped (nothing else)
for (const k of ['car', 'conc', 'wall']) for (const view of [0, 1])
  scene('imp_' + k + (view ? '_in' : ''), 8.5, B({ v: 0, view, rough: 0, shake: 0, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET }].concat([4, 8, 14, 20].map((v, i) => ({ t: 0.3 + 2 * i, k: 'impact', a: { kind: k, v, pan: 0.2, surf: 1, loose: false } }))));
for (const [nm, cb] of [['c', CARC], ['p', CARP]]) scene('imp_car_' + nm, 8.5, B({ v: 0, view: 0, rough: 0, shake: 0, b76s: cb, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET }].concat([4, 8, 14, 20].map((v, i) => ({ t: 0.3 + 2 * i, k: 'impact', a: { kind: 'car', v, pan: 0.2, surf: 1, loose: false } }))));
// a screech: a locked wheel at 25 m/s on coarse tarmac; a chatter: four tyres sliding at 3 m/s
S('lock25r', 4, B({ v: 25, rough: 0.45, w: W0({ s: 1, vr: 0, rho: 1.2, vs: 25 }) }), () => ({ w: W0({ s: 1, vr: 0.05, rho: 1.2, vs: 25 }) }));
S('chat3', 4, B({ v: 3, w: W0({ s: 1, vr: 3, rho: 1.3, vs: 2.5 }) }), () => ({ w: W0({ s: 1, vr: 3, rho: 1.3, vs: 2.5 }) }));
console.log('scenes written');
