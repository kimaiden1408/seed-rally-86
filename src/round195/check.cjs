// Usage from the repo root with Playwright and Chromium installed
// node src/round195/check.cjs
// Use the same local Three.js r128 file that the game loads.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');

async function check() {
  const file = path.resolve(__dirname, '../../index.html');
  const pageBytes = fs.readFileSync(file);
  assert.deepEqual(zlib.gunzipSync(fs.readFileSync(file + '.gz')), pageBytes);
  assert.deepEqual(zlib.brotliDecompressSync(fs.readFileSync(file + '.br')), pageBytes);
  const html = pageBytes.toString();
  const three = fs.readFileSync(path.resolve(__dirname, '../../vendor/three.r128.min.js'));
  // Just the car factory and simulation, with the game's main loop stopped.
  const source = html.replace('\ninit();\n</script>', '\n</script>');
  assert.ok(source !== html);
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.endsWith('/three.r128.min.js')) return route.fulfill({ body: three, contentType: 'application/javascript' });
      if (url === 'https://test.invalid/') return route.fulfill({ body: source, contentType: 'text/html' });
      return route.fulfill({ body: '' });
    });
    await page.goto('https://test.invalid/');
    const audit = fs.readFileSync(path.join(__dirname, 'audit195.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit195.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit195.csv across 32 headings.');
    console.table(await page.evaluate(verifyCabins));
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

function verifyCabins() {
  const test = (ok, message) => { if (!ok) throw Error(message); };
  const rows = [], kit = carFactoryG4, barque = 'barque_21t';
  function build(id, options = {}) {
    const m = kit.buildRig(id, options);
    const mesh = m.root.getObjectByName('InteriorMesh'), aux = m.I?.g35 || [];
    if (mesh) {
      for (const [key, attr] of Object.entries(mesh.geometry.attributes)) {
        test(attr.array.every(Number.isFinite), id + ' invalid ' + key);
      }
      const joints = mesh.geometry.attributes.skinIndex.array;
      test(joints.every(k => k < mesh.skeleton.bones.length), id + ' invalid joint');
      if (id === barque) {
        const extra = options.look ? (options.look.gauges === 'pillar' ? 2 : 3) : 0;
        test(aux.length === 5 + extra, 'Missing gauge');
        test(aux.every(({ bone }, i) => bone === mesh.skeleton.bones[i + 7] && joints.includes(i + 7)), 'Overlapping gauge bones');
        test(m.trip && m.crewRig, 'Missing trip meter or crew');
        test(m.crewRig.R.look.seat === (options.look ? 0 : 'barque'), 'Wrong seat');
        test(m.crewRig.R.era.wheel.style === (options.look ? 'classic' : 'barque'), 'Wrong wheel');
      } else {
        test(!m.trip && !m.compoundBoostBar, 'Unexpected instrument in ' + id);
      }
    } else test(options.ghost, 'Missing cabin in ' + id);
    rows.push({ id, quality: Gfx.level, trim: options.ghost ? 'ghost' : options.look?.gauges || 'stock', aux: aux.length });
    return m;
  }

  Gfx.level = 'high';
  for (const id of Object.keys(kit.designs)) if (id !== barque) build(id);
  const spec = kit.specOf(barque);
  for (const quality of ['high', 'vlow']) {
    Gfx.level = quality;
    build(barque, { ghost: true });
    for (const gauges of ['centre', 'pillar', 'triple']) {
      build(barque, { look: lkClean({ gauges, wheel: 'wood', seat: 'low', belt: 'blue', cage: 'body' }) });
    }
    const m = build(barque);
    const c = { u: 130 / 3.6, rpm: 5000, gear: 4, lastThr: 0.75, delta: 0, boost: 0.75, es: { Tc: 85 } };
    Object.assign(G, { mesh: m, car: c, T: { startIdx: 0 }, odo: 12340, prog: 350, splitIdx: [100, 400] });
    for (let i = 0; i < 110; i++) {
      c.delta = 0.35 * Math.sin(0.12 * i);
      if (i === 13) c.gear = 3;
      animateInterior(m, c, spec, 1 / 30, i >= 50 && i < 65, true, 0);
    }
    test(!window.__crewErr, 'Crew animation failed');
    const near = (a, b) => Math.abs(a - b) < 0.001;
    test(near(m.I.tach.rotation.z, 0), 'Tachometer at 5000 rpm');
    test(near(m.I.g35.find(g => g.dial === 12).bone.rotation.z, 0), 'Speedometer at 130 km/h');
    test(near(m.I.boost.rotation.z, (0.75 - 1.5 * (1 + 0.75 * 1.1) / 3) * Math.PI), 'Boost pressure');
    test(m.I.g35.every(g => Number.isFinite(g.bone.rotation.z)), 'Invalid gauge angle');
    test(near(m.trip.x, 12.34) && near(m.trip.y, 0.25 * STEP), 'Trip meter after a split');
    G.odo = 500;
    G.prog = 90;
    animateInterior(m, c, spec, 1 / 30, false, true, 0);
    m.sync({ boost: 1 });
    test(near(m.I.boost.rotation.z, (0.75 - 1.5 * 2.1 / 3) * Math.PI), '1.1 bar at full boost');
    test(near(m.trip.x, 0.5) && near(m.trip.y, 0.09 * STEP), 'Trip meter after rewinding');
  }
  return rows;
}
check().catch(error => { console.error(error); process.exitCode = 1; });
