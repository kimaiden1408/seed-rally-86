'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const source=(a,b)=>{
  const first=html.indexOf(a), end=html.indexOf(b,first+1);
  assert.ok(first>=0 && end>first,a);
  return html.slice(first,end);
};
const cars=new Function(source('<script id="sr86core">','</script>').slice('<script id="sr86core">'.length)+'\nreturn CARS;')();
const {profiles,fit,driver}=new Function(source('const GB107 = {','// Cabin fittings are built')+
  'return {profiles:GB107,fit:groupB107,driver:worksDriver107};')();
const refs=require('../src/round107/sources.json');
const factory=cars.filter(s=>s.cls==='B');

test('Group B profiles cover exactly the eight factory entries and cite each view',()=>{
  assert.deepEqual(Object.keys(profiles).sort(),factory.map(s=>s.id).sort());
  assert.equal(refs.length,factory.length);
  for(const s of factory){
    const ref=refs.find(o=>o.id===s.id);
    assert.ok(ref?.car,s.id);
    for(const key of ['drawing','dimensions','cockpit','front','side','rear','gallery'])
      assert.equal(new URL(ref[key]).protocol,'https:',s.id+' '+key);
  }
});

test('Body revisions leave the source loft, wheel centres and other classes alone',()=>{
  const base=Object.freeze({
    ribs:Object.freeze([2,1,0,-1,-2].map(z=>Object.freeze({z,ws:1.6,wb:1.62,...(z===0?{r:1.29,rc:0.02,wr:1.24}:{dc:0.01})}))),
    lamps:Object.freeze({rear:Object.freeze(['pair',0.65,0.28,0.12])}),
    aero:Object.freeze([['hoodVents',{}],['roofLip',{}]]),track:Object.freeze([1.42,1.44])
  });
  const original=JSON.stringify(base);
  for(const s of cars){
    const X=fit(s,base);
    if(s.cls!=='B'){assert.equal(X,base);continue;}
    assert.deepEqual(X,fit(s,base));
    assert.equal(X.aero.filter(([k])=>k==='worksBody107').length,1);
    assert.deepEqual(X.track,base.track);
    assert.ok(Math.abs(2*Math.max(...X.flareHW)-s.width)<1e-6);
    assert.ok(X.ribs.every((r,i)=>i===0||r.z<X.ribs[i-1].z));
    assert.ok(Math.abs(X.ribs[2].r+X.ribs[2].rc-1.31)<1e-6);
    assert.deepEqual(X.cockpit.gauges.map(q=>q.bone),[2,3]);
  }
  assert.equal(JSON.stringify(base),original);
});

test('Each instrument pack has its own layout, readable dial spacing and crew wheel',()=>{
  const layouts=new Set(), defaults=Object.freeze({wheel:Object.freeze({r:0.175,t:0.0155,dish:0.085})});
  for(const s of factory){
    const {gauges,speedo,bezel=5}=profiles[s.id], crew=driver(s,defaults);
    assert.notEqual(crew.wheel,defaults.wheel);
    assert.equal(crew.wheel.t,defaults.wheel.t);
    assert.ok(crew.wheel.r>=0.165 && crew.wheel.r<=0.19);
    layouts.add(JSON.stringify(gauges));
    assert.equal(gauges[0][0],1);
    assert.equal(gauges[1][0],speedo?12:s.boost==='na'?3:2,s.id);
    if(speedo) assert.equal(speedo,300);
    for(const [i,[dial,x,y,r]] of gauges.entries()){
      if(i>1)assert.ok([3,9,10,11].includes(dial) || (s.id==='vespera_sc' && dial===20) || (s.id==='ardent_5t' && [14,15].includes(dial)),s.id);
      for(const [,u,v,t] of gauges.slice(i+1)) assert.ok(Math.hypot(x-u,y-v)>=r+t+2*bezel,s.id);
    }
  }
  assert.equal(layouts.size,factory.length);
});

test('S1 E2 clock centres clear the bezel rims, shelf and bottom rail',()=>{
  const p=profiles.ardent_5t;
  const look=driver({cls:'B',id:'ardent_5t'},{wheel:{}});
  assert.equal(look.wheel.works,'s1');
  assert.equal(look.wheel.mark,false);
  assert.equal(look.colors.belt,'#db1227');
  const centers=Object.fromEntries(p.gauges.map(([dial,x,y,r])=>[dial,{x,y,r}]));
  assert.deepEqual(Object.keys(centers).map(Number),[1,2,3,9,10,11,14,15]);
  assert.ok(centers[14].x>centers[3].x&&centers[3].x>centers[1].x);
  assert.ok(centers[1].r>centers[14].r);
  assert.equal(centers[10].x,centers[2].x);
  for(const {x,y,r} of Object.values(centers)){
    assert.ok(x-r-5>=p.brow[0]&&x+r+5<=p.brow[1]);
    assert.ok(y-r-5>=15&&y+r+5<=142);
  }
});

