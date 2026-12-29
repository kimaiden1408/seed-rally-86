'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const path=require('node:path');
const html=require('node:fs').readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return html.slice(i,j);
}
const cars=new Function(block('<script id="sr86core">','</script>').split('>').slice(1).join('>')+'\nreturn CARS;')().filter(c=>c.cls==='B');
const {layout,cast,sweep,v,exhaust}=new Function([
  block('const WORKS110 =','function groupB107('),
  block('const cv3 = {','// two-bone reach:'),
  'function ckBox(s,p,b,c,r){s.box?.(p,b,r)} function ckCyl(s){s.recordCylinder?.(s.tag)} function ex43Geo(){return null}',
  block('function sweep111(','function transmission110('),
  'return {layout:layout110,cast:cast110,sweep:sweep111,v:cv3,exhaust:exhaust111};'
].join('\n'))();
const same=(a,b)=>v.len(v.sub(a,b))<1e-7;
function reachable(graph,a,b){
  const seen=new Set([a]);
  for(const n of seen)for(const q of graph)if(q.from===n)seen.add(q.to);
  return seen.has(b);
}
test('swept tubes use shared rings, preserve sockets and face outwards through compound bends',()=>{
  const faces=[],s={begin(){},end(){},quad(a,b,c,d){faces.push([a,b,c,d]);}};
  const path=[[0,0,0],[0,1,0],[1,1,0],[1,1,1],[.4,1.5,1]];
  const line=sweep(s,path,.04,[1,1,1],9);
  assert.deepEqual(line[0],path[0]);
  assert.deepEqual(line.at(-1),path.at(-1));
  assert.equal(faces.length,9*(line.length-1));
  for(const [i,[a,b,c,d]] of faces.entries()){
    const p=line[Math.floor(i/9)];
    assert.ok(v.dot(v.cross(v.sub(b,a),v.sub(c,a)),v.sub(a,p))>0);
    if(i>=9)assert.equal(a,faces[i-9][3]);
    assert.equal(d,faces[Math.floor(i/9)*9+(i+8)%9][2]);
  }
});
for(const car of cars)test(car.id+' induction, collectors and service lines',()=>{
  const d=layout(car.id,car,car.wb-1,-1,2,-1.77,-.62,()=>1.091,.28);
  const s={tag:'',unit:'',begin(){},end(){},tri(){},quad(){}};
  cast(s,d,false);
  assert.equal(d.flow111,undefined);
  const endpoints=JSON.stringify(d.E.ex),cores=JSON.stringify(d.coolers);
  cast(s,d,true);
  assert.equal(JSON.stringify(d.E.ex),endpoints);
  assert.equal(JSON.stringify(d.coolers),cores);
  const g=d.flow111,boost=car.boost==='turbo'||car.boost==='twin';
  assert.equal(d.coolers.length,car.boost==='twin'?2:boost?1:0);
  assert.equal(d.E.ex.length,car.cyl===6?2:1);
  for(const q of g){
    assert.ok(q.r>0&&q.path.length>=2);
    for(const [i,p] of q.path.entries()){
      assert.ok(p.every(Number.isFinite));
      if(i)assert.ok(!same(q.path[i-1],p),q.tag);
    }
  }
  for(let j=0;j<car.cyl;j++){
    const src=d.name==='911'?'filter':d.name==='6r4'?'filter'+j:'ambient';
    assert.ok(reachable(g,src,'in'+j),'runner '+j);
    const dest=boost?'turbine':'collector'+(car.cyl===6&&j>=3?1:0);
    assert.ok(reachable(g,'ex'+j,dest),'header '+j);
    if(!boost)assert.ok(g.some(q=>q.to===dest&&same(q.path.at(-1),d.E.ex[+dest.at(-1)])));
  }
  if(boost){
    assert.ok(g.some(q=>q.from==='turbine'&&same(q.path.at(-1),d.E.ex[0])));
    assert.ok(g.some(q=>q.tag==='wastegate'&&same(q.path.at(-1),d.E.ex[0])));
    assert.ok(reachable(g,'gallery','sump'));
  }
  if(d.name==='037'){
    assert.deepEqual(g.filter(q=>q.to==='pair0').map(q=>q.from),['ex0','ex3']);
    assert.deepEqual(g.filter(q=>q.to==='pair1').map(q=>q.from),['ex1','ex2']);
  }
  if(d.name==='s4'){
    assert.ok(reachable(g,'first core','blower')&&reachable(g,'blower','second core'));
    assert.ok(reachable(g.filter(q=>q.to!=='blower'),'first core','second core'));
    for(const n of ['splitter','junction']){
      const pts=g.filter(q=>q.from===n||q.to===n).map(q=>q.from===n?q.path[0]:q.path.at(-1));
      assert.equal(pts.length,3);
      assert.ok(pts.every(p=>same(p,pts[0])));
    }
  }
  if(d.cross||d.name==='maxi')assert.ok(reachable(g,'radiator','cooler')&&reachable(g,'cooler','radiator'));
});

function ardent(){
  const car=cars.find(c=>c.id==='ardent_5t'),F=.48*car.wb,R=F-car.wb;
  const d=layout(car.id,car,F,R,F+1,R-.808,-.62,()=>.787,.28);
  const boxes=[],s={tag:'',unit:'',begin(){},end(){},tri(){},quad(){},
    box(p,b,r){boxes.push({tag:this.tag,p,b,r});}};
  cast(s,d,false);
  cast(s,d,true);
  assert.equal(s.tag,'');
  assert.equal(s.unit,'');
  return {car,d,s,boxes};
}
test('Ardent canted five shares the same centres on the block, intake and exhaust',()=>{
  const {d,boxes}=ardent(),{zc,flow111:g}=d;
  const bank=boxes.find(b=>b.tag==='crankcase'&&b.r);
  assert.ok(Math.abs(bank.r[2]*180/Math.PI-27.5)<1e-9);
  const normal=v.rot([1,0,0],[0,0,1],bank.r[2]);
  for(let i=0;i<5;i++){
    const inlet=g.find(q=>q.to==='in'+i).path.at(-1);
    const port=g.find(q=>q.from==='ex'+i).path[0];
    for(const p of [inlet,port])assert.ok(Math.abs(p[2]-zc-(i-2)*.088)<1e-9);
    assert.ok(v.dot(v.norm(v.sub(inlet,port)),normal)>.999);
  }
  assert.ok(reachable(g,'plenum','turbine'));
  for(const [from,to] of [['block','radiator'],['radiator','block']]){
    const p=g.find(q=>q.from===from&&q.to===to).path;
    assert.ok(Math.min(p[0][2],p.at(-1)[2])<d.R);
    assert.ok(Math.max(p[0][2],p.at(-1)[2])>d.F);
  }
  assert.ok(d.coolers[0][2]>d.E.z0);
  assert.ok(reachable(g,'sump','tank')&&reachable(g,'tank','gallery'));
});
test('Ardent front transaxle and single outlet stay on their respective sides of the shaft',()=>{
  const {car,d,s}=ardent(),{drive,F,R,input,end,shafts}=d;
  assert.equal(shafts.length,1);
  assert.equal(drive.f.nose,null);
  assert.ok(Math.abs(d.E.z1-input)<1e-9&&input>F&&end<F);
  assert.deepEqual(shafts[0].a,[0,drive.f.y,end]);
  assert.deepEqual(shafts[0].b,drive.r.nose);
  const out={works110:d,rear:[]},tip=[-.199,.285,R-.868];
  exhaust(s,out,{X:{r:.04},tips:[tip]},car,d.tail);
  const {boxes,runs,ends}=out.exhaust;
  assert.equal(boxes.length,1);
  assert.ok(same(runs[0][0],d.E.ex[0]));
  assert.ok(same(runs.at(-1)[1],ends[0]));
  assert.equal(ends[0][0],tip[0]);
  assert.equal(ends[0][1],tip[1]);
  for(const [a,b] of runs){
    assert.ok(a[0]<-.15&&b[0]<-.15);
    assert.ok(b[2]<=a[2]+1e-9);
    if(a[2]>=R&&b[2]<=R)assert.ok(Math.min(a[1],b[1])>drive.r.y+.09);
  }
});

