'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(a,b){
 const i=src.indexOf(a),j=src.indexOf(b,i+1);
 assert.ok(i>=0&&j>i,a);
 return src.slice(i,j);
}
const {set,signal,select,touch,build,windows,faces,stock,V,cells,K}=new Function([
 section('const LAMP_KIND =','\n'),
 section('const f2V = {','\n};')+'\n};',
 section('function clipConvex(', '\n}')+'\n}',
 section('const TURN_WINDOWS380=','function circuitMap379('),
 'return {set:setSignal380,signal:pulse380,select:indicate380,touch:tapLights380,build:turnSurface380,windows:turnWindows380,faces:stationFaces380,stock:TURN_WINDOWS380,V:f2V,cells:signalCells380,K:LAMP_KIND}'
].join('\n'))();
test('Each signal starts on and changes at the same simulation instant at 15 through 240 Hz',()=>{
 for(const hz of [15,20,24,25,30,48,50,59,60,72,75,90,100,120,144,165,240]){
  const r={},st={};set(r,3);
  let last=0,changes=0;
  for(let i=0;i<hz*20;i++){
   signal(r,st,1/hz,0);
   assert.equal(st.turn380,(i*3)%(hz*2)<hz?3:0,hz+' Hz frame '+i);
   if(last!==st.turn380)changes++;
   last=st.turn380;
  }
  assert.equal(changes,60);
 }
});
test('A turn cancels on return after steering into that turn and hazards stay on',()=>{
 for(const mode of [1,2,3]){
  const r={},st={},x=mode===2?-1:1;
  set(r,mode);signal(r,st,.01,-x*.24);
  assert.equal(st.turn380,mode);
  signal(r,st,.01,0);assert.equal(st.turn380,mode);
  signal(r,st,.01,x*.21);assert.equal(st.turn380,mode);
  signal(r,st,.01,x*.04);assert.equal(st.turn380,mode);
  signal(r,st,.01,x*.015);assert.equal(st.turn380,mode===3?3:0);
  for(const recorded of [3,0,2,1]){
   signal(r,st,.8,-x,recorded);
   assert.equal(st.turnL,recorded&1);
   assert.equal(st.turnR,(recorded>>1)&1);
  }
 }
 const r={formula:true},st={};
 set(r,3);signal(r,st,.5,0,3);
 assert.equal(st.turn380,0);assert.equal(r.switch380,undefined);
});
test('Touch light gestures select one command per tap or swipe and discard cancelled contacts',()=>{
 const G={mesh:{},state:'run'},cb={},C={lights:0,fog:0,cycle(){this.lights++},cycleFog(){this.fog++}};
 const tap=new Function('G','CarLights',[set,select,touch,'return tapLights380'].join('\n'))(G,C);
 const btn={style:{},setAttribute(){},setPointerCapture(){},addEventListener(t,f){cb[t]=f}};
 tap(btn);
 const begin={button:0,clientX:50,clientY:50,pointerId:1,preventDefault(){}};
 function move(dx,dy,end='pointerup'){
  cb.pointerdown(begin);cb[end]({...begin,clientX:50+dx,clientY:50+dy});
  if(end==='pointerup')cb.click({detail:1});
 }
 move(2,2);assert.equal(C.lights,1);
 move(-24,2);assert.equal(G.mesh.switch380.mode,1);
 move(42,0);assert.equal(G.mesh.switch380.mode,2);
 move(0,-31);assert.equal(G.mesh.switch380.mode,3);
 move(0,-31);assert.equal(G.mesh.switch380.mode,0);
 move(0,32);assert.equal(C.fog,1);
 move(0,0,'pointercancel');cb.pointerup(begin);assert.equal(C.lights,1);
 cb.click({detail:0});assert.equal(C.lights,2);
 G.state='menu';move(-30,0);assert.equal(G.mesh.switch380.mode,0);
});
test('Both returns of every moulded lens keep winding, consistent UVs and one owner through the bend',()=>{
 for(const [num,designs]of Object.entries(stock)){
  const old={p:[0,0,1]},r={lamps:[old]};
  windows(r,+num);windows(r,+num);
  assert.equal(r.lamps.length,1+2*designs.length);
  assert.equal(r.stock380,1);assert.equal(r.lamps[0],old);
  for(const l of r.lamps.slice(1)){
   const skin=l.skin380;
   const p=[],n=[],U=[],tris=[];
   faces(skin,{u0:0,u1:1,v0:0,v1:1},(x,y,z,a,u,v,k,s,t,asp)=>{
     n.push(a);U.push(u);assert.ok(asp<0);return p.push([x,y,z])-1;
   },tris,10);
   const courses=[1,2,3,4,5,6,7,8,9,10,14,48].includes(+num)?12:1;
   assert.equal(tris.length,(skin.stations.length-1)*6*courses);
   assert.equal(p.length,skin.stations.length*(courses+1));
   if([1,2,3,4,5,6,7,8,9,10,14,48].includes(+num))for(const [j,q] of skin.stations.entries()){
     const row=p.slice(j*13,j*13+13);
     const distance=(a,b)=>Math.hypot(...V.sub(a,b));
     assert.ok(distance(row[0],q.a)<1e-8&&distance(row.at(-1),q.b)<1e-8);
     assert.ok(distance(row[6],V.mul(V.add(q.a,q.b),.5))<1e-8);
     const peaks=[1,3,5,7,9,11];
     for(const [h,id] of peaks.entries()){
       const m=V.add(q.a,V.mul(V.sub(q.b,q.a),(h+1)/7));
       assert.ok(Math.abs(distance(row[id],m)-.00135*Math.min(1,q.u*12,(1-q.u)*12))<1e-8);
     }
   }
   assert.ok(U[0]===0&&U.at(-1)===1);
   assert.ok(U.every((v,k)=>!k||v>=U[k-1]));
   for(let j=0;j<tris.length;j+=3){
    const [a,b,c]=tris.slice(j,j+3);
    const d=V.cross(V.sub(p[b],p[a]),V.sub(p[c],p[a]));
    assert.ok(V.dot(d,n[a])>1e-9,num+' winding '+j);
   }
   assert.ok(l.r>0&&l.p.every(Number.isFinite));
  }
 }
});
test('Three-door vertical lamp places turn, reverse and stop in the correct order on both sides',()=>{
 for(const h of [-1,1]){
  const l={kind:'tail',p:[h*.638,.932,-1.991]},s=[.16,.11,.025,-.053,-.085].map((v,i)=>({
   poly:[[0,v],[.03,v],[.015,v-.04]],l,g:3,cell:['tred','tround','tref','rev','tred'][i]
  }));
  cells({num380:31},s);
  assert.deepEqual(s.map(p=>p.g),[h===1?10:11,h===1?10:11,K.rev,K.tail,K.tail]);
  assert.equal(s.filter(p=>p.bulb).length,3);
  assert.equal(s[0].bulb[0],-.079*h);
 }
});
test('Two horizontal sockets divide a single clear band without losing area or changing cover ownership',()=>{
 for(const h of [-1,1]){
  const l={kind:'tail',p:[h*.645,.748,-2.088]},a=-.109*h,b=.047*h;
  const s=[{l,cell:'rev',g:K.rev,poly:[[a,-.024],[b,-.024],[b,.029],[a,.029]]}];
  cells({num380:26},s);
  assert.equal(s.length,2);
  assert.equal(s[1].l,l);assert.equal(s[1].g,h>0?10:11);
  const area=q=>Math.abs(q.poly.reduce((p,[x,y],i,A)=>{
    const [X,Y]=A[(i+1)%A.length];return p+x*Y-y*X;
  },0))/2;
  assert.ok(Math.abs(area(s[0])+area(s[1])-.156*.053)<1e-10);
  assert.ok(s[0].poly.every(([x])=>x*h<=-.027999));
  assert.ok(s[1].poly.every(([x])=>x*h>=-.028001));
 }
});
test('Network flags retain both indicators, race flags, phase and seven legacy lights in 103 bytes',()=>{
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const m=new Function('clamp',section('const MPS_PH =','// Where a car is h seconds')+'\nreturn MPS')(clamp);
 for(let fl=0;fl<1024;fl++){
  const s={...m.blank(),fl,t:10,rs:201,gr:!!(fl&1),gh:!!(fl&2),ph:['grid','run','fin','out'][fl>>2&3]};
  const b=m.toB(s),j=m.toJ(s);
  assert.equal(b.byteLength,103);assert.equal(j.length,47);
  assert.equal(j[27],fl&127);assert.equal(new Uint8Array(b)[62],fl&127);
  for(const v of [m.fromB(b),m.fromJ(j)]){
   for(const k of ['fl','ph','gr','gh','rs'])assert.equal(v[k],s[k]);
  }
 }
});
test('Replay step keeps switch, flasher phase and all 255 pop-up positions independent',()=>{
 const pack=new Function('CarLights','G',section('const RLIGHT =','\n')+
   '\nconst F=new Float32Array(53),o=0;'+section('F[o + 52]','    F[o + 53]')+'return F[52]');
 const RLIGHT=['off','side','dip','main','auto'],RFOG=['auto','on','off','front'];
 for(const mode of RLIGHT)for(const fogMode of RFOG)for(let turn380=0;turn380<4;turn380++)for(let i=0;i<=254;i++){
  const st={dip:i%2,main:i%3===0,turn380};
  const v=pack({mode,fogMode,st},{mesh:{pods:{step:i/254}}});
  assert.equal(RLIGHT[v>>2&7],mode);
  assert.equal(RFOG[v&3],fogMode);
  assert.equal(v>>5&3,turn380);
  const data=Math.round(v%1*1024);
  assert.equal(data&255,i+1);assert.equal(!!(data&512),st.main);
  assert.equal((data>>8)&1,st.dip);
 }
});
test('Formed turn lenses keep their amber cover visible between flashes',()=>{
  for(const num of [1,2,3,4,5,6,7,8,9,10,48]){
    const rig={lamps:[]};
    windows(rig,num);
    const segs=rig.lamps.map(l=>({l,g:K.none,cell:'tamb'}));
    cells(rig,segs);
    assert.ok(segs.length>=2);
    for(const s of segs){
      assert.equal(s.skin380.exposed393,true);
      assert.equal(s.g,s.l.p[0]>0?10:11);
      faces(s.skin380,{u0:0,u1:1,v0:0,v1:1},(x,y,z,n,u,v,g,a,b,aspect)=>{
        assert.ok(aspect>0);
        return 0;
      },[],s.g);
    }
  }
});
