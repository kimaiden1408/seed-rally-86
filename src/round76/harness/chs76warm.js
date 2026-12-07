// Round 76: the chassis model's rehearsal run offline (every scene and event once, twice through), then calm(): no
// errors, nothing not finite, everything at rest after; and its cost (ms per second of sound) through the rehearsal
const { loadDef } = require('./chs76.js');
const D = loadDef(process.argv[2]), sr = 48000, d = new D(sr), L = new Float32Array(128), R = new Float32Array(128);
let bad = 0, pk = 0; const t0 = Date.now();
for (let k = 0; k < D.WARM_N; k++) { d.warm(k, L, R); for (let i = 0; i < 128; i++) { if (!isFinite(L[i]) || !isFinite(R[i])) bad++; pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); } }
const ms = Date.now() - t0; d.calm();
// after calm: a second of silence-in should give silence-out (nothing left ringing)
let after = 0; d.set({ v: 0, view: 0, on: 0, w: [0, 1, 2, 3].map(() => ({ on: 0, vr: 0, vs: 0, dv: 0 })) }); for (let b = 0; b < 375; b++) { d.process(L, R, 128); for (let i = 0; i < 128; i++) after = Math.max(after, Math.abs(L[i]), Math.abs(R[i])); }
console.log(JSON.stringify({ blocks: D.WARM_N, secs: +(D.WARM_N * 128 / sr).toFixed(2), ms, msPerSec: +(ms / (D.WARM_N * 128 / sr)).toFixed(1), bad, peak: +pk.toFixed(3), afterCalm: +after.toExponential(2), b76: !!d.B76, b76s: d.B76 ? d.B76.s : 'n/a' }));
