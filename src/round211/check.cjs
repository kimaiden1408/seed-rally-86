// Usage from the repo root with Playwright and Chromium installed
// node src/round211/check.cjs
// Use the same local Three.js r128 file that the game loads.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');

async function check() {
  const file = path.resolve(__dirname, '../../index.html');
  const pageBytes = fs.readFileSync(file);
  assert.ok(zlib.gunzipSync(fs.readFileSync(file + '.gz')).equals(pageBytes), 'gzip differs from game');
  assert.ok(zlib.brotliDecompressSync(fs.readFileSync(file + '.br')).equals(pageBytes), 'Brotli differs from game');
  const html = pageBytes.toString();
  const fileText=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
  const solo=fileText('Seed-Rally-86-211-Polacca-Solo.html');
  const viewer=fileText('Seed-Rally-86-211-Polacca-Views.html');
  const model=fileText('polacca211.js');
  for(const build of [html,solo,viewer]){
    assert.ok(build.includes(model),'Inconsistent Polacca geometry');
    assert.ok(build.includes("const SR86_BUILD = '211';"),'Stale build number');
    assert.ok(build.includes('const PO_DICT211 = '),'Missing visibility dictionary');
  }
  assert.equal(JSON.parse(fileText('cameras211.json')).length,32);
  assert.equal(JSON.parse(fileText('sources211.json')).length,32);
  assert.ok(viewer.includes('function poHull210(')&&viewer.includes('function poOverlay211('),'Missing comparison geometry or guides');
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
    const audit = fs.readFileSync(path.join(__dirname, 'audit211.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit211.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit211.csv across 32 headings.');
    const profiles=await page.evaluate(exterior);
    assert.equal(profiles.length,2);
    for(const p of profiles){
      for(const name of ['photo','drawing']){
        const expected=fs.readFileSync(path.join(__dirname,name+'211.csv'),'utf8').trim().split(/\r?\n/).slice(1);
        assert.deepEqual(p[name].residuals.map(row=>row.join(',')),expected);
        const previous=fs.readFileSync(path.join(__dirname,'../round210/'+name+'210.csv'),'utf8').trim().split(/\r?\n/).slice(1);
        assert.deepEqual(expected.map(v=>v.split(',').slice(0,3)),previous.map(v=>v.split(',').slice(0,3)));
        const baseline=Math.sqrt(previous.reduce((a,v)=>a+Number(v.split(',').at(-1))**2,0)/previous.length);
        assert.ok(p[name].rms<baseline,'Profile deviates more than Build 210');
        console.log(p.night?'Night':'Day',name,p[name].rms.toFixed(2),'px RMS',p.checked,'side triangles');
      }
    }
    const impact = fs.readFileSync(path.join(__dirname, 'impact211.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact211.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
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

check().catch(error => { console.error(error); process.exitCode = 1; });

function exterior(){
  const S=G.spec=carById('polacca_v4'),reports=[];
  const expect=(ok,why)=>{if(!ok)throw Error(why)};
  for(const night of [false,true]){
    Gfx.level=night?'vlow':'high';
    const m=buildCarMesh(S,false,night);
    CarLights.glowFor(m);
    const inspect=carFactory.debugInspectCar(S.id,{car:m,quiet:true});
    expect(inspect.landmarks.length===30&&inspect.landmarks.every(r=>r.ok&&Number.isFinite(r.measured)),'Body landmarks');
    const axles=m.wheels.map(w=>w.piv.position),fa=axles[0].z;
    const g=m.root.getObjectByName('BodyMesh').geometry,pos=g.attributes.position;
    const box=new THREE.Box3();
    for(const p of g.userData.gb.parts.filter(p=>p.kind==='shell')){
      for(let i=p.start*3;i<p.end*3;i++)box.expandByPoint(new THREE.Vector3().fromBufferAttribute(pos,i));
    }
    const rows=m.design.poRows,at=u=>rows.find(r=>r.u===u);
    const width=u=>2*Math.max(...at(u).pts.map(p=>p[0]));
    expect(width(0)===1685&&width(2330)===1670,'FIA arch widths');
    for(const r of rows){
      for(let j=5;j<r.pts.length;j++)expect(r.pts[j][1]>r.pts[j-1][1],'Fold at '+r.u+' row '+j);
    }
    expect(at(1793).side[7][2]-at(1759).side[7][2]<40,'Door pillar exceeds 40 mm');
    expect(at(1777).pts[6][2]<at(1777).pts[7][2]&&at(1777).pts[7][2]<at(1777).pts[8][2],'Door return');
    const mm=v=>Math.round(v*1000);
    expect(mm(box.max.z-fa)===805&&mm(fa-box.min.z)===3130&&mm(box.max.y)===1300,'Extents');
    expect(mm(fa-axles[2].z)===2330,'Wheelbase');
    const count=k=>m.lamps.filter(l=>l.kind===k).length;
    expect(count('head')===4&&count('aux')===(night?4:0)&&count('tail')===2&&count('rev')===2,'Lamp count');
    for(const s of [-1,1]){
      const heads=m.lamps.filter(l=>l.kind==='head'&&l.p[0]*s>0).sort((x,y)=>s*(x.p[0]-y.p[0]));
      expect(heads.length===2&&heads[0].r>heads[1].r,'Larger inboard lamps');
    }
    for(const l of m.lamps.filter(l=>l.kind==='rev'))expect(l.cells.map(c=>c[1]).join()==='none,rev','Rear light sections');
    // Check both diagonals of every side panel in longitudinal elevation.
    // At the corners the roof rail tapers into the A and C posts.
    let checked=0;
    const side=rows.filter(r=>r.side);
    for(let i=1;i<side.length;i++){
      const l=side[i-1].side,r=side[i].side;
      for(let j=1;j<l.length;j++){
        const q=[l[j-1],r[j-1],r[j],l[j]];
        for(let k=0;k<4;k++){
          const a=q[k],b=q[(k+1)%4],c=q[(k+2)%4];
          const area=(b[2]-a[2])*(c[1]-a[1])-(c[2]-a[2])*(b[1]-a[1]);
          expect(area>0,'Reversed side at '+side[i].u+' row '+j);
          checked++;
        }
      }
    }
    for(const key of ['Body','Glass','Interior']){
      const mesh=m.root.getObjectByName(key+'Mesh').geometry;
      for(const attr of ['position','normal'])expect(mesh.attributes[attr].array.every(Number.isFinite),key+' '+attr);
    }
    // Manual picks from the 790 x 474 four-view drawing and the 710 x 368
    // crop of the works broadside. One scale per view, fixed by the axle span.
    const targets=[
      ['Bonnet nose',at(-805).lid.at(-1),274,87,70,208],
      ['Bonnet above front wheel',at(0).lid.at(-1),363,68,172,184],
      ['Scuttle',at(690).lid.at(-1),413,64,241,178],
      ['Windscreen top',at(690).roof.at(-1),475,23,318,122],
      ['Roof',at(1350).roof.at(-1),518,21,382,118],
      ['A post lower',at(741).side[0],441,70,284,182],
      ['A post upper',at(741).side[7],484,30,331,129],
      ['Door glass front divider',at(927).side[0],466,70,310,182],
      ['Door glass lower rear',at(1759).side[0],556,71,435,182],
      ['Door glass upper rear',at(1759).side[7],556,33,437,131],
      ['Quarter light foot',at(2215).side[0],607,72,506,182],
      ['C post foot',at(2315).side[0],620,74,520,184],
      ['Rear glass base',at(2315).lid.at(-1),632,73,539,181],
      ['Tail edge',at(3130).lid.at(-1),709,88,640,197],
      ['Front arch',at(0).pts[4],363,93,172,211],
      ['Rear arch',at(2330).pts[4],621,97,522,212],
      ['Door sill',at(1350).pts[4],516,140,377,276]
    ];
    function profile(j,x0,y0,span){
      const residuals=targets.map(([label,[,h,u],...target])=>{
        const x=target[j],y=target[j+1],px=x0+span*u/2330,py=y0-span*h/2330;
        return [label,x,y,+px.toFixed(2),+py.toFixed(2),+Math.hypot(px-x,py-y).toFixed(2)]
      });
      const rms=Math.sqrt(residuals.reduce((v,r)=>v+r.at(-1)**2,0)/targets.length);
      return {rms,residuals};
    }
    reports.push({night,checked,photo:profile(2,172,310,350),drawing:profile(0,363.5,160,257.5)});
    dropCarMesh(m);
  }
  return reports;
}
