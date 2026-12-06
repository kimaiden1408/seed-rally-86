// a stretch's heights: laid without the survey, laid with it, and the survey's own reading at each laid point
const [name, s0, s1] = arg.split(','), out = { name, s0: +s0, s1: +s1 };
R75.on = false; let T = await LAY75(name); const a = T.startIdx + Math.round(+s0 / STEP), b = T.startIdx + Math.round(+s1 / STEP); out.off = []; for (let i = a; i <= b; i++) out.off.push(+T.pts[i].y.toFixed(3)); out.bankOff = Array.from(T.bank.slice(a, b + 1), v => +v.toFixed(4));
R75.on = true; T = await LAY75(name); const C = T.real, cum = (p => C._al75 ? C._al75[Math.min(C._al75.length - 1, p.rwm)] : NaN); out.on = []; out.hf = []; out.hq = []; out.xf = []; out.tag = []; out.al = [];
for (let i = a; i <= b; i++) { const p = T.pts[i], f = r75HAt(C, cum(p), [0, 0, 0]); out.on.push(+p.y.toFixed(3)); out.hf.push(f ? +f[0].toFixed(3) : null); out.hq.push(f ? +f[1].toFixed(3) : null); out.xf.push(f && f[2] === f[2] ? +f[2].toFixed(4) : null); out.tag.push(p.tag === 'bridge' ? 1 : p.rwtu ? 2 : 0); out.al.push(+cum(p).toFixed(1)); }
out.bankOn = Array.from(T.bank.slice(a, b + 1), v => +v.toFixed(4)); out.kap = []; for (let i = a; i <= b; i++) out.kap.push(+(wrapAngle(T.pts[Math.min(T.pts.length - 1, i + 1)].h - T.pts[i].h) / STEP).toFixed(4));
return out;
