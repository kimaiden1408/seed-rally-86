'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end,include=false){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j+(include?end.length:0));
}
const src=html.split('<script id="sr86core">')[1].split('</script>')[0];
const cars=new Function(src+';return CARS')();
const k=new Function('THREE',[
  section('const KP_X =','const MechParts = {'),
  section('const cv3 = {','\n};',true),
  ...['ckSub','ckCross','ckDot'].map(n=>section('const '+n+' =',';',true)),
  ...['ckFace106','ckRot','ckBox','ckCyl','baySides106','ckSink','flowPart111','transmission110'].map(n=>section('function '+n+'(','\n}',true)),
  section('function sweep111(','function transmission110('),
  section('function wrcStrip130(','\n}',true),
  section('function openTower374(','function bgStation287('),
  'function ex43Geo(){return null}',
  'return {alignRear377,kpShift,poseRear377,worldPipe301,kitLinks293,kitBeam296,kitBridge296,kitStation293,worldStation301,worldFrames301,kitLayout293,ckSink,cast110,kitFrames293,transmission110,exhaust111,flowPart111}'
].join('\n'))(THREE);
function parts(id){
  const S=cars.find(c=>c.id===id),ouzel=id==='ouzel_16t',F=(ouzel?.41:.38)*S.wb,R=F-S.wb;
  const d=ouzel?k.kitLayout293(id,S,F,R,F+.833,R-.739,F-.49,.28)
    :k.kitLayout293(id,S,F,R,F+.72,R-.53,F-.478,.28);
  const road=k.ckSink('BodyMesh'),stand=k.ckSink('Detail');
  road.group='bay';
  k.cast110(road,d,false);
  const out={works110:d,front:[],rear:[],prims:[]};
  if(d.cfg.world)k.worldFrames301(road,out);
  else k.kitFrames293(road,out);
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
test('Sorrel twist beam follows the hubs with the spring tops and pivots fixed',()=>{
  const {S,d,road,out}=parts('sorrel_ve');
  assert.equal(S.suspT[1],'twist');
  assert.equal(road.parts.filter(p=>p.tag==='individual throttle').length,4);
  assert.ok(out.rear.includes('twist beam')&&!out.rear.includes('torsion bars'));
  const mix=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t);
  const along=(a,b,v)=>mix(a,b,v/Math.hypot(...b.map((x,j)=>x-a[j])));
  function state(dy){
    const map={},springEnds=[],shockEnds=[],z=d.R;
    const tube=(a,b,r,k,o)=>{
      const name=o.kit293;
      assert.ok(r>0&&a.concat(b).every(Number.isFinite)&&o.cap,name);
      (map[name]||=[]).push([a,b]);
    };
    const [l,r]=dy.map((h,j)=>{
      const q=j?1:-1;
      return k.kitBeam296({i:j+2,d,z,mix,along,tube,C:{},
        qn:(x,y,w)=>[q*(.805-x),.312+h+y,z+w],qb:(x,y,w)=>[q*x,y,w],
        damper:(a,b)=>shockEnds.push([a,b]),spring:(a,b)=>springEnds.push([a,b])});
    });
    k.kitBridge296({l,r,tube,C:{},mix,along});
    assert.deepEqual(map['twist beam'][0],[l.join,r.join]);
    for(const [p,b] of map['cross brace'])assert.deepEqual(b,mix(l.join,r.join,.5));
    return {map,shockEnds,springEnds};
  }
  const rest=state([0,0]),loaded=state([.078,-.052]);
  assert.deepEqual(rest.map['rear pivot'],loaded.map['rear pivot']);
  for(const i of [0,1]){
    assert.deepEqual(rest.shockEnds[i][1],loaded.shockEnds[i][1]);
    assert.notDeepEqual(rest.springEnds[i][0],loaded.springEnds[i][0]);
    const travel=loaded.map['twist beam'][0][i][1]-rest.map['twist beam'][0][i][1];
    assert.equal(Math.sign(travel),i?-1:1);
    assert.ok(Math.abs(travel)<.03);
  }
});

test('Pavane ducts face the bulkhead, headers face the radiator and rear links pick up at the carrier',()=>{
  const {d,road,out}=parts('pavane_2s');
  assert.equal(out.sub.length,2);
  assert.ok(out.rear.includes('struts')&&!out.rear.includes('torsion bars'));
  const throttle=road.parts.filter(v=>v.tag==='individual throttle');
  assert.equal(throttle.length,4);
  for(const p of throttle)for(let j=p.start*9+2;j<p.end*9;j+=3)assert.ok(road.p[j]<d.F-.081);
  const pipes=road.parts.filter(v=>v.tag==='exhaust manifold'&&v.kind==='tube');
  assert.ok(pipes.length>=7);
  for(const p of pipes.slice(0,4))assert.ok(road.p[p.start*9+2]>d.F+.083);
  const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
  const along=(a,b,m)=>mix(a,b,m/Math.hypot(...a.map((v,i)=>v-b[i])));
  for(const q of [-1,1])for(const travel of [-.039,.061]){
    const qb=(x,y,z)=>[x*q,y,z],qn=(x,y,z)=>qb(.725-x,.31+y+travel,d.R+z);
    const parts=new Map(),tube=(a,b,r,m,o)=>{
      assert.ok([...a,...b,r].every(Number.isFinite));
      parts.set(o.kit293,[a,b]);
    };
    const {xt,yT,z0}=out.tops169[1],top=qb(xt,yT-.05,z0);
    k.kitLinks293({i:q===1?2:3,front:false,d,qn,qb,tube,mix,along,z:d.R,top,C:{},
      seat:qn(.175,.19,0),sc:qn(.153,.05,.015),LBJ:qn(.136,-.09,0)});
    for(const [s,u,v] of [['toe rod',-.097,-.068],['lateral link',.072,.063]]){
      assert.deepEqual(parts.get(s),[qb(.194,.215,d.R+u),qn(.147,-.108,v)]);
    }
    assert.deepEqual(parts.get('trailing rod'),[qb(d.cfg.arm,.211,d.R+d.cfg.beam),qn(.147,-.108,.063)]);
    assert.ok(!parts.has('trailing arm'));
  }
});

