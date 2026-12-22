// Usage from the repo root with Playwright and Chromium installed
// node src/round207/check.cjs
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
    const audit = fs.readFileSync(path.join(__dirname, 'audit207.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit207.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit207.csv across 32 headings.');
    const profiles=await page.evaluate(exterior);
    assert.equal(profiles.length,2);
    const expectedProfile=fs.readFileSync(path.join(__dirname,'profile207.csv'),'utf8').trim().split(/\r?\n/).slice(1);
    function rmsFromFile(file){
      const errors=fs.readFileSync(path.join(__dirname,file),'utf8').trim().split(/\r?\n/).slice(1)
        .map(row=>Number(row.split(',').at(-1)));
      assert.equal(errors.length,19);
      return Math.sqrt(errors.reduce((sum,x)=>sum+x*x,0)/errors.length);
    }
    const previousPhoto=rmsFromFile('profile206.csv');
    const previousDrawing=rmsFromFile('drawing206.csv');
    const expectedDrawing=fs.readFileSync(path.join(__dirname,'drawing207.csv'),'utf8').trim().split(/\r?\n/).slice(1);
    for(const result of profiles){
      assert.deepEqual(result.residuals.map(row=>row.join(',')),expectedProfile);
      assert.deepEqual(result.side.residuals.map(row=>row.join(',')),expectedDrawing);
      assert.ok(result.rms<previousPhoto && result.side.rms<previousDrawing,'Both projections improve over 206');
      console.log(result.night?'Night':'Day',result.bare,result.overall,'mm, side RMS',result.rms.toFixed(2),'px, outline RMS',result.side.rms.toFixed(2),'px,',result.joints.triangles,'triangles checked for folds');
    }
    const impact = fs.readFileSync(path.join(__dirname, 'impact207.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact207.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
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

function exterior() {
  function pillarChecks(m) {
    // Test both diagonals. Projecting onto longitudinal position and
    // height minus half-width unwraps the side and roof into one chart.
    const rows=m.design.yaRows;
    const at=u=>rows.find(r=>r.u===u).pts;
    let triangles=0, minimum=Infinity;
    function orientation(a,b,c,sign) {
      const h=p=>p[1]-p[0];
      const det=(b[2]-a[2])*(h(c)-h(a))-(c[2]-a[2])*(h(b)-h(a));
      minimum=Math.min(minimum,sign*det);
      if(!(sign*det>0))throw Error('Collapsed or folded pillar cell at '+JSON.stringify([a,b,c]));
    }
    function cell(q,sign) {
      for(let i=0;i<4;i++)orientation(q[i],q[(i+1)%4],q[(i+2)%4],sign);
      triangles+=2;
    }
    for(const back of [false,true]){
      const {courses,fan}=yaPost207(at,back),sign=back?-1:1;
      for(const t of fan)orientation(...t,sign);
      triangles+=fan.length;
      for(let i=1;i<courses.length;i++){
        const a=courses[i-1],b=courses[i];
        for(let j=1;j<a.length;j++)cell([a[j-1],b[j-1],b[j],a[j]],sign);
      }
    }
    for(let i=1;i<rows.length;i++){
      const {u,pts:a}=rows[i-1],b=rows[i].pts;
      if(u<299||u>=3285)continue;
      for(let j=10;j<a.length-1;j++){
        if(j===11&&u>=660&&u<2372){
          for(let k=1;k<yaRise207.length;k++){
            const l=yaRise207[k-1],h=yaRise207[k];
            cell([yaPane207(a,l),yaPane207(b,l),yaPane207(b,h),yaPane207(a,h)],1);
          }
        }else if(a[j]&&b[j]&&a[j+1]&&b[j+1])cell([a[j],b[j],b[j+1],a[j+1]],1);
      }
    }
    return {triangles,minimum};
  }
  const S=G.spec=carById('yawl_20t'),reports=[];
  Damage.mode='real';
  const expect=(value,why)=>{if(!value)throw Error(why)};
  // Side elevation, Vercity 971889. Manual pick coordinates on the
  // original 900 x 675 image. Use one scale from the axle centres.
  const points=[
    ['Bonnet at axle',0,23,697,303],
    ['Scuttle',390,23,632,297],
    ['A post at belt',660,11,565,309],
    ['A post at header',660,12,511,236],
    ['Roof at front gutter',660,15,516,224],
    ['Roof at centre post',1618,23,384,218],
    ['Door glass upper rear',1618,12,384,236],
    ['Door glass lower rear',1618,11,391,308],
    ['Quarter glass lower front',1661,11,382,307],
    ['Quarter glass upper front',1661,12,375,236],
    ['Quarter glass top rear',2372,12,291,240],
    ['Quarter glass bottom rear',2372,11,249,288],
    ['Roof trailing edge',2473,23,268,227],
    ['Deck at hatch lip',2859,23,175,295],
    ['Front arch',0,4,697,349],
    ['Rear arch',2473,4,230,351],
    ['Door leading edge',542,5,593,430],
    ['Door trailing edge',1618,5,402,430],
    ['Sill at mid door',1200,4,470,432]
  ];
  for(const night of [false,true]){
    Gfx.level=night?'vlow':'high';
    const m=buildCarMesh(S,false,night);
    CarLights.glowFor(m);
    const inspect=carFactory.debugInspectCar(S.id,{car:m,quiet:true});
    expect(inspect.landmarks.length===30&&inspect.landmarks.every(r=>r.ok&&Number.isFinite(r.measured)), 'Body landmarks');
    const axles=m.wheels.map(w=>w.piv.position),fa=axles[0].z;
    const length=(name,accept)=>{
      const g=m.root.getObjectByName(name+'Mesh').geometry;
      const p=g.attributes.position,box=new THREE.Box3();
      for(const part of g.userData.gb.parts.filter(accept)){
        for(let i=part.start*3;i<part.end*3;i++)box.expandByPoint(new THREE.Vector3().fromBufferAttribute(p,i));
      }
      return Math.round((box.max.z-box.min.z)*1000);
    };
    const bare=length('Body',p=>p.kind==='shell');
    const overall=length('Body',p=>p.kind==='bumper');
    expect(bare===4340&&overall===4530,'Body lengths');
    const aero=ae66Sheet(S);
    expect(m.design.ribs.every(r=>Number.isFinite(r.b)),'Bonnet and belt profile');
    expect(aero.P.A>0 && aero.C.length>0 && aero.C.every(c=>[c.y,c.cd,c.cl,c.h0].every(Number.isFinite)),'Aerodynamic surfaces');
    const rows=m.design.yaRows;
    const at=u=>rows.find(r=>r.u===u).pts;
    const width=u=>2*Math.max(...at(u).filter(Boolean).map(p=>p[0]));
    expect(width(0)===1650&&width(2473)===1690,'Widths at axles');
    expect(Math.round((fa-axles[2].z)*1000)===2473,'Wheelbase');
    const count=k=>m.lamps.filter(l=>l.kind===k).length;
    expect(count('head')===4&&count('aux')===(night?4:2)&&count('tail')===2,'Lamp kit');
    expect(m.lamps.every(l=>l.kind!=='tail'||l.cells.map(c=>c[1]).join()==='tail,stop,rev,none'),'Rear optical sections');
    // GetOutlines side silhouette. Front axle x=417, rear x=136 and ground y=163.
    // Use the same feature order as the photo with a separate pixel scale.
    const drawing=[[417, 58], [381, 51], [344, 60], [309, 13], [315, 10], [229, 4], [234, 13], [237, 59], [232, 58], [228, 13], [170, 15], [135, 48], [154, 9], [80, 48], [417, 82], [136, 84], [351, 128], [241, 128], [282, 129]];
    function project(target,x0,y0,wheelbase){
      const residuals=points.map(([label,u,index,x,y],i)=>{
        if(target)[x,y]=target[i];
        const [,h,d]=at(u)[index],px=x0-wheelbase*d/2473,py=y0-wheelbase*h/2473;
        return [label,x,y,+px.toFixed(2),+py.toFixed(2),+Math.hypot(px-x,py-y).toFixed(2)];
      });
      return {residuals,rms:Math.sqrt(residuals.reduce((v,q)=>v+q[5]**2,0)/points.length)};
    }
    const {residuals,rms}=project(null,697,479,467);
    const side=project(drawing,417,163,281);
    const joints=pillarChecks(m);
    reports.push({night,bare,overall,rms,residuals,side,joints});
    dropCarMesh(m);
  }
  return reports;
}
