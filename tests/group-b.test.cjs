'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const source=(a,b)=>{
  const first=html.indexOf(a), end=html.indexOf(b,first+1);
  assert.ok(first>=0 && end>first,a);
  return html.slice(first,end);
};
const cars=new Function(source('<script id="sr86core">','</script>').slice('<script id="sr86core">'.length)+'\nreturn CARS;')();
const {profiles,fit,driver}=new Function(source('const GB107 = {','// Cabin fittings are built')+
  'return {profiles:GB107,fit:groupB107,driver:worksDriver107};')();
const refs=require('../src/round107/sources.json');
const factory=cars.filter(s=>s.cls==='B');

test('Group B profiles cover exactly the eight factory entries and cite each view',()=>{
  assert.deepEqual(Object.keys(profiles).sort(),factory.map(s=>s.id).sort());
  assert.equal(refs.length,factory.length);
  for(const s of factory){
    const ref=refs.find(o=>o.id===s.id);
    assert.ok(ref?.car,s.id);
    for(const key of ['drawing','dimensions','cockpit','front','side','rear','gallery'])
      assert.equal(new URL(ref[key]).protocol,'https:',s.id+' '+key);
  }
});

test('Body revisions leave the source loft, wheel centres and other classes alone',()=>{
  const base=Object.freeze({
    ribs:Object.freeze([2,1,0,-1,-2].map(z=>Object.freeze({z,ws:1.6,wb:1.62,...(z===0?{r:1.29,rc:0.02,wr:1.24}:{dc:0.01})}))),
    lamps:Object.freeze({rear:Object.freeze(['pair',0.65,0.28,0.12])}),
    aero:Object.freeze([['hoodVents',{}],['roofLip',{}]]),track:Object.freeze([1.42,1.44])
  });
  const original=JSON.stringify(base);
  for(const s of cars){
    const X=fit(s,base);
    if(s.cls!=='B'){assert.equal(X,base);continue;}
    assert.deepEqual(X,fit(s,base));
    assert.equal(X.aero.filter(([k])=>k==='worksBody107').length,1);
    assert.deepEqual(X.track,base.track);
    assert.ok(Math.abs(2*Math.max(...X.flareHW)-s.width)<1e-6);
    assert.ok(X.ribs.every((r,i)=>i===0||r.z<X.ribs[i-1].z));
    assert.ok(Math.abs(X.ribs[2].r+X.ribs[2].rc-1.31)<1e-6);
    assert.deepEqual(X.cockpit.gauges.map(q=>q.bone),[2,3]);
  }
  assert.equal(JSON.stringify(base),original);
});

test('Each instrument pack has its own layout, readable dial spacing and crew wheel',()=>{
  const layouts=new Set(), defaults=Object.freeze({wheel:Object.freeze({r:0.175,t:0.0155,dish:0.085})});
  for(const s of factory){
    const {gauges,speedo,bezel=5}=profiles[s.id], crew=driver(s,defaults);
    assert.notEqual(crew.wheel,defaults.wheel);
    assert.equal(crew.wheel.t,defaults.wheel.t);
    assert.ok(crew.wheel.r>=0.165 && crew.wheel.r<=0.19);
    layouts.add(JSON.stringify(gauges));
    assert.equal(gauges[0][0],1);
    assert.equal(gauges[1][0],speedo?12:s.boost==='na'?3:2,s.id);
    if(speedo) assert.equal(speedo,300);
    for(const [i,[dial,x,y,r]] of gauges.entries()){
      if(i>1)assert.ok([3,9,10,11].includes(dial) || (s.id==='corbeau_maxi'&&[14,20,21,22].includes(dial)) || (s.id==='halberd_x4'&&[14,20,21].includes(dial)) || (s.id==='petrel_m4' && [20,21].includes(dial)) || (['vespera_sc','bantam_6x'].includes(s.id) && dial===20) || (s.id==='ardent_5t' && [14,15].includes(dial)),s.id);
      for(const [,u,v,t] of gauges.slice(i+1)) assert.ok(Math.hypot(x-u,y-v)>=r+t+2*bezel,s.id);
    }
  }
  assert.equal(layouts.size,factory.length);
});

