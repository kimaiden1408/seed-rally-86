'use strict';
// Playwright exercises the shipped race menu and local WebSocket service.
// The contexts deliberately prefer different solo tyres and run without WebRTC.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const origin = 'http://127.0.0.1:' + (process.env.PORT || '8080');
const software = process.argv.includes('--software');
async function race() {
  const browser = await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH || undefined,
    args:software ? ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] : []
  });
  const errors = [], pages = [];
  const until = (page,fn) => page.waitForFunction(fn,null,{timeout:90000});
  async function driver(model) {
    const page = await browser.newPage({viewport:{width:640,height:360}});
    pages.push(page);
    page.on('pageerror',err=>errors.push(err.message));
    await page.route('**/*',r=>r.request().url().startsWith(origin+'/') ? r.continue() : r.abort());
    await page.addInitScript(tyre=>{
      window.RTCPeerConnection = undefined;
      localStorage.setItem('sr86.gfx','"vlow"');
      localStorage.setItem('sr86.tyres',JSON.stringify(tyre));
    },model);
    await page.goto(origin+'/#202/midday/clear',{waitUntil:'domcontentloaded',timeout:90000});
    await until(page,()=>typeof G==='object' && G.T && typeof MP==='object');
    await page.locator('#mode_mp').click();
    await until(page,()=>Rally.mode==='mp' && MP.avail);
    console.log('Race menu ready with solo tyre preference',model);
    return page;
  }
  try {
    const host = await driver('ring');
    const guest = await driver('classic');
    await host.locator('#go').click();
    await until(host,()=>MP.game && MP.host && MP.cfg && MP.code);
    const code = await host.evaluate(()=>MP.code);
    console.log('Hosting local race');
    await guest.locator('#mpCode').fill(code);
    await guest.locator('#mpJoin').click();
    await Promise.all(pages.map(p=>until(p,()=>MP.cfg && MP.drivers().length===2 && !!G.T.mpKey)));
    console.log('Both drivers joined and loaded the stage');
    await guest.locator('#go').click();
    await until(host,()=>MP.drivers().some(p=>!p.sameTab && p.presence.rdy));
    await host.locator('#go').click();
    await Promise.all(pages.map(p=>until(p,()=>MP.racing() && G.state==='run' && MP.gr.length===2)));
    console.log('Both cars started');
    await Promise.all(pages.map(p=>p.keyboard.down('ArrowUp')));
    await Promise.all(pages.map(p=>until(p,()=>G.car.u>1 && G.time>2 && MP.rivals.size===1 &&
      [...MP.rivals.values()].every(r=>r.sN && r.sN.V && Math.hypot(...r.sN.V)>1))));
    const rows = await Promise.all(pages.map(p=>p.evaluate(()=>({
      stage:G.T.mpKey,seed:G.T.seed,car:G.spec.id,slot:MP.slot,preferred:Tyres.mode,
      solver:G.ftOn?'ring':'classic',round:MP.round,speed:G.car.u,ticks:DriveClock.ticks,
      dropped:DriveClock.lost,timerUpdates:DriveWake.count,rivals:MP.rivals.size,remoteSpeed:Math.hypot(...[...MP.rivals.values()][0].sN.V)
    }))));
    console.log(rows);
    assert.deepEqual(rows.map(r=>r.preferred),['ring','classic']);
    assert.equal(rows[0].stage,rows[1].stage);
    assert.equal(rows[0].round,rows[1].round);
    assert.notEqual(rows[0].slot,rows[1].slot);
    assert.ok(rows.every(r=>r.solver==='classic' && r.ticks>0 && r.rivals===1 && r.remoteSpeed>0));
    assert.deepEqual(errors,[]);
  } catch(err) {
    console.error('Page errors',errors);
    for(const p of pages) console.log(await p.evaluate(()=>({
      mode:Rally.mode,state:G.state,phase:MP.phase,available:MP.avail,ready:MP.rdy,
      host:MP.host,drivers:MP.drivers().length,stage:G.T.mpKey,go:document.querySelector('#go').textContent,
      note:document.querySelector('#mpNote').textContent
    })).catch(()=>null));
    throw err;
  } finally {await browser.close();}
}
race().catch(err=>{console.error(err);process.exitCode=1;});
