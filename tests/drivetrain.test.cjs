'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const html=require('node:fs').readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(a,b) {
  const i=html.indexOf(a), j=html.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return html.slice(i,j);
}
const cars=new Function(block('<script id="sr86core">','</script>').split('>').slice(1).join('>')+'\nreturn CARS;')().filter(c=>c.cls==='B');
const {profiles,feet,pedal,ankle,v,layout}=new Function([
  block('const WORKS110 =','function groupB107('),
  block('const cv3 = {','// two-bone reach:'),
  block('function ankle110(','function tunnel110('),
  block('function layout110(','function cast110('),
  'return {profiles:WORKS110,feet:feet110,pedal:pedal110,ankle:ankle110,v:cv3,layout:layout110};'
].join('\n'))();
const axis=[1,0,0];
test('forward, neutral and reverse layouts for the competition entries',()=>{
  assert.equal(cars.length,8);
  assert.equal(new Set(cars.map(s=>s.gears.join('/'))).size,cars.length);
  for(const car of cars){
    assert.equal(car.gears.length,car.id==='ardent_5t'?6:5);
    assert.ok(car.gears.every((r,i,G)=>r>0&&(!i||r<G[i-1])));
    assert.ok(car.reverse>2&&car.final>3);
    const p=profiles[car.id];
    for(const key of ['brake','shift']) assert.equal(p[key].length,2);
    assert.ok(p.brake[0][2]<p.brake[1][2]&&p.pull<0);
    assert.ok(p.brake[1][2]<p.shift[1][2]);
    const a=v.sub(p.brake[1],p.brake[0]);
    assert.ok(v.rot(a,axis,p.pull)[1]>a[1]);
  }
  assert.ok(cars.find(s=>s.id==='vespera_sc').dogleg);
  assert.equal(cars.find(s=>s.id==='bantam_6x').diff.c.type,'viscous');
});
test('each axle and shaft connects to the correct end of the car',()=>{
  for(const car of cars) {
    const R=-1,F=car.wb+R;
    const q=layout(car.id,car,F,R,2,-1.69,-.68,()=>.88,.29);
    assert.equal(q.drive.r.z,R);
    assert.equal(!!q.drive.f,car.fs>0);
    if(q.drive.f)assert.equal(q.drive.f.z,F);
    assert.ok(q.E.top>q.E.y0);
    assert.ok(q.E.gb.x1>q.E.gb.x0&&q.E.gb.z0>q.E.gb.z1);
    assert.ok(q.shafts.every(s=>v.len(v.sub(s.a,s.b))>.23));
    if(!car.fs)assert.equal(q.shafts.length,0);
    if(q.name==='rs200'){
      assert.ok(q.E.gb.z1>0&&q.E.z0<0);
      assert.equal(q.shafts.length,2);
      assert.ok(q.shafts[0].inputShaft&&q.shafts[0].mx<0&&q.shafts[1].mx>0);
      assert.deepEqual(q.shafts[1].b,q.drive.r.nose);
    }
    if(q.name==='t16')assert.ok(q.cross&&q.xc<0&&q.E.gb.x1>0);
    if(q.name==='s1')assert.ok(q.zc>F&&q.end<F);
    if(q.name==='911')assert.ok(q.zc<R&&q.end>R);
    if(['6r4','s4'].includes(q.name))assert.ok(q.end>q.E.z0);
    if(['037','maxi'].includes(q.name))assert.ok(q.end<q.E.z1);
  }
});
test('full pedal strokes carry the shoe contact point with the plate',()=>{
  const Y=[0,Math.sin(.96),Math.cos(.96)],N=[0,Math.cos(.96),-Math.sin(.96)];
  const sole=v.sub(v.mul(Y,.13),v.mul(N,.052));
  for(const p of Object.values(profiles)){
    const f=feet(p,.28,.83,.4);
    assert.ok(f.restX>f.pedX[0]&&f.pedX[0]>f.pedX[1]&&f.pedX[1]>f.pedX[2]);
    for(let i=0;i<3;i++){
      const x=.37+f.pedX[i];
      const pd=pedal(f,i,v.add([x,f.ankY,f.zMax],sole),Y,N,f.ankY);
      assert.equal(pd.floor,p.name==='maxi'||p.name==='911'||(p.name==='rs200'&&i===2));
      assert.equal(pd.angle>0,pd.floor);
      let last=-1;
      for(let n=0;n<=20;n++){
        const q=pd.angle*n/20,at=a=>v.add(pd.hinge,v.rot(v.sub(a,pd.hinge),axis,q));
        const foot=v.add(ankle(pd,q,x),v.rot(sole,axis,q));
        assert.ok(v.len(v.sub(at(pd.pad),foot))<1e-9);
        assert.ok(foot[2]>last);
        last=foot[2];
        assert.ok(at(v.madd(v.madd(pd.pad,Y,pd.h/2),N,-.005))[2]<f.wall-.007,p.name);
      }
    }
  }
});