test('S1 E2 clock centres clear the bezel rims, shelf and bottom rail',()=>{
  const p=profiles.ardent_5t;
  const look=driver({cls:'B',id:'ardent_5t'},{wheel:{}});
  assert.equal(look.wheel.works,'s1');
  assert.equal(look.wheel.mark,false);
  assert.equal(look.colors.belt,'#db1227');
  const centers=Object.fromEntries(p.gauges.map(([dial,x,y,r])=>[dial,{x,y,r}]));
  assert.deepEqual(Object.keys(centers).map(Number),[1,2,3,9,10,11,14,15]);
  assert.ok(centers[14].x>centers[3].x&&centers[3].x>centers[1].x);
  assert.ok(centers[1].r>centers[14].r);
  assert.equal(centers[10].x,centers[2].x);
  for(const {x,y,r} of Object.values(centers)){
    assert.ok(x-r-5>=p.brow[0]&&x+r+5<=p.brow[1]);
    assert.ok(y-r-5>=15&&y+r+5<=142);
  }
});

test('S1 E2 dial UVs and the six auxiliary movements use the same scales',()=>{
  const {faces,uv,read}=new Function(source('const AR_FACES221=', 'function arPrint221(')+
    'return {faces:AR_FACES221,uv:arUV221,read:arReading221}')();
  const tiles=new Set();
  for(const [dial,x,y,r] of profiles.ardent_5t.gauges){
    const f=faces[dial], at=uv(f,[x,y,0],2*r,2*r,1);
    tiles.add(f[0]);
    const [u,v,ink]=at([x,y,0]);
    assert.equal(ink,56);
    assert.equal(u,(f[0]+.5)/8);
    assert.equal(v,.75);
    assert.ok(at([x+r,y-r,0])[0]>f[0]/8&&at([x-r,y+r,0])[0]<(f[0]+1)/8);
    assert.ok(at([x,y-r,0])[1]<v&&at([x,y+r,0])[1]>v);
  }
  assert.equal(tiles.size,8);
  const s={speed:100,oilP:5,oilT:100,water:85,volts:12,Tiat:60};
  for(const [dial] of profiles.ardent_5t.gauges.slice(2))assert.equal(read(dial,s),.5);
  assert.equal(read(14,{speed:200}),1);
  assert.equal(read(3,{oilP:0}),0);
  assert.equal(read(15,{Tiat:0}),0);
});

test('037 has two driver dials and two lower console instruments on the left-hand-drive shell',()=>{
  const s=factory.find(c=>c.id==='vespera_sc'), p=profiles[s.id];
  const look=driver(s,{wheel:{}});
  assert.equal(look.wheel.works,'ve037');
  assert.equal(look.wheel.mark,false);
  assert.equal(look.colors.belt,'#de1028');
  assert.deepEqual(p.gauges.map(q=>q[0]),[1,2,11,20]);
  const [tach,boost,volts,fuel]=p.gauges;
  assert.ok(tach[3]>boost[3]&&tach[1]-58>boost[1]+boost[3]+5);
  assert.ok(tach[2]-58>34&&tach[2]+58<=155);
  assert.ok(boost[1]-boost[3]-5>=p.brow[0]);
  assert.ok(volts[2]===fuel[2]&&volts[2]>200);
  assert.ok(370+volts[1]>0&&370+fuel[1]<0);
});

test('037 instrument print cells, voltage endpoints and fuel window follow the live pivots',()=>{
  const {faces,uv,aux}=new Function(source('function arUV221(', 'function arPrint221(')+
    source('const VE_FACES225=', 'function vePrint225(')+
    'return {faces:VE_FACES225,uv:arUV221,aux:veAux225}')();
  const cells=new Set();
  for(const [id,x,y,r] of profiles.vespera_sc.gauges){
    const at=uv(faces[id],[x,y,0],2*r,2*r,1,58);
    const [u,v,ink]=at([x,y,0]);
    assert.equal(ink,58);assert.equal(v,.75);
    assert.equal(u,(faces[id][0]+.5)/8);
    assert.ok(at([x+r,y,0])[0]<u&&at([x-r,y,0])[0]>u);
    cells.add(u);
  }
  assert.equal(cells.size,4);
  assert.ok(aux(11,10)>aux(11,13)&&aux(11,13)>aux(11,16));
  assert.ok(Math.abs(aux(11,13)-Math.PI/2)<1e-9);
  assert.equal(aux(11,8),aux(11,10));
  assert.equal(aux(11,17),aux(11,16));
  assert.equal(aux(20,0,.5),0);
  assert.equal(aux(20,0,-1),1.04);assert.equal(aux(20,0,2),-1.04);
  assert.equal(aux(20),aux(20,0,.75));
});

