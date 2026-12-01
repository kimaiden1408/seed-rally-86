// Round 64: each tread as the detailed wheels build it (wvTyreGeo), side by side, lit plainly: a picture to OUT.
const L = require('./lib46'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site64/index.html', OUT = process.argv[3] || 'work/r64/pics/treads.png';
  const H = await L.open(PAGE, { w: 1600, h: 900, offline: true });
  await H.page.waitForFunction(() => typeof wvTyreGeo === 'function' && typeof THREE !== 'undefined' && typeof WV_PAT !== 'undefined' && WV_PAT.gp4, { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const url = await H.page.evaluate(() => {
    const fams = ['slick', 'gp4', 'inter', 'wetv', 'gtwet', 'aw', 'tarmac', 'rwet', 'rx', 'gravel', 'at', 'dirt', 'ff', 'rib'], sc = new THREE.Scene(); sc.background = new THREE.Color('#aab4c0');
    sc.add(new THREE.HemisphereLight(0xffffff, 0x888888, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 3.5); dl.position.set(-3, 4, 5); sc.add(dl);
    fams.forEach((fam, k) => { const flat = fam === 'slick' || fam === 'gp4' || fam === 'inter' || fam === 'wetv' || fam === 'gtwet' || fam === 'aw' || fam === 'rwet' || fam === 'rx' || fam === 'tarmac';
      const g = wvTyreGeo({ R0: 0.33, rb: 0.23, Bw: 0.26, sec: 0.31, tw: 0.28, td: fam === 'gravel' || fam === 'at' ? 0.012 : fam === 'slick' ? 0.004 : 0.006, cd: flat ? 0.002 : 0.004, fam, studs: 0, sh: 0, N: 64 });
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x6a6a70, roughness: 0.7 })); m.position.set((k % 7 - 3) * 0.8, k < 7 ? 0.42 : -0.42, 0); m.rotation.y = 0.5; sc.add(m); });
    const cam = new THREE.PerspectiveCamera(30, 1600 / 900, 0.1, 50); cam.position.set(0, 0.2, 6.6); cam.lookAt(0, 0, 0);
    const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(1600, 900, false); r.render(sc, cam); return [r.domElement.toDataURL('image/png'), fams];
  });
  fs.writeFileSync(OUT, Buffer.from(url[0].split(',')[1], 'base64')); console.log(url[1].join(', '), 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 3))); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
