'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const section=(a,b)=>{
  const i=html.indexOf(a),j=html.indexOf(b,i+1);
  assert.ok(i>=0&&j>i,a);
  return html.slice(i,j);
};
const {profiles,fit,sample,cells,segments,kinds}=new Function(
  section('const GB108 = {','// Group B competition cars.')+
  section('const lens108 = {','function seams108(')+
  section('const LAMP_KIND =','\n')+
  section('function lampSegments(','// the part of convex polygon')+
  section('function lamp37Faces(','const lamp37Big')+
  'return {profiles:GB108,fit:groupB108,sample:section108,cells:lens108,segments:lampSegments,kinds:LAMP_KIND};')();
const ids=require('../src/round106/reference.json').filter(v=>v.cls==='B').map(v=>v.id);
test('each Group B shell has its own ordered sections with no overshoot',()=>{
  assert.deepEqual(Object.keys(profiles).sort(),ids.slice().sort());
  assert.deepEqual(Object.keys(cells).sort(),ids.slice().sort());
  for(const id of ids){
    for(const run of [profiles[id].nose,profiles[id].tail].filter(Boolean)){
      for(let i=0;i<run.length;i++){
        const [z,shoulder,deck]=run[i];
        assert.ok(!i||run[i-1][0]>z,id);
        const {b,dc}=sample(run,z/1000);
        assert.equal(Math.round(1000*b),shoulder,id);
        assert.equal(Math.round(1000*(b+0.055+dc)),deck,id);
        if(!i)continue;
        const a=run[i-1],mid=sample(run,(z+a[0])/2000);
        assert.ok(Math.abs(mid.b+0.055+mid.dc-(deck+a[2])/2000)<1e-6,id);
      }
    }
  }
});
test('profiling keeps the factory cache immutable and preserves the wheel geometry',()=>{
  const untouched={};
  assert.equal(fit(untouched),untouched);
  for(const id of ids){
    const s={gb107:id,track:[1.45,1.49],wheelArch:{r:0.38},windows:[{},{},{}],visorN:4,
      ribs:[1.91,1.816,1.6,0.9,0,-0.65,-1.5,-1.89].map(z=>({z,f:0.24,s:0.32,b:0.8,wb:1.57,ws:1.56,...(Math.abs(z)<0.75?{r:1.25,wr:1.15}:{})})),
      shape:{nose:{bumper:{}},tail:{bumper:{}}},aero:[['worksBody107',{}],['coachFace',{}]]};
    const before=JSON.stringify(s), d=fit(s);
    assert.deepEqual(fit(s),d);
    assert.equal(JSON.stringify(s),before,id);
    assert.equal(d.ribs[0].z,s.ribs[0].z);
    assert.equal(d.ribs.at(-1).z,s.ribs.at(-1).z);
    assert.equal(d.track,s.track);
    assert.equal(d.wheelArch,s.wheelArch);
    assert.equal(d.aero.filter(([name])=>name==='coachwork108').length,1);
    assert.ok(!d.aero.some(([name])=>name==='coachFace'));
  }
});
test('the two rear clusters mirror and cover each lens exactly once, with separate brake and reverse circuits',()=>{
  for(const id of ids){
    const lamps=[1,-1].map(sd=>({kind:'tail',p:[sd*0.57,0.67,-1.9],n:[0,0,-1],w:0.2,h:0.15,cells:cells[id]}));
    const all=segments(lamps), halves=lamps.map(l=>all.filter(s=>s.l===l));
    assert.equal(halves[0].length,cells[id].length);
    assert.ok(halves[0].some(o=>o.g===kinds.tail));
    assert.ok(halves[0].some(o=>o.cell==='tamb'&&o.g===kinds.none));
    let area=0;
    for(const [i,a] of halves[0].entries()){
      const b=halves[1][i];
      assert.equal(a.x0,-b.x0,id);assert.equal(a.x1,-b.x1,id);
      assert.equal(a.y0,b.y0);assert.equal(a.y1,b.y1);
      assert.ok(a.x1>a.x0&&a.y1>a.y0,id);
      if(a.cell==='rev')assert.equal(a.g,kinds.rev);
      area+=(a.x1-a.x0)*(a.y1-a.y0);
      for(const q of halves[0].slice(0,i)){
        assert.ok(a.x1<=q.x0||q.x1<=a.x0||a.y1<=q.y0||q.y1<=a.y0,id);
      }
    }
    assert.ok(Math.abs(area-0.03)<1e-8,id);
  }
});

test('Halberd B-280 keeps the axle datum, clam width, single side pane and segmented rear lamps',()=>{
  const base=Object.freeze({gb107:'halberd_x4',fit:{L:4,W:1.785,H:1.231},track:[1.502,1.497],
    aero:Object.freeze([['worksBody107',{}],['coachFace',{}]]),exhaust:{},windows:[]});
  const d=fit(base);
  assert.equal(d.track,base.track);
  assert.deepEqual(d.fit.ends,[.09,.124]);
  assert.equal(Math.round(1000*(d.ribs[0].z+d.fit.ends[0]))-1265,778);
  assert.equal(Math.round(1000*(-d.ribs.at(-1).z+d.fit.ends[1]))-1265,692);
  assert.deepEqual(d.flareHW.map(w=>Math.round(2000*w)),[1772,1785]);
  assert.ok(d.ribs.every((r,i)=>i===0||d.ribs[i-1].z>r.z));
  assert.equal(d.windows.filter(w=>w.kind!=='black').length,1);
  assert.equal(d.windows[0].kind,'black');
  assert.deepEqual(cells.halberd_x4.map(c=>c[0]),['tred','rev','tred','tamb']);
  assert.deepEqual(d.aero.map(([k])=>k),['worksBody107','coachwork108']);
  assert.deepEqual(fit(d),d);
  assert.equal(base.windows.length,0);
});

test('Ardent S1 E2 has the B-264 axle offsets, full-width fenders and divided side glass',()=>{
  const {design,aprons,wing}=new Function(
    section('const GB108 = {','// Group B competition cars.')+
    section('function ckPrism(', 'function ckDoorCap(')+
    section('function sweep219(', 'function exterior219(')+
    'function f2Panel(){} return {design:ardent219,aprons:aprons219,wing:wing219};')();
  const d=design(), zf=d.ribs[0].z, zr=d.ribs.at(-1).z;
  const parts={};
  // Collect the actual splitter and wing vertices, including the curved
  // trailing edge. The rear lamp panel lies forward of that edge.
  let tag;
  const body={
    begin(k){tag=k;parts[tag]??=[];},end(){},
    tri(a,b,c){parts[tag].push(a,b,c);},
    quad(a,b,c,d){parts[tag].push(a,b,c,d);}
  };
  const C={base:[],band:[],pin:[],rubber:[]};
  aprons(body,C,zf,zr);
  wing({body,trim:{},mir:fn=>[-1,1].forEach(fn),C,zr,K0:[]});
  const tip=Math.max(...parts.splitter.map(p=>p[2]));
  const trailing=Math.min(...parts.aerofoil.map(p=>p[2]));
  assert.equal(Math.round((-trailing-1.112)*1000),905);
  assert.equal(Math.round((tip-trailing)*1000),4240);
  assert.equal(Math.round((tip-1.112)*1000),1111);
  assert.equal(Math.round((tip-zf)*1000),343);
  const halfSpan=k=>Math.round(Math.max(...parts[k].map(v=>Math.abs(v[0])))*1000);
  assert.equal(halfSpan('aerofoil'),835);
  assert.equal(halfSpan('endplate'),847);
  assert.ok(halfSpan('endplate')<d.flareHW[1]*1000);
  assert.deepEqual(d.flareHW.map(x=>Math.round(x*2000)),[1860,1860]);
  assert.equal(d.windows.filter(w=>!w.kind).length,2);
  assert.ok(d.ribs.every((r,i)=>!i||d.ribs[i-1].z>r.z));
  assert.equal(d.flare,'round');
  assert.equal(Math.round((zf-zr+d.fit.ends[0]+d.fit.ends[1])*1000),4240);
});

