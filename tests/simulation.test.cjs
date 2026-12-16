'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const file = path.join(__dirname, '..', 'index.html');
const sourcePage = fs.readFileSync(file);
const drivingPage = require('../src/round110c/page.cjs');
const raw = drivingPage(sourcePage);
const html = raw.toString();
function section(start, end) {
  const i = html.indexOf(start), j = html.indexOf(end, i + start.length);
  assert.ok(i !== -1 && j > i, start);
  return html.slice(i, j);
}
// Exercise the exact scripts shipped to browsers, with no graphics library or page globals.
const source = section('<script id="sr86core">', '</script>').slice('<script id="sr86core">'.length);
const sim = new Function(source + `
  return {generateStage,dressRoad,REGIONS,CARS,setupSpec,setupRec,resetStones,r75SweepReset,
          makeCar,initTyres,newDamage,stepCar,wheelOf,carSetup,clamp,jumpProf,tyreRef,
          flat(y){const was=surfaceY; surfaceY=()=>y; return ()=>{surfaceY=was;};}};
`)();
function stage(seed, type) {
  return sim.dressRoad(sim.generateStage(seed, {type}), {wx:'clear', wet:0}, sim.REGIONS[type], 12);
}
function driver(T, base, idx = T.startIdx, ft = false) {
  const env = {surface:T.surface, air:T.air, wet:T.wet, lay:T.lay?.sum, safari:false};
  const S = sim.setupSpec(base, sim.setupRec(base, env), env);
  sim.resetStones(T);
  sim.r75SweepReset(T);
  const c = sim.makeCar(S, T, idx);
  sim.initTyres(c,T,S);
  c.dmg = sim.newDamage('real');
  function tick(throttle, brake, steer = 0, hold = false) {
    sim.stepCar(c,S,{auto:true, throttle, brake, steer, handbrake:false},1/240,T,{hold, noRev:true, ft});
    c.ev.length = 0;
  }
  return {S, c, tick};
}
const katana = sim.CARS.find(s => s.id === 'katana_evo');

test('browser, Earth and rally scripts parse and both page encodings match', () => {
  for (const [,script] of html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)) new Function(script);
  assert.ok(zlib.gunzipSync(fs.readFileSync(file+'.gz')).equals(sourcePage));
  assert.ok(zlib.brotliDecompressSync(fs.readFileSync(file+'.br')).equals(sourcePage));
  assert.ok(html.includes('src="vendor/three.r128.min.js"'));
});

function drivingClock(callback) {
  const start = section('const PH = 1 / 240;', 'function physics(dt)');
  return new Function('physics','clamp', start + '\nreturn {clock:DriveClock,rampPedals};')(callback,sim.clamp);
}

