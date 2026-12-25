'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const refs=require('../src/round109/sources.json');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const start=html.indexOf('const GB107 = {');
const end=html.indexOf('// Local-coordinate construction.',start);
assert.ok(start>=0&&end>start);
const {profiles,driver,trip,draw}=new Function(html.slice(start,end)+
  'return {profiles:GB107,driver:worksDriver107,trip:readTrip109,draw:fasciaAtlas109};')();

test('each competition cabin has a photo, wheel, trim and enough switch labels',()=>{
  assert.deepEqual(refs.map(q=>q.id).sort(),Object.keys(profiles).sort());
  for(const {id,source,photo} of refs) {
    for(const url of [source,photo])assert.equal(new URL(url).protocol,'https:');
    const p=profiles[id];
    const defaults=Object.freeze({wheel:Object.freeze({style:'dish',t:0.0155})});
    const d=driver({id,cls:'B'},defaults);
    assert.equal(p.legends.split(' ').length,p.panel[2],id);
    assert.equal(d.wheel.works,p.cut);
    assert.equal(d.colors.belt,'#'+p.cloth[2]);
    assert.equal(driver({id,cls:'A'},defaults),defaults);
    assert.ok(p.gauges.every(([,x,,r])=>x+r+(p.bezel||5)<=p.brow[1]||x<0),id);
  }
  assert.equal(profiles.mamba_tc.cut,'maB276');
  assert.equal(profiles.vespera_sc.cut,'ve037');
  assert.equal(profiles.ardent_5t.gauges.filter(g=>g[0]===14).length,1);
});

test('trip reads km, speed, stage seconds and average speed and follows rewind or restart',()=>{
  const t={set(...x){this.values=x;}};
  trip(t,1500,60,12,16);
  assert.deepEqual(t.values,[1.5,72,60,90]);
  trip(t,750,30,0,0);
  assert.deepEqual(t.values,[0.75,0,30,90]);
  trip(t,0,0,0,0);
  assert.deepEqual(t.values,[0,0,0,0]);
  trip(t);
  assert.deepEqual(t.values,[0,0,0,0]);
});

test('switch faces, timing graphics and the second speedometer stay in the two spare dial cells',()=>{
  const boxes=[];
  // Rotated scale ticks are checked via their enclosing dial circles.
  let depth=0;
  draw({save(){depth++;}, restore(){depth--;},translate(x,y){if(depth===1) assert.deepEqual([x,y],[2048,1024]);},
    rotate(){},beginPath(){},fill(){},fillText(){},
    arc(x,y,r){boxes.push([x-r,y-r,x+r,y+r]);},
    fillRect(x,y,w,h){if(depth===1)boxes.push([x,y,x+w,y+h]);}
  });
  assert.equal(depth,0);
  assert.ok(boxes.length>120);
  for(const [x,y,u,v] of boxes) assert.ok(x>=0&&y>=0&&u<=512&&v<=256,[x,y,u,v].join(','));
});

const ma=new Function(html.slice(html.indexOf('const MA_FACES237='),html.indexOf('function dashShell109('))+
  'return {angle:maAngle237,face:maFace237,alarm:maAlarm237,hoop:maHoop237};')();

test('Mamba TC · the four RAC gauges clear the fascia, each other and the left vent',()=>{
  const profile=profiles.mamba_tc;
  const driverView=driver({id:'mamba_tc',cls:'B'},{wheel:{}});
  assert.equal(driverView.wheel.mark,true);
  assert.equal(driverView.colors.belt,'#ce192e');
  assert.deepEqual(profile.gauges.map(g=>g[0]),[1,2,3,9]);
  for(const [i,[id,x,y,r]] of profile.gauges.entries()){
    assert.ok(x+370+r+6<=595&&x+370-r-6>=215&&y-r>=14&&y+r<=190);
    for(const [,a,b,c] of profile.gauges.slice(i+1))assert.ok(Math.hypot(a-x,b-y)>r+c+12);
    const uv=ma.face(id,[0,0,0],r);
    const A=uv([r,r,0]),B=uv([-r,-r,0]);
    assert.ok(A[0]>0&&B[0]<1&&A[1]<1&&B[1]>0&&B[0]>A[0]&&B[1]<A[1]);
    assert.equal(A[2],61);
  }
});

test('Mamba TC · orange scale stops and independent oil and water warnings',()=>{
  for(const [id,lo,mid,hi,a,b] of [[1,0,5000,10000,174,-90],[2,-1,.5,2,91,-91],[3,0,4,8,65,-65],[9,40,80,120,65,-65]]){
    for(const [v,expected] of [[lo-10,a],[mid,(a+b)*.5],[hi+1,b]])
      assert.ok(Math.abs(ma.angle(id,v)*180/Math.PI-expected)<1e-6);
  }
  const signals=[0,1,0,1,0,0,0,0];
  ma.alarm(signals,1200,.6,100);
  assert.deepEqual(signals,[0,1,0,1,0,0,1,0]);
  ma.alarm(signals,5200,4.5,112);
  assert.deepEqual(signals.slice(6),[0,1]);
  ma.alarm(signals,0,0,30);
  assert.deepEqual(signals.slice(6),[0,0]);
});

test('Mamba TC · B-276 integrated hoop, front rails and paired sill trusses',()=>{
  const boxes=[],bars=[];
  const api=new Function('ckBox','cv3','f2Panel','f2Oct',html.slice(html.indexOf('function maCage237('),html.indexOf('function maDoors237('))+'return maCage237;');
  const lerp=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v)),sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const cage=api((_,p,s)=>boxes.push(s),{lerp,sub,len:v=>Math.hypot(...v),norm:v=>v,at:H=>H,cross:()=>[1,0,0]},()=>{},()=>[]);
  const N={},F={1:{},'-1':{}},J={H:[.37,.89,-.31]};
  ma.hoop(N,F,(a,b,y)=>lerp(a,b,(y-a[1])/(b[1]-a[1])),.243,p=>p);
  cage({}, {},N,F,(p,s)=>[p[0]*s,p[1],p[2]],(a,b,r)=>bars.push([a,b,r]),8,
    {J:{D:J,C:J},look:{}},false,()=>[],()=>[]);
  const crossbars=bars.filter(([a,b])=>a[0]*b[0]<0&&a[2]>0);
  assert.equal(crossbars.length,3);
  assert.ok(crossbars.every(([a,b,r])=>Math.min(a[2],b[2])-r>.79));
  assert.equal(boxes.filter(([x,y,z])=>(x===.05||y===.05)&&z===.07).length,7);
  assert.equal(bars.filter(([a,b,r])=>r===.0175&&b[2]===N.stay[2]).length,2);
  for(const s of [-1,1]){
    const sill=bars.filter(([a,b])=>s*a[0]>.6&&s*b[0]>.6&&Math.max(a[1],b[1])<.47&&Math.max(a[2],b[2])<=F[s].doorF[2]);
    assert.equal(sill.filter(q=>q[2]===.025).length,2);
    assert.equal(sill.filter(q=>q[2]===.0175).length,3);
  }
});