test('Ardent quarter sections meet the roof and rear deck and keep glass inside the C-pillars',()=>{
  const {design,profile}=new Function(
    section('const GB108 = {','// Group B competition cars.')+
    'return {design:ardent219,profile:quarter220};')();
  const d=design(),rows=d.sail220;
  const at=z=>profile(rows,z,[[],[],[.19],[]]);
  const roof=d.ribs.filter(r=>r.r!=null).at(-1);
  const deck=d.ribs.find(r=>r.z===rows.at(-1)[0]);
  const mm=p=>p.map(x=>Math.round(x*1000));
  assert.equal(rows[0][0],roof.z);
  assert.deepEqual(mm(at(roof.z)[0]),mm([roof.wr/2,roof.r]));
  assert.deepEqual(mm(at(roof.z)[1]),mm([roof.wr/2-d.glIn,roof.r+.012+roof.rc/2]));
  assert.deepEqual(mm(at(deck.z)[0]),mm([deck.wb/2-.05,deck.b+.03]));
  assert.deepEqual(mm(at(deck.z)[3]),mm([0,deck.b+.055+deck.dc]));
  const stock=[[0,1],[0,1],[.19,1],[0,1]];
  for(const z of [-1.8,-.7])assert.equal(profile(rows,z,stock),stock);
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1][0],b=rows[i][0];
    assert.ok(a>b);
    for(const z of [a,(a+b)/2,b]){
      const points=at(z);
      assert.ok(points.every(([x,y],j)=>j===0||(x<points[j-1][0]&&y>=points[j-1][1])));
      assert.ok(points[0][0]-points[1][0]>.049);
      assert.ok(points[0][1]<=at(a)[0][1]&&points[0][1]>=at(b)[0][1]);
    }
  }
  // The quarter surround must have clearance at its trailing corners.
  for(const [z,y] of d.windows[0].pts.filter(([u])=>u<roof.z))assert.ok(at(z)[0][1]-y>.055);
});

test('Vespera SC · Evo 2 chin, open rear, wheelbase and glass stations',()=>{
  const {raw,make,quarter,width}=new Function(
    section('const GB108 = {','// Group B competition cars.')+
    'return {raw:vespera223,make:groupB108,quarter:quarter220,width:archWidth223};')();
  const input={...raw(),gb107:'vespera_sc'};
  const d=make(input),mm=v=>Math.round(1000*v);
  const [f,r]=[d.ribs[0],d.ribs.at(-1)];
  assert.equal(mm(f.z+d.fit.ends[0])-1220,895);
  assert.equal(mm(-r.z+d.fit.ends[1])-1220,642);
  assert.equal(mm(f.z-r.z+d.fit.ends[0]+d.fit.ends[1]),3977);
  assert.equal(mm(d.fit.W),1820);
  assert.equal(mm(Math.max(...d.ribs.filter(q=>q.r).map(q=>q.r+.02+q.rc))),1240);
  assert.equal(mm(r.f),542);
  assert.equal(mm(2*width(false,d.flareHW[0],0)),1740);
  assert.equal(mm(2*width(true,d.flareHW[1],1)),1820);
  assert.equal(mm(2*width(true,d.flareHW[1],0)),1810);
  assert.ok(width(true,d.flareHW[1],-1)<.905);
  assert.deepEqual(d.aero.map(([name])=>name),['worksBody107','coachwork108']);
  assert.deepEqual(input.aero,[]);
  assert.equal(d.mudflaps,false);
  assert.equal(d.lamps.front[1],4);
  assert.equal(d.lamps.rear[2],d.lamps.rear[3]);
  const [door,quarterWindow]=d.windows.map(v=>v.pts);
  // Compare the two sides of the raked post at the same height. The
  // upper aft corner of the door is behind the lower corner of the quarter.
  const intersections=(pts,y)=>pts.flatMap(([z0,y0],i)=>{
    const [z1,y1]=pts[(i+1)%pts.length];
    if(y0===y1)return y===y0?[z0,z1]:[];
    const t=(y-y0)/(y1-y0);
    return t>=0&&t<=1?[z0+t*(z1-z0)]:[];
  });
  const lower=Math.max(...d.windows.map(w=>Math.min(...w.pts.map(p=>p[1]))));
  const upper=Math.min(...d.windows.map(w=>Math.max(...w.pts.map(p=>p[1]))));
  assert.ok(upper-lower>.31);
  // Both outlines are piecewise linear, so each extremum is at a knot.
  for(const y of [lower,upper,...door.concat(quarterWindow).map(p=>p[1])]){
    if(y<lower||y>upper)continue;
    const gap=Math.min(...intersections(door,y))-Math.max(...intersections(quarterWindow,y));
    assert.ok(gap>=.03&&gap<=.041,`B-pillar gap ${gap} at height ${y}`);
  }
  assert.equal(d.archSteps,18);
  assert.equal(d.wheelArch.r,.368);
  assert.equal(mm(d.lamps.rear[2]),142);
  const roof=d.ribs.filter(q=>q.r).at(-1),s=d.sail223;
  assert.equal(roof.z,s[0][0]);
  assert.equal(mm(s[0][1]),mm(roof.wr/2));
  assert.equal(mm(s[0][3]),mm(roof.wr/2-d.glIn));
  assert.equal(mm(s[0][6]),mm(roof.r+.02+roof.rc));
  const deck=d.ribs.find(q=>q.z===s.at(-1)[0]);
  assert.equal(mm(s.at(-1)[6]),mm(deck.b+.055+deck.dc));
  for(let i=1;i<s.length;i++){
    const a=s[i-1][0],b=s[i][0];
    assert.ok(a>b);
    for(const z of [a,(a+b)/2,b]){
      const points=quarter(s,z,[[],[],[.19],[]]);
      assert.ok(points.every(([x,y],j)=>!j||(x<points[j-1][0]&&y>=points[j-1][1])));
    }
  }
});