test('037 tach hood joins the rolled lip with opposite inner and outer normals',()=>{
  const {sink,rim,analyse}=new Function(
    source('function ckKey112(', '// The temporary table')+
    source('const ckSub = (a, b)', '// Euler rotation')+
    'const CK_DARK=[0,0,0,0];'+
    source('function ckFace106(', '// A sink\'s triangles')+
    source('function veRim225(', 'function vePanel225(')+
    source('const analyse = sets =>', 'const inwardFaces =')+
    'return {sink:ckSink,rim:veRim225,analyse}')();
  const [dial,u,y,r]=profiles.vespera_sc.gauges[0];
  for(const fine of [true,false]){
    const cab=sink('InteriorMesh'), pos=(x,h,d)=>[x*.001,-h*.001,-d*.001];
    const black=[0,0,0];
    rim({cab,pos,pin(){},disc(){},u,y,r,d:21,dial,fine,black,rubber:black,edge:black});
    const hood=cab.parts.find(p=>p.kind==='hood');
    const mesh=analyse([{pos:cab.p,start:hood.start,end:hood.end}]);
    // Only the two separate mounting circles at the dash are open.
    assert.equal(mesh.open,2*(fine?40:12));
    assert.equal(mesh.nonManifold,0);
    assert.equal(mesh.degenerate,0);
    assert.equal(mesh.conflicts,0);
  }
});

const petrel=new Function(source('const PE_METERS229=', 'function pePrint229(')+
  'return {meters:PE_METERS229,angle:peAngle229,aux:peAux229,uv:peUV229,alarm:peAlarm229};')();

test('Petrel · C209 separates the driver instruments from the lower service row',()=>{
  const s=factory.find(c=>c.id==='petrel_m4'),p=profiles[s.id],look=driver(s,{wheel:{}});
  const [tach,boost,oil,water,pressure,fuel]=p.gauges;
  assert.deepEqual(p.gauges.map(g=>g[0]),[1,2,3,9,21,20]);
  assert.ok(tach[1]>oil[1]&&oil[1]>boost[1]);
  assert.ok(tach[3]>oil[3]&&boost[3]>oil[3]);
  assert.ok(water[2]>tach[2]+tach[3]&&water[2]===pressure[2]&&pressure[2]===fuel[2]);
  assert.ok(water[1]>pressure[1]&&pressure[1]>fuel[1]);
  assert.equal(look.wheel.works,'peT16');
  assert.equal(look.colors.belt,'#d20f28');
  assert.equal(look.colors.seatS,'#b47849');
});

test('Petrel · six scale centres and needle sweeps agree with the T16 artwork',()=>{
  const {meters,angle,uv}=petrel,cells=new Set();
  for(const [i,x,y,r] of profiles.petrel_m4.gauges){
    const [cell,lo,hi]=meters[i];
    const map=uv([cell*256+3,3,250,250],[x,y,0],2*r,2*r,1);
    assert.deepEqual(map([x,y,0]),[(cell+.5)/8,.875,59,1]);
    assert.ok(map([x+r,y,0])[0]<map([x-r,y,0])[0]);
    assert.equal(angle(i,lo-50),angle(i,lo));
    assert.equal(angle(i,hi+50),angle(i,hi));
    assert.ok(angle(i,lo)>angle(i,hi));
    cells.add(cell);
  }
  assert.equal(cells.size,6);
  assert.equal(angle(1,5),0);
  assert.equal(angle(2,1),0);
  assert.ok(Math.abs(angle(2,0)-angle(2,3)-Math.PI*2)<1e-10);
});

