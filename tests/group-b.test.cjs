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
      if(i>1)assert.ok([3,9,10,11].includes(dial) || (s.id==="ardent_5t" && dial===14),s.id);
      for(const [,u,v,t] of gauges.slice(i+1)) assert.ok(Math.hypot(x-u,y-v)>=r+t+2*bezel,s.id);
    }
  }
  assert.equal(layouts.size,factory.length);
});