test('Petrel M4 · B-262 mounts, bumper width, rear track section and hatch seams',()=>{
  const {raw,quarter,aprons}=new Function(
    section('const GB108 = {','// Group B competition cars.')+
    section('function sweep219(','// The outer panels are straight sided')+
    section('function aprons227(','function arch227(')+
    'return {raw:petrel227,quarter:quarter220,aprons:aprons227};')();
  const input={...raw(),gb107:'petrel_m4'},d=fit(input),mm=v=>Math.round(v*1000);
  const f=d.ribs[0],r=d.ribs.at(-1);
  // Measure the actual surfaces, including the separate corner blades.
  const xyz=[],sink={begin(){},end(){},quad(a,b,c,e){xyz.push(a,b,c,e)}};
  aprons(sink,{},f.z,r.z);
  const front=Math.max(...xyz.map(p=>p[2])),rear=Math.min(...xyz.map(p=>p[2]));
  assert.deepEqual([mm(front)-1270,-mm(rear)-1270],[671,614]);
  assert.equal(mm(front-rear),3825);
  assert.equal(mm(front-rear),mm(d.fit.L));
  assert.equal(mm(Math.max(...xyz.map(p=>2*Math.abs(p[0])))),1770);
  assert.equal(mm(2*d.flareHW[1]),1737);
  assert.equal(mm(Math.max(...d.ribs.filter(q=>q.r).map(q=>q.r+.02+q.rc))),1353);
  assert.deepEqual(d.aero.map(([name])=>name),['worksBody107','coachwork108']);
  assert.deepEqual(input.aero,[]);
  assert.equal(d.noRearWiper,true);
  assert.equal(d.lamps.front[1],2);
  const [door,rearSide]=d.windows.map(w=>w.pts);
  assert.ok(Math.min(...door.map(p=>p[0]))-Math.max(...rearSide.map(p=>p[0]))>.04);
  const roof=d.ribs.filter(q=>q.r).at(-1),s=d.sail227;
  assert.equal(roof.z,s[0][0]);
  assert.equal(mm(roof.wr/2),mm(s[0][1]));
  assert.equal(mm(roof.r+.02+roof.rc),mm(s[0][6]));
  const deck=d.ribs.find(q=>q.z===s.at(-1)[0]);
  assert.equal(mm(s.at(-1)[6]),mm(deck.b+.055+deck.dc));
  for(let i=1;i<s.length;i++){
    const a=s[i-1][0],b=s[i][0];
    assert.ok(a>b);
    for(const u of [a,(a+b)/2,b]){
      const points=quarter(s,u,[[],[],[.19],[]]);
      assert.ok(points.every(([x,y],j)=>!j||(x<points[j-1][0]&&y>=points[j-1][1])));
    }
  }
});

test('Petrel M4 · both halves of the exhaust fairing close at the centre and at the outer cheek',()=>{
  const fairing=new Function(
    section('function sweep219(','// The outer panels are straight sided')+
    section('function fairing227(','function exterior227(')+
    'return fairing227;')();
  for(const side of [-1,1]){
    const edges=new Map();
    const tri=(a,b,c)=>{
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        assert.equal(Math.sign(p[0]),side);
        const i=p.join(','),j=q.join(',');
        assert.notEqual(i,j);
        const key=[i,j].sort().join('/');
        const row=edges.get(key)||[];
        row.push(i<j?1:-1);
        edges.set(key,row);
      }
    };
    fairing({begin(){},end(){},tri,quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}},.1016,side,[0,.2,.7]);
    assert.ok(edges.size>0);
    for(const [edge,uses] of edges)assert.deepEqual(uses.sort(),[-1,1],edge);
  }
});

test('Petrel M4 · bonnet press returns to the cowl and leading edge, leaving both wing shoulders intact',()=>{
  const {press,car}=new Function(section('const GB108 = {','// Group B competition cars.')+
    'return {press:bonnet228,car:petrel227()};')();
  const level=[[.74,.788],[.62,.79],[.32,.799],[0,.802]];
  for(const z of [.815,1.688,1.779])assert.deepEqual(press(z,level),level);
  for(const {z} of car.ribs.filter(r=>r.z>=.815)){
    const row=press(z,level);
    assert.deepEqual(row[0],level[0]);
    assert.ok(row.every(([x],i)=>!i||x<row[i-1][0]));
    assert.equal(row[3][0],0);
  }
  const nose=press(1.485,level);
  assert.equal(Math.round((level[3][1]-nose[3][1])*1000),42);
  assert.equal(Math.round((nose[1][0]-nose[2][0])*1000),61);
  assert.equal(car.sail227.length,8);
  assert.ok(car.sail227.at(-1)[3]<car.sail227.at(-2)[3]);
});

test('Petrel M4 · lamp glass stays convex for clipping, with a raked inner edge and full outer amber band',()=>{
  const {lens,lamps}=new Function(section('const GB108 = {','// Group B competition cars.')+
    'return {lens:petrelLens228,lamps:petrel227().lamps};')();
  for(const [kind,w,h] of [['head',lamps.front[3],lamps.front[4]],['tail',lamps.rear[2],lamps.rear[3]]]){
    const pts=lens(kind,w,h);
    for(const [i,size] of [[0,w],[1,h]]){
      const values=pts.map(p=>p[i]);
      assert.equal(Math.max(...values)-Math.min(...values),size);
    }
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length],[a,b]=pts[(i+2)%pts.length];
      assert.ok((u-x)*(b-v)>(v-y)*(a-u),kind+' corner '+i);
    }
    if(kind==='head')assert.ok(Math.min(...pts.filter(p=>p[1]===h/2).map(p=>p[0]))>-.34*w);
  }
  assert.deepEqual(cells.petrel_m4.find(c=>c[0]==='tamb'),['tamb','none',.645,1,0,1]);
  assert.deepEqual(cells.petrel_m4.find(c=>c[0]==='rev'),['rev','rev',0,.265,0,.45]);
});