test('Petrel · engine pressure, coolant and fuel feeds respect zeros and missing values',()=>{
  const {angle,aux}=petrel;
  for(const [dial,key,v] of [[3,'oilP',5],[9,'water',90],[21,'fuelPressure',4],[20,'fuelFraction',.5]]){
    assert.equal(aux(dial,{[key]:v}),0);
    assert.equal(aux(dial,{[key]:0,rpm:1500}),angle(dial,0));
    assert.ok(Number.isFinite(aux(dial,{})));
  }
  assert.equal(aux(21,{rpm:0}),angle(21,0));
  assert.equal(aux(21,{rpm:4100}),angle(21,3));
  assert.equal(aux(20,{}),angle(20,.75));
  assert.equal(petrel.alarm(0,0,78),0);
  assert.equal(petrel.alarm(8200,6,90),0);
  assert.equal(petrel.alarm(6300,0,80),1);
  assert.equal(petrel.alarm(1200,2,111),1);
});

const halberd=new Function(source('function peUV229(', 'function pePrint229(')+
  source('const HA_FACES233=', 'function haPrint233(')+
  'return {faces:HA_FACES233,angle:haAngle233,aux:haAux233,map:haFace233,alarm:haAlarm233};')();

test('Halberd · chassis 015 has two distinct four-instrument panels',()=>{
  const s=factory.find(c=>c.id==='halberd_x4'),look=driver(s,{wheel:{}});
  assert.equal(look.wheel.works,'haB280');
  assert.equal(look.colors.belt,'#cc172c');
  const gauges=profiles[s.id].gauges.slice().sort((a,b)=>b[1]-a[1]);
  assert.deepEqual(gauges.map(q=>q[0]),[3,9,1,14,20,21,11,2]);
  const [oil,water,tach,speed,...centre]=gauges;
  assert.ok(tach[3]>speed[3]&&speed[3]>oil[3]&&oil[3]===water[3]);
  assert.ok(centre.every(q=>q[2]===centre[0][2]&&q[3]===centre[0][3]));
  for(const [,offset,y,r] of centre){
    assert.ok(Math.abs(370+offset)+r+5<141);
    assert.ok(y-r-5>11&&y+r+5<90);
  }
});

test('Halberd · scale limits, handedness and shared texture regions',()=>{
  const {faces,angle,map}=halberd,used=[];
  for(const [id,x,y,r] of profiles.halberd_x4.gauges){
    const [u,v,d,min,max]=faces[id],sample=map(id,[x,y,0],r);
    assert.deepEqual(sample([x,y,0]).slice(0,3),[(u+d/2)/2048,1-(v+d/2)/1024,59]);
    assert.ok(sample([x+r,y,0])[0]<sample([x-r,y,0])[0]);
    assert.ok(u+d<=2048&&v+d<=1024);
    assert.ok(u>=1536&&v+d<=256||u>=1288&&u+d<=1760&&v>=704);
    for(const [a,b,w] of used)assert.ok(u+d<=a||a+w<=u||v+d<=b||b+w<=v);
    used.push([u,v,d]);
    assert.equal(angle(id,min-100),angle(id,min));
    assert.equal(angle(id,max+100),angle(id,max));
    assert.ok(angle(id,min)>angle(id,max));
  }
  assert.deepEqual(faces[1].slice(3,5),[0,10000]);
  assert.deepEqual(faces[14].slice(3,5),[0,240]);
  assert.deepEqual(faces[2].slice(3,5),[-.5,2]);
});

test('Halberd · separate fuel, oil, speed, temperature, voltage and warning circuits',()=>{
  const {aux,angle,alarm}=halberd;
  for(const [id,key,v] of [[3,'oilP',7],[9,'water',89],[14,'speed',140],[20,'fuelFraction',.22],[21,'fuelPressure',2.6],[11,'volts',12.4]]){
    assert.equal(aux(id,{[key]:v}),angle(id,v));
    assert.equal(aux(id,{[key]:0,rpm:3000}),angle(id,0));
  }
  assert.equal(aux(21,{rpm:0}),angle(21,0));
  assert.equal(aux(21,{rpm:4000}),angle(21,4));
  const lit=[0,1,1,1,0,0,0,0];
  for(const [rpm,p,t,oil,hot] of [[0,0,80,0,0],[4200,.7,90,1,0],[2000,2,114,0,1],[1000,0,115,1,1],[4800,4,88,0,0]]){
    alarm(lit,rpm,p,t);
    assert.deepEqual(lit,[0,1,1,1,0,0,oil,hot]);
  }
});

