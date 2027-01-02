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
  section('const ckLerp =','\n')+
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

test('The Deltona cockpit and two-spoke steering wheel only fit the Veloce HR',()=>{
  for(const s of cars){
    const d=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    const evo=s.id==='veloce_hr';
    assert.equal(d.parts==='veloceCab',evo);
    assert.equal(d.cage==='evo253',evo);
    assert.equal(profile[s.id].wheelCut==='evo253',evo);
    if(evo){
      assert.deepEqual(d.leverAt,[[.012,.178,.49],[.017,.419,.433]]);
      assert.equal(d.gauges[1].bone,3);
      assert.equal(d.gauges[1].x,-.241);
    }
  }
});

test('Marelli readouts use absolute pressure and independent oil and charge warnings',()=>{
  const {read,needle}=new Function(section('function evoRead253(','function evoTrim253(')+
    'return {read:evoRead253,needle:evoNeedle253};')();
  const sample={set(...a){this.channels=a;this.z=a[2];}};
  const dash={evo253:{value:sample},lit:{value:Array(8).fill(0)}};
  const lamps=()=>dash.lit.value.slice(6);
  read(dash,0,53,0,11.7,0);
  assert.deepEqual(sample.channels,[0,53,11.7,1]);
  assert.deepEqual(lamps(),[1,1]);
  read(dash,5000,87,1.29,13.7,5);
  assert.deepEqual(sample.channels,[5000,87,13.7,2.29]);
  assert.deepEqual(lamps(),[0,0]);
  read(dash,7100,102,1.9,13.7,.6);
  assert.equal(sample.channels[3],2.9);
  assert.deepEqual(lamps(),[1,0]);
  read(dash,3200,89,0,11.4,3);
  assert.deepEqual(lamps(),[0,1]);
  for(const [p,angle] of [[-1,1.47],[1,.98],[2,.49],[3,0],[4,-.49],[5,-.735],[6,-.98],[9,-.98]])
    assert.ok(Math.abs(needle(p)-angle)<1e-6);
});

test('The Abarth cage uses paired lower V braces and four rear shoulder straps',()=>{
  const straps=[],tubes=[];
  const cage=new Function('cv3','ckBox','ckCyl','f2Oct','f2Panel',
    section('function evoCage253(','function crewControls(')+'return evoCage253;')(
      v,()=>{},()=>{},()=>{},(...a)=>straps.push(a));
  const side=([x,y,z],s)=>[x*s,y,z],N={top:[.54,1.3,-.8],foot:[.686,.29,-.8]};
  const frame={aBase:[.65,.86,.5],leg:[],aTop:[.56,1.28,-.07],aRail:[.55,1.3,-.11]};
  const joint={H:[0,.33,-.4],X:[1,0,0],U:[0,1,0],F:[0,0,1],k:1};
  cage({}, {cage:1},N,{'-1':frame,1:frame},side,(a,b,r)=>tubes.push({a,b,r}),8,
    {look:{belt:1},J:{D:joint,C:joint}},true);
  assert.equal(straps.length,4);
  const braces=tubes.filter(t=>t.r===.015);
  assert.equal(braces.length,6);
  for(const s of [-1,1]){
    const foot=side([.664,.301,-.516],s);
    const ends=braces.filter(t=>t.a[0]*s>0).map(t=>{
      const [base,end]=t.a[1]<t.b[1]?[t.a,t.b]:[t.b,t.a];
      assert.deepEqual(base,foot);
      return end[2];
    });
    assert.deepEqual(ends,[.503,-.516,-.8]);
  }
  assert.ok(tubes.some(t=>t.r===.02&&t.a[0]===N.top[0]&&t.b[0]===-N.top[0]));
  assert.ok(tubes.every(t=>[.015,.02].includes(t.r)&&v.len(v.sub(t.a,t.b))>0));
});

function worksAssembly(id){
  const s=cars.find(c=>c.id===id),F=(1-s.wf)*s.wb,R=F-s.wb;
  const d=layout(s.id,s,F,R,F+.675,R-.565,0,()=>.795,.28);
  const faces={};
  const sink={begin(){},end(){},tri(){},quad(a,b,c,d){
    (faces[this.tag]??=[]).push([a,b,c,d]);
  }};
  cast(sink,d,false);
  return {s,d,sink,faces};
}

test('The transverse Delta head leans 18 degrees forward and feeds four distinct ports',()=>{
  const {d,sink,faces}=worksAssembly('veloce_hr');
  const cover=faces['cam cover'];
  const centre=(ring,i)=>v.mul(ring.map(q=>q[i]).reduce(v.add),1/ring.length);
  const axis=v.sub(centre(cover.slice(-8),3),centre(cover.slice(0,8),0));
  assert.ok(Math.abs(Math.atan2(axis[2],axis[1])*180/Math.PI-18)<1e-6);
  assert.ok(Math.abs(axis[0])<1e-8);
  cast(sink,d,true);
  for(const [tag,i] of [['intake runner',-1],['primary',0]]){
    const ports=d.flow111.filter(p=>p.tag===tag).map(p=>p.path.at(i));
    assert.equal(ports.length,4);
    assert.ok(ports.every((p,j)=>!j||Math.abs(p[0]-ports[j-1][0]-.09)<1e-6));
    assert.ok(ports.every(p=>tag==='primary'?p[2]>d.zc:p[2]<d.zc));
  }
  const leg=tag=>d.flow111.find(p=>p.tag===tag).path;
  assert.deepEqual(leg('induction hose').at(-1),leg('charge pipe')[0]);
  assert.ok(leg('charge pipe').at(-1)[1]<d.coolers[0][1]);
  assert.ok(leg('charge hose')[0][1]>d.coolers[0][1]);
});

test('Delta transfer, pinion and four axle flanges meet the rotating shafts',()=>{
  const {d,faces}=worksAssembly('veloce_hr');
  assert.equal(d.gears,6);
  const [shaft]=d.shafts;
  for(const [part,point] of [['transfer case',shaft.a],['rear final drive',shaft.b]]){
    const ring=faces[part].flat().filter(vtx=>Math.abs(vtx[2]-point[2])<1e-7);
    assert.ok(ring.length>=12);
    const centre=v.mul(ring.reduce(v.add),1/ring.length);
    assert.ok(v.len(v.sub(centre,point))<1e-6);
  }
  for(const [name,axle] of [['front',d.drive.f],['rear',d.drive.r]]){
    const xs=faces[name+' final drive'].flat().map(p=>p[0]);
    assert.deepEqual([Math.min(...xs),Math.max(...xs)],[-axle.x,axle.x]);
  }
  assert.ok(d.drive.f.z<d.F&&shaft.a[2]<d.drive.f.z&&shaft.b[2]>d.R);
});

test('The Delta downpipe crosses above the rear shaft and feeds a single right outlet',()=>{
  const {s,d,sink}=worksAssembly('veloce_hr'),out={works110:d,rear:[]};
  const {gas,route}=new Function('cv3','ckCyl','ex43Geo',
    section('const GAS111 =','const ENG_LAY =')+section('function sweep111(','const motor113=')+
    'return {gas:GAS111,route:exhaust111};')(v,()=>{},()=>null);
  const [diam,z,y]=gas[s.id],[x,h]=profile[s.id].outlet;
  assert.ok(x<0&&h===y);
  const end=[x,y,d.R+z];
  route(sink,out,{tips:[end],X:{r:diam*.0005+.002}},s,d.R-.565);
  const {runs,boxes,ends}=out.exhaust;
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.equal(boxes.length,1);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  assert.ok(runs.at(-1)[0][2]>ends[0][2]&&ends[0][2]>end[2]);
  const cross=runs.find(([a,b])=>a[2]>=d.R&&b[2]<d.R);
  assert.ok(cross.every(p=>p[1]>d.drive.r.y+.048+cross.r));
  for(const line of runs)for(const p of line){
    if(p[2]>d.shafts[0].b[2]&&p[2]<d.shafts[0].a[2])assert.ok(p[0]<-(.05+line.r));
  }
});

test('Veloce uses front wishbones and paired rear transverse links with trailing arms',()=>{
  const build=new Function(section('function evoStation254(','function bnStrut246(')+'return evoStrut254;')();
  const point=(...xyz)=>xyz,along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false]){
    const links=[];
    build({front,i:front?0:2,z:0,qn:point,q:point,qb:point,along,mix:v.lerp,C:{},
      seat:[.6,.47,0],sc:[.62,.33,0],top:[.54,.766,0],LBJ:[.65,.17,0],
      tube(a,b,r,k,opts){links.push({a,b,name:opts.evo254});}});
    const byName=name=>links.filter(l=>l.name===name);
    assert.equal(byName('front wishbone').length,front?2:0);
    assert.equal(byName('transverse link').length,front?0:2);
    assert.equal(byName('trailing arm').length,front?0:1);
    if(!front)assert.ok(byName('trailing arm')[0].b[2]>.45);
    assert.equal(byName('piston housing').length,front?4:2);
    assert.equal(byName('brake hose').length,2);
    assert.equal(byName('remote reservoir').length,1);
    assert.ok(links.every(({a,b})=>v.len(v.sub(a,b))>0));
  }
});

test('ST185 front and rear shoulders blend into the two-door waist inside the rolled arch',()=>{
  const shape=new Function(section('function stSection255(','function stRim255(')+'return stSection255;')();
  const car=cars.find(s=>s.id==='sentai_gt4');
  const radius=car.width*.5,axle=car.wb*.5;
  assert.equal(axle,1.2625);
  const row=(z,h)=>{
    const p=[[0,.27],[.72,.27],[.79,.34],[],[],[],[.79,.836],[]];
    shape(p,z,h,[radius,radius]);
    for(let i=2;i<8;i++)assert.ok(p[i][1]>p[i-1][1]);
    assert.ok(p.every(([x,y])=>x<radius&&Number.isFinite(y)));
    return p;
  };
  for(const dir of [-1,1]){
    const wing=row(dir*axle,.674),door=row(.32*dir,null);
    assert.equal(wing[0][1],wing[1][1]);
    assert.ok(Math.abs(wing[4][0]-radius+.009)<1e-6);
    assert.ok(wing[4][0]>door[4][0]+.04);
    assert.ok(row(dir*1.99,null)[4][0]<door[4][0]);
  }
});

test('ST185 fixed quarter and door glass stay inside one surround with a continuous B post',()=>{
  const [outer,door,rear]=new Function(section('const A116=','function sections116(')+'return A116.sentai_gt4.glass;')();
  const inside=([z,y])=>{
    let n=0;
    outer.forEach(([u,v],j)=>{
      const [a,b]=outer[(j+1)%outer.length];
      if((v>y)!==(b>y)&&z<u+(a-u)*(y-v)/(b-v))n++;
    });
    return n%2===1;
  };
  for(const pane of [door,rear])pane.forEach(([z,y],i)=>{
    const [u,v]=pane[(i+1)%pane.length];
    for(let t=0;t<1;t+=.125)assert.ok(inside([z+(u-z)*t,y+(v-y)*t]));
  });
  assert.ok(Math.min(...door.map(a=>a[0]))-Math.max(...rear.map(a=>a[0]))>=25);
});

test('ST185 pop-up reflectors and their light origin return to the same pose after repeated cycles',()=>{
  const rotate=new Function(section('function retract115(','function drive115(')+'return retract115;')();
  const lamps=[-1,1].map(sd=>{
    const home=[sd*.503,.785,1.96];
    return {home,light:{p:home.slice(),n:[0,0,1],ay:[0,1,0]}};
  });
  const pods={lamps,angle:.672,bone:{rotation:{}},edge:1.735,pin:.79};
  const rig={pods,_lampAt:{head:[0,0,0]}};
  for(const f of [0,.25,.5,.75,1,.66,.12,0,1]){
    rotate(rig,f);
    for(const {home,light} of lamps){
      assert.equal(light.p[0],home[0]);
      assert.deepEqual(light.p.slice(1),rig._lampAt.head.slice(1));
      const r=p=>Math.hypot(p[1]-pods.pin,p[2]-pods.edge);
      assert.ok(Math.abs(r(home)-r(light.p))<1e-9);
      if(f===1)assert.deepEqual(light.p,home);
      if(f===0)assert.ok(light.p[1]<home[1]-.1);
    }
  }
});

const stWindows435=section('const f2V = {','// the nose and tail stations')
  +section('function turnSurface380(','// The roof bar has')
  +section('function tray409(','function feParts190(');

