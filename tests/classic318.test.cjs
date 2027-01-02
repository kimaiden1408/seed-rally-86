'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end,include=false){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j+(include?end.length:0));
}
const k=new Function('THREE',[
  section('const ckArea2 =','\n'),
  ...['yaFloor209','yaDrive209','yaBay209','glFloor205','glJoin205','glDrive205','glBay205','mechanicalTools209','keFloor200','keDrive200','keBay200','baBay196','baDrive196','baFloor196','baRest325','worksMark303','feBay192','fePartition190','caFloor187','caBay188','kitWeb294','bore292','piBay181','shBay184','shFloor183'].map(n=>section('function '+n+'(','\n}',true)),
  'const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));',
  section('const poHood211=', 'function poParts211('),
  section('const yaBonnet207=', 'function yaParts207('),
  section('const glHood203=', 'function glParts203('),
  section('const keArch198=', 'function keParts198('),
  section('const baArc194=', 'function baParts194('),
  section('const feArc190=', 'function feParts190('),
  section('const caArc186=', 'function caParts186('),
  section('const shArc182=', 'function shParts182('),
  section('function piStation321(', 'function piParts179('),
  section('const cv3 = {','\n};',true),
  ...['ckSub','ckCross','ckDot'].map(n=>section('const '+n+' =',';',true)),
  ...['ckFace106','ckRot','ckBox','ckCyl','baySides106','ckSink','ckPrism','sweep111','xeBay168'].map(n=>section('function '+n+'(','\n}',true)),
  section('const xeMix165=', 'function xeRim165('),
  section('function luFair171(', '\n}',true),
  section('const luArc170=', 'function luRim170('),
  section('function luBay174(', '// Build 177'),
  section('const taArc175=', 'function taParts175('),
  section('function taPort177(', 'function taStrut177('),
  'return {poHull211,poBay213,poDrive213,yaHull207,yaDrive209,yaBay209,glHull203,glDrive205,glBay205,keHull198,keDrive200,keBay200,baHull194,baBay196,baDrive196,baRest325,feHull190,fePartition190,feBay192,caHull186,caBay188,caFloor187,shFloor183,shHull182,shBay184,piHull179,piStation321,piBay181,taHull175,taStation320,taBay177,xeHull165,ckSink,xeBay168,luHull170,luHalfAxle174,luBay174,cv3}'
].join('\n'))(require('../vendor/three.r128.min.js'));
const C={hood:[1,1,1],roof:[1,1,1],base:[.7,.7,.7],white:[1,1,1],pin:[1,0,0],band:[0,1,0]};
function scene(){
  return {body:k.ckSink('BodyMesh'),glass:k.ckSink('GlassMesh'),C,D:{},a:1.2862,
    hoodP:{n:1},rearP:{n:2},doors:[{n:3,sd:1},{n:4,sd:-1}]};
}
function manifold(sinks){
  // Quantise only to remove arithmetic noise. An undirected edge needs
  // exactly two different faces traversing it in opposite directions.
  const keys=new Map();
  for(const {p,pn,c} of sinks){
    assert.ok(p.every(Number.isFinite)&&c.every(Number.isFinite));
    assert.equal(p.length,pn.length*9);
    for(let i=0;i<p.length;i+=9){
      const v=[0,3,6].map(j=>p.slice(i+j,i+j+3).map(x=>Math.round(x*1e7)).join(','));
      assert.equal(new Set(v).size,3);
      for(let j=0;j<3;j++){
        const a=v[j],b=v[(j+1)%3],e=a<b?a+' '+b:b+' '+a;
        const q=keys.get(e)||[0,0];
        q[a<b?0:1]++;
        keys.set(e,q);
      }
    }
  }
  for(const [e,n] of keys)assert.deepEqual(n,[1,1],e);
}
test('Xebec body and glazing close across the two clamshell and liner seams',()=>{
  const ctx=scene();
  k.xeHull165(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.deepEqual([...new Set(glass.pn)].sort(),[0,2,3,4]);
  assert.deepEqual(hoodP.hinge.a,[1,0,0]);
  assert.deepEqual(rearP.hinge.a,[-1,0,0]);
  const at=u=>D.xeSections.find(q=>q.u===u).pts;
  assert.equal(Math.max(...at(1225).map(q=>q[1])),1140);
  assert.ok(at(690)[14][2]-at(690).at(-1)[2]>480);
  assert.ok(at(-263)[1][0]<413&&at(0)[2][1]>=750);
});
test('The V6 cradle stays on the car and each cover takes its own fittings',()=>{
  const {body,a,hoodP,rearP}=scene();
  const bay=k.xeBay168(body,C,a,a-2.18,hoodP,rearP);
  assert.ok(body.p.every(Number.isFinite)&&body.c.every(Number.isFinite));
  const units=new Set();
  let last=0;
  for(const p of body.parts){
    const name=p.unit.slice(6);
    assert.ok(p.unit.startsWith('xe168.'));
    units.add(name);
    assert.equal(p.start,last,name);
    last=p.end;
    const owner=name==='noseLining'?1:name==='tailLining'?2:0;
    assert.ok(body.pn.slice(p.start,p.end).every(q=>q===owner),name);
  }
  assert.equal(last,body.p.length/9);
  for(const id of ['noseLining','tailLining','final drive','clutch','headers forward','headers aft','twin choke','toeBoard','transaxle','cradle','saddle','silencer'])assert.ok(units.has(id),id);
  assert.equal(bay.exhaust.ends.length,2);
  assert.ok(bay.exhaust.runs.length>50);
  assert.ok(Math.abs(bay.drive.r.z-(a-2.18))<.00001);
});

test('Lugger closes around the main beams, the four panes and both hinged covers',()=>{
  const ctx={...scene(),a:1.344};
  k.luHull170(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.deepEqual([...new Set(glass.pn)].sort(),[0,3,4]);
  assert.equal(glass.pn.length,D.luPanes171.length);
  for(const name of ['L','R','ws','rw']){
    const pane=D.luPanes171.flatMap((id,i)=>id===name?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(pane)].sort(),name==='L'?[0,3]:name==='R'?[0,4]:[0]);
  }
  assert.ok(hoodP.hinge.p[2]>1.89&&rearP.hinge.p[2]<-1.13);
  const roof=D.luRows.find(r=>r.u===1320).pts;
  assert.ok(roof.at(-1)[1]>=1128&&roof.at(-1)[1]<=1131);
  const out={front:[],rear:[]};
  const engine=k.luBay174(body,false,out);
  assert.ok(engine.gb.z0>engine.z0);
  assert.ok(body.p.every(Number.isFinite)&&body.c.every(Number.isFinite));
  const details=scene().body;
  k.luBay174(details,true,out);
  const names=new Set(details.parts.map(q=>q.unit));
  for(const name of ['gearcase','fuel','ignition','bellhousing','breather','rocker fittings','fuse panel','spare rim'])
    assert.ok(names.has('lu174.'+name),name);
});
test('Lugger rear hubs carry two dampers and a spring per swing axle',()=>{
  const which=new Function('D','front','ty',section('const swingAxle=D.lug174',';',true)+'return swingAxle');
  assert.ok(which({lug174:true},false,'swing'));
  assert.ok(!which({lug174:true},true,'swing'));
  assert.ok(!which({},false,'swing'));
  assert.ok(html.includes('else if (swingAxle) {\n        arm=luHalfAxle174('));
  assert.ok(html.includes('driven && !solid && !swingAxle'));
  for(const rise of [-.06,0,.10]){
    const tubes=[],springs=[],dampers=[];
    const qn=(x,y,z)=>[.698-x,.31+rise+y,-.756+z];
    k.luHalfAxle174({i:2,z:-.756,ht:.698,q:qn,qn,qb:(...p)=>p,C:{},
      tube:(a,b,r,c,p)=>tubes.push([p.lu174,a,b]),damper:(...p)=>dampers.push(p),spring:(...p)=>springs.push(p),
      mix:k.cv3.lerp,along:(a,b,h)=>k.cv3.madd(a,k.cv3.norm(k.cv3.sub(b,a)),h)});
    assert.equal(springs.length,1);
    assert.equal(dampers.length,2);
    assert.equal(tubes.filter(q=>q[0]==='lower eye').length,2);
    assert.equal(tubes.find(q=>q[0]==='trumpet')[2][1],.31+rise);
    assert.equal(tubes.find(q=>q[0]==='bell')[1][1],.28);
  }
});

test('Tartane shell closes over four wheel houses, the filler return and transmission tunnel',()=>{
  const ctx={...scene(),a:1.245};
  k.taHull175(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.deepEqual([...new Set(glass.pn)].sort(),[0,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const name of ['L','R','ws','rw']){
    const pane=D.paneId320.flatMap((id,i)=>id===name?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(pane)].sort(),name==='L'?[0,3]:name==='R'?[0,4]:[0]);
  }
  assert.equal(k.taStation320(-755),-660);
  assert.equal(k.taStation320(3426),3521);
  assert.equal(k.taStation320(3055),3055);
  assert.ok(hoodP.hinge.p[2]>1.81&&rearP.hinge.p[2]<-1.61);
  const row=u=>D.taRows.find(r=>r.u===u).pts;
  assert.equal(row(1352)[18][1],1360);
  assert.equal(row(2490)[18][1],1318);
  assert.ok(Math.abs(row(532)[18][2]-432)<1);
  const h=body.p.filter((p,j)=>j%3===1&&Math.abs(body.p[j-1])<.001&&Math.abs(body.p[j+1]-.143)<.001);
  assert.ok(Math.abs(Math.min(...h)-.353)<1e-6);
});

test('Tartane gearbox is aft of the block with distinct selectable mechanical parts',()=>{
  const {body}=scene(),out={front:[],rear:[]};
  const E=k.taBay177(body,false,out);
  assert.equal(E.gb.z0,E.z1);
  assert.ok(E.gb.along&&E.gb.z1<E.z1&&E.gb.y0>.18);
  const {body:detail}=scene();
  k.taBay177(detail,true,out);
  for(const [mesh,partNames] of [[body,['twin cam block','timing drive','headers','gearbox','final drive','fuel cell','pump rack']],
    [detail,['trumpets','metering pump','gearcase','filler tray','radiator','differential carrier']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of partNames)assert.ok(units.has('ta177.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
});

test('Pinnace follows the asymmetric arch widths and has independently assigned side and curved screen triangles',()=>{
  const ctx={...scene(),a:1.32385};
  k.piHull179(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:[0]);
  }
  assert.equal(k.piStation321(-675),-600);
  assert.equal(k.piStation321(3303),3378);
  const row=u=>D.piRows.find(r=>r.u===u).pts;
  assert.equal(Math.max(...row(0).map(p=>p[0]))*2,1664);
  assert.equal(Math.max(...row(2407).map(p=>p[0]))*2,1700);
  assert.equal(row(1590)[18][1],1352);
  assert.ok(row(612)[18][2]<row(612)[14][2]-45);
  assert.ok(row(2741)[18][2]>row(2741)[14][2]+40);
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
});

test('Pinnace separates the bell, gearbox, fuel support and service hardware',()=>{
  const {body}=scene(),{body:detail}=scene();
  const E=k.piBay181(body,false);
  k.piBay181(detail,true);
  assert.equal(E.gb.z0,E.z1);
  assert.equal(E.gb.z1,.441);
  assert.ok(E.gb.along&&E.gb.y0>.19);
  for(const [mesh,list] of [[body,['alloy crankcase','16 valve head','injection','gearbox','bellhousing','boot oil vessel','tank web']],
      [detail,['slide throttle linkage','cam carrier','transmission hardware','selector','filler neck','twin pumps']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('pi181.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  for(const name of ['bellhousing','gearbox']){
    const p=body.parts.find(t=>t.unit==='pi181.'+name&&t.kind==='transmission');
    assert.ok(p,name);
    manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
  }
});

test('Shallop assigns just the inclined rear pane to the hatch and joins the tunnel and sill to the body',()=>{
  const ctx={...scene(),a:1.13411};
  k.shHull182(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:id==='rw'?[2]:[0]);
  }
  const row=u=>D.shRows.find(r=>r.u===u).pts;
  for(const u of [0,2413])assert.equal(Math.max(...row(u).map(p=>p[0]))*2,1709);
  assert.equal(row(1510)[18][1],1405);
  assert.equal(row(584)[18][2],664);
  assert.ok(row(3016)[18][2]>row(3016)[14][2]);
  assert.equal(rearP.id,'tail');
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
});

test('Shallop closes each transmission casting and the new spring and damper towers',()=>{
  const {body}=scene(),{body:detail}=scene();
  const E=k.shBay184(body,false);
  k.shBay184(detail,true);
  assert.equal(E.gb.z0,E.z1);
  assert.equal(E.gb.z1,.253);
  assert.ok(E.gb.along&&E.gb.y0>.19);
  for(const [mesh,list] of [[body,['slant four','twin cam carriers','engine mounts','gearbox','bellhousing','extension housing','rear enclosure']],
      [detail,['twin carburettors','valve cover fins','selector','clutch cable','inspection lid','rear service panel','filler neck']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('sh184.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  for(const name of ['bellhousing','gearbox','extension housing']){
    const p=body.parts.find(t=>t.unit==='sh184.'+name&&t.kind==='transmission');
    assert.ok(p,name);
    manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
  }
  const towers=body.parts.filter(t=>t.kind==='casting'&&t.unit==='sh184.rear enclosure');
  assert.equal(towers.length,4);
  for(const p of towers)manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Shallop drilled foot supports have a continuous bore wall even between adjacent holes',()=>{
  const {body}=scene();
  k.shFloor183(body,.245,{pedals:[]});
  const supports=body.parts.filter(p=>p.kind.endsWith('foot support'));
  assert.equal(supports.length,2);
  for(const p of supports){
    const n=p.kind.startsWith('driver')?14:63;
    assert.ok(p.end-p.start>=24*n);
    manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
  }
});

test('Carrack keeps the curved rear screen on the body and joins both wheel houses to the transmission tunnel',()=>{
  const ctx={...scene(),a:1.18346};
  k.caHull186(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:[0]);
  }
  const row=u=>D.caRows.find(r=>r.u===u).pts;
  for(const u of [0,2518])assert.equal(Math.max(...row(u).map(p=>p[0]))*2,1760);
  assert.equal(row(1515)[18][1],1360);
  assert.equal(row(635)[18][2],679);
  assert.ok(row(2854)[18][2]>row(2854)[14][2]);
  assert.equal(rearP.id,'boot');
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
});

test('Carrack closes each transmission casting and both pairs of spring and damper towers',()=>{
  const {body}=scene(),{body:detail}=scene();
  const E=k.caBay188(body,false);
  k.caBay188(detail,true);
  assert.equal(E.gb.z0,E.z1);
  assert.equal(E.gb.z1,.306);
  assert.ok(E.gb.along&&E.gb.y0>.19);
  for(const [mesh,list] of [[body,['bottom end','cylinder head','upper damper mounts','gearbox','bellhousing','extension housing','boot floor']],
      [detail,['twin carburettors','heatshield','selector','clutch release','cam cover','air filter screen','boot seams']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('ca188.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  for(const name of ['bellhousing','gearbox','extension housing']){
    const p=body.parts.find(t=>t.unit==='ca188.'+name&&t.kind==='transmission');
    assert.ok(p,name);
    manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
  }
  const towers=body.parts.filter(t=>t.kind==='casting'&&['ca188.boot floor','ca188.upper damper mounts'].includes(t.unit));
  assert.equal(towers.length,8);
  for(const p of towers)manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Carrack has closed perforated supports in both footwells',()=>{
  const {body}=scene();
  k.caFloor187(body,.245,{pedals:[],leverBase:[.006,.385,.132]});
  for(const [kind,n] of [['navigator foot support',35],['driver foot support',14]]){
    const p=body.parts.find(o=>o.kind===kind);
    const V=body.p.slice(p.start*9,p.end*9);
    manifold([{p:V,pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
    const points=new Set();
    for(let i=0;i<V.length;i+=3)points.add(V.slice(i,i+3).map(x=>Math.round(x*1e7)).join(','));
    assert.equal(points.size-(p.end-p.start)/2,2-2*n);
  }
});

test('Felucca front and rear widths follow the Group 4 axle planes with the hatch closed',()=>{
  const ctx={...scene(),a:1.458};
  ctx.D.fe192=true;
  k.feHull190(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  const row=u=>D.feRows.find(r=>r.u===u).pts;
  for(const [u,w] of [[0,1576],[2430,1746],[1982,1746]])assert.equal(Math.max(...row(u).map(p=>p[0]))*2,w);
  assert.equal(row(1495)[18][1],1323);
  assert.equal(row(524)[18][2],526);
  assert.equal(rearP.id,'tail');
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
});

test('Felucca keeps a separate fixed pane between the race seats and removable load deck',()=>{
  const ctx=scene();
  k.feHull190(ctx);
  const {body,glass,D}=ctx;
  k.fePartition190(body,glass,-.53,[0,0,0],D);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw','divider']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:id==='rw'?[2]:[0]);
    if(id==='divider')assert.equal(panel.length,4);
  }
});
test('Felucca closes its gearbox sections, flanges and hollow suspension towers',()=>{
  const {body}=scene(),{body:detail}=scene();
  const E=k.feBay192(body,false,{rear:[]},[]);
  k.feBay192(detail,true);
  assert.ok(E.z1>-.972&&E.gb.z1<-.972);
  assert.ok(detail.shelf192>0&&detail.shelf192<detail.p.length/3);
  for(const [mesh,list] of [[body,['block','transaxle','bellhousing','fifth gear cover','differential','turbo','load deck']],
      [detail,['transaxle ribs','selector','ignition','charge cooler','metering','lift-out shelf','rear spare','retaining belt']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('fe192.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  for(const name of ['bellhousing','transaxle','fifth gear cover','differential']){
    const p=body.parts.find(t=>t.unit==='fe192.'+name&&t.kind==='turned');
    assert.ok(p,name);
    manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
  }
  const towers=body.parts.filter(t=>t.kind==='casting'&&['fe192.front structure','fe192.rear structure'].includes(t.unit));
  assert.equal(towers.length,4);
  for(const p of towers)manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Barque keeps the curved rear screen on the body and joins both wheel houses to the transmission tunnel',()=>{
  const ctx={...scene(),a:1.0096};
  ctx.D.ba196=true;
  k.baHull194(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:[0]);
  }
  const row=u=>D.baRows.find(r=>r.u===u).pts;
  for(const u of [0,2524])assert.equal(Math.max(...row(u).map(p=>p[0]))*2,1733);
  assert.equal(row(1900)[18][1],1346);
  assert.equal(row(555)[18][2],429);
  assert.ok(row(2887)[18][2]>row(2887)[14][2]);
  assert.equal(rearP.id,'boot');
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
});


test('Barque pairs the forward five and gearbox with two final drives and a centre bearing',()=>{
  const {body}=scene(),{body:detail}=scene();
  const out={front:[],rear:[]},E=k.baBay196(body,false,out,[]);
  k.baBay196(detail,true);
  const prims=[];
  k.baDrive196(out,prims);
  assert.ok(E.z1>out.drive.f.z&&E.gb.z0>E.z1);
  assert.equal(E.gb.z1,out.prop.a[2]);
  assert.equal(out.prop.b,out.drive.r.nose);
  assert.equal(out.drive.f.z-out.drive.r.z,2.524);
  assert.equal(out.prop.zm,-.431);
  for(const [mesh,list] of [[body,['crankcase','cam drive','front final drive','intake plenum','upper damper mounts','five speed','bellhousing','spare wheel','boot floor','oil tank']],
      [detail,['filler','spare clamp','rear brace','battery','selector','cylinder head','centre bearing']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('ba196.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  const cases=body.parts.filter(t=>t.kind==='transmission');
  assert.deepEqual(cases.map(p=>p.unit),['ba196.bellhousing','ba196.five speed','ba196.centre differential']);
  const towers=body.parts.filter(t=>t.kind==='casting'&&['ba196.inner wings','ba196.upper damper mounts'].includes(t.unit));
  assert.equal(towers.length,4);
  for(const p of [...cases,...towers])manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Barque footrest surfaces have three and fifteen open bores with closed walls',()=>{
  const {body}=scene();
  for(const [i,kind,n] of [[1,'navigator foot support',15],[0,'driver foot support',3]]){
    k.baRest325(body,{c:[.2,.35,.5],Y:[0,.8,.6],N:[0,.6,-.8]},i,[.4,.4,.4],[0,0,0],true);
    const p=body.parts.find(o=>o.kind===kind);
    const V=body.p.slice(p.start*9,p.end*9);
    manifold([{p:V,pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
    const points=new Set();
    for(let i=0;i<V.length;i+=3)points.add(V.slice(i,i+3).map(x=>Math.round(x*1e7)).join(','));
    assert.equal(points.size-(p.end-p.start)/2,2-2*n);
  }
});

test('Ketch keeps the curved rear screen on the body and joins both wheel houses to the transmission tunnel',()=>{
  const ctx={...scene(),a:1.38592};
  ctx.D.ke200=true;
  k.keHull198(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:[0]);
  }

  const row=u=>D.keRows.find(r=>r.u===u).pts;
  // Thirty side strips now carry four vertical segments apiece.
  assert.equal(glass.pn.length,360);
  assert.equal(D.paneId320.filter(id=>id==='ws'||id==='rw').length,120);
  for(const id of ['L','R'])assert.equal(D.paneId320.filter(v=>v===id).length,120);
  for(const u of [749,1041,1061,1320,1657,1693,1874,2173,2272]){
    const {pts,pane}=D.keRows.find(r=>r.u===u);
    assert.equal(pane.length,5);
    assert.equal(pane[0],pts[10]);
    assert.equal(pane.at(-1),pts[11]);
    const bow=pane[2][0]-(.51*pts[10][0]+.49*pts[11][0]);
    assert.ok(bow>.5&&bow<6);
    for(let i=1;i<pane.length;i++)assert.ok(pane[i][1]>pane[i-1][1]);
  }
  assert.equal(D.keWings.filter(v=>v.arch).length,58);
  assert.equal(Math.max(...row(0).map(p=>p[0]))*2,1730);
  assert.equal(Math.max(...row(2272).map(p=>p[0]))*2,1800);
  assert.deepEqual(row(1320).at(-1),[0,1320,1344]);
  assert.equal(row(1693)[6][2],1457);
  assert.ok(row(1693)[9][2]>row(1693)[6][2]+.2e3);
  assert.equal(rearP.id,'boot');
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
});

test('Ketch aligns six primaries, a five-speed transaxle and a single outlet behind the crew',()=>{
  const {body}=scene(),{body:detail}=scene();
  const out={front:[],rear:[]},E=k.keBay200(body,false,out,[]),prims=[];
  k.keBay200(detail,true);
  k.keDrive200(out,prims);
  assert.equal(E.ex.length,6);
  assert.equal(out.exhaust.ends.length,1);
  assert.equal(body.parts.filter(t=>t.kind==='fan vane').length,11);
  // The front lands on the flat floor, the rear rises to its folded
  // seam. A straight rib used to extend below the transmission tunnel.
  for(const mesh of [body,detail]){
    const rails=mesh.parts.filter(q=>q.kind==='pressed rail');
    assert.equal(rails.length,mesh===body?4:8);
    for(const part of rails){
      const p=mesh.p.slice(part.start*9,part.end*9);
      manifold([{p,pn:mesh.pn.slice(part.start,part.end),c:mesh.c.slice(part.start*9,part.end*9)}]);
      const y=p.filter((v,j)=>j%3===1),z=p.filter((v,j)=>j%3===2);
      assert.ok(Math.min(...y)>.15&&Math.min(...y)<.17);
      assert.ok(Math.max(...y)>.265&&Math.max(...y)<.276);
      assert.ok(Math.min(...z)>.065&&Math.min(...z)<.067);
      assert.ok(Math.max(...z)>.843&&Math.max(...z)<.845);
    }
  }
  assert.ok(E.gb.z0>out.drive.r.z&&E.gb.z1<E.z0);
  assert.ok(Math.abs(out.sub[0].z-out.drive.r.z-2.272)<1e-6);
  for(const [mesh,list] of [[body,['front luggage','tank','spare','damper tower','front oil cooler','battery','extinguisher','five speed','crankcase','cooling shroud','dry sump tank','bellhousing','final drive','front guard']],
      [detail,['clutch release','fuse board','brake fluid','selector','front oil cooler','fan pulley']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('ke200.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  const cases=body.parts.filter(t=>t.kind==='transmission');
  assert.deepEqual(cases.map(p=>p.unit),['ke200.bellhousing','ke200.five speed']);
  for(const p of [...cases,...body.parts.filter(t=>t.kind==='spare hoop')])manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Galliot keeps the curved rear screen on the body and joins both wheel houses to the transmission tunnel',()=>{
  const ctx={...scene(),a:1.32305};
  ctx.D.gl205=true;
  ctx.body.panelOf=()=>2;
  k.glHull203(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:[0]);
  }

  const row=u=>D.glRows.find(r=>r.u===u).pts;
  assert.equal(glass.pn.length,576);
  for(const u of [0,2815])assert.equal(Math.max(...row(u).filter(Boolean).map(p=>p[0]))*2,1860);
  assert.equal(Math.max(...D.glRows.flatMap(r=>r.pts.map(p=>p[1]))),1330);
  assert.ok(row(690)[15][2]>row(690).at(-1)[2]+125);
  assert.ok(row(3011)[15][2]<row(3011).at(-1)[2]-300);
  assert.equal(rearP.id,'boot');
  assert.ok(Math.abs(hoodP.z0-hoodP.hinge.p[2])<1e-6);
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
  for(let i=0;i<body.pn.length;i++)if(body.pn[i]===2)assert.ok(body.p[i*9+1]>=.704);
});

test('Galliot mounts a V8, automatic, two-piece prop shaft and recessed spare on separate units',()=>{
  const {body}=scene(),{body:detail}=scene();
  const out={front:[],rear:[]},prims=[];
  const E=k.glBay205(body,false,out,[[.491,.299,-2.573],[.413,.299,-2.573]]);
  k.glBay205(detail,true);
  k.glDrive205(out,prims);
  assert.equal(E.ex.length,8);
  assert.equal(out.exhaust.ends.length,2);
  assert.equal(out.exhaust.runs.length,47);
  assert.equal(E.gb.z1,out.prop.a[2]);
  assert.deepEqual(out.prop.b,out.drive.r.nose);
  assert.ok(Math.abs(out.sub[0].z-out.drive.r.z-2.815)<1e-6);
  for(const [mesh,list] of [[body,['boot floor','fuel cell','spare','rear towers','front towers','four speed automatic','crankcase','cooling shroud','front sump','bellhousing','final drive','sump guard']],
      [detail,['filler','tank well','modulator','selector','belt drive','radiator ties','fuel distributor']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('gl205.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  const cases=body.parts.filter(t=>t.kind==='transmission');
  assert.deepEqual(cases.map(p=>p.unit),['gl205.bellhousing','gl205.four speed automatic','gl205.four speed automatic']);
  for(const p of [...cases,...body.parts.filter(t=>t.unit==='gl205.spare')])manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Yawl carries the heated glass on the liftgate above the beam axle',()=>{
  const ctx={...scene(),a:.96447};
  ctx.D.ya209=true;
  ctx.body.panelOf=()=>2;
  k.yaHull207(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:id==='rw'?[2]:[0]);
  }

  const row=u=>D.yaRows.find(r=>r.u===u).pts;
  for(const [station,crown] of [[0,708],[2473,681]]){
    const lip=D.yaWings.filter(r=>Math.abs(r.u-station)<=386);
    assert.equal(lip.length,33);
    assert.equal(row(station)[4][1],crown);
    assert.ok(row(station)[3][1]>crown+40);
    for(const [j,section] of lip.entries()){
      if(j)assert.ok(section.pts[4][2]>lip[j-1].pts[4][2]);
      assert.ok(section.pts[4][1]<section.pts[5][1]);
    }
  }
  assert.equal(glass.pn.length,816);
  for(const [u,w] of [[0,1650],[2473,1690]])assert.equal(Math.max(...row(u).filter(Boolean).map(p=>p[0]))*2,w);
  assert.equal(Math.max(...D.yaRows.flatMap(r=>r.pts.filter(Boolean).map(p=>p[1]))),1440);
  assert.ok(row(390)[15][2]>row(390).at(-1)[2]+320);
  assert.ok(row(2859)[15][2]<row(2859).at(-1)[2]-120);
  assert.equal(rearP.id,'tail');
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
  assert.ok(hoodP.hinge.p[2]>hoodP.latch[2]);
  assert.ok(body.p.some((x,i)=>i%3===0&&Math.abs(x-.3265)<1e-5&&body.p[i+1]>.838&&Math.abs(body.p[i+2]-ctx.a)<1e-5));
  assert.ok(body.p.some((x,i)=>i%3===0&&Math.abs(x-.405)<1e-5&&Math.abs(body.p[i+2]-ctx.a+2.574)<1e-5));
  for(let i=0;i<body.pn.length;i++)if(body.pn[i]===2)assert.ok(body.p[i*9+1]>=.69);
});

test('Yawl separates the slanted turbo engine, primary case, gearbox, spare and tools',()=>{
  const {body}=scene(),{body:detail}=scene();
  const out={front:[],rear:[]},prims=[];
  const E=k.yaBay209(body,false,out,[[.579,.236,-2.6085]]);
  k.yaBay209(detail,true);
  k.yaDrive209(out,prims);
  assert.equal(E.ex.length,4);
  assert.equal(E.inclination,45);
  assert.equal(out.exhaust.ends.length,1);
  assert.equal(out.exhaust.runs.length,30);
  assert.equal(out.drive.f.z,.9645);
  assert.ok(!out.drive.r&&E.gb.along&&E.clutch[1]>E.gb.top);
  for(const [mesh,list] of [[body,['boot floor','tank','spare wheel','tool bag','rear towers','filler','four speed gearbox','primary case','clutch housing','final drive','sump guard']],
      [detail,['selector','battery','inner wings','water pipes','radiator','servo','header tank','primary case']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('ya209.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  const hoops=body.parts.filter(t=>t.kind==='turned'&&t.unit==='ya209.spare wheel');
  assert.equal(hoops.length,3);
  for(const p of hoops)manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});

test('Polacca keeps the screen in the rear frame, separate from the boot and spring pockets',()=>{
  const ctx={...scene(),a:.8854};
  ctx.D.po213=true;
  ctx.body.panelOf=()=>2;
  k.poHull211(ctx);
  const {body,glass,hoodP,rearP,D}=ctx;
  manifold([body,glass]);
  assert.deepEqual([...new Set(body.pn)].sort(),[0,1,2,3,4]);
  assert.equal(glass.pn.length,D.paneId320.length);
  for(const id of ['L','R','ws','rw']){
    const panel=D.paneId320.flatMap((p,i)=>p===id?[glass.pn[i]]:[]);
    assert.deepEqual([...new Set(panel)].sort(),id==='L'?[0,3]:id==='R'?[0,4]:[0]);
  }

  const row=u=>D.poRows.find(r=>r.u===u);
  // Three restored rear arch stations also cut through both quarter
  // windows. Each inserts seven rows of two triangles per side.
  assert.equal(glass.pn.length,1120+3*2*7*2);
  for(const [u,h] of [[0,676],[2330,661]]){
    const lip=D.poRows.filter(r=>Math.abs(r.u-u)<=398);
    assert.equal(lip.length,u===0?29:33);
    assert.equal(row(u).pts[4][1],h);
    for(const [j,r] of lip.entries()){
      const a=r.pts;
      assert.ok(a[3][1]>a[4][1] && a[5][1]>a[4][1]);
      assert.ok(a[6][1]>a[5][1] && a[7][1]>a[6][1]);
      if(!u)assert.equal(a[4][1],lip[28-j].pts[4][1]);
    }
  }
  for(const [u,w] of [[0,1685],[2330,1670]])assert.equal(Math.max(...row(u).pts.map(p=>p[0]))*2,w);
  assert.equal(Math.max(...D.poRows.flatMap(r=>(r.roof||[]).map(p=>p[1]))),1300);
  assert.equal(row(690).screen[0].at(-1)[2],461);
  assert.equal(row(2315).screen[0].at(-1)[2],2311);
  assert.equal(rearP.id,'boot');
  assert.ok(Math.abs(rearP.z0-rearP.hinge.p[2])<1e-6);
  assert.ok(hoodP.hinge.p[2]<hoodP.latch[2]);
  assert.ok(body.p.some((x,i)=>i%3===0&&Math.abs(x-.267)<1e-5&&body.p[i+1]>.65&&Math.abs(body.p[i+2]-ctx.a)<1e-5));
  for(let i=0;i<body.pn.length;i++)if(body.pn[i]===2)assert.ok(body.p[i*9+1]>=.69);
});

test('Polacca separates the inclined narrow four, transaxle, spare, mounts and filler',()=>{
  const {body}=scene(),{body:detail}=scene();
  const out={front:[],rear:[]},prims=[];
  const E=k.poBay213(body,false,out,[[-.445,.255,-2.303]]);
  k.poBay213(detail,true);
  k.poDrive213(out,prims);
  assert.equal(E.ex.length,4);
  assert.equal(E.inclination,45);
  assert.equal(out.exhaust.ends.length,1);
  assert.equal(out.exhaust.runs.length,18);
  assert.equal(out.drive.f.z,.8854);
  assert.ok(!out.drive.r&&E.gb.along&&E.clutch[2]>out.drive.f.z&&E.gb.z1<out.drive.f.z);
  for(const [mesh,list] of [[body,['boot floor','tank','spare wheel','fuel cell','rear towers','filler','five speed gearbox','rear mounts','clutch housing','front differential','sump guard']],
      [detail,['selector','battery','inner wings','radiator','brake servo','cam cover','front carrier']]]){
    const units=new Set(mesh.parts.map(q=>q.unit));
    for(const name of list)assert.ok(units.has('po213.'+name),name);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite));
    assert.equal(mesh.p.length,mesh.pn.length*9);
  }
  const hoops=body.parts.filter(t=>t.kind==='turned'&&t.unit==='po213.spare wheel');
  assert.equal(hoops.length,3);
  for(const p of hoops)manifold([{p:body.p.slice(p.start*9,p.end*9),pn:body.pn.slice(p.start,p.end),c:body.c.slice(p.start*9,p.end*9)}]);
});
