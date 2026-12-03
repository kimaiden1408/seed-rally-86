// the course laid with the hairpin fix and without it: where its points differ, and the spacing and radius there
window.PROBE69 = async (T0, arg, id) => {
  const lay = async on => { RW69.on = on; if (G.state !== 'menu') toMenu(); RealUI.busy = false; G.T = null; await RealUI.preset(RW_PRESETS.find(p => p.id === id)); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50)); return G.T; };
  const A = (await lay(false)).pts.map(p => [p.x, p.z, p.h, p.w]); const TB = await lay(true), B = TB.pts.map(p => [p.x, p.z, p.h, p.w]); RW69.on = true;
  const s0 = TB.startIdx, rng = (arg || '').split(',').map(Number), out = [];
  for (let i = Math.max(1, s0 + rng[0] / STEP); i <= Math.min(B.length - 2, s0 + rng[1] / STEP); i++) { const mv = Math.hypot(B[i][0] - A[i][0], B[i][1] - A[i][1]);
    const rA = 1 / Math.max(1e-6, Math.abs(wrapAngle(A[i + 1][2] - A[i - 1][2]) / (2 * STEP))), rB = 1 / Math.max(1e-6, Math.abs(wrapAngle(B[i + 1][2] - B[i - 1][2]) / (2 * STEP)));
    const sA = Math.hypot(A[i + 1][0] - A[i][0], A[i + 1][1] - A[i][1]), sB = Math.hypot(B[i + 1][0] - B[i][0], B[i + 1][1] - B[i][1]);
    out.push([(i - s0) * STEP, +mv.toFixed(2), +rA.toFixed(1), +rB.toFixed(1), +sA.toFixed(2), +sB.toFixed(2), +B[i][3].toFixed(2)].join(' ')); }
  return { hp: TB.real.hp69 && TB.real.hp69.regs.slice(0, 4), n: [A.length, B.length], out };
};