test('Torvo follows the sill outlet and the long rear links cross between moving hubs',()=>{
  const {d,S,out}=parts('torvo_20'),road=k.ckSink('BodyMesh');
  assert.ok(out.rear.includes('crossed radius arms'));
  const tip=[-.899,.161,d.R+.45],inn=[-.711,.173,tip[2]+.066];
  k.exhaust111(road,out,{X:{exit:'side',r:.039},side:{inn},tips:[tip]},S,d.tail);
  const {runs,boxes,ends}=out.exhaust;
  assert.deepEqual(ends,[inn]);
  assert.equal(boxes.length,1);
  assert.ok(runs.every(q=>q[1][2]>d.R+.46));
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],inn);
  const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
  const along=(a,b,m)=>mix(a,b,m/Math.hypot(...a.map((v,i)=>v-b[i])));
  function axle(offset){
    const bars=[],z=d.R;
    const tube=(a,b,r,k,o)=>{
      assert.ok(a.concat(b,r).every(Number.isFinite));
      if(o.kit293==='long rear link')bars.push([a,b]);
    };
    const [l,r]=offset.map((travel,j)=>{
      const sd=j?-1:1;
      return k.kitBeam296({i:j+2,d,z,mix,along,tube,C:{},spring(){},damper(){},
        qb:(x,y,w)=>[sd*x,y,w],qn:(x,y,w)=>[sd*(.774-x),.306+travel+y,z+w]});
    });
    k.kitBridge296({l,r,tube,C:{},mix,along});
    assert.equal(bars.length,2);
    for(const [a,b] of bars)assert.ok(a[0]*b[0]<0);
    return bars;
  }
  const base=axle([0,0]),bump=axle([.067,-.052]);
  for(const j of [0,1]){
    assert.deepEqual(base[j][0],bump[j][0]);
    const v=bump[j][1][1]-base[j][1][1];
    assert.ok(Math.abs(v-(j?.067:-.052))<1e-6);
  }
});

test('Linnet locates each rear spring on the arm and keeps the exhaust saddle above the beam',()=>{
  const {d,road,stand}=parts('linnet_20v');
  const tags=road.parts.concat(stand.parts).map(p=>p.tag);
  for(const tag of ['clutch fork','individual throttle','air collector','ignition','injection rail']){
    assert.ok(tags.includes(tag),tag);
  }
  const mix=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x));
  const along=(a,b,m)=>mix(a,b,m/Math.hypot(...a.map((x,i)=>x-b[i])));
  const axle=travel=>{
    const coils=[],legs=[],saddles=[],relief=[];
    const tube=(a,b,r,c,o)=>{
      assert.ok([...a,...b,r].every(Number.isFinite));
      if(o.kit293==='centre saddle')saddles.push([a,b]);
      if(o.kit293==='pressed relief')relief.push([a,b]);
    };
    const [l,r]=travel.map((v,j)=>{
      const sd=j?-1:1;
      return k.kitBeam296({i:2+j,z:d.R,d,C:{},mix,along,tube,
        spring:(a,b)=>coils.push([a,b]),damper:(a,b)=>legs.push([a,b]),
        qn:(x,y,z)=>[sd*(.718-x),.31+y+v,d.R+z],qb:(x,y,z)=>[sd*x,y,z]});
    });
    k.kitBridge296({l,r,tube,C:{},mix,along});
    assert.deepEqual(saddles[0][0],saddles[1][0]);
    assert.equal(legs.length,2);
    assert.equal(coils.length,2);
    for(const j of [0,1]){
      assert.ok(Math.abs(coils[j][0][0])<Math.abs(legs[j][0][0]));
      assert.deepEqual(saddles[j][1],relief[j][0]);
      assert.ok(relief[j][0][1]>relief[j][1][1]+.05);
    }
    return {legs,coils};
  };
  const a=axle([0,0]),b=axle([.069,-.051]);
  for(const kind of ['legs','coils'])for(const j of [0,1]){
    const [x,p]=a[kind][j],[y,q]=b[kind][j];
    assert.ok(Math.abs(y[1]-x[1]-(j?-.051:.069))<.001);
    assert.ok(Math.hypot(...p.map((v,i)=>v-q[i]))<.002);
  }
});

test('Rhodon locates the rear beam laterally while its two ends follow the hubs',()=>{
  const {d,road,stand}=parts('rhodon_kx');
  const tags=new Set([...road.parts,...stand.parts].map(p=>p.tag));
  for(const t of ['oil level','ignition','individual throttle','inlet','filter box','exhaust manifold'])
    assert.ok(tags.has(t),t);
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
  const along=(a,b,m)=>mix(a,b,m/Math.hypot(...a.map((x,i)=>x-b[i])));
  const sample=travel=>{
    const links={},legs=[];
    const tube=(a,b,r,c,o)=>{
      assert.ok([...a,...b,r].every(Number.isFinite));
      links[o.kit293]=[a,b];
    };
    const [l,r]=travel.map((v,j)=>{
      const sd=j?-1:1;
      return k.kitBeam296({i:j+2,z:d.R,d,C:{},mix,along,tube,spring:()=>{},
        damper:(a,b)=>legs.push([a,b]),qn:(x,y,z)=>[sd*(.795-x),.31+y+v,d.R+z],
        qb:(x,y,z)=>[sd*x,y,z]});
    });
    k.kitBridge296({l,r,tube,C:{},mix,along});
    const beam=links['rear beam'];
    assert.deepEqual(beam,[l.shaft,r.shaft]);
    assert.deepEqual(links['lateral tower'][0],mix(...beam,.371));
    assert.deepEqual(links['lateral rocker'][0],links['lateral tower'][1]);
    assert.deepEqual(links['short lateral link'][0],links['lateral rocker'][1]);
    assert.deepEqual(links['lateral rod'][0],links['lateral tower'][1]);
    return {beam,legs,ends:[links['short lateral link'][1],links['lateral rod'][1]]};
  };
  const before=sample([0,0]),travel=[.06,-.045],after=sample(travel);
  assert.deepEqual(before.ends,after.ends);
  for(const i of [0,1]){
    assert.ok(Math.abs(after.beam[i][1]-before.beam[i][1]-travel[i])<1e-6);
    assert.deepEqual(before.legs[i][1],after.legs[i][1]);
  }
});

