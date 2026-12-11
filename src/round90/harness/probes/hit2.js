const c = G.car; EARTH.noRebase = true;
const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < 60000) { EARTH.pump({ x: c.x, y: c.y + 30, z: c.z, cx: c.x, cz: c.z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 12) break; } else quiet = 0; }
const M = EARTH.mats, nm = m => { for (const k in M) if (M[k] === m) return k; return m && m.type || '?'; };
const rc = new THREE.Raycaster(), rows = [];
for (let d = -10; d <= 90; d += 5) { const x = c.x + Math.sin(c.psi) * d, z = c.z + Math.cos(c.psi) * d, g = EARTH.ground(x, z), tp = EARTH.top(x, z); rc.set(new THREE.Vector3(x, g + 60, z), new THREE.Vector3(0, -1, 0));
  const hits = rc.intersectObjects(EARTH.root.children, true).filter(h => { for (let p = h.object; p; p = p.parent) if (!p.visible) return false; return true; });
  rows.push([d, +g.toFixed(2), +tp.toFixed(2), hits.slice(0, 4).map(h => nm(h.object.material) + (h.object.userData.p90 ? '/' + h.object.userData.p90 : '') + '@' + h.point.y.toFixed(2)).join(' ')]); }
return JSON.stringify(rows);