test('the same tick-indexed inputs reproduce car and wheel state through stalls and different refresh rates', () => {
  const T = stage('202','cedar');
  function run(fps, stalls) {
    const {c,tick} = driver(T,katana);
    const I = {kThr:0,kBrk:0,analogT:0,analogB:0,thrRate:4,brkRate:6};
    let prev = 0;
    const {clock,rampPedals} = drivingClock(dt => {
      const i = clock.ticks;
      assert.ok(Math.abs(clock.time()-prev-1000/240)<1e-6);
      prev = clock.time();
      I.digitalT = +(i>240 && i<=720);
      I.digitalB = +(i>720);
      rampPedals(I,dt);
      tick(I.throttle,I.brake,i>530 && i<580 ? 0.05 : 0,i<=240);
    });
    clock.reset(0);
    for (let i=1;i<=fps*4;i++) {
      const time = 1000*i/fps;
      if (stalls.some(([a,b])=>time>a && time<b)) continue;
      Math.random(); // One independent cosmetic draw per render.
      let n = clock.due(time);
      while (n--) clock.step();
    }
    assert.equal(clock.ticks,960);
    assert.equal(clock.lost,0);
    return [c.x,c.z,c.u,c.r,c.rpm,...c.Q,...c.w.flatMap(w=>[w.Fz,w.Fx,w.Fy,w.omega])];
  }
  const baseline = run(60,[]);
  for (const fps of [10,30,60,120,144]) {
    assert.deepEqual(run(fps,[[400,480],[1200,1350],[1800,2100],[2600,3100]]),baseline);
  }
});
test('bounded backlog accounts for every tick, including discarded time', () => {
  const {clock:C} = drivingClock(()=>{});
  C.reset(0);
  for (const ms of [1500,1550,1600,1650]) {
    let n = C.due(ms);
    assert.ok(n<=C.maxTicks);
    while(n--) C.step();
    assert.ok(Math.abs(C.active-C.lost-(C.ticks+C.pending)/240)<1e-8);
  }
  assert.equal(C.lost,0.5);
  assert.equal(C.ticks,276);
  C.reset(5000);
  assert.equal(C.due(4999),0);
  assert.equal(C.lost,0);
});
test('workers drive the same short crew without THREE, W86 or page state', () => {
  const messages = [], self = {postMessage:m=>messages.push(m)};
  new Function('self','importScripts',source)(self,()=>{});
  const job = {i:1,seed:3,car:katana.id,D:{pace:0.75,aggr:0.5,err:0.3},dmg:'real',tMax:3};
  self.onmessage({data:{k:'stage',id:7,g:{seed:'86',len:[700,700]},ev:'fast',cond:{wx:'clear'},hour:12,
    jobs:[job,{...job,i:2}]}});
  assert.deepEqual(messages.map(m=>m.k),['crew','crew','done'],messages[0]?.msg);
  const path = messages[0].res.path;
  assert.ok(path.length>100 && path.every(Number.isFinite));
  assert.deepEqual(path,messages[1].res.path);
});
test('a failed rally worker only estimates its own outstanding jobs', () => {
  const R = new Function(section('const RivalSim = {','// a crew\'s own run, if')+'return RivalSim;')();
  const live = {id:2,got:0,n:3,res:[],cbs:[],prog:[],t0:Date.now()};
  const failed={job:2,pending:new Set([1,2]),terminate(){}}, healthy={job:2,pending:new Set([3])};
  R.W=[failed,healthy]; R.cur={live};
  const result = i=>({k:'crew',id:2,i,res:{t:i}});
  R.msg(failed,result(1));
  R.lost(failed);
  R.msg(healthy,{...result(3),id:1});
  assert.equal(live.got,2);
  R.msg(healthy,result(3));
  R.msg(healthy,result(3));
  assert.equal(live.got,3);
  assert.ok(live.done);
  assert.deepEqual(live.res.slice(1),[{t:1},{stat:true},{t:3}]);
});
test('54 stock cars on tarmac, gravel and snow survive launch with finite loads', () => {
  assert.equal(sim.CARS.length,54);
  for(const type of ['cedar','fast','forest']) {
    const T = stage('86',type);
    for (const base of sim.CARS) {
      const {c,tick} = driver(T,base);
      for(let i=-120;i<240;i++) {
        tick(+(i>=0),+(i<0),0,i<0);
        assert.ok(Number.isFinite(c.x+c.z+c.yb+c.u+c.v+c.r) && c.Q.every(Number.isFinite)
          && c.w.every(w=>w.Fz>=0 && Number.isFinite(w.Fz+w.Fx+w.Fy+w.omega)),type+'/'+base.id+'/'+i);
      }
      assert.ok(c.u>0,type+'/'+base.id);
    }
  }
});
test('the Classic tyre gives up sliding deformation at a stop on level tarmac', () => {
  const T=stage('202','cedar'), restore=sim.flat(T.pts[237].y);
  try {
    for(const ramp of [0,0.35]) {
      const {c,tick} = driver(T,katana,237);
      let rearAir=0,min=0;
      for(let i=-240;i<960;i++) {
        const brake = i<0 ? 1 : i<360 ? 0 : ramp ? Math.min(1,(i-359)/(240*ramp)) : 1;
        tick(+(i>=0 && i<360),brake,0,i<0);
        if(i===359) assert.ok(c.u*3.6>47);
        if(i>=360) {
          min=Math.min(c.u,min);
          if(c.w[2].pen<0 && c.w[3].pen<0) rearAir++;
        }
      }
      assert.ok(min*3.6 > -1.3 && Math.abs(c.u)<0.1);
      if(ramp) assert.equal(rearAir,0);
    }
  } finally {restore();}
});
test('seed 84 retains a jump, with smooth transitions and a driveable landing', () => {
  assert.equal(sim.jumpProf(0),0);
  assert.equal(sim.jumpProf(1),0);
  const T=stage('84','twisty'), f=T.feats.find(f=>f.type==='jump');
  for(let i=f.s0-7;i<=f.s1+7;i++) assert.ok(Math.abs(T.pts[i].y-T.pts[i-1].y)/2<0.35);
  for(const base of [katana,sim.CARS.find(s=>s.id==='lugger_18')]) {
    for(const kmh of [60,90,120]) {
      const {c,S,tick}=driver(T,base,f.s0-6);
      c.u=kmh/3.6; c.gear=3; c.rpm=4400;
      for(const w of c.w) w.omega=c.u/sim.wheelOf(S).R;
      let air=0,peak=0;
      for(let i=0;i<1600 && c.hint<f.s1+9;i++) {
        tick(0.15,0);
        if(c.hint<f.s0) continue;
        if(c.w.every(w=>w.Fz===0)) air++;
        peak=Math.max(peak,...c.w.map(w=>w.Fz));
      }
      assert.ok(c.hint>=f.s1+9 && Number.isFinite(peak) && peak>0 && !c.over);
      if(kmh===90) assert.ok(air>0 && air<240);
    }
  }
});

