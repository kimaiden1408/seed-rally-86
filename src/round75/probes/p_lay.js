// a course laid without and with the survey's reading: its heights and crossfall along the timed stretch
const [name, a0, a1] = arg.split(','), out = { name };
const stats = (T) => { const P = T.pts, a = T.startIdx, b = T.finishIdx, n = b - a + 1, y = new Float64Array(n), bk = new Float64Array(n); for (let i = 0; i < n; i++) { y[i] = P[a + i].y; bk[i] = T.bank ? T.bank[a + i] : 0; }
  const g = [], cv = []; for (let i = 1; i < n; i++) g.push(Math.abs(y[i] - y[i - 1]) / STEP); for (let i = 1; i + 1 < n; i++) cv.push((y[i + 1] - 2 * y[i] + y[i - 1]) / (STEP * STEP));
  const pc = (v, q) => { const s = Array.from(v).sort((p, r) => p - r); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
  // (the heights' detail: what is left of them under their mean over 62 m)
  let d2 = 0, m = 0; for (let i = 15; i + 15 < n; i++) { let s = 0; for (let j = -15; j <= 15; j++) s += y[i + j]; const d = y[i] - s / 31; d2 += d * d; m++; }
  const crest = cv.filter(c => c < -1 / 150).length, dip = cv.filter(c => c > 1 / 150).length;
  let fine = 0, xs2 = 0; for (let i = a; i <= b; i++) { if (P[i].rwf75) fine++; if (P[i].rwxs === 2) xs2++; }
  return { n, km: +(n * STEP / 1000).toFixed(2), gradeP50: +(pc(g, 0.5) * 100).toFixed(1), gradeP99: +(pc(g, 0.99) * 100).toFixed(1), gradeMax: +(Math.max(...g) * 100).toFixed(1), detail62m_cm: +(Math.sqrt(d2 / m) * 100).toFixed(1), crestR150: crest, dipR150: dip, tightestCrestR: +(-1 / Math.min(...cv)).toFixed(0), tightestDipR: +(1 / Math.max(...cv)).toFixed(0),
    bankP50: +(pc(Array.from(bk, Math.abs), 0.5) * 100).toFixed(1), bankP95: +(pc(Array.from(bk, Math.abs), 0.95) * 100).toFixed(1), fineShare: +(fine / n).toFixed(2), bankMeasShare: +(xs2 / n).toFixed(2), y: a0 != null ? Array.from(y.slice(+a0, +a1), v => +v.toFixed(3)) : undefined, bank: a0 != null ? Array.from(bk.slice(+a0, +a1), v => +v.toFixed(4)) : undefined }; };
R75.on = false; out.off = stats(await LAY75(name)); R75.on = true; const T = await LAY75(name); out.on = stats(T);
// (against the survey's own reading at each laid point)
{ const C = T.real, cum = (p => C._al75 ? C._al75[Math.min(C._al75.length - 1, p.rwm)] : NaN), P = T.pts; let s2 = 0, m = 0, mx = 0; for (let i = T.startIdx; i <= T.finishIdx; i++) { const f = r75HAt(C, cum(P[i]), [0, 0, 0]); if (!f || P[i].tag === 'bridge' || P[i].rwtu) continue; const d = P[i].y - f[0]; s2 += d * d; m++; mx = Math.max(mx, Math.abs(d)); } out.vsSurvey = { rms_cm: +(Math.sqrt(s2 / Math.max(1, m)) * 100).toFixed(1), max_m: +mx.toFixed(2), n: m }; }
return out;
