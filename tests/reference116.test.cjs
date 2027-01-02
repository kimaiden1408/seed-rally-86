'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const sources = require('../src/round116/sources.json');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
function part(a,b) {
  const start=html.indexOf(a), end=html.indexOf(b,start+a.length);
  assert.ok(start>=0 && end>start,a);
  return html.slice(start,end);
}
const glassTools436=[
  part('const f2V = {','// the nose and tail stations'),
  part('const f2Oct =','\n'),
  part('function f2BendAt(', 'function f2BendShift('),
  part('function lampLip408(','function signalLip408('),
  part('function profileRim409(','function appendUnit409(')
].join('\n');
const {bgCrown284,bgSection284,nCrown280,nSection280,apron114,mWidth276,mSection276,mCrown276,ends114,rsRoll272,rsLens272,cpRoll269,cars,designs,fit,A116,cockpit116,lens113,outline114,cp9aTail122,lampSegments,clipConvex,rallyLamp123,LAMP_KIND,f2BendAt}=new Function([
  part('<script id="sr86core">','</script>').slice('<script id="sr86core">'.length),
  part('const ckLerp =','\n'),
  part('const mm110 =','\n'),
  part('const gaRib =','const GA_BUDGET ='),
  part('function ckFitDesign(', '// ---------- the running gear'),
  part('function bgSection284(', '// Boreham Escort. The pressed'),
  part('const GA113 =','const GB107 ='),
  part('function section108(','function groupB108('),
  part('const lens113 =','const lens108 ='),
  part('function rallyLamp123(', 'CK_PARTS.coachwork108 ='),
  glassTools436,
  part('function f2Cells(', 'function f2HalfAt('),
  part('function f2Offset(', 'function f2LensAxes('),
  part('const LAMP_KIND =','\n'),
  part('function lampSegments(', 'const LAMP_K ='),
  part('function lamp37Faces(', 'const lamp37Big'),
  part('const cockpit116=','function instruments107('),
  'return {bgCrown284,bgSection284,nCrown280,nSection280,apron114,mWidth276,mSection276,mCrown276,ends114,rsRoll272,rsLens272,cpRoll269,cars:CARS_A,designs:GA_CARS,fit:s=>groupA113(s,ckFitDesign(GA_CARS[s.id],s)),A116,cockpit116,lens113,outline114,cp9aTail122,lampSegments,clipConvex,rallyLamp123,LAMP_KIND,f2BendAt};'
].join('\n'))();

test('Each Group A fit uses its own body, glass, lamps, instruments and reference set',()=>{
  assert.equal(cars.length,8);
  const ids=cars.map(s=>s.id);
  assert.deepEqual(sources.map(s=>s.id),ids);
  for(const table of [designs,A116,cockpit116,lens113,outline114])
    assert.deepEqual(Object.keys(table).sort(),[...ids].sort());
  for(const table of [A116,cockpit116,outline114])
    assert.equal(new Set(ids.map(id=>JSON.stringify(table[id]))).size,ids.length);
  for(const s of sources) {
    for(const k of ['drawing','front','rear','interior','additionalView']) {
      const v=s.views[k];
      for(const url of [v.page,v.image])assert.match(new URL(url).protocol,/^https?:$/);
    }
    assert.ok(s.specifications.length && s.limitations.length);
  }
});

function side(a,b,c) {
  return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
}
function checkLoop(points,id) {
  const n=points.length;
  assert.ok(n>=3);
  for(let i=0;i<n;i++) {
    const a=points[i],b=points[(i+1)%n];
    assert.ok(a.every(Number.isFinite) && Math.hypot(b[0]-a[0],b[1]-a[1])>.004,id);
    for(let j=i+2;j<n;j++) {
      if(i===0 && j===n-1)continue;
      const c=points[j],d=points[(j+1)%n];
      assert.ok(side(a,b,c)*side(a,b,d)>=0 || side(c,d,a)*side(c,d,b)>=0,id+' window crosses itself');
    }
  }
}

for(const s of cars)test(s.name+' fits its own reference envelope and keeps the lamp and window cuts separate',()=>{
  const id=s.id, archived=sources.find(x=>x.id===id).targetMM, mm=x=>Math.round(1000*x);
  // Preserve the archived road-car dimensions and apply the competition forms to the Escort, M3, GTI-R and GT-R.
  const ref=id==='hiryu_18t'?{...archived,length:4080,width:1695}:id==='ronin_tx'?{...archived,width:1695}:id==='kaiser_3r'?{...archived,length:4355,wheelbase:2565.5}:id==='bastion_rs'?{...archived,width:1742,wheelbase:2551}:archived;
  const d=fit(s), roof=d.ribs.filter(r=>r.r!=null);
  const heights=roof.map(r=>r.r+(r.rc||0)+.02);
  assert.equal(Math.round(s.wb*2000)/2,ref.wheelbase);
  assert.equal(mm(s.len),ref.length);
  assert.equal(mm(s.width),ref.width);
  assert.equal(mm(d.ribs[0].z-d.ribs.at(-1).z+.18),ref.length);
  // The E30 reaches full width ahead of the rear axle. The renderer
  // test also measures all three cross-sections of the assembled shell.
  if(id==='kaiser_3r')assert.deepEqual(d.flareHW.map(w=>mm(2*w)),[1662,1661]);
  else assert.equal(mm(2*Math.max(...d.flareHW)),ref.width);
  // Round 116 used the road Delta's height. Use Abarth's 1992 Group A
  // datum here, retaining the contemporaneous 116 measurements as archived.
  assert.equal(mm(Math.max(...heights)),id==='veloce_hr'?1360:ref.height);
  assert.equal(d.windows[0].kind,'black');
  const frames=id==='veloce_hr'?2:1;
  const panes=d.windows.filter(w=>w.kind==='glass');
  assert.equal(panes.length+frames,d.windows.length);
  assert.ok(panes.length>=2);
  for(const w of d.windows)checkLoop(w.pts,id);
  for(const w of panes){
    assert.equal(w.kind,'glass');
    assert.ok(w.pts.every(([z,y])=>y>.75 && mm(y)<ref.height && Math.abs(z)<s.len/2));
  }
  const cells=lens113[id].filter(c=>c[3]===1).sort((a,b)=>a[4]-b[4]);
  assert.equal(cells[0][4],0);
  assert.equal(cells.at(-1)[5],1);
  assert.equal(cells.at(-1)[0],['acrobat_2t','veloce_hr','hiryu_18t'].includes(id)?'tred':'tamb');
  for(let i=1;i<cells.length;i++)assert.equal(cells[i][4],cells[i-1][5]);
  const {lip,depth,shelf,fuse}=cockpit116[id];
  assert.equal(lip[0][0],0);
  assert.equal(lip.at(-1)[0],1);
  assert.ok(lip.every(([x,y],i)=>Number.isFinite(y) && (!i || x>lip[i-1][0])));
  assert.ok(depth>0 && shelf[0]<0 && fuse[2]>0);
});

test('GC8 has one rounded pane in each door, a swept post and a low bridge over the boot',()=>{
  const d=fit(cars.find(s=>s.id==='acrobat_2t'));
  const panes=d.windows.filter(w=>w.kind==='glass');
  assert.equal(d.doors,4);
  assert.equal(panes.length,2);
  const [front,rear]=panes.map(w=>w.pts);
  const end=Math.min(...rear.map(([z])=>z));
  assert.ok(end>-1.15&&end<-.99);
  const post=(points,low,f)=>f(...points.filter(([,y])=>low?y<1:y>1.30).map(([z])=>z));
  for(const low of [true,false]){
    const width=post(front,low,Math.min)-post(rear,low,Math.max);
    assert.ok(width>.04&&width<.085);
  }
  assert.ok(post(front,true,Math.min)>post(front,false,Math.min)+.045);
  const wing=d.aero.find(([k])=>k==='archWing')[1];
  assert.ok(wing.span<d.fit.W&&wing.span>1.35);
  assert.ok(wing.y>1&&wing.y<1.12&&wing.z-wing.chord>-d.fit.L/2);
  assert.deepEqual(d.rim.slice(0,2),['gc8',6]);
});

test('GC8 brake segment sits above the inboard clear and outboard amber cells',()=>{
  const cells=lens113.acrobat_2t;
  const read=(x,y)=>cells.find(([,,l,r,b,t])=>x>=l&&x<r&&y>=b&&y<t).slice(0,2);
  for(const u of [.06,.38,.69,.94])assert.deepEqual(read(u,.75),['tred','tail']);
  assert.deepEqual(read(.14,.18),['rev','rev']);
  assert.deepEqual(read(.6,.18),['tamb','none']);
  assert.deepEqual(read(.96,.18),['tred','tail']);
});

test('A-5448 has separate front and rear axle sections and overhangs',()=>{
  const s=cars.find(c=>c.id==='veloce_hr'),d=fit(s);
  assert.deepEqual(d.flareHW.map(w=>Math.round(2000*w)),[1770,1735]);
  assert.deepEqual([d.ribs[0].z,-d.ribs.at(-1).z].map(z=>Math.round(1000*(z+.09-s.wb/2))),[765,655]);
  assert.equal(d.doors,5);
  assert.equal(d.flare,'round');
  const panes=d.windows.filter(w=>w.kind==='glass');
  assert.equal(panes.length,3);
  const last=panes.at(-1).pts;
  assert.ok(Math.min(...last.map(p=>p[0]))<-1.12&&Math.max(...last.map(p=>p[0]))<-.86);
  assert.deepEqual(d.rim.slice(0,2),['evo',20]);
  const wing=d.aero.find(([k])=>k==='roofLip')[1];
  assert.ok(wing.span>1.062&&wing.span<1.101&&wing.ang>.95&&wing.ang<1.012);
});
test('Evoluzione upright lamp stacks keep the reversing lamps separate',()=>{
  const cells=lens113.veloce_hr;
  assert.deepEqual(cells.map(c=>c.slice(0,2)),[['tred','tail'],['tamb','none'],['tred','tail']]);
  assert.ok(cells.every(c=>c[2]===0&&c[3]===1&&c[5]>c[4]));
  const x=outline114.veloce_hr.tail;
  assert.ok(Math.min(...x.filter(p=>p[1]>42).map(p=>p[0]))>Math.min(...x.map(p=>p[0])));
});

