// the survey's sections across the road at some stations (heights every 0.5 m from 8 m right to 8 m left, less the middle's)
const [name, ...ds] = arg.split(','), K = rwPackIn(await rwGunzip(await (await fetch('real/' + name + '.json')).arrayBuffer())), F = rwFrame(K.o[0], K.o[1]), keep = {};
const X = await r75Survey(F, K.r.x, K.r.z, K.ways, K.r.w, { z: 17, keep }), out = [];
for (const d of ds) { const q = Math.round(+d / 2), row = []; for (let j = 0; j < keep.NL; j += 2) row.push((keep.S[q * keep.NL + j] - keep.S[q * keep.NL + (keep.NL >> 1)]).toFixed(1)); out.push(`${d}m c0 ${keep.c0[q]} ho ${X.ho[q]} xf ${(X.xf[q] * 100).toFixed(0)}% hq ${X.hq[q]}: ` + row.join(' ')); }
return out.join('\n');
