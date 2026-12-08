// Round 78: scenes for comparing the game's sounds with the miscellaneous recordings (see notes/r78-analysis.md):
// blows of each kind at three speeds, a stone shower, gravel and grass at speed, a flat tyre, a rough old road,
// kerb ribs (two wheels on them) at the three recorded kerbs' speeds. Written at 60 frames a second as scenes76.js.
const fs = require('fs'), out = process.argv[2] || 'results/r78/scenes';
const CAR = { key: 'vireo_4t:0', seed: 0.8899, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.9, age: 0.2, strut: 1, race: 1, dF: 0.3, dR: 0.3, wing: 0.615, canard: 0, scoop: 1, mirror: 1, cyl: 4 };
const W0 = (q) => [0, 1, 2, 3].map(i => Object.assign({ on: 1, s: 1, ld: 1, vr: 15, vs: 0.2, rho: 0.3, dv: 0, fl: 0, pan: i % 2 ? -0.35 : 0.35, gl: i % 2 ? 0.57 : 0.82, gr: i % 2 ? 0.82 : 0.57, ga: 1, bp: 0, bt: 300, dl: 0, fy: 0, kb: 0 }, typeof q === 'function' ? q(i) : q));
function scene(name, secs, base, frame, events) {
  const steps = []; for (let f = 0; f <= secs * 60; f++) { const t = f / 60, p = frame(t, f); steps.push({ t, p: f === 0 ? Object.assign({}, base, p, { w: p.w || base.w }) : p }); }
  fs.writeFileSync(out + '/' + name + '.json', JSON.stringify({ secs, seed: 4242, steps, events: events || [] }));
}
const B = (o) => Object.assign({ v: 15, view: 0, open: 0, carG: 1, rough: 0.05, shake: 0.3, scr: 0, scrK: 0, surf: 1, on: 1, wet: 0, b76s: CAR, b76: { tw: 0, ay: 0, rpm: 2500, thr: 0.3, run: 1, dmg: 0 } }, o || {});
const QUIET = 'd.tyre = function () {}; d.squealSnd = function () {}; if (d.B76) d.B76.R.length = 0;';
// blows: the car stopped (nothing else sounding), one blow each 1.5 s at 4, 8, 14 m/s, outside
for (const k of ['car', 'wall', 'hit', 'rail', 'tyre', 'post', 'conc']) for (const view of [0, 1])
  scene('imp_' + k + (view ? '_in' : ''), 5, B({ v: 0, view, rough: 0, shake: 0, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET }].concat([4, 8, 14].map((v, i) => ({ t: 0.3 + 1.5 * i, k: 'impact', a: { kind: k, v, pan: 0.2, surf: 1, loose: false } }))));
// a shower of stones: the 'stone' event, 7 a second for 5 s (as recorded), inside and outside
for (const view of [0, 1]) scene('stones' + (view ? '_in' : ''), 5, B({ v: 0, view, rough: 0, shake: 0, w: W0({ on: 0, vr: 0, s: 2 }) }), () => ({}), [{ t: 0, js: QUIET }].concat(Array.from({ length: 35 }, (_, i) => ({ t: 0.1 + i / 7 + 0.05 * Math.sin(i * 7.3), k: 'stone', a: { i: i & 3, v: 6 + 6 * ((i * 0.618) % 1) } }))));
// surfaces at 20 m/s: gravel, grass, old rough tarmac, outside and inside
for (const [nm, s, rough] of [['gravel', 2, 0.3], ['grass', 4, 0.3], ['oldtar', 1, 0.7]]) for (const view of [0, 1])
  scene('surf_' + nm + (view ? '_in' : ''), 5, B({ v: 20, view, surf: s, rough, shake: 1, w: W0({ s, vr: 20 }) }), (t, f) => ({ w: W0(i => ({ s, vr: 20, dv: 0.3 * Math.sin(2 * Math.PI * (7 + i) * t) })) }));
// a flat tyre at 18.5 m/s (the recorded flutter's 9.8 turns a second)
scene('flat', 5, B({ v: 18.5, view: 0, surf: 1, w: W0({ s: 1, vr: 18.5 }) }), () => ({ w: W0(i => ({ s: 1, vr: 18.5, fl: i === 0 ? 1 : 0 })) }));
// kerb ribs: the two left wheels on 1 cm ribs at 18.3, 36, 50.6 m/s (the recorded kerbs' f0 36.6, 72, 101 Hz), inside and outside
for (const v of [18.3, 36, 50.6]) for (const view of [0, 1])
  scene('kerb' + Math.round(v) + (view ? '_in' : ''), 4, B({ v, view, surf: 1, rough: 0.05, w: W0({ s: 1, vr: v }) }), () => ({ w: W0(i => ({ s: 1, vr: v, kb: i % 2 === 0 ? 0.01 : 0 })) }));
// the same roads with no kerb (the tarmac alone, for the kerb's level over it)
for (const v of [18.3, 36, 50.6]) for (const view of [0, 1])
  scene('tar' + Math.round(v) + (view ? '_in' : ''), 4, B({ v, view, surf: 1, rough: 0.05, w: W0({ s: 1, vr: v }) }), () => ({ w: W0({ s: 1, vr: v }) }));
console.log('scenes written');
// the crew at a wheel: jack, nuts off (the wrench, or the brace), wheel off, spare on, nuts on, car down - outside, the car stopped
for (const tool of ['gun', 'brace']) scene('fix_' + tool, 6, B({ v: 0, view: 0, rough: 0, shake: 0, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET }].concat(
  [[0.2, 'jack'], [0.9, 'un'], [2.0, 'off'], [2.9, 'won'], [3.3, 'on'], [4.6, 'down']].map(([t, k]) => ({ t, k: 'fix78', a: { k, tool, pan: 0.3, g: 1 } }))));
// the wrench alone: undoing, then doing up
scene('gun_un', 1.5, B({ v: 0, view: 0, rough: 0, shake: 0, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET }, { t: 0.1, k: 'fix78', a: { k: 'un', tool: 'gun', pan: 0, g: 1 } }]);
scene('gun_on', 1.5, B({ v: 0, view: 0, rough: 0, shake: 0, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET }, { t: 0.1, k: 'fix78', a: { k: 'on', tool: 'gun', pan: 0, g: 1 } }]);
// an aircraft passing right overhead, 3 km up at 200 m/s, in 30 s; and the country's own sounds at that moment for scale
scene('plane', 30, B({ v: 0, view: 0, rough: 0, shake: 0, day: 1, woods: 0.5, wind: 2, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET + ' d.next.bird = 1e9; d.next.owl = 1e9; d.plane78Start(); const P = d.PL78; P.H = 3000; P.V = 200; P.d0 = 0; P.T = 30; P.pan = 0;' }]);
scene('country', 30, B({ v: 0, view: 0, rough: 0, shake: 0, day: 1, woods: 0.5, wind: 2, w: W0({ on: 0, vr: 0 }) }), () => ({}), [{ t: 0, js: QUIET + ' d.next.bird = 1e9; d.next.owl = 1e9; d.next.plane78 = 1e9;' }]);
