// (round 101) which of the audit's big steps (window._pts: [x, z, size]) lie within 1.5 m of a seam between squares
const t0 = performance.now(); let quiet = 0; const c = G.car; while (performance.now() - t0 < 150000) { EARTH.pump({ x: c.x, y: EARTH.top(c.x, c.z) + 2, z: c.z, cx: c.x, cz: c.z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 10)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 90) break; } else quiet = 0; }
const key = (x, z) => { const t = EARTH.tileAt(x, z); return t ? t.key : '-'; }; let seam = 0, far = 0, none = 0; const ex = [];
for (const [x, z, v] of window._pts) { const k0 = key(x, z); if (k0 === '-') { none++; continue; } let s = false; for (const [dx, dz] of [[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]]) if (key(x + dx, z + dz) !== k0) s = true; if (s) { seam++; if (ex.length < 5) ex.push([x, z, v]); } else far++; }
return JSON.stringify({ n: window._pts.length, seam, far, none, ex });