test('Earth waits for physical terrain and checks the road deck at each wheel', () => {
  const {earth,key} = new Function('G','carSetup',
    section('const E89 = {', "// (the places the Earth's map offers") +
    "const E89_SURF=['tarmac','gravel','dirt','stone'];return {key:e89NKey, earth:{" +
    section('  startRoad(p) {', '  // the run begun: the car on the road') +
    section('  tileAt(x, z) {', "  // (the land's height: the finest node") +
    section('  roadAt(t, x, z, lim) {', '  // (the top of what is at (x, z)') + '}};'
  )({spec:katana},sim.carSetup);
  Object.assign(earth,{w2m:()=>[0,0],A:{k:1},nodes:new Map(),tiles:new Map(),
    ground(){this.gz=17;return -2;}});
  const ph={grid:{off:0,CS:20,NC:1,start:[0,2],items:[0,1]},
    tri:[0,0,0,20,0,0,10,0,20,0,5,0,20,5,0,10,5,20],info:[0,1]};
  const p={x:0,z:0,h:0,y:0};
  assert.equal(earth.readiness(p),0);
  assert.equal(earth.startFailed,false);
  for(let a=-1;a<=1;a++) for(let b=-1;b<=1;b++){
    earth.nodes.set(key(17,65536+a,65536+b),{st:2,hg:[0]});
    earth.tiles.set([8192+a,8192+b].join(','),{st:2,ph,px:-10,pz:-10,isc:1,W:20});
  }
  assert.equal(earth.readiness(p),1);
  assert.ok(earth.startRoad(p));
  assert.equal(p.y,0);
  const bridge={...p,y:4.9};
  assert.ok(earth.startRoad(bridge));
  assert.equal(bridge.y,5);
  assert.equal(earth.startRoad({...p,y:8}),false);
  const tileAt = earth.tileAt;
  earth.tileAt = function(x,z){return x<0 && z>0 ? null : tileAt.call(this,x,z);};
  assert.equal(earth.startRoad(p),false);
  earth.tileAt = tileAt;
  const t=earth.tileAt(0,0);
  t.st=3;
  assert.equal(earth.tileAt(0,0),null);
  assert.ok(earth.readiness(p)<1 && earth.startFailed);
  t.st=2;
  earth.nodes.get(key(17,65536,65536)).hg=[];
  assert.ok(earth.readiness(p)<1 && earth.startFailed);
});