test('Petrel M4 · fluted headlamp fits both day and night halves of each lens atlas',()=>{
  const layout=new Function('lamp37Big','cnv',section('const LENS_U =','\n')+
    section('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();');
  for(const big of [false,true]){
    const {cells:{peBeam,csDip},Gp,W,half}=layout(()=>big,()=>[]);
    assert.ok(peBeam.x>=csDip.x+csDip.w+2*Gp);
    assert.ok(peBeam.w>=20&&peBeam.x+peBeam.w+Gp<=W);
    assert.ok(peBeam.y+peBeam.h+Gp<=half);
  }
});

const halberd=()=>fit({gb107:'halberd_x4',fit:{L:4},exhaust:{},track:[1.502,1.497]});

test('Halberd X4 · A posts, door glass and rear screen meet the roof and deck in order',()=>{
  const d=halberd(), quarter=new Function(section('function quarter220(','function sailPaint220(')+'return quarter220')();
  const roof=d.ribs.filter(r=>r.r!==undefined);
  assert.ok(d.visorZ>roof[0].z && d.visorZ<profiles.halberd_x4.nose.at(-1)[0]/1000);
  for(const [i,[z,h]] of d.pillarK.entries()){
    const prev=i?d.pillarK[i-1]:[d.visorZ,.76];
    assert.ok(z<prev[0]&&h>prev[1]);
  }
  const [frame,glass]=d.windows;
  assert.equal(frame.kind,'black');
  // With a raked post, a glass corner can be lower than the matching
  // frame corner. Check its perpendicular clearance from every edge of
  // the convex opening, including the short facets at the header.
  for(const [z,h] of glass.pts){
    for(const [i,[x,y]] of frame.pts.entries()){
      const [u,v]=frame.pts[(i+1)%frame.pts.length];
      const gap=((u-x)*(h-y)-(v-y)*(z-x))/Math.hypot(u-x,v-y);
      assert.ok(gap>.015,`glass at ${z},${h} near frame edge ${i}`);
    }
  }
  const rows=d.sail231;
  assert.equal(rows[0][0],roof.at(-1).z);
  assert.equal(rows.at(-1)[0],profiles.halberd_x4.tail[0][0]/1000);
  for(const [i,[z,x,h,w,y,a,b]] of rows.entries()){
    if(i)assert.ok(z<rows[i-1][0]);
    assert.ok(x>w && w>.19 && y>h);
    const U=quarter(rows,z,[[],[],[.19,0],[]]);
    assert.deepEqual(U.map(p=>p.map(q=>Math.round(q*10000))),[[x,h],[w,y],[.19,a],[0,b]].map(p=>p.map(q=>Math.round(q*10000))));
  }
});

test('Halberd X4 · B-280 bumper returns, axle widths and rear lamp divisions',()=>{
  const d=halberd(),waves=[];
  const sweep=(s,k,sign,rows)=>waves.push({tag:s.tag,sign,rows});
  const aprons=new Function('sweep219',section('const nose429=','function exterior231(')+'return aprons231;')(sweep);
  aprons({}, {},d.ribs[0].z,d.ribs.at(-1).z);
  assert.equal(waves.length,4);
  for(const dir of [1,-1]){
    const [left,right]=waves.filter(w=>w.tag===(dir>0?'bumperF':'bumperR'));
    assert.equal(left.sign,-right.sign);
    for(const [i,row] of left.rows.entries()){
      for(const [j,[x,y,z]] of row.entries()){
        const [a,b,c]=right.rows[i][j];
        assert.ok(x+a===0&&y===b&&z===c);
      }
    }
    const overhang=Math.max(...left.rows.flat().map(p=>dir*p[2]))-1.265;
    assert.equal(Math.round(overhang*1000),dir>0?778:692);
    if(dir<0){
      const outer=left.rows.find(row=>Math.abs(row[1][0])>.58);
      assert.ok(left.rows[0][1][1]-outer[1][1]>.09);
      assert.ok(left.rows[0].every(p=>p[2]>=-1.957-1e-9));
    }else{
      // The upright end return reaches the outer lip at the arch.
      const end=left.rows.at(-1);
      assert.ok(Math.abs(end[4][0])>=.87);
      assert.ok(end[4][2]<1.265+.39);
    }
  }
  const flare=new Function('sweep219',section('function arch231(','function mirror231(')+'return arch231;')(sweep);
  for(const [i,z] of [1.265,-1.265].entries()){
    flare({},[[z,.7]],z,1,{},()=>.83,d.flareHW[i]);
    assert.equal(Math.round(2000*Math.max(...waves.at(-1).rows[0].map(p=>p[0]))),[1772,1785][i]);
  }
  assert.deepEqual(cells.halberd_x4.map(v=>v.slice(0,4)),[
    ['tred','tail',0,.26],['rev','rev',.26,.401],['tred','tail',.401,.8],['tamb','none',.8,1]
  ]);
});

test('Halberd X4 · the wing skin and its underside share the quarter return on both sides',()=>{
  const halves=[];
  const sweep=(_,kind,sign,rows)=>{
    if(kind==='quarter return')halves.push({rail:rows,side:-sign});
    if(kind==='wing')halves.at(-1).foil=rows;
  };
  const wing=new Function('sweep219','ckPrism','f2Panel','f2Oct',
    section('function wing232(','function glazing232(')+'return wing232;')(sweep,()=>{},()=>{},()=>[]);
  const mesh={begin(){},end(){},tri(){}};
  wing({body:mesh,trim:mesh,C:{base:[1,1,1]},K0:[0,0,0],zOff:0,
    lowAt:()=>({b:.88}),surfX:()=>.811,fine:false});
  assert.deepEqual(halves.map(p=>p.side),[-1,1]);
  for(const {rail,foil,side} of halves){
    const edge=foil.at(-1),n=(edge.length-1)/2;
    assert.ok(n>=6);
    assert.deepEqual(edge[0],edge.at(-1));
    for(const [i,row] of rail.slice(-n).entries()){
      assert.deepEqual(edge[i],row[3]);
      assert.deepEqual(edge[2*n-1-i],row[2]);
      assert.ok(row[3][1]>row[2][1] && row[3][0]*side>0);
      if(i)assert.ok(edge[i-1][2]>edge[i][2]);
    }
    assert.equal(Math.round(1000*Math.max(...foil.flat().map(p=>p[1]))),1116);
    assert.equal(Math.round(-1000*edge[n-1][2]),1934);
  }
});

test('Halberd X4 · the rear lens wraps evenly around both amber corners',()=>{
  const {tail232,f2BendAt}=new Function(section('function tail232(','function seams108(')+
    section('function f2BendAt(','function f2BendShift(')+'return {tail232,f2BendAt};')();
  const left=tail232(1),right=tail232(-1);
  for(const {bend} of [left,right]){
    assert.ok(bend.us.every((x,i)=>!i||x>bend.us[i-1]));
    assert.ok(bend.vs.every((y,i)=>!i||y>bend.vs[i-1]));
  }
  const outline=left.shape();
  assert.equal(Math.round(1000*(Math.max(...outline.map(v=>v[0]))-Math.min(...outline.map(v=>v[0])))),413);
  for(const [x,y] of outline)
    assert.ok(Math.abs(f2BendAt(left.bend,x,y)-f2BendAt(right.bend,-x,y))<1e-9);
  assert.ok(f2BendAt(left.bend,.206,0)<-.05);
  const centre=f2BendAt(left.bend,-.18,0);
  // The clear and inner red sections share a shallow crown and two reveals.
  assert.ok(centre>.003 && centre<.0036);
  for(const seam of [-.413*.24,-.413*.099,.413*.3]){
    const relief=f2BendAt(left.bend,seam,0);
    assert.ok(relief<f2BendAt(left.bend,seam-.005,0));
    if(seam<0)assert.ok(relief<f2BendAt(left.bend,seam+.005,0));
  }
  assert.equal(left.shape().length,16);
  assert.ok(f2BendAt(left.bend,.2065,0)<-.085);
});

const mamba=()=>fit({gb107:'mamba_tc',fit:{L:4.092,W:1.86,H:1.36},exhaust:{},track:[1.51,1.535]});

test('Mamba TC · B-276 02/01 ES measures over the chin and the rear return',()=>{
  const d=mamba(), rows=[],mm=n=>Math.round(1000*n);
  const body={begin(){},quad(){},end(){}};
  const sweep=(s,k,dir,points)=>rows.push({tag:s.tag,dir,points});
  const aprons=new Function('sweep219',section('const clamp = (x, a, b) =>','\n')+
    section('function aprons235(','function rim235(')+'return aprons235;')(sweep);
  aprons(body,{},d.ribs[0].z,d.ribs.at(-1).z);
  assert.equal(rows.length,4);
  for(const tag of ['bumperF','bumperR']){
    const [l,r]=rows.filter(q=>q.tag===tag);
    assert.equal(l.dir,-r.dir);
    for(const [i,column] of l.points.entries()) for(const [j,[x,y,z]] of column.entries())
      assert.deepEqual(r.points[i][j],[-x,y,z]);
    const zz=l.points.flat().map(p=>mm(p[2]));
    if(tag==='bumperF')assert.equal(Math.max(...zz)-1220,852);
    else assert.equal(-1220-Math.min(...zz),800);
  }
  assert.equal(d.flare,'round');
  assert.deepEqual(d.flareHW.map(q=>mm(2*q)),[1810,1860]);
  assert.equal(Math.max(...d.ribs.filter(r=>r.r).map(r=>mm(r.r+.02+r.rc))),1360);
});
test('Mamba TC · raked B posts separate the moving door pane from the quarter glass',()=>{
  const d=mamba(),[door,quarter]=d.windows;
  const [head,heel]=door.pts.slice(-2),[base,top]=quarter.pts;
  assert.ok(heel[0]-head[0]>.07&&base[0]-top[0]>.07);
  assert.ok(head[0]-top[0]>.06&&heel[0]-base[0]>.06);
  assert.ok(d.visorZ>door.pts[0][0]);
  for(let i=1;i<d.pillarK.length;i++){
    const [z,h]=d.pillarK[i];
    assert.ok(z<d.pillarK[i-1][0]&&h>d.pillarK[i-1][1]);
  }
  const rows=d.sail235,last=rows.at(-1),roof=d.ribs.filter(q=>q.r).at(-1);
  assert.equal(rows[0][0],roof.z);
  assert.equal(rows[0][1],roof.wr/2);
  assert.equal(rows[0][2],roof.r);
  const deck=d.ribs.find(q=>q.z===last[0]);
  assert.ok(Math.abs(last[1]-deck.wb/2+.05)<1e-8);
  assert.ok(Math.abs(last[2]-deck.b-.03)<1e-8);
  assert.ok(Math.abs(last[6]-deck.b-.055-deck.dc)<1e-8);
  for(const [i,[z,x,h,w,y]] of rows.entries()){
    if(i)assert.ok(z<rows[i-1][0]&&x>rows[i-1][1]&&h<rows[i-1][2]);
    assert.ok(w<x&&y>h);
  }
  assert.deepEqual(d.aero.map(a=>a[0]),['worksBody107','coachwork108']);
});
test('Mamba TC · rear stop and amber cups share a raised passive red reflector',()=>{
  const rear=cells.mamba_tc;
  assert.deepEqual(rear.map(q=>q.slice(0,2)),[['tred','tail'],['tref','none'],['tamb','none']]);
  assert.ok(rear.every(q=>q[2]===0&&q[3]===1));
  assert.deepEqual(rear.map(q=>q[5]),[.388,.612,1]);
});

test('Mamba TC · the rear inlet leaves the quarter light clear at the shoulder',()=>{
  const d=mamba(),[door,quarter]=d.windows;
  const source=section('function exterior235(','    const skin=duct.map');
  const rows=new Function(source.slice(source.indexOf('const duct=['))+'return duct;')();
  const width=(p,i)=>Math.abs(p[i][0]-p[i+1][0]);
  assert.ok(width(quarter.pts,1)>.37&&door.pts.at(-2)[1]>1.26);
  assert.equal(rows.at(-1)[0],1.338);
  for(const [i,[h,lip,back,outer,inner]] of rows.entries()){
    if(i)assert.ok(h>rows[i-1][0]);
    assert.ok(lip>back&&inner<outer&&outer<=d.flareHW[1]);
    if(h>.9&&h<1.23){
      const base=quarter.pts[0][0],top=quarter.pts[1][0];
      const post=base+(top-base)*(h-quarter.pts[0][1])/(quarter.pts[1][1]-quarter.pts[0][1]);
      assert.ok(post-lip>.454,'The scoop must stay aft of the visible pane');
    }
  }
});

test('Mamba TC · inner and outer reflectors fit in the cowl with separate beam circuits',()=>{
  const lamps=section('      // Each ring follows the same axis','      for(const [x,y,w,d,out] of lamps)');
  const pairs=new Function(lamps+'return lamps;')();
  const [[x,y,r,z,a],[X,Y,R,Z,A]]=pairs;
  assert.equal(pairs.length,2);
  assert.ok(z>Z&&A>a&&Math.abs(y-Y)<.003);
  assert.ok(X-x>(r+R)/2+.008);
  assert.ok(X+R/2+.006<mamba().flareHW[0]);
  const units=[-1,1].flatMap(sd=>pairs.map(([x,h,w,d])=>({
    kind:'head',p:[sd*x,h,d],r:w/2,n:[0,0,1]
  })));
  const pieces=segments(units);
  assert.equal(pieces.length,4);
  for(const p of pieces)assert.equal(p.g,Math.abs(p.l.p[0])===x?kinds.main:kinds.head);
});

test('Mamba TC · the three rear cells share a convex lens with a raised centre',()=>{
  const optic=new Function(section('function clipConvex(','\n}')+'\n}\n'+
    section('function mambaLens236(','function seams108(')+'return stack430;')();
  const rec={kind:'tail',p:[.696,.72,-2],n:[0,0,-1],w:.116,h:.182,cells:cells.mamba_tc};
  const {shape,bend}=optic(rec,rec.w,rec.h),p=shape();
  assert.equal(p.length,16);
  for(let i=0;i<p.length;i++){
    const [x,y]=p[i],[a,b]=p[(i+1)%p.length],[c,d]=p[(i+2)%p.length];
    assert.ok((a-x)*(d-b)-(b-y)*(c-a)>0);
    assert.ok(Math.abs(x)<bend.us.at(-1)&&Math.abs(y)<bend.vs.at(-1));
  }
  const lower=bend.d[0],centre=bend.d[(bend.d.length-1)/2],upper=bend.d.at(-1);
  assert.deepEqual(lower,upper);
  for(const row of bend.d)assert.deepEqual(row,[...row].reverse());
  const m=(centre.length-1)/2;
  assert.ok(centre[m]>centre[0]&&centre[m]>lower[m]&&centre[m]>.012);
  const pieces=segments([{...rec,poly:p,bend}]);
  assert.deepEqual(pieces.filter(s=>s.bulb).map(s=>s.cell),['tred','tamb']);
  const reflex=pieces.filter(s=>s.cell==='tref');
  assert.equal(reflex.length,1);
  assert.equal(reflex[0].bulb,false);
  assert.equal(reflex[0].g,kinds.none);
  assert.ok(reflex[0].x1-reflex[0].x0<rec.w*.65);
  // Verify that the narrow shoulders of both colours meet the reflector
  // on each side and cover the entire rounded outline.
  assert.equal(pieces.length,7);
  const area=q=>q.reduce((a,[x,y],i)=>{
    const [u,v]=q[(i+1)%q.length];return a+x*v-y*u;
  },0)/2;
  assert.ok(pieces.every(s=>area(s.poly)>0));
  const outline=p.map(q=>q.map(v=>+v.toFixed(4)));
  assert.ok(Math.abs(pieces.reduce((a,s)=>a+area(s.poly),0)-area(outline))<1e-10);
});

const coupe911=new Function(
  section('const xeMix165=', 'const xeArc165=')+
  section('function keStyle198()', 'function keHull198(')+
  section('const GB_ON_G4 =', '// Preserve Corbeau Maxi')+
  'return {tasman:GB_ON_G4.tasman_6r.style(),ketch:keStyle198(),row:keSection198,stations:keU198,screen:tsScreen240,span:keSpan198};')();

test('Tasman 6R · the 954 has its own wings and end panels on the shared 911 shell',()=>{
  const {tasman,ketch,row,stations}=coupe911;
  const half=(u,ts)=>Math.max(...row(u,ts).pts.map(v=>v[0]));
  assert.deepEqual([0,2272].map(u=>2*half(u,tasman.ts239)),[1706,1750]);
  assert.deepEqual([0,2272].map(u=>2*half(u,ketch.ts239)),[1730,1800]);
  assert.equal(2*Math.max(...stations.map(u=>half(u,true))),1750);
  assert.ok(half(1693,true)<half(0,true));
  assert.equal(half(2272,true)-half(0,true),22);
  const fitted=fit({...tasman,gb107:'tasman_6r',aero:[['worksBody107',{}]]});
  assert.deepEqual(fitted.aero,[]);
  assert.equal(fitted.ke200,false);
  assert.equal(ketch.ke200,true);
});

test('Tasman 6R · the pillar strips turn outwards around the quarter glass and windscreen',()=>{
  const {row,stations}=coupe911;
  // Coordinates are half breadth, height and distance back from the front axle.
  function checkFace(a,b,c){
    const [x,y,z]=b.map((v,i)=>v-a[i]),[u,v,w]=c.map((n,i)=>n-a[i]);
    const outward=z*v-y*w,up=x*w-z*u;
    assert.ok(outward>0||up>0,'folded surface at '+a);
  }
  const rows=stations.filter(u=>u>=642&&u<=2645).map(u=>row(u,true).pts);
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    for(let j=10;j<14;j++){
      checkFace(a[j],b[j],b[j+1]);
      checkFace(a[j],b[j+1],a[j+1]);
    }
  }
  const frame=u=>row(u,true).pts.slice(10,12);
  const [foot,head]=frame(1693);
  assert.ok(head[2]>foot[2]&&head[0]<foot[0]);
  const [bottom,top]=frame(2272);
  assert.ok(top[1]>bottom[1]&&top[1]-bottom[1]<25);
  assert.ok(top[2]>2272&&top[2]<2350);
});

