// (round 97: the trees' kinds round the start - counts of broadleaf, cone, pine, column, palm and their mean sizes)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const G = EARTH.treeGeo || [], cnt = [0, 0, 0, 0, 0];
for (const t of EARTH.tiles.values()) if (t.g) t.g.traverse(o => { if (o.isInstancedMesh) { const k = G.indexOf(o.geometry); if (k >= 0) cnt[k] += o.count; } });
return JSON.stringify({ cnt, tiles: EARTH.tiles.size });