test('Mamba TC · six distinct rocker faces in two rows and two live navigator displays',()=>{
  const cab={},rockers=[],readouts=[],noop=()=>{};
  const create=new Function('ckCyl',html.slice(html.indexOf('const MA_FACES237='),html.indexOf('function dashShell109('))+'return maPanel237;');
  const pos=(x,y,z)=>[x*.001,-y*.001,-z*.001];
  const plate=(x,y,w,h,d)=>{
    if(!cab.dial)return;
    const [u,v,id]=cab.dial(pos(x,y,d));
    if(id===15||id===16)readouts.push(id);
    if(w===18&&h===17){
      assert.equal(id,61);
      assert.ok(u>0&&u<1&&v>0&&v<1);
      rockers.push([x,y,u,v]);
    }
  };
  create(noop)({cab,X:370,pos,box:noop,plate,disc:noop,pin:noop,loom:noop,lamp:noop,screws:noop,col:s=>[s],fine:true});
  assert.equal(rockers.length,6);
  assert.equal(new Set(rockers.map(([x])=>x)).size,3);
  assert.equal(new Set(rockers.map(([,y])=>y)).size,2);
  assert.equal(new Set(rockers.map(([x,y])=>[x,y].join())).size,6);
  assert.equal(new Set(rockers.map(([,,u,v])=>[u,v].join())).size,6);
  assert.deepEqual(readouts,[15,16]);
});

const sc=new Function('clamp',html.slice(html.indexOf('function keAngle199('),html.indexOf('function kePrint199('))+
  'return {sweep:tsAngle241,compound:tsValue241,tiles:TS_PRINT241};')((v,a,b)=>Math.max(a,Math.min(b,v)));

test('Tasman 6R · Type 954 instrument sleeves, wheel and printed scales',()=>{
  const p=profiles.tasman_6r;
  const wheel=driver({cls:'B',id:'tasman_6r'},{wheel:{}}).wheel;
  assert.equal(wheel.works,'ts954');
  assert.equal(wheel.mark,false);
  assert.equal(p.speedo,300);
  const order=p.gauges.slice().sort((a,b)=>b[1]-a[1]);
  assert.deepEqual(order.map(row=>row[0]),[10,3,1,12,11]);
  assert.equal(order[2][1],0);
  for(let i=1;i<5;i++){
    const [,x,y,r]=order[i-1],[,u,v,t]=order[i];
    assert.ok(Math.hypot(x-u,y-v)>(r+t)*1.09);
  }
  for(const [dial,start,end] of [[1,-126,120],[2,-132,122]]){
    for(const t of [-1,0,.5,.8,1,2]){
      const angle=sc.sweep(dial,t)*180/Math.PI;
      assert.ok(Math.abs(angle-(start+(end-start)*Math.min(1,Math.max(0,t))))<1e-6);
    }
  }
  const tiles=Object.values(sc.tiles);
  for(const [i,[x,y,w,h]] of tiles.entries()){
    assert.ok((x>=1600||y>=320)&&x+w<=2048&&y+h<=512);
    for(const [a,b,c,d] of tiles.slice(i+1))assert.ok(x+w<=a||a+c<=x||y+h<=b||b+d<=y);
  }
});

test('Tasman 6R · the two compound gauges have opposing scales and independent inputs',()=>{
  const read=(dial,state)=>Math.round(sc.compound(dial,state)*180/Math.PI*10)/10;
  assert.deepEqual([20,21,22,23].map(i=>read(i,{})),[72.5,-55,101.7,-125]);
  const low={fuelFraction:0,oil:0,oilT:60,oilP:0};
  const high={fuelFraction:1,oil:1,oilT:150,oilP:5};
  for(const [i,name] of Object.keys(low).entries()){
    const state={...low,[name]:high[name]};
    for(let j=0;j<4;j++){
      const expected=(j%2?-1:1)*(i===j?55:125);
      assert.equal(read(20+j,state),expected);
    }
  }
});