test('Tasman 6R · the screen joins follow both crowns and the pillars meet the waist',()=>{
  const {row,screen,span,stations}=coupe911;
  const shell=u=>row(u,true).pts;
  for(const [u,rear,t] of [[680,false,0],[706,false,.32],[729,false,.72],[749,false,1],
    [2272,true,0],[2371,true,.31],[2451,true,.67],[2516,true,1]]){
    assert.deepEqual(shell(u).slice(14),span.map(r=>screen(rear,t,r)));
  }
  const width=j=>shell(1693)[j][2]-shell(1657)[j][2];
  assert.ok(Math.abs(width(10)-width(11))<3);
  assert.ok(shell(749)[11][2]-shell(749)[10][2]>270);
  const aft=stations.filter(u=>u>=1693&&u<=2272).map(shell);
  const height=ring=>ring[11][1]-ring[10][1];
  for(let i=1;i<aft.length;i++){
    assert.ok(height(aft[i])<height(aft[i-1]));
    assert.ok(aft[i][10][1]>=aft[i-1][10][1]);
  }
  const [foot,head]=shell(2272).slice(10,12);
  assert.ok(Math.abs(foot[2]-head[2])<6);
});

test('Tasman 6R · the front lid sits in a channel between the lamp housings',()=>{
  const {row,tasman,ketch,stations}=coupe911;
  assert.notDeepEqual(tasman.keHood,ketch.keHood);
  for(const u of stations.filter(u=>u>=-777&&u<=0)){
    const r=row(u,true).pts;
    assert.ok(r[11][1]>r[19][1]&&r[11][0]>r[14][0]);
    assert.ok(r[14][1]<r[19][1]);
  }
  // The raked beam now sits behind the bumper corner. The wing passes
  // below the retainer at its foot and rises to the glass at its crown.
  const stations431=[-777,-765,-749,-728,-704,-682,-661,-638,-611,-568,-510];
  for(const [i,u] of stations431.entries()){
    const pts=row(u,true).pts;
    assert.ok(pts[11][1]>pts[19][1]&&pts[11][0]>pts[14][0]);
    if(i)assert.ok(pts[11][1]>row(stations431[i-1],true).pts[11][1]);
  }
  const foot=row(-728,true).pts, crest=row(-611,true).pts;
  assert.ok(foot[11][1]-foot[19][1]<12);
  assert.ok(crest[11][1]-crest[19][1]>155);
  assert.ok(crest[11][1]>780&&Math.abs(crest[11][0]-617)<3);
  // The centre edge of the curved pressing is narrower than the two
  // front wings 107 mm behind it. Check both sections independently.
  const tip=row(-827,true).pts;
  assert.equal(Math.max(...tip.filter(v=>v[2]===-827).map(v=>v[0])),406);
  const a=tip[7],b=row(-813,true).pts[7];
  assert.ok(a[2]<-720&&b[2]>-720);
  const section=a[0]+(b[0]-a[0])*(-720-a[2])/(b[2]-a[2]);
  assert.ok(Math.abs(section-730)<1);
  assert.deepEqual(row(1320,true).pts[14],[522,1266,1329]);
  for(const [u,y] of tasman.keHood)assert.equal(row(u,true).pts[19][1],y);
});

