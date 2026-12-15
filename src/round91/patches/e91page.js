// ==== ROUND 91: THE EARTH EVERYWHERE (the page's own parts) ====
// (a tree's or a lamp's material thinned by each instance's own distance: all drawn within near, a share falling to none
// at far - which ones by a hash of the place, so the same ones stay - the rest folded to nothing in the vertex shader)
function e91Fade(mat, near, far) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => { if (prev) prev(sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n  { vec4 ip = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); float dd = length(ip.xz - cameraPosition.xz); float hh = fract(sin(dot(floor(ip.xz * 3.0), vec2(12.9898, 78.233))) * 43758.5453);\n    if (dd > ' + near.toFixed(1) + ' + ' + (far - near).toFixed(1) + ' * (1.0 - hh)) transformed *= 0.0; }\n#endif'); };
  mat.customProgramCacheKey = () => 'e91fade' + near + ':' + far + (prev ? 'p' : '');
  return mat;
}

// ---- the land's pictures: each country's own open aerial photographs where it has them (E91SRC: its mapping agency's,
// up to zoom 17 - about a metre a pixel - round the car, the US's to 16), else Sentinel-2 from space; a tile the service
// has nothing for (an error, or a blank past its border) taken from space instead. Each darkened by its k - linear, as
// the game's colours given as numbers are - so their mean brightness matches the rest of the world's: measured on 18
// tiles of a town and of countryside each, theirs 86-117 of 255 against Sentinel-2's 80, which is darkened by
// '#c4c2ba', 0.55 in linear terms; k = 0.55 x 80 / theirs ----
// (the zoom of the picture for a land node: the finest a country's own service there has, else space's zoom 14)
function e91ImgZoom(z, x, y) { const S = z >= 12 ? e91Srcs(z, x, y) : []; return S.length ? Math.min(z, Math.max(...S.map(s => s.max))) : Math.min(z, 14); }
function e91Try(s, z, x, y) {
  return fetch(e91Url(s, z, x, y)).then(r => r.ok ? r.blob() : null).then(b => b && b.size >= 2000 ? createImageBitmap(b, { imageOrientation: 'flipY' }) : null)
    .then(bm => { if (!bm) return null; if (e91Blank(bm)) { if (bm.close) bm.close(); return null; }
      const t = new THREE.Texture(bm); t.flipY = false; t.needsUpdate = true; (t.userData || (t.userData = {})).nat = s.id; t.userData.k = s.k;
      t.addEventListener('dispose', () => { if (bm.close) bm.close(); }); return t; }).catch(() => null);
}
// (which services there are pictures from, learnt a zoom-14 square at a time: the first tile asked of a service in a
// square finds out whether it covers it, the others waiting for that answer rather than all asking at once)
const E91AREA = new Map();
async function e91Nat(z, x, y) {
  const d = Math.max(0, z - 14);
  for (const s of E91SRC) { const b = s.box, [lat, lon] = e91LatLon(z, x, y); if (z > s.max || !(lat >= b[0] && lat <= b[2] && lon >= b[1] && lon <= b[3])) continue;
    const k = s.id + '/' + (x >> d) + '/' + (y >> d), a = E91AREA.get(k);
    if (a === false) continue;
    if (a && a.then) { if (!(await a)) continue; const t = await e91Try(s, z, x, y); if (t) return t; continue; }
    if (a === true) { const t = await e91Try(s, z, x, y); if (t) return t; continue; }
    let done; E91AREA.set(k, new Promise(r => done = r)); const t = await e91Try(s, z, x, y); E91AREA.set(k, !!t); done(!!t); if (t) return t; }
  return null;
}
function e91Image(E, z, x, y, res, rej) {
  const L = E.texLoader || (E.texLoader = new THREE.TextureLoader()); L.setCrossOrigin('anonymous');
  const eox = (zz, xx, yy) => `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${zz}/${yy}/${xx}.jpg`;
  const s2 = () => { if (z <= 14) return L.load(eox(z, x, y), res, undefined, rej); const s = z - 14, f = 1 << s, qx = x - ((x >> s) << s), qy = y - ((y >> s) << s);
    L.load(eox(14, x >> s, y >> s), t => { t.repeat.set(1 / f, 1 / f); t.offset.set(qx / f, (f - 1 - qy) / f); res(t); }, undefined, rej); };
  if (z < 12) return s2();
  e91Nat(z, x, y).then(t => t ? res(t) : s2(), () => s2());
}

// ---- the land up close: a picture from above is a metre a pixel at best (Sentinel-2's ten), soft at the car's eye; a
// grain over it - three octaves of noise, finer ones fading in nearer, as grass where the picture is green and as grit
// where it's grey or bare - so the ground reads as ground rather than a blur, the picture's own colours kept ----
const E91DETAIL_V = 'varying vec3 vW91;\n';
const E91DETAIL_F = 'varying vec3 vW91;\nfloat e91h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }\n' +
  'float e91n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(e91h(i), e91h(i + vec2(1.0, 0.0)), f.x), mix(e91h(i + vec2(0.0, 1.0)), e91h(i + vec2(1.0, 1.0)), f.x), f.y); }\n';
function e91Detail(sh) {
  sh.vertexShader = E91DETAIL_V + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vW91 = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  sh.fragmentShader = E91DETAIL_F + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n' +
    '  { float dd = length(vW91 - cameraPosition); if (dd < 320.0) { vec2 p = vW91.xz; vec3 c = diffuseColor.rgb;\n' +
    '    float gr = clamp((c.g - max(c.r, c.b)) * 8.0, 0.0, 1.0), fa = 1.0 - smoothstep(130.0, 320.0, dd), fb = 1.0 - smoothstep(45.0, 120.0, dd), fc = 1.0 - smoothstep(9.0, 28.0, dd);\n' +
    '    float a = e91n(p * 0.23) + 0.5 * e91n(p * 0.61 + 7.0), b = e91n(p * 2.3 + 17.0), q = e91n(p * 11.0 + 41.0);\n' +
    '    float v = 1.0 + fa * (a - 0.75) * mix(0.16, 0.24, gr) + fb * (b - 0.5) * mix(0.14, 0.26, gr) + fc * (q - 0.5) * mix(0.16, 0.3, gr);\n' +
    '    diffuseColor.rgb = c * v + vec3(-0.012, 0.01, -0.016) * gr * fb * (b - 0.5); } }');
}
