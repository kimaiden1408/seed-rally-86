// Usage from the repo root with Playwright and Chromium installed
// node src/round202/check.cjs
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
    const audit = fs.readFileSync(path.join(__dirname, 'audit202.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit202.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit202.csv across 32 headings.');
    const {measured: inspect, elevation} = await page.evaluate(exterior);
    const expectedPoints = fs.readFileSync(path.join(__dirname,'profile202.csv'),'utf8').trim().split(/\r?\n/).slice(1);
    assert.equal(expectedPoints.length,25);
    assert.equal(elevation.length,expectedPoints.length);
    let i=0;
    for(const point of elevation){
      const [view,name,x,y,dx,dy,error,dx202,dy202,error202] = expectedPoints[i++].split(',');
      assert.deepEqual(point,{view,feature:name,x:+x,y:+y,dx:+dx202,dy:+dy202,errorPx:+error202});
    }
    for(const view of ['side','plan']){
      const points=elevation.filter(r=>r.view===view);
      const rms=Math.sqrt(points.reduce((sum,r)=>sum+r.errorPx**2,0)/points.length);
      console.log(view,points.length,'points, RMS',rms.toFixed(2),'px');
    }
    assert.equal(inspect.length, 30);
    assert.ok(inspect.every(row => row.ok && Number.isFinite(row.measured)));
    console.table(inspect);
    const impact = fs.readFileSync(path.join(__dirname, 'impact202.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact202.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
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
  // FIA form 1706, scan of page 7. Render the long edge at 2550 px, crop
  // 1250 x 920 centred horizontally, ending 53 px above the bottom edge.
  // Compare the same hard points on both meshes. Each projection is scaled
  // separately to accommodate the two drawings on the scanned sheet.
  function measure(rows) {
   const at=(u,j)=>rows.find(r=>r.u===u).pts.at(j);
   const targets=[
     ['side','bonnet front',86,208,at(-729,-1)],
     ['side','bonnet over front axle',226,185,at(0,-1)],
     ['side','scuttle centre',358,182,at(690,-1)],
     ['side','windscreen top',461,117,at(900,-1)],
     ['side','A post foot',412,191,at(937,11)],
     ['side','A post head',489,124,at(937,12)],
     ['side','door glass foot',597,190,at(1916,11)],
     ['side','door glass head',599,121,at(1916,12)],
     ['side','louvre leading foot',678,186,at(2250,11)],
     ['side','louvre leading head',636,121,at(2250,12)],
     ['side','louvre trailing foot',723,185,at(2540,11)],
     ['side','louvre trailing head',671,127,at(2540,12)],
     ['side','backlight top',709,114,at(2619,-1)],
     ['side','backlight centre foot',849,188,at(3011,-1)],
     ['side','boot trailing edge',958,201,at(3785,-1)],
     ['plan','front screen middle',362,685,at(690,-1)],
     ['plan','upper screen middle',460,685,at(900,-1)],
     ['plan','bonnet corner',86,592,at(-729,15)],
     ['plan','bonnet at scuttle',336,565,at(560,15)],
     ['plan','side glass lower leading end',410,551,at(937,11)],
     ['plan','backlight upper middle',715,685,at(2619,-1)],
     ['plan','backlight lower middle',855,685,at(3011,-1)],
     ['plan','backlight bottom corner',779,565,at(3011,15)],
     ['plan','boot front centre',857,685,at(3150,-1)],
     ['plan','boot outer front',815,562,at(3150,15)]
   ];
   return targets.map(([view,feature,x,y,[half,height,u]])=>{
     const side=view==='side';
     const px=side?226.5+u*545.5/2815:232.5+u*915/4750;
     const py=side?353-height*246/1330:685-half*331/1790;
     return {view,feature,x,y,dx:+(px-x).toFixed(2),dy:+(py-y).toFixed(2),errorPx:+Math.hypot(px-x,py-y).toFixed(2)};
   });
  }

  const S = G.spec = carById('galliot_v8');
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
      const expected = { head: 2, tail: 2, aux: 4, fog: 0 };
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
      check(m.design.glRows.length === glU202.length, 'loft stations');
      check(m.design.glRows.every(r => r.pts.every(q => q.every(Number.isFinite))), 'shell points');
      check(m.bay.exhaust.tips.length === 2 && m.bay.exhaust.tips.every(p => p[0] > .4), 'paired left outlets');
      check(segs.filter(s=>s.g===LAMP_KIND.head && s.cell==='hround').length===4, 'paired circular headlamp optics');
      check(m.design.glRows.find(row=>row.u===0).pts[8][0]===880, 'FIA sheet 1 front width');
      check(m.design.glRows.find(row=>row.u===2815).pts[8][0]===891, 'FIA sheet 1 rear width');
      elevation=measure(m.design.glRows);
    } finally {
      dropCarMesh(m);
    }
  }
  return {measured, elevation};
}
check().catch(error => { console.error(error); process.exitCode = 1; });
