// Round 81: the space model rendered offline. node space81.js scene.json out.wav [page.html]
// scene: { sr, dur, lite, direct: 1 (a unit impulse as the dry path, at 10 ms), input: 'impulse' | 'noise' | 'bang',
//          p: {...} (the settings as spaceFrame posts them), frames: [{ at: s, p: {...} }] (later changes),
//          interior: 0/1 (the impulse fed to the cabin input instead), far: 0/1 (to the surroundings input) }
// writes a stereo 32-bit float WAV of what the listener hears (dry + space).
const fs = require('fs');
const [, , scenePath, outPath, page] = process.argv;
let src;
if (page) { const html = fs.readFileSync(page, 'utf8'); const a = html.indexOf('function SpaceDSPDef()'); let i = html.indexOf('\n}\n', a); src = html.slice(a, i + 2); }
else src = fs.readFileSync(__dirname + '/../patches/space81.js', 'utf8');
const SpaceDSPDef = new Function(src + '\nreturn SpaceDSPDef;')();
const S = SpaceDSPDef(), sc = JSON.parse(fs.readFileSync(scenePath, 'utf8'));
const sr = sc.sr || 48000, n = Math.round((sc.dur || 3) * sr), d = new S(sr, !!sc.lite);
const x = new Float32Array(n), xi = new Float32Array(n), xf = new Float32Array(n), L = new Float32Array(n), R = new Float32Array(n);
const t0 = Math.round(0.01 * sr), inp = sc.interior ? xi : sc.far ? xf : x;
if ((sc.input || 'impulse') === 'impulse') inp[t0] = 1;
else if (sc.input === 'noise') { let s = 12345; for (let i = 0; i < n; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; inp[i] = ((s >>> 0) / 4294967296 - 0.5) * 0.5; } }
else if (sc.input === 'pink') { let s = 12345, b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0; for (let i = 0; i < n; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const w = ((s >>> 0) / 4294967296 - 0.5);
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; inp[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926; } }
else if (sc.input === 'tone') { for (let i = 0; i < n; i++) inp[i] = 0.5 * Math.sin(2 * Math.PI * (sc.f || 1000) * i / sr); }
else if (sc.input === 'bang') { for (let i = 0; i < 0.004 * sr; i++) inp[t0 + i] = Math.exp(-i / (0.0008 * sr)) * (i < 0.0015 * sr ? 1 : -0.5); }
let dryIn = null;
if (sc.dryShell) { const S0 = sc.p.S || [0.75, 1300, 0], k = 1 - Math.exp(-2 * Math.PI * S0[1] / sr); let a = 0, b = 0; dryIn = new Float32Array(n); for (let i = 0; i < n; i++) { a += k * (x[i] - a); b += k * (a - b); dryIn[i] = S0[0] * b; } xi.set(dryIn); }
const toF = p => { const q = Object.assign({}, p); if (q.t) q.t = Float32Array.from(q.t); if (q.c) q.c = Float32Array.from(q.c); return q; };
d.set(toF(sc.p)); const fr = (sc.frames || []).slice().sort((a, b) => a.at - b.at); let fi = 0;
// (settings re-sent every 1/60 s, as the game does, so the delays glide as they do there)
const blk = 128; let next = Math.round(sr / 60), cur = sc.p;
for (let s0 = 0; s0 < n; s0 += blk) {
  const m = Math.min(blk, n - s0);
  while (fi < fr.length && fr[fi].at * sr <= s0) { cur = Object.assign({}, cur, fr[fi].p); fi++; }
  if (s0 >= next) { d.set(toF(cur)); next += Math.round(sr / 60); }
  d.process(x.subarray(s0, s0 + m), xi.subarray(s0, s0 + m), xf.subarray(s0, s0 + m), L.subarray(s0, s0 + m), R.subarray(s0, s0 + m), m, false);
}
if (sc.wetOnly) { /* (the space alone) */ } else if (sc.direct) { const dry = dryIn || (sc.interior ? xi : x); for (let i = 0; i < n; i++) { L[i] += dry[i] * sc.direct; R[i] += dry[i] * sc.direct; } }
// WAV (float)
const buf = Buffer.alloc(44 + n * 8); buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 8, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(3, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 8, 28); buf.writeUInt16LE(8, 32); buf.writeUInt16LE(32, 34); buf.write('data', 36); buf.writeUInt32LE(n * 8, 40);
for (let i = 0; i < n; i++) { buf.writeFloatLE(L[i], 44 + i * 8); buf.writeFloatLE(R[i], 48 + i * 8); }
fs.writeFileSync(outPath, buf);
let e = 0, pk = 0; for (let i = 0; i < n; i++) { e += L[i] * L[i]; pk = Math.max(pk, Math.abs(L[i])); }
console.log(outPath, 'energy', e.toFixed(4), 'peak', pk.toFixed(3), 'finite', Number.isFinite(e));