function vespera(){
  const car=cars.find(s=>s.id==='vespera_sc'),R=-.4*car.wb,F=R+car.wb;
  const d=layout(car.id,car,F,R,F+.789,R-.553,R+.369,()=>.88,.28);
  const boxes=[],s={tag:'',unit:'',begin(){},end(){},tri(){},quad(){},
    box(p,b){boxes.push({tag:this.tag,p,b});}};
  cast(s,d,false);
  cast(s,d,true);
  assert.equal(s.tag,'');
  assert.equal(s.unit,'');
  return {car,d,s,boxes};
}

test('Vespera crank, dry sump and four intake and exhaust ports share the rear engine datum',()=>{
  const {d,boxes}=vespera(),g=d.flow111;
  assert.ok(d.zc>d.R&&d.input>d.end&&Math.abs(d.E.z1-d.input)<1e-7);
  assert.ok(d.drive.r.y<d.y&&d.drive.r.z===d.R);
  assert.equal(d.drive.f,undefined);
  assert.deepEqual(d.shafts,[]);
  assert.ok(boxes.some(b=>b.tag==='front radiator'&&b.p[2]>d.F));
  assert.ok(boxes.some(b=>b.tag==='dry sump'&&b.p[1]<d.y));
  assert.ok(reachable(g,'sump','tank')&&reachable(g,'tank','gallery'));
  for(const [a,b] of [['filter','rotary valve'],['rotary valve','blower'],['blower','plenum']])
    assert.ok(reachable(g,a,b));
  const intake=g.filter(q=>q.tag==='intake runner'),hot=g.filter(q=>q.tag==='primary');
  assert.equal(intake.length,4);
  assert.equal(hot.length,4);
  for(let j=0;j<4;j++){
    const a=intake[j].path.at(-1),b=hot[j].path[0];
    assert.ok(a[0]>0&&b[0]<0&&a[2]===b[2]);
    assert.ok(a[2]>d.E.z1&&a[2]<d.E.z0);
    if(j)assert.ok(a[2]-intake[j-1].path.at(-1)[2]>.085);
  }
});

test('Vespera has one high crosswise silencer with two distinct right-hand returns',()=>{
  const {car,d,s}=vespera(),out={works110:d,rear:[]};
  const tips=[-.39,-.303].map(x=>[x,.247,d.tail-.062]);
  exhaust(s,out,{X:{r:.035,rT:.025},tips},car,d.tail);
  const {boxes,runs,ends}=out.exhaust;
  assert.equal(boxes.length,1);
  const [left,right,low,high,front,rear]=boxes[0];
  assert.ok(left<0&&right>0&&right-left>front-rear);
  assert.ok(front<d.R&&low>d.E.gb.top-.05&&high<d.E.top);
  assert.ok(same(runs[0][0],d.E.ex[0]));
  assert.equal(ends.length,2);
  for(const [i,end] of ends.entries()){
    assert.equal(end[0],tips[i][0]);
    assert.equal(end[1],tips[i][1]);
    assert.ok(runs.some(([a,b])=>same(b,end)&&a[2]>b[2]));
  }
  assert.equal(runs.filter(([a])=>a[0]===left&&a[1]>low&&a[1]<high).length,2);
  assert.equal(s.unit,'');
});

test('Vespera uses two rear dampers per carrier and exactly one coil per corner',()=>{
  const corner=new Function(block('function veLinks226(','function arStrut222(')+'return veLinks226;')();
  for(let i=0;i<4;i++){
    const front=i<2,z=front?1.464:-.976,parts=[],coils=[];
    const q=(x,y,u)=>[.75-x,.31+y,z+u],qb=(x,y,u)=>[x,y,u];
    const span=(a,b)=>v.len(v.sub(b,a));
    const along=(a,b,l)=>v.lerp(a,b,l/span(a,b));
    corner({i,front,z,q,qn:q,qb,tube:(a,b,r,c,o)=>parts.push({a,b,key:o.ve226}),
      LBJ:q(.075,-.14,0),C:{},along,mix:v.lerp,spring:(a,b)=>coils.push([a,b]),
      span,kpAxis(){},tc:0,ly:-.14,K:{sp:{}},rimR:.2});
    const by=k=>parts.filter(p=>p.key===k);
    assert.equal(by('upper arm').length,2);
    assert.equal(by('lower arm').length,2);
    assert.equal(by('trailing link').length,front?0:2);
    assert.equal(by('damper barrel').length,front?1:2);
    assert.equal(coils.length,1);
    for(const {a,b} of parts)assert.ok(span(a,b)>0);
    if(!front){
      const [a,b]=by('damper barrel');
      assert.ok(a.a[2]<z&&b.a[2]>z);
      assert.ok(coils[0][0][1]>.31);
    }
  }
});

function petrel(){
  const car=cars.find(c=>c.id==='petrel_m4'),R=-car.wb*car.wf,F=R+car.wb;
  const d=layout(car.id,car,F,R,F+.64,R-.575,R+.426,()=>1.09,.28);
  const boxes=[],s={tag:'',unit:'',begin(){},end(){},tri(){},quad(){},
    box(p,b){boxes.push({tag:this.tag,p,b});}};
  cast(s,d,false);
  cast(s,d,true);
  return {car,d,s,boxes};
}

