// the course as laid, hashed: its points (x, z, y, width) to the millimetre, its start, finish and stop
window.PROBE69 = (T, arg) => { const P = T.pts, R = x => Math.round(x * 1000); let h = 2166136261 >>> 0; const mix = v => { h ^= v & 0xffffffff; h = Math.imul(h, 16777619) >>> 0; };
  for (const p of P) { mix(R(p.x)); mix(R(p.z)); mix(R(p.y)); mix(R(p.w)); } mix(T.startIdx); mix(T.finishIdx); mix(T.stopIdx);
  const s = P[T.startIdx]; return { h: h.toString(16), n: P.length, sx: +s.x.toFixed(3), sz: +s.z.toFixed(3) }; };