test('CP9A has the A-5585 asymmetric overhangs and wider rear axle section',()=>{
  const s=cars.find(c=>c.id==='katana_evo'),d=fit(s);
  const mm=x=>Math.round(1000*x);
  assert.deepEqual(d.flareHW.map(w=>mm(w*2)),[1755,1770]);
  assert.deepEqual([d.ribs[0].z,-d.ribs.at(-1).z].map(z=>mm(z+.09-s.wb/2)),[890,950]);
  assert.equal(d.doors,4);
  assert.deepEqual(d.rim.slice(0,2),['cp9a',5]);
  assert.equal(mm(d.exhaust.x),508);
  const panes=d.windows.filter(w=>w.kind==='glass');
  assert.equal(panes.length,3);
  const [rear,quarter]=panes.slice(1).map(w=>w.pts.map(v=>v[0]));
  assert.ok(Math.max(...quarter)<Math.min(...rear)&&Math.min(...quarter)<-1.17);
  const wing=d.aero.find(([k])=>k==='whaleTail')[1];
  assert.ok(wing.span>1.286&&wing.span<1.31&&wing.chord===.211&&wing.y===1.238);
});

test('CP9A uses the inner clear lens for reverse and keeps the adjacent reflector passive',()=>{
  const cells=lens113.katana_evo;
  const sample=(u,v)=>cells.find(([,,l,r,b,t])=>l<=u&&u<r&&b<=v&&v<t).slice(0,2);
  assert.deepEqual(sample(.21,.62),['rev','rev']);
  assert.deepEqual(sample(.48,.62),['rev','none']);
  assert.deepEqual(sample(.53,.84),['tamb','none']);
  for(const u of [.22,.59,.91])assert.deepEqual(sample(u,.31),['tred','tail']);
  assert.equal(cells.filter(c=>c[1]==='rev').length,1);
});

test('CP9A lamp faces follow the diagonal lid gap and fill both housings without overlap',()=>{
  const lamps=[];
  cp9aTail122({lamps,C:{base:[.7,0,0],band:[1,1,1]},zr:-2.115,mir:fn=>[1,-1].forEach(fn),occupyR(){},
    body:{begin(){},end(){},tri(){},quad(){}},
    addLamp(kind,p,n,r,w,h,opts){lamps.push({kind,p,n,r,w,h,...opts});}});
  assert.equal(lamps.length,4);
  const area=p=>Math.abs(p.reduce((a,q,i)=>a+side([0,0],q,p[(i+1)%p.length]),0))/2;
  // Reconstruct the two adjacent housings on either side. Check both
  // the new origins and the electrical split at the opening cut.
  const paths=[1,-1].map(sd=>{
    const [lid,wing]=lamps.filter(l=>l.p[0]*sd>0);
    assert.equal(lid.p[0]*sd,.456);
    assert.equal(wing.p[0]*sd,.646);
    assert.deepEqual(lid.facets.map(f=>f.index),[0,2]);
    // Passive clear filler and reflex strips must not acquire extra bulbs.
    const sockets=l=>l.facets.filter(f=>f.bulb).map(f=>f.index).sort();
    assert.deepEqual(sockets(lid),[0,2]);
    assert.deepEqual(sockets(wing),[1,4]);
    for(const l of [lid,wing]){
      assert.ok(l.follow436&&l.wrapNormals);
      const outward=sd*.785-l.p[0];
      const lateral=y=>sd*f2BendAt(l.bend.lateral,outward,y);
      assert.ok(lateral(.08)<lateral(0)&&lateral(0)<lateral(-.08));
    }
    assert.ok(wing.facets.every(f=>f.index!==0&&f.index!==2));
    for(const x of [.45,.489,.567,.59])for(const y of [-.075,0,.04]){
      const z=l=>l.p[2]-f2BendAt(l.bend,sd*x-l.p[0],y);
      assert.ok(Math.abs(z(lid)-z(wing))<1e-8);
    }
    return [lid,wing].flatMap(l=>lampSegments([l]).map(s=>s.poly.map(([x,y])=>
      [Math.abs(l.p[0]+x)*1000,(l.p[1]+y)*1000])));
  });
  assert.deepEqual(paths[0],paths[1]);
  const panels=paths[0];
  for(const [i,p] of panels.entries()){
    checkLoop(p,'CP9A lens '+i);
    for(const q of panels.slice(i+1))assert.ok(area(clipConvex(p,q))<.001);
  }
  const lid=panels.slice(0,2);
  const quarter=panels.filter(p=>!lid.includes(p));
  const faceArea=ps=>ps.reduce((s,p)=>s+area(p),0);
  const housing=outline114.katana_evo.tail.map(([x,y])=>[642+3.12*x,814+2.96*y]);
  assert.ok(Math.abs(faceArea(quarter)-area(housing))<.001);
  assert.ok(Math.abs(faceArea(lid)-area([[348,681],[353,678],[468,679],[562,864],[437,864],[428,859]]))<.001);
  const apex=quarter.flat().reduce((a,b)=>b[1]>a[1]?b:a);
  assert.ok(apex[0]>632&&apex[0]<646&&apex[1]>955);
  // The two split lines lean out by roughly one millimetre per two up.
  for(const [x,y] of lid.flat())assert.ok(x<476+(y-665)*.51);
  for(const [x,y] of quarter.flat())assert.ok(x>485+(y-666)*.51);
});

function lamps123(id,kind,inspect){
  const lamps=[];
  rallyLamp123({lamps,C:{base:[0,0,1]},D:{gb107:id},zf:2,zr:-2,mir:fn=>[1,-1].forEach(fn),occupyF(){},occupyR(){},headF:[],
    body:{begin(){},end(){},tri(){},quad(){}},
    addLamp(kind,p,n,r,w,h,opts){lamps.push({kind,p,n,r,w,h,...opts});}},kind);
  assert.equal(lamps.length,2);
  if(inspect)lamps.forEach(inspect);
  const views=lamps.map(l=>lampSegments([l]).map(s=>({
    cell:s.cell,g:s.g,path:s.poly.map(([u,v])=>
      [Math.abs(l.p[0]+u)*1000,(l.p[1]+v)*1000,f2BendAt(l.bend,u,v)*1000])
  })));
  const panels=views[0],area=p=>Math.abs(p.reduce((a,q,i)=>a+side([0,0],q,p[(i+1)%p.length]),0))/2;
  for(const [i,{path}] of panels.entries()){
    checkLoop(path,id+' '+kind+' lens '+i);
    assert.ok(area(path)>1);
    for(const other of panels.slice(i+1))assert.ok(area(clipConvex(path,other.path))<.001);
    for(const [j,pt] of path.entries())for(const [k,v] of pt.entries())
      assert.ok(Math.abs(v-views[1][i].path[j][k])<1e-7,'mirrored glass and setback');
  }
  const contour=outline114[id],lamp=lamps[0];
  const glassArea=panels.reduce((a,p)=>a+area(p.path),0);
  const mainArea=area(contour[kind])*lamp.w*lamp.h*100;
  const cornerArea=kind==='tail'?0:area(contour.corner)*(id==='hiryu_18t'?145*123:id==='ronin_tx'?122*138:id==='katana_evo'?140*121:id==='acrobat_2t'?121*117:102*122)/10000;
  assert.ok(Math.abs(glassArea-mainArea-cornerArea)<.001,'cover the openings once');
  return panels;
}

test('Evo V and GC8 front lamps retain the sloped and rounded inner edges and separate passive corners',()=>{
  for(const id of ['katana_evo','acrobat_2t']){
    const [head,corner]=lamps123(id,'head');
    const evo=id==='katana_evo';
    assert.equal(head.g,LAMP_KIND.head);
    assert.equal(corner.g,LAMP_KIND.none);
    assert.equal(corner.cell,evo?'tamb':'rev');
    const bottom=Math.min(...head.path.map(p=>p[1]));
    const innerTop=Math.min(...head.path.filter(([,y])=>y>=bottom+105).map(p=>p[0]));
    const rise=innerTop-Math.min(...head.path.map(p=>p[0]));
    assert.ok(evo?rise>18&&rise<32:rise>86&&rise<170);
    const gap=Math.min(...corner.path.map(p=>p[0]))-Math.max(...head.path.map(p=>p[0]));
    assert.ok(gap>4&&gap<7);
    assert.ok(Math.min(...corner.path.map(p=>p[2]))< -95,'return follows front wing');
  }
});

test('GC8 reverse window is enclosed by amber and the outer red tip follows the rear wing',()=>{
  const panels=lamps123('acrobat_2t','tail');
  const at=(x,y)=>panels.find(({path:p})=>p.every((a,i)=>side(a,p[(i+1)%p.length],[x,y])>=0));
  assert.equal(at(462,692).g,LAMP_KIND.rev);
  for(const [x,y] of [[390,692],[540,692],[462,663],[462,722],[788,698]]){
    assert.equal(at(x,y).g,LAMP_KIND.none);
    assert.equal(at(x,y).cell,'tamb');
  }
  for(const [x,y] of [[441,805],[769,790],[800,697]])assert.equal(at(x,y).g,LAMP_KIND.tail);
  assert.ok(Math.min(...panels.flatMap(p=>p.path.map(q=>q[2])))< -145);
});

test('Group A Escort has the A-5466 splitter, wheel arches and two-level hatch spoiler',()=>{
  const s=cars.find(c=>c.id==='bastion_rs'),d=fit(s);
  const mm=x=>Math.round(x*1000);
  assert.deepEqual(d.flareHW.map(w=>mm(2*w)),[1735,1742]);
  assert.deepEqual([d.ribs[0].z,-d.ribs.at(-1).z].map(z=>mm(z+.09-s.wb/2)),[807,853]);
  assert.equal(d.doors,3);
  assert.deepEqual(d.rim.slice(0,2),['monte',20]);
  const wing=d.aero.find(([k])=>k==='whaleTail')[1];
  assert.ok(wing.tiers===2&&wing.y>1.26&&wing.lower.z<wing.z-wing.back);
  const panes=d.windows.filter(w=>w.kind==='glass');
  assert.equal(panes.length,2);
  for(const [z,y] of panes[0].pts)if(z>.12)
    assert.ok(y<.961+(.779-z)*.54,'front glass crosses the A-pillar');
  assert.ok(Math.min(...panes[1].pts.map(q=>q[0]))< -1.4);
});

test('Escort reverse, indicator and passive centre reflector stay separate from the two red chambers',()=>{
  const sample=(u,v)=>lens113.bastion_rs.find(([,,l,r,b,t])=>l<=u&&u<r&&b<=v&&v<t).slice(0,2);
  for(const x of [.13,.85])assert.deepEqual(sample(x,.3),['tred','tail']);
  assert.deepEqual(sample(.5,.3),['tref','none']);
  assert.deepEqual(sample(.18,.74),['rev','rev']);
  assert.deepEqual(sample(.7,.74),['tamb','none']);
});