test('Petrel transverse four, offset gearbox and front shaft share their mounting points',()=>{
  const {d,boxes}=petrel(),{E,flow111:g,drive,shafts}=d;
  assert.ok(d.cross&&d.xc<0&&d.zc>d.R);
  assert.ok(E.gb.x0<=E.x1&&E.gb.x1>0&&E.gb.z1<d.zc&&E.gb.z0>d.zc);
  assert.equal(shafts.length,1);
  assert.ok(shafts[0].a[2]>d.zc&&shafts[0].a[2]<E.gb.z0);
  assert.ok(same(shafts[0].a,[0,drive.r.y,shafts[0].a[2]]));
  assert.ok(same(shafts[0].b,drive.f.nose));
  assert.equal(drive.r.z,d.R);
  assert.equal(drive.f.z,d.F);
  assert.ok(d.coolers[0][0]>0&&boxes.some(b=>b.tag==='front radiator'&&b.p[2]>d.F));
  const intake=g.filter(q=>q.tag==='intake runner'),hot=g.filter(q=>q.tag==='exhaust header');
  assert.equal(intake.length,4);
  assert.equal(hot.length,4);
  for(let i=0;i<4;i++){
    const a=intake[i].path.at(-1),b=hot[i].path[0];
    assert.ok(a[0]===b[0]&&a[2]>d.zc&&b[2]<d.zc);
    assert.ok(same(hot[i].path.at(-1),g.find(q=>q.tag==='collector').path[0]));
    if(i)assert.ok(a[0]>intake[i-1].path.at(-1)[0]);
  }
  assert.ok(reachable(g,'filter','compressor')&&reachable(g,'compressor','cooler')&&reachable(g,'cooler','plenum'));
  assert.ok(reachable(g,'bearing','sump')&&reachable(g,'sump','gallery'));
  assert.equal(g.filter(q=>q.tag==='charge coolant').length,2);
});

test('Petrel turbine and gate feed a single fore-aft silencer at the centre of the guard',()=>{
  const {car,d,s}=petrel(),out={works110:d,rear:[]},tip=[0,.235,d.R-.663];
  exhaust(s,out,{tips:[tip],X:{r:.038,d:72}},car,d.tail);
  const {boxes,runs,ends}=out.exhaust;
  assert.equal(boxes.length,1);
  const [left,right,low,high,front,rear]=boxes[0];
  assert.equal(left,-right);
  assert.ok(front<d.R&&front-rear>right-left&&low>.13&&high<d.y);
  assert.ok(same(runs[0][0],d.E.ex[0]));
  assert.ok(runs.some(([,b])=>same(b,[0,tip[1],front])));
  assert.ok(runs.some(([a])=>same(a,[0,tip[1],rear])));
  assert.equal(ends.length,1);
  assert.ok(same(ends[0],[0,tip[1],tip[2]+.14])&&same(runs.at(-1)[1],ends[0]));
  for(const [a,b] of runs)assert.ok(a[2]>=b[2]);
});

test('Petrel coilovers follow the lower arms while the brake rotors stay on the final drives',()=>{
  const {peStation230,peLinks230,peBrakes230}=new Function(
    block('function peStation230(','function peFrames230(')+block('function peLinks230(','function veLinks226(')+
    'return {peStation230,peLinks230,peBrakes230};')();
  const {d,car}=petrel();
  for(let i=0;i<4;i++){
    const front=i<2,axle=front?0:1,drive=front?d.drive.f:d.drive.r,z=drive.z,A=peStation230(!front);
    const hw={d:car.discs[axle]*.001,t:car.discThickness[axle]*.001};
    const span=(a,b)=>v.len(v.sub(b,a)),along=(a,b,l)=>v.lerp(a,b,l/span(a,b));
    const lengths=[];
    for(let travel of [-.05,0,.09]){
      const parts=[],coils=[],qb=(...p)=>p,q=(x,y,u)=>[.75-x,.31+y+travel,z+u];
      const tube=(a,b,r,c,o)=>parts.push({a,b,r,key:o.pe230,spin:o.spin});
      peLinks230({i,front,z,q,qn:q,qb,tube,LBJ:q(.075,-.14,0),C:{},along,mix:v.lerp,
        spring:(a,b)=>coils.push([a,b]),span,kpAxis(){},tc:0,ly:-.14,K:{sp:{}},rimR:.2});
      peBrakes230({i,sd:1,z,q,qb,tube,obox(){},P:(f,...p)=>p,C:{},drive,hw});
      const by=k=>parts.filter(p=>p.key===k);
      assert.deepEqual(by('upper arm').map(p=>p.b),[-1,1].map(j=>[A.a,A.h,z+j*A.u]));
      assert.deepEqual(by('lower arm').map(p=>p.b),[-1,1].map(j=>[A.x,A.y,z+j*A.l]));
      assert.equal(by('toe link').length,front?0:1);
      assert.equal(by('damper barrel').length,1);
      assert.deepEqual(by('top mount')[0].b,[A.t,A.H,z]);
      assert.equal(coils.length,1);
      lengths.push(span(...coils[0]));
      const discs=by('disc');
      assert.equal(discs.length,2);
      assert.ok(Math.abs(discs[1].b[0]-discs[0].b[0]-hw.t)<1e-8);
      for(const {a,b,r,spin} of discs){
        assert.ok(a[0]<drive.x&&a[1]===drive.y&&b[2]===z);
        assert.equal(spin,'s'+i);
        assert.equal(r,hw.d/2);
      }
      assert.equal(by('hub')[0].a[1],.31+travel);
    }
    assert.ok(lengths[0]>lengths[1]&&lengths[1]>lengths[2]);
  }
});