test('the flexible ring option develops load and propels the car on all three surfaces', () => {
  for (const type of ['cedar','fast','forest']) {
    const T=stage('86',type);
    const {c,tick}=driver(T,katana,T.startIdx,true);
    for (let i=-120;i<240;i++) {
      tick(i<0?0:0.65,+(i<0),0,i<0);
      assert.ok(c.w.every(w=>Number.isFinite(w.Fz+w.Fx+w.Fy+w.omega) && w.Fz>=0),type);
    }
    assert.ok(c.w.every(w=>w.ft && w.ftOn) && c.u>0,type);
  }
});

test('all eight Group B drivetrains pull away, upshift under load and brake to a stop', () => {
  const T=stage('202','cedar'), restore=sim.flat(T.pts[237].y);
  try {
    const cars=sim.CARS.filter(s=>s.cls==='B');
    assert.equal(cars.length,8);
    for(const car of cars) {
      const {c,S}=driver(T,car,237);
      const step=(throttle,brake,hold,handbrake)=>{
        sim.stepCar(c,S,{auto:true,throttle,brake,steer:0,handbrake},1/240,T,{hold,noRev:true});
        c.ev.length=0;
        assert.ok(Number.isFinite(c.u+c.v+c.rpm+c.gear),S.id);
      };
      for(let i=0;i<160;i++)step(0,1,true,false);
      for(let i=0;i<1560&&(c.gear<2||c.u<15);i++)step(Math.min(.87,.58+i/440),0,false,false);
      assert.ok(c.gear>=2&&c.u>=15,S.id+' launch');
      for(let i=0;i<1010;i++)step(0,.9,false,i>=45&&i<160);
      assert.ok(Math.abs(c.u)<.15,S.id+' braking '+c.u);
    }
  } finally {restore();}
});

test('delayed draws use one timer and never double-step, run hidden or advance pause', () => {
  let now=0, timer=null, inputs=0, draws=0, updates=0;
  const G={state:'run',paused:false,car:{}}, doc={hidden:false};
  const MP={tick(){},racing(){return false;}};
  const {clock:C}=drivingClock(()=>{});
  const schedule=(fn,delay)=>{
    assert.equal(timer,null,'parallel driving timer');
    timer={fn,delay};
    return 1;
  };
  const fire=()=>{
    const cb=timer;
    timer=null;
    now+=cb.delay;
    cb.fn();
  };
  const step=()=>{
    let n=C.due(now);
    while(n--) C.step();
  };
  const W=new Function('DriveClock','G','document','MP','Atmos','performance','setTimeout',
    'updateRun','pollInput','render',section('const DriveWake = {','function frame(now)')+'return DriveWake;')(
      C,G,doc,MP,{update(){updates++;}},{now:()=>now},schedule,step,()=>inputs++,()=>draws++);
  C.reset(0); W.start(); W.start();
  for(let i=0;i<30;i++) {
    fire();
    const n=C.ticks;
    step();
    assert.equal(C.ticks,n);
  }
  assert.equal(C.ticks,Math.floor(now*0.24));
  assert.equal(C.lost,0);
  assert.equal(W.count,30);
  assert.equal(inputs,30);
  assert.equal(updates,30);
  assert.equal(draws,0);
  const ticks=C.ticks;
  G.paused=true; fire();
  assert.equal(C.ticks,ticks);
  assert.equal(timer,null);
  G.paused=false; W.arm();
  doc.hidden=true; fire();
  assert.equal(C.ticks,ticks);
  assert.equal(timer,null);
  doc.hidden=false; W.arm();
  G.state='menu'; fire();
  assert.equal(C.ticks,ticks);
  assert.equal(timer,null);
});

test('the Node and static builds share one timer, even on a repeat build', () => {
  assert.equal(drivingPage(raw),raw);
  assert.ok(html.includes("const SR86_BUILD = '110C';"));
  assert.equal(html.split('const DriveWake = {').length,2);
  assert.equal(html.split('DriveWake.start();').length,2);
  assert.throws(()=>drivingPage(Buffer.from('<html></html>')),/Cannot apply/);
});
