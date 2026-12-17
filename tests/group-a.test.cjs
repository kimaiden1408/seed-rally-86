'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const path=require('node:path');
const html=require('node:fs').readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i!==-1&&j>i,start);
  return html.slice(i,j);
}
const cars=new Function(section('<script id="sr86core">','</script>').slice('<script id="sr86core">'.length)
  +'\nreturn CARS;')().filter(s=>s.cls==='A');
const {profile,fit,control,lens,v,layout,cast,gate,pack}=new Function([
  section('const GA113 =','const GB107 ='),
  section('const WORKS110 =','function groupB107('),
  section('function section108(','function groupB108('),
  section('const lens113 =','const lens108 ='),
  section('const cv3 = {','// two-bone reach:'),
  section('function sweep111(','function transmission110('),
  'function ckBox(){} function ckCyl(){}',
  section('const CREW_GATE =','\n'),
  'class Attribute {constructor(array,itemSize,normalized){Object.assign(this,{array,itemSize,normalized});}}',
  'const THREE={BufferAttribute:Attribute};',
  'return {profile:GA113,fit:groupA113,control:GAControls113,lens:lens113,v:cv3,layout:layout110,cast:cast110,gate:CREW_GATE,pack:packCabin113};'
].join('\n'))();

test('Group A keeps stable IDs, unique transmissions and a gate for every manual ratio',()=>{
  const ids=cars.map(s=>s.id);
  assert.equal(ids.length,8);
  for(const map of [profile,control,lens])assert.deepEqual(Object.keys(map),ids);
  assert.deepEqual(cars.map(s=>s.gears.length),[6,6,6,6,7,5,6,6]);
  assert.equal(new Set(cars.map(s=>s.gears.join('/'))).size,8);
  for(const s of cars){
    assert.ok(s.reverse>0&&s.final>0);
    for(const [i,g] of s.gears.entries())assert.ok(g>0&&(!i||s.gears[i-1]>g));
    if(s.lever==='H'){
      const pattern=s.dogleg?gate.dogleg:gate.plain;
      const gears=[-1,...s.gears.map((_,i)=>i+1)];
      const positions=gears.map(g=>pattern[g].join(','));
      assert.equal(new Set(positions).size,gears.length);
    }else assert.equal(s.id,'katana_evo');
  }
  assert.deepEqual(gate.dogleg[1],[0,-1]);
});

test('Group A cabin packing preserves colour range, signed normals and original dial data',()=>{
  const attr=a=>({array:new Float32Array(a),itemSize:a.length});
  const attributes={normal:attr([-1,.4,.5]),color:attr([.01,.08,1]),aRough:attr([.52]),aDial:attr([0,.3,13,1])};
  const original=attributes.aDial;
  pack({attributes,setAttribute(k,v){attributes[k]=v;}});
  assert.equal(attributes.aDial,original);
  assert.equal(attributes.normal.array[0],-32767);
  assert.ok(Math.abs(attributes.color.array[0]/65535-.01)<1e-5);
  assert.ok(attributes.aRough.normalized);
  const hdr=attr([1.1,.2,0]);
  attributes.color=hdr;
  pack({attributes,setAttribute(k,v){attributes[k]=v;}});
  assert.equal(attributes.color,hdr);
});