test('Halberd · Ford 02/02 VO hoop, short front legs and rear stays',()=>{
  const {fit,cage}=new Function('ckBox','ckCyl','f2Panel','f2Oct',
    source('const cv3 = {','// two-bone reach:')+source('function haHoop233(','function haDoors233(')+
    'return {fit:haHoop233,cage:haCage233};')(()=>{},()=>{},()=>{},()=>{});
  const N={stay:[.61,.8,-1.17]},F={},floor=.223;
  const at=([x,y,z],s)=>[s*x,y,z];
  for(const s of [-1,1])F[s]={aBase:[.66,.91,.64],leg:[[.54,1.15,.29]],aTop:[.46,1.17,.25]};
  const leg=(a,b,y)=>a.map((v,i)=>v+(b[i]-v)*(y-a[1])/(b[1]-a[1]));
  fit(N,F,leg,floor,v=>v);
  assert.ok(N.aFoot[1]>floor+.3&&N.aFoot[1]<F[1].aBase[1]);
  const J={H:[.37,.3,-.26],X:[1,0,0],U:[0,1,0],F:[0,0,1],k:1};
  const members=[],tube=(a,b,r)=>members.push({a,b,mm:2000*r});
  cage({}, {}, N,F,at,tube,10,{J:{D:J,C:J},look:{}},true,
    f=>[[N.aFoot,f.aBase],[f.aBase,f.leg[0]],[f.leg[0],f.aTop]],
    f=>[[f.aTop,N.top]]);
  const same=(a,b)=>a.every((v,i)=>v===b[i]);
  const ends=(a,mm)=>members.filter(t=>t.mm===mm&&(same(t.a,a)||same(t.b,a))).length;
  for(const s of [-1,1]){
    assert.equal(ends(at(N.foot,s),38),1);
    assert.equal(ends(at(N.top,s),38),2);
    assert.equal(ends(at(N.aFoot,s),35),1);
    assert.equal(ends(at(N.stay,s),35),1);
  }
  assert.ok(members.every(t=>t.mm===38||t.mm===35));
});

const metro=new Function('clamp',source('const BN_SCALE245=', 'function bnPrint245(')+
  'return {read:bnAngle245,aux:bnValue245,keys:BN_KEY245};')((t,a,b)=>Math.min(b,Math.max(a,t)));

test('Bantam 6X · centre stack, recessed navigator clocks and 20-key trip',()=>{
  const p=profiles.bantam_6x;
  assert.equal(p.cut,'bn277');
  assert.deepEqual(p.gauges.map(q=>q[0]),[1,3,9,10,20]);
  const [tach,oil,water,aux,fuel]=p.gauges;
  assert.ok(tach[1]<0 && oil[1]>0 && oil[1]===water[1] && water[2]>oil[2]);
  assert.ok(tach[3]>oil[3] && fuel[1]>200 && aux[1]>fuel[1]);
  assert.equal(metro.keys.length,20);
  assert.deepEqual([4,8,12].map(i=>metro.keys.slice(i,i+3).join('')),['789','456','123']);
});

test('Bantam 6X · needle travel matches face markings and independent sender limits',()=>{
  const degrees=r=>Math.round(r*180/Math.PI*100)/100;
  for(const [id,lo,hi,a,b] of [[1,0,10000,150,-105],[3,0,10,57,-57],[9,40,120,57,-57],[10,50,150,57,-57],[20,0,1,55,-55]]){
    for(const u of [-1,0,.25,.5,.75,1,2]){
      const needle=metro.read(id,lo+u*(hi-lo));
      assert.ok(Math.abs(degrees(needle)-(a+(b-a)*Math.min(1,Math.max(0,u))))<1e-6);
    }
  }
  const gauge=s=>[9,10,20].map(n=>degrees(metro.aux(n,s))||0);
  assert.deepEqual(gauge({water:80,oilT:50,fuelFraction:0}),[0,57,55]);
  assert.deepEqual(gauge({Tc:120,oilT:100,fuelFraction:1}),[-57,0,-55]);
  assert.deepEqual(gauge({}),[57,57,-27.5]);
});

