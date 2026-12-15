// ---- round 92's test hooks in the worker (asked for only by the tests' own messages) ----
// (the network's junctions within r of a point of a square: their nodes, the edges they swallowed, their arms - each
// edge's road, length, kinds and heights at its ends)
async function n92NetAt(q) { const M = await roadModel(q.x, q.y, q.kB); try { await r90Prep(M); } catch (e) { } const net = M.net; if (!net) return { k: 'netAt', none: true };
  const ed = e => ({ i: e.i, road: e.R.name || 'r' + e.R.i, cls: e.R.cls, L: +e.L.toFixed(1), kd: [...new Set(Array.from(e.R.kd).slice(Math.max(0, n91At(e.R, e.sa).k), n91At(e.R, e.sb).k + 1))], ha: +n91At(e.R, e.sa).h.toFixed(2), hb: +n91At(e.R, e.sb).h.toFixed(2), inner: !!e.inner, rows: e.rows ? e.rows.length : 0, t: e.t.map(v => +v.toFixed(1)) });
  const out = []; for (const C of net.J) { const d = Math.hypot(C.x - q.lx, C.z - q.lz); if (d > (q.r || 60)) continue;
    out.push({ i: C.i, x: +C.x.toFixed(1), z: +C.z.toFixed(1), d: +d.toFixed(1), nodes: C.nodes.length, inner: C.inner.map(ed), arms: C.arms.map(a => ({ end: a.end, ...ed(a.e) })), out: C.out ? C.out.length : 0, y0: C.y ? +C.y(C.x, C.z).toFixed(2) : null }); }
  const near = []; for (const e of net.edges) { let best = 1e9; for (let s = e.sa; s <= e.sb; s += 2) { const p = n91At(e.R, s); best = Math.min(best, Math.hypot(p.x - q.lx, p.z - q.lz)); } if (best < (q.r2 || 12)) near.push({ d: +best.toFixed(1), ...ed(e) }); }
  return { k: 'netAt', J: out, near }; }
// (the land's model of a square on a coarse grid - its surface model as fetched, and as the ground the square makes of it
// - for pictures of it)
async function n92RawGrid(tx, ty, n) { const L = await smoothLand(tx, ty), N = L.N, g = L.g, M0 = L.M, out = new Float32Array(n * n), dsm = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const I = Math.round(M0 + (i + 0.5) / n * 512), J = Math.round(M0 + (j + 0.5) / n * 512); out[j * n + i] = L.raw[J * N + I]; dsm[j * n + i] = demAt(ZD, L.MX0 + (I - M0) * g, L.MY0 - (J - M0) * g); }
  return { k: 'rawGrid', n, raw: Array.from(out), dsm: Array.from(dsm), dtm: L.dtm || null }; }
// (the road nearest a point of a square: its points' places, kinds, levels and heights - the model's own, before the
// network)
async function n92RoadAt(q) { const M = await roadModel(q.x, q.y, q.kB); let best = null, bd = 1e9;
  for (const R of M.roads) for (let k = 0; k < R.np; k++) { const d = Math.hypot(R.x[k] - q.lx, R.z[k] - q.lz); if (d < bd) { bd = d; best = R; } }
  if (!best) return { k: 'roadAt', none: true }; const R = best, f = v => Math.round(v * 100) / 100;
  return { k: 'roadAt', name: R.name, id: R.id, cls: R.cls, hw: f(R.hw), np: R.np, s: Array.from(R.s, f), kd: Array.from(R.kd), lv: Array.from(R.lv), h: Array.from(R.h, f), raw: Array.from(R.x, (x, k) => f(M.Raw(x, R.z[k]))), x: Array.from(R.x, f), z: Array.from(R.z, f) }; }
// (the segments of a square's own data near a point - their ids, kinds, flags, connectors and ends - as fetched)
async function n92SegsAt(q) { const D = await transTile(q.x, q.y), F = frameOf(q.x, q.y, q.kB), u = F.u, out = [], f = v => Math.round(v * 10) / 10;
  for (const sg of D.segs) for (const line of sg.lines) { let best = 1e9; for (let k = 0; k + 3 < line.length; k += 2) { const ax = line[k] * u, az = line[k + 1] * u, ex = line[k + 2] * u - ax, ez = line[k + 3] * u - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((q.lx - ax) * ex + (q.lz - az) * ez) / L2, 0, 1); best = Math.min(best, Math.hypot(ax + ex * t - q.lx, az + ez * t - q.lz)); } if (best > (q.r || 15)) continue;
    out.push({ id: sg.id, cls: sg.cls, sub: sg.sub, name: sg.name, flags: sg.flags, lev: sg.lev, acc: sg.acc, cons: sg.cons, n: line.length / 2, nl: sg.lines.length, d: f(best), a: [f(line[0] * u), f(line[1] * u)], b: [f(line[line.length - 2] * u), f(line[line.length - 1] * u)] }); }
  const M = await roadModel(q.x, q.y, q.kB); for (const o of out) { o.model = []; for (const R of M.roads) if (R.id === o.id) o.model.push({ i: R.i, np: R.np, Lf: R.Lf, s0: R.s0, L: R.s[R.np - 1], kd: Array.from(R.kd).join(''), ends: R.ends });
    o.conIn = (jparse(o.cons) || []).map(c => { const C = M.cons.get(c.connector_id); return C ? [c.at, Math.round(C.x), Math.round(C.z)] : [c.at, null]; }); }
  let NB = null; try { NB = await n92Place(q.x, q.y, D, u); } catch (e) { NB = String(e); }
  for (const o of out) { const sg = D.segs.find(g => g.id === o.id); o.nb = sg && NB && NB.get ? sg.lines.map(l => (NB.get(l) || []).map(([at, s]) => [at, f(s)])) : NB; }
  return { k: 'segsAt', out }; }
// (the pieces of a square's segments whose bridges, tunnels or levels are given as shares of the whole and could not be
// placed on them - those stretches dropped)
async function n92Drops(q) { const D = await transTile(q.x, q.y), M = await roadModel(q.x, q.y, q.kB), by = new Map(); for (const sg of D.segs) by.set(sg.id, sg);
  let n = 0; const out = []; for (const R of M.roads) { const sg = by.get(R.id); if (!sg || !(/between/.test(sg.flags) || /between/.test(sg.lev))) continue; n++; if (R.Lf) continue; out.push({ name: sg.name || sg.cls, cls: sg.cls, L: Math.round(R.s[R.np - 1]), flags: (sg.flags + ' ' + sg.lev).slice(0, 160) }); }
  return { k: 'drops', n, out }; }
// (the bridges the clearance step raised or dipped round, in a square)
async function n92ClearAt(q) { const M = await roadModel(q.x, q.y, q.kB); return { k: 'clearAt', runs: M.n92runs || [] }; }
// (the connectors near a point of a square: each road at it - its name, class, which end (or through), its kind and
// height there)
async function n92ConsAt(q) { const M = await roadModel(q.x, q.y, q.kB), out = [];
  for (const [cid, C] of M.cons) { const d = Math.hypot(C.x - q.lx, C.z - q.lz); if (d > (q.r || 10) || !C.at.length) continue;
    out.push({ cid: cid.slice(0, 8), d: +d.toFixed(1), grade: C.grade, struct: C.struct, jun: M.jun.includes(C), at: C.at.map(([ri, sp, end]) => { const R = M.roads[ri], k = nearIdx(R, sp); return [R.name || R.cls, R.cls, end, R.kd[Math.min(k, R.np - 2)], +R.h[k].toFixed(2), R.i]; }) }); }
  return { k: 'consAt', out }; }