test('ST185 bezel stays on the moving bucket while the parking lamps stay on the nose',()=>{
  const faces=[],parts=[];
  const body={bone:0,begin(kind){parts.push([kind,this.bone]);},tri(){},quad(){},end(){}};
  const c={body,C:{},mir:fn=>[-1,1].forEach(fn),zf:2.14,base115:12,extras115:[],
    topAtX:()=>.776,shellTop:(x,z)=>.776-.32*(z-1.735),lamps:[],headF:[],
    occupyF(){}};
  const add=(ctx,kind,p,n,w,h,k,o)=>{
    faces.push([kind,ctx.body.bone,o.rim]);
    ctx.lamps.push({p});
  };
  const build=new Function('THREE','f2Lamp','rake114',stWindows435+section('const f2Oct =','\n')+
    section('function buckets115(','function optics115(')+'return buckets115;')(
      {Bone:class {constructor(){this.position={set(){}};}}},add,()=>.154);
  c.addLamp=(kind,p,n,r,w,h,rec)=>{
    assert.equal(kind,'position');
    assert.equal(body.bone,0);
    assert.ok(rec.window406.stations.length>10);
    assert.equal(rec.cells[0][1],'drl');
    faces.push([kind,body.bone,rec.window406.prisms419]);
    c.lamps.push({p});
  };
  build(c);
  // A positive generic rim would leave a black, unskinned trim panel over the shut lid.
  assert.deepEqual(faces,[['head',12,0],['position',0,4],['head',12,0],['position',0,4]]);
  assert.equal(c.pods.lamps.length,2);
  assert.equal(parts.filter(([tag])=>tag==='retainer').length,2);
  assert.ok(parts.every(([kind,bone])=>bone===(kind.startsWith('indicator ')?0:12)));
  assert.equal(body.bone,0);
});

test('ST185 parked covers clear the fixed lamp trays over every matching bonnet facet',()=>{
  const facets={cover:[],'lamp well':[]};
  const sink=()=>({
    begin(tag){this.tag=tag;},end(){this.tag=null;},tri(){},
    quad(a,b,c,d){if(this.tag in facets)facets[this.tag].push([a,b,c,d]);}
  });
  const c={body:sink(),trim:sink(),C:{},mir:fn=>[-1,1].forEach(fn),zf:2.14,base115:12,extras115:[],
    topAtX:()=>.776,shellTop:(x,z)=>.77-.18*x*x-.32*(z-1.735)**2,lamps:[],headF:[],occupyF(){}};
  const build=new Function('THREE','f2Lamp','rake114',stWindows435+section('const f2Oct =','\n')+
    section('function buckets115(','function optics115(')+'return buckets115;')(
      {Bone:class {constructor(){this.position={set(){}};}}},(ctx,kind,p)=>ctx.lamps.push({p}),()=>.153);
  c.addLamp=(kind,p)=>c.lamps.push({p});
  build(c);
  const {pin,edge,angle}=c.pods,sn=Math.sin(angle),cs=Math.cos(angle);
  const park=([x,y,z])=>[x,pin+(y-pin)*cs-(z-edge)*sn,edge+(y-pin)*sn+(z-edge)*cs];
  const key=quad=>quad.map(([x,,z])=>[x.toFixed(6),z.toFixed(6)]).join('/');
  const covers=new Map(facets.cover.map(q=>{const p=q.map(park);return [key(p),p];}));
  assert.ok(facets['lamp well'].length>0);
  for(const q of facets['lamp well']){
    const lid=covers.get(key(q));
    assert.ok(lid,'every fixed tray quad needs a matching parked lid quad');
    for(const [i,p] of lid.entries())assert.ok(Math.abs(p[1]-q[i][1]-.0035)<1e-7);
  }
});

test('Sentai tail lenses remain symmetric through the turn from rear face to quarter panel',()=>{
  const build=new Function(section('function stTail256(','function stPaint256(')+'return stTail256;')();
  const mount=html.match(/tail\((\.\d+),(\.\d+),zr\+(\.\d+),(\.\d+),(\.\d+)\);\s*\/\/ Inset covers/);
  assert.ok(mount);
  const [x,height,z,w,h]=mount.slice(1).map(Number);
  assert.deepEqual([x,height,z,w,h],[.5405,.748,.16,.54588,.145]);
  const left=build(1,w,h).bend,right=build(-1,w,h).bend;
  const cs=1/Math.hypot(1,.6),points=[];
  assert.ok(left.us.length>=8);
  for(let i=0;i<left.us.length;i++){
    const u=left.us[i],j=left.us.length-1-i;
    assert.ok(Math.abs(u+right.us[j])<1e-9);
    assert.ok(!i||u>left.us[i-1]);
    for(let k=0;k<left.vs.length;k++)assert.equal(left.d[k][i],right.d[k][j]);
    const q=(left.d[1][i]+left.d[2][i])*.5;
    // Transform the reflector samples back to the car's transverse and
    // longitudinal axes. Neither coordinate may reverse around the corner.
    const p=[x+cs*(u+.6*q),z+cs*(.6*u-q)];
    if(i)assert.ok(p[0]>points[i-1][0]&&p[1]>points[i-1][1]);
    points.push(p);
  }
  assert.ok(Math.abs(points[0][0]-.311)<.001);
  assert.ok(Math.abs(points.at(-1)[0]-.77)<.001);
  assert.ok(Math.abs(points.at(-1)[1]-.308)<.001);
  const [,,amber]=lens.sentai_gt4.find(c=>c[0]==='tamb');
  const corner=(left.us[3]-left.us[0])/(left.us.at(-1)-left.us[0]);
  assert.ok(Math.abs(amber-corner)<.00001);
});

test('ST185 tail glass has a continuous red reflector around a clear reverse window and a two-piece amber return',()=>{
  const facets=new Function(section('function clipConvex(','// the lamps\' light')+
    section('function stFacets261(','// One bent lens')+'return stFacets261;')();
  const outline=contours.sentai_gt4.tail.map(([x,y])=>[x*.0054588,y*.00145]);
  const cells=lens.sentai_gt4;
  const area=poly=>Math.abs(poly.reduce((s,[x,y],i)=>{
    const [u,v]=poly[(i+1)%poly.length];
    return s+x*v-y*u;
  },0))/2;
  for(const sd of [-1,1]){
    const pieces=facets(sd,.54588,.145,outline,cells);
    const byName=name=>pieces.filter(p=>cells[p.index][0]===name);
    const amber=byName('tamb'),red=byName('tred'),clear=byName('rev');
    assert.equal(amber.length,2);
    assert.equal(amber[0].uv[1],amber[1].uv[0]);
    assert.ok(amber[0].tint[0]>amber[1].tint[0]);
    assert.equal(clear.length,1);
    assert.equal(red.filter(p=>p.bulb).length,2);
    for(const p of red)assert.deepEqual(p.uv,red[0].uv);
    // Independent of UV placement, every point belongs to one reflector.
    assert.ok(Math.abs(pieces.reduce((a,p)=>a+area(p.poly),0)-area(outline))<1e-9);
    for(const {poly} of pieces)assert.ok(poly.length>=3&&area(poly)>0);
  }
});

test('ST185 front and rear pillar rails match the revised glass profile',()=>{
  const [sash,door,quarter]=new Function(section('const A116=','function sections116(')+'return A116.sentai_gt4.glass;')();
  const extreme=(pts,fn)=>pts.reduce((a,b)=>fn(a[0],b[0])===a[0]?a:b);
  const [a]=extreme(sash,Math.max),[c]=extreme(sash,Math.min);
  const [p,y]=extreme(door,Math.min),[q,h]=extreme(quarter,Math.max);
  // The door and fixed quarter share the new radiused outline.
  assert.ok(Math.abs(a-705)<5&&Math.abs(c+901)<5);
  assert.ok(Math.abs(extreme(quarter,Math.min)[0]+864)<5);
  const [base]=extreme(quarter.filter(([,v])=>v<950),Math.max);
  assert.ok(Math.abs((p+base)/2+481)<5);
  assert.ok(y<950&&h>1200&&q<p);
});

test('ST185 glass edges round into both ends of the rear pane without crossing the roof stations',()=>{
  const rows=new Function('return '+section('    sail255:[','    fit:').trim().slice('sail255:'.length,-1))();
  assert.equal(Math.max(...rows.map(r=>r[5])),1.3);
  for(const [i,[z,x,y,w,h,inner,centre]] of rows.entries()){
    assert.ok(i===0||z<rows[i-1][0]);
    assert.ok(x>w&&w>.19&&x<.8725);
    assert.ok(y>0&&h>0&&h<inner&&inner<=centre);
  }
  const back=rows.filter(([z])=>z<=-.831&&z>=-1.62);
  const widths=back.map(row=>row[3]);
  const peak=widths.indexOf(Math.max(...widths));
  assert.ok(peak>3&&peak<widths.length-3);
  widths.forEach((x,i)=>{
    if(i)assert.ok(i<=peak?x>widths[i-1]:x<widths[i-1]);
  });
  assert.ok(widths[0]<.35&&widths[peak]>.62&&widths.at(-1)<.42);
});

test('ST185 screen bows run to the cowl and the hatch while preserving left and right symmetry',()=>{
  const {rail}=new Function(section('function stCrown262(','function stSection255(')+'return {rail:stRail262};')();
  const rows=new Function('return '+section('    sail255:[','    fit:').trim().slice('sail255:'.length,-1))();
  const offset=-.27775;
  const sample=z=>{
    const [,,,w,h,inner,centre]=rows.find(r=>r[0]===z);
    const P={9:[w,h],10:[.19,inner],11:[0,centre]};
    const band=rail(P,z+offset,offset);
    for(const [j,[x,y,u]] of band.entries()){
      const [a,b,c]=band[band.length-1-j];
      assert.ok(Math.abs(a+x)+Math.abs(b-y)+Math.abs(c-u)<1e-9);
      if(j>0)assert.ok(x<band[j-1][0]);
    }
    return band;
  };
  // The centre of each rubber channel is read from the four-view
  // drawing. Allow for line width and small differences between cars.
  for(const [z,target] of [[.809,.978],[.274,.209],[-.831,-.982],[-1.62,-1.813]]){
    const row=sample(z),centre=row[(row.length-1)/2];
    assert.ok(Math.abs(centre[2]-offset-target)<.025);
    assert.ok(centre[1]>row[0][1]);
    const dir=z===.809?1:-1;
    for(let i=1;i<=row.length/2;i++)assert.ok(dir*(row[i][2]-row[i-1][2])>0);
  }
});

test('ST185 curved roof joins the bonnet and hatch without internal boundary edges',()=>{
  const roof=new Function(section('function stCrown262(','function stSection255(')+'return stRoof262;')();
  const strip=(count,z)=>Array.from({length:count},(_,i)=>[1-2*i/(count-1),1,z]);
  const rows=[strip(4,2),strip(11,1),strip(11,0),strip(4,-1)];
  const edges=new Map();
  const mesh={
    tri(a,b,c){
      const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);
      assert.ok(ny>0);
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        const key=[p,q].sort().join('/');
        edges.set(key,(edges.get(key)||0)+1);
      }
    },
    quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d);}
  };
  for(let i=1;i<rows.length;i++)roof(mesh,rows[i-1],rows[i],[1,1,1]);
  assert.equal([...edges.values()].filter(n=>n===1).length,12);
  assert.ok([...edges.values()].every(n=>n<=2));
});

test('ST185 external dimensions, low hatch spoiler and axle spacing retain the Group A proportions',()=>{
  const s=cars.find(s=>s.id==='sentai_gt4');
  const {nose,tail}=profile[s.id],{wing}=skin[s.id];
  assert.deepEqual([nose[0][0]-tail.at(-1)[0]+180,s.width*1000,s.period.heightMM,s.wb*1000],
    [4410,1745,1300,2525]);
  assert.ok(wing.y>.94&&wing.y<.98);
  assert.ok(wing.span>1.5&&wing.span<1.6);
  assert.ok(wing.z-wing.chord/2>tail.at(-1)[0]/1000);
});

test('Only Sentai uses the 1993 TTE single instrument, exposed selector and three-spoke wheel',()=>{
  for(const s of cars){
    const tte=s.id==='sentai_gt4';
    const d=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    assert.equal(d.parts==='sentaiCab',tte);
    assert.equal(d.cage==='tte257',tte);
    assert.equal(profile[s.id].wheelCut==='tte257',tte);
    if(!tte)continue;
    assert.deepEqual(d.gauges.map(g=>[g.dial,g.bone]),[[1,2]]);
    assert.ok(d.hbAt[1][0]<d.leverAt[1][0]&&d.hbAt[1][2]<d.leverAt[1][2]);
    assert.ok(d.leverAt[0][1]>.2&&d.leverAt[1][1]>d.leverAt[0][1]);
  }
});

test('ST185 tachometer climbs clockwise through twelve and stops at the last tick',()=>{
  const needle=new Function(section('function stAngle257(','function stRead257(')+'return stAngle257;')();
  const degrees=r=>Math.round(needle(r)*180/Math.PI);
  assert.deepEqual([0,1000,3000,6000,8000].map(degrees),[224,189,121,19,-49]);
  assert.equal(needle(-10),needle(0));
  assert.equal(needle(10000),needle(8000));
  for(let i=0;i<8000;i+=100)assert.ok(needle(i)>needle(i+100));
});

test('ST185 service LCD keeps measured zeroes and only estimates missing senders',()=>{
  const read=new Function('smooth','clamp',section('function stRead257(','function stPrint257(')+'return stRead257;')(
    (a,b,t)=>t>=b?1:0,(x,a,b)=>Math.max(a,Math.min(b,x)));
  let data;
  const dash={st257:{value:{set(...v){data=v;}}}};
  read(dash,6200,104,0,0);
  assert.deepEqual(data,[6200,104,0,0]);
  read(dash,6200,87,4.8,13.3);
  assert.deepEqual(data,[6200,87,4.8,13.3]);
  read(dash,0,68);
  assert.deepEqual(data,[0,68,0,11.7]);
  read(dash,6200,93);
  assert.deepEqual(data,[6200,93,6,13.8]);
  read(dash,6200,93,undefined,12,0);
  assert.ok(Math.abs(data[2]-1.2)<1e-8);
});