function halberd(){
  const car=cars.find(c=>c.id==='halberd_x4'),R=-1.2397,F=R+car.wb;
  const d=layout(car.id,car,F,R,2.04,R-.602,-.7537,()=>1.09,.28);
  const boxes=[],s={tag:'',unit:'',begin(){},end(){},tri(){},quad(){},
    box(p,size,rot){boxes.push({p,size,rot,tag:this.tag})}};
  cast(s,d,false);
  cast(s,d,true);
  return {d,car,s,boxes};
}
test('Halberd · the inclined BDT carries four port pairs under a transverse roof cooler',()=>{
  const {d,boxes}=halberd(),{flow111:g}=d;
  const deck=boxes.find(b=>b.tag==='crankcase'&&b.size[1]===.011);
  assert.equal(deck.rot[2],23*Math.PI/180);
  assert.ok(same(deck.p,[d.xc-.209*Math.sin(d.lean),d.y+.209*Math.cos(d.lean),d.zc]));
  const core=boxes.find(b=>b.tag==='charge cooler');
  assert.ok(same(core.p,d.coolers[0])&&core.p[1]>1.1&&core.size[0]>core.size[1]*5);
  const hot=g.find(q=>q.to==='cooler'),cold=g.find(q=>q.from==='cooler');
  assert.ok(hot.path.at(-1)[0]<-.32&&cold.path[0][0]>.32);
  assert.ok(reachable(g,'ambient','plenum')&&reachable(g,'block','radiator')&&reachable(g,'radiator','block'));
  for(let i=0;i<4;i++){
    const z=d.zc+(i-1.5)*.096;
    const intake=g.find(q=>q.to==='in'+i).path.at(-1);
    const exhaust=g.find(q=>q.from==='ex'+i).path[0];
    assert.ok(intake[0]>exhaust[0]&&intake[1]>exhaust[1]);
    assert.equal(intake[2],z);
    assert.equal(exhaust[2],z);
  }
});
test('Halberd · the clutch, separate front transfer shafts and rear final drive meet at the couplings',()=>{
  const {d,boxes}=halberd(),[input,ret]=d.shafts;
  assert.ok(same(input.a,[d.xc,d.y,d.E.z0+.089])&&input.inputShaft&&!ret.inputShaft);
  assert.equal(input.b[2],d.E.gb.z1);
  assert.equal(ret.a[2],d.E.gb.z1);
  assert.equal(d.drive.f.z,d.F);
  assert.ok(same(ret.b,d.drive.r.nose));
  assert.ok(boxes.find(b=>b.tag==='front radiator').p[2]>d.E.gb.z0);
  for(let k=0;k<=32;k++){
    const along=(s,t)=>{
      const p=[s.mx,s.ym,s.zm];
      return t<.5?v.lerp(s.a,p,2*t):v.lerp(p,s.b,2*t-1);
    };
    const a=along(input,k/32),b=along(ret,1-k/32);
    assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])>.105);
  }
});
test('Halberd · one inclined silencer descends behind the right driveshaft into the outlet',()=>{
  const {d,car,s}=halberd(),out={works110:d,rear:[]},tip=[-.406,.276,d.R-.609];
  exhaust(s,out,{tips:[tip],X:{r:.038,d:76}},car,d.tail);
  const {boxes,runs,ends}=out.exhaust;
  assert.equal(boxes.length,1);
  assert.equal(ends.length,1);
  const [l,r,low,high,front,back]=boxes[0];
  assert.ok(l<r&&r<0&&front<d.R-.2&&back>ends[0][2]);
  assert.ok(same(runs[0][0],d.E.ex[0])&&same(runs.at(-1)[1],ends[0]));
  for(const [a,b] of runs)assert.ok(a[2]>=b[2]&&a[0]<0&&b[0]<0);
  // With an inclined can the AABB ends are the outer rims of the
  // end plates. The pipe connects at the centre of each disc.
  const [p,q,radius]=boxes[0].line;
  assert.equal(radius,.064);
  assert.equal(p[0],tip[0]);
  assert.equal(q[0],tip[0]);
  assert.ok(front>p[2] && p[2]>q[2] && q[2]>back);
  assert.ok(high>p[1] && p[1]-q[1]>.14 && q[1]>low);
  assert.ok(runs.some(run=>same(run[1],p)) && runs.some(run=>same(run[0],q)));
  const tubes=boxes[0].volumes;
  assert.equal(tubes.length,4);
  for(const [i,[x0,x1,y0,y1,z0,z1]] of tubes.entries()){
    for(const point of [v.lerp(p,q,i/4),v.lerp(p,q,(i+1)/4)]){
      const [x,y,z]=point;
      assert.ok(x0<x && x<x1 && y0<y && y<y1 && z1<z && z<z0);
    }
    if(i)assert.ok(tubes[i-1][3]>y1 && tubes[i-1][4]>z0);
  }
});

test('Halberd · two lower-arm coilovers per wheel clear the upper fork and half-shaft',()=>{
  const {haStation234,haLinks234}=new Function(
    block('function haStation234(','function haFrames234(')+block('function haLinks234(','function peLinks230(')+
    'return {haStation234,haLinks234};')();
  const {d}=halberd();
  const span=(a,b)=>v.len(v.sub(b,a)),along=(a,b,l)=>v.lerp(a,b,l/span(a,b));
  const gap=(p,a,b)=>{
    const dir=v.sub(b,a);
    return span(p,v.lerp(a,b,Math.min(1,Math.max(0,v.dot(v.sub(p,a),dir)/v.dot(dir,dir)))));
  };
  for(let i=0;i<4;i++){
    const front=i<2,z=front?d.F:d.R,station=haStation234(!front);
    const hub=front?.751:.7485,tc=front?Math.tan(5*Math.PI/180):0;
    const lengths=[];
    for(let travel of [-.095,0,.09,.145]){
      const parts=[],coils=[],qb=(...p)=>p,q=(x,y,u)=>[hub+.025-x,.31+y+travel,z+u];
      const tube=(a,b,r,c,o)=>parts.push({a,b,r,key:o.ha234});
      const spring=(a,b,r,wire,n,k)=>coils.push({a,b,r:r+wire,k});
      const C={spring:[0,0,0]};
      haLinks234({i,front,z,q,qn:(x,y,u)=>q(x+.025,y,u),qb,tube,LBJ:q(.075,-.146,.146*tc),
        C,along,mix:v.lerp,spring,span,kpAxis(){},tc,ly:-.146,K:{sp:{}},rimR:.2});
      const by=k=>parts.filter(p=>p.key===k);
      assert.equal(by('toe control').length,front?0:1);
      assert.equal(by('handbrake').length,front?0:1);
      assert.equal(by('damper barrel').length,2);
      assert.equal(coils.length,2);
      assert.equal(coils[0].k===coils[1].k,!front);
      const sizes=[];
      for(let j=0;j<2;j++){
        const top=by('top mount')[j].b,lo=by('lower arm')[j],foot=by('lower eye')[j].a;
        assert.ok(same(top,[station.t,station.H,z+(j?1:-1)*station.gap]));
        assert.ok(gap(foot,lo.a,lo.b)<1e-8);
        const {a,b,r}=coils[j];
        for(let m=0;m<=30;m++){
          const p=v.lerp(a,b,m/30);
          for(const link of [...by('upper arm'),...by('upper fork')])
            assert.ok(gap(p,link.a,link.b)>r+link.r);
          assert.ok(gap(p,[.24,.28,z],[hub-.1,.31+travel,z])>r+.015);
        }
        sizes.push(span(a,b));
      }
      lengths.push(sizes);
    }
    for(let j=0;j<2;j++)for(let n=1;n<lengths.length;n++)assert.ok(lengths[n][j]<lengths[n-1][j]);
  }
});