test('E30 uses the A-5327 overhangs, two-door glass, fixed bridge and five-arm wheels',()=>{
  const a=cars.find(s=>s.id==='kaiser_3r'),d=fit(a);
  const halfMM=m=>Math.round(m*2000)/2;
  assert.equal(halfMM(d.ribs[0].z+.09-a.wb*.5),789.5);
  assert.equal(halfMM(-d.ribs.at(-1).z+.09-a.wb*.5),1000);
  const panes=d.windows.filter(w=>w.kind==='glass');
  assert.equal(d.doors,2);
  assert.equal(panes.length,2);
  assert.ok(Math.min(...panes[0].pts.map(q=>q[0]))>Math.max(...panes[1].pts.map(q=>q[0])));
  assert.deepEqual(d.rim.slice(0,2),['brimwell',5]);
  assert.equal(d.aero[0][0],'deckSpoiler');
  assert.equal(d.exhaust.twin,.077);
});

test('E30 early rear lights have full-height clear and amber ends with an inset reflector',()=>{
  const cells=lens113.kaiser_3r;
  const at=(x,y)=>cells.filter(([,,l,r,b,t])=>x>l&&x<r&&y>b&&y<t).map(([k,f])=>[k,f]);
  for(const h of [.04,.25,.75,.96]){
    assert.deepEqual(at(.125,h),[['rev','rev']]);
    assert.deepEqual(at(.83,h),[['tamb','none']]);
    for(const x of [.24,.7])assert.deepEqual(at(x,h),[['tred','tail']]);
  }
  assert.deepEqual(at(.48,.75),[['tred','tail']]);
  assert.deepEqual(at(.48,.25),[['tref','none']]);
  for(let i=0;i<100;i++)for(const y of [.25,.75])assert.equal(at((i+.5)/100,y).length,1);
});

test('E30 box wings reach FIA A-5327 width ahead of the rear hub and taper at both returns',()=>{
  const d=fit(cars.find(s=>s.id==='kaiser_3r')),w=d.flareHW;
  for(const [z,mm] of [[1.28275,1662],[-1.28275,1661],[-.98275,1680]]){
    assert.equal(Math.round(2000*mWidth276(z,w)),mm);
  }
  for(let i=-2192;i<=1982;i++){
    const z=i*.001,wide=mWidth276(z,w);
    assert.ok(wide<=.84&&wide>.735);
    for(const arch of [null,.643]){
      const P=Array.from({length:8},()=>[.787,.848]);
      P[1][1]=.244;P[2][1]=.307;
      mSection276(P,z,arch,w);
      assert.equal(P[4][0],wide);
      assert.ok(P.slice(2).every((p,k)=>p[1]>P[k+1][1]));
    }
  }
  for(const z of [1.98,-2.19,0])assert.ok(mWidth276(z,w)<.8);
});

test('Kaiser glass and seals share the bow between the raised rear deck and bonnet',()=>{
  const d=fit(cars.find(s=>s.id==='kaiser_3r')),rows=d.sail276;
  const centre=([z,,,w,h,,c],u)=>mCrown276(z,w,h,c,u,0);
  assert.equal(Math.max(...rows.map(row=>centre(row,0)[1])),d.fit.H);
  for(const [i,r] of rows.entries()){
    const [z,,,w,h,,c]=r;
    assert.deepEqual(centre(r,1),[w,h,z]);
    assert.deepEqual(centre(r,-1),[-w,h,z]);
    for(let j=0;j<=9;j++){
      const p=centre(r,j/9);
      assert.ok(p[1]>=h-1e-9&&p[1]<=c+1e-9);
      if(i)assert.ok(centre(rows[i-1],j/9)[2]>p[2]);
    }
  }
  // The screen bases follow the photographed scuttle and boot.
  const depth=row=>Math.round(1000*(centre(row,0)[2]-row[0]));
  assert.equal(depth(rows[0]),66);
  assert.equal(depth(rows.at(-2)),-38);
  assert.ok(d.hatchGlass.every(z=>rows.some(q=>q[0]===z)));
  const quarter=d.windows[2].pts;
  const corner=quarter.reduce((p,q)=>p[0]<q[0]?p:q);
  assert.ok(corner[1]>Math.min(...quarter.map(q=>q[1]))+.045);
});

test('Kaiser profile keeps the lower rear opening, sill and window frames separated',()=>{
  const d=fit(cars.find(s=>s.id==='kaiser_3r'));
  const {cy,cyR,r}=d.wheelArch;
  assert.equal(Math.round(1000*(cy+r)),665);
  assert.equal(Math.round(1000*(cyR+r)),633);
  for(const pane of d.windows){
    for(const [z,y] of pane.pts){
      const k=d.sail276.findIndex(a=>a[0]<=z);
      assert.ok(k>0);
      const a=d.sail276[k-1],b=d.sail276[k],f=(z-a[0])/(b[0]-a[0]);
      assert.ok(y<a[2]+f*(b[2]-a[2]),'glass above the rain rail');
    }
  }
  const [frame,door,quarter]=d.windows.map(w=>w.pts);
  const low=p=>Math.min(...p.map(q=>q[1]));
  assert.ok(low(frame)<low(door)&&low(frame)<low(quarter));
  const edge=p=>p.reduce((a,b)=>a[0]<b[0]?a:b);
  assert.ok(edge(quarter)[0]-edge(frame)[0]>.04);
  assert.equal(d.mudflaps.color,'pin');
  assert.ok(d.mudflaps.xMax<d.fit.W/2);
});

test('Kaiser high beam and outer H4 have independent atlas space in both lighting states',()=>{
  const {cells,Gp,W,half}=new Function('lamp37Big','cnv',part('const LENS_U =','\n')+
    part('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();')(()=>true,()=>[]);
  for(const c of [cells.bmH4,cells.bmMain]){
    assert.ok(c.w>=80);
    assert.equal(c.w,c.h);
    assert.ok(c.x+c.w+Gp<=W&&c.y+c.h+Gp<=half);
    for(const [name,v] of Object.entries(cells))if(v!==c)
      assert.ok(c.x>=v.x+v.w+2*Gp||v.x>=c.x+c.w+2*Gp||
        c.y>=v.y+v.h+2*Gp||v.y>=c.y+c.h+2*Gp,'overlapping '+name);
  }
});

test('RNN14 sits between the two A-5427 overhangs and wears 24-slot RAC wheels',()=>{
  const s=cars.find(s=>s.id==='ronin_tx'),d=fit(s),mm=x=>Math.round(1000*x);
  assert.deepEqual([mm(d.ribs[0].z+.09-s.wb/2),mm(s.wb),mm(-d.ribs.at(-1).z+.09-s.wb/2)],[815,2430,730]);
  assert.deepEqual(d.flareHW.map(w=>mm(2*w)),[1695,1695]);
  assert.equal(d.doors,3);
  assert.deepEqual(d.rim.slice(0,2),['nme',24]);
  assert.equal(d.aero[0][0],'roofLip');
  assert.equal(d.exhaust.twin,0);
});

test('Ronin scuttle, roof and hatch glass meet both rails with a continuous crown',()=>{
  const d=fit(cars.find(s=>s.id==='ronin_tx')),rows=d.sail280;
  const point=([z,,,w,h,,c],t)=>nCrown280(z,w,h,c,t,0);
  assert.equal(Math.max(...rows.map(r=>point(r,0)[1])),1.4);
  for(const [i,r] of rows.entries()){
    const [z,x,y,w,h,,c]=r;
    assert.ok(x>w&&y<h&&h<c);
    for(const t of [-1,1])assert.deepEqual(point(r,t),[t*w,h,z]);
    for(let j=0;j<9;j++){
      const p=point(r,j/9),q=point(r,-j/9);
      assert.equal(p[1],q[1]);
      assert.equal(p[2],q[2]);
      assert.ok(p[1]>h&&p[1]<=c);
      if(i)assert.ok(point(rows[i-1],j/9)[2]>p[2]);
    }
  }
  // At the scuttle and both hatch rails, measure at the spine
  // relative to the outboard seals in the same cross-section.
  const bow=row=>Math.round(1000*(point(row,0)[2]-row[0]));
  assert.equal(bow(rows[0]),45);
  assert.deepEqual(d.hatchGlass.map(z=>bow(rows.find(q=>q[0]===z))),[-13,-30]);
});

test('Ronin side panes stay below the curved rail and clear the sloping B-pillar',()=>{
  const d=fit(cars.find(s=>s.id==='ronin_tx'));
  const [frame,door,quarter]=d.windows.map(w=>w.pts);
  assert.ok(Math.min(...door.map(p=>p[0]))-Math.max(...quarter.map(p=>p[0]))>.04);
  for(const [z,y] of [...frame,...door,...quarter]){
    const i=d.sail280.findIndex(r=>r[0]<=z);
    assert.ok(i>0);
    const a=d.sail280[i-1],b=d.sail280[i],t=(z-a[0])/(b[0]-a[0]);
    assert.ok(y<a[2]+t*(b[2]-a[2]),'trim must stay below the rain rail');
  }
  assert.ok(Math.min(...quarter.map(([z])=>z))< -1.3);
  assert.ok(d.wheelArch.cyR<d.wheelArch.cy);
  assert.ok(d.mudflaps.xMax<d.fit.W/2);
});

test('RNN14 bumper rolls over the single exhaust and stays low on the opposite side',()=>{
  const d=fit(cars.find(s=>s.id==='ronin_tx')),out=d.exhaust;
  const pts=[];
  const sink={begin(){},end(){},quad(a,b,c,e){pts.push(a,b,c,e)}};
  apron114(sink,d,1,d.ribs.at(-1).z,-1.215-d.wheelArch.r,()=>({P:[,,, [.834]]}),[1,1,1]);
  // Intersect the bottom edge of each transverse row with the outlet plane.
  const lipAt=x=>{
    const heights=[];
    for(let i=0;i<pts.length;i+=4){
      const [a,b]=pts.slice(i,i+2);
      if(a[0]<b[0]&&a[0]<=x&&x<=b[0])
        heights.push(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]));
    }
    assert.ok(heights.length>0);
    return Math.min(...heights);
  };
  assert.ok(lipAt(out.x)>out.y+out.tip/2);
  assert.ok(lipAt(-out.x)<out.y+.01);
  assert.ok(lipAt(out.x-.09)<.25&&lipAt(out.x+.09)<.25);
});