test('A-5451 06/06 VO has 40 mm tubes, a single side bar on each door and a rear tower bridge',()=>{
  const empty=()=>{};
  const cage=new Function('cv3','ckCyl','ckBox','f2Panel','f2Oct',
    section('function rearStraps266(','function stTower257(')+'return stCage257;')(v,empty,empty,empty,empty);
  const tubes=[],at=([x,y,z],s)=>[x*s,y,z];
  const j={H:[0,0,0],X:[1,0,0],U:[0,1,0],F:[0,0,1],k:1};
  cage({}, {},at,(a,b,r)=>tubes.push([a,b,r]),8,{J:{D:j,C:j},look:{}},true,{1:{aTop:[.463,1.216,-.106]}});
  for(const [a,b,r] of tubes){
    assert.equal(r*2,.04);
    assert.ok(v.len(v.sub(a,b))>.03);
  }
  for(const s of [-1,1]){
    const bars=tubes.filter(([a,b])=>s*a[0]>.6&&s*b[0]>.6&&a[2]>.25&&b[2]<-.8);
    assert.equal(bars.length,1);
    assert.ok(bars[0][0][1]<.35&&bars[0][1][1]>.6);
  }
  assert.equal(tubes.filter(([a,b])=>a[2]<-1.4&&b[2]<-1.4&&a[0]*b[0]<0).length,1);
});

test('ST185 binnacle leaves the upper switch plate and tachometer unobstructed',()=>{
  const start=html.indexOf('CK_CABIN.sentaiCab = o => {');
  const data=html.slice(start,html.indexOf('  const A=(j,d',start));
  const arc=JSON.parse(data.slice(data.indexOf('const arc=')+10).trim().slice(0,-1));
  // The upper plate spans x = -2 to 152 mm. Allow for the 5 mm padded lip.
  for(const [x,y] of arc)if(y>=0)assert.ok(x-5>152);
  for(let i=0;i<arc.length-1;i++){
    const [x,y]=arc[i+1],[u,w]=arc[i],dx=x-u,dy=y-w;
    const t=Math.max(0,Math.min(1,((396-u)*dx+(31-w)*dy)/(dx*dx+dy*dy)));
    assert.ok(Math.hypot(u+t*dx-396,w+t*dy-31)>51+5);
  }
});

test('Sentai has three trip counters, three service readings and ten independently driven telltales',()=>{
  const empty=()=>{}, CK_CABIN={};
  const build=new Function('CK_CABIN','ckCyl','ckBox','ckPrism','f2Panel','f2Oct','cv3','stTrim257',
    section('CK_CABIN.sentaiCab =','CK_CABIN.ketchCab =')+'return CK_CABIN.sentaiCab;');
  for(const detail of [true,false]){
    const digits=[],lamps=[],buttons=[];
    const cab={begin:empty,end:empty,tri:empty,quad(a,b,c){
      if(!this.dial)return;
      const [,,type,ch]=this.dial(a);
      if(type===71)digits.push(ch);
      if(type===70&&Math.abs(v.len(v.sub(a,c))-.01502)<.0001)buttons.push(a);
    }};
    const cylinder=(mesh,a)=>{if(mesh.dial)lamps.push(mesh.dial(a)[3]*2)};
    const lens=(mesh,p)=>{
      if(mesh.dial&&mesh.dial(p)[2]===72)lamps.push(2*mesh.dial(p)[3]);
    };
    const create=build(CK_CABIN,cylinder,empty,empty,lens,empty,v,empty);
    const cluster=create({cab,IN:{needle:[1,1,1]},detail,xfS:q=>q,col:k=>k,dTop:.87,dashRear:.02725,hw:.68,xd:.37});
    assert.deepEqual(digits,[1,2,3,4,5,6]);
    assert.deepEqual(lamps.sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10]);
    assert.equal(buttons.length,detail?17:0);
    assert.equal(cab.bone,0);
    assert.equal(cab.dial,null);
    assert.equal(cluster.aux.length,0);
    assert.ok(v.len(v.sub(cluster.tach.pos,[.396,.839,-.01305]))<1e-7);
  }
});

test('Sentai gravel spare leans towards the hatch and clears the cage tubes',()=>{
  const empty=()=>{},casing=[];
  const trim=new Function('cv3','ckCyl','ckBox','f2Oct','f2Ring','f2Panel','tunnel110',
    section('function stRim255(','function stSides255(')+section('function stTrim257(','CK_CABIN.sentaiCab =')+'return stTrim257;')(v,empty,empty,empty,empty,empty,empty);
  let kind;
  const cab={
    begin(k){kind=k},
    tri(a,b,c){if(kind==='spare rim')casing.push(a,b,c)},
    quad(a,b,c,d){if(kind==='spare casing'||kind==='spare rim')casing.push(a,b,c,d)},
    end(){kind=null}
  };
  trim({cab,CR:{rests:[],hb:{base:[-.104,.459,-.526]}},IN:{},floorY:.31,seatZ:-.69275,
    cabF:.4,cardX:.69,detail:true,col:k=>k},{});
  assert.ok(casing.length>100);
  const byY=casing.sort((a,b)=>a[1]-b[1]);
  assert.ok(byY.at(-1)[2]<byY[0][2]-.21);
  assert.ok(byY[0][1]>.379&&byY.at(-1)[1]<1.05);
  const cage=new Function('cv3','ckCyl','ckBox','f2Panel','f2Oct',
    section('function rearStraps266(','function stTower257(')+'return stCage257;')(v,empty,empty,empty,empty);
  const J={H:[0,0,0],X:[1,0,0],U:[0,1,0],F:[0,0,1],k:1};
  const tubes=[];
  cage({}, {},([x,y,z],s)=>[x*s,y,z],(a,b,r)=>tubes.push([a,b,r]),8,
    {J:{D:J,C:J},look:{}},true,{1:{aTop:[.463,1.216,-.106]}});
  for(const [a,b,r] of tubes){
    const d=v.sub(b,a);
    for(const p of casing){
      const t=Math.min(1,Math.max(0,v.dot(v.sub(p,a),d)/v.dot(d,d)));
      assert.ok(v.len(v.sub(p,v.lerp(a,b,t)))>r);
    }
  }
});

test('A-5451 engine leans 24° rearwards with the water cooler over the head',()=>{
  const {d,sink,faces}=worksAssembly('sentai_gt4');
  const centre=(qs,i)=>v.mul(qs.map(q=>q[i]).reduce(v.add),1/qs.length);
  const block=faces['engine block'];
  const axis=v.sub(centre(block.slice(-8),3),centre(block.slice(0,8),0));
  assert.ok(Math.abs(Math.atan2(axis[2],axis[1])*180/Math.PI+24)<1e-6);
  assert.ok(Math.abs(axis[0])<1e-8);
  const cooler=d.coolers[0];
  assert.ok(cooler[1]>d.y+.34&&Math.abs(cooler[2]-d.F)<.15);
  assert.ok(faces['air cleaner'].flat().every(p=>p[0]>d.input));
  assert.equal(d.restrictorMM,38);
  cast(sink,d,true);
  const line=name=>d.flow111.find(p=>p.tag===name).path;
  assert.deepEqual(line('induction hose').at(-1),line('charge pipe')[0]);
  assert.ok(line('charge pipe').at(-1)[2]>cooler[2]);
  assert.ok(line('charge hose')[0][2]<cooler[2]);
  const runners=d.flow111.filter(p=>p.tag==='intake runner');
  const pipes=d.flow111.filter(p=>p.tag==='primary');
  assert.equal(runners.length,4);
  assert.equal(pipes.length,4);
  for(let i=0;i<4;i++){
    assert.ok(runners[i].path.at(-1)[2]<d.zc&&pipes[i].path[0][2]>d.zc);
    if(i)assert.ok(Math.abs(pipes[i].path[0][0]-pipes[i-1].path[0][0]-.091)<1e-6);
  }
  const entries=pipes.map(p=>p.path.at(-1));
  assert.deepEqual(entries[0],entries[3]);
  assert.deepEqual(entries[1],entries[2]);
  assert.notDeepEqual(entries[0],entries[1]);
});

test('Sentai Xtrac and rear pinion terminate at the four halfshafts and supported prop',()=>{
  const {d,faces}=worksAssembly('sentai_gt4'),[shaft]=d.shafts;
  assert.equal(d.gears,6);
  assert.ok(d.drive.f.z<d.F&&shaft.a[2]<d.drive.f.z&&shaft.b[2]>d.R);
  for(const [part,point] of [['transfer case',shaft.a],['rear final drive',shaft.b]]){
    const ring=faces[part].flat().filter(q=>Math.abs(q[2]-point[2])<1e-7);
    assert.ok(ring.length>=14);
    assert.ok(v.len(v.sub(v.mul(ring.reduce(v.add),1/ring.length),point))<1e-6);
  }
  for(const [name,axle] of [['front',d.drive.f],['rear',d.drive.r]]){
    const xs=faces[name+' final drive'].flat().map(p=>p[0]);
    assert.deepEqual([Math.min(...xs),Math.max(...xs)],[-axle.x,axle.x]);
  }
});

test('ST185 single exhaust passes under the front shaft, beside the prop and above the rear shaft',()=>{
  const {s,d,sink}=worksAssembly('sentai_gt4'),out={works110:d,rear:[]};
  const {gas,route}=new Function('cv3','ckCyl','ex43Geo',
    section('const GAS111 =','const ENG_LAY =')+section('function sweep111(','const motor113=')+
    'return {gas:GAS111,route:exhaust111};')(v,()=>{},()=>null);
  const [diam,z,y]=gas[s.id],[x]=profile[s.id].outlet;
  assert.ok(x<0);
  route(sink,out,{tips:[[x,y,d.R+z]],X:{r:diam*.0005+.002}},s,d.tail);
  const {runs,boxes,ends}=out.exhaust;
  assert.equal(boxes.length,0);
  assert.equal(ends.length,1);
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  for(let j=1;j<runs.length;j++)assert.deepEqual(runs[j][0],runs[j-1][1]);
  for(const [axle,sign] of [[d.drive.f,-1],[d.drive.r,1]]){
    const seg=runs.find(([a,b])=>a[2]>=axle.z&&b[2]<axle.z);
    assert.ok(seg.every(p=>sign*(p[1]-axle.y)>.048+seg.r));
  }
  for(const line of runs)for(const p of line){
    if(p[2]>d.shafts[0].b[2]&&p[2]<d.shafts[0].a[2])assert.ok(p[0]<-(.05+line.r));
  }
});

test('ST185 struts use reinforced front arms, rear radius rods and four-piston brakes on both axles',()=>{
  const build=new Function(section('function stStation258(','function bnStrut246(')+'return stStrut258;')();
  const point=(...xyz)=>xyz,along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false]){
    const links=[];
    build({front,i:front?0:2,z:0,qn:point,q:point,qb:point,along,mix:v.lerp,C:{},
      seat:[.6,.47,0],sc:[.62,.33,0],top:[.54,.766,0],LBJ:[.65,.17,0],
      tube(a,b,r,k,opts){links.push({a,b,r,name:opts.tte258});}});
    const byName=name=>links.filter(l=>l.name===name);
    assert.equal(byName('front wishbone').length,front?2:0);
    assert.equal(byName('transverse link').length,front?0:2);
    assert.equal(byName('trailing arm').length,front?0:1);
    if(!front)assert.ok(byName('trailing arm')[0].b[2]>.5);
    const piston=byName('piston housing');
    assert.equal(piston.length,4);
    assert.deepEqual(piston.map(p=>Math.round(p.r*20000)),front?[380,380,412,412]:[318,318,350,350]);
    assert.equal(byName('brake hose').length,2);
    assert.equal(byName('remote reservoir').length,1);
    assert.ok(links.every(({a,b})=>v.len(v.sub(a,b))>0));
  }
});

test('GC8 cooler mouth and rear plate well roll into the bumper skins on both sides',()=>{
  const D={gb107:'acrobat_2t',sail259:true};
  for(const ai of [0,1]){
    const dir=ai?-1:1,rows=new Map();
    const sink={begin(){},end(){},quad(...face){
      for(const [x,y,z] of face.slice(0,4)){
        if(!rows.has(y))rows.set(y,new Map());
        rows.get(y).set(x,z*dir);
      }
    }};
    apron(sink,D,ai,dir*2,dir*1.63,()=>({P:[null,null,null,[.799,.4]]}),[0,0,1]);
    const opening=[];
    for(const [y,row] of rows){
      if(!row.has(0))continue;
      const xs=[...row.keys()].filter(x=>x>0).sort((a,b)=>a-b);
      const [inner,rim]=xs;
      const depth=row.get(rim)-row.get(inner)+(rim-inner)*skin.acrobat_2t.apronRake[ai];
      assert.equal(row.get(rim),row.get(-rim));
      assert.equal(row.get(inner),row.get(-inner));
      if(depth>.02)opening.push({y,rim,depth});
    }
    assert.ok(opening.length>=5);
    assert.ok(opening[0].rim<Math.max(...opening.map(r=>r.rim)));
    const width=Math.max(...opening.map(r=>r.rim*2)),depth=Math.max(...opening.map(r=>r.depth));
    assert.ok(ai?width>.64&&width<.68:width>.75&&width<.8);
    assert.ok(ai?depth>.04&&depth<.05:depth>.05&&depth<.06);
  }
});