test('Tasman 6R · the reverse pane separates red and amber on both rear corners',()=>{
  const units=[1,-1].map(sd=>({kind:'tail',p:[sd*.6075,.563,-1.913],
    n:[0,0,-1],w:.313,h:.09,cells:cells.tasman_6r}));
  for(const lamp of units){
    const bands=segments([lamp]);
    assert.deepEqual(bands.map(s=>s.g),[kinds.tail,kinds.stop,kinds.rev,kinds.none]);
    assert.deepEqual(bands.map(s=>s.cell),['tred','tred','rev','tamb']);
    const centre=s=>Math.abs(lamp.p[0]+(s.x0+s.x1)/2);
    for(let i=1;i<bands.length;i++)assert.ok(centre(bands[i-1])<centre(bands[i]));
  }
});

const bantam=new Function(section('const GB108 = {','// Group B competition cars.')+
  'return bantam243;')();

test('Bantam 6X · B-277 overhangs include the airfoil and rear bumper',()=>{
  const d=bantam(),mm=x=>Math.round(x*1000),ends=[],points=[];
  const sweep=(s,kind,sd,rows)=>points.push(...rows.flat());
  const prism=(s,poly,x0,x1,k,kind)=>{if(kind==='splitter')ends.push(...poly.map(p=>p[0]));};
  const make=new Function('sweep219','ckPrism',section('function aprons243(','function rim243(')+
    'return aprons243;')(sweep,prism);
  make({}, {},d.ribs[0].z,d.ribs.at(-1).z);
  const front=mm(Math.max(...ends)),rear=mm(Math.min(...points.map(p=>p[2])));
  assert.deepEqual([front-1206,-1206-rear,front-rear],[755,490,3657]);
  assert.equal(Math.max(...d.ribs.filter(p=>p.r).map(p=>mm(p.r+.02+p.rc))),1350);
});
test('Bantam 6X · 05/01 ER rear axle width and front trailing flare are distinct',()=>{
  const d=bantam(),widths=[],runs=[];
  const sweep=(s,k,sd,rows)=>{if(k==='flare')runs.push(rows.flat());};
  const arch=new Function('sweep219',section('function arch243(','function aprons243(')+
    'return arch243;')(sweep);
  for(const ai of [0,1]){
    const {r,cy,cyR}=d.wheelArch;
    const path=[[r,.222],[0,r+(ai?cyR:cy)],[-r,ai?.428:.222]];
    for(const sd of [1,-1])arch({},path,0,ai,sd,{},d.flareHW[ai]);
    const [left,right]=runs.splice(0);
    assert.deepEqual(right,left.map(([x,y,z])=>[-x,y,z]));
    const width=points=>Math.round(Math.max(...points.map(p=>p[0]))*2000);
    widths.push(width(left.filter(p=>p[2]===0)),width(left));
  }
  assert.deepEqual(widths,[1810,1860,1846,1846]);
});
test('Bantam 6X · the two hatch corners meet the roof and belt exactly',()=>{
  const d=bantam(),top=d.ribs.filter(p=>p.r).at(-1),bottom=d.ribs.find(p=>p.z<0&&!p.r);
  const [a,b]=[d.sail243[0],d.sail243.at(-1)];
  assert.deepEqual(a.slice(0,3),[top.z,top.wr/2,top.r]);
  assert.equal(b[0],bottom.z);
  assert.ok(Math.abs(b[1]-bottom.wb/2+.05)<1e-7);
  assert.ok(Math.abs(b[2]-bottom.b-.03)<1e-7);
  // An inclined post must be measured across the panes at equal heights.
  const [door,quarter]=d.windows.map(w=>w.pts);
  const zAt=([u,y],[v,t],h)=>u+(v-u)*(h-y)/(t-y);
  for(const h of [.875,1.071,1.271]){
    const front=zAt(door.at(-1),door.at(-2),h),rear=zAt(quarter[0],quarter[1],h);
    assert.ok(front-rear>.08 && front-rear<.09);
  }
  assert.deepEqual(cells.bantam_6x.map(c=>c[1]),['rev','none','tail','stop','none']);
});

