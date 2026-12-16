'use strict';
// Optional Playwright probe for the local race server. Use a fresh browser
// context, keep live map and race services out of the measurements.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const origin = 'http://127.0.0.1:' + (process.env.PORT || '8080');
const has = flag => process.argv.includes('--'+flag);

async function roads(page) {
  const files = fs.readdirSync(path.join(__dirname,'../real'))
    .filter(f=>f.endsWith('.json') && f!=='shuto_net.json');
  assert.equal(files.length,56);
  let points = 0;
  for (const file of files) {
    const n = await page.evaluate(async name=>{
      const response = await fetch('/real/'+name);
      if (!response.ok) throw Error(name+' '+response.status);
      const T = rwStageOf(rwPackIn(await rwGunzip(await response.arrayBuffer())));
      if (!T.pts.every(p=>[p.x,p.y,p.z,p.h,p.w].every(Number.isFinite) && p.w>0)) throw Error(name);
      return T.pts.length;
    },file);
    assert.ok(n>0,file);
    points += n;
  }
  console.log({courses:files.length,points});
}
async function rally(page) {
  await page.exposeFunction('crewProgress',row=>console.log(row));
  await page.evaluate(async()=>{
    pickCar(CARS.find(q=>q.id==='katana_evo'));
    Rally.cfg = {...Rally.cfg,ev:'fast',len:'short',seed:'86',lvl:'national'};
    const st=Rally.create(), P=rallyPlan(st.cfg), Rg=REGIONS.fast;
    try {
      for (let s=0;s<P.stages.length;s++) {
        const g=P.stages[s], T=dressRoad(rallyStageT(g,st.cfg.ev),rallyCond(st.cfg,g),Rg,g.clock-Rg.tz);
        const sim=simStage(st,s,T), live=RivalSim.stage(st,s,T,sim);
        await new Promise((resolve,reject)=>{
          const id=setTimeout(()=>reject(Error('rally timeout')),600000);
          RivalSim.whenDone(live,()=>{clearTimeout(id);resolve();});
        });
        // The user car does not enter the worker pool. Supply a synthetic
        // time for the standings so the next stage can be scored.
        const res=finishStage(st,s,sim,300,'ok');
        const paths=live.res.filter(r=>r?.path?.length).length;
        await window.crewProgress({stage:s+1,paths,estimated:res.estimated.length,ms:live.ms});
        if (paths!==15 || live.got!==live.n || res.estimated.length) throw Error('rival simulation failed');
      }
    } finally {RivalSim.stop();}
  });
}
async function drive(page) {
  const mobile=has('touch');
  if (mobile) await page.locator('#go').tap();
  else await page.evaluate(()=>{pickCar(CARS.find(q=>q.id==='katana_evo'));startRun();G.cd=0.03;});
  await page.waitForFunction(()=>G.state==='run',null,{timeout:60000});
  const still = await page.evaluate(async()=>{
    const tri=[],calls=[];
    for(let i=0;i<16;i++) {
      await new Promise(requestAnimationFrame);
      if (i>=10) {tri.push(renderer.info.render.triangles);calls.push(renderer.info.render.calls);}
    }
    return {tri,calls,scale:Gfx.scale,car:G.spec.id,webgl2:renderer.capabilities.isWebGL2};
  });
  console.log(still);
  if (has('webgl1')) assert.equal(still.webgl2,false);
  if (has('stall')) {
    // Hold only the animation callbacks. The event loop, input and timers stay
    // available, as when presentation waits on a slow renderer.
    const result=await page.evaluate(async()=>{
      const raf=window.requestAnimationFrame;
      const held=[];
      window.requestAnimationFrame=fn=>{ held.push(fn); return -held.length; };
      try {
        // Let the callback already in the browser's queue run once.
        await new Promise(resolve=>raf.call(window,resolve));
        const a=DriveClock.active, t=DriveClock.ticks, l=DriveClock.lost;
        const f=renderer.info.render.frame,w=DriveWake.count;
        await new Promise(resolve=>setTimeout(resolve,2000));
        return {renders:renderer.info.render.frame-f, timerUpdates:DriveWake.count-w,
          elapsed:DriveClock.active-a, simulated:(DriveClock.ticks-t)/240, lost:DriveClock.lost-l};
      } finally {
        window.requestAnimationFrame=raf;
        for (const cb of held) raf.call(window,cb);
      }
    });
    console.log('Delayed presentation',result);
    assert.equal(result.renders,0);
    assert.ok(result.timerUpdates>0 && result.simulated>1.5);
    assert.equal(result.lost,0);
    assert.ok(Math.abs(result.elapsed-result.simulated)<1/240);
  }
  const session=mobile ? await page.context().newCDPSession(page) : null;
  async function press(...buttons) {
    const points=await Promise.all(buttons.map(async (button,id)=>{
      const box=await page.locator('[data-t='+button+']').boundingBox();
      assert.ok(box,button);
      return {x:box.x+box.width/2,y:box.y+box.height/2,id};
    }));
    await session.send('Input.dispatchTouchEvent',{type:points.length?'touchStart':'touchEnd',touchPoints:points});
  }
  if (mobile) await press('gas');
  else await page.keyboard.down('ArrowUp');
  const report=await page.evaluate(async()=>{
    const t=performance.now(),s=G.time,l=DriveClock.lost,v=DriveClock.ticks,st=DriveClock.stamp,w=DriveWake.count;
    let prev=t;
    const dt=[];
    while(performance.now()-t<8000){
      await new Promise(requestAnimationFrame);
      const now=performance.now();
      dt.push(now-prev);
      prev=now;
    }
    dt.sort((a,b)=>a-b);
    return {wallMs:prev-t,frames:dt.length,simSeconds:G.time-s,activeMs:DriveClock.stamp-st,
      ticks:DriveClock.ticks-v,timerUpdates:DriveWake.count-w,pendingTicks:DriveClock.pending,lostSeconds:DriveClock.lost-l,
      p50:dt[Math.floor(dt.length*.5)],p95:dt[Math.ceil(dt.length*.95)-1]};
  });
  assert.ok(report.ticks>0 && report.simSeconds>0);
  console.log(report);
  if (mobile) {
    await press('gas','left');
    await page.waitForFunction(()=>touch.gas && touch.left && inp.throttle>0 && Math.abs(inp.req)>0);
    await press();
    await page.waitForFunction(()=>!touch.gas && !touch.left);
  } else await page.keyboard.up('ArrowUp');
  await page.evaluate(async()=>{
    togglePause();
    const ticks=DriveClock.ticks;
    await new Promise(r=>setTimeout(r,1200));
    if(!G.paused || DriveClock.ticks!==ticks) throw Error('pause advanced simulation');
    togglePause();
  });
  await page.waitForFunction(()=>!G.paused && DriveClock.left===0);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
    args:has('software') ? ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] : []});
  try {
    const errors=[];
    const page=await browser.newPage(has('touch') ?
      {viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2} :
      {viewport:{width:800,height:450}});
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
    await page.addInitScript(force=>{
      localStorage.setItem('sr86.gfx','"vlow"');
      if (force) {
        const get=HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext=function(k,...rest){return k==='webgl2'?null:get.call(this,k,...rest);};
      }
    },has('webgl1'));
    await page.goto(origin+'/#202/midday/clear',{waitUntil:'domcontentloaded',timeout:90000});
    await page.waitForFunction(()=>typeof G==='object' && !!G.T,null,{timeout:60000});
    console.log(await page.evaluate(()=>({seed:G.T.seed,gpu:Gfx.gpu,level:Gfx.level})));
    if(has('roads')) await roads(page);
    if(has('rally')) await rally(page);
    if(!has('roads') && !has('rally')) await drive(page);
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