test('RNN14 window sill rises into the quarter and both seals lean with the door post',()=>{
  const d=fit(cars.find(s=>s.id==='ronin_tx'));
  const [frame,door,quarter]=d.windows.map(w=>w.pts);
  const cuts=(p,h)=>p.flatMap(([z,y],i)=>{
    const [a,b]=p[(i+1)%p.length];
    return (b-h)*(y-h)<0?[z+(a-z)*(h-y)/(b-y)]:[];
  });
  const gap=h=>{
    const fore=Math.min(...cuts(door,h)),aft=Math.max(...cuts(quarter,h));
    assert.ok(fore-aft>.098&&fore-aft<.123);
    return (fore+aft)*.5;
  };
  const sweep=gap(.959)-gap(1.296);
  assert.ok(sweep>.05&&sweep<.063);
  const sill=z=>Math.min(...cuts(frame.map(([u,h])=>[h,u]),z));
  assert.ok(sill(.53)>.89&&sill(-1.18)-sill(.53)>.038);
  const [a,b]=d.hatchGlass.map(z=>d.sail280.find(r=>r[0]===z));
  const point=([z,,,w,h,,c])=>nCrown280(z,w,h,c,0,0);
  const rise=point(a)[1]-point(b)[1],run=point(a)[2]-point(b)[2];
  assert.ok(rise>.37&&rise<.39&&run>.19&&run<.21);
});

test('RNN14 curved lens coordinates span the returns and meet at the circuit boundaries',()=>{
  for(const kind of ['head','tail']){
    lamps123('ronin_tx',kind,l=>{
      const arc=l.bend.arc;
      const pos=u=>f2BendAt(arc,u,0);
      for(let i=1;i<arc.us.length;i++)
        assert.ok(pos(arc.us[i])-pos(arc.us[i-1])>=arc.us[i]-arc.us[i-1]-1e-9);
      const {us}=arc, edge=l.p[0]>0?us.length-1:0, next=edge?edge-1:1;
      assert.ok(Math.abs(pos(us[edge])-pos(us[next]))>.04);
      const panes=lampSegments([l]);
      const sameSpan=(a,b)=>assert.deepEqual([a.x0,a.x1,a.y0,a.y1],[b.x0,b.x1,b.y0,b.y1]);
      if(kind==='head'){
        sameSpan(panes[1],panes[2]);
        sameSpan(panes[2],panes[3]);
        assert.equal(l.optics.rev,l.optics.tamb);
      }else{
        sameSpan(panes[0],panes[1]);
        sameSpan(panes[1],panes[2]);
        sameSpan(panes[3],panes[4]);
        assert.equal(panes[0].y1,panes[3].y0);
        assert.notEqual(panes[3].g,panes[4].g);
      }
    });
  }
});

test('RNN14 front corners and two-level rear clusters wrap without gaps or double coverage',()=>{
  const head=lamps123('ronin_tx','head'),tail=lamps123('ronin_tx','tail');
  assert.deepEqual(head.map(s=>s.cell),['hrect','rev','tamb','rev']);
  assert.ok(head.slice(1).every(s=>s.g===LAMP_KIND.none));
  const at=(x,y)=>tail.find(({path:p})=>p.every((a,i)=>side(a,p[(i+1)%p.length],[x,y])>=0));
  assert.equal(at(604,751).g,LAMP_KIND.rev);
  assert.equal(at(736,751).g,LAMP_KIND.none);
  assert.equal(at(514,667).g,LAMP_KIND.rfog);
  assert.equal(at(620,667).g,LAMP_KIND.none);
  for(const x of [689,752])assert.equal(at(x,667).g,LAMP_KIND.tail);
  assert.ok(Math.min(...tail.flatMap(q=>q.path.map(v=>v[2])))< -130);
});

test('RNN14 European rear carrier has four sockets and one passive reflex insert per side',()=>{
  lamps123('ronin_tx','tail',l=>{
    const parts=lampSegments([l]);
    assert.deepEqual(parts.map(s=>s.g),[LAMP_KIND.rfog,LAMP_KIND.none,LAMP_KIND.tail,LAMP_KIND.rev,LAMP_KIND.none]);
    assert.equal(parts[1].bulb,false);
    const sockets=parts.filter(s=>s.bulb!==false);
    assert.equal(sockets.length,4);
    for(const {bulb,poly} of sockets){
      assert.ok(bulb[2]>0);
      assert.ok(poly.every((a,i)=>side(a,poly[(i+1)%poly.length],bulb)*Math.sign(l.p[0])>=0));
    }
  });
});

test('BG8Z uses A-5473 overhangs and different front and rear arch widths',()=>{
  const s=cars.find(s=>s.id==='hiryu_18t'),d=fit(s),mm=x=>Math.round(1000*x);
  assert.deepEqual([mm(d.ribs[0].z+.09-s.wb/2),mm(s.wb),mm(-d.ribs.at(-1).z+.09-s.wb/2)],[865,2450,765]);
  assert.deepEqual(d.flareHW.map(w=>mm(2*w)),[1690,1695]);
  assert.equal(d.doors,3);
  assert.deepEqual(d.rim.slice(0,2),['bg',6]);
  assert.equal(d.aero[0][0],'roofLip');
  assert.equal(d.exhaust.twin,0);
});

test('Hiryu screen bows taper towards the roof without crossing adjacent sections',()=>{
  const d=fit(cars.find(s=>s.id==='hiryu_18t')),rows=d.sail284;
  const at=([z,,,w,h,,c],t)=>bgCrown284(z,w,h,c,t,0);
  assert.equal(Math.max(...rows.map(r=>at(r,0)[1])),1.39);
  for(const [i,r] of rows.entries()){
    const [z,x,y,w,h,,c]=r;
    assert.ok(x>w&&y<h&&h<c);
    for(const t of [-1,1])assert.deepEqual(at(r,t),[t*w,h,z]);
    for(let j=0;j<12;j++){
      const t=j/12,p=at(r,t),q=at(r,-t);
      assert.deepEqual(p,[-q[0],q[1],q[2]]);
      assert.ok(p[1]>h&&p[1]<=c);
      if(i)assert.ok(at(rows[i-1],t)[2]>p[2]);
    }
  }
  const bow=z=>Math.round((at(rows.find(r=>r[0]===z),0)[2]-z)*1000);
  const rake=rows.filter(row=>row[0]>=.151);
  assert.deepEqual([rake[0][0],rake.at(-1)[0],...d.hatchGlass].map(bow),[78,38,-32,-84]);
  const [base,head]=[at(rake[0],0),at(rake.at(-1),0)];
  assert.ok(Math.abs(base[2]-head[2]-.627)<1e-6);
  assert.ok(Math.abs(head[1]-base[1]-.388)<1e-6);
});

test('Hiryu glass follows the posts and stays convex from centre to corner',()=>{
  const d=fit(cars.find(s=>s.id==='hiryu_18t')),offset=-.1638;
  for(const [sign,start,end,count] of [[1,.151,.738,10],[-1,...d.hatchGlass,11]]){
    const span=d.sail284.filter(([z])=>sign*(z-start)>=0&&sign*(end-z)>=0);
    if(sign>0)span.reverse();
    assert.equal(span.length,count);
    const rows=span.map(([z,,,w,h,,c])=>{
      const row=Array.from({length:19},(_,i)=>bgCrown284(z,w,h,c,(i-9)/9,offset));
      assert.deepEqual(row[0],[-w,h,z+offset]);
      assert.deepEqual(row[18],[w,h,z+offset]);
      return row;
    });
    const top=rows[0][9],foot=rows.at(-1)[9];
    const run=(foot[2]-top[2])*sign,fall=top[1]-foot[1];
    let lastWidth=0,lastWrap=0;
    for(const row of rows){
      const width=row[18][0],wrap=(row[9][2]-row[18][2])*sign;
      assert.ok(width>lastWidth&&wrap>lastWrap);
      const lift=row.map(([,y,z])=>((y-row[0][1])*run+(z-row[0][2])*sign*fall)/Math.hypot(run,fall));
      assert.ok(lift[9]>.032&&lift[9]<.064);
      for(let j=1;j<row.length-1;j++)
        assert.ok(lift[j]*2>lift[j-1]+lift[j+1],'inflection across the glass');
      lastWidth=width;
      lastWrap=wrap;
    }
  }
});

test('Hiryu waist rolls into the tail while the arch lip clears the wheel opening',()=>{
  const d=fit(cars.find(s=>s.id==='hiryu_18t'));
  for(const r of d.ribs){
    for(const arch of [null,.63]){
      const p=[[0,0]];
      bgSection284(p,r.z,arch,r);
      assert.equal(p[1][1],arch??r.f);
      for(let i=2;i<=5;i++)assert.ok(p[i][1]>p[i-1][1]);
      assert.ok(p[2][0]<p[3][0]&&p[3][0]<p[4][0]);
      assert.ok(p[4][0]<=r.ws/2+.001);
      if(r===d.ribs.at(-1))assert.ok(p[4][0]<r.ws/2-.02);
    }
  }
});

test('Hiryu rear quarters taper into the lamp band below the swept rear glass',()=>{
  const d=fit(cars.find(s=>s.id==='hiryu_18t'));
  const tail=d.ribs.slice(-4);
  for(let i=1;i<tail.length;i++){
    assert.ok(tail[i].wb<tail[i-1].wb);
    assert.ok(tail[i].b<tail[i-1].b);
  }
  const [a,b]=d.hatchGlass.map(z=>d.sail284.find(r=>r[0]===z));
  const centre=([z,,,w,h,,c])=>bgCrown284(z,w,h,c,0,0);
  const run=centre(a)[2]-centre(b)[2],fall=centre(a)[1]-centre(b)[1];
  assert.ok(Math.abs(run-.438)<1e-6&&Math.abs(fall-.342)<1e-6);
  assert.ok(b[3]-a[3]>.15&&b[4]>.89&&b[4]<.9);
  const [,door,quarter]=d.windows.map(q=>q.pts);
  const top=pts=>Math.min(...pts.filter(([,y])=>y>1.28).map(([z])=>z));
  assert.ok(top(door)<-.5&&top(door)>-.52);
  assert.ok(Math.max(...quarter.map(([z])=>z))<top(door)-.03);
});

test('BG8Z lens returns lean inward without folding the shared lens and gasket grid',()=>{
  for(const kind of ['head','tail'])lamps123('hiryu_18t',kind,l=>{
    const {lateral,us,vs}=l.bend;
    assert.deepEqual(lateral.us,us);
    assert.deepEqual(lateral.vs,vs);
    const sd=Math.sign(l.p[0]);
    const x=(u,v)=>u+f2BendAt(lateral,u,v);
    const edge=sd>0?us.at(-1):us[0],centre=sd>0?us[0]:us.at(-1);
    assert.ok(sd*(x(edge,-.05)-x(edge,.05))>.015);
    assert.equal(x(centre,.05),centre);
    for(const v of vs)for(let j=1;j<us.length;j++)
      assert.ok(x(us[j],v)>x(us[j-1],v));
    if(kind==='head')assert.equal(l.optics.hrect,'bgH4');
  });
});