function mamba(){
  const car=cars.find(c=>c.id==='mamba_tc'),R=-1.098,F=car.wb+R;
  const d=layout(car.id,car,F,R,2.052,R-.769,-.769,()=>1.16,.28);
  const boxes=[],s={tag:'',unit:'',begin(){},end(){},tri(){},quad(){},
    box(p,size,rot){boxes.push({p,size,rot,tag:this.tag})}};
  cast(s,d,false);
  cast(s,d,true);
  return {d,car,s,boxes};
}
test('Mamba TC · inclined four, twin rear cores, blower bypass and port spacing',()=>{
  const {d,boxes}=mamba(),g=d.flow111;
  const deck=boxes.find(b=>b.tag==='crankcase'&&b.size[1]===.011);
  assert.equal(deck.rot[2],-20*Math.PI/180);
  assert.ok(same(deck.p,[d.xc-.207*Math.sin(d.lean),d.y+.207*Math.cos(d.lean),d.zc]));
  const blades=boxes.filter(p=>p.tag==='front radiator'&&same(p.size,[.101,.038,.009]));
  for(const side of [-1,1])assert.equal(blades.filter(p=>p.p[0]*side>0).length,7);
  const [a,b]=d.coolers;
  assert.ok(a[0]>.19&&same(b,[-a[0],a[1],a[2]])&&a[2]<d.E.z1-.29);
  assert.equal(boxes.filter(p=>p.tag==='charge cooler'&&p.size[1]>.09&&p.size[0]>.38).length,2);
  for(let i=0;i<4;i++){
    const intake=g.find(v=>v.to==='in'+i).path.at(-1);
    const exhaust=g.find(v=>v.from==='ex'+i).path[0];
    assert.equal(exhaust[2],d.zc+(i-1.5)*.097);
    assert.equal(intake[2],exhaust[2]);
    assert.ok(exhaust[0]>intake[0]&&exhaust[1]<intake[1]);
  }
  const omit=n=>g.filter(q=>q.from!==n&&q.to!==n);
  for(const part of ['first core','second core','compressor'])assert.ok(!reachable(omit(part),'ambient','plenum'));
  assert.ok(reachable(omit('blower'),'ambient','plenum'));
  assert.ok(reachable(g,'block','radiator')&&reachable(g,'radiator','block'));
});
test('Mamba TC · forward gearbox and separate outputs align with both final drives',()=>{
  const {d,car}=mamba(),[front,rear]=d.shafts;
  assert.equal(d.gears,5);
  assert.equal(car.diff.c.type,'viscous');
  assert.equal(d.shafts.length,2);
  assert.ok(d.E.z0<d.input&&d.input<d.end&&d.end<0);
  assert.ok(d.E.y0>d.axleY+.11);
  assert.equal(front.a[2],d.end);
  assert.ok(rear.a[0]>.1&&rear.a[2]<front.a[2]);
  assert.ok(same(front.b,d.drive.f.nose)&&same(rear.b,d.drive.r.nose));
  assert.ok(front.b[2]>front.a[2]&&rear.b[2]<rear.a[2]);
  assert.equal(d.drive.f.z-d.drive.r.z,car.wb);
});
test('Mamba TC · transverse silencer and separate low bypass connect to a common inlet',()=>{
  const {d,car,s}=mamba(),out={works110:d,rear:[]};
  const tips=[[-.375,.344,d.R-.781],[.439,.31,d.R-.799]];
  exhaust(s,out,{tips,X:{r:.043,rT:.037,d:70}},car,d.tail);
  const {boxes,runs,ends}=out.exhaust;
  assert.equal(boxes.length,1);
  const [l,r,low,high,front,back]=boxes[0];
  assert.equal(l,-.247);
  assert.equal(r,.283);
  assert.ok(front<d.R-.4&&high<d.y&&low>.25);
  assert.ok(same(runs[0][0],d.E.ex[0]));
  assert.equal(ends.length,2);
  for(const [i,tip] of ends.entries()){
    assert.ok(tip[2]<back&&same(tip,v.add(tips[i],[0,0,.14])));
    assert.ok(runs.some(([a,b])=>same(b,tip)));
  }
  const a=[l,(low+high)/2,(front+back)/2],b=[r,a[1],a[2]];
  assert.ok(runs.some(([x,y])=>same(y,b)));
  assert.ok(runs.some(([x])=>same(x,a)));
  const key=p=>p.map(v=>Math.round(1e5*v)).join(',');
  const graph=runs.map(([x,y])=>({from:key(x),to:key(y)})),src=key(d.E.ex[0]);
  assert.ok(reachable(graph,src,key(ends[1])));
  assert.ok(!reachable(graph,src,key(ends[0])));
  assert.ok(reachable([...graph,{from:key(b),to:key(a)}],src,key(ends[0])));
  const geo=new Function(block('function ex43Geo(E, X)',"// a build's pipe where its own car")+'return ex43Geo;')();
  const acoustic=geo(out.exhaust,{r:.043,rT:.037,d:70});
  assert.ok(acoustic.br>0&&acoustic.np===2);
  assert.ok(acoustic.el.some(q=>q[0]==='b'&&q[1]==='sil'));
});
test('Mamba TC · a front coil-over and a separate spring between the rear dampers follow travel',()=>{
  const {maStation238,maLinks238}=new Function(
    block('function maStation238(','function maFrames238(')+block('function maLinks238(','function haLinks234(')+
    'return {maStation238,maLinks238};')();
  const {d}=mamba(),span=(a,b)=>v.len(v.sub(b,a)),along=(a,b,l)=>v.lerp(a,b,l/span(a,b));
  for(let i=0;i<4;i++){
    const front=i<2,z=front?d.F:d.R,station=maStation238(!front),hub=front?.755:.7675;
    const tc=front?Math.tan(5*Math.PI/180):0;
    let prior=Infinity;
    for(const travel of [-.095,0,.09,.145]){
      const parts=[],coils=[],q=(x,y,u)=>[hub+.025-x,.31+y+travel,z+u];
      maLinks238({i,front,z,q,qn:(x,y,u)=>q(x+.025,y,u),qb:(...p)=>p,LBJ:q(.075,-.146,.146*tc),
        tube:(a,b,r,c,o)=>parts.push({a,b,r,key:o.ma238}),spring:(a,b,r,w)=>coils.push({a,b,r:r+w}),
        C:{},along,mix:v.lerp,span,kpAxis(){},tc,ly:-.146,K:{sp:{}},rimR:.2032});
      const by=k=>parts.filter(p=>p.key===k);
      assert.equal(by('toe control').length,front?0:1);
      assert.equal(by('damper barrel').length,front?1:2);
      assert.equal(coils.length,1);
      const {a,b,r}=coils[0];
      assert.ok(span(a,b)<prior);
      prior=span(a,b);
      for(const [j,eye] of by('lower eye').entries()){
        const lo=by('lower arm')[front?1:j],top=by('top mount')[j].b;
        assert.ok(same(top,[station.t,station.H,z+(front||j?1:-1)*station.gap]));
        assert.ok(same(eye.a,v.lerp(lo.a,lo.b,.48)));
        if(!front){
          const link=by('upper arm')[j];
          assert.ok(same(by('spring saddle')[j].b,v.lerp(link.a,link.b,.373)));
          assert.ok(Math.abs(a[2]-eye.a[2])>r+.023&&Math.abs(b[2]-top[2])>r+.023);
        }
      }
    }
  }
});

