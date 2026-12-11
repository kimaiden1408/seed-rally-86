// ==== ROUND 90: THE EARTH'S ROAD PARTS, DRAWN (made in the Earth's worker: see e90w.js) ====
// The worker's settings: the country marking rules (the real-roads courses' own, RW_RG - see rwRules) for its squares,
// each square's country from Overture's division areas there, or a packed place's own (no division areas in its pack)
const R90_PACKCC = { alps: 'CH', turini: 'FR' };
function r90Cfg() { return { rg: { D: RW_RGD, G: RW_RG, C: RW_RGC }, cch: E89_PLACES.filter(p => p.pack && R90_PACKCC[p.pack]).map(p => ({ la: p.lat, lo: p.lon, r: 60, cc: R90_PACKCC[p.pack] })) }; }
// The props' atlas: their signs' faces, drawn once - cells of 128 px in a square of 512 (the worker's r90UV): 0 white,
// 1 a stop sign, 2 give way, 3 Japan's stop sign, 4 a bus stop's, 5 a delineator's face, 6 a wooden fence, 7 a metal
// railing, 9-11 the signs' backs (an octagon, a triangle, a disc) - each shape cut out by its transparency
let R90ATLAS = null;
function r90Atlas() {
  if (R90ATLAS) return R90ATLAS; const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d'), C = 128;
  const cell = (i, f) => { g.save(); g.translate((i % 4) * C, Math.floor(i / 4) * C); f(); g.restore(); };
  const oct = r => { g.beginPath(); for (let q = 0; q < 8; q++) { const a = (q + 0.5) / 8 * Math.PI * 2; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); };
  const tri = (r, cy) => { g.beginPath(); for (let q = 0; q < 3; q++) { const a = Math.PI / 2 + q / 3 * Math.PI * 2; g.lineTo(64 + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); }; // (pointing down)
  const disc = r => { g.beginPath(); g.arc(64, 64, r, 0, Math.PI * 2); };
  const text = (s, px, y, col) => { g.fillStyle = col; g.font = `bold ${px}px Arial, Helvetica, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 64, y); };
  cell(0, () => { g.fillStyle = '#fff'; g.fillRect(0, 0, C, C); });
  cell(1, () => { oct(60); g.fillStyle = '#f4f4f2'; g.fill(); oct(55); g.fillStyle = '#c4161c'; g.fill(); text('STOP', 33, 66, '#f4f4f2'); });
  cell(2, () => { tri(68, 50); g.fillStyle = '#c4161c'; g.fill(); tri(46, 50); g.fillStyle = '#f4f4f2'; g.fill(); });
  cell(3, () => { tri(68, 50); g.fillStyle = '#f4f4f2'; g.fill(); tri(62, 50); g.fillStyle = '#c8161e'; g.fill(); g.fillStyle = '#f4f4f2'; g.font = 'bold 22px "Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", "Noto Sans JP", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('止まれ', 64, 40); text('STOP', 13, 62, '#f4f4f2'); });
  cell(4, () => { disc(60); g.fillStyle = '#1f7a3a'; g.fill(); disc(50); g.fillStyle = '#f6f6f2'; g.fill(); g.fillStyle = '#20262b'; g.fillRect(36, 44, 56, 34); g.fillStyle = '#f6f6f2'; g.fillRect(41, 49, 21, 12); g.fillRect(66, 49, 21, 12); g.fillStyle = "#20262b"; g.beginPath(); g.arc(46, 80, 6, 0, Math.PI * 2); g.arc(82, 80, 6, 0, Math.PI * 2); g.fill(); });
  cell(5, () => { g.fillStyle = '#f2f2ee'; g.fillRect(0, 0, C, C); g.fillStyle = '#1b1b1b'; g.fillRect(0, 4, C, 40); g.fillStyle = '#f0a020'; g.fillRect(44, 10, 40, 26); });
  cell(6, () => { for (let x = 4; x < 124; x += 17) { g.fillStyle = '#7a6046'; g.fillRect(x, 10, 12, 116); g.fillStyle = '#8c6f52'; g.fillRect(x + 2, 12, 5, 112); } g.fillStyle = '#6c533c'; g.fillRect(0, 36, C, 8); g.fillRect(0, 96, C, 8); }); // (a wooden fence: boards on two rails)
  cell(7, () => { g.fillStyle = '#6f7774'; g.fillRect(0, 6, C, 7); g.fillRect(0, 112, C, 6); g.fillRect(2, 6, 7, 116); g.fillRect(119, 6, 7, 116); for (let x = 14; x < 118; x += 9) g.fillRect(x, 10, 3, 106); }); // (a metal railing)
  cell(9, () => { oct(60); g.fillStyle = '#fff'; g.fill(); });
  cell(10, () => { tri(68, 50); g.fillStyle = '#fff'; g.fill(); });
  cell(11, () => { disc(60); g.fillStyle = '#fff'; g.fill(); });
  const tx = new THREE.CanvasTexture(cv); tx.anisotropy = 4; R90ATLAS = tx; return tx;
}
// The materials: the props (their colours, their signs' faces from the atlas), yellow paint, the wires, and the signals'
// lamps - each lit by its phase: a 60 s cycle, each of a junction's two axes green 26 s, amber 3, red 31 (with the red
// and amber together for its last 2 s where the country shows them so), the junctions' cycles offset
function r90Mats(M) {
  if (M.props) return M; M.props = new THREE.MeshLambertMaterial({ vertexColors: true, map: r90Atlas(), alphaTest: 0.5, side: THREE.DoubleSide });
  M.paintY = M.paint.clone(); M.paintY.color = new THREE.Color(0xdcae3c); M.paintY.onBeforeCompile = M.paint.onBeforeCompile;
  // (wires: a line a pixel wide whatever their distance - so faded out from 150 m to 450 m, as the poles go)
  M.wire = new THREE.LineBasicMaterial({ color: 0x1e2022, transparent: true, opacity: 0.85, depthWrite: false });
  M.wire.onBeforeCompile = sh => { sh.vertexShader = 'varying float vWD;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vWD = -mvPosition.z;'); sh.fragmentShader = 'varying float vWD;\n' + sh.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity * (1.0 - smoothstep(150.0, 450.0, vWD)) );'); }; M.wire.customProgramCacheKey = () => 'r90wire';
  // (a junction's asphalt - its middle and its rounded corners - the road's own texture, laid as its widest road's runs
  // through it (see r90JUV); across, beyond the middle seven tenths of the texture - its edges dusty - folded back)
  M.jun.onBeforeCompile = sh => { roadLampShader(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP
  vec2 uvJ = vec2(0.15 + 0.7 * (1.0 - abs(fract((vUv.x - 0.15) / 1.4) * 2.0 - 1.0)), vUv.y);
  vec4 texelColor = mapTexelToLinear(texture2D(map, uvJ)); diffuseColor *= texelColor;
#endif`); }; M.jun.customProgramCacheKey = () => 'r90jun'; M.jun.needsUpdate = true;
  const U = { value: 0 }; M.sigU = U; M.sig = new THREE.MeshBasicMaterial({ color: 0xffffff });
  M.sig.onBeforeCompile = sh => { sh.uniforms.uT = U;
    sh.vertexShader = 'attribute vec3 aWn;\nvarying vec3 vSig;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vSig = aWn;');
    sh.fragmentShader = 'uniform float uT;\nvarying vec3 vSig;\n' + sh.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', [
      'float li = vSig.x, gp = vSig.y, ra = step(1.5, gp), g1 = mod(gp, 2.0), t = mod(uT + vSig.z * 60.0 + g1 * 30.0, 60.0), on;',
      'if (li < 0.5) on = step(29.0, t); else if (li < 1.5) on = clamp(step(26.0, t) * (1.0 - step(29.0, t)) + ra * step(58.0, t), 0.0, 1.0); else on = 1.0 - step(26.0, t);',
      'vec3 lc = li < 0.5 ? vec3(1.0, 0.13, 0.08) : li < 1.5 ? vec3(1.0, 0.6, 0.05) : vec3(0.1, 1.0, 0.6);',
      'vec4 diffuseColor = vec4(mix(lc * 0.06, lc * 1.7, on), opacity);'].join('\n')); };
  return M;
}
{ const m0 = EARTH.materials; EARTH.materials = function () { return r90Mats(m0.call(this)); }; }
Object.assign(EARTH, {
  // (a square's wires: lines)
  wires90(g, W, M) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(W, 3)); geo.computeBoundingSphere(); const L = new THREE.LineSegments(geo, M.wire); L.matrixAutoUpdate = false; L.frustumCulled = true; g.add(L); return L; },
  // (the signals' clock)
  sig90() { const M = this.mats; if (M && M.sigU) M.sigU.value = performance.now() / 1000; }
});