const drawFrontBeam=new Function('D','zf','bfY','beam',section('const setback=D.', 'beam(zr+.065'));

test('The Escort front beam sits behind the deep intake without moving the standard beam',()=>{
  for(const [D,depth] of [[{sail272:true},.098],[{},.005]]){
    const beams=[];
    drawFrontBeam(D,2,.415,(...args)=>beams.push(args));
    assert.deepEqual(beams,[[2-depth,2-depth-.06,.415,true]]);
  }
});

test('The GC8 front beam clears the recessed grille and both bumper covers use their own rake',()=>{
  const D={gb107:'acrobat_2t',sail259:true},c={D,zOff:0,zf:2,zr:-2};
  const skinRake=skin.acrobat_2t.apronRake;
  assert.equal(rake(c,2.09),skinRake[0]);
  assert.equal(rake(c,-2.09),skinRake[1]);
  assert.equal(rake(c,2),skin.acrobat_2t.sweep[0]);
  let face;
  drawFrontBeam(D,c.zf,.415,z=>{face=z;});
  const back=[];
  const sink={begin(){},end(){},quad(...pts){
    for(const [x,y,z] of pts.slice(0,4)){
      if(y>=.36&&y<=.47&&Math.abs(x)<=.38)back.push(z);
    }
  }};
  apron(sink,D,0,c.zf,1.63,()=>({P:[null,null,null,[.799,.4]]}),[0,0,1]);
  assert.ok(back.length>20);
  assert.ok(Math.min(...back)>face+.005,'beam protrudes into the intake');
});

test('Only Acrobat gets the Group A GC8 cockpit, solid-spoke wheel and paired gauges',()=>{
  for(const s of cars){
    const gc=s.id==='acrobat_2t';
    const cp=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    assert.equal(cp.parts==='acrobatCab',gc);
    assert.equal(cp.cage==='gc266',gc);
    assert.equal(profile[s.id].wheelCut==='gc266',gc);
    if(gc)assert.equal(profile[s.id].rimMark,false);
    if(gc){
      assert.deepEqual(cp.gauges.map(g=>[g.x,g.y,g.r,g.bone]),[[0,.003,.053,2],[.105,-.016,.031,3]]);
      assert.equal(cp.inner.tunnel,'#18479a');
      assert.equal(cp.cluster,true);
    }
  }
});

test('The clocked GC8 tachometer and water needle travel clockwise and clamp at the printed stops',()=>{
  const [rpm,water]=new Function('clamp',section('function gcAngle266(','function gcRead266(')+
    'return [gcAngle266,gcWater266];')((v,a,b)=>Math.max(a,Math.min(v,b)));
  for(const [read,start,end] of [[rpm,0,8000],[water,40,125]]){
    assert.equal(read(start-40),read(start));
    assert.equal(read(end+1),read(end));
    for(let i=1;i<=50;i++)assert.ok(read(start+(end-start)*i/50)<read(start+(end-start)*(i-1)/50));
  }
  assert.ok(Math.abs(rpm(5000)*180/Math.PI+175)<1e-6);
  assert.equal(water(84),0);
});

test('GC8 and ST185 service displays hold independent telemetry, including measured zeroes',()=>{
  const read=new Function(section('function gcRead266(','function gcPrint266(')+
    section('function stRead257(','function stPrint257(')+'return gcRead266;')();
  const d={gc266:{value:{set(...q){this.q=q}}},st257:{value:null}};
  read(d,5200,81,0,0);
  assert.deepEqual(d.gc266.value.q,[5200,81,0,0]);
  read(d,0);
  assert.deepEqual(d.gc266.value.q,[0,20,0,11.7]);
  assert.equal(d.st257.value,null);
});

test('Both GC8 detail settings use the same dial pivots, shift lights and navigator channels',()=>{
  const empty=()=>{};
  const create=new Function('CK_CABIN','ckCyl','ckBox','ckPrism','f2Panel','f2Oct','cv3','gcTrim266',
    section('CK_CABIN.acrobatCab =','// ST185, TTE. Angle from twelve')+'return CK_CABIN.acrobatCab;');
  for(const detail of [true,false]){
    const digits=[],lamps=[],needles=[];
    const cab={begin(){},end(){},tri(){},quad(a){
      if(this.bone)needles.push(this.bone);
      if(!this.dial)return;
      const [u,y,k,ch]=this.dial(a);
      if(k===71)digits.push(Math.round(ch));
      if(k===73)assert.ok(u>=0&&u<=1&&y>=0&&y<=1);
    }};
    const cylinder=(mesh,a)=>{if(mesh.dial)lamps.push(mesh.dial(a)[3]*2)};
    // The navigator's header spans the top 32 mm of the carbon board.
    // No trim block may extend through its face in either detail setting.
    const block=(mesh,[x,y,z],[w,h,t])=>{
      const header=x+w/2>-.5975&&x-w/2<-.1745&&y+h/2>.842&&y-h/2<.874;
      if(header)assert.ok(z-t/2>.3582,'Trim covers the team lettering');
    };
    const build=create({},cylinder,block,empty,empty,empty,v,empty);
    const panel=build({cab,IN:{},detail,xfS:q=>q,col:k=>k,dTop:.882,dashRear:.3692,hw:.68,xd:.37});
    assert.deepEqual(needles,[2,3]);
    assert.deepEqual(digits,[7,8,1,2,3]);
    assert.deepEqual(lamps.sort(),[1,2,3,4,5,6,7,8]);
    assert.ok(v.len(v.sub(panel.tach.pos,[.37,.885,.3662]))<1e-7);
    assert.ok(v.len(v.sub(panel.boost.pos,[.467,.864,.3662]))<1e-7);
    assert.equal(cab.bone,0);
    assert.equal(cab.dial,null);
  }
});

test('Acrobat has a welded junction in each door X, a rear tower bridge and a recessed scuttle tube',()=>{
  const empty=()=>{},tubes=[];
  const cage=new Function('cv3','ckCyl','ckBox','rearStraps266',
    section('function gcCage266(','function stCage257(')+'return gcCage266;')(v,empty,empty,empty);
  cage({}, {},([x,y,z],s)=>[x*s,y,z],(a,b,r)=>tubes.push([a,b,r]),8,{},true,{1:{aTop:[.52,1.303,-.039]}});
  for(const [a,b,r] of tubes){
    assert.equal(r,.01905);
    assert.ok(v.len(v.sub(a,b))>.03);
  }
  for(const s of [-1,1]){
    const p=tubes.flatMap(([a,b])=>[a,b]).filter(([x,y,z])=>x*s>.64&&y>.52&&y<.67&&z<0&&z>-.42);
    assert.equal(p.length,4);
    for(const q of p)assert.deepEqual(q,p[0]);
  }
  const across=tubes.filter(([a,b])=>a[0]*b[0]<0);
  assert.equal(across.filter(([a,b])=>a[2]<-1.4&&b[2]<-1.4).length,1);
  assert.ok(across.filter(([a])=>a[2]>0).every(([a,b])=>Math.min(a[2],b[2])>.45));
});

test('GC8 flat four feeds a skewed air-to-air top mount and a common rear turbo',()=>{
  const {d,sink,faces}=worksAssembly('acrobat_2t');
  assert.equal(d.ic,'top');
  assert.equal(d.restrictorMM,34);
  assert.equal(d.flat,true);
  const tray=faces['charge cooler'].flat(),left=tray.filter(p=>p[0]>.2),right=tray.filter(p=>p[0]<0);
  const avgZ=pts=>pts.reduce((n,p)=>n+p[2],0)/pts.length;
  assert.ok(avgZ(left)>avgZ(right)+.04);
  assert.ok(Math.min(...tray.map(p=>p[1]))>.6);
  cast(sink,d,true);
  const paths=name=>d.flow111.filter(f=>f.tag===name).map(f=>f.path);
  const [inlet]=paths('induction hose'),[charge]=paths('charge pipe'),[hot]=paths('turbine outlet');
  assert.deepEqual(inlet.at(-1),charge[0]);
  assert.ok(hot[0][0]<-.2&&hot[0][2]<d.F);
  assert.deepEqual(hot.at(-1),d.E.ex[0]);
  const exhaust=paths('primary'),runners=paths('intake runner');
  assert.equal(runners.length,4);
  assert.equal(exhaust.length,4);
  for(const side of [-1,1]){
    const ports=exhaust.filter(p=>side*p[0][0]>0);
    assert.equal(ports.length,2);
    assert.ok(Math.abs(ports[0][0][2]-ports[1][0][2]-.113)<1e-6);
    assert.ok(ports.every(path=>path.some(p=>p[0]>.16&&p[2]>d.F+.42)===(side===1)));
  }
  exhaust.forEach((path,i)=>{
    const p=runners[i].at(-1);
    assert.ok(path[0][0]*p[0]>0&&path[0][1]<d.y&&p[1]>d.y);
    assert.equal(path[0][2],p[2]);
    assert.deepEqual(path.at(-1),hot[0]);
  });
  for(const {path} of d.flow111)for(let i=1;i<path.length;i++)
    assert.ok(v.len(v.sub(path[i],path[i-1]))>1e-6);
});

test('GC8 longitudinal gearbox and rear pinion share the propshaft centreline',()=>{
  const {d,faces}=worksAssembly('acrobat_2t');
  assert.equal(d.gears,6);
  assert.deepEqual([d.diff.f.type,d.diff.c.type,d.diff.r.type],['active','active','plate']);
  assert.equal(d.shafts.length,1);
  const [{a,b}]=d.shafts;
  assert.deepEqual(b,d.drive.r.nose);
  assert.equal(a[0],0);
  assert.equal(b[0],0);
  assert.ok(d.input>d.F&&a[2]<d.F&&b[2]>d.R);
  for(const [tag,p,sign] of [['centre differential',a,-1],['rear final drive',b,1]]){
    const rim=faces[tag].flat().map(q=>q[2]*sign);
    assert.ok(Math.abs(Math.max(...rim)-p[2]*sign)<1e-6);
  }
  for(const [name,axle] of [['front',d.drive.f],['rear',d.drive.r]]){
    const xs=faces[name+' final drive'].flat().map(p=>p[0]);
    assert.deepEqual([Math.min(...xs),Math.max(...xs)],[-axle.x,axle.x]);
  }
});

test('GC8 exhaust clears the prop and left rear halfshaft on the way to the existing outlet',()=>{
  const {s,d,sink}=worksAssembly('acrobat_2t'),out={works110:d,rear:[]};
  const {gas,route}=new Function('cv3','ckCyl','ex43Geo',
    section('const GAS111 =','const ENG_LAY =')+section('function sweep111(','const motor113=')+
    'return {gas:GAS111,route:exhaust111};')(v,()=>{},()=>null);
  const [diam,z]=gas[s.id],[x,y]=profile[s.id].outlet;
  route(sink,out,{tips:[[x,y,d.R+z]],X:{r:diam*.0005+.002}},s,d.R-.855);
  const {runs,boxes,ends}=out.exhaust;
  assert.equal(diam,76);
  assert.equal(boxes.length,1);
  assert.equal(ends.length,1);
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  assert.ok(x>.3&&ends[0][0]===x);
  const gaps=runs.slice(1).filter(([p],i)=>v.len(v.sub(p,runs[i][1]))>1e-6);
  assert.equal(gaps.length,1);
  assert.equal(gaps[0][0][2],boxes[0][5]);
  const rear=runs.find(([a,b])=>a[2]>=d.R&&b[2]<d.R);
  assert.ok(rear.every(p=>p[0]>.2&&p[1]+rear.r<d.axleY-.045));
  const under=runs.find(([a,b])=>a[0]<=0&&b[0]>0);
  assert.ok(under.every(p=>p[1]+under.r<d.shafts[0].ym-.039));
});

test('GC8 strut carriers connect to the two subframes and the forward trailing link mounts',()=>{
  const [station,build]=new Function(section('function gcStation267(','function stStation258(')+
    'return [gcStation267,gcStrut267];')();
  const point=(...xyz)=>xyz,along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false])for(const dy of [-.039,0,.046]){
    const links=[],{x,y,a,b,t,H,dz}=station(front);
    const hub=(x,y,z)=>[.73-x,.31+y+dy,z];
    build({front,i:front?0:2,z:0,qn:hub,q:hub,qb:point,along,mix:v.lerp,C:{},
      seat:[.6,.47+dy,0],sc:[.62,.33+dy,0],top:[t,H,dz],LBJ:hub(.12,-.14,0),
      tube(a,b,r,k,opts){links.push({a,b,r,name:opts.gc267});}});
    const named=name=>links.filter(l=>l.name===name);
    const arms=named(front?'front wishbone':'lateral link');
    assert.deepEqual(arms.map(l=>l.a),[[x,y,a],[x,y,b]]);
    assert.ok(arms.every(l=>Math.abs(l.b[1]-(.31+dy))<=.141));
    assert.equal(named('trailing link').length,front?0:1);
    if(!front)assert.deepEqual(named('trailing link')[0].b,[.536,.227,.554]);
    assert.equal(named('brake line').length,2);
    assert.equal(named('strut clevis').length,2);
    assert.ok(links.every(({a,b})=>v.len(v.sub(a,b))>0));
  }
});