for(const s of cars)test(s.id+' sections, lenses, drive layout and intake and exhaust continuity',()=>{
  const id=s.id,p=profile[id],c=control[id];
  const front=p.nose[0][0]/1000,rear=p.tail.at(-1)[0]/1000;
  const D={track:[...s.track],ribs:[{z:front},{z:0,r:1.32},{z:rear}],aero:[['bumperMaw',{}]]};
  const save=JSON.stringify(D);
  const shaped=fit(s,D);
  assert.equal(JSON.stringify(D),save);
  assert.equal(fit({...s,cls:'B'},D),D);
  assert.equal(shaped.ribs[1].r,1.32);
  assert.deepEqual(shaped.cockpit.leverAt[1],c.shift[1].map(x=>x/1000));
  assert.ok(c.feet[0]>c.feet[1]&&c.feet[1]>c.feet[2]);
  assert.ok(c.brake[1][2]<c.shift[1][2]);
  assert.ok(shaped.tyreHalf.every((w,i)=>w*2+D.track[i]<=s.width+1e-5));
  assert.equal(p.gauges[0][0],1);
  assert.equal(p.legends.split(' ').length,p.panel[2]);
  for(const coords of [p.nose,p.tail])for(let j=1;j<coords.length;j++)assert.ok(coords[j][0]<coords[j-1][0]);
  const cells=lens[id];
  assert.ok(cells.some(a=>a[1]==='tail'));
  // The Delta has two standalone reversing lights alongside its plate.
  // tools/models.cjs checks both lenses on the assembled body.
  assert.equal(cells.some(a=>a[1]==='rev'),id!=='veloce_hr');
  const area=cells.reduce((n,[,,a,b,c,d])=>n+(b-a)*(d-c),0);
  assert.ok(Math.abs(1-area)<1e-6);
  for(const [i,[,,a,b,c,d]] of cells.entries())for(const [,,u,w,y,z] of cells.slice(i+1))
    assert.ok(Math.min(w,b)<=Math.max(a,u)||Math.min(z,d)<=Math.max(c,y));
  const F=(1-s.wf)*s.wb,R=F-s.wb,offset=F-s.wb*.5;
  const d=layout(id,s,F,R,front+offset,rear+offset,0,()=>.795,.283);
  assert.equal(d.flat,!!s.flat);
  assert.equal(d.cross,s.engine.includes('transverse'));
  assert.equal(!!d.drive.f,s.fs>0);
  assert.equal(d.shafts.length,id==='bastion_rs'?2:1);
  assert.equal(d.shafts[0].b,d.drive.r.nose);
  const sink={tag:'before',unit:'before',begin(){},end(){},tri(){},quad(){}};
  cast(sink,d,false);
  assert.equal(d.flow111,undefined);
  const sockets=JSON.stringify([d.E.ex,d.coolers]);
  cast(sink,d,true);
  assert.equal(sink.tag,'before');
  assert.equal(sink.unit,'before');
  assert.equal(JSON.stringify([d.E.ex,d.coolers]),sockets);
  const turbo=s.boost==='turbo';
  assert.equal(d.coolers.length,+turbo);
  const seen=new Set(['ambient']);
  for(const node of seen)for(const route of d.flow111)if(route.from===node)seen.add(route.to);
  for(let j=0;j<4;j++){
    assert.ok(seen.has('in'+j));
    assert.ok(d.flow111.some(q=>q.from==='ex'+j&&q.to===(turbo?'turbine':'collector')));
  }
  assert.ok(d.flow111.some(q=>v.len(v.sub(q.path.at(-1),d.E.ex[0]))<1e-6));
  for(const q of d.flow111)for(const [j,t] of q.path.entries()){
    assert.ok(t.every(Number.isFinite));
    if(j)assert.ok(v.len(v.sub(t,q.path[j-1]))>1e-6,q.tag);
  }
});

const {skin,contours,ends,apron,rake}=new Function(
  section('const GA113 =','const GB107 =')+
  'return {skin:GA114,contours:outline114,ends:ends114,apron:apron114,rake:rake114};'
)();

test('Group A lamp contours are convex before gasket offset and cell clipping',()=>{
  for(const [id,lamps] of Object.entries(contours)){
    assert.ok(skin[id]);
    for(const [kind,path] of Object.entries(lamps)){
      assert.ok(path.length>=6);
      for(let i=0;i<path.length;i++){
        const [x,y]=path[i],[u,v]=path[(i+1)%path.length],[a,b]=path[(i+2)%path.length];
        assert.ok(Math.max(Math.abs(x),Math.abs(y))<=50);
        assert.ok((u-x)*(b-v)-(v-y)*(a-u)>0,id+' '+kind+' corner '+i);
      }
    }
  }
});

test('Group A lamps and end caps follow the same return without moving the centreline',()=>{
  assert.deepEqual(Object.keys(skin),cars.map(s=>s.id));
  for(const s of cars)for(const dir of [1,-1]){
    const D={gb107:s.id},z=dir*2,c={D,zOff:0,zf:2,zr:-2};
    const sink={p:[-.68,.55,z,0,.7,z,.68,.55,z,0,.55,0,.6,.55,z,.4,.55,z],
      parts:[{kind:'shell',start:0,end:1},{kind:'wheel',start:1,end:2}]};
    ends(sink,D,c.zf,c.zr);
    const k=rake(c,z+.019*dir);
    assert.ok(k>0&&k<.25);
    assert.equal(sink.p[2],z-dir*.68*k);
    assert.equal(sink.p[2],sink.p[8]);
    assert.equal(sink.p[5],z);
    assert.equal(sink.p[14],z);
    assert.ok(rake(c,z+.09*dir)<k);
    assert.equal(rake(c,z+.29*dir),0);
  }
});