function tasman(){
  const car=cars.find(c=>c.id==='tasman_6r'),R=-.88608,seen=new Set();
  const d=layout(car.id,car,R+car.wb,R,2.213,-1.82408,-.6,()=>.88,.28);
  const s={tag:'',unit:'',recordCylinder:k=>seen.add(k),begin(){seen.add(this.tag)},end(){},tri(){},quad(){}};
  cast(s,d,false);
  cast(s,d,true);
  return {car,d,s,seen};
}
test('Tasman 6R · the 915 sits ahead of the crankcase and drives only the rear hubs',()=>{
  const {car,d,seen}=tasman();
  assert.equal(d.gears,5);
  assert.equal(car.diff.r.ramp,.4);
  assert.ok(d.zc<d.input&&d.input<d.R&&d.R<d.end);
  assert.equal(d.input,d.E.gb.z1);
  assert.equal(d.end,d.E.gb.z0);
  assert.deepEqual(d.drive,{r:{x:.156,y:.302,z:d.R,nose:null}});
  assert.equal(d.shafts.length,0);
  for(const k of ['five speed','bellhousing','final drive','gear oil circuit','clutch release','torsion carrier'])assert.ok(seen.has(k),k);
});
test('Tasman 6R · the mechanical injection feeds two banks of three above the cooling fan',()=>{
  const {d,seen}=tasman();
  for(const k of ['fan wheel','fan pulley','injection pump','throttle cross shaft','intake housing','cylinder fins','front oil cooler'])assert.ok(seen.has(k),k);
  const throttles=d.flow111.filter(p=>p.tag==='individual throttle');
  assert.equal(throttles.length,6);
  for(const [bank,sign] of [-1,1].entries()){
    const bankPipes=throttles.filter(p=>p.from==='bank'+bank);
    assert.equal(new Set(bankPipes.map(p=>p.path.at(-1)[2])).size,3);
    for(const p of bankPipes){
      const [x,y,z]=p.path.at(-1);
      assert.equal(Math.sign(x),sign);
      assert.ok(y>d.y&&z<d.input&&z>d.E.z1);
    }
  }
});
test('Tasman 6R · six 48 mm primaries, corrected 60.5 mm outlets and twin tail pipes',()=>{
  const {d,car,s}=tasman(),out={works110:d,rear:[]};
  const tips=[1,-1].map(sign=>[sign*.376,.315,-1.88808]);
  exhaust(s,out,{tips,X:{r:.027,d:54}},car,d.tail);
  const {runs,boxes,ends,seq}=out.exhaust;
  assert.equal(boxes.length,1);
  assert.equal(ends.length,2);
  for(const bank of [0,1]){
    const primaries=d.flow111.filter(p=>p.to==='branch'+bank);
    const merge=d.flow111.find(p=>p.to==='collector'+bank);
    assert.equal(primaries.length,3);
    assert.ok(primaries.every(p=>p.r===.024&&same(p.path.at(-1),merge.path[0])));
    assert.equal(merge.r,.03025);
    assert.ok(same(merge.path.at(-1),d.E.ex[bank]));
    assert.ok(runs.some(r=>same(r[0],d.E.ex[bank])&&r.r===merge.r));
    assert.ok(seq.some(q=>q[0]===2&&same(q[1],primaries[1].path[0])));
    const [x,y,z]=ends[bank];
    assert.ok(same([x,y,z],[tips[bank][0],.315,-1.74408]));
    assert.ok(runs.some(([a,b])=>same(b,ends[bank])&&a[0]===x&&a[2]>z));
  }
});
test('Tasman 6R · fixed torsion pivots and articulated rear spring plates follow suspension travel',()=>{
  const {keFront200,keRearArm200}=new Function(
    block('function keFront200(','function keStyle198(')+'return {keFront200,keRearArm200};')();
  const {d}=tasman();
  const span=(a,b)=>v.len(v.sub(a,b)),along=(a,b,l)=>v.lerp(a,b,l/span(a,b));
  for(const side of [-1,1]){
    let last=Infinity;
    for(const travel of [-.095,0,.09,.145]){
      const parts=[],qb=(x,y,z)=>[x*side,y,z],hubY=.31+travel;
      const qn=(x,y,z)=>qb(.735-x,hubY+y,d.R+z);
      const tube=(a,b,r,p,key)=>parts.push({a,b,tag:key.ke200});
      const by=name=>parts.filter(p=>p.tag===name);
      const common={rs:true,qn,qb,tube,along,mix:v.lerp,C:{}};
      keRearArm200({...common,i:2,z:d.R,damper:(a,b)=>{
        assert.ok(same(a,qn(.214,-.079,-.105))&&same(b,qb(.46,.751,-.992)));
        assert.ok(span(a,b)<last);
        last=span(a,b);
      }});
      assert.equal(by('damper collar').length,2);
      const [first,second]=by('banana arm');
      assert.ok(same(first.b,second.a)&&same(second.b,qn(.163,-.016,.074)));
      const plate=by('spring plate')[1];
      assert.ok(same(plate.a,qb(.565,.27,d.R+.47))&&same(plate.b,qn(.144,-.008,.058)));
      const top=qb(.385,.754,d.F-.041),LBJ=qb(.542,hubY-.14,d.F+.012);
      keFront200({...common,i:0,z:d.F,qn:(x,y,z)=>qb(.715-x,hubY+y,d.F+z),top,LBJ,sc:along(LBJ,top,.13)});
      const [bar]=by('torsion tube');
      assert.ok(same(bar.a,qb(.315,.212,d.F-.14))&&same(bar.b,qb(.315,.212,d.F+.386)));
      assert.ok(same(by('arm')[0].b,LBJ));
      assert.equal(by('strut collar').length,3);
    }
  }
});