test('The Hiryu H4 strip clears its atlas neighbours in both lighting states',()=>{
  const {cells,W,half,Gp}=new Function('lamp37Big','cnv',part('const LENS_U =','\n')+
    part('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();')(()=>true,()=>[]);
  const p=cells.bgH4;
  assert.ok(p.x+p.w+Gp<=W&&p.y+p.h+Gp<=half);
  for(const [k,q] of Object.entries(cells))if(p!==q)assert.ok(
    p.x+p.w+2*Gp<=q.x||q.x+q.w+2*Gp<=p.x||p.y+p.h+2*Gp<=q.y||q.y+q.h+2*Gp<=p.y,k);
});

test('BG8Z lamp contours keep the curved reversing lens and passive reflectors separate',()=>{
  const head=lamps123('hiryu_18t','head'),tail=lamps123('hiryu_18t','tail');
  assert.deepEqual(head.map(s=>s.cell),['hrect','rev','tamb']);
  assert.ok(head.slice(1).every(s=>s.g===LAMP_KIND.none));
  const at=(x,y)=>tail.find(({path:p})=>p.every((a,i)=>side(a,p[(i+1)%p.length],[x,y])>=0));
  assert.equal(at(490,698).g,LAMP_KIND.rev);
  assert.equal(at(670,695).g,LAMP_KIND.none);
  for(const x of [500,721])assert.equal(at(x,760).g,LAMP_KIND.tail);
  assert.equal(at(412,711).g,LAMP_KIND.tail);
  assert.equal(at(699,649).g,LAMP_KIND.none);
  assert.ok(Math.min(...tail.flatMap(q=>q.path.map(v=>v[2])))< -115);
});

const {section343,high343}=new Function(
  part('const xeMix165=', 'const xeArc165=')+
  part('const veHouse336=', 'function vePan336(')+
  part('function evoWell343(', 'function evoRim251(')+
  'return {section343:evoSection251,high343:evoWell343};')();
test('A-5448 arch returns meet the pressure-formed shoulders on the axle sections',()=>{
  const wing=section343;
  const d=fit(cars.find(s=>s.id==='veloce_hr'));
  const sample=(z,arch)=>{
    const p=[[0,.25],[.7,.25],[.77,.312],[],[],[],[.78,.85]];
    wing(p,z,arch,d.flareHW);
    assert.ok(p.flat().every(Number.isFinite));
    for(let k=2;k<=7;k++)assert.ok(p[k][1]>p[k-1][1],z+' fold '+k);
    return p;
  };
  const {r,cy}=d.wheelArch;
  for(const [i,sign] of [1,-1].entries()){
    for(let j=-350;j<=350;j+=5){
      const u=j*.001;
      const h=cy+Math.sqrt(r*r-u*u);
      const p=sample(sign*1.24+u,h);
      assert.ok(Math.abs(p[1][1]-Math.max(h,high343(i,Math.abs(u))))<1e-9);
      assert.ok(p[1][1]>=h);
      if(!j)assert.ok(Math.abs(p[1][1]-(i?.798:.819))<1e-8);
      assert.ok(p[4][0]>p[5][0]);
      assert.ok(p.every(q=>q[0]<=d.flareHW[i]+1e-6));
      if(j===0)assert.equal(p[3][0],i?.8675:.885);
    }
  }
  assert.ok(sample(-.796,null)[4][0]>sample(-.412,null)[4][0]);
  assert.equal(d.rimR,.216);
  assert.ok(d.flareHW.every((x,i)=>x>=d.track[i]/2+d.tyreHalf[i]));
});

test('Evoluzione glass has continuous rails and painted borders at the hatch',()=>{
  const d=fit(cars.find(s=>s.id==='veloce_hr')),q=d.sail251;
  assert.ok(q.every(([z,x,y,w,h,inner,peak],i)=>x>w&&h>y&&peak>=inner&&(!i||z<q[i-1][0])));
  assert.equal(Math.max(...q.map(row=>row[6])),1.36);
  const [top,foot]=d.hatchGlass.map(z=>q.findIndex(a=>a[0]===z));
  assert.ok(foot>top&&foot<q.length-1&&q[top][0]<d.ribs.filter(a=>a.r).at(-1).z);
  assert.ok(q[foot][3]>q[top][3]);
  assert.deepEqual(d.windows.map(a=>a.kind),['black','glass','black','glass','glass']);
  const [,front,,rear,fixed]=d.windows.map(a=>a.pts);
  assert.ok(Math.min(...front.map(a=>a[0]))>Math.max(...rear.map(a=>a[0])));
  assert.ok(fixed[1][0]-fixed.at(-1)[0]>.28);
  assert.equal(Math.round(1000*Math.min(...fixed.map(a=>a[1]))),912);
});

test('Evoluzione corner lenses curve around opposite ends of the rear panel',()=>{
  const stack=new Function(part('function evoStack251(', 'function maxiLens248(')+'return evoStack251;')();
  const [a,b]=[-1,1].map(sd=>stack(sd,.185,.278).bend);
  assert.deepEqual(a.us.slice().reverse().map(x=>-x),b.us);
  for(let j=0;j<a.vs.length;j++){
    assert.deepEqual([...a.d[j]].reverse(),b.d[j]);
    assert.ok(b.d[j].at(-1)<b.d[j][1]-.025);
  }
});

test('Evoluzione rails support the rear flap and keep the black window dividers narrow',()=>{
  const d=fit(cars.find(s=>s.id==='veloce_hr')),rails=d.sail251;
  const [,front,,rear,quarter]=d.windows.map(q=>q.pts);
  const limits=(pts,y)=>{
    const u=[];
    for(let i=0;i<pts.length;i++){
      const [a,b]=pts[i],[c,e]=pts[(i+1)%pts.length];
      if((y<b)!==(y<e))u.push(a+(c-a)*(y-b)/(e-b));
    }
    assert.equal(u.length,2);
    return u.sort((a,b)=>a-b);
  };
  for(let j=0;j<=15;j++){
    const y=.965+.02*j;
    const [f]=limits(front,y),[left,right]=limits(rear,y),[,last]=limits(quarter,y);
    assert.ok(f-right>.101&&f-right<.108);
    assert.ok(left-last>.024&&left-last<.027);
  }
  const wing=d.aero.find(([k])=>k==='roofLip')[1];
  assert.ok(Math.abs(wing.z-d.hatchGlass[0])<.005&&wing.z< -1.18);
  assert.ok(Math.abs(wing.z+.023-wing.chord*Math.cos(wing.ang)+1.258)<.009);
  for(const [z] of rails.filter(r=>r[0]<-1.19&&r[0]>-1.6)){
    const i=rails.findIndex(r=>r[0]===z);
    assert.ok(rails[i][3]>rails[i-1][3]&&rails[i][3]<rails[i+1][3]);
  }
});

test('Evoluzione stop and indicator lenses continue past the quarter without cutting through it',()=>{
  const stack=new Function(part('function evoStack251(', 'function maxiLens248(')+'return evoStack251;')();
  const wing=section343;
  const d=fit(cars.find(s=>s.id==='veloce_hr'));
  for(const sd of [-1,1]){
    const b=stack(sd,.262,.267).bend;
    for(const v of [-.115,-.055,0,.055,.111]){
      let last=-1;
      for(let i=0;i<=24;i++){
        const u=.092+.0015*i,r=f2BendAt(b,u*sd,v)+.006;
        const x=.693+(2*u+r)/Math.sqrt(5);
        const z=-1.811+(u-2*r)/Math.sqrt(5);
        assert.ok(z>-1.81&&z< -1.68);
        const p=[[0,.3],[.7,.3],[.77,.335],[],[],[],[.791,.895]];
        wing(p,z,null,d.flareHW);
        assert.ok(x>Math.max(...p.slice(2,7).map(row=>row[0])));
        assert.ok(x-last>-.0001);
        last=x;
      }
    }
  }
});

test('A-5480 §209 retains the unequal overhangs, GC8 wheelbase and equal axle widths',()=>{
  const car=cars.find(s=>s.id==='acrobat_2t'),d=fit(car),mm=x=>Math.round(x*1000);
  const nose=mm(d.ribs[0].z)+90,tail=-mm(d.ribs.at(-1).z)+90,axle=mm(car.wb)/2;
  assert.deepEqual([nose-axle,2*axle,tail-axle,nose+tail],[875,2520,945,4340]);
  assert.deepEqual(d.flareHW.map(w=>mm(2*w)),[1690,1690]);
  assert.equal(mm(Math.max(...d.sail259.map(row=>row[6]))),1405);
  assert.ok(d.sail259.every(([z,x,y,w,h,i,j],k,a)=>
    (!k||a[k-1][0]>z)&&x>w&&w>0&&h<=i&&i<=j&&Math.abs(y-h)<.025));
});

for(const [id,model] of [['acrobat_2t','GC8'],['katana_evo','CP9A'],['bastion_rs','Escort']]){
  test(model+' door panes stay inside the seal and both screens share the outer roof sections',()=>{
    const d=fit(cars.find(s=>s.id===id));
    const [seal,...panes]=d.windows.map(w=>w.pts);
    const roof=d.ribs.filter(r=>r.r!=null);
    const stations=(d.sail259||d.sail268||d.sail272).map(r=>r[0]);
    for(const z of [roof[0].z,roof.at(-1).z,...d.hatchGlass])assert.ok(stations.includes(z));
    for(const pane of panes)for(let j=0;j<pane.length;j++){
      const [x,y]=pane[j],[a,b]=pane[(j+1)%pane.length];
      for(const t of [0,.25,.5,.75]){
        const z=x+t*(a-x),h=y+t*(b-y);
        let inside=false;
        seal.forEach(([u,v],i)=>{
          const [p,q]=seal[(i+1)%seal.length];
          if((v>h)!==(q>h)&&z<u+(p-u)*(h-v)/(q-v))inside=!inside;
        });
        assert.ok(inside,'pane escaped the outer seal');
      }
    }
  });
}

test('The GC8 waist flares at both axles and tucks under the lamp corners',()=>{
  const shape=new Function(part('function gcSection259(','function gcPaint259(')+'return gcSection259;')();
  const car=cars.find(s=>s.id==='acrobat_2t'),d=fit(car);
  const row=(z,arch)=>{
    const p=[[0,.256],[.716,.256],[.774,.3],[],[],[],[.775,.847],[]];
    shape(p,z,arch,d.flareHW);
    for(let j=2;j<8;j++)assert.ok(p[j][1]>p[j-1][1]);
    assert.ok(p.every(([x])=>x<car.width*.5));
    return p;
  };
  for(const sign of [-1,1]){
    const well=row(sign*car.wb/2,d.wheelArch.r+d.wheelArch.cy),waist=row(sign*.34,null);
    assert.equal(well[0][1],well[1][1]);
    assert.ok(well[4][0]>waist[4][0]+.02);
    assert.ok(row(sign*2,null)[4][0]<waist[4][0]-.08);
  }
});

test('GC8 competition wheels use six flared spokes and five recessed bolt seats',()=>{
  const rim=new Function(part('function gcRim259(','function bgRim284(')+'return gcRim259;')();
  for(const side of [-1,1])for(const fine of [false,true]){
    const sink=require('./mesh-recorder.cjs')();
    rim(sink,(x,r,a)=>[x*side,r*Math.sin(a),r*Math.cos(a)],0,.2286,{rim:[.85,.37,.086]},fine);
    const loops=sink.loops();
    assert.equal(loops.filter(q=>q.length===(fine?36:24)).length,1);
    const openings=loops.filter(q=>q.length===(fine?14:10));
    assert.equal(openings.length,6);
    for(const q of openings){
      const outer=q.filter(([,y,z])=>Math.hypot(y,z)>.2);
      assert.ok(outer.length>=3);
      assert.ok(q.some(([,y,z])=>Math.hypot(y,z)<.09));
    }
    const seats=loops.filter(q=>q.length===6);
    assert.equal(seats.length,10);
    const centres=seats.map(q=>q.reduce(([v,w],[,y,z])=>[v+y/6,w+z/6],[0,0]));
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4,y=.05*Math.cos(a),z=.05*Math.sin(a);
      assert.equal(centres.filter(([v,w])=>Math.hypot(v-y,w-z)<1e-7).length,2);
    }
    assert.ok(sink.faces.every(f=>side*f.nr[0]>=-1e-10));
    assert.ok(sink.faces.length<=(fine?756:420));
  }
});