test('Katana alone uses the CP9A single instrument board, cage and wheel',()=>{
  for(const s of cars){
    const cp=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    const katana=s.id==='katana_evo';
    assert.equal(cp.parts==='katanaCab',katana);
    assert.equal(cp.cage==='cp270',katana);
    assert.equal(profile[s.id].wheelCut==='cp270',katana);
    if(katana){
      assert.deepEqual(cp.gauges.map(g=>[g.x,g.y,g.r,g.bone]),[[0,-.006,.044,2]]);
      assert.equal(cp.cluster,true);
    }
  }
});

test('CP9A tachometer follows the printed scale and the service display preserves zero readings',()=>{
  const [angle,read]=new Function('clamp',section('function cpAngle270(','function cpPrint270(')+
    section('function stRead257(','function stPrint257(')+'return [cpAngle270,cpRead270];')((x,l,h)=>Math.min(h,Math.max(l,x)));
  for(const [rpm,deg] of [[-1,175],[0,175],[5000,62.5],[7500,6.25],[9000,-27.5],[10000,-50],[11000,-50]])
    assert.ok(Math.abs(angle(rpm)*180/Math.PI-deg)<1e-6);
  const d={cp270:{value:{set(...q){this.q=q}}}};
  read(d,5100,87,5.9,13.7);
  assert.deepEqual(d.cp270.value.q,[5100,87,5.9,13.7]);
  read(d,7500,103,0,0);
  assert.deepEqual(d.cp270.value.q,[7500,103,0,0]);
  read(d,0);
  assert.deepEqual(d.cp270.value.q,[0,20,0,11.7]);
});

test('CP9A dashboard keeps five lamps, six navigator readings and one moving needle at either detail level',()=>{
  const empty=()=>{};
  const create=new Function('CK_CABIN','ckCyl','ckBox','ckPrism','f2Panel','f2Oct','cv3',
    section('function worksFittings270(','// ST185, TTE. Angle from twelve')+'return CK_CABIN.katanaCab;');
  for(const detail of [true,false]){
    const digits=[],lamps=[],needles=[];
    const cab={begin(){},end(){},tri(){},quad(a){
      if(this.bone)needles.push(this.bone);
      if(!this.dial)return;
      const [u,y,k,ch]=this.dial(a);
      if(k===77)digits.push(ch);
      if(k===75)assert.ok(u>=0&&u<=1&&y>=0&&y<=1);
    }};
    const cylinder=(mesh,a)=>{if(mesh.dial)lamps.push(mesh.dial(a)[3]*2)};
    const build=create({},cylinder,empty,empty,empty,empty,v);
    const panel=build({cab,IN:{},detail,xfS:q=>q,col:k=>k,dTop:.9,dashRear:.2199,hw:.68,xd:.37});
    assert.deepEqual(needles,[2]);
    assert.deepEqual(digits,[1,2,3,4,5,6]);
    assert.deepEqual(lamps.sort(),[1,2,3,4,5]);
    assert.ok(v.len(v.sub(panel.tach.pos,[.339,.894,.2169]))<1e-7);
    assert.equal(cab.bone,0);
    assert.equal(cab.dial,null);
  }
});

test('CP9A cage uses the two tube diameters on FIA A-5585 sheet 04/03 VO',()=>{
  const empty=()=>{},tubes=[];
  const cage=new Function('cv3','ckCyl','ckBox','rearStraps266',
    section('function cpCage270(','function gcCage266(')+'return cpCage270;')(v,empty,empty,empty);
  cage({}, {},([x,y,z],s)=>[x*s,y,z],(a,b,r)=>tubes.push([a,b,r]),8,{},true,{1:{aTop:[.52,1.303,-.039]}});
  for(const [a,b,r] of tubes){
    assert.ok(v.len(v.sub(a,b))>.03);
    assert.equal(r,Math.min(a[2],b[2])<-1.4?.0143:.01905);
  }
  const stays=tubes.filter(([a,b])=>a[1]>1.25&&b[2]<-1.5);
  assert.equal(stays.length,3);
  assert.equal(stays.filter(([a,b])=>a[0]*b[0]<0).length,1);
});

test('CP9A intake passes through the restrictor, front core and plenum to four distinct ports',()=>{
  const {s,d,sink,faces}=worksAssembly('katana_evo');
  assert.equal(d.ic,'front');
  assert.equal(d.restrictorMM,34);
  assert.equal(d.axis,'x');
  assert.ok(d.xc<0&&d.input>0&&d.end>d.input);
  assert.equal(d.gears,6);
  assert.deepEqual([d.diff.f.type,d.diff.c.type,d.diff.r.type],['plate','active','plate']);
  assert.equal(s.lever,'sequential');
  const [core]=d.coolers;
  assert.ok(core[2]>d.F+.6&&core[1]<.5);
  assert.ok(faces['cam cover'].flat().every(p=>p[1]<=d.E.top));
  cast(sink,d,true);
  const paths=name=>d.flow111.filter(p=>p.tag===name).map(p=>p.path);
  const [hot]=paths('charge pipe'),[cold]=paths('charge hose');
  assert.ok(hot.at(-1)[0]<-.26&&cold[0][0]>.26);
  for(const p of [cold[0],hot.at(-1)])assert.ok(Math.abs(p[2]-core[2])<.01);
  assert.deepEqual(paths('induction hose')[0].at(-1),hot[0]);
  const primaries=paths('primary'),intakes=paths('intake runner');
  assert.equal(primaries.length,4);
  assert.equal(intakes.length,4);
  for(let i=0;i<4;i++){
    const x=d.xc+.094*(i-1.5);
    assert.equal(primaries[i][0][0],x);
    assert.equal(intakes[i].at(-1)[0],x);
    assert.ok(primaries[i][0][2]>d.zc&&intakes[i].at(-1)[2]<d.zc);
    assert.deepEqual(primaries[i].at(-1),paths('turbine outlet')[0][0]);
  }
});

test('CP9A transfer and rear pinion flanges meet the live propeller shaft and both pairs of CV joints',()=>{
  const {d,faces}=worksAssembly('katana_evo');
  const [{a,b}]=d.shafts;
  assert.ok(a[2]<d.drive.f.z&&b[2]>d.drive.r.z);
  for(const [tag,p,sign] of [['centre differential',a,-1],['rear final drive',b,1]]){
    const rim=faces[tag].flat().map(q=>q[2]*sign);
    assert.ok(Math.abs(Math.max(...rim)-p[2]*sign)<1e-6);
    assert.deepEqual(p.slice(0,2),[0,d.axleY]);
  }
  for(const [name,axle] of [['front',d.drive.f],['rear',d.drive.r]]){
    const xs=faces[name+' final drive'].flat().map(p=>p[0]);
    assert.deepEqual([Math.min(...xs),Math.max(...xs)],[-axle.x,axle.x]);
  }
});

test('CP9A exhaust returns to the original outlet and clears the prop, rear shaft and differential guard',()=>{
  const {s,d,sink}=worksAssembly('katana_evo'),out={works110:d,rear:[]};
  const {gas,route}=new Function('cv3','ckCyl','ex43Geo',
    section('const GAS111 =','const ENG_LAY =')+section('function sweep111(','const motor113=')+
    'return {gas:GAS111,route:exhaust111};')(v,()=>{},()=>null);
  const [diam,z]=gas[s.id],[x,y]=profile[s.id].outlet;
  route(sink,out,{tips:[[x,y,d.R+z]],X:{r:diam*.0005+.002}},s,d.R-.855);
  const {runs,boxes,ends}=out.exhaust;
  assert.equal(diam,76);
  assert.equal(boxes.length,1);
  assert.equal(ends.length,1);
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  assert.equal(ends[0][0],x);
  const [{a,b}]=d.shafts;
  for(const [p,q] of runs)for(const h of [0,.25,.5,.75,1]){
    const [u,vv,w]=v.lerp(p,q,h);
    if(w<a[2]&&w>b[2])assert.ok(Math.hypot(u,vv-d.axleY)>.094);
    if(Math.abs(w-d.R)<.105)assert.ok(vv+.04<d.axleY-.052&&u-.04>.091);
  }
});

test('CP9A front wishbone and rear links pivot on fixed subframe mounts through wheel travel',()=>{
  const [station,build]=new Function(section('function cpStation271(','function gcStation267(')+
    'return [cpStation271,cpLinks271];')();
  const point=(...xyz)=>xyz,along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false])for(const dy of [-.039,0,.046]){
    const links=[],{x,y,a,b,t,H,dz}=station(front);
    const hub=(x,y,z)=>[.75-x,.31+y+dy,z];
    build({front,i:front?0:2,z:0,qn:hub,q:hub,qb:point,along,mix:v.lerp,C:{},
      seat:[.6,.47+dy,0],sc:[.62,.33+dy,0],top:[t,H,dz],LBJ:hub(.12,-.14,0),
      damper:(p,q)=>links.push({a:p,b:q,name:'damper'}),spring(){},
      tube(a,b,r,k,opts){links.push({a,b,r,name:opts.cp271});}});
    const named=name=>links.filter(l=>l.name===name);
    assert.deepEqual(named(front?'lower arm':'lateral stay')[0].a,[x,y,a]);
    assert.deepEqual(named(front?'diagonal stay':'lateral link')[0].a,[x,y,b]);
    assert.equal(named('brake hose').length,2);
    if(!front){
      assert.equal(named('upper arm').length,2);
      assert.equal(named('toe link').length,1);
      assert.equal(named('trailing link').length,1);
      assert.deepEqual(named('damper')[0].b,[t,H-.049,dz]);
    }
    assert.ok(links.every(({a,b})=>v.len(v.sub(a,b))>.001));
  }
});

test('Only Bastion uses the K200 FMC instrument recess, cage and open steering boss',()=>{
  for(const s of cars){
    const cp=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    const escort=s.id==='bastion_rs';
    assert.equal(cp.parts==='bastionCab',escort);
    assert.equal(cp.cage==='rs274',escort);
    assert.equal(profile[s.id].wheelCut==='rs274',escort);
    if(escort){
      assert.equal(cp.cluster,true);
      assert.equal(cp.gauges.length,1);
      assert.equal(profile[s.id].wheel[0],175);
      assert.equal(profile[s.id].rimMark,false);
      assert.ok(cp.leverAt[1][1]<.40);
      assert.ok(cp.hbAt[1][1]<cp.leverAt[0][1]);
    }
  }
});

test('Escort LCD preserves stopped engine and zero sender readings',()=>{
  const read=new Function(section('function rsRead274(','function rsPrint274(')+
    section('function stRead257(','function stPrint257(')+'return rsRead274;')();
  const d={rs274:{value:{set(...q){this.q=q}}}};
  read(d,5100,87,5.9,13.7);
  assert.deepEqual(d.rs274.value.q,[5100,87,5.9,13.7]);
  read(d,7080,106,0,0);
  assert.deepEqual(d.rs274.value.q,[7080,106,0,0]);
  read(d,0);
  assert.deepEqual(d.rs274.value.q,[0,20,0,11.7]);
});

test('Escort has three live LCD fields, four lamps and four relay blocks on both detail levels',()=>{
  const noop=()=>{};
  const make=new Function('CK_CABIN','ckCyl','ckBox','ckPrism','f2Panel','f2Oct','cv3',
    section('function worksFittings270(','// ST185, TTE. Angle from twelve')+'return CK_CABIN.bastionCab;');
  for(const detail of [false,true]){
    const fields=[],lamps=[],relays=[];
    const vertex=function(a){
      assert.ok(a.every(Number.isFinite));
      if(!this.dial)return;
      const [u,y,k,ch]=this.dial(a);
      if(k===78)fields.push(ch);
      else assert.ok(k===75&&u>=0&&u<=1&&y>=0&&y<=1);
    };
    const cab={begin(){},end(){},tri:vertex,quad:vertex};
    const cyl=(g,a)=>{if(g.dial)lamps.push(g.dial(a)[3]*2)};
    const box=(g,c,size,k)=>{if(k==='#ffc110'&&size[0]>.03)relays.push(c)};
    const build=make({},cyl,box,noop,noop,noop,v);
    const panel=build({cab,IN:{},detail,col:k=>k,spec:{id:'bastion_rs'},cardX:.724,
      tilt:.369,dTop:.909,dashRear:.09,hw:.585,xd:.37,wy:.858,wz:-.123});
    assert.deepEqual(fields,[1,2,3]);
    assert.deepEqual(lamps,[1,2,3,4]);
    assert.equal(relays.length,4);
    assert.equal(cab.dial,null);
    assert.equal(cab.tag,'');
    assert.deepEqual(panel.aux,[]);
    // Sight from the driver's eye through the rim to both top corners of the glass.
    const eye=[.37,1.1645,-.54],centre=[.37,.858,-.123],normal=[0,-Math.sin(.369),Math.cos(.369)];
    for(const sign of [-1,1]){
      const corner=v.add(panel.tach.pos,[sign*.079,.014,0]),ray=v.sub(corner,eye);
      const hit=v.madd(eye,ray,v.dot(normal,v.sub(centre,eye))/v.dot(normal,ray));
      assert.ok(v.len(v.sub(hit,centre))<.145);
    }
  }
});

