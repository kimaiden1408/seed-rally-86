'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const THREE=require('../vendor/three.r128.min.js');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function section(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert.ok(i>=0&&j>i,a);
 return src.slice(i,j);
}
const {K,map,pose,select,output,blend,aim}=new Function('THREE',[
 section('const LAMP_KIND =','\n'),
 section('function smoothstep115(', 'const LIGHT_MODES ='),
 'return {K:LAMP_KIND,map:circuitMap379,pose:circuitPose379,select:lampSwitch379,output:lampOutput379,blend:blendLight379,aim:aimLight379}'
].join('\n'))(THREE);

function unit(rows,formula=false){
 const keys={},p=[],n=[],shown=[];
 for(const [owner,circuit,x,y,z,face] of rows){
  const l=keys[owner]||={kind:circuit,p:[x,y,z],n:[0,0,z>0?1:-1]};
  shown.push({l,g:K[circuit],cell:face,point379:p.length/3});
  p.push(x,y,z);n.push(...l.n);
 }
 const position=new THREE.Float32BufferAttribute(p,3),aN=new THREE.Float32BufferAttribute(n,3);
 const rig={formula,lamps:Object.values(keys),_glow:{geometry:{attributes:{position,aN}}}};
 const bank=map(rig,shown);
 function run({mode='off',side,dip,main,fog,rfog,brake,rev,rain}={}){
  pose(bank);
  const st=select({mode},rig,{},side,dip,main,fog,rfog,brake,rev,rain);
  const I=[],F=[],u={uSide:{value:0}};
  output(rig,st,I,F,u);
  return {st,I,F,side:u.uSide.value};
 }
 function damage(name,v=true){keys[name].broken=v;rig._ok=null}
 return {run,damage,position,aN,bank,rig};
}
test('Directional optics use a separate chamber even if one lens carries several functions',()=>{
 const v=unit([
   ['lamp','head',.65,.6,2],['lamp','main',.47,.62,2],['lamp','none',.7,.63,2],
   ['cluster','tail',.57,.6,-2],['cluster','rev',.48,.64,-2],['cluster','stop',.6,.66,-2],
   ['cluster','rfog',.68,.71,-2],['cluster','none',.72,.72,-2]]);
 let {st,I,F}=v.run({side:1,dip:1,fog:1});
 assert.equal(st.fog,0);
 assert.equal(F[K.head],1);assert.equal(F[K.main],0);
 assert.ok(F[K.tail]>0&&F[K.tail]<.5);assert.equal(F[K.stop],0);assert.equal(F[K.none],0);
 ({st,I,F}=v.run({main:1,rev:1,brake:1}));
 assert.equal(st.side,0);
 assert.equal(F[K.tail],0);assert.ok(F[K.stop]>=1);assert.ok(F[K.main]>1);
 assert.equal(F[K.rev],1);assert.equal(F[K.none],0);
 v.damage('cluster');
 F=v.run({rev:1,brake:1,rfog:1,main:1}).F;
 for(const k of [K.rev,K.stop,K.tail,K.rfog,K.none])assert.equal(F[k],0);
 assert.ok(F[K.main]>0);
});
test('One bulb spread over several surfaces is weighted once. Its position follows the active lens',()=>{
 const v=unit([['a','head',.5,.44,2],['a','head',.7,.44,2],['b','head',-.6,.44,2]]);
 v.run({main:1});
 const q=v.bank.groups[0];
 assert.equal(q.count,2);assert.ok(Math.abs(q.at[0])<1e-5);
 v.damage('a');v.run({dip:1});
 assert.equal(q.count,1);assert.equal(q.ratio,.5);
 const l=new THREE.SpotLight();
 aim((p,...args)=>p.set(...args),l,q);
 assert.ok(Math.abs(l.position.x+.6)<1e-6&&Math.abs(l.position.z-2.05)<1e-6);
 const ang=.27;
 v.position.setY(2,.79);v.position.needsUpdate=true;
 v.aN.setXYZ(2,0,Math.sin(ang),Math.cos(ang));v.aN.needsUpdate=true;
 v.run({dip:1});
 assert.ok(Math.abs(q.at[1]-.79)<1e-6&&Math.abs(q.axis[1]-Math.sin(ang))<1e-6);
 v.damage('b');assert.ok(v.run({side:1,main:1}).F.every(x=>x===0));
 v.damage('a',false);assert.ok(v.run({dip:1}).F[0]>0);
});
test('A centre stop lamp stays independent of combined position and brake bulbs',()=>{
 const t=unit([['a','tail',.65,.85,-2],['b','tail',-.65,.85,-2],['high','stop',0,1.3,-1.6]]);
 const side=t.run({side:1}).F;
 assert.equal(side[K.stop],0);
 t.damage('high');const stop=t.run({side:1,brake:1}).F;
 assert.equal(stop[K.stop],0);assert.ok(stop[K.tail]>side[K.tail]);
 t.damage('a');t.damage('b');t.damage('high',false);
 const last=t.run({brake:1}).F;
 assert.equal(last[K.tail],0);assert.ok(last[K.stop]>0);
});
test('Open-wheel rear warning light has no brake, reversing, sidelight or front beam connection',()=>{
 const t=unit([['rain','rfog',0,.447,-1.76]],true);
 const cmd={mode:'main',side:1,dip:1,main:1,fog:1,rfog:1,brake:1,rev:1};
 assert.ok(t.run(cmd).F.every(v=>!v));
 const {F,st}=t.run({...cmd,rain:1});
 assert.ok(st.rain&&F.every((v,i)=>i===K.rfog?v>0:v===0));
 t.damage('rain');assert.ok(t.run({rain:1}).I.every(v=>!v));
});
test('Retractable headlamps have dedicated marker lamps and only emit near the end of travel',()=>{
 const t=unit([['a','head',.52,.63,1.8],['p','drl',.57,.45,2.1]]);
 t.rig.pods={step:0};
 const marker=t.run({mode:'side',side:1});
 assert.ok(marker.I[K.drl]>0);assert.equal(marker.side,0);assert.equal(marker.I[0],0);
 const on=()=>t.run({mode:'dip',side:1,dip:1}).F[0];
 assert.equal(on(),0);t.rig.pods.step=.85;assert.ok(Math.abs(on()-.5)<1e-7);
 t.rig.pods.step=1;assert.equal(on(),1);
});
test('Assisted daytime lights dim with the position lights and extinguish on Off',()=>{
 const t=unit([['a','head',.57,.6,2],['a','drl',.64,.59,2]]);
 assert.equal(t.run().I[K.drl],0);
 const day=t.run({mode:'auto'}).I[K.drl];
 const low=t.run({mode:'auto',side:1,dip:1}).I[K.drl];
 assert.ok(day>low&&low>0);
});
test('Lighting flags survive binary and presence packets with older receivers still seeing seven lamp bits',()=>{
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const build=s=>new Function('clamp',s+'\nreturn MPS')(clamp);
 const m=build(section('const MPS_PH =','// Where a car is h seconds'));
 for(let fl=0;fl<256;fl++){
  const s={...m.blank(),fl,t:10,rs:171,gr:!!(fl&1),gh:!!(fl&2),ph:['grid','run','fin','out'][fl>>2&3]};
  const b=m.toB(s),j=m.toJ(s);
  assert.equal(b.byteLength,103);assert.equal(j.length,47);
  assert.equal(j[27],fl&127);assert.equal(new Uint8Array(b)[62],fl&127);
  for(const v of [m.fromB(b),m.fromJ(j)]){
   for(const k of ['fl','ph','gr','gh','rs'])assert.equal(v[k],s[k]);
  }
 }
});
test('The current standalone build ships the same inspection controls and lights dialog as the game',()=>{
 const path=require('node:path'),fs=require('node:fs'),n=src.match(/const SR86_BUILD = '(\d+)'/)[1];
 const folder=path.join(__dirname,'../src/round'+n);
 const file=fs.readdirSync(folder).find(f=>f.endsWith('-Solo.html'));
 assert.ok(file,'missing offline build');
 const solo=fs.readFileSync(path.join(folder,file),'utf8');
 const controls=s=>[...s.slice(s.indexOf('<button id="inspectFab"'),s.indexOf('<script type="text/plain" id="sr86earthw"')).matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
 assert.ok(controls(src).includes('lights379'));
 assert.deepEqual(controls(solo),controls(src));
 assert.equal((solo.match(/id="lights379"/g)||[]).length,1);
 assert.ok(solo.includes('function lightStand379('));
 assert.ok(!solo.includes('<script src='));
});
