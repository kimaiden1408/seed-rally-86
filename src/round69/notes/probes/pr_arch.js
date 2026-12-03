window.PROBE69 = (T, arg) => { const P = T.pts, p = P[T.startIdx], w = p.w + 2.4, af = rw69ArchFit(T, p, w), out = { start: T.startIdx, loop: !!T.loop, rwCtl: T.rwCtl, w, af: af && { x: af.p.x, z: af.p.z, w: af.w } };
  out.posts = []; const seen = new Set(); for (let i = 0; i < P.length; i++) for (const c of T.colAt[i] || []) { if (seen.has(c) || c.kind !== 'post' || c.r !== 0.2) continue; seen.add(c); out.posts.push({ i: c.i, x: +c.x.toFixed(2), z: +c.z.toFixed(2), on: rw69OnRoad(T, c.x, c.z, 0) }); }
  out.p = { x: p.x, z: p.z, h: p.h }; return out; };
