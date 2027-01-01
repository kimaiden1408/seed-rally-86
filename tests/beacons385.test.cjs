'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function section(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert.ok(i>=0&&j>i,a);
 return src.slice(i,j);
}
const G={state:'run',mesh:{}};
const {append,draw,points,select,tap}=new Function('G','flash','CarLights',
 section('function roofUnits385(','function turnWindows380(')+
 section('function tapLights380(','function circuitMap379(')+
 'return {append:roofUnits385,draw:roofFaces385,points:roofHalo385,select:beacon385,tap:tapLights380}'
)(G,()=>{},{});
const bar=()=>({roof385:[0,1,2,3].map((i)=>{
 const side=i%2?-1:1,bar=i<2;
 return {bar,side,p:bar?[.406*side,2.094,.266]:[.62*side,1.967,-2.12],unit:bar?'lightbar':side===1?'beaconL':'beaconR'};
}),lamps:[]});

test('The roof bar keeps two independently breakable lenses and the rear domes have their own mounts',()=>{
 const stock=Array.from({length:25},(_,j)=>({name:j})),r=bar();
 r.lamps.push(...stock);append(r);
 assert.deepEqual(r.lamps.slice(0,25),stock);
 const extra=r.lamps.slice(25);
 assert.deepEqual(extra.map(l=>l.optic376),['lightbar','lightbar','beaconL','beaconR']);
 const position=[],g=[],rgb=[],n=[],radius=[];
 for(const [i,l]of extra.entries()){
   points(l,position,n,radius,g,rgb,{r:.1,g:1,b:.38});
   assert.equal(l._gp.length,i<2?3:4);
   for(const j of l._gp){
     assert.equal(g[j],15+i);assert.ok(radius[j]>.05);
     assert.ok(Math.abs(Math.hypot(...n.slice(3*j,3*j+3))-1)<1e-6);
   }
   const vertices=[],index=[];
   draw(l,{u0:0,u1:1,v0:0,v1:1},(...p)=>vertices.push(p)-1,index);
   assert.equal(index.length/3,i<2?154:126);
   assert.equal(vertices.length,i<2?85:71);
   for(const [x,y,z,normal,u,v,group]of vertices){
     assert.ok([x,y,z,...normal,u,v].every(Number.isFinite));
     assert.equal(group,15+i);assert.ok(Math.abs(Math.hypot(...normal)-1)<1e-6);
     assert.ok(x*l.roof385.side>0);
   }
   for(let j=0;j<index.length;j+=3)assert.equal(new Set(index.slice(j,j+3)).size,3);
 }
 assert.equal(g.length,14);
});

test('Lights freeze, resume and reverse with the local race clock and cannot activate on an unequipped car',()=>{
 const r=bar(),s={};
 for(const hz of [15,24,30,50,60,90,144,240]){
   for(let t=-2*hz;t<3*hz;t++){
     select(r,s,true,t/hz);
     const x=Math.sin(s.angle385),z=Math.cos(s.angle385);
     assert.equal(s.roof385,true);
     select(r,s,true,t/hz+.5);
     assert.ok(Math.abs(x-Math.sin(s.angle385))<1e-10);
     assert.ok(Math.abs(z-Math.cos(s.angle385))<1e-10);
   }
 }
 select({},s,true,.25);assert.equal(s.roof385,false);
 select(r,s,false,15);assert.equal(s.angle385,0);
});

test('Diagonal roof gesture toggles once per contact and ignores cancelled touches and the menu',()=>{
 G.mesh=bar();
 const e={},q={style:{},setAttribute(){},setPointerCapture(){},addEventListener(name,fn){e[name]=fn}};
 tap(q);
 const start={pointerId:2,button:0,clientX:55,clientY:61,preventDefault(){}};
 const swipe=(x,cancel=false)=>{
  e.pointerdown(start);
  e[cancel?'pointercancel':'pointerup']({...start,clientX:x,clientY:28});
  if(!cancel)e.click({detail:1});
 };
 swipe(96);assert.equal(G.mesh.beacons385,true);
 swipe(12,true);assert.equal(G.mesh.beacons385,true);
 swipe(12);assert.equal(G.mesh.beacons385,false);
 G.state='menu';swipe(96);assert.equal(G.mesh.beacons385,false);
});

test('All 2,048 light flag combinations survive both network codecs and keep the legacy light byte unchanged',()=>{
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const m=new Function('clamp',section('const MPS_PH =','// Where a car is h seconds')+'\nreturn MPS')(clamp);
 for(let fl=0;fl<2048;fl++){
   const s={...m.blank(),fl,t:81,rs:241,gr:!!(fl&1),gh:!!(fl&2),ph:['grid','run','fin','out'][fl>>2&3]};
   const b=m.toB(s),j=m.toJ(s);
   assert.equal(b.byteLength,103);assert.equal(j.length,47);
   assert.equal(j[27],fl&127);assert.equal(new Uint8Array(b)[62],fl&127);
   for(const v of [m.fromB(b),m.fromJ(j)])for(const k of ['fl','ph','gr','gh','rs'])assert.equal(v[k],s[k]);
 }
});

test('The replay switch is separate from the manual gate and all road light modes',()=>{
 const pack=new Function('CarLights','G','inp',section('const RLIGHT =','\n')+
   '\nconst F=new Float32Array(53),o=0;'+section('F[o + 52]','    F[o + 53]')+'return F[52]');
 const rig={mesh:{...bar(),design:{sp332:true}}};
 for(const [i,mode]of ['off','side','dip','main','auto'].entries())
 for(const [j,fogMode]of ['auto','on','off','front'].entries())
 for(const turn380 of [0,1,2,3])for(const auto of [false,true])for(const roof385 of [false,true]){
   const v=pack({mode,fogMode,st:{turn380,roof385}},rig,{auto});
   assert.equal(v&127,i*4+j+32*turn380);
   assert.equal(!!(v&128),!auto);
   assert.equal(!!(v&256),roof385);
 }
});
