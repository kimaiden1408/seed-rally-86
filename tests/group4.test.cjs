'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
// Keep earlier rounds intact. Include later technical measurements
// and the competition roof heights from the model studies.
const supplement = {...require('../src/round318/technical.json'),...require('../src/round321/technical.json'),...require('../src/round322/technical.json'),...require('../src/round328/technical.json'),...require('../src/round329/technical.json')};
const specs = require('../src/round214/specs.json').map(s=>({...s,...supplement[s.id]}));
const core = file => fs.readFileSync(path.join(__dirname, '..', file),'utf8').split('<script id="sr86core">')[1].split('</script>')[0];
const code = core('index.html');
const sim = new Function(code + `
  return {CARS, engineCurve, engineRating, engineTorque, boostStep, carSetup, engLayout,
    setupSpec, setupRec, cuStockBuild, cuSpec, gearK, inspectionMotor, finalDrives, driveRadius, topSpeed};
`)();
const cars = sim.CARS.filter(s=>s.cls==='G4');
const units = {PS:735.49875, HP:735.49875, bhp:745.6998715822702, kW:1000};
const near = (a,b,eps=1e-6) => assert.ok(Math.abs(a-b)<eps,a+' vs '+b);

test('Build 214 | complete Group 4 garage, shared offline simulation and FIA links',()=>{
  assert.equal(specs.length,12);
  assert.deepEqual(specs.map(r=>r.id),cars.map(s=>s.id));
  assert.equal(new Set(specs.map(r=>r.id)).size,12);
  const build = fs.readFileSync(path.join(__dirname, '../index.html'),'utf8').match(/const SR86_BUILD = '(\d+)'/)[1];
  const dir = 'src/round'+build;
  const solo = fs.readdirSync(path.join(__dirname, '..', dir)).filter(file=>file.endsWith('-Solo.html'));
  assert.equal(solo.length,1);
  assert.ok(core(dir+'/'+solo[0])===code);
  for(const r of specs) {
    assert.ok(r.selection && r.sources.length>=3);
    assert.ok(r.sources.some(url=>url.includes('homologation_form_number_'+r.fiaForm+'_')));
    for(const url of r.sources) assert.match(url,/^https?:\/\//);
  }
});

for (const [i,r] of specs.entries()) test(r.name+' | period specification and driving model',()=>{
  const s=cars[i], p=s.period, [n,unit,rpm]=r.power, [torque,rt]=r.torque;
  const watts=n*units[unit], peak=sim.engineRating(s), layout=sim.engLayout(s);
  assert.deepEqual([s.num,s.name,s.cc,s.cyl,s.boost,s.compression,s.redline],
    [r.number,r.name,r.cc,r.cylinders,r.induction,r.compression,r.redline]);
  assert.deepEqual([s.boreMM,s.strokeMM],r.boreStrokeMM);
  assert.deepEqual([s.mass,s.wf,s.fs],[r.massKg,r.frontWeight,r.frontDrive]);
  const record=require('../src/round290/research.json')[s.id];
  assert.equal(p.model,s.name);
  assert.equal(record.name,p.model);
  assert.equal(record.year,p.year);
  assert.deepEqual([p.year+' '+record.model,p.rating,p.rpm,p.torqueNm,p.torqueRpm],
    [r.reference,n+' '+unit,rpm,torque,rt]);
  assert.deepEqual([!!p.torqueEstimated,!!p.massEstimated],[r.torqueEstimated,r.massEstimated]);
  assert.deepEqual(p.links,[]);
  assert.ok(p.detail.length>=25);
  assert.deepEqual(record.links,r.sources);
  assert.equal(record.referenceNotes,r.selection);
  assert.ok(sim.inspectionMotor(s).includes(p.rating));
  near(layout.litres*1000,r.cc);
  near(layout.cr,r.compression);
  near(layout.Pmax,watts);
  near(peak.watts,watts);
  near(peak.nm,torque);
  assert.deepEqual([peak.rpm,peak.torqueRpm],[rpm,rt]);
  assert.ok(s.tq.every(([at,t],j)=>t>0&&(!j||at>s.tq[j-1][0])));
  // Check interior peaks and the actual turbo spool path independently.
  for(let at=1000;at<=s.redline;at++) {
    const t=sim.engineCurve(s,at);
    assert.ok(t<=torque+1e-6 && t*at*Math.PI/30<=watts+1e-6);
  }
  for(const at of [rt,rpm]) {
    const c={rpm:at};
    for(let k=0;k<6000;k++)sim.boostStep(c,s,1,1/240);
    near(sim.engineTorque(s,at,c.boost),at===rt?torque:watts*30/Math.PI/at,1e-5);
  }
  assert.deepEqual(s.gears,r.ratios);
  assert.deepEqual([s.reverse,s.final],[r.reverse,r.finalDrive]);
  const choices=sim.finalDrives(s);
  assert.ok(choices.includes(s.final) && choices.every((fd,i)=>fd>0 && (!i||fd>choices[i-1])));
  assert.equal(choices.length,1+r.alternateDrives.length);
  for(const option of r.alternateDrives) {
    const ratio=option.split('*').reduce((f,x)=>{const [n,d]=x.split('/');return f*(n/d)},1);
    assert.ok(choices.some(x=>Math.abs(x-ratio)<1e-10));
  }
  assert.equal(s.dogleg?'dogleg':s.lever,r.gearbox);
  assert.equal(!!s.tc,r.gearbox==='auto');
  assert.equal(s.hbFront?'front':'rear',r.handbrake);
  assert.deepEqual(s.suspT,r.suspension);
  [s.len,s.width,s.wb,p.heightMM/1000].forEach((m,j)=>near(m*1000,r.dimensionsMM[j]));
  for(const surface of ['gravel','tarmac','mixed','snow']) {
    const env={surface,wet:0,air:surface==='snow'?-5:15};
    const stage=sim.setupSpec(s,sim.setupRec(s,env),env), K=sim.carSetup(stage);
    assert.equal(K.m,r.massKg+160);
    near(K.twF*2000,r.trackMM[0]);
    near(K.twR*2000,r.trackMM[1]);
    assert.equal(stage.final,r.finalDrive);
    near(sim.gearK(stage),1);
    near(sim.topSpeed(stage,stage.final),s.redline*Math.PI*sim.driveRadius(stage)*.12/r.ratios.at(-1)/r.finalDrive);
    if(r[surface+'Tyres'])assert.deepEqual(stage.tySh.map(h=>h.dim),r[surface+'Tyres']);
    const asphalt=stage.tyreC.fam==='tarmac';
    for (const [j,b] of [K.bk.F,K.bk.R].entries()){
      near(b.d*1000,(asphalt?r.tarmacMM:r.discsMM)[j]);
      assert.equal(b.n,(asphalt?r.tarmacPots:r.pots)[j]);
      assert.ok(b.tq>0 && b.C>0 && b.cool>0 && b.d*1000<stage.tySh[j].rimIn*25.4);
    }
  }
  const build={...sim.cuStockBuild(s)};
  delete build.look;
  const custom=sim.cuSpec({...build,litres:2.4,brakes:'large'},'g4-test');
  assert.equal(custom.period,undefined);
  assert.equal(custom.discs,undefined);
  assert.equal(custom.litres,2.4);
});
