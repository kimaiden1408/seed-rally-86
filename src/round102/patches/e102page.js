// ======== round 102: the car parks' surfaces (the Earth's worker's n102Lots) ========
// (asphalt worn even all over - the road's texture has its wheels' tracks along it, which a car park hasn't - with oil
// stains where the cars stand; gravel likewise. World-mapped, 8 m a repeat)
function n102LotTex(kind) { const key = 'lot102:' + kind; if (TEX[key]) return TEX[key];
  const [c, g] = cnv(256, 256), P = kind === 'grv' ? ['#9b8a6c', ['#8f7e61', '#a6957a', '#857559', '#b3a286']] : ['#4c4e51', ['#46484b', '#525457', '#424447', '#56585b']];
  g.fillStyle = P[0]; g.fillRect(0, 0, 256, 256); speckle(g, 256, 256, 4200, P[1], 1.6);
  for (let i = 0; i < 26; i++) { const x = Math.random() * 256, y = Math.random() * 256, r = 6 + Math.random() * 16, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, kind === 'grv' ? 'rgba(90,76,56,0.25)' : 'rgba(20,20,22,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 10; i++) { const x = Math.random() * 256, y = Math.random() * 256, r = 18 + Math.random() * 30, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, kind === 'grv' ? 'rgba(200,186,160,0.12)' : 'rgba(120,122,124,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return TEX[key] = t; }