test('GC8 glasshouse crown flattens over the cabin and rolls into the backlight',()=>{
  const d=fit(cars.find(s=>s.id==='acrobat_2t'));
  const span=d.sail259;
  const peak=span.findIndex(q=>q[5]===1.405);
  assert.ok(peak>0&&span[peak][0]<-.25&&span[peak][0]>-.6);
  for(let i=1;i<span.length;i++){
    const a=span[i-1],b=span[i];
    assert.ok(i<=peak?a[5]<=b[5]:a[5]>=b[5]);
    assert.ok(Math.abs((b[5]-a[5])/(a[0]-b[0]))<.79);
  }
  const centre=span.filter(([z])=>z>=-.71&&z<=-.166);
  assert.ok(centre.every(row=>row[5]>=1.395));
  const rear=d.windows.at(-1).pts;
  const tip=rear.reduce((a,b)=>a[0]<b[0]?a:b);
  assert.ok(tip[1]>.97&&tip[1]<1.03);
  assert.ok(rear.filter(([z])=>z< -1.07).length>=4);
});

test('GC8 arch spoiler rises on the blade and its curved ends settle against the lid',()=>{
  const draw=new Function('foil115','ckPrism',glassTools436+'\n'+part('function worksWing115(','function scoop118(')+'return worksWing115;');
  const D=fit(cars.find(s=>s.id==='acrobat_2t')),opt=D.aero.find(([k])=>k==='archWing')[1];
  let rows;
  const ctx={body:{begin(){},quad(){},end(){}},C:{base:[0,0,1]},D,zOff:0,mir:f=>[-1,1].forEach(f),topAtX:()=>.96,zr:-2.115};
  draw((body,r)=>{rows=r;},()=>{})(ctx,opt);
  const centre=rows[(rows.length-1)/2],end=rows.at(-1);
  assert.ok(centre[3]>.28&&centre[3]<.34);
  assert.ok(centre[4]>.045&&centre[4]<.07);
  assert.ok(Math.abs(centre[2]-end[2]-.034)<.001&&end[1]<centre[1]&&end[3]<centre[3]*.5);
  assert.ok(ctx.stop119[1]>centre[2]+centre[4]&&ctx.stop119[2]<centre[1]-centre[3]);
  for(let i=0;i<rows.length;i++){
    const [x,...a]=rows[i],[y,...b]=rows.at(-1-i);
    assert.equal(x+y,0);assert.deepEqual(a,b);
  }
});

test('GC8 pre-facelift lens corners roll inward under the shoulder and keep their separate circuits',()=>{
  const front=lamps123('acrobat_2t','head'),tail=lamps123('acrobat_2t','tail');
  const corner=front[1].path;
  const peak=corner.reduce((p,q)=>p[0]>q[0]?p:q);
  assert.ok(peak[1]>620&&peak[1]<650);
  const lower=corner.filter(p=>p[1]<592);
  assert.ok(lower.length&&lower.every(p=>p[2]>peak[2]+30));
  const red=tail.find(p=>p.g===LAMP_KIND.tail&&p.path.some(a=>a[1]>834&&a[0]>563));
  assert.ok(red.path.some(pt=>pt[2]<-90));
  assert.ok(tail.filter(s=>s.g===LAMP_KIND.rev).length===1);
});

