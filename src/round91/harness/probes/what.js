// (round 91: what's drawn under given points - a ray straight down at each of window._pts [x, z] - its object's name,
// material type and program key, and the texture it shows)
const P = window._pts || [[0, 0]], out = [];
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
EARTH.noRebase = true;
const t0 = performance.now(); while (performance.now() - t0 < 40000) { EARTH.pump({ x: P[0][0], y: EARTH.top(P[0][0], P[0][1]) + 30, z: P[0][1], cx: P[0][0], cz: P[0][1] }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); }
scene.updateMatrixWorld(true);
const rc = new THREE.Raycaster();
for (const [x, z] of P) { rc.set(new THREE.Vector3(x, 5000, z), new THREE.Vector3(0, -1, 0)); rc.far = 10000;
  const vis = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const hits = rc.intersectObjects(scene.children, true).filter(h => vis(h.object)).slice(0, 3).map(h => { const m = Array.isArray(h.object.material) ? h.object.material[0] : h.object.material; let path = []; for (let o = h.object; o && path.length < 4; o = o.parent) path.push(o.name || o.type);
    return { y: +h.point.y.toFixed(2), path: path.join('<'), mat: m && m.type, key: m && m.customProgramCacheKey ? m.customProgramCacheKey() : '', map: m && m.map ? (m.map.image ? (m.map.image.width + 'x' + m.map.image.height + ' ' + (m.map.image.src || m.map.image.constructor.name).slice(-60)) : 'noimg') : null, col: m && m.color ? m.color.getHexString() : '', nat: m && m.map && m.map.userData ? JSON.stringify(m.map.userData) : null, id: m && m.id, ver: m && m.version }; });
  out.push({ x, z, hits }); }
return JSON.stringify(out, null, 1);
