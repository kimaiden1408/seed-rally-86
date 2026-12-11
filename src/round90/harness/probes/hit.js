// (round 90: at the junctions near the car, what is drawn on top along a line through each - a ray down from above at
// points every 1.5 m: the mesh it meets first (its material's name), its height; the land's and the road's heights there)
const c = G.car; EARTH.noRebase = true;
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 12) break; } else quiet = 0; } };
const tiles = () => [...EARTH.tiles.values()].filter(t => t.st === 2 && t.r90), world = (t, p) => [p[0] / t.isc + t.px, p[1] / t.isc + t.pz];
await settleAt(c.x, c.z, 60000);
const M = EARTH.mats, nm = m => m === M.road ? 'road' : m === M.jun ? 'jun' : m === M.paint ? 'paint' : m === M.paintY ? 'paintY' : m === M.struct ? 'st' : m === M.props ? 'props' : m === M.sig ? 'sig' : m === M.bldW ? 'bld' : m === M.roof ? 'roof' : m === M.water ? 'water' : m && m.type === 'ShaderMaterial' ? 'shader' : (m && m.map ? 'land?' : (m && m.type) || '?');
const out = {}; const rc = new THREE.Raycaster();
for (const key of window._keys || ['jc', 'jg']) { let J = null; for (const t of tiles()) for (const p of t.r90[key] || []) { const [x, z] = world(t, p), d = Math.hypot(x - c.x, z - c.z); if (!J || d < J.d) J = { x, z, d, dx: p[3], dz: p[4] }; } if (!J) continue; await settleAt(J.x, J.z, 30000);
  const rows = []; for (let q = -12; q <= 12; q++) { const x = J.x + J.dx * q * 1.5, z = J.z + J.dz * q * 1.5, g = EARTH.ground(x, z), r = EARTH.surf(x, z, g + 5); rc.set(new THREE.Vector3(x, g + 50, z), new THREE.Vector3(0, -1, 0)); const hits = rc.intersectObjects(EARTH.root.children, true).filter(h => h.object.visible && h.object.parent && h.object.parent.visible);
    rows.push([q * 1.5, +g.toFixed(2), +r.toFixed(2), EARTH.sk, hits.slice(0, 3).map(h => nm(h.object.material) + '@' + h.point.y.toFixed(2)).join(' ')]); }
  out[key] = { d: Math.round(J.d), rows }; }
return JSON.stringify(out);