test('World and Rally2 cars join the gear cases, moving axles and silencer to the measured frame stations',()=>{
  for(const id of Object.keys(k.worldStation301)){
    const {road,stand,S,d,out}=parts(id);
    valid(road);valid(stand);
    const c=d.cfg;
    assert.ok(S.fs>0&&S.fs<1);
    assert.equal(d.gears,S.gears.length);
    assert.deepEqual([d.drive.f.x,d.drive.r.x],[c.axle,c.rear]);
    assert.equal(out.shafts.length,1);
    assert.deepEqual(out.prop.a,[0,d.axleY,d.end]);
    assert.deepEqual(out.prop.b,d.drive.r.nose);
    assert.ok(out.rear.includes('differential'));
    assert.equal(out.front.includes('centre differential'),!c.r2,id);
    assert.equal(out.front.includes('axle disconnect'),!!c.r2,id);
    if(c.r2){
      assert.ok(S.rigidC);
      assert.equal(S.fs,.5);
      assert.equal(S.gears.length,5);
      assert.ok(!S.diff.c);
      assert.equal(d.E.gb.along,false);
      assert.equal(stand.parts.filter(p=>p.tag==='clutch').length,c.plates);
      assert.ok(!road.parts.concat(stand.parts).some(p=>p.tag==='centre differential'));
    }
    for(const [i,z] of [d.F,d.R].entries()){
      const [x,h,,,xt,yT,u]=c.struts[i];
      assert.deepEqual(out.tops169[i],{xt,yT,z0:z+u});
      assert.equal(out.sub[i].hx,x);
      assert.ok(out.sub[i].y0<h&&out.sub[i].y1>h);
    }
    const {ends,runs,boxes}=out.exhaust;
    assert.deepEqual(runs[0][0],d.E.ex[0]);
    for(const p of ends)assert.ok(runs.some(r=>r[1].join()===p.join()));
    assert.ok(boxes.length>0);
    const all=road.parts.concat(stand.parts);
    const key=(s,p)=>p.kind+'/'+p.tag+'/'+s.p.slice(p.start*9,p.end*9).map(x=>Math.round(1e5*x)).join();
    const built=new Set();
    for(const src of [road,stand])for(const p of src.parts){
      const t=key(src,p);
      assert.ok(!built.has(t),id+' duplicate '+p.tag+' '+p.start);
      built.add(t);
    }
    for(const name of ['gearbox casing',c.r2?'axle disconnect':'centre differential','rear final drive','turbocharger','front final drive','radiator','charge cooler','subframe','sump guard']){
      assert.ok(all.some(p=>p.tag===name),id+' '+name);
    }
    for(const intake of [true,false]){
      const parts=all.filter(p=>k.flowPart111(p,intake));
      assert.ok(parts.some(p=>p.tag==='turbocharger'));
      assert.ok(parts.filter(p=>p.tag!=='turbocharger').every(p=>!k.flowPart111(p,!intake)));
    }
  }
});
test('Vireo uses the five-speed longitudinal box and the three-plate 127 mm clutch',()=>{
  const {d,stand}=parts('vireo_4t');
  assert.equal(d.axis,'x');
  assert.ok(d.E.gb.along);
  assert.equal(d.gears,5);
  assert.equal(d.cfg.clutch,.127);
  assert.equal(stand.parts.filter(p=>p.tag==='clutch').length,3);
});

test('Quintel 4T locates the transverse six-speed beside the block and connects its transfer case to the prop',()=>{
  const {S,d,stand,out,road}=parts('quintel_4t');
  assert.equal(d.axis,'x');
  assert.equal(d.E.gb.along,false);
  assert.equal(d.gears,6);
  assert.equal(S.final,38/25*75/27);
  assert.equal(d.cfg.plates,3);
  assert.equal(stand.parts.filter(p=>p.tag==='clutch').length,3);
  assert.equal(d.E.gb.x1,d.input+d.cfg.transBox);
  assert.equal(d.E.gb.z1,out.prop.a[2]);
  assert.equal(d.drive.r.nose,out.prop.b);
  assert.ok(road.parts.some(p=>p.tag==='transfer case'));
  assert.equal(road.parts.filter(p=>p.tag==='individual throttle').length,4);
  assert.equal(road.parts.filter(p=>p.tag==='exhaust manifold').length,4);
});

test('Brenik 4T has a high twin clutch, tunnel gearbox, forward exhaust and independent rear links',()=>{
  const {d,stand,road,out}=parts('brenik_4t');
  assert.equal(d.gears,6);
  assert.equal(d.axis,'x');
  assert.equal(d.E.gb.along,true);
  assert.equal(d.E.gb.z1,out.prop.a[2]);
  assert.equal(stand.parts.filter(p=>p.tag==='clutch').length,2);
  assert.ok(d.E.ex[0][2]>d.F);
  assert.ok(road.parts.some(p=>p.tag==='turbocharger'));
  assert.equal(road.parts.filter(p=>p.tag==='individual throttle').length,4);
  assert.equal(stand.parts.filter(p=>p.tag==='thermal screen'&&p.kind==='header foil').length,1);
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
  const along=(a,b,m)=>mix(a,b,m/Math.hypot(...a.map((x,i)=>x-b[i])));
  const sample=(side,dy)=>{
    const links={},idx=side<0?3:2;
    const qn=(x,y,z)=>[side*(.775-x),.31+y+dy,d.R+z];
    const qb=(x,y,z)=>[side*x,y,z];
    const tube=(a,b,r,c,o)=>{
      assert.equal(o.wheel,idx);
      assert.ok([...a,...b,r].every(Number.isFinite));
      links[o.kit293]??=[a,b];
    };
    k.kitLinks293({i:idx,d,front:false,qn,qb,z:d.R,tube,mix,along,C:{},LBJ:qn(.115,-.091,0),
      sc:qn(.119,.03,.01),top:qb(.542,.746,d.R+.012),seat:qn(.168,.146,.011)});
    return links;
  };
  for(const side of [-1,1]){
    const before=sample(side,0),after=sample(side,side*.059);
    for(const name of ['camber link','front lateral link','rear lateral link','trailing blade']){
      assert.deepEqual(before[name][0],after[name][0]);
      assert.ok(Math.abs(after[name][1][1]-before[name][1][1]-side*.059)<1e-8);
    }
    assert.deepEqual(before['remote reservoir'],after['remote reservoir']);
  }
});

test('Acrobat 4T has two opposed banks, a longitudinal input and matched front and rear reduction',()=>{
  const {S,d,road,stand,out}=parts('acrobat_4t');
  assert.equal(d.axis,'z');
  assert.equal(d.cross,false);
  assert.equal(d.E.gb.z0,d.E.z1);
  assert.equal(d.E.z1,d.input);
  assert.ok(d.input>d.F&&out.prop.a[2]===d.E.gb.z1);
  assert.equal(d.gears,6);
  assert.deepEqual(S.discs,[316,316]);
  const [f,r,t]=d.cfg.final;
  assert.equal(S.final,f);
  assert.ok(Math.abs(r*t-f)<1e-8);
  const clutch=stand.parts.filter(p=>p.tag==='clutch');
  assert.equal(clutch.length,2);
  for(const p of clutch){
    const v=stand.p.slice(9*p.start,9*p.end);
    const xs=v.filter((_,i)=>i%3===0),zs=v.filter((_,i)=>i%3===2);
    assert.ok(Math.abs(Math.max(...xs)-Math.min(...xs)-.24)<1e-6);
    assert.ok(Math.max(...zs)<d.input);
    assert.ok(Math.min(...zs)>d.F);
  }
  const bell=road.parts.find(p=>p.kind==='bell casting');
  assert.ok(bell.closed);
  const banks=road.parts.filter(p=>p.tag==='cylinder bank');
  assert.equal(banks.length,2);
  for(const [i,p] of banks.entries()){
    const x=road.p.slice(p.start*9,p.end*9).filter((_,j)=>j%3===0);
    assert.ok(x.every(u=>i?u>0:u<0));
  }
  assert.equal(road.parts.filter(p=>p.tag==='individual throttle').length,4);
  assert.equal(road.parts.filter(p=>p.tag==='exhaust manifold').length,4);
  assert.equal(out.exhaust.boxes.length,2);
});