test('Escort rear braces meet at the centre, stay clear of the harnesses and tie both turrets together',()=>{
  const noop=()=>{},bars=[],web=[];
  const cage=new Function('cv3','ckCyl','ckBox','ckPrism','rearStraps266',
    section('function rsCage274(','function cpCage270(')+'return rsCage274;')(v,noop,noop,noop,
    (cab,crew,s,lod,sleeve,k,y,z)=>web.push([s,y,z(.391*s)]));
  cage({}, {},([x,y,z],s)=>[x*s,y,z],(a,b,r)=>bars.push([a,b,r]),8,{look:{belt:[]}},true,{1:{aTop:[.46,1.34,-.138]}});
  assert.ok(bars.every(([a,b])=>v.len(v.sub(a,b))>.03));
  const stays=bars.filter(([a,b])=>a[2]<-1.4&&b[1]>1.1&&b[0]===0);
  assert.equal(stays.length,2);
  assert.deepEqual(stays[0][1],stays[1][1]);
  assert.ok(bars.some(([a,b])=>a[2]<-1.4&&a[0]>.5&&b[0]<-.5));
  assert.equal(web.length,2);
  for(const [,y,z] of web)assert.ok(y<stays[0][1][1]&&z>stays[0][1][2]);
});

test('Bastion YB has a longitudinal head with four separate ports and a 38 mm inlet',()=>{
  const {d,sink,faces}=worksAssembly('bastion_rs');
  assert.equal(d.axis,'z');
  assert.equal(d.gears,7);
  assert.equal(d.restrictorMM,38);
  assert.ok(faces['cam cover'].flat().every(p=>p[1]<=d.E.top));
  cast(sink,d,true);
  const routes=name=>d.flow111.filter(p=>p.tag===name),path=name=>routes(name)[0].path;
  const gas=routes('primary'),air=routes('intake runner'),[core]=d.coolers;
  assert.equal(gas.length,4);
  assert.equal(air.length,4);
  assert.equal(routes('inlet throat')[0].r,.019);
  assert.deepEqual(path('induction hose').at(-1),path('inlet throat')[0]);
  assert.deepEqual(path('inlet throat').at(-1),path('charge pipe')[0]);
  assert.ok(core[2]>d.F+.6);
  for(const [p,sign] of [[path('charge pipe').at(-1),-1],[path('charge hose')[0],1]]){
    assert.ok(sign*p[0]>.3&&Math.abs(core[2]-p[2])<.01);
  }
  for(let j=0;j<4;j++){
    const a=gas[j].path[0],b=air[j].path.at(-1);
    assert.ok(a[0]<0&&b[0]>0);
    assert.equal(a[2],b[2]);
    assert.ok(Math.abs(a[2]-d.zc-(1.5-j)*.1016)<1e-6);
    assert.deepEqual(gas[j].path.at(-1),path('turbine outlet')[0]);
  }
  assert.deepEqual(path('turbine outlet').at(-1),d.E.ex[0]);
});

test('Bastion return and main shaft ends sit on the four case flanges',()=>{
  const {d,faces}=worksAssembly('bastion_rs'),[main,forward]=d.shafts;
  assert.equal(forward.b,d.drive.f.nose);
  assert.ok(forward.b[2]>forward.a[2]&&forward.a[0]<d.E.gb.x0+.06);
  assert.ok(main.a[2]>main.b[2]&&main.a[0]===0);
  for(const [name,p,dir] of [['centre differential',main.a,-1],['rear final drive',main.b,1],
    ['transfer case',forward.a,1],['front final drive',forward.b,-1]]){
    const rim=faces[name].flat().filter(q=>Math.abs(q[2]-p[2])<1e-6);
    assert.ok(rim.length>=12);
    assert.ok(rim.every(q=>Math.abs(Math.hypot(q[0]-p[0],q[1]-p[1])-.045)<.003));
    assert.ok(faces[name].flat().every(q=>(q[2]-p[2])*dir<1e-6));
  }
  for(const [name,axle] of [['front',d.drive.f],['rear',d.drive.r]]){
    const xs=faces[name+' final drive'].flat().map(p=>p[0]);
    assert.deepEqual([Math.min(...xs),Math.max(...xs)],[-axle.x,axle.x]);
  }
});

test('Bastion downpipe clears both props, crosses under the main shaft and arches over the rear axle',()=>{
  const {s,d,sink}=worksAssembly('bastion_rs'),out={works110:d,rear:[]};
  const {gas,route}=new Function('cv3','ckCyl','ex43Geo',
    section('const GAS111 =','const ENG_LAY =')+section('function sweep111(','const motor113=')+
    'return {gas:GAS111,route:exhaust111};')(v,()=>{},()=>null);
  const [diam,z]=gas[s.id],[x,y]=profile[s.id].outlet;
  route(sink,out,{tips:[[x,y,d.R+z]],X:{r:diam*.0005+.002}},s,d.R-.855);
  const {runs,boxes,ends}=out.exhaust;
  assert.equal(diam,76);
  assert.equal(boxes.length,1);
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  assert.deepEqual(ends[0].slice(0,2),[x,y]);
  let crossed=false,over=false;
  for(const [p,q] of runs)for(let j=0;j<=12;j++){
    const [u,h,w]=v.lerp(p,q,j/12);
    for(const {a,b} of d.shafts){
      const t=(w-a[2])/(b[2]-a[2]);
      if(t<0||t>1)continue;
      const [sx,sy]=v.lerp(a,b,t);
      assert.ok(Math.hypot(u-sx,h-sy)>.092);
      if(!sx&&Math.abs(u)<.025){assert.ok(h<sy-.09);crossed=true;}
    }
    if(Math.abs(w-d.R)<.08){
      assert.ok(h>d.axleY+.117&&u>.133);
      over=true;
    }
  }
  assert.ok(crossed&&over);
});

test('Bastion strut stays and both legs of each semi-trailing arm retain the beam pickups at bump and droop',()=>{
  const [station,build]=new Function(section('function rsStation275(','function cpStation271(')+
    'return [rsStation275,rsLinks275];')();
  const point=(...xyz)=>xyz,along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false])for(const dy of [-.039,0,.046]){
    const links=[],{x,xo,y,a,b,t,H,dz}=station(front);
    const hub=(x,y,z)=>[.75-x,.31+y+dy,z];
    build({front,i:front?0:2,z:0,qn:hub,q:hub,qb:point,along,mix:v.lerp,C:{},
      seat:[.6,.47+dy,0],sc:[.62,.33+dy,0],top:[t,H,dz],LBJ:hub(.12,-.14,0),
      damper:(p,q)=>links.push({a:p,b:q,name:'damper'}),spring(){},
      tube(a,b,r,k,opts){links.push({a,b,r,name:opts.rs275});}});
    const named=name=>links.filter(l=>l.name===name);
    assert.deepEqual(named(front?'track control arm':'inner trailing arm')[0].a,[x,y,a]);
    assert.deepEqual(named(front?'compression strut':'outer trailing arm')[0].a,[xo,y,b]);
    assert.equal(named('brake hose').length,2);
    if(!front){
      assert.ok(b>a&&a>0&&xo>x);
      assert.deepEqual(named('damper')[0].b,[t,H-.049,dz]);
      assert.deepEqual(named('damper')[0].a,hub(.174,-.051,-.103));
    }
    assert.ok(links.every(({a,b})=>v.len(v.sub(a,b))>.001));
  }
});

test('Kaiser alone uses the eight analogue instruments, wheel and cage of EDZ 4364',()=>{
  for(const s of cars){
    const c=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    const bm=s.id==='kaiser_3r',p=profile[s.id];
    assert.equal(c.parts==='kaiserCab',bm);
    assert.equal(c.cage==='bm278',bm);
    assert.equal(p.wheelCut==='bm278',bm);
    if(!bm)continue;
    assert.equal(c.speedo,0);
    assert.equal(c.cluster,true);
    assert.equal(p.wheel[0],175);
    assert.equal(p.gauges.length,8);
    assert.equal(p.gauges[0][1],0);
    for(const [j,[,x,y,r]] of p.gauges.entries()){
      for(const [,u,w,b] of p.gauges.slice(j+1))
        assert.ok(Math.hypot(x-u,y-w)>r+b+5,'overlapping bezels');
    }
    assert.ok(c.hbAt[1][1]<c.leverAt[1][1]);
  }
});

test('E30 clocking, senders and instrument stops agree with the printed scales',()=>{
  const [tach,small,read,faces]=new Function('clamp','smooth',section('function bmAngle278(','function bmPrint278(')+
    'return [bmAngle278,bmSmall278,bmRead278,bmAux278]')((x,a,b)=>Math.min(b,Math.max(a,x)),(a,b,v)=>v>=b?1:0);
  assert.deepEqual(faces.map(v=>v[0]),profile.kaiser_3r.gauges.slice(1).map(v=>v[0]));
  assert.equal(tach(-15),tach(0));
  assert.equal(tach(9400),tach(9000));
  assert.equal(tach(4000),Math.PI);
  assert.ok(tach(8000)>0&&tach(8500)<0);
  for(let i=1;i<=90;i++)assert.ok(tach(i*100)<tach((i-1)*100));
  assert.ok(tach(4000)-tach(5000)>tach(0)-tach(4000));
  const bone=()=>({rotation:{z:0}}),d={bm278:{value:{set(...v){this.state=v}}}};
  const I={tach:bone(),boost:bone(),g35:faces.slice(1).map(([dial])=>({dial,bone:bone()}))};
  const angles=()=>[I.boost,...I.g35.map(g=>g.bone)].map(b=>b.rotation.z);
  read(I,d,8100,80,{oilP:4,oilT:100,diffT:80,fuelPressure:2.5,volts:12,fuelFraction:.5},1);
  assert.equal(I.tach.rotation.z,tach(8100));
  assert.deepEqual(angles(),Array(7).fill(0));
  read(I,d,8300,106,{oilP:0,volts:0,fuelPressure:0,fuelFraction:0},1);
  assert.deepEqual(d.bm278.value.state,[8300,106,0,0]);
  for(const i of [0,3,5,6])assert.equal(angles()[i],small(0,0,1));
  read(I,d,0,20,{},1);
  assert.ok(angles().every(Number.isFinite));
  assert.deepEqual(d.bm278.value.state,[0,20,0,11.7]);
});

test('Kaiser S14 leans right 30 degrees and pairs cylinders 1/4 and 2/3',()=>{
  const {d,sink,faces}=worksAssembly('kaiser_3r'),head=faces['cylinder head'];
  const centre=(ring,i)=>v.mul(ring.map(q=>q[i]).reduce(v.add),1/ring.length);
  const axis=v.sub(centre(head.slice(-8),3),centre(head.slice(0,8),0));
  assert.ok(Math.abs(Math.atan2(-axis[0],axis[1])-Math.PI/6)<1e-7);
  assert.ok(Math.abs(axis[2])<1e-7);
  cast(sink,d,true);
  const paths=name=>d.flow111.filter(p=>p.tag===name).map(p=>p.path);
  const intake=paths('intake runner'),exhaust=paths('primary'),legs=paths('secondary');
  assert.equal(legs.length,2);
  for(const [ports,end] of [[intake,-1],[exhaust,0]]){
    assert.equal(ports.length,4);
    ports.forEach((p,i)=>assert.ok(Math.abs(p.at(end)[2]-d.zc-(1.5-i)*.1)<1e-7));
  }
  assert.deepEqual(exhaust.map(p=>p.at(-1)),[legs[0][0],legs[1][0],legs[1][0],legs[0][0]]);
  assert.deepEqual(legs.map(p=>p.at(-1)),d.E.ex);
});

test('Kaiser five-speed and rear axle flanges meet the prop and both half-shafts',()=>{
  const {d,faces}=worksAssembly('kaiser_3r');
  assert.equal(d.gears,5);
  assert.equal(d.shafts.length,1);
  assert.equal(d.drive.f,undefined);
  const [shaft]=d.shafts;
  assert.deepEqual(shaft.a,[0,d.y,d.end]);
  assert.deepEqual(shaft.b,d.drive.r.nose);
  assert.ok(Math.abs(d.input-d.end-.539)<1e-7);
  const diff=faces['rear final drive'].flat();
  for(const [i,target] of [[2,shaft.b],[0,[-d.drive.r.x,d.axleY,d.R]],[0,[d.drive.r.x,d.axleY,d.R]]]){
    const ring=diff.filter(p=>Math.abs(p[i]-target[i])<1e-7);
    assert.ok(ring.length>=12);
    assert.ok(v.len(v.sub(v.mul(ring.reduce(v.add),1/ring.length),target))<1e-6);
  }
});

