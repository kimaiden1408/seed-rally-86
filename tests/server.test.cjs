'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const {once} = require('node:events');
const {spawn} = require('node:child_process');

const WebSocket = require('ws');
const {randomInt} = require('node:crypto');
const {setTimeout:wait} = require('node:timers/promises');

async function start(t) {
  const cwd = path.join(__dirname,'..');
  const listener = net.createServer().listen(0,'127.0.0.1');
  await once(listener,'listening');
  const {port} = listener.address();
  await new Promise(r=>listener.close(r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'sr86-'));
  const server = spawn(process.execPath,['server.js'],{cwd,
    env:{...process.env,PORT:String(port),DATA_DIR:dir},stdio:['ignore','pipe','inherit']});
  const exited = once(server,'exit');
  t.after(async()=>{
    server.kill();
    await exited;
    fs.rmSync(dir,{recursive:true,force:true});
  });
  await Promise.race([once(server.stdout,'data'),exited.then(()=>{throw Error('server startup failed');})]);
  return {port,cwd};
}

test('local renderer, compressed courses and conditional requests', {timeout:30000}, async t => {
  const {port,cwd} = await start(t);
  const url = 'http://127.0.0.1:'+port+'/';
  const get = (p,accept,extra={},method='GET')=>fetch(url+p,{headers:{'accept-encoding':accept,...extra},method});
  const bytes = async r=>Buffer.from(await r.arrayBuffer());
  const js='vendor/three.r128.min.js', course='real/turini.json';
  const expected = require('../src/round110c/page.cjs')(fs.readFileSync(path.join(cwd,'index.html')));
  assert.ok(expected.includes("const SR86_BUILD = '110C';"));
  const response = await get('','gzip');
  assert.equal(response.headers.get('content-encoding'),'gzip');
  assert.ok((await bytes(response)).equals(expected));
  const renderer = await get(js,'gzip');
  assert.equal(renderer.headers.get('content-encoding'),'gzip');
  assert.ok((await bytes(renderer)).equals(fs.readFileSync(path.join(cwd,js))));
  const [a,b,c] = await Promise.all(['gzip','identity','gzip;q=0'].map(enc=>get(course,enc)));
  const body=fs.readFileSync(path.join(cwd,course)), tag=a.headers.get('etag');
  assert.ok(tag);
  assert.equal(a.headers.get('content-encoding'),'gzip');
  for (const r of [a,b,c]) {
    assert.equal(r.status,200);
    assert.equal(r.headers.get('etag'),tag);
    if(r!==a) assert.equal(r.headers.get('content-encoding'),null);
    assert.ok((await bytes(r)).equals(body));
  }
  const cached=await get(course,'identity',{'if-none-match':tag});
  assert.equal(cached.status,304);
  const head=await get(course,'identity',{},'HEAD');
  assert.equal(Number(head.headers.get('content-length')),body.length);
  assert.equal((await bytes(head)).length,0);
  for(const p of ['real/no_course_here.json','voice/zz9-zz.mp3']){
    const missing=await get(p,'identity');
    assert.equal(missing.status,404);
    await bytes(missing);
  }
});

test('eight local drivers exchange race updates during a cold course fetch', {timeout:30000}, async t=>{
  const {port}=await start(t);
  const clients=[],room='race-27-test';
  const alphabet='abcdefghijkmnpqrstuvwxyz23456789';
  async function until(predicate) {
    const end=performance.now()+8000;
    while(!predicate()) {
      if(performance.now()>end) throw Error('race relay timed out');
      await wait(5);
    }
  }
  try {
    for(let i=0;i<8;i++){
      const ws=new WebSocket('ws://127.0.0.1:'+port+'/ws');
      const data=[],messages=[];
      clients.push({ws,data});
      ws.on('message',(b,binary)=>binary?data.push(b):messages.push(JSON.parse(b.toString())));
      await once(ws,'open');
      const key=Array.from({length:24},()=>alphabet[randomInt(alphabet.length)]).join('');
      ws.send(JSON.stringify({t:'hello',key,name:'Local driver '+i}));
      await until(()=>messages.some(x=>x.t==='welcome'));
      ws.send(JSON.stringify({t:'join',room,rid:i+1}));
      await until(()=>messages.some(x=>x.rid===i+1 && x.peers.length===i+1));
    }
    const download=fetch('http://127.0.0.1:'+port+'/real/a24_unlimited.json').then(async r=>{
      assert.equal(r.status,200);
      assert.ok((await r.arrayBuffer()).byteLength>0);
    });
    for(let tick=0;tick<30;tick++) {
      for(const [i,c] of clients.entries()) {
        const payload=Buffer.alloc(80);
        payload[0]=i;
        payload[1]=tick;
        c.ws.send(Buffer.concat([Buffer.from([0xf1,room.length]),Buffer.from(room),payload]));
      }
      await wait(34);
    }
    await download;
    await until(()=>clients.every(c=>c.data.length>=210));
    for(const [i,c] of clients.entries()) {
      const received=new Set(c.data.map(b=>b.readUInt16BE(b.length-80)));
      assert.equal(c.data.length,210);
      for(let j=0;j<8;j++) for(let k=0;k<30;k++) assert.equal(received.has(256*j+k),i!==j);
    }
  } finally {
    for(const {ws} of clients) ws.terminate();
  }
});
