// Usage from the repo root with Playwright and Chromium installed
// node src/round198/check.cjs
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
    if (page.routeWebSocket) await page.routeWebSocket('**/*', () => {});
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.endsWith('/three.r128.min.js')) return route.fulfill({ body: three, contentType: 'application/javascript' });
      if (url === 'https://test.invalid/') return route.fulfill({ body: source, contentType: 'text/html' });
      return route.fulfill({ body: '' });
    });
    await page.goto('https://test.invalid/', {timeout: 90000});
    const audit = fs.readFileSync(path.join(__dirname, 'audit198.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit198.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit198.csv across 32 headings.');
    const {measured: inspect, elevation} = await page.evaluate(exterior);
    console.table(elevation);
    assert.ok(elevation.every(point => point.errorPx < 9), 'Check SC side profile against the drawing');
    console.log('Side elevation RMS', Math.sqrt(elevation.reduce((sum,p) => sum + p.errorPx**2, 0)/elevation.length).toFixed(2), 'px');
    assert.equal(inspect.length, 30);
    assert.ok(inspect.every(row => row.ok && Number.isFinite(row.measured)));
    console.table(inspect);
    const impact = fs.readFileSync(path.join(__dirname, 'impact198.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact198.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.equal(cases.length, 20);
    for (const line of cases) {
      const [light, scenario, ...expected] = line.split(',');
      const arg = JSON.stringify([light === 'night', scenario]);
      const got = await page.evaluate('(\n' + impact + '\n)(' + arg + ')');
      assert.equal(got[0], 'pass');
      assert.deepEqual(got, expected);
    }
    console.log('All 20 panel and impact cases passed.');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}


function exterior() {
  const S = G.spec = carById('ketch_30');
  const check = (ok, label) => { if (!ok) throw Error(label); };
  Gfx.level = 'high';
  let measured, elevation;
  for (const night of [false, true]) {
    const m = buildCarMesh(S, false, night);
    try {
      CarLights.glowFor(m);
      const d = carFactory.debugInspectCar(S.id, { car: m, quiet: true });
      check(!d.issues.length, d.issues.join(', '));
      measured = d.landmarks;
      const expected = { head: 2, tail: 2, aux: night ? 4 : 0, fog: night ? 2 : 0 };
      for (const [name, count] of Object.entries(expected)) {
        const lamps = m.lamps.filter(l => l.kind === name);
        check(lamps.length === count, name);
        for (const {p: [x, y, z]} of lamps) {
          check(lamps.some(l => Math.hypot(l.p[0]+x, l.p[1]-y, l.p[2]-z) < 1e-6), 'unpaired ' + name);
        }
      }
      const segs = lampSegments(m.lamps);
      for (const mode of ['tail', 'stop', 'rev']) {
        check(segs.filter(s => s.g === LAMP_KIND[mode]).length === 2, mode);
      }
      const faces = m._faces.geometry.attributes.position;
      check(faces.array.every(Number.isFinite), 'lamp geometry');
      check(m.panels.every(p => p.hinge && p.latch), 'opening hardware');
      check(m.design.keRows.length === keU198.length, 'loft stations');
      check(m.design.keRows.every(r => r.pts.every(q => q.every(Number.isFinite))), 'shell points');
      // 1979 SC coupe drawing enlarged to 980 px. The wheel centres
      // establish horizontal scale independently of the mesh. Compare
      // only shared shell points, excluding the rally aprons and ducktail.
      const at = (u, j) => m.design.keRows.find(row => row.u === u).pts.at(j);
      const pixelScale = (721 - 225) / 2272;
      elevation = [
        ['bonnet shut line', 50, 179, at(-813, -1)],
        ['lamp crown', 111, 119, at(-510, 11)],
        ['front wing', 225, 109, at(0, 11)],
        ['cowl', 335, 93, at(680, -1)],
        ['A foot', 398, 106, at(749, 10)],
        ['A head', 461, 38, at(749, 11)],
        ['vent foot', 451, 105, at(1041, 10)],
        ['vent head', 478, 38, at(1041, 11)],
        ['B foot', 597, 107, at(1693, 10)],
        ['B head', 627, 48, at(1693, 11)],
        ['quarter tip', 732, 97, at(2272, 11)],
        ['roof crown', 514, 10, at(1320, -1)],
        ['rear glass head', 661, 32, at(2272, -1)],
        ['rear glass foot', 792, 86, at(2516, -1)]
      ].map(([feature, x, y, [, height, u]]) => {
        const dx = 225 + u * pixelScale - x, dy = 300 - height * pixelScale - y;
        return {feature, x, y, errorPx: +Math.hypot(dx,dy).toFixed(2)};
      });
    } finally {
      dropCarMesh(m);
    }
  }
  return {measured, elevation};
}
check().catch(error => { console.error(error); process.exitCode = 1; });