test('Bantam 6X · only the left hand leaves the rim for either tunnel control',()=>{
  const {jobs}=new Function('crewFeet73','return {'+source('  jobs(dt, s) {','\n});')+'};')(()=>{});
  for(const name of ['6r4','911','maxi'])for(const hb of [false,true]){
    const moved=[];
    const anim={R:{works110:{name},hb:{kind:'hyd'}},hand:{L:{side:'L'},R:{side:'R'}},
      DR:{xfer:.25},lever:'H',gate:{1:[0,1]},gearSeen:1,paddle:{L:0,R:0},hbK:0,
      anticipate:()=>false,onWheel:()=>true,moveTo:h=>{moved.push(h.side);h.mode='move';}};
    jobs.call(anim,1/60,{gear:hb?1:2,hb});
    assert.deepEqual(moved,[name==='6r4'?'L':'R']);
    assert.equal(anim.job.k,hb?'hb':'gear');
  }
});

test('Bantam 6X · the 03-02 VO cage has two single door bars and a common rear pickup',()=>{
  const cage=new Function('ckCyl','ckBox','cv3','f2Panel','f2Oct','ckRot',
    source('function bnCage245(','function crewControls(')+'return bnCage245;');
  const noop=()=>{},vec={at:()=>[0,0,0],add:noop,lerp:()=>[0,0,0],norm:noop,sub:noop,cross:noop,len:noop};
  const build=cage(noop,noop,vec,noop,noop,noop), tubes=[];
  const N={foot:[.65,.25,-.59],top:[.56,1.28,-.59],aFoot:[.65,.25,.81],aLow:[.65,.82,.85],doorR:[.61,.75,-.59]};
  const leg={aBase:[.63,.98,.73],leg:[],aTop:[.53,1.29,.31],doorF:[.65,.41,.79]};
  const at=([x,y,z],s)=>[s*x,y,z],J={k:1};
  build({}, {},N,{1:leg,'-1':leg},at,(a,b,r)=>tubes.push([a,b,r]),6,{J:{D:J,C:J},look:{}},false);
  assert.ok(tubes.every(([,,r])=>Math.abs(2000*r-34.925)<1e-6));
  const stays=tubes.filter(([a,b])=>a[2]===N.top[2]&&b[2]<N.top[2]);
  assert.equal(stays.length,2);
  assert.deepEqual(stays[0][1],stays[1][1]);
  assert.equal(stays[0][1][0],0);
  for(const side of [-1,1]){
    const bars=tubes.filter(([a,b])=>a[0]===side*leg.doorF[0]&&a[1]===leg.doorF[1]&&b[2]===N.doorR[2]);
    assert.equal(bars.length,1);
    assert.deepEqual(bars[0][1],at(N.doorR,side));
  }
});

const maxi=new Function('clamp',source('const CO_BAR249=','function coPrint249(')+
  'return {read:coAngle249,value:coValue249,lamps:coLamps249,bar:CO_BAR249};')((v,a,b)=>Math.max(a,Math.min(b,v)));

test('Corbeau Maxi · B-267 photo X has eight driver instruments and two separate manometers',()=>{
  const p=profiles.corbeau_maxi;
  assert.equal(p.cut,'co267');
  assert.equal(p.gauges.length,10);
  // The actual outer ring is 1.095 times the nominal dial radius at high detail.
  for(const [i,[,x,y,r]] of p.gauges.entries()){
    for(const [,u,v,t] of p.gauges.slice(i+1))assert.ok(Math.hypot(x-u,y-v)>1.095*(r+t)+3);
  }
  const order=p.gauges.filter(q=>q[1]>0).sort((a,b)=>b[1]-a[1]||a[2]-b[2]);
  assert.deepEqual(order.map(q=>q[0]),[9,10,3,11,14,1,20,2]);
  assert.equal(order[4][3],order[5][3]);
  assert.ok(order[4][1]>347&&order[5][1]<347);
  assert.deepEqual(p.gauges.filter(q=>q[1]<0).map(q=>q[0]),[21,22]);
  assert.equal(p.legends.split(' ').length,13);
});