test('Competition aprons meet both arch lands and preserve the 90 mm bumper allowance',()=>{
  for(const s of cars)for(const ai of [0,1]){
    const dir=ai?-1:1,z=dir*2,stop=dir*1.63,pts=[];
    const sink={begin(){},end(){},quad(a,b,c,d){pts.push(a,b,c,d);}};
    apron(sink,{gb107:s.id},ai,z,stop,()=>({P:[null,null,null,[.799,.4]]}),[.9,.9,.9]);
    assert.ok(pts.every(([x,y,t])=>Math.abs(x)<=s.width/2&&y>.15&&y<.65&&dir*(t-stop)>=0),s.id);
    assert.equal(Math.max(...pts.map(a=>dir*a[2])),2.09);
    for(const sd of [-1,1])assert.ok(pts.some(([x,,t])=>t===stop&&sd*x>0));
  }
});

test('ST185 reverse lamp is surrounded by red with a separate full-height amber return',()=>{
  const cells=lens.sentai_gt4;
  const cell=(x,y)=>cells.find(([,,l,r,b,t])=>x>=l&&x<r&&y>=b&&y<t);
  const [,,l,r,b,t]=cells.find(([kind])=>kind==='rev');
  const x=(l+r)/2,y=(b+t)/2;
  for(const q of [[l-.01,y],[r+.01,y],[x,b-.01],[x,t+.01]])
    assert.equal(cell(...q)[1],'tail');
  for(const v of [.05,.5,.95])assert.deepEqual(cell(.9,v).slice(0,2),['tamb','none']);
});

test('ST185 has a narrow clutch, wider brake and staggered long accelerator under the dash',()=>{
  const {feet110,pedal110}=new Function(section('const mm110 =','function groupB107(')+
    'return {feet110,pedal110};')();
  const f=feet110(control.sentai_gt4,0,1,.88);
  const pads=f.pedX.map((x,i)=>pedal110(f,i,[x,.13,f.zMax],[0,1,0],[0,0,1],f.ankY));
  assert.deepEqual(pads.map(a=>Math.round(a.w*1000)),[47,71,46]);
  assert.ok(pads[2].h>1.6*pads[1].h);
  for(const [i,p] of pads.entries()){
    assert.ok(!p.floor&&p.hinge[1]>p.pad[1]+p.h/2&&p.angle<0);
    if(!i)continue;
    const prev=pads[i-1];
    assert.ok(prev.pad[0]-p.pad[0]>(prev.w+p.w)/2);
    assert.ok(prev.pad[2]<p.pad[2]);
  }
});

test('E30 accelerator rotates about its heel while brake and clutch hang from the pedal box',()=>{
  const {feet110,pedal110,ankle110}=new Function(
    section('const mm110 =','function groupB107(')+section('const cv3 = {','// two-bone reach:')+
    section('function ankle110(','function tunnel110(')+'return {feet110,pedal110,ankle110};')();
  const f=feet110(control.kaiser_3r,0,1,.88),axis=[1,0,0];
  const Y=[0,Math.sin(.96),Math.cos(.96)],N=[0,Math.cos(.96),-Math.sin(.96)];
  const sole=v.sub(v.mul(Y,.13),v.mul(N,.052));
  for(const [i,x] of f.pedX.entries()){
    const pad=v.add([x,f.ankY,f.zMax],sole),p=pedal110(f,i,pad,Y,N,f.ankY);
    assert.equal(p.floor,i===2);
    assert.equal(p.hinge[1]<p.pad[1],i===2);
    if(i===2){
      assert.ok(p.hinge[1]>.015&&p.hinge[1]<.05);
      assert.ok(v.len(v.cross(v.sub(p.pad,p.hinge),Y))<1e-8);
    }
    let z=-1;
    for(let j=0;j<=20;j++){
      const t=p.angle*j/20,rot=u=>v.rot(u,axis,t);
      const contact=v.add(p.hinge,rot(v.sub(p.pad,p.hinge)));
      const shoe=v.add(ankle110(p,t,x),rot(sole));
      assert.ok(v.len(v.sub(contact,shoe))<1e-8);
      assert.ok(contact[2]>z);
      assert.ok(v.madd(contact,rot(Y),p.h/2)[2]<f.wall-.007);
      z=contact[2];
    }
  }
});