function metro246(){
  const car=cars.find(s=>s.id==='bantam_6x'),R=-car.wf*car.wb,F=R+car.wb;
  const d=layout(car.id,car,F,R,F+.5,R-.409,-.69,()=>.95,.28);
  const shapes=[],s={tag:'',unit:'',begin(kind){shapes.push([this.tag,kind]);},end(){},tri(){},quad(){}};
  cast(s,d,false);
  cast(s,d,true);
  assert.equal(s.tag,'');
  assert.equal(s.unit,'');
  return {car,d,s,shapes};
}
test('Bantam 6X · two filters, six independent throats and two three-into-one headers',()=>{
  const {d,shapes}=metro246(),g=d.flow111;
  assert.equal(shapes.filter(([k])=>k==='foam filter').length,2);
  assert.equal(g.filter(q=>q.tag==='individual throttle').length,6);
  for(let i=0;i<6;i++){
    const k=i<3?0:1,side=k?1:-1;
    const port=g.find(p=>p.to==='in'+i),branch=g.find(p=>p.from==='ex'+i);
    const neck=g.find(p=>p.from==='filter'+i);
    assert.ok(same(neck.path.at(-1),port.path[0]));
    assert.equal(branch.to,'collector'+k);
    assert.ok(same(branch.path.at(-1),d.E.ex[k]));
    assert.equal(branch.path[0][2],port.path.at(-1)[2]);
    assert.ok(side*branch.path[0][0]>side*port.path.at(-1)[0]);
    assert.ok(!reachable(g,'filter'+i,'in'+(i+1)%6));
  }
});
test('Bantam 6X · dry sump and front cooling circuit have separate supply and return lines',()=>{
  const {d}=metro246(),g=d.flow111;
  assert.ok(reachable(g,'tank','filter')&&reachable(g,'filter','sump')&&reachable(g,'sump','tank'));
  assert.ok(!reachable(g,'tank','radiator'));
  assert.ok(reachable(g,'radiator','pump housing')&&reachable(g,'pump housing','radiator'));
  const pipes=g.filter(p=>p.tag==='coolant lines');
  assert.equal(pipes.length,2);
  for(const q of pipes){
    assert.ok(Math.abs(Math.max(...q.path.map(p=>p[2]))-d.F-.309)<1e-7);
    assert.ok(Math.min(...q.path.map(p=>p[2]))<d.E.z0);
  }
});
test('Bantam 6X · the forward box drives a front pinion and a shorter offset return to the sump',()=>{
  const {d,car}=metro246(),[prop,back]=d.shafts;
  assert.equal(d.gears,5);
  assert.equal(car.fs,.35);
  assert.equal(d.input,d.E.gb.z1);
  assert.ok(Math.abs(d.input-d.E.z0)<1e-7&&d.y>d.axleY+.14);
  assert.ok(d.E.z1<d.drive.r.z&&d.drive.r.z<d.E.z0);
  assert.ok(d.drive.r.y>d.E.y0&&d.drive.r.y<d.y);
  for(const [q,axle] of [[prop,d.drive.f],[back,d.drive.r]]){
    assert.ok(same(q.b,axle.nose));
    assert.ok(q.a[2]>=d.input&&q.a[2]<=d.end);
    assert.equal(q.a[1],axle.y);
    assert.equal(q.a[0],q.b[0]);
  }
  assert.ok(prop.b[2]>prop.a[2]&&back.b[2]<back.a[2]);
  assert.ok(back.a[0]<prop.a[0]&&back.a[2]<prop.a[2]);
});
test('Bantam 6X · stacked silencers cross to opposite sockets regardless of outlet ordering',()=>{
  for(const order of [[1,-1],[-1,1]]){
    const {car,d,s}=metro246(),out={works110:d,rear:[]};
    const tips=order.map(sd=>[.49*sd,.25,d.R-.465]);
    exhaust(s,out,{tips,X:{r:.0305,d:57}},car,d.tail);
    const {boxes,runs,ends}=out.exhaust;
    assert.equal(boxes.length,2);
    assert.ok(boxes[0][2]>boxes[1][3]);
    for(const [i,[l,r,lo,hi,front,rear]] of boxes.entries()){
      const x=i?r:l,y=(lo+hi)/2,z=(front+rear)/2;
      const inlet=runs.find(([a])=>same(a,d.E.ex[i]));
      assert.ok(inlet&&runs.some(([,b])=>same(b,[x,y,z])));
      const index=runs.findIndex(([a])=>same(a,[-x,y,z]));
      assert.ok(index>0);
      let p=runs[index][1];
      for(let j=index+1;j<runs.length&&same(p,runs[j][0]);j++)p=runs[j][1];
      assert.ok(same(p,ends.find(e=>x*e[0]<0)));
    }
  }
});
test('Bantam 6X · front A arms and rear parallelograms use the fixed frame pickups through travel',()=>{
  const {bnStation246,bnStrut246}=new Function(
    block('function bnStation246(','function bnFrames246(')+block('function bnStrut246(','function maLinks238(')+
    'return {bnStation246,bnStrut246};')();
  const {d}=metro246(),along=(a,b,l)=>v.lerp(a,b,l/v.len(v.sub(a,b)));
  for(let i=0;i<4;i++)for(const travel of [-.095,0,.09,.145]){
    const front=i<2,z=front?d.F:d.R,{x,y,a,b,t,h,dz}=bnStation246(front);
    const parts=[],q=(u,H,V)=>[.755-u,.31+H+travel,z+V];
    bnStrut246({i,front,z,q,qn:q,qb:(...p)=>p,LBJ:q(.14,-.14,0),sc:q(.17,.13,0),seat:q(.2,.19,0),
      top:[t,h,dz+z],C:{},along,mix:v.lerp,tube:(a,b,r,k,o)=>parts.push({a,b,name:o.bn246})});
    const by=k=>parts.filter(p=>p.name===k);
    const [f,r]=by(front?'front wishbone':'rear wishbone');
    assert.ok(same(f.a,[x,y,z+a])&&same(r.a,[x,y,z+b]));
    assert.equal(same(f.b,r.b),front);
    assert.equal(by('radius rod').length,front?0:1);
    assert.equal(by('rear web').length,front?0:2);
    if(!front)assert.ok(same(by('radius rod')[0].b,[.514,.222,z+.436]));
    assert.equal(by('upper seat').length,1);
    for(const p of parts)assert.ok([...p.a,...p.b].every(Number.isFinite));
  }
});