test('S1 E2 dial UVs and the six auxiliary movements use the same scales',()=>{
  const {faces,uv,read}=new Function(source('const AR_FACES221=', 'function arPrint221(')+
    'return {faces:AR_FACES221,uv:arUV221,read:arReading221}')();
  const tiles=new Set();
  for(const [dial,x,y,r] of profiles.ardent_5t.gauges){
    const f=faces[dial], at=uv(f,[x,y,0],2*r,2*r,1);
    tiles.add(f[0]);
    const [u,v,ink]=at([x,y,0]);
    assert.equal(ink,56);
    assert.equal(u,(f[0]+.5)/8);
    assert.equal(v,.75);
    assert.ok(at([x+r,y-r,0])[0]>f[0]/8&&at([x-r,y+r,0])[0]<(f[0]+1)/8);
    assert.ok(at([x,y-r,0])[1]<v&&at([x,y+r,0])[1]>v);
  }
  assert.equal(tiles.size,8);
  const s={speed:100,oilP:5,oilT:100,water:85,volts:12,Tiat:60};
  for(const [dial] of profiles.ardent_5t.gauges.slice(2))assert.equal(read(dial,s),.5);
  assert.equal(read(14,{speed:200}),1);
  assert.equal(read(3,{oilP:0}),0);
  assert.equal(read(15,{Tiat:0}),0);
});

test('037 has two driver dials and two lower console instruments on the left-hand-drive shell',()=>{
  const s=factory.find(c=>c.id==='vespera_sc'), p=profiles[s.id];
  const look=driver(s,{wheel:{}});
  assert.equal(look.wheel.works,'ve037');
  assert.equal(look.wheel.mark,false);
  assert.equal(look.colors.belt,'#de1028');
  assert.deepEqual(p.gauges.map(q=>q[0]),[1,2,11,20]);
  const [tach,boost,volts,fuel]=p.gauges;
  assert.ok(tach[3]>boost[3]&&tach[1]-58>boost[1]+boost[3]+5);
  assert.ok(tach[2]-58>34&&tach[2]+58<=155);
  assert.ok(boost[1]-boost[3]-5>=p.brow[0]);
  assert.ok(volts[2]===fuel[2]&&volts[2]>200);
  assert.ok(370+volts[1]>0&&370+fuel[1]<0);
});

test('037 instrument print cells, voltage endpoints and fuel window follow the live pivots',()=>{
  const {faces,uv,aux}=new Function(source('function arUV221(', 'function arPrint221(')+
    source('const VE_FACES225=', 'function vePrint225(')+
    'return {faces:VE_FACES225,uv:arUV221,aux:veAux225}')();
  const cells=new Set();
  for(const [id,x,y,r] of profiles.vespera_sc.gauges){
    const at=uv(faces[id],[x,y,0],2*r,2*r,1,58);
    const [u,v,ink]=at([x,y,0]);
    assert.equal(ink,58);assert.equal(v,.75);
    assert.equal(u,(faces[id][0]+.5)/8);
    assert.ok(at([x+r,y,0])[0]<u&&at([x-r,y,0])[0]>u);
    cells.add(u);
  }
  assert.equal(cells.size,4);
  assert.ok(aux(11,10)>aux(11,13)&&aux(11,13)>aux(11,16));
  assert.ok(Math.abs(aux(11,13)-Math.PI/2)<1e-9);
  assert.equal(aux(11,8),aux(11,10));
  assert.equal(aux(11,17),aux(11,16));
  assert.equal(aux(20,0,.5),0);
  assert.equal(aux(20,0,-1),1.04);assert.equal(aux(20,0,2),-1.04);
  assert.equal(aux(20),aux(20,0,.75));
});

test('037 tach hood joins the rolled lip with opposite inner and outer normals',()=>{
  const {sink,rim,analyse}=new Function(
    source('function ckKey112(', '// The temporary table')+
    source('const ckSub = (a, b)', '// Euler rotation')+
    'const CK_DARK=[0,0,0,0];'+
    source('function ckFace106(', '// A sink\'s triangles')+
    source('function veRim225(', 'function vePanel225(')+
    source('const analyse = sets =>', 'const inwardFaces =')+
    'return {sink:ckSink,rim:veRim225,analyse}')();
  const [dial,u,y,r]=profiles.vespera_sc.gauges[0];
  for(const fine of [true,false]){
    const cab=sink('InteriorMesh'), pos=(x,h,d)=>[x*.001,-h*.001,-d*.001];
    const black=[0,0,0];
    rim({cab,pos,pin(){},disc(){},u,y,r,d:21,dial,fine,black,rubber:black,edge:black});
    const hood=cab.parts.find(p=>p.kind==='hood');
    const mesh=analyse([{pos:cab.p,start:hood.start,end:hood.end}]);
    // Only the two separate mounting circles at the dash are open.
    assert.equal(mesh.open,2*(fine?40:12));
    assert.equal(mesh.nonManifold,0);
    assert.equal(mesh.degenerate,0);
    assert.equal(mesh.conflicts,0);
  }
});