test('Corbeau Maxi · speed and engine speed follow independent printed scales and hard stops',()=>{
  for(const [dial,max,a,b] of [[14,240,214.45,-23.46248],[1,8000,206.43,-26.7344]]){
    for(const v of [-.01,0,.35,.5,.875,1,1.15]){
      const degrees=maxi.read(dial,v*max)*180/Math.PI;
      assert.ok(Math.abs(degrees-a-(b-a)*Math.max(0,Math.min(1,v)))<1e-6);
    }
  }
  assert.ok(Math.abs(maxi.value(14,{speed:240*214.45/237.91248}))<1e-6);
});

test('Corbeau Maxi · gauge and absolute pressure agree at rest and under boost',()=>{
  assert.equal(maxi.bar,1.85);
  assert.ok(Math.abs(maxi.value(22,{bar:0}))<1e-9);
  for(const bar of [-1,0,.84,maxi.bar,3]){
    assert.equal(maxi.value(21,{bar}),maxi.read(21,bar));
    assert.equal(maxi.value(22,{bar}),maxi.read(22,bar+1));
    assert.ok(Number.isFinite(maxi.read(2,bar)));
  }
});

test('Corbeau Maxi · oil, temperature, battery and fuel senders move only their own needles',()=>{
  const dials=[3,9,10,11,20],sample={oilP:5,water:93,oilT:118,volts:14,fuelFraction:.375};
  for(const [i,k] of Object.keys(sample).entries())for(const [j,d] of dials.entries()){
    assert.equal(maxi.value(d,sample)!==maxi.value(d,{...sample,[k]:0}),i===j);
  }
});

test('Corbeau Maxi · amber rev warning and red engine warning can light separately or together',()=>{
  const lamps=[0,1,0,0,0,0,0,0];
  for(const [rpm,oil,water,expected] of [[0,0,40,[1,0]],[5000,5,90,[0,0]],[7500,6,90,[0,1]],[7600,6,111,[1,1]],[2300,.8,87,[1,0]]]){
    maxi.lamps(lamps,rpm,7800,oil,water);
    assert.deepEqual(lamps.slice(6),expected);
    assert.equal(lamps[1],1);
  }
});

test('Corbeau Maxi · Matter 04/03 VO has 40 mm tubing, low door bars and twin rear stays',()=>{
  const noop=()=>{},vec={at:()=>[0,0,0],lerp:()=>[0,0,0],norm:noop,sub:noop,cross:noop,len:noop};
  const build=new Function('ckCyl','ckBox','cv3','f2Panel','f2Oct',
    source('function coCage249(','function crewControls(')+'return coCage249;')(noop,noop,vec,noop,noop);
  const N={foot:[.595,.25,-.5334],top:[.532,1.249,-.5334],aFoot:[.595,.25,.813],aLow:[.605,.812,.853]};
  const leg={aBase:[.595,.946,.753],leg:[],aTop:[.515,1.255,.412],aRail:[.547,1.254,.017]};
  const at=([x,y,z],s)=>[s*x,y,z],J={k:1},tubes=[];
  build({}, {},N,{1:leg,'-1':leg},at,(a,b,r)=>tubes.push([a,b,r]),8,{J:{D:J,C:J},look:{}},true);
  assert.ok(tubes.every(([,,r])=>2000*r===40));
  for(const side of [-1,1]){
    const bars=tubes.filter(([a,b])=>a[0]*side>0&&b[0]*side>0&&a[2]-b[2]>1&&Math.max(a[1],b[1])<.5);
    assert.equal(bars.length,1);
    const rear=tubes.filter(([a,b])=>a[0]*side>0&&b[0]*side>0&&b[2]<-1);
    assert.equal(rear.length,1);
    assert.deepEqual(rear[0][0],at(N.top,side));
  }
});

test('Corbeau Maxi · the gear knob and shift animation place reverse left and back',()=>{
  const gate=new Function(source('const CO_GATE249 =','class CrewAnim {')+'return CO_GATE249;')();
  assert.deepEqual([1,3,5].map(i=>gate[i]),[[0,1],[1,1],[2,1]]);
  assert.deepEqual([-1,2,4].map(i=>gate[i]),[[-1,-1],[0,-1],[1,-1]]);
  assert.equal(gate[6],undefined);
});
