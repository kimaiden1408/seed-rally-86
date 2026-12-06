// where a laid course is steepest and where its crests and dips are tightest (m from the start)
const T = await LAY75(arg), P = T.pts, a = T.startIdx, b = T.finishIdx, g = [], cv = [];
for (let i = a + 1; i < b; i++) { g.push([Math.abs(P[i].y - P[i - 1].y) / STEP, (i - a) * STEP]); cv.push([(P[i + 1].y - 2 * P[i].y + P[i - 1].y) / (STEP * STEP), (i - a) * STEP, P[i].tag || '', P[i].rwtu ? 'tunnel' : '', P[i].rwf75 ? 'fine' : 'coarse']); }
const top = (L, f, n) => { const S = L.slice().sort((p, q) => f(q) - f(p)), out = []; for (const e of S) { if (out.every(o => Math.abs(o[1] - e[1]) > 60)) out.push(e); if (out.length >= n) break; } return out; };
return { grade: top(g, e => e[0], 6).map(e => `${e[1]}m ${(e[0] * 100).toFixed(1)}%`), crest: top(cv, e => -e[0], 6).map(e => `${e[1]}m R${(-1 / e[0]).toFixed(0)} ${e[2]}${e[3]} ${e[4]}`), dip: top(cv, e => e[0], 6).map(e => `${e[1]}m R${(1 / e[0]).toFixed(0)} ${e[2]}${e[3]} ${e[4]}`) };