test('Katana 4T uses the 2005 shell, hydraulic shift valves, five-speed cluster and matched 12/28 transfer',()=>{
  const {S,d,road,stand,out}=parts('katana_4t');
  assert.equal(S.period.year,2005);
  assert.equal(S.width,1.8);
  assert.equal(S.cc,1996);
  assert.equal(S.lever,'paddle');
  assert.deepEqual(S.gears,[39/13,35/16,29/18,29/24,26/28]);
  assert.equal(S.final,50/12);
  assert.equal(S.asphalt.final,48/12);
  assert.equal(d.E.gb.along,false);
  assert.ok(d.cfg.paddle306);
  const cell=road.parts.find(p=>p.tag==='fuel cell'&&p.kind==='tank casing');
  assert.ok(cell);
  // The spare lies flat, 419 mm aft of the rear axle. Test the closest
  // point on each tank edge, including chords between curved sections.
  const offset=i=>[road.p[i],road.p[i+2]-d.R+.419];
  let left=0,right=0;
  for(let i=cell.start*9;i<cell.end*9;i+=9){
    for(let j=0;j<3;j++){
      const [x,z]=offset(i+j*3),[u,v]=offset(i+((j+1)%3)*3);
      const dx=u-x,dz=v-z;
      const t=Math.min(1,Math.max(0,-(x*dx+z*dz)/(dx*dx+dz*dz||1)));
      assert.ok(Math.hypot(x+t*dx,z+t*dz)>.32);
      if(z<.12&&Math.abs(x)<.35)x<0?left++:right++;
    }
  }
  assert.ok(left>0&&left===right);
  assert.deepEqual(S.track,[1.58,1.58]);
  assert.equal(d.E.gb.x1,d.input+d.cfg.transBox);
  const [t,u]=d.cfg.transfer,[b,c]=d.cfg.bevel;
  assert.deepEqual([t,u,b,c],[12,28,28,12]);
  assert.equal(t*b,u*c);
  assert.equal(out.prop.a[2],d.E.gb.z1);
  assert.equal(stand.parts.filter(p=>p.tag==='clutch').length,3);
  assert.ok(stand.parts.some(p=>p.tag==='gearbox oil cooler'));
  assert.equal(road.parts.filter(p=>p.tag==='exhaust manifold').length,4);
  assert.equal(road.parts.filter(p=>p.tag==='individual throttle').length,4);
  assert.ok(d.E.ex[0][2]>d.zc);
  const selector=stand.parts.filter(p=>p.tag==='gearbox selector');
  assert.ok(selector.length>0);
  assert.ok(selector.every(p=>stand.p.slice(p.start*9,p.end*9).every((a,i)=>i%3!==2||a>d.fire)));
  for(const tag of ['clutch actuator','shift pump','shift valves','hydraulic reservoir','bypass valve']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
});

test('Halvik 4T pairs its twenty-valve head with a transverse six, hydraulic shift and three active locks',()=>{
  const {d,S,out,road,stand}=parts('halvik_4t');
  assert.equal(S.period.year,2005);
  assert.deepEqual([S.boreMM,S.strokeMM,S.restrictorMM,S.cc],[82.5,93.5,34,1999]);
  assert.deepEqual([S.len,S.width,S.wb],[4.002,1.77,2.462]);
  assert.equal(S.gears.length,6);
  assert.equal(d.E.gb.along,false);
  assert.equal(d.input+d.cfg.transBox,d.E.gb.x1);
  assert.equal(out.prop.a[2],d.E.gb.z1);
  assert.deepEqual(S.discThickness,d.cfg.rotor);
  assert.deepEqual(S.asphaltDiscs,[378,355]);
  assert.deepEqual(S.asphaltThickness,[32,28]);
  assert.deepEqual(['f','c','r'].map(k=>d.diff[k].type),['active','active','active']);
  assert.ok(d.E.ex[0][2]<d.zc);
  assert.equal(road.parts.filter(p=>p.tag==='individual throttle').length,4);
  assert.equal(road.parts.filter(p=>p.tag==='exhaust manifold').length,4);
  for(const [tag,n] of [['clutch',3],['valve springs',20],['differential lock valve',12],['differential lock lines',6]]){
    assert.equal(stand.parts.filter(p=>p.tag===tag).length,n,tag);
  }
  for(const tag of ['clutch actuator','shift pump','hydraulic reservoir','shift valves','fuel rail']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
});

test('Caspen 4T inclines the sixteen-valve bank 25 degrees and feeds only the centre lock',()=>{
  const {d,S,out,road,stand}=parts('caspen_4t');
  assert.equal(S.period.year,2008);
  assert.deepEqual([S.len,S.width,S.wb],[4.274,1.8,2.608]);
  assert.deepEqual([S.boreMM,S.strokeMM,S.restrictorMM,S.cc],[85.5,87,34,1998]);
  assert.equal(S.gears.length,6);
  assert.equal(S.lever,'paddle');
  assert.equal(d.E.gb.along,false);
  assert.equal(d.E.gb.x1,d.input+d.cfg.transBox);
  assert.equal(out.prop.a[2],d.E.gb.z1);
  assert.deepEqual(['f','c','r'].map(k=>d.diff[k].type),['plate','active','plate']);
  assert.ok(Math.abs(180*Math.atan2(d.cfg.rake,d.cfg.cam-.039-d.y)/Math.PI-25)<1e-9);
  assert.ok(d.E.ex[0][2]<d.zc);
  for(const tag of ['individual throttle','exhaust manifold']){
    assert.equal(road.parts.filter(p=>p.tag===tag).length,4);
  }
  for(const [tag,n] of [['clutch',3],['valve springs',16],['differential lock valve',4],['differential lock lines',2]]){
    assert.equal(stand.parts.filter(p=>p.tag===tag).length,n,tag);
  }
  for(const tag of ['clutch actuator','shift pump','hydraulic reservoir','shift valves','fuel rail','cam drive']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
  valid(road);
  valid(stand);
});

test('Pellam 4T feeds the active front and centre from a longitudinal six-speed with an indirect charge cooler',()=>{
  const {d,S,out,road,stand}=parts('pellam_4t');
  assert.equal(S.period.year,2002);
  assert.deepEqual([S.len,S.width,S.wb],[4.2,1.77,2.44]);
  assert.deepEqual([S.boreMM,S.strokeMM,S.restrictorMM,S.cc],[84,90,34,1998]);
  assert.equal(S.gears.length,6);
  assert.equal(S.lever,'sequential');
  assert.equal(d.E.gb.along,true);
  assert.equal(d.cfg.clutch,.14);
  assert.equal(out.prop.a[2],d.E.gb.z1);
  assert.deepEqual(['f','c','r'].map(k=>d.diff[k].type),['active','active','plate']);
  const {reduction,bevel,finalDrive}=d.cfg;
  const ratio=[reduction,bevel,...finalDrive].reduce((v,[x,y])=>v*x/y,1);
  assert.ok(Math.abs(ratio-S.final)<1e-10);
  assert.deepEqual(S.discs,[304,304]);
  assert.deepEqual(S.asphaltDiscs,[368,304]);
  assert.ok(d.cfg.links);
  assert.ok(d.E.ex[0][2]>d.zc);
  for(const tag of ['charge cooler','low temperature radiator','radiator','oil cooler']){
    assert.ok(road.parts.some(p=>p.tag===tag),tag);
  }
  for(const [tag,n] of [['clutch',3],['valve springs',16],['differential lock valve',8],['differential lock lines',4]]){
    assert.equal(stand.parts.filter(p=>p.tag===tag).length,n,tag);
  }
  for(const tag of ['gearbox selector','cam chain','transfer pinion','differential pump','hydraulic reservoir','fuel rail','cam drive']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
  valid(road);
  valid(stand);
});

test('Avocet uses an enclosed transverse four, a five-speed with axle release and separate brake ducts',()=>{
  const {d,S,stand,road}=parts('avocet_16t');
  assert.equal(S.restrictorMM,32);
  assert.deepEqual(S.discs,[300,300]);
  assert.deepEqual(S.asphaltDiscs,[355,300]);
  assert.equal(S.cc,1620);
  assert.equal(d.gears,5);
  assert.equal(d.cyl,4);
  assert.ok(d.E.ex[0][2]<d.zc);
  assert.equal(road.parts.filter(p=>p.tag==='inlet runners').length,4);
  assert.ok(stand.parts.some(p=>p.kind==='turbo shield'));
  for(const tag of ['cam drive','gearbox selector','high pressure pump','axle disconnect','fuel rail','coolant pipes']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
  const along=(a,b,m)=>mix(a,b,m/Math.hypot(...a.map((x,i)=>x-b[i])));
  const sample=(i,dy)=>{
    const links={},side=i%2?-1:1,front=i<2,z=front?d.F:d.R;
    const qn=(x,y,t)=>[side*(.8-x),.31+y+dy,z+t],qb=(x,y,t)=>[side*x,y,t];
    const tube=(a,b,r,c,o)=>{
      assert.equal(o.wheel,i);
      assert.ok([...a,...b,r].every(Number.isFinite));
      links[o.kit293]??=[a,b];
    };
    const [,,,,x,y,dz]=d.cfg.struts[+!front];
    k.kitLinks293({i,d,front,qn,qb,z,tube,mix,along,C:{},LBJ:qn(.115,-.091,0),
      sc:qn(.119,.03,.01),top:qb(x,y,z+dz),seat:qn(.168,.146,.011)});
    return links;
  };
  for(let i=0;i<4;i++){
    const a=sample(i,0),b=sample(i,.069);
    assert.ok(Math.abs(b['remote reservoir'][0][1]-a['remote reservoir'][0][1]-.069)<1e-8);
    if(i<2){
      assert.deepEqual(a['brake duct'][0],b['brake duct'][0]);
      assert.notDeepEqual(a['brake duct'][1],b['brake duct'][1]);
    }else{
      assert.ok(!a['brake duct']);
      assert.deepEqual(a['toe arm'][1],b['toe arm'][1]);
    }
  }
});

test('Attachment envelope detects metre errors and non-finite positions even on an otherwise closed mesh',()=>{
  const check=new Function(section('function ckEnvelope310(','\n}',true)+'\nreturn ckEnvelope310;')();
  const a=new Float32Array([.87,.23,-1.6,.89,.217,-1.7,.89,.21,-1.6]);
  const meshes=[{name:'BodyMesh',geometry:{attributes:{position:{array:a}},
    userData:{gb:{parts:[{tag:'wing',kind:'panel',start:0,end:1}]}}}}];
  const car={width:1.82,len:4.108};
  assert.deepEqual(check(meshes,car),[]);
  for(const [i,v] of [[1,17],[3,1.49],[4,NaN],[4,-3],[5,Infinity],[5,-9]]){
    const valid=a[i];
    a[i]=v;
    assert.match(check(meshes,car)[0],/BodyMesh wing panel out of bounds/);
    a[i]=valid;
  }
});

test('Siskin has the short triple with three runners, a front cooler and rear turbo',()=>{
  const {S,d,stand,road}=parts('siskin_16t');
  assert.equal(d.axis,'x');
  assert.equal(S.cc,1618.2);
  assert.equal(S.boreMM,87.5);
  assert.equal(S.strokeMM,89.7);
  assert.equal(d.cyl,3);
  assert.equal(d.restrictorMM,32);
  assert.deepEqual(S.discs,[300,300]);
  assert.deepEqual(S.asphaltDiscs,[355,300]);
  assert.equal(d.gears,5);
  assert.ok(d.length<k.worldStation301.avocet_16t.length);
  const bounds=(src,tag,i)=>{
    const all=src.parts.filter(p=>p.tag===tag).flatMap(p=>src.p.slice(p.start*9,p.end*9).filter((v,k)=>k%3===i));
    assert.ok(all.length,tag);
    return [Math.min(...all),Math.max(...all)];
  };
  assert.equal(road.parts.filter(p=>p.tag==='inlet runners').length,3);
  const [l,r]=bounds(road,'cam cover',0);
  assert.ok(Math.abs(r-l-d.length)<.011);
  assert.ok(bounds(road,'turbocharger',2)[1]<d.F);
  assert.ok(bounds(road,'charge cooler',2)[0]>d.F+.45);
  assert.ok(bounds(road,'expansion tank',0)[1]<-.31);
  assert.ok(bounds(road,'air cleaner',0)[1]>.443);
  for(const name of ['brake reservoirs','gearbox selector','brace','fuel rail','axle disconnect','oil tank']){
    assert.ok(stand.parts.some(p=>p.tag===name),name);
  }
});

test('Folded tunnel keeps both footwells below the seat mounts and exactly preserves the floor perimeter',()=>{
  const relief=new Function(['ckKey112','foldPan311','relief150'].map(n=>section('function '+n+'(','\n}',true)).join('\n')+'\nreturn relief150;')();
  const s=k.ckSink('BodyMesh'),grey=[.2,.2,.2];
  const verts=(s,i)=>[0,3,6].map(j=>s.p.slice(i*9+j,i*9+j+3));
  const boundary=s=>{
    const edges=new Set();
    for(let t=0;t<s.pn.length;t++){
      const tri=verts(s,t);
      for(let i=0;i<3;i++){
        const p=tri[i].join(),q=tri[(i+1)%3].join();
        assert.notEqual(p,q);
        if(!edges.delete(q+' '+p)){
          assert.ok(!edges.has(p+' '+q),'duplicate directed edge');
          edges.add(p+' '+q);
        }
      }
    }
    return edges;
  };
  s.begin('shell',null,true,true);
  for(let i=0;i<8;i++){
    const z=.8-.2*i,u=.8-.2*(i+1);
    s.quad([-.62,.13,z],[-.62,.13,u],[.62,.13,u],[.62,.13,z],grey);
  }
  s.end();
  const old=boundary(s);
  s.tunnels150=[{z0:.63,z1:-.54,yT:.369,hw:.219}];
  s.floorCut=new Set(s.pn.map((_,i)=>i));
  relief(s,[],grey,true);
  assert.deepEqual(boundary(s),old);
  assert.ok(s.pn.every(p=>!p));
  assert.equal(s.p.length,s.pn.length*9);
  assert.equal(s.b.length,s.pn.length*3);
  let edges=0,top=0;
  for(let i=0;i<s.pn.length;i++){
    for(const [x,y,z] of verts(s,i)){
      if(Math.abs(z)>.4)continue;
      if(Math.abs(x)>.2){assert.ok(y<.2);edges++;}
      if(y>.36){assert.ok(Math.abs(x)<.14);top++;}
    }
  }
  assert.ok(edges&&top);
});

test('Two tunnel widths meet over the offset output without lifting the adjacent footwells',()=>{
  const relief=new Function(['ckKey112','foldPan311','relief150'].map(n=>section('function '+n+'(','\n}',true)).join('\n')+'\nreturn relief150;')();
  const s=k.ckSink('BodyMesh'),grey=[.19,.19,.19];
  s.begin('shell',null,true,true);
  for(let i=8;i>-8;i--){
    const z=i/10,u=(i-1)/10;
    s.quad([-.59,.236,z],[-.59,.236,u],[.59,.236,u],[.59,.236,z],grey);
  }
  s.end();
  s.rs275=true;
  s.floor312=.276;
  s.tunnels150=[{z0:.72,z1:.2,yT:.455,hw:.262},{z0:.2,z1:-.72,yT:.386,hw:.18}];
  s.floorCut=new Set(s.pn.map((_,i)=>i));
  relief(s,[],grey,true);
  const points=[];
  for(let i=0;i<s.p.length;i+=3)points.push(s.p.slice(i,i+3));
  assert.ok(points.every(p=>p.every(Number.isFinite)));
  const station=z=>points.filter(p=>p[2]===z);
  for(const z of [.4,.3,.2,.1,0,-.1]){
    const row=station(z);
    const roof=z>=.2?.459:.39;
    assert.ok(Math.abs(Math.max(...row.map(p=>p[1]))-roof)<1e-6);
    assert.ok(row.some(p=>p[0]>.5));
    assert.ok(row.some(p=>p[0]<-.5));
    for(const [x,y] of row)if(Math.abs(x)>.4)assert.ok(y<=.2621);
    if(z>=.2)assert.ok(row.some(([x,y])=>x<-.26&&y>.45));
    else assert.ok(row.every(([x,y])=>Math.abs(x)<.14||y<.27));
  }
});

test('Modern exhaust crossover leaves the central bearing and the split tank clear',()=>{
  for(const [r2,flat] of [[true,false],[false,true],[false,false]]){
    const runs=[];
    const F=1.2,R=-1.4,end=[-.38,.31,-2.02];
    const s=k.ckSink('BodyMesh');
    k.worldPipe301({s,d:{F,R,cfg:{r2,flat,tailpipe:-1}},X:{r:.04},a:[-.17,.54,.995],ends:[end],
      tube:points=>runs.push(points),can:()=>{},steel:[.21,.21,.21]});
    assert.deepEqual(runs.at(-1).at(-1),end);
    assert.deepEqual(runs[0].at(-1),runs[1][0]);
    for(const [x,y,z] of runs[1]){
      if(r2&&z>R+.29&&z<R+.81)assert.ok(Math.abs(x)+.04<.138);
      if(z>R+.36&&z<F-.5)assert.ok(y+.04<.261);
      if(Math.abs(z-R)<.11){assert.ok(Math.abs(x)>.226);assert.ok(y+.04<.478);}
    }
  }
});

test('Dunlin uses the forward collector, transverse four and single diagonal silencer',()=>{
  const {S,d,road,stand,out}=parts('dunlin_16t');
  assert.equal(S.wb,2.567);
  assert.deepEqual(S.track,[1.618,1.618]);
  assert.deepEqual(S.discs,[300,300]);
  assert.deepEqual(S.asphaltDiscs,[355,355]);
  assert.equal(d.cyl,4);
  assert.equal(d.restrictorMM,32);
  assert.equal(d.gears,5);
  const bounds=(name,i)=>{
    const points=road.parts.filter(p=>p.tag===name).flatMap(p=>road.p.slice(p.start*9,p.end*9).filter((x,j)=>j%3===i));
    assert.ok(points.length,name);
    return [Math.min(...points),Math.max(...points)];
  };
  assert.equal(road.parts.filter(p=>p.tag==='inlet runners').length,4);
  assert.ok(bounds('turbocharger',2)[0]>d.F);
  assert.ok(bounds('intake plenum',2)[1]<d.F);
  assert.ok(bounds('air cleaner',0)[1]<-.1);
  // The early split pack puts the intercooler beside the radiator.
  // The cold pipe bends back inboard above the gearbox.
  const cold=bounds('charge pipes',0)[1];
  assert.ok(cold>.327&&cold<.35);
  assert.ok(bounds('charge pipes',1)[1]>.762);
  assert.ok(bounds('charge pipes',2)[1]-d.F>.54);
  const [inner,outer]=bounds('charge cooler',0);
  assert.ok(inner>.11&&outer>.365&&outer<.39);
  assert.ok(Math.abs(bounds('radiator',0)[1]-inner)<.002);
  assert.ok(bounds('air cleaner',1)[1]>.75);
  assert.ok(bounds('oil cooler',1)[1]<.28);
  assert.deepEqual(d.cfg.struts[0].slice(4),[.548,.794,-.067]);
  for(const [tag,kind] of [['inner wings','apron'],['lock panel','pressing'],['bulkhead','scuttle'],['brace','cylinder']]){
    assert.ok(stand.parts.some(p=>p.tag===tag&&p.kind===kind),tag);
    assert.ok(!road.parts.some(p=>p.tag===tag&&p.kind===kind),tag);
  }
  for(const tag of ['engine loom','brake reservoirs','fuel rail','heat shield','hydraulic control','axle disconnect']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
  const E=out.exhaust;
  assert.equal(E.boxes.length,1);
  const [box]=E.boxes,[a,b,r]=box.line;
  assert.ok(b[0]>a[0]+.24&&b[2]<a[2]-.16&&b[1]<a[1]);
  assert.equal(box.volumes.length,4);
  for(const p of road.parts.filter(p=>p.tag==='silencer')){
    for(let n=p.start*9;n<p.end*9;n+=3){
      const [x,y,z]=road.p.slice(n,n+3),e=1e-6;
      assert.ok(box.volumes.some(v=>x>=v[0]-e&&x<=v[1]+e&&y>=v[2]-e&&y<=v[3]+e&&z<=v[4]+e&&z>=v[5]-e));
    }
  }
  const geo=new Function(section('function ex43Geo(E, X)','\n}',true)+';return ex43Geo')()(E,{r:.039});
  const len=+Math.hypot(...b.map((v,i)=>v-a[i])).toFixed(3);
  assert.deepEqual(geo.el.filter(p=>p[0]==='b'),[['b','sil',r*2,r*2,len,0]]);
});

test('Jacana locates its turbo behind the head and its offset filter above the front return',()=>{
  const {S,d,road,stand}=parts('jacana_16t');
  assert.equal(S.wb,2.56);
  assert.equal(S.redline,7500);
  assert.equal(d.restrictorMM,32);
  assert.equal(d.gears,5);
  assert.equal(d.cyl,4);
  const bounds=(tag,i)=>{
    const list=road.parts.filter(p=>p.tag===tag).flatMap(p=>road.p.slice(p.start*9,p.end*9).filter((v,j)=>j%3===i));
    assert.ok(list.length,tag);
    return [Math.min(...list),Math.max(...list)];
  };
  assert.ok(bounds('turbocharger',2)[1]<d.F-.08);
  assert.ok(bounds('intake plenum',2)[0]>d.F+.05);
  assert.ok(bounds('air cleaner',0)[0]>0);
  assert.ok(bounds('air cleaner',2)[1]>d.F+.5);
  assert.ok(bounds('power steering',0)[1]<-.26);
  assert.ok(bounds('expansion tank',0)[0]>.34);
  const radiator=bounds('radiator',0), cooler=bounds('charge cooler',0);
  assert.ok(radiator[0]<-.35 && cooler[1]>.35);
  assert.ok(radiator[1]<cooler[0],'the two cores sit beside each other');
  assert.ok(bounds('steering cooler',1)[1]<bounds('radiator',1)[0]);
  assert.ok(bounds('oil cooler',1)[1]<bounds('charge cooler',1)[0]);
  for(const tag of ['wastegate','fuel rail','high pressure pump','pop off duct','axle disconnect','brace','engine loom',
                    'fan motor','starter','water pump','oil heat exchanger','isolators','bonnet catches']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
  const hydraulic=stand.parts.filter(p=>p.tag==='steering lines'&&p.kind==='tube'&&p.end-p.start>200);
  assert.equal(hydraulic.length,2,'pressure and return lines');
  for(const [i,p] of hydraulic.entries()){
    const pts=stand.p.slice(p.start*9,p.end*9);
    const near=(x,y,z)=>pts.some((v,j)=>j%3===0&&Math.hypot(v-x,pts[j+1]-y,pts[j+2]-d.F-z)<.012);
    assert.ok(near(i?.063:-.065,.439,-.16),'terminates at the stationary rack');
    assert.ok(i?near(-.037,.216,.54):near(-.35,.524,.185),'starts at the cooler or pump');
  }
  const pads=stand.parts.filter(p=>p.tag==='radiator support' && p.kind==='cylinder' && p.end-p.start===40);
  assert.equal(pads.length,2,'round mounting pads on the top channel');
  assert.ok(!road.parts.some(p=>p.tag==='radiator support' && p.kind==='cylinder'));
  for(const mesh of [road,stand])assert.ok(mesh.p.every(Number.isFinite));
});

test('Jacana gravel arm eye centres follow the V2 Evo dimensions',()=>{
  const {d}=parts('jacana_16t');
  for(const [i,[x,h,a,b]] of d.cfg.struts.entries()){
    const z=i?0:.014,mm=t=>1000*Math.hypot(.8-.118-x,.31-.14-h,t-z);
    const [camber,caster]=i?[510.1,488.3]:[376.1,395.4];
    assert.ok(Math.abs(mm(a)-camber)<.05);
    assert.ok(Math.abs(mm(b)-caster)<.05);
  }
});

test('Pipit uses the split filter and separate transmission and final drive coolers',()=>{
  const {S,d,road,stand}=parts('pipit_16t');
  assert.deepEqual(d.cfg.rotor,[33,33]);
  assert.deepEqual(S.calipers,[[38.1,41.3],[38.1,41.3]]);
  assert.equal(d.cfg.lugs,5);
  assert.equal(d.cfg.pcd,.122);
  assert.ok(stand.parts.some(p=>p.tag==='induction hose'&&p.kind==='reinforced hose'&&p.closed));
  assert.equal(S.wb,2.55);
  assert.equal(S.len,4.07);
  assert.equal(S.width,1.82);
  assert.deepEqual(S.discs,[300,300]);
  assert.deepEqual(S.asphaltDiscs,[355,355]);
  assert.equal(d.restrictorMM,32);
  assert.equal(d.cyl,4);
  assert.equal(d.gears,5);
  assert.equal(d.cfg.plates,2);
  assert.equal(road.parts.filter(p=>p.tag==='inlet runners').length,4);
  for(const tag of ['airbox sensor','gearbox cooling','rear cooling','engine loom','turbo coolant','fuel rail','axle disconnect']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
  for(const mesh of [road,stand])assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
});

test('Pipit pipe clears the rear axle and runs back to the central opening',()=>{
  const s=k.ckSink('BodyMesh'),runs=[],cans=[];
  const F=1.0455,R=F-2.55,end=[0,.207,R-.69+.137];
  k.worldPipe301({s,d:{F,R,cfg:k.worldStation301.pipit_16t},X:{r:.037},a:[.107,.543,F+.294],ends:[end],
    tube:q=>runs.push(q),can:(...a)=>cans.push(a),strap:[.2,.2,.2]});
  assert.equal(cans.length,1);
  const [[a,b,r,oriented]]=cans;
  assert.ok(oriented&&Math.abs(a[0])<.03&&Math.abs(b[0])<.03&&b[2]<a[2]-.2);
  assert.ok(b[1]-r>.14);
  assert.deepEqual(runs[0].at(-1),runs[1][0]);
  assert.deepEqual(runs[1].at(-1),a);
  assert.deepEqual(runs[2][0],b);
  assert.deepEqual(runs[2].at(-1),end);
  for(let i=1;i<runs[2].length;i++)assert.ok(runs[2][i][2]<runs[2][i-1][2]);
  for(const [x,y,z] of runs[1]){
    if(Math.abs(z-R)<.11)assert.ok(x>.225&&y>.37&&y<.44);
    if(z>R+.36&&z<F-.5)assert.ok(Math.abs(x)+.04<.138&&y+.04<.261);
  }
});

test('Ouzel has a cowl-side turbo, four individual runner arcs and a five-speed rigid drive',()=>{
  const {S,d,road,stand,out}=parts('ouzel_16t');
  assert.deepEqual([S.wb,S.len,S.width],[2.493,4.065,1.82]);
  assert.deepEqual(S.discs,[300,300]);
  assert.deepEqual(S.asphaltDiscs,[355,355]);
  assert.deepEqual(d.cfg.rotor,[32,32]);
  assert.equal(d.restrictorMM,32);
  assert.equal(d.cyl,4);
  assert.equal(d.gears,5);
  assert.equal(d.cfg.lugs,5);
  assert.ok(out.front.includes('axle disconnect')&&d.cfg.down[2]<0);
  const runners=road.parts.filter(p=>p.tag==='inlet runners');
  assert.equal(runners.length,4);
  for(const p of runners){
    const pts=road.p.slice(9*p.start,9*p.end);
    const z=pts.filter((_,i)=>i%3===2);
    assert.ok(Math.min(...z)>d.F&&Math.max(...z)>d.F+.29);
  }
  for(const tag of ['boost sensor','fuel rail','air restrictor','cowl','power steering','engine loom','bonnet catch']){
    assert.ok(stand.parts.some(p=>p.tag===tag),tag);
  }
});

test('Ouzel exhaust climbs over the rear shaft and leaves beside the right rear arch',()=>{
  const s=k.ckSink('BodyMesh'),runs=[],cans=[];
  const F=.41*2.493,R=F-2.493,axis=[-.199,-.182,-Math.sqrt(1-.199**2-.182**2)];
  const tip=[-.344,.193,R-.706],end=tip.map((x,i)=>x-.151*axis[i]);
  k.worldPipe301({s,d:{F,R,cfg:k.worldStation301.ouzel_16t},X:{r:.037},a:[-.182,.517,F-.219],ends:[end],
    tube:p=>runs.push(p),can:(...a)=>cans.push(a),strap:[.2,.2,.2],steel:[.3,.3,.31]});
  assert.equal(cans.length,1);
  assert.equal(runs.length,3);
  const [[a,b,r]]=cans;
  assert.ok(a[0]<-.28&&b[0]<a[0]&&b[2]<a[2]-.16&&b[1]-r>.18);
  assert.ok(end[0]<b[0]&&end[1]<b[1]&&end[2]<b[2]-.12);
  assert.equal(k.worldStation301.ouzel_16t.pcd,.135);
  assert.deepEqual(runs[0].at(-1),runs[1][0]);
  assert.deepEqual(runs[1].at(-1),a);
  assert.deepEqual(runs[2][0],b);
  assert.deepEqual(runs[2].at(-1),end);
  const above=runs[1].filter(([,,z])=>Math.abs(z-R)<.11);
  assert.equal(above.length,3);
  for(const [x,y] of above)assert.ok(x<=-.20&&x>-.28&&y>.355&&y<=.37);
  for(const [x,y,z] of runs[1]){
    if(z>R+.36&&z<R+.95)assert.ok(Math.abs(x)+.04<.138&&y+.04<.34);
  }
});

test('A curved rear pane follows the resolved hatch hinge, leaving a boot window fixed',()=>{
  const panel=new Function(section('function curvedPanel316(','\n}',true)+';return curvedPanel316')();
  const hatch={n:2,hatch:true},boot={n:2,hatch:false};
  assert.equal(panel('rw',hatch),2);
  assert.equal(panel('rw',boot),0);
  assert.equal(panel('rw',null),0);
  assert.equal(panel('deck',boot),null);
  for(const part of ['ws','roof'])assert.equal(panel(part,hatch),0);
  assert.ok(html.includes('bandPanel=curvedPanel316(k,rearP)'));
});

function rearCorner377(id,i) {
  const S=cars.find(v=>v.id===id),side=i===2?1:-1;
  const f=.41*S.wb,z=f-S.wb;
  const d=k.kitLayout293(id,S,f,z,f+.792,z-.69,f-.49,.28);
  const w={piv:new THREE.Object3D(),front:false,yTop:.41};
  w.piv.position.set(side*.8,.31,z);
  const qn=(x,y,t)=>({p:[-side*x,y,t],wheel:true}),qb=(x,y,t)=>({p:[side*x,y,t]});
  const v=o=>new THREE.Vector3().fromArray(o.p);
  const world=o=>o.wheel?v(o).applyQuaternion(w.piv.quaternion).add(w.piv.position):v(o);
  const mix=(a,b,t)=>({p:world(a).lerp(world(b),t).toArray()});
  const along=(a,b,r)=>mix(a,b,r/world(a).distanceTo(world(b)));
  const parts={};
  const tube=(a,b,r,col,o)=>{parts[o.kit293]??={a,b,r,...o};};
  const [,,,,x,h,dz]=d.cfg.struts[1];
  k.kitLinks293({w,i,d,front:false,qn,qb,z,tube,mix,along,C:{},LBJ:qn(.118,-.14,0),
    sc:qn(.119,.03,.01),top:qb(x,h,z+dz),seat:qn(.168,.146,.011)});
  const span=name=>{
    const {a,b}=parts[name];
    return world(a).distanceTo(world(b));
  };
  return {w,parts,span,world,z,side};
}

for(const id of ['pipit_16t','ouzel_16t']){
  test(id+' keeps both legs and the toe link rigid on both sides of the rear axle',()=>{
    const names=['wishbone','adjustable leg','toe arm'];
    const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+' vs '+y);
    for(const i of [2,3]){
      const {w,span,z,side,parts,world}=rearCorner377(id,i);
      const {piv:p,rear377:g}=w,rad=-side*Math.PI/180;
      assert.equal(parts['reservoir hose'].t,'hose375');
      for(const height of [.28,.324,.39])for(const tilt of [-4,-1,.5])for(const toe of [-.8,.15,.8]){
        k.alignRear377(g,height,tilt*rad,toe*rad,3*rad);
        const lengths=[];
        for(const dy of [0,-.08,.047,.494-height,.155-height,.41-height,-.015,0]){
          p.position.set(.8*side,height+dy,z);
          const yaw=(toe+3*dy)*rad,roll=(tilt-10*dy)*rad;
          p.rotation.set(0,yaw,roll);
          k.kpShift(w,yaw);
          assert.equal(g.bent,false);
          if(!dy){
            close(p.position.x,.8*side);close(p.position.z,z);
            close(p.rotation.y,yaw);
          }
          close(p.rotation.z,roll);close(p.position.y,Math.min(w.yTop,height+dy));
          names.forEach((label,j)=>{const L=span(label);lengths[j]??=L;close(L,lengths[j]);});
          const joint=world(parts.wishbone.b);
          close(joint.distanceTo(world(parts['adjustable leg'].b)),0);
          close(joint.z,g.z);
          const before=p.position.clone(),prior=p.quaternion.clone();
          k.poseRear377(w);
          close(before.distanceTo(p.position),0);close(prior.dot(p.quaternion),1);
        }
      }
    }
  });
}
test('Rear axle preserves an impact, replay and partial repair until the alignment is restored',()=>{
  const {w}=rearCorner377('pipit_16t',3),g=w.rear377,p=w.piv;
  k.alignRear377(g,.34,-.03,.007,.04);
  const pose=(angle,corner)=>{
    p.position.set(g.hubX,.34,g.hubZ);
    p.rotation.set(0,angle,-.03);
    k.kpShift(w,angle,corner);
    return p.position.toArray().concat(p.quaternion.toArray());
  };
  const original=pose(.007,{arm:1});
  for(const c of [{arm:0,off:true,toe:.049},{arm:.25,toe:.017},{arm:.8,toe:.0002}]){
    const yaw=(c.arm ? .007 : 0)+c.toe;
    const hit=pose(yaw,c);
    assert.equal(g.bent,true);assert.ok(Math.abs(p.rotation.y-yaw)<1e-9);
    if(c.toe>.001)assert.deepEqual(pose(yaw),hit);
    assert.deepEqual(pose(.007,{arm:1,cam:0,toe:0}),original);
  }
});
