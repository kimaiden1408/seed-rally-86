// rwCenter's line for the course's pack, and rw69Hairpin on it (the road's width as given): the points of a stretch before
// and after - radius from the points, spacing, heading's curvature
window.PROBE69 = (T, arg) => {
  const C = T.real, R = C.r, [m0, m1, W] = (arg || '').split(',').map(Number), CL = rwCenter(R.x, R.z, v => W || 6.4, C.kind === 'loop');
  const n = CL.n, X0 = Float64Array.from(CL.x), Z0 = Float64Array.from(CL.z), H0 = Float64Array.from(CL.h), Ws = new Float32Array(n).fill(W || 6.4);
  const rp = (X, Z, m) => { const ax = X[m - 1], az = Z[m - 1], bx = X[m], bz = Z[m], cx = X[m + 1], cz = Z[m + 1], A = Math.hypot(bx - ax, bz - az), B = Math.hypot(cx - bx, cz - bz), Cc = Math.hypot(cx - ax, cz - az), cr = Math.abs((bx - ax) * (cz - az) - (bz - az) * (cx - ax)); return cr > 1e-12 ? A * B * Cc / (2 * cr) : 1e6; };
  const hp = rw69Hairpin(CL, Ws, C.kind === 'loop'), rows = [];
  for (let m = Math.max(1, m0); m <= Math.min(n - 2, m1); m++) rows.push([m, CL.v[m], +rp(X0, Z0, m).toFixed(2), +rp(CL.x, CL.z, m).toFixed(2), +Math.hypot(X0[m + 1] - X0[m], Z0[m + 1] - Z0[m]).toFixed(3), +Math.hypot(CL.x[m + 1] - CL.x[m], CL.z[m + 1] - CL.z[m]).toFixed(3), +(wrapAngle(H0[m + 1] - H0[m]) / CL.ds).toFixed(3), +(wrapAngle(CL.h[m + 1] - CL.h[m]) / CL.ds).toFixed(3), +Math.hypot(CL.x[m] - X0[m], CL.z[m] - Z0[m]).toFixed(2)].join(' '));
  return { ds: CL.ds, n, hp: hp.regs.filter(r => r[1] >= m0 - 30 && r[0] <= m1 + 30), rows };
};
