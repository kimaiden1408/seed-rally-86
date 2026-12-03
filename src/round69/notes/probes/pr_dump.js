// rwCenter's line for the course's pack, from point m0 to m1: x, z, h (to test rw69Hairpin on its own)
window.PROBE69 = (T, arg) => { const C = T.real, R = C.r, [m0, m1] = (arg || '').split(',').map(Number), CL = rwCenter(R.x, R.z, v => 6.4, C.kind === 'loop'); const o = { ds: CL.ds, x: [], z: [], h: [] };
  for (let m = m0; m <= m1; m++) { o.x.push(CL.x[m]); o.z.push(CL.z[m]); o.h.push(CL.h[m]); } return o; };