test('Bantam 6X · the two roof rails meet the screen and taper to the hatch',()=>{
  const d=bantam(),r=d.ribs.filter(q=>q.r),[door,quarter]=d.windows.map(q=>q.pts);
  const [header,foot]=[d.sail243[0],d.sail243.at(-1)];
  assert.equal(d.pillarK.at(-2)[0],r[0].z);
  assert.equal(d.pillarK.at(-2)[1],r[0].r);
  assert.ok(Math.abs(header[3]-(r.at(-1).wr/2-d.glIn))<1e-8);
  for(let i=1;i<d.sail243.length;i++){
    const [z,x,h,w,y,c]=d.sail243[i],prev=d.sail243[i-1];
    assert.ok(z<prev[0] && x>prev[1] && h<prev[2]);
    assert.ok(x-w>=.05 && y>h && c>y);
  }
  assert.ok(foot[1]>header[1]);
  for(const pane of [door,quarter]){
    const heights=pane.map(p=>p[1]);
    assert.ok(Math.max(...heights)-Math.min(...heights)>.39);
  }
  assert.ok(quarter[0][0]<d.shut[1] && d.shut[1]<door.at(-1)[0]);
  assert.ok(quarter[1][0]<quarter[0][0] && door.at(-2)[0]<door.at(-1)[0]);
});

test('Bantam 6X · each rear lens rounds the outboard corner and keeps its inboard reverse section',()=>{
  const lamp=new Function(section('function bantamLens244(','function mambaLens236(')+'return bantamLens244;')();
  const [left,right]=[1,-1].map(sd=>lamp('tail',sd,.229,.151));
  // The factory applies the side transform after shape(). Both molds already encode handedness.
  assert.deepEqual([left.sd,right.sd],[1,1]);
  assert.deepEqual(left.shape(),right.shape().reverse().map(([x,y])=>[-x,y]));
  assert.equal(left.bend.d.length,12);
  assert.equal(left.bend.us.length,12);
  for(let i=0;i<left.bend.d.length;i++){
    const row=left.bend.d[i];
    assert.deepEqual(row,right.bend.d[i].slice().reverse());
    assert.ok(row[0]-row.at(-1)>.02);
  }
  assert.deepEqual(cells.bantam_6x[4],['tref','none',0,.39,.402,1]);
  const fog=lamp('rfog',1,.138,.065);
  assert.ok(fog.bend.d[3][3]-fog.bend.d[0][0]>.004);
  const [[,,a,b],[,,c,d]]=cells.bantam_6x;
  assert.deepEqual([a,b,c,d],[0,.39,.39,1]);
  const head=lamp('head',1,.216,.146).shape();
  assert.ok(Math.max(...head.filter(p=>p[1]>0).map(p=>p[0]))<Math.max(...head.map(p=>p[0])));
});

test('Bantam 6X · the radiator ramp falls into the bonnet between two raised shoulders',()=>{
  const shape=new Function(section('function bonnet244(','function bantamLens244(')+'return bonnet244;')();
  const sectionAt=u=>shape(u,[[.69,.82],[.64,.84],[.19,.85],[0,.85]]);
  const lip=sectionAt(1.4),well=sectionAt(1.365);
  assert.ok(lip[2][1]-well[2][1]>.05 && well[2][1]<sectionAt(1.292)[2][1]);
  assert.ok(well[1][1]>well[0][1] && well[1][0]>well[2][0]);
  assert.equal(well[2][1],well[3][1]);
  assert.equal(well[2][0]*2000,748);
});

test('Bantam 6X · factory assembly builds one set of intakes, glass seals and wing plates',()=>{
  const works=new Function(section('const GB107 = {','// Cabin fittings are built')+
    'return groupB107;')();
  const s={id:'bantam_6x',cls:'B'};
  const base={...bantam(),lamps:{rear:['pair',.672,.229,.151]},cockpit:{}};
  const car=fit(works(s,base));
  assert.deepEqual(car.aero.map(([name])=>name),['worksBody107','coachwork108']);
  assert.deepEqual(fit(car).aero,car.aero);
});

const corbeau=new Function(section('const GB108 = {','// Group B competition cars.')+
  'return corbeau247;')();

test('Corbeau Maxi · the bumper planes give the two overhangs on B-267 01/01 ET',()=>{
  const d=corbeau(),points=[];
  const sweep=(s,name,sd,rows)=>{if(name==='apron')points.push(...rows.flat());};
  const aprons=new Function('sweep219',section('function aprons247(','function rim247(')+
    'return aprons247;')(sweep);
  aprons({},{},d.ribs[0].z,d.ribs.at(-1).z);
  const mm=points.map(p=>Math.round(1000*p[2]));
  const f=Math.max(...mm),r=Math.min(...mm);
  assert.deepEqual([f-1215,-1215-r,f-r],[602,668,3700]);
  assert.equal(Math.max(...d.ribs.filter(q=>q.r).map(q=>Math.round(1000*(q.r+q.rc+.02)))),1320);
});

test('Corbeau Maxi · front and rear sections measure 1599 and 1769 mm through the arches',()=>{
  const d=corbeau(),{r,cy,cyR,open}=d.wheelArch;
  const runs=[],widths=[];
  const sweep=(s,k,sd,rows)=>{if(k==='flare')runs.push(rows.flat());};
  const arch=new Function('sweep219',section('function arch247(','function aprons247(')+
    'return arch247;')(sweep);
  for(const ai of [0,1]){
    const path=[[r,open],[r,cy],[0,(ai?cyR:cy)+r],[-r,cy],[-r,open]];
    for(const sd of [1,-1])arch({},path,0,ai,sd,{},d.flareHW[ai]);
    const [a,b]=runs.splice(0);
    assert.deepEqual(b,a.map(([x,h,z])=>[-x,h,z]));
    const width=points=>Math.round(Math.max(...points.map(p=>p[0]))*2000);
    widths.push(width(a.filter(p=>p[2]===0)),width(a));
  }
  assert.deepEqual(widths,[1599,1599,1769,1769]);
});

test('Corbeau Maxi · hatch posts join both roof corners and leave a continuous centre pillar',()=>{
  const d=corbeau(),top=d.ribs.filter(p=>p.r).at(-1),bottom=d.ribs.find(p=>p.z<0&&!p.r);
  const a=d.sail247[0],b=d.sail247.at(-1);
  const mm=q=>q.map(x=>Math.round(x*1000));
  assert.deepEqual(mm(a),mm([top.z,top.wr/2,top.r,top.wr/2-d.glIn,top.r+.012+top.rc/2,
    top.r+.02+top.rc,top.r+.02+top.rc]));
  assert.deepEqual(mm(b.slice(0,3)),mm([bottom.z,bottom.wb/2-.05,bottom.b+.03]));
  for(let i=1;i<d.sail247.length;i++){
    const [z,x,h,w,y,c]=d.sail247[i],prev=d.sail247[i-1];
    assert.ok(z<prev[0]&&x>prev[1]&&h<prev[2]&&w<x&&h<y&&y<c);
  }
  const [door,quarter]=d.windows.map(w=>w.pts);
  const zAt=([x,y],[u,v],h)=>x+(u-x)*(h-y)/(v-y);
  for(const h of [.88,1.06,1.24]){
    const gap=zAt(door.at(-1),door.at(-2),h)-zAt(quarter[0],quarter[1],h);
    assert.ok(gap>.059&&gap<.07);
  }
});