test('Kaiser stock twin side pipes match the submersion socket and flame outlets ahead of the right rear tyre',()=>{
  const {d,s,sink}=worksAssembly('kaiser_3r');
  const {tips,route,gas}=new Function('cv3','ckCyl','ex43Geo','GAControls113','WORKS110','ex36Of',
    section('const GAS111 =','const ENG_LAY =')+section('function sweep111(','const motor113=')+
    section('function case267(','// RNN14, J5 NME.')+
    section('function ex36Frame(','function ex36Of(')+section('const EX36_FIN =','function ex36Can(')+
    'return {tips:ex36Tips,route:exhaust111,gas:GAS111};')(v,()=>{},()=>null,control,{},()=>({}));
  const D={gb107:s.id,sail276:true,exhaust:{twin:.077}},out={works110:d,rear:[]};
  const saved=sink.tag;
  const ex=tips({D,S:s,body:sink,pipes:[.553,.476],axles:[[d.F],[d.R]]});
  assert.equal(sink.tag,saved);
  assert.equal(ex.X.exit,'side');
  assert.ok(Math.abs(ex.X.rT-.028)<1e-9);
  assert.equal(ex.fl.length,2);
  assert.equal(ex.tips.length,2);
  assert.deepEqual(ex.dir,[-.96,0,-.28]);
  const [,dz,h]=gas[s.id];
  assert.deepEqual(ex.tips[0],[-.819,h,d.R+dz]);
  assert.ok(Math.abs(ex.tips[0][2]-ex.tips[1][2]-D.exhaust.twin)<1e-8);
  for(const [i,t] of ex.tips.entries()){
    assert.deepEqual(ex.fl[i],[t,ex.dir,i]);
    assert.ok(t[0]<-.8&&t[1]>.15&&t[2]>d.R+.5);
    assert.ok(v.len(v.sub(v.madd(ex.side.pair[i],ex.dir,.176),t))<1e-8);
  }
  route(sink,out,ex,s,d.R-1);
  const {ends,runs,boxes}=out.exhaust;
  assert.equal(boxes.length,2);
  assert.ok(boxes[0][1]<boxes[1][0]);
  assert.deepEqual(ends,ex.side.pair);
  const split=runs.findIndex(r=>v.len(v.sub(r[0],d.E.ex[1]))<1e-8);
  assert.ok(split>0);
  const lanes=[runs.slice(0,split),runs.slice(split)];
  for(const [i,lane] of lanes.entries()){
    assert.deepEqual(lane[0][0],d.E.ex[i]);
    assert.deepEqual(lane.at(-1)[1],ends[i]);
    for(const run of lane){
      assert.ok(Math.abs(run.r-.028)<1e-9);
      for(const [x,y,z] of run)assert.ok(x<-.12&&y>.13&&z>d.R+.54);
      assert.ok(run[1][2]<=run[0][2]+1e-7);
    }
  }
  for(const p of lanes[0].flat())for(const q of lanes[1].flat())assert.ok(v.len(v.sub(p,q))>.056);
});

test('Kaiser rear-exit option keeps two distinct legs below the prop and rear joints',()=>{
  const {d,s,sink}=worksAssembly('kaiser_3r');
  const route=new Function('cv3','ckCyl','ex43Geo',section('function sweep111(','const motor113=')+
    section('function case267(','// RNN14, J5 NME.')+'return exhaust111;')(v,()=>{},()=>null);
  const out={works110:d,rear:[]},tips=[.553,.476].map(x=>[x,.227,d.R-.989]);
  route(sink,out,{tips,X:{r:.038,rT:.028}},s,d.R-1);
  const {ends,runs,boxes}=out.exhaust;
  assert.equal(boxes.length,3);
  assert.ok(boxes[1][1]<boxes[2][0]);
  assert.ok(runs.every(r=>r.r===.028));
  const split=runs.findIndex(r=>v.len(v.sub(r[0],d.E.ex[1]))<1e-8);
  assert.ok(split>0);
  const lanes=[runs.slice(0,split),runs.slice(split)];
  for(const [i,lane] of lanes.entries()){
    assert.deepEqual(lane[0][0],d.E.ex[i]);
    assert.deepEqual(lane.at(-1)[1],ends[1-i]);
    for(const [x,y,z] of lane.flat()){
      if(Math.abs(x)<.07)assert.ok(y+.028<d.axleY-.044);
      if(Math.abs(z-d.R)<.075)assert.ok(y+.028<d.axleY-.048);
    }
  }
  for(const p of lanes[0].flat())for(const q of lanes[1].flat())assert.ok(v.len(v.sub(p,q))>.056);
});

test('Kaiser front L-arms and both legs of each semi-trailing arm retain the beam pickups at bump and droop',()=>{
  const [station,build]=new Function(section('function bmStation279(','function rsStation275(')+
    'return [bmStation279,bmLinks279];')();
  const point=(...xyz)=>xyz,along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false])for(const dy of [-.039,0,.046]){
    const links=[],{x,xo,y,a,b,t,H,dz}=station(front);
    const hub=(x,y,z)=>[.75-x,.31+y+dy,z];
    build({front,i:front?0:2,z:0,qn:hub,q:hub,qb:point,along,mix:v.lerp,C:{},
      seat:[.6,.47+dy,0],sc:[.62,.33+dy,0],top:[t,H,dz],LBJ:hub(.12,-.14,0),
      damper:(p,q)=>links.push({a:p,b:q,name:'damper'}),spring(){},
      tube(a,b,r,k,opts){links.push({a,b,r,name:opts.bm279});}});
    const named=name=>links.filter(l=>l.name===name);
    assert.deepEqual(named(front?'lower arm':'inner trailing arm')[0].a,[x,y,a]);
    assert.deepEqual(named(front?'adjustable stay':'outer trailing arm')[0].a,[xo,y,b]);
    assert.equal(named('brake hose').length,2);
    if(!front){
      assert.ok(b>a&&a>0&&xo>x);
      assert.deepEqual(named('damper')[0].b,[t,H-.05,dz]);
      assert.deepEqual(named('damper')[0].a,hub(.167,-.054,-.098));
    }
    assert.ok(links.every(({a,b})=>v.len(v.sub(a,b))>.001));
  }
});

for(const [car,bay] of [['Hiryu',{bg287:true}],['Ronin',{n283:true}],['Kaiser',{bm279:true}],['Esker',{kit293:true}]])
test(car+' axle inspection excludes the prop and restores both moving draw lists',()=>{
  const prepare=new Function('b','m',section(' const axleIndices=', ' let detailCount=Infinity')+
    'return axleIndices;');
  function gear(){
    const array=new Uint16Array([0,1,2,3,4,5,6,7,8,9,10,11]);
    const geometry={index:{array},attributes:{position:{getZ:i=>i<6?1:-1}},
      setDrawRange(start,n){this.visible=Array.from(array.slice(start,start+n));}};
    const P=[{},{prop110:true},{spin:'prop'},{}].map((p,i)=>({...p,o:3*i,nv:3}));
    return {mesh:{geometry},P,nv:array.length};
  }
  const m={mech:gear(),motion169:gear()};
  const selectors=prepare(bay,m);
  assert.equal(selectors.length,2);
  for(const [key,expected] of [['rear',[9,10,11]],['front',[0,1,2]],['drive',[0,1,2,3,4,5,6,7,8,9,10,11]]]){
    selectors.forEach(select=>select(key));
    for(const part of Object.values(m))assert.deepEqual(part.mesh.geometry.visible,expected);
  }
});

const nme282=new Function('clamp',section('function nAngle282(', 'function nPrint282(')
  +'\nreturn {tach:nAngle282,boost:nBoost282,read:nRead282,labels:nLegends282};')((x,a,b)=>Math.min(b,Math.max(a,x)));

test('J5 NME pairs a clocked Stack and boost gauge with the seven switch positions',()=>{
  const p=profile.ronin_tx;
  assert.deepEqual(p.gauges.map(g=>g[0]),[1,2]);
  const [tach,boost]=p.gauges;
  assert.equal(tach[1],0);
  assert.ok(boost[1]+boost[3]<-tach[3]);
  assert.equal(p.wheelCut,'nme282');
  assert.deepEqual(nme282.labels.slice(0,7),['INNER','OUTER','LOWER','REAR FOG','HAZARD','BLOWER','RAD FAN']);
  assert.equal(control.ronin_tx.shift[1][1],344);
  assert.equal(control.ronin_tx.brake[0][0],control.ronin_tx.brake[1][0]);
  assert.ok(cars.every(s=>(profile[s.id].wheelCut==='nme282')===(s.id==='ronin_tx')));
});

test('Ronin needles follow the printed stops and share the replay and stage response',()=>{
  const {tach,boost,read}=nme282;
  const I={tach:{rotation:{z:0}},boost:{rotation:{z:0}}};
  let state;
  const d={n282:{value:{set:(...v)=>state=v}}};
  assert.equal(tach(0),tach(2500));
  assert.equal(tach(8750),tach(9200));
  assert.ok(tach(7000)>0&&tach(8000)<0);
  assert.equal(boost(2),boost(3));
  assert.equal(boost(-1),boost(-2));
  read(I,d,5000,.7,86,5.6,.64,13.7,1);
  assert.deepEqual(state,[5000,86,5.6,.64]);
  assert.ok(Math.abs(I.tach.rotation.z*180/Math.PI-112.25)<1e-9);
  assert.equal(I.boost.rotation.z,boost(1.19));
  read(I,null,6000,1,106,0,0,0,.5);
  assert.ok(Math.abs(I.tach.rotation.z-tach(5500))<1e-8);
  assert.deepEqual(state,[5000,86,5.6,.64]);
  read(I,d,1500,.25,90,4,.75,11.6,1);
  assert.deepEqual(state,[1500,90,4,-1.75]);
  read(I,d,1500,.25,90,4,0,13.7,1);
  assert.deepEqual(state,[1500,90,4,0]);
  read(I,d,0,0,0,0,0,11.6,1);
  assert.deepEqual(state,[0,0,0,-1]);
  assert.ok(Math.abs(I.boost.rotation.z-boost(0))<1e-12);
});

test('Ronin Group A induction and exhaust share the SR20 ports and turbo centres',()=>{
  const {d,faces,sink}=worksAssembly('ronin_tx');
  assert.equal(d.axis,'x');
  assert.equal(d.ic,'top');
  assert.equal(d.restrictorMM,38);
  const [[x,y,z]]=d.coolers;
  assert.ok(x>d.xc&&Math.abs(z-d.zc)<.1);
  assert.ok(faces['cam cover'].flat().every(p=>p[1]<y-.04));
  cast(sink,d,true);
  const paths=name=>d.flow111.filter(q=>q.tag===name).map(q=>q.path);
  const [air]=paths('air duct'),[inlet]=paths('induction hose'),[charge]=paths('charge pipe');
  assert.ok(air[0][0]>d.end);
  assert.deepEqual(air.at(-1),inlet[0]);
  assert.deepEqual(inlet.at(-1),charge[0]);
  assert.deepEqual(charge.at(-1),[x-.204,y,d.F+.249]);
  const [returnPipe]=paths('charge hose'),[outlet]=paths('turbine outlet');
  assert.ok(returnPipe[0][0]>x&&returnPipe[0][2]<z);
  assert.deepEqual(outlet.at(-1),d.E.ex[0]);
  for(const [name,end] of [['individual throttle',-1],['primary',0]]){
    const ports=paths(name);
    assert.equal(ports.length,4);
    ports.forEach((path,i)=>{
      assert.ok(Math.abs(path.at(end)[0]-d.xc-(i-1.5)*.097)<1e-7);
      if(end===0)assert.deepEqual(path.at(-1),outlet[0]);
      else assert.ok(path[0][2]<d.F);
    });
  }
});

test('Ronin six-speed, transfer, two prop flanges and four inner CVs meet their castings',()=>{
  const {d,faces}=worksAssembly('ronin_tx');
  assert.equal(d.gears,6);
  assert.equal(d.shafts.length,1);
  const [shaft]=d.shafts;
  assert.deepEqual(shaft.b,d.drive.r.nose);
  assert.ok(shaft.a[2]>shaft.zm&&shaft.zm>shaft.b[2]);
  const flange=(name,i,target)=>{
    const ring=faces[name].flat().filter(p=>Math.abs(p[i]-target[i])<1e-7);
    assert.ok(ring.length>=12,name);
    assert.ok(v.len(v.sub(v.mul(ring.reduce(v.add),1/ring.length),target))<1e-6,name);
  };
  flange('bellhousing',0,[d.input,d.y,d.zc]);
  flange('gearbox casing',0,[d.end,d.y,d.zc]);
  flange('centre differential',2,shaft.a);
  flange('rear final drive',2,shaft.b);
  for(const [name,p] of [['front final drive',d.drive.f],['rear final drive',d.drive.r]]){
    for(const sd of [-1,1])flange(name,0,[sd*p.x,p.y,p.z]);
  }
});