function corbeau250(){
  const car=cars.find(s=>s.id==='corbeau_maxi'),R=-car.wf*car.wb,F=R+car.wb;
  const d=layout(car.id,car,F,R,F+.46,R-.552,R+.508,()=>.88,.28);
  const parts=new Set(),s={tag:'',unit:'',begin(){parts.add(this.tag)},end(){},tri(){},quad(){},
    box(){parts.add(this.tag)},recordCylinder(tag){parts.add(tag)}};
  cast(s,d,false);
  const coarse=new Set(parts);
  parts.clear();
  cast(s,d,true);
  assert.equal(s.tag,'');
  assert.equal(s.unit,'');
  return {car,d,s,coarse,parts,g:d.flow111};
}
test('Corbeau Maxi · the rear face of the longitudinal four meets the five-speed ahead of both outputs',()=>{
  const {car,d,coarse}=corbeau250();
  assert.equal(d.gears,5);
  assert.equal(car.diff.r.ramp,.4);
  assert.ok(!d.drive.f&&!d.shafts.length);
  assert.ok(Math.abs(d.E.z1-d.input)<1e-8);
  const r=d.drive.r;
  assert.equal(d.E.gb.z0,d.input);
  assert.ok(d.end<r.z&&r.z<d.input&&d.input<d.zc);
  assert.equal(r.x,d.E.gb.x1);
  assert.ok(r.y<d.y&&r.y>d.E.gb.y0);
  for(const part of ['clutch','gearbox','rear final drive','rocker cover','alternator','heat shield'])assert.ok(coarse.has(part),part);
});
test('Corbeau Maxi · the SECAN core bridges the gearbox and feeds the four left-hand inlet ports',()=>{
  const {d,g}=corbeau250(),[core]=d.coolers;
  assert.ok(Math.abs(core[0])<.016&&core[1]>d.E.gb.top&&core[2]<d.R&&core[2]>d.end);
  for(const [a,b] of [['ambient','filter'],['filter','compressor'],['compressor','cooler'],['cooler','plenum']])
    assert.ok(g.some(q=>q.from===a&&q.to===b));
  for(let i=0;i<4;i++){
    const p=g.find(q=>q.to==='in'+i).path.at(-1),q=g.find(q=>q.from==='ex'+i).path[0];
    assert.ok(p[0]>0&&q[0]<0);
    assert.ok(Math.abs(p[2]-q[2])<1e-8&&Math.abs(p[2]-d.zc-(i-1.5)*.086)<1e-8);
  }
  const inlet=g.find(q=>q.from==='ambient').path[0];
  assert.ok(inlet[0]<0&&inlet[2]<core[2]);
});
test('Corbeau Maxi · the turbo oil return, dry sump and twin cooling circuits have distinct paths',()=>{
  const {d,g,parts}=corbeau250();
  for(const key of ['front radiator','brake reservoirs','injection tank','dry sump reservoir','electronics','expansion tank'])assert.ok(parts.has(key));
  for(const [a,b] of [['sump','tank'],['tank','gallery'],['gallery','bearing'],['bearing','sump'],['pump','plenum']])
    assert.ok(g.some(q=>q.from===a&&q.to===b));
  const pipes=g.filter(q=>q.tag==='coolant pipes');
  assert.equal(pipes.length,4);
  assert.equal(new Set(pipes.map(q=>q.r)).size,2);
  for(const key of ['block','cooler'])for(const [a,b] of [[key,'radiator'],['radiator',key]]){
    const route=pipes.find(q=>q.from===a&&q.to===b).path;
    assert.ok(Math.min(...route.map(p=>p[2]))<d.E.z0&&Math.max(...route.map(p=>p[2]))>d.F);
  }
});
test('Corbeau Maxi · manifold wastegate and turbine share one outlet to the right sill',()=>{
  const {car,d,s,g}=corbeau250(),out={works110:d,rear:[]};
  const tip=[-.878,.265,d.R+.49],dir=[-.94,-.06,-.33],inn=v.madd(tip,dir,-.2);
  exhaust(s,out,{tips:[tip],dir,side:{inn},X:{r:.038,d:72}},car,d.tail);
  const {boxes,runs,ends}=out.exhaust;
  const gate=g.find(q=>q.tag==='wastegate');
  assert.equal(gate.from,'manifold');
  assert.ok(same(gate.path[0],g.find(q=>q.to==='manifold').path.at(-1)));
  assert.ok(same(gate.path.at(-1),runs[0][0])&&same(runs[0][0],d.E.ex[0]));
  assert.equal(boxes.length,1);
  assert.ok(boxes[0][1]<0&&boxes[0][5]>d.R+.32);
  assert.ok(runs.every(q=>q.every(([x,y,z])=>x<0&&y>.22&&z>d.R)));
  assert.ok(same(runs.at(-1)[1],inn)&&same(ends[0],inn));
  assert.ok(v.dot(v.norm(v.sub(inn,runs.at(-1)[0])),v.norm(dir))>.999);
});
test('Corbeau Maxi · paired wishbones and coil seats stay attached through bump and rebound',()=>{
  const {coStation250,coLinks250}=new Function(
    block('function coStation250(','function coFrames250(')+block('function coLinks250(','function bnStrut246(')+
    'return {coStation250,coLinks250};')();
  const {d}=corbeau250(),along=(a,b,l)=>v.lerp(a,b,l/v.len(v.sub(a,b)));
  for(let i=0;i<4;i++){
    let last=Infinity;
    for(const travel of [-.095,0,.09,.145]){
      const front=i<2,z=front?d.F:d.R,{x,y,l,a,h,u,t,H,dz}=coStation250(front);
      const parts=[],q=(u,H,V)=>[(front?.695:.745)-u,.31+H+travel,z+V],coils=[];
      coLinks250({i,front,z,q,qn:q,qb:(...p)=>p,LBJ:q(.075,-.14,0),K:{sp:{kpi:10}},ly:-.14,rimR:.1905,
        kpAxis(){},tc:0,C:{},along,mix:v.lerp,tube:(a,b,r,k,o)=>parts.push({a,b,name:o.co250}),spring:(a,b)=>coils.push(v.len(v.sub(a,b)))});
      const by=k=>parts.filter(p=>p.name===k);
      for(const j of [-1,1]){
        assert.ok(by('lower arm').some(p=>same(p.b,[x,y,z+l*j])));
        assert.ok(by('upper arm').some(p=>same(p.b,[a,h,z+u*j])));
      }
      assert.ok(same(by('piston')[0].b,[t,H,z+dz]));
      assert.equal(by('diagonal').length,front?0:1);
      assert.equal(by('spring seat').length,2);
      assert.equal(coils.length,1);
      assert.ok(coils[0]>0&&coils[0]<last);
      last=coils[0];
      assert.ok(parts.every(p=>[...p.a,...p.b].every(Number.isFinite)));
    }
  }
});
