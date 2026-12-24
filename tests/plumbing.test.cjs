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
  'function ckBox(s,p,b,c,r){s.box?.(p,b,r)} function ckCyl(){} function ex43Geo(){return null}',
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
