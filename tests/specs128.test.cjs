'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const specs = require('../src/round128/specs.json');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const core = html.split('<script id="sr86core">')[1].split('</script>')[0];
const sim = new Function(core + `
  return {CARS, engineCurve, engineRating, engineTorque, boostStep, carSetup,
    engLayout, setupSpec, setupRec, cuStockBuild, cuSpec, gearK, inspectionMotor,
    finalDrives, wheelOf, topSpeed, tunedSpec};
`)();
const near = (a,b,epsilon=1e-7) => assert.ok(Math.abs(a-b)<epsilon, a+' vs '+b);
const cars = sim.CARS.filter(s=>s.cls==='A'||s.cls==='B');
const units = {PS:735.49875, bhp:745.6998715822702, kW:1000};

test('stock competition references cover all 16 garage IDs exactly once',()=>{
  assert.equal(specs.length,16);
  assert.deepEqual(specs.map(r=>r.id),cars.map(s=>s.id));
  assert.equal(new Set(specs.map(r=>r.id)).size,16);
  for(const r of specs) {
    assert.ok(r.selection && r.reference && r.sources.length);
    for(const url of r.sources) assert.match(url,/^https?:\/\//);
  }
});

for (const [i,r] of specs.entries()) test(r.name+' | rated crank output, chassis and stage equipment',()=>{
  const s=cars[i], [power,unit,rpm]=r.power, [torque,rt]=r.torque;
  const watts=power*units[unit];
  assert.deepEqual([s.num,s.cls,s.name,s.cc,s.cyl,s.boost,s.compression,s.restrictorMM??null,s.redline],
    [r.number,r.group,r.name,r.cc,r.cylinders,r.induction,r.compression,r.restrictorMM,r.redline]);
  assert.deepEqual(s.boreMM?[s.boreMM,s.strokeMM]:null,r.boreStrokeMM);
  assert.deepEqual([s.mass,s.wf,s.fs,s.hbCut],[r.massKg,r.frontWeight,r.frontDrive,r.rearRelease]);
  [s.len,s.width,s.wb].forEach((m,j)=>near(m*1000,r.dimensionsMM[j]));
  const layout=sim.engLayout(s);
  near(layout.litres*1000,r.cc);
  near(layout.cr,r.compression);
  near(layout.Pmax,watts);
  assert.equal(layout.restr,!!r.restrictorMM);
  assert.ok(s.tq.every(([at,t],j)=>t>0&&(!j||at>s.tq[j-1][0])));
  const peak=sim.engineRating(s);
  near(peak.watts,watts);
  near(peak.nm,torque);
  assert.deepEqual([peak.rpm,peak.torqueRpm],[rpm,rt]);
  assert.ok(sim.inspectionMotor(s).includes(r.cc+' cc'));
  assert.ok(s.motor.includes('about '+Math.round(watts/units.bhp)+' hp'));
  // Sweep independently of the analytic method. Also check that the real
  // spool and torque paths reach the anchors from rest without forced boost.
  for(let at=1000;at<=s.redline;at++) {
    const t=sim.engineCurve(s,at);
    assert.ok(t<=torque+1e-6 && t*at*Math.PI/30<=watts+1e-6);
  }
  for(const at of [rt,rpm]) {
    const c={rpm:at};
    for(let n=0;n<6000;n++)sim.boostStep(c,s,1,1/240);
    const t=sim.engineTorque(s,at,c.boost);
    near(t,at===rt?torque:watts*30/Math.PI/at,1e-5);
  }
  assert.deepEqual(s.gears,r.ratios);
  assert.deepEqual([s.reverse,s.final,sim.finalDrives(s)[3]],[r.reverse,r.finalDrive,r.finalDrive]);
  assert.equal(s.lever==='sequential'?'sequential':s.dogleg?'dogleg':'H',r.gearbox);
  for(const surface of ['gravel','tarmac','snow']) {
    const env={surface,wet:0,air:surface==='snow'?-6:15};
    const stage=sim.setupSpec(s,sim.setupRec(s,env),env), K=sim.carSetup(stage);
    assert.equal(sim.engineRating(stage),peak);
    assert.equal(K.m,r.massKg+160);
    near(K.twF*2000,r.trackMM[0]);
    near(K.twR*2000,r.trackMM[1]);
    assert.equal(stage.final,r.finalDrive);
    near(sim.gearK(stage),1);
    near(sim.topSpeed(stage,stage.final),s.redline*Math.PI*sim.wheelOf(stage).R*.12/r.ratios.at(-1)/r.finalDrive);
    assert.deepEqual(['f','c','r'].map(k=>stage.diff[k]?.type??null),r.differentials);
    if(surface!=='snow') assert.deepEqual(stage.tySh.map(h=>h.dim),r[surface+'Tyres']);
    if(surface==='gravel') assert.deepEqual(stage.tyres,s.tyres);
    const mm=surface==='tarmac'?r.tarmacMM:r.discsMM;
    for(const [j,A] of [K.bk.F,K.bk.R].entries()) {
      near(A.d*1000,mm[j]);
      assert.ok(A.tq>0 && A.C>0 && A.cool>0);
      const bores=(surface==='tarmac'&&s.asphaltCalipers||s.calipers)?.[j];
      if(bores) {
        near(A.A,bores.reduce((sum,d)=>sum+Math.PI*(d/2000)**2,0),1e-12);
        assert.equal(A.n,bores.length*2);
      }
    }
  }
  const build={...sim.cuStockBuild(s)};
  delete build.look; // Appearance decoding is browser-only.
  near(build.litres*1000,r.cc,.501);
  assert.equal(build.restr,r.restrictorMM||0);
  const custom=sim.cuSpec({...build,litres:2.4,brakes:'large'},'custom-test');
  assert.equal(custom.cc,undefined);
  assert.equal(custom.discs,undefined);
  assert.equal(custom.litres,2.4);
});

test('power calculation handles an interior apex, changed limiter and a replacement map',()=>{
  const s={cc:2000,tq:[[1000,250],[4000,100]],redline:4000};
  near(sim.engineRating(s).rpm,3000);
  s.redline=2500;
  near(sim.engineRating(s).rpm,2500);
  s.tq=[[1000,200],[4000,200]];
  near(sim.engineRating(s).watts,2500*200*Math.PI/30);
});

test('cockpit signal packing preserves dial IDs and channels, with a float escape for outliers',()=>{
  const code=html.slice(html.indexOf('function cockpitSignal('),html.indexOf('class RallyCarKit {'));
  const pack = new Function('THREE',code+';return cockpitSignal;')({BufferAttribute:class {
    constructor(array,itemSize) {this.array=array; this.itemSize=itemSize;}
  }});
  for(const [dial,values,scales] of [[true,[.23456,.01234,29,.87],[16384,16384,1,4096]],
      [false,[1.6,.04,.03,7],[4096,4096,4096,1]]]) {
    const {array,itemSize}=pack(values,dial);
    assert.equal(itemSize,4);
    assert.equal(array.byteLength,8);
    values.forEach((v,i)=>near(array[i]/scales[i],v,.5001/scales[i]));
  }
  const fallback=pack([3,.5,12,0],true).array;
  assert.ok(fallback instanceof Float32Array);
  assert.equal(fallback[0]/16384,3);
});