test('Ronin downpipe passes below the front axle and above the rear CV to a transverse silencer',()=>{
  const {d,s,sink}=worksAssembly('ronin_tx');
  const route=new Function('cv3','ckCyl','ex43Geo',section('function sweep111(','const motor113=')+
    'return exhaust111;')(v,()=>{},()=>null);
  const out={works110:d,rear:[]},tips=[[-.469,.235,d.R-.715]];
  route(sink,out,{tips,X:{r:.035,rT:.04}},s,d.R-.64);
  const {ends,runs,boxes}=out.exhaust;
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  assert.equal(boxes.length,1);
  const [[x0,x1,y0,y1,z0,z1]]=boxes;
  assert.ok(x1<0&&x1-x0>z0-z1&&z0<d.R-.3&&y1<.411&&y0>.26);
  for(const r of runs)for(const [x,y,z] of r){
    assert.ok(x+r.r<-.039);
    if(Math.abs(z-d.F)<.115)assert.ok(y+r.r<d.axleY-.048);
    if(Math.abs(z-d.R)<.09)assert.ok(y-r.r>d.axleY+.075);
  }
});

test('Ronin front arms, rear links and folded guards follow each upright through suspension travel',()=>{
  const [station,build]=new Function(section('function nStation283(','// E30 chassis. The fixed tabs')+
    'return [nStation283,nLinks283];')();
  const along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false])for(const dy of [-.039,0,.046]){
    const links=[],{x,y,a,b,t,H,dz}=station(front);
    const hub=(u,h,z)=>[(front?.7225:.7175)-u,.31+h+dy,z];
    build({front,i:front?0:2,z:0,qn:hub,q:hub,qb:(...p)=>p,along,mix:v.lerp,C:{},hw:{d:front?.295:.28},
      seat:[.6,.47+dy,0],sc:[.62,.33+dy,0],top:[t,H,dz],LBJ:hub(.12,-.14,0),
      tube(a,b,r,k,opts){links.push({a,b,...opts});}});
    const named=k=>links.filter(l=>l.n283===k);
    const [fore]=named(front?'transverse arm':'forward lateral link'),[aft]=named(front?'rear stay':'rear lateral link');
    assert.deepEqual(fore.a,[x,y,a]);
    assert.deepEqual(aft.a,[x,y,b]);
    assert.equal(named('piston housing').length,4);
    assert.equal(named('strut clevis').length,2);
    assert.equal(named('brake hose').length,2);
    assert.ok(links.every(p=>v.len(v.sub(p.a,p.b))>0));
    if(front)assert.deepEqual(fore.b,hub(.12,-.14,0));
    else{
      const [rod]=named('radius rod'),guard=named('link guard');
      assert.deepEqual(rod.a,fore.b);
      assert.deepEqual(rod.b,[.518,.212,.515]);
      assert.equal(guard.length,3);
      for(let i=1;i<3;i++){
        assert.deepEqual(guard[i].a,guard[i-1].b);
        assert.equal(guard[i].dy,guard[i-1].endDy);
      }
      assert.deepEqual(guard.at(-1).b,v.lerp(v.lerp(fore.a,aft.a,.5),v.lerp(fore.b,aft.b,.5),.99));
    }
  }
});

const bg286=new Function('clamp',section('const bgFaces286=', 'function bgPrint286(')
  +'\nreturn {faces:bgFaces286,angle:bgAngle286,read:bgRead286};')((x,a,b)=>Math.min(b,Math.max(a,x)));

test('Only Hiryu uses the BG six-gauge panel and upright hydraulic handbrake',()=>{
  for(const s of cars){
    const c=fit(s,{track:s.track,ribs:[{r:1.32,z:0}],aero:[]}).cockpit;
    const bg=s.id==='hiryu_18t',p=profile[s.id];
    assert.equal(c.parts==='hiryuCab',bg);
    assert.equal(c.cage==='bg286',bg);
    assert.equal(p.wheelCut==='bg286',bg);
    if(!bg)continue;
    assert.ok(c.cluster&&c.trip);
    assert.equal(p.gauges.length,6);
    assert.equal(p.gauges.length,bg286.faces.length);
    assert.ok(p.gauges[0][1]<0&&p.gauges[1][1]>0);
    for(const [i,[,x,y,r]] of p.gauges.entries())
      for(const [,a,b,d] of p.gauges.slice(i+1))
        assert.ok(Math.hypot(a-x,b-y)>r+d+9,'gauge bezels overlap');
    const [base,grip]=c.hbAt;
    assert.ok(grip[1]-base[1]>.31&&grip[1]>c.leverAt[1][1]);
    assert.ok(grip[0]<c.leverAt[1][0]-.05);
  }
});

test('BG needles follow the same stops as the artwork and accept independent telemetry',()=>{
  const bone=()=>({rotation:{z:0}});
  const I={tach:bone(),boost:bone(),g35:Array.from({length:4},()=>({bone:bone()}))};
  const values=()=>[I.tach,I.boost,...I.g35.map(g=>g.bone)].map(b=>b.rotation.z);
  let lamps;
  const dash={n282:{value:{set:(...u)=>lamps=u}}};
  const {angle,read,faces}=bg286;
  for(const [i,[,,,lo,hi]] of faces.entries()){
    assert.equal(angle(i,lo),angle(i,lo-100));
    assert.equal(angle(i,hi),angle(i,hi+100));
    assert.ok(angle(i,lo)>angle(i,hi));
    assert.equal(angle(i,(lo+hi)/2),0);
  }
  read(I,dash,7100,1,106,116,.5,3.2,1);
  const a=values();
  for(const [i,v] of [7100,1.55,106,116,.5,3.2].entries())assert.equal(a[i],angle(i,v));
  assert.deepEqual(lamps.slice(0,3),[7100,106,.5]);
  read(I,null,5100,0,80,98,4,3.2,.5);
  assert.ok(Math.abs(values()[0]-angle(0,6100))<1e-9);
  assert.deepEqual(lamps.slice(0,3),[7100,106,.5]);
  read(I,dash,0,0,undefined,undefined,undefined,undefined,1);
  assert.ok(values().every(Number.isFinite));
  assert.equal(values()[4],angle(4,0));
  assert.equal(values()[5],angle(5,0));
});

test('FIA A-5473 Heigo cage has 38 mm tubes, two stays, a diagonal and paired shoulder anchors',()=>{
  const noop=()=>{},rails=[],anchors=[];
  const build=new Function('cv3','ckCyl','ckBox','ckPrism','rearStraps266',
    section('function bgCage286(', '// RNN14, J5 NME. The Stack')+'return bgCage286;')
    (v,noop,noop,noop,(_c,_r,side)=>anchors.push(side));
  build({begin:noop,end:noop,quad:noop},{},([x,y,z],s)=>[s*x,y,z],
    (a,b,r)=>rails.push([a,b,r]),8,{},true,{1:{aTop:[.517,1.294,.146]},'-1':{aTop:[.517,1.294,.146]}});
  assert.deepEqual(anchors,[-1,1]);
  for(const [a,b,r] of rails){
    assert.equal(r,.019);
    assert.ok(v.len(v.sub(a,b))>.03);
  }
  const rear=rails.filter(([a,b])=>a[1]>1.25&&b[2]<-1.2);
  assert.equal(rear.length,3);
  assert.equal(rear.filter(([a,b])=>a[0]*b[0]<0).length,1);
});

// Round 287. Mazda BG8Z and A-5473 competition options.
test('Hiryu Group A induction and exhaust share the BPD ports and turbo centres',()=>{
  const {d,faces,sink}=worksAssembly('hiryu_18t');
  assert.equal(d.axis,'x');
  assert.equal(d.ic,'front');
  assert.equal(d.restrictorMM,38);
  const [[x,y,z]]=d.coolers;
  assert.deepEqual([x,y,z],[.032,.353,d.F+.649]);
  assert.ok(faces['cam cover'].flat().every(p=>p[2]<z-.2));
  cast(sink,d,true);
  const paths=name=>d.flow111.filter(q=>q.tag===name).map(q=>q.path);
  const [air]=paths('air duct'),[inlet]=paths('induction hose'),[charge]=paths('charge pipe');
  assert.ok(air[0][0]>d.end);
  assert.deepEqual(air.at(-1),inlet[0]);
  assert.deepEqual(inlet.at(-1),charge[0]);
  assert.deepEqual(charge.at(-1),[-.257,.359,z]);
  const [returnPipe]=paths('charge hose'),[outlet]=paths('turbine outlet');
  assert.deepEqual(returnPipe[0],[.321,.357,z]);
  assert.ok(returnPipe.some(([u,h])=>u>d.input&&h>d.E.gb.top));
  assert.ok(returnPipe.at(-1)[2]<d.F);
  assert.deepEqual(outlet.at(-1),d.E.ex[0]);
  for(const [name,end] of [['intake runner',-1],['primary',0]]){
    const ports=paths(name);
    assert.equal(ports.length,4);
    ports.forEach((path,i)=>{
      assert.ok(Math.abs(path.at(end)[0]-d.xc-(i-1.5)*.09)<1e-7);
      if(end===0)assert.deepEqual(path.at(-1),outlet[0]);
      else assert.ok(path[0][2]<d.F);
    });
  }
});

test('Hiryu six-speed, transfer, two prop flanges and four inner CVs meet their castings',()=>{
  const {d,faces}=worksAssembly('hiryu_18t');
  assert.equal(d.gears,6);
  assert.equal(d.shafts.length,1);
  const [shaft]=d.shafts;
  assert.deepEqual(shaft.b,d.drive.r.nose);
  assert.ok(shaft.a[2]>shaft.zm&&shaft.zm>shaft.b[2]);
  const flange=(name,i,target)=>{
    const ring=faces[name].flat().filter(p=>Math.abs(p[i]-target[i])<1e-7);
    assert.ok(ring.length>=12,name);
    assert.ok(v.len(v.sub(v.mul(ring.reduce(v.add),1/ring.length),target))<1e-6,name);
  };
  flange('bellhousing',0,[d.input,d.y,d.zc]);
  flange('gearbox casing',0,[d.end,d.y,d.zc]);
  flange('centre differential',2,shaft.a);
  flange('rear final drive',2,shaft.b);
  for(const [name,p] of [['front final drive',d.drive.f],['rear final drive',d.drive.r]]){
    for(const sd of [-1,1])flange(name,0,[sd*p.x,p.y,p.z]);
  }
});

test('Hiryu downpipe passes below the front axle and above the rear CV to a longitudinal silencer',()=>{
  const {d,s,sink}=worksAssembly('hiryu_18t');
  const route=new Function('cv3','ckCyl','ex43Geo',section('function sweep111(','const motor113=')+
    'return exhaust111;')(v,()=>{},()=>null);
  const out={works110:d,rear:[]},tips=[[-.392,.212,d.R-.735]];
  route(sink,out,{tips,X:{r:.035,rT:.04}},s,d.R-.675);
  const {ends,runs,boxes}=out.exhaust;
  assert.deepEqual(runs[0][0],d.E.ex[0]);
  assert.deepEqual(runs.at(-1)[1],ends[0]);
  assert.equal(boxes.length,1);
  const [[x0,x1,y0,y1,z0,z1]]=boxes;
  assert.ok(x1<0&&x1-x0<z0-z1&&z0<d.R-.25&&y1<.399&&y0>.199);
  for(const r of runs)for(const [x,y,z] of r){
    assert.ok(x+r.r<-.039);
    if(Math.abs(z-d.F)<.115)assert.ok(y+r.r<d.axleY-.048);
    if(Math.abs(z-d.R)<.09)assert.ok(y-r.r>d.axleY+.075);
  }
});

test('Hiryu front arms, rear links and brake hoses follow each upright through suspension travel',()=>{
  const [station,build]=new Function(section('function bgStation287(','// A-5427, 03/03 VO and 09/09 VO.')+
    'return [bgStation287,bgLinks287];')();
  const along=(a,b,r)=>v.madd(a,v.norm(v.sub(b,a)),r);
  for(const front of [true,false])for(const dy of [-.039,0,.046]){
    const links=[],{x,y,a,b,t,H,dz}=station(front);
    const hub=(u,h,z)=>[(front?.7225:.7175)-u,.31+h+dy,z];
    build({front,i:front?0:2,z:0,qn:hub,q:hub,qb:(...p)=>p,along,mix:v.lerp,C:{},hw:{d:front?.295:.28},
      seat:[.6,.47+dy,0],sc:[.62,.33+dy,0],top:[t,H,dz],LBJ:hub(.12,-.14,0),
      tube(a,b,r,k,opts){links.push({a,b,...opts});}});
    const named=k=>links.filter(l=>l.bg287===k);
    const [fore]=named(front?'front arm':'front lateral'),[aft]=named(front?'rear arm':'toe link');
    assert.deepEqual(fore.a,[x,y,a]);
    assert.deepEqual(aft.a,[x,y,b]);
    assert.equal(named('piston housing').length,4);
    assert.equal(named('strut clevis').length,2);
    assert.equal(named('brake hose').length,2);
    assert.ok(links.every(p=>v.len(v.sub(p.a,p.b))>0));
    if(front)assert.deepEqual(fore.b,hub(.12,-.14,0));
    else{
      const [rod]=named('trailing rod');
      assert.deepEqual(rod.a,fore.b);
      assert.deepEqual(rod.b,[.536,.21,.471]);
      assert.equal(named('rod end').length,6);
      assert.equal(named('damper canister').length,1);
    }
  }
});