test('Both sizes retain the distinct lens optics and isolate every lit and unlit cell',()=>{
  const layout=new Function('lamp37Big','cnv',part('const LENS_U =','\n')+
    part('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();');
  const keys=['gcDip','gcCorner','gcStop','gcAmber','gcReverse',
    'cpH4','cpTurn','cpRed','cpAmber','cpClear','bmH4','bmMain','nH4','nCorner',
    'nRed','nClear','nAux','nFog','bgH4','bgFront','bgPilot','bgRed','bgClear','bgStop','coMain','coDrive','bnBeam','peBeam'];
  for(const big of [true,false]){
    const {cells,Gp,W,half}=layout(()=>big,()=>[]);
    assert.equal(W,big?2048:1024);
    assert.equal(half,W/2);
    for(const k of ['bmH4','bmMain']){
      assert.equal(cells[k].w,cells[k].h);
      assert.ok(cells[k].w>=(big?80:40));
    }
    assert.ok([...keys,'hrect','tred','tamb','rev'].every(k=>cells[k]));
    for(const k of Object.keys(cells)){
      const p=cells[k];
      assert.ok(p.x>=Gp&&p.y>=Gp&&p.h>=20&&p.w>=15&&p.x+p.w+Gp<=W&&p.y+p.h+Gp<=half,k);
      for(const q of Object.values(cells))if(q!==p)assert.ok(
        p.x+p.w+2*Gp<=q.x||q.x+q.w+2*Gp<=p.x||p.y+p.h+2*Gp<=q.y||q.y+q.h+2*Gp<=p.y,k);
    }
  }
});

test('GC8 side glass has a rising sill, a swept divider and a rounded rear corner',()=>{
  const d=fit(cars.find(s=>s.id==='acrobat_2t'));
  const [,front,rear]=d.windows.map(q=>q.pts);
  const divider=pts=>pts.filter(([z])=>z<-.2&&z>-.4).sort((a,b)=>a[1]-b[1]);
  const [a,b]=divider(front),[c,e]=divider(rear);
  const lean=([z,y],[u,h])=>(z-u)/(h-y);
  assert.ok(lean(a,b)>.12&&lean(a,b)<.16);
  assert.ok(Math.abs(lean(a,b)-lean(c,e))<.01);
  const low=pts=>Math.min(...pts.map(p=>p[1]));
  assert.ok(low(rear)>low(front)+.012);
  const corner=rear.filter(([z])=>z< -1.09);
  assert.ok(corner.length>=5);
  const tip=corner.reduce((p,q)=>p[0]<q[0]?p:q);
  assert.ok(tip[1]>.98&&tip[1]<1.01&&tip[0]< -1.11);
  const spans=d.sail259.filter(([z])=>z>=-.71&&z<=-.166);
  assert.ok(Math.max(...spans.map(q=>q[6]))-Math.min(...spans.map(q=>q[6]))<.007);
});

const gcScreens=new Function(
  part('function gcCrown265(', 'function stCrown262(')+
  part('function stRoof262(', 'function stSection255(')+
  'return {rail:gcRail265,bridge:stRoof262}'
)();
function gcRows(d,zOff){
  return (d.sail259||d.sail268||d.sail272).map(([z,,,x,y,,h])=>{
    const p=[];
    p[9]=[x,y];p[11]=[0,h];
    return [z,gcScreens.rail(p,z+zOff,zOff,d.sail268?cpSection.glass:d.sail272?rsSection.glass:undefined)];
  });
}

test('GC8 wraparound screens land on the pillars and turn smoothly through the roof',()=>{
  const d=fit(cars.find(s=>s.id==='acrobat_2t')),off=-.1638;
  const rows=gcRows(d,off);
  for(const [i,[z,row]] of rows.entries()){
    const [,,,w,y,,h]=d.sail259[i];
    assert.equal(row.length,15);
    assert.deepEqual(row[0],[w,y,z+off]);
    assert.deepEqual(row[14],[-w,y,z+off]);
    assert.equal(row[7][1],h);
    for(let j=0;j<row.length;j++){
      const [x,y,z]=row[j],[a,b,c]=row[14-j];
      assert.ok(Math.hypot(x+a,y-b,z-c)<1e-9);
      if(i)assert.ok(z<rows[i-1][1][j][2],'fold in the longitudinal loft');
      if(j>0&&j<=7)assert.ok(y>=row[j-1][1]);
    }
  }
  const bow=z=>{
    const [,r]=rows.find(([u])=>u===z);
    return Math.round((r[7][2]-r[0][2])*1000);
  };
  assert.deepEqual([.844,.183,-.436,-.921,-1.461].map(bow),[82,49,0,-54,-74]);
});

test('Acrobat 2T front and rear glass bow outwards through every post section',()=>{
  const rows=gcRows(fit(cars.find(s=>s.id==='acrobat_2t')),-.1638);
  for(const [sense,start,end,count] of [[1,.183,.844,14],[-1,-.921,-1.461,11]]){
    const glass=rows.filter(([z])=>sense*(z-start)>=0&&sense*(end-z)>=0);
    if(sense>0)glass.reverse();
    assert.equal(glass.length,count);
    const top=glass[0][1][0],foot=glass.at(-1)[1][0];
    const run=Math.abs(foot[2]-top[2]),drop=top[1]-foot[1];
    let lastWidth=0,lastWrap=0;
    for(const [,r]of glass){
      const width=r[0][0],wrap=(r[7][2]-r[0][2])*sense;
      assert.ok(width>=lastWidth&&wrap>lastWrap,'the glass tapers towards the roof and wraps further at the foot');
      const normal=r.map(([,y,z])=>((y-r[0][1])*run+(z-r[0][2])*sense*drop)/Math.hypot(run,drop));
      assert.ok(normal[7]>.040&&normal[7]<.065);
      for(let j=1;j<r.length-1;j++)
        assert.ok(normal[j]*2>normal[j-1]+normal[j+1],'local inflection across the glass');
      lastWidth=width;
      lastWrap=wrap;
    }
  }
});

for(const [model,id,off,header,minLength,maxGap,anchor] of [
  ['GC8','acrobat_2t',-.1638,.183,.46,.005,'// Start near the parked spindles.'],
  ['Escort','bastion_rs',-.15306,.119,.46,.0055,'Object.assign(wsInfo,{zBase:zOff+.828'],
  ['CP9A','katana_evo',-.2761,.129,.44,.0055,'Object.assign(wsInfo,{zBase:zOff+.91']
]){
  test(model+' wipers track the swept glass from their parked positions to the stops',()=>{
    const d=fit(cars.find(s=>s.id===id));
    const {plan115,glass115}=new Function(part('const wiperSpec115=', '// Arm and the four sections')+
      'return {plan115,glass115}')();
    const rows=gcRows(d,off).filter(([z])=>z>=header);
    const glass=[],sink={quad(a,b,c,d){glass.push(...a,...b,...c,...a,...c,...d);}};
    for(let i=1;i<rows.length;i++)gcScreens.bridge(sink,rows[i-1][1],rows[i][1]);
    const info=new Function('zOff','const wsInfo={};'+part(anchor, 'Object.assign(rwInfo')+'return wsInfo;')(off);
    const arms=plan115(id,d,info,glass);
    assert.equal(arms.length,2);
    for(const w of arms){
      const sample=glass115(glass,w),[x,y,z]=w.p0;
      const s=(y-w.baseY)*w.sn-(z-w.baseZ)*w.cs;
      assert.ok(w.sweep>1.4&&w.len>minLength);
      for(let step=0;step<=32;step++){
        const th=w.sweep*step/32-w.park;
        for(let j=0;j<=16;j++){
          const distance=w.inner+w.len*j/16;
          // The rubber runs parallel to the arm radius with a fixed
          // perpendicular offset from the spindle on these cars.
          const dx=-w.sx*Math.cos(th),ds=w.sg*Math.sin(th);
          const depth=sample(x+dx*distance+ds*w.crank,s+ds*distance-dx*w.crank);
          assert.notEqual(depth,null,'blade missed glass');
          const i=Math.min(3,j>>2),k=step*5+i,u=j/4-i;
          const gap=w.table[k]*(1-u)+w.table[k+1]*u-depth;
          assert.ok(gap>.0019&&gap<maxGap,'blade clearance '+gap);
        }
      }
    }
  });
}

test('GC8 lamp covers are crowned in elevation as well as swept around the wings',()=>{
  for(const kind of ['head','tail'])for(const sd of [1,-1]){
    let lens;
    const lamps=[];
    rallyLamp123({lamps,D:{gb107:'acrobat_2t'},zf:2,zr:-2,mir:f=>f(sd),occupyF(){},occupyR(){},headF:[],
      C:{base:[0,0,1]},body:{begin(){},end(){},tri(){},quad(){}},addLamp(k,p,n,r,w,h,l){lamps.push({k,p,n,r,w,h,...l});lens=l;}},kind);
    assert.equal(lamps.length,1);
    const glass=lamps[0],outer=sd*(kind==='head'?.255:.19);
    assert.equal(glass.follow436,true);
    assert.deepEqual(glass.facets.filter(f=>f.bulb).map(f=>f.index).sort(),kind==='head'?[0,1]:[0,4,6,6]);
    const lateral=y=>sd*f2BendAt(glass.bend.lateral,outer,y);
    assert.ok(lateral(-.056)-lateral(.056)>.006);
    const at=(x,y)=>f2BendAt(lens.bend,x,y);
    for(const x of [-.08,0,.08]){
      const sag=at(x*sd,0)-(at(x*sd,-.056)+at(x*sd,.056))/2;
      assert.ok(sag>.002&&sag<.006);
    }
    assert.ok(at(0,0)-at(outer,0)>.065);
  }
});

const cpSection = new Function(
  part('function cpSection268(', 'function cpMesh268(')+
  'return {body:cpSection268,glass:cpCrown268}'
)();

test('CP9A roof, cowl and parcel shelf follow continuous paired sections',()=>{
  const d=fit(cars.find(s=>s.id==='katana_evo')),rows=d.sail268,off=-.2761;
  assert.equal(Math.round(Math.max(...rows.map(p=>p[6]))*1000),1415);
  const rails=rows.map(([z,edge,rail,w,h,,centre],i)=>{
    assert.ok(edge>w&&w>0&&rail<h&&h<centre);
    const samples=Array.from({length:15},(_,j)=>cpSection.glass(z,w,h,centre,1-j/7,off));
    assert.deepEqual(samples[0],[w,h,z+off]);
    assert.deepEqual(samples[14],[-w,h,z+off]);
    for(let j=0;j<7;j++){
      const [x,y,u]=samples[j],[a,b,v]=samples[14-j];
      assert.ok(Math.hypot(x+a,y-b,u-v)<1e-9);
      assert.ok(y<=samples[j+1][1]);
    }
    return samples;
  });
  for(let i=1;i<rails.length;i++)for(let j=0;j<15;j++){
    assert.ok(rails[i-1][j][2]>rails[i][j][2],'fold in roof or screen');
  }
  const wrap=rails.map(p=>p[7][2]-p[0][2]);
  assert.ok(Math.abs(wrap[0]-.097)<1e-7&&Math.abs(wrap.at(-1)+.124)<1e-7);
  assert.ok(rails[0][7][1]<1 && rails.at(-1)[7][1]<1.04);
  assert.ok(d.hatchGlass.every(z=>rows.some(row=>row[0]===z)));
});

test('CP9A wings flare over the wheels and narrow towards both bumper returns',()=>{
  const d=fit(cars.find(s=>s.id==='katana_evo'));
  const shape=z=>{
    const p=Array.from({length:8},()=>[0,.24]);
    p[6]=[.812,.898];
    cpSection.body(p,z,null,d.flareHW);
    return p;
  };
  const f=shape(1.255),r=shape(-1.255),door=shape(0);
  assert.ok(r[4][0]>f[4][0]&&f[4][0]>door[4][0]);
  assert.ok(door[4][0]>door[2][0]&&door[5][0]>door[6][0]);
  for(const sign of [-1,1]){
    assert.ok(shape(sign*2.05)[4][0]<door[4][0]-.065);
    const p=shape(sign*1.255);
    cpSection.body(p,sign*1.255,.68,d.flareHW);
    assert.deepEqual(p.slice(0,2).map(v=>v[1]),[.68,.68]);
    assert.ok(p.slice(3).every((v,i)=>v[1]>p[i+2][1]));
  }
});

test('CP9A screen edges meet the posts and follow the roof crown through both headers',()=>{
  const d=fit(cars.find(s=>s.id==='katana_evo')),off=-.2761;
  let previous;
  const bows=new Map();
  for(const [z,,,w,y,,h] of d.sail268){
    const p=[];
    p[9]=[w,y];p[11]=[0,h];
    const row=gcScreens.rail(p,z+off,off,cpSection.glass);
    assert.equal(row.length,19);
    assert.deepEqual(row[0],[w,y,z+off]);
    assert.deepEqual(row[18],[-w,y,z+off]);
    assert.equal(row[9][1],h);
    if(previous)assert.ok(row.every((q,j)=>q[2]<previous[j][2]));
    bows.set(z,Math.round((row[9][2]-row[0][2])*1000));
    previous=row;
  }
  assert.deepEqual([.821,.129,-1,-1.538].map(z=>bows.get(z)),[97,22,-71,-124]);
});

test('CP9A bumper returns follow a continuous curve into the wings at every depth',()=>{
  for(const end of [0,1])for(const d of [-.14,-.04,0]){
    const points=Array.from({length:51},(_,j)=>cpRoll269(j/50,end,d));
    assert.equal(points[0],0);
    assert.equal(points.at(-1),(end?.437:.415)+d);
    const steps=points.slice(1).map((x,j)=>x-points[j]);
    assert.ok(steps.every((x,j)=>x>0&&(!j||x>steps[j-1])));
  }
});

test('CP9A lenses wrap into the front and rear wings and crown above the bulb',()=>{
  const body={begin(){},end(){},tri(){},quad(){}};
  const lamps={};
  const c={lamps:[],C:{base:[.7,0,0],band:[1,1,1]},D:{gb107:'katana_evo'},zf:2.055,zr:-2.115,mir:f=>f(1),body,
    occupyF(){},occupyR(){},headF:[],addLamp(k,p,n,r,w,h,l){lamps[k]=l.bend;this.lamps.push({k,p,n,r,w,h,...l});}};
  rallyLamp123(c,'head');
  cp9aTail122(c);
  const head=c.lamps[0],out=.78-head.p[0];
  assert.ok(head.follow436&&head.bend.arc&&head.bend.lateral);
  const lean=y=>f2BendAt(head.bend.lateral,out,y);
  assert.ok(lean(-.05)-lean(.05)>.012,'the indicator must turn into the upper wing');
  assert.deepEqual(head.facets.map(f=>Math.round(1000*(head.p[0]+f.bulb[0]))),[515,715]);
  for(const [key,tip] of [['head',.296],['tail',.153]]){
    const at=(u,v)=>f2BendAt(lamps[key],u,v);
    assert.ok(at(0,0)-at(tip,0)>(key==='head'?.22:.109));
    for(const x of [0,.1,.2])assert.ok(2*at(x,0)>at(x,.055)+at(x,-.055));
    for(let j=1;j<=16;j++)assert.ok(at(tip*j/16,0)<at(tip*(j-1)/16,0));
  }
});

const rsSection=new Function(part('function rsSection272(', 'function cpSection268(')+
  'return {body:rsSection272,glass:rsCrown272}')();

test('Escort cowl, roof and hatch stay continuous from the glass centre to both posts',()=>{
  const d=fit(cars.find(s=>s.id==='bastion_rs')),off=-.15306;
  const rows=gcRows(d,off),bow=new Map();
  for(let i=0;i<rows.length;i++){
    const [z,r]=rows[i],[,,,x,y,,h]=d.sail272[i];
    assert.equal(r.length,19);
    assert.deepEqual(r[0],[x,y,z+off]);
    assert.deepEqual(r[18],[-x,y,z+off]);
    assert.equal(r[9][1],h);
    if(i)assert.ok(r.every((p,j)=>p[2]<rows[i-1][1][j][2]));
    bow.set(z,Math.round((r[9][2]-r[0][2])*1000));
  }
  assert.deepEqual([.79,.119,-1.106,-1.653].map(z=>bow.get(z)),[56,18,-27,-64]);
  assert.equal(Math.max(...rows.map(([,r])=>r[9][1])),d.fit.H);
});

test('Escort flanks widen at the wheels and tuck in under the hatch and nose',()=>{
  const d=fit(cars.find(s=>s.id==='bastion_rs'));
  const at=(z,h=null)=>{
    const p=[[0,.24],[.7,.24],[.79,.28],[],[],[],[.806,.879],[]];
    rsSection.body(p,z,h,d.flareHW);
    assert.ok(p.slice(3).every((v,i)=>v[1]>p[i+2][1]));
    return p;
  };
  for(const sign of [-1,1]){
    const a=at(sign*1.2755,.704);
    assert.equal(a[1][1],a[0][1]);
    assert.ok(a[4][0]>at(0)[4][0]+.018);
    assert.ok(a[4][0]<d.flareHW[sign>0?0:1]);
    // Measure the corner after the final squeeze beneath the lamp
    // and bumper, as it appears on the assembled body.
    const z=sign*1.99;
    const p=[3,4,5].flatMap(i=>[...at(z)[i],z]);
    const before=p[3];
    ends114({parts:[{kind:'shell',start:0,end:1}],p},d,d.ribs[0].z,d.ribs.at(-1).z);
    assert.ok(p[3]<before&&p[3]<at(0)[4][0]-.06);
    assert.ok(Math.abs(p[5])<Math.abs(z));
  }
});

test('Escort bumper returns recede smoothly and both lamp covers follow the wings',()=>{
  for(const rear of [false,true]){
    for(const d of [-.122,-.04,0]){
      const z=Array.from({length:33},(_,i)=>rsRoll272(i/32,rear,d));
      assert.equal(z[0],0);
      assert.equal(z.at(-1),(rear?.281:.24)+d);
      for(let j=2;j<z.length;j++)assert.ok(z[j]-z[j-1]>z[j-1]-z[j-2]);
    }
    const l=rsLens272(-1,rear),r=rsLens272(1,rear);
    const at=(x,h)=>f2BendAt(r.bend,x,h);
    // K200 FMC side views show a short return with an upright outer edge.
    const wrap=at(0,0)-at(r.w/2,0);
    assert.ok(rear ? wrap>.1&&wrap<.119 : wrap>.06&&wrap<.09);
    for(const u of [-.25,0,.25]){
      const x=r.w*u;
      assert.ok(2*at(x,0)>at(x,.048)+at(x,-.048));
      assert.ok(Math.abs(at(x,.03)-f2BendAt(l.bend,-x,.03))<1e-8);
    }
  }
});

test('Escort door glass clears the painted B-pillar and rear window with a tapered rear channel',()=>{
  const d=fit(cars.find(s=>s.id==='bastion_rs'));
  const [seal,front,rear]=d.windows.map(p=>p.pts);
  const spans=(pts,h)=>{
    const hits=[];
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length];
      if((h>y)!==(h>v))hits.push(x+(u-x)*(h-y)/(v-y));
    }
    return hits.sort((a,b)=>a-b);
  };
  for(const y of [.981,1.1,1.26,1.293]){
    const cuts=spans(seal,y),[,,b]=cuts;
    const [z]=spans(front,y),[,side]=spans(rear,y);
    assert.equal(cuts.length,4);
    const post=b-cuts[1],channel=z-b,bead=cuts[1]-side;
    assert.ok(post>.065&&post<.088);
    assert.ok(channel>.034&&channel<.044);
    assert.ok(bead>.018&&bead<.033);
    assert.ok(side<d.shut[1]&&d.shut[1]<z);
  }
  const opening=h=>spans(rear,h)[0];
  assert.ok(opening(.984)<-1.425);
  assert.ok(opening(1.28)>-1.025);
  assert.ok(opening(1.1)<opening(1.2));
});