test('Corbeau Maxi · the two auxiliary pairs and two fog lamps stay on the car by day',()=>{
  const source=section("    case 'corbeau_maxi': {\n      const Y=C.pin","\n      break;");
  const calls=[],trays=[];
  const record=(kind,x,y,z,w,h)=>calls.push({kind,x,y,z,w,h});
  const build=new Function('lens','head','mir','on','L37','sweep219','ckCyl','ckBox','flat','grill','tray409',
    'const ckLerp=(a,b,t)=>a+(b-a)*t,body={begin(){},end(){},quad(){}},trim={},C={},B=[],K0=[],fine=false,zf=1.686,zr=-1.767;'+
    "switch('corbeau_maxi'){"+source+'\n}}');
  const noop=()=>{};
  build(record,(x,y,w,h)=>[-1,1].forEach(s=>record('head',s*x,y,0,w,h)),
    fn=>[-1,1].forEach(fn),(k,fn)=>fn(),{ts:'own',fg:'own'},noop,noop,noop,noop,noop,(_,sd,n,i,d)=>trays.push([sd,n,i,d]));
  assert.deepEqual(trays,[[-1,8,0,.022],[1,8,0,.022]]);
  for(const [kind,n] of Object.entries({head:2,aux:4,fog:2,tail:2,rfog:2})){
    const group=calls.filter(q=>q.kind===kind);
    assert.equal(group.length,n);
    for(const l of group)assert.ok(group.some(q=>q.x===-l.x&&q.y===l.y&&q.z===l.z));
  }
  assert.deepEqual(cells.corbeau_maxi.map(c=>c[1]),['tail','stop','none']);
});

test('Corbeau Maxi · the Group B assembly retains the dedicated roof and has no duplicate pods',()=>{
  const works=new Function(section('const GB107 = {','// Cabin fittings are built')+
    'return groupB107;')();
  const d=corbeau(),s={id:'corbeau_maxi',cls:'B'};
  const car=fit(works(s,{...d,lamps:{rear:['pair',.727,.081,.25]},cockpit:{}}));
  assert.deepEqual(car.aero.map(([name])=>name),['worksBody107','coachwork108']);
  assert.deepEqual(car.ribs,d.ribs);
  assert.deepEqual(car.wheelArch,d.wheelArch);
  assert.deepEqual(fit(car).aero,car.aero);
});

test('Corbeau Maxi · hatch glass ends above the lamp panel with a painted border on all sides',()=>{
  const {sail247,hatchBand,hatchGlass:[top,base]}=corbeau();
  const opening=sail247.filter(([z])=>z<=top&&z>=base);
  assert.equal(opening[0][0],top);
  assert.equal(opening.at(-1)[0],base);
  assert.ok(top<sail247[0][0]&&base>sail247.at(-1)[0]);
  for(const [,x,,w] of opening)assert.ok(x-w>.13);
  const [z,,height]=profiles.corbeau_maxi.tail.find(([mm])=>mm===Math.round(hatchBand*1000));
  assert.ok(z<base*1000);
  assert.ok(opening.at(-1)[6]-height/1000>.1);
  assert.ok(opening[0][6]-opening.at(-1)[6]>.33);
  assert.ok(opening.at(-1)[3]>opening[0][3]);
});

test('Corbeau Maxi · the centre of the bonnet drops into the outlet and rises to meet the lip',()=>{
  const sectionAt=new Function('ckLerp',section('function bonnet248(','function maxiLens248(')+'return bonnet248;')(
    (a,b,t)=>a+(b-a)*t);
  for(const [z,depth] of [[1.081,0],[1.227,29],[1.281,29],[1.309,0]]){
    const row=sectionAt(z,[[.64,.78],[.588,.79],[.175,.8],[0,.8]]);
    assert.equal(Math.round((.8-row[3][1])*1000),depth);
    for(let i=1;i<row.length;i++)assert.ok(row[i-1][0]>row[i][0]);
    if(depth)assert.ok(row[1][1]>row[2][1]+.03);
  }
});

test('Corbeau Maxi · mirrored main lenses and rear clusters wrap towards the wing',()=>{
  const lamp=new Function(section('function clipConvex(', '// the lamps\' light')+section('function maxiLens248(','function maxiOpening248(')+'return maxiLens248;')();
  for(const [kind,w,h] of [['tail',.092,.262],['head',.242,.156]]){
    const a={},b={},left=lamp(kind,1,w,h,a),right=lamp(kind,-1,w,h,b);
    const area=p=>Math.abs(p.reduce((v,[x,y],i)=>v+x*p[(i+1)%p.length][1]-y*p[(i+1)%p.length][0],0)/2);
    if(kind==='tail')for(const rec of [a,b]){
      assert.deepEqual(rec.facets.map(f=>f.index),[0,1,2]);
      assert.ok(Math.abs(rec.facets.reduce((v,f)=>v+area(f.poly),0)-area(left.shape()))<1e-10);
    }
    const {us,vs,d}=left.bend;
    assert.ok(us[0]<-w/2&&us.at(-1)>w/2&&vs[0]<-h/2&&vs.at(-1)>h/2);
    assert.deepEqual(us,right.bend.us.map(x=>-x).reverse());
    for(const [i,row] of d.entries()){
      assert.deepEqual(row,[...right.bend.d[i]].reverse());
      assert.ok(row.at(-1)<row[0]);
    }
    assert.ok(left.shape().every(([x,y])=>Math.abs(x)<=w/2&&Math.abs(y)<=h/2));
  }
});

test('Corbeau Maxi · front and rear arch crowns clear the running tyre through the full opening',()=>{
  const {r,cy,cyR}=corbeau().wheelArch;
  const opening=new Function(section('function maxiOpening248(','function arch247(')+'return maxiOpening248;')();
  for(const [rear,h] of [[false,cy],[true,cyR]]){
    assert.ok(opening(rear,0,h,r)<h+r);
    for(let i=0;i<=100;i++){
      const d=.31*i/100,y=opening(rear,d/r,h,r);
      assert.equal(y,opening(rear,-d/r,h,r));
      assert.ok(y>.31+Math.sqrt(Math.max(0,.31**2-d**2))+.01);
    }
  }
});

test('Corbeau Maxi · reflector cells stay separated from the existing glass and the night atlas',()=>{
  const layout=new Function('lamp37Big','cnv',section('const LENS_U =','\n')+
    section('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();');
  for(const big of [false,true]){
    const {cells:{bnBeam,coMain,coDrive,coFog,sdip,smain},Gp,W,half}=layout(()=>big,()=>[]);
    assert.ok(coMain.x>=bnBeam.x+bnBeam.w+2*Gp);
    assert.ok(coDrive.x>=coMain.x+coMain.w+2*Gp);
    assert.ok(coFog.x>=coDrive.x+coDrive.w+2*Gp);
    assert.equal(coDrive.w,coDrive.h);
    assert.equal(coFog.w,coFog.h);
    assert.ok(Math.abs(coMain.w/coMain.h-.242/.156)<.01);
    for(const cell of [sdip,smain])assert.equal(cell.w/cell.h,cell.asp);
    for(const cell of [coMain,coDrive,coFog]){
      assert.ok(cell.h>=(big?86:42));
      assert.ok(cell.x+cell.w+Gp<=W&&cell.y+cell.h+Gp<=half);
    }
  }
});
