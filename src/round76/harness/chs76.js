// Round 76: render the game's chassis sound model offline (no browser): ChassisDSPDef taken from a build's page,
// driven through a scene (its settings over time, and its one-shot events), written as a 48 kHz WAV (32-bit float,
// stereo) for measuring beside the real clips.
// usage: node chs76.js BUILD.html scene.json out.wav
// scene: { secs, seed, steps: [{ t, p: {settings, w: [4 wheels]} }], events: [{ t, k, a }] } - settings hold from
// their step on (each step's p is merged into what was set before); a wheel's settings merge too.
const fs = require('fs');
function loadDef(file) {
  const s = fs.readFileSync(file, 'utf8'), i = s.indexOf('function ChassisDSPDef()'); if (i < 0) throw new Error('no ChassisDSPDef');
  let d = 0, j = s.indexOf('{', i); for (; j < s.length; j++) { const c = s[j]; if (c === '{') d++; else if (c === '}') { d--; if (!d) break; } }
  return (0, eval)('(' + s.slice(i, j + 1) + ')')();
}
function wav(path, L, R, sr) {
  const n = L.length, b = Buffer.alloc(44 + n * 8); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 8, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 8, 28); b.writeUInt16LE(8, 32); b.writeUInt16LE(32, 34);
  b.write('data', 36); b.writeUInt32LE(n * 8, 40); for (let i = 0; i < n; i++) { b.writeFloatLE(L[i], 44 + i * 8); b.writeFloatLE(R[i], 48 + i * 8); } fs.writeFileSync(path, b);
}
function render(D, sc, sr) {
  const d = new D(sr); if (sc.seed != null) d.seed = sc.seed | 0 || 1;
  const n = Math.round((sc.secs || 4) * sr), L = new Float32Array(n), R = new Float32Array(n), blk = 128, bL = new Float32Array(blk), bR = new Float32Array(blk);
  const steps = (sc.steps || []).slice().sort((a, b) => a.t - b.t), evs = (sc.events || []).slice().sort((a, b) => a.t - b.t); let si = 0, ei = 0;
  const cur = { w: [{}, {}, {}, {}] };
  const t0 = Date.now();
  for (let o = 0; o < n; o += blk) {
    const t = o / sr;
    while (si < steps.length && steps[si].t <= t) { const p = steps[si++].p || {}; for (const k in p) if (k !== 'w') cur[k] = p[k]; if (p.w) for (let i = 0; i < 4; i++) if (p.w[i]) Object.assign(cur.w[i], p.w[i]); const q = Object.assign({}, cur); q.w = cur.w.map(w => Object.assign({}, w)); d.set(q); }
    while (ei < evs.length && evs[ei].t <= t) { const e = evs[ei++]; if (e.js) new Function('d', e.js)(d); else d.event(e.k, e.a || {}); }
    // (the game sets its controls once a frame, 60 a second: a scene's ramps step that way too)
    if (sc.ramp) for (const r of sc.ramp) if (t >= r.t0 && t <= r.t1) { const u = (t - r.t0) / (r.t1 - r.t0), v = r.a + (r.b - r.a) * u; if (r.w != null) { cur.w[r.w][r.k] = v; } else cur[r.k] = v; const q = Object.assign({}, cur); q.w = cur.w.map(w => Object.assign({}, w)); d.set(q); }
    const m = Math.min(blk, n - o); d.process(bL, bR, m); L.set(bL.subarray(0, m), o); R.set(bR.subarray(0, m), o);
  }
  return { L, R, ms: Date.now() - t0 };
}
if (require.main === module) {
  const [file, scf, out] = process.argv.slice(2), D = loadDef(file), sc = JSON.parse(fs.readFileSync(scf, 'utf8')), sr = 48000;
  const r = render(D, sc, sr); let bad = 0, pk = 0; for (let i = 0; i < r.L.length; i++) { if (!isFinite(r.L[i]) || !isFinite(r.R[i])) bad++; pk = Math.max(pk, Math.abs(r.L[i]), Math.abs(r.R[i])); }
  wav(out, r.L, r.R, sr); console.log(JSON.stringify({ out, secs: r.L.length / sr, ms: r.ms, rt: +(r.ms / 1000 / (r.L.length / sr)).toFixed(4), peak: +pk.toFixed(3), bad }));
}
module.exports = { loadDef, render, wav };