test('Escort retains a slightly lower rear arch and an amber return over the red tail light',()=>{
  const d=fit(cars.find(s=>s.id==='bastion_rs')),a=d.wheelArch;
  assert.deepEqual([a.cy+a.r,a.cyR+a.r].map(x=>Math.round(x*1000)),[712,678]);
  const lens=rsLens272(1,true);
  const edge=h=>Math.max(...outline114.bastion_rs.tail.filter(([,v])=>v>=h).map(([u])=>u));
  const side=u=>f2BendAt(lens.bend,lens.w*u/100,0);
  assert.ok(side(edge(26))-side(edge(-38))<.027);
  assert.ok(lens.y-lens.h/2>.625);
  assert.ok(lens.y+lens.h/2>.82);
  assert.ok(lens113.bastion_rs.some(([k,,a,b])=>k==='tamb'&&a<.4&&b===1));
});

test('Escort mirror bead is a closed outward-facing surface on both doors',()=>{
  const draw=new Function('CK74','ckCyl',part('function rsMirror273(', 'function cpMirror269(')+
    'return rsMirror273;')({mirror:[]},()=>{});
  for(const sd of [-1,1]){
    const edges=new Map(),triangles=[];
    const mesh={begin(){},end(){},tri(a,b,c){triangles.push([a,b,c]);},
      quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d);}};
    draw(mesh,{begin(){},quad(){},end(){}},sd,.529,.8,.88,{base:[]},[]);
    let volume=0;
    for(const [a,b,c] of triangles){
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        const key=p+'|'+q;
        assert.notEqual(p.join(),q.join());
        assert.ok(!edges.has(key),'duplicate directed edge');
        edges.set(key,q+'|'+p);
      }
      volume+=a[0]*(b[1]*c[2]-c[1]*b[2])+a[1]*(b[2]*c[0]-c[2]*b[0])+a[2]*(b[0]*c[1]-c[0]*b[1]);
    }
    assert.ok(volume>0);
    for(const reverse of edges.values())assert.ok(edges.has(reverse),'open rim');
  }
});

test('Veloce rear moulding partitions red, amber and passive reflector without holes',()=>{
  const optic=new Function('clipConvex',
    part('function evoStack251(', 'function evoSeal434(')+'return evoOptic434;')(clipConvex);
  const area=p=>Math.abs(p.reduce((a,q,i)=>a+side([0,0],q,p[(i+1)%p.length]),0))/2;
  for(const sd of [1,-1]){
    const base=lens113.veloce_hr;
    const rec={cells:base},q=optic({},sd,'tail',.262,.267,rec);
    assert.equal(base.length,3);
    assert.deepEqual(rec.facets.map(f=>rec.cells[f.index][0]),['tref','tred','tamb','tred']);
    assert.equal(rec.facets[0].bulb,false);
    assert.equal(rec.optics.tamb,'veAmber');
    let sum=0;
    for(const [i,f] of rec.facets.entries()){
      assert.ok(area(f.poly)>.004);
      sum+=area(f.poly);
      for(const b of rec.facets.slice(i+1))assert.ok(area(clipConvex(f.poly,b.poly))<1e-11);
      if(f.bulb)assert.ok(Number.isFinite(f2BendAt(q.bend,...f.bulb)));
    }
    assert.ok(Math.abs(sum-area(q.shape()))<1e-11);
  }
});

test('Veloce front lamps keep distinct optical depths and the smaller fog cup at both resolutions',()=>{
  const optic=new Function(part('function dome408(', 'function roundFace408(')+
    part('function bowl427(', 'function collar427(')+
    part('function evoStack251(', 'function evoSeal434(')+'return evoOptic434;')();
  for(const fine of [true,false])for(const sd of [1,-1]){
    const parts=[['head',.134],['head',.124],['fog',.055]].map(([kind,w])=>{
      const rec={},v=optic({fine},sd,kind,w,0,rec);
      assert.ok(v.sides>=16&&v.sides===rec.dome408.sides);
      assert.ok(rec.dome408.rake*sd>0);
      return rec;
    });
    const [a,b,c]=parts;
    assert.equal(new Set(parts.map(x=>x.face)).size,3);
    assert.ok(a.dome408.rise>b.dome408.rise&&b.dome408.rise>c.dome408.rise);
    assert.ok(b.reflectorDepth>a.reflectorDepth&&a.reflectorDepth>c.reflectorDepth);
  }
});

test('Escort corner and tail glass have mirrored lateral returns and an unbroken optical chart',()=>{
  for(const rear of [false,true]){
    const {bend:r,w,h}=rsLens272(1,rear),{bend:l}=rsLens272(-1,rear);
    const at=(field,u,v)=>f2BendAt(field,u,v);
    const start=-w/2,end=w/2;
    const length=at(r.arc,end,0)-at(r.arc,start,0);
    assert.ok(length>w*1.18);
    const top=h*.41;
    assert.ok(at(r.lateral,end,top)<-.003);
    assert.ok(Math.abs(at(r.lateral,start,top))<.0001);
    let prev=0;
    for(let i=0;i<=40;i++){
      const u=start+i*w/40;
      const arc=at(r.arc,u,0)-at(r.arc,start,0);
      if(i)assert.ok(arc>prev);
      prev=arc;
      assert.ok(Math.abs(arc-(at(l.arc,end,0)-at(l.arc,-u,0)))<1e-8);
      for(const y of [-top,0,top]){
        assert.ok(Math.abs(at(r,u,y)-at(l,-u,y))<1e-8);
        assert.ok(Math.abs(at(r.lateral,u,y)+at(l.lateral,-u,y))<1e-8);
      }
    }
  }
});

test('Hiryu position, turn and split rear bulbs stay on their lenses in both handed assemblies',()=>{
  for(const kind of ['head','tail'])lamps123('hiryu_18t',kind,l=>{
    assert.equal(l.wrapNormals,true);
    assert.deepEqual(l.optics,kind==='head'?{hrect:'bgH4',rev:'bgPilot',tamb:'bgFront'}:{tred:'bgRed',rev:'bgClear'});
    const bulbs=l.facets.filter(f=>f.bulb).map(f=>f.index).sort();
    assert.deepEqual(bulbs,kind==='head'?[0,1,2]:[1,2,3,3]);
    for(const {uv:[x0,x1,y0,y1],poly,bulb} of l.facets){
      const candidates=bulb?[...poly,bulb]:poly;
      for(const [x,y] of candidates){
        const s=(x-x0)/(x1-x0),t=(y-y0)/(y1-y0);
        assert.ok(s>=-1e-9&&s<=1+1e-9&&t>=-1e-9&&t<=1+1e-9,kind+' atlas boundary');
      }
    }
  });
});
