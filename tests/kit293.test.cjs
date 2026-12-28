'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end,include=false){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j+(include?end.length:0));
}
const src=html.split('<script id="sr86core">')[1].split('</script>')[0];
const cars=new Function(src+';return CARS')();
const k=new Function([
  section('const cv3 = {','\n};',true),
  ...['ckSub','ckCross','ckDot'].map(n=>section('const '+n+' =',';',true)),
  ...['ckFace106','ckRot','ckBox','ckCyl','baySides106','ckSink','flowPart111','transmission110'].map(n=>section('function '+n+'(','\n}',true)),
  section('function sweep111(','function transmission110('),
  section('function kitFrames293(','function bgStation287('),
  'function ex43Geo(){return null}',
  'return {kitStation293,kitLayout293,ckSink,cast110,kitFrames293,transmission110,exhaust111,flowPart111}'
].join('\n'))();
function parts(id){
  const S=cars.find(c=>c.id===id),F=.38*S.wb,R=F-S.wb;
  const d=k.kitLayout293(id,S,F,R,F+.72,R-.53,F-.478,.28);
  const road=k.ckSink('BodyMesh'),stand=k.ckSink('Detail');
  road.group='bay';
  k.cast110(road,d,false);
  const out={works110:d,front:[],rear:[],prims:[]};
  k.kitFrames293(road,out);
  k.transmission110(out,d,out.prims);
  k.exhaust111(road,out,{X:{r:.039},tips:[[.341,.187,R-.625]]},S,d.tail);
  k.cast110(stand,d,true);
  return {S,d,out,road,stand};
}
function valid(s){
  assert.ok(s.p.length>0&&s.p.length===s.c.length);
  assert.ok(s.p.every(Number.isFinite)&&s.c.every(Number.isFinite));
  let prev=0;
  for(const p of s.parts){
    assert.ok(p.tag&&p.unit,p.kind);
    assert.equal(p.start,prev,p.tag);
    assert.ok(p.end>prev,p.tag);
    prev=p.end;
    if(!p.closed)continue;
    const map=new Map();
    for(let i=p.start*9;i<p.end*9;i+=9){
      const ids=[0,3,6].map(j=>s.p.slice(i+j,i+j+3).map(x=>Math.round(x*1e6)).join(','));
      for(let j=0;j<3;j++){
        const a=ids[j],b=ids[(j+1)%3],key=a<b?a+' '+b:b+' '+a;
        map.set(key,(map.get(key)||0)+(a<b?1:-1));
      }
    }
    for(const n of map.values())assert.equal(n,0,p.tag+' has a broken return');
  }
  assert.equal(prev,s.p.length/9);
}
test('Kit castings close, have separate service ranges and do not repeat the road skin',()=>{
  for(const id of Object.keys(k.kitStation293)){
    const {road,stand}=parts(id);
    valid(road);valid(stand);
    const key=(s,p)=>p.kind+'/'+p.tag+'/'+s.p.slice(p.start*9,p.end*9).map(x=>Math.round(1e5*x)).join();
    const stock=new Set(road.parts.map(p=>key(road,p)));
    for(const p of stand.parts)assert.ok(!stock.has(key(stand,p)),p.tag);
    const all=road.parts.concat(stand.parts);
    for(const t of ['bellhousing','front final drive','gearbox casing','subframe','sump guard','front radiator']){
      assert.ok(all.some(p=>p.tag===t),id+' '+t);
    }
    for(const intake of [true,false]){
      const flow=all.filter(p=>k.flowPart111(p,intake));
      assert.ok(flow.length>=3);
      assert.ok(flow.every(p=>!k.flowPart111(p,!intake)));
    }
  }
});
test('A transverse front drive only has front outputs and a connected exhaust at its bumper',()=>{
  for(const id of Object.keys(k.kitStation293)){
    const {d,S,out}=parts(id);
    assert.equal(S.fs,1);
    assert.equal(d.gears,S.gears.length);
    assert.equal(d.input,d.E.gb.x0);
    assert.equal(d.input,d.E.x1);
    assert.equal(out.drive.f.x,d.cfg.axle);
    assert.equal(out.drive.f.z,d.F+d.cfg.dx);
    assert.equal(out.tops169[0].z0,d.F+d.cfg.zt);
    assert.equal(out.drive.r,undefined);
    assert.ok(!out.prop&&!out.shafts.length);
    assert.ok(!out.front.includes('centre differential'));
    const {tips,ends,runs,boxes}=out.exhaust;
    assert.deepEqual(runs[0][0],d.E.ex[0]);
    assert.deepEqual(runs.at(-1)[1],ends.at(-1));
    for(const [i,a] of runs.entries()){
      const p=runs[i-1]?.[1],q=a[0];
      if(p&&p.join()!==q.join()){
        assert.ok(boxes.some(b=>b[4]===p[2]&&b[5]===q[2]),'pipe misses the silencer');
      }
    }
    for(const [i,p] of tips.entries()){
      assert.ok(ends[i][2]-p[2]>=.1399);
      assert.deepEqual(ends[i].slice(0,2),p.slice(0,2));
    }
  }
});
test('Esker filter sits ahead of four throttle castings and behind the front skin',()=>{
  const {road,stand,d}=parts('esker_kr');
  const pipes=road.parts.filter(p=>p.tag==='individual throttle');
  assert.equal(pipes.length,4);
  assert.equal(d.gears,7);
  const pleats=stand.parts.find(p=>p.kind==='filter folds');
  for(let i=pleats.start*9;i<pleats.end*9;i+=3){
    assert.ok(stand.p[i+2]>d.E.z0&&stand.p[i+2]<d.nose);
    assert.ok(stand.p[i+1]<.622);
  }
});
test('Quintel has two open front ducts and joins the exhaust behind the front axle',()=>{
  const {road,d,out}=parts('quintel_20');
  const ports=road.parts.filter(p=>p.kind==='intake ducts');
  assert.equal(ports.length,2);
  const extents=ports.map(p=>{
    assert.ok(k.flowPart111(p,true));
    const x=[],z=[];
    let lid=0;
    for(let i=p.start*9;i<p.end*9;i+=9){
      const depths=[2,5,8].map(j=>road.p[i+j]);
      for(const j of [0,3,6])x.push(road.p[i+j]);
      z.push(...depths);
      if(depths.every(n=>n>d.F+d.cfg.nose-.004))lid++;
    }
    assert.equal(lid,8,'only the four return lips can cross the front plane');
    assert.ok(Math.max(...z)-Math.min(...z)>.19);
    return [Math.min(...x),Math.max(...x)];
  });
  assert.ok(extents[0][1]<extents[1][0]);
  assert.equal(d.E.ex.length,1);
  const start=out.exhaust.runs[0];
  assert.ok(start[0][2]<d.F-.8&&start[1][2]<start[0][2]);
});
