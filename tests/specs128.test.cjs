'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const specs = require('../src/round215/specs.json').concat(
  require('../src/round216/specs.json'),
  require('../src/round217/specs.json'));
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const core = html.split('<script id="sr86core">')[1].split('</script>')[0];
const sim = new Function(core + `
  return {CARS, engineCurve, engineRating, engineTorque, boostStep, carSetup,
    engLayout, setupSpec, setupRec, cuStockBuild, cuSpec, gearK, inspectionMotor, referenceMass,
    finalDrives, driveRadius, topSpeed, tunedSpec};
`)();
const near = (a,b,epsilon=1e-7) => assert.ok(Math.abs(a-b)<epsilon, a+' vs '+b);
const cars = sim.CARS.filter(s=>['B','A','F2'].includes(s.cls));
const units = {PS:735.49875, bhp:745.6998715822702, kW:1000};

test('stock competition references cover all 24 garage IDs exactly once',()=>{
  assert.equal(specs.length,24);
  assert.deepEqual(specs.map(r=>r.id),cars.map(s=>s.id));
  assert.equal(new Set(specs.map(r=>r.id)).size,24);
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
  const p=s.period, label=(r.flags.powerEstimated?'≈':'')+power+' '+unit;
  assert.ok(s.motor.endsWith(', '+label));
  assert.ok(sim.inspectionMotor(s).includes(label+' @ '+(r.flags.rpmEstimated?'≈':'')+rpm));
  const record=require('../src/round290/research.json')[s.id];
  assert.equal(p.model,s.name);
  assert.equal(record.name,p.model);
  assert.equal(record.year,p.year);
  assert.deepEqual([p.year,record.model,p.rating,p.rpm,p.torqueNm,p.torqueRpm,p.heightMM],
    [r.year,r.model,label,rpm,torque,rt,r.heightMM]);
  near(p.watts,watts);
  if(r.flags.massOver!=null) {
    assert.ok(s.mass>r.flags.massOver && torque>r.flags.torqueOver);
    assert.equal(sim.referenceMass(s),'>'+r.flags.massOver);
    assert.ok(sim.inspectionMotor(s).includes('>'+r.flags.torqueOver+' Nm'));
  }
  assert.deepEqual(s.suspT,r.suspension);
  assert.deepEqual(p.links,[]);
  assert.ok(p.detail.length>=25);
  assert.deepEqual(record.links,r.sources);
  assert.equal(record.referenceNotes,r.selection);
  assert.ok(record.links.some(u=>u.includes('_'+r.fiaForm+'_')));
  assert.equal(s.asphalt.final,r.tarmacFinalDrive);
  assert.ok(sim.finalDrives(s).every((fd,i,a)=>fd>0&&(!i||a[i-1]<fd)));
  assert.ok(record.links.some(u=>u.startsWith('https://historicdb.fia.com/')));
  for(const [k,v] of Object.entries(r.flags)) assert.equal(p[k],v);
  assert.deepEqual(sim.finalDrives(s),[r.finalDrive,...r.alternateDrives].sort((a,b)=>a-b));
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
  near(s.reverse,r.reverse);
  assert.equal(s.final,r.finalDrive);
  assert.ok(sim.finalDrives(s).includes(r.finalDrive));
  assert.equal(s.lever==='sequential'?'sequential':s.dogleg?'dogleg':'H',r.gearbox);
  for(const surface of ['gravel','tarmac','mixed','snow']) {
    const env={surface,wet:0,air:surface==='snow'?-6:15};
    const stage=sim.setupSpec(s,sim.setupRec(s,env),env), K=sim.carSetup(stage);
    assert.equal(sim.engineRating(stage),peak);
    assert.equal(K.m,r.massKg+160);
    if(r.id==='mamba_tc'&&surface==='tarmac') for(const t of stage.tySh) near(t.D,.66);
    if(r.id==='vespera_sc'||r.id==='corbeau_maxi') near(stage.diff.r.ramp,.4);
    near(K.twF*2000,r.trackMM[0]);
    near(K.twR*2000,r.trackMM[1]);
    const fd=surface==='tarmac'&&r.tarmacFinalDrive || r.finalDrive;
    assert.equal(stage.final,fd);
    assert.ok(sim.finalDrives(s).includes(fd));
    near(sim.gearK(stage),1);
    near(sim.topSpeed(stage,stage.final),s.redline*Math.PI*sim.driveRadius(stage)*.12/r.ratios.at(-1)/fd);
    assert.deepEqual(['f','c','r'].map(k=>stage.diff[k]?.type??null),r.differentials);
    if(r[surface+'Tyres']) assert.deepEqual(stage.tySh.map(h=>h.dim),r[surface+'Tyres']);
    if(surface==='gravel') assert.deepEqual(stage.tyres,s.tyres);
    if(r[surface+'RimIn']) for(const h of stage.tySh) {
      assert.deepEqual([h.rimIn,h.rw],r[surface+'RimIn']);
      if(r.id==='corvid_f2'&&surface==='gravel') {
        near(h.D,.650);
        near(h.tw,.170);
      }
    }
    const mm=stage.tyreC.fam==='tarmac'?r.tarmacMM:r.discsMM;
    for(const [j,A] of [K.bk.F,K.bk.R].entries()) {
      near(A.d*1000,mm[j]);
      const road=stage.tyreC.fam==='tarmac';
      const bores=(road&&s.asphaltCalipers||s.calipers)?.[j];
      assert.equal(A.n,(road&&r.tarmacPistons||r.pistons)[j]);
      if(r.discVents) assert.equal(A.v,!!(road?r.tarmacVents:r.discVents)[j]);
      near(A.t*1000,(road?r.tarmacThickness:r.discThickness)[j]);
      assert.deepEqual(bores,(road?r.tarmacCalipers:r.calipers)[j]);
      assert.ok(A.tq>0 && A.C>0 && A.cool>0);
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

test('F2 kit dimensions agree with the garage, with no late overwrite of stage geometry',()=>{
  const from=html.indexOf('const F2_LANDMARKS ='), to=html.indexOf('const F2_SHAPE =',from);
  const landmarks=new Function(html.slice(from,to)+';return F2_LANDMARKS;')();
  const kits=cars.filter(s=>s.cls==='F2');
  assert.equal(kits.length,8);
  for(const s of kits) {
    const l=landmarks[s.id];
    assert.deepEqual([l.L,l.W,l.wb,l.track],[s.len,s.width,s.wb,s.track],s.name);
    near(l.H*1000,s.period.heightMM);
  }
  const [peugeot,,,seat,hyundai,,,nissan]=kits;
  assert.deepEqual(peugeot.gears,[36/12,34/14,28/14,31/18,30/20,28/21,28/23]);
  assert.deepEqual([seat.boreMM,seat.strokeMM,seat.period.torqueRpm],[84,89.5,6500]);
  near(sim.engineRating(seat).watts,265*units.PS);
  near(hyundai.gears[5],26/22);
  near(hyundai.period.torqueNm,184*1.3558179483314);
  assert.deepEqual(nissan.gears.slice(2),[29/16,26/17,24/18,24/20]);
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
