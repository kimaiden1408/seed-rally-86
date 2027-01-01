'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return src.slice(i,j);
}
function part(start,a,b){
  const pos=src.indexOf(a,src.indexOf(start)),end=src.indexOf(b,pos);
  assert.ok(pos>=0&&end>pos,a);return src.slice(pos,end);
}
const geometry=[
  section('const f2V = {','// the nose and tail stations'),
  section('function f2Axes(n)','\n'),section('function f2LensAxes(n)','\n'),
  section('const f2Oct =','\n'),section('const f2Ring =','\n'),
  section('function clipConvex(', 'const LAMP_K ='),
  section('const LAMP_KIND =','\n'),
  section('const TURN_WINDOWS380=','function circuitMap379('),
  section('function lampSegments(', 'function lensBoundary394('),
  section('function lamp37Faces(', 'const lamp37Big =')
].join('\n');

const felucca=new Function('night',geometry+'\n'+[
  section('const xeMix165=', 'const xeArc165='),
  section('function f2BendAt(', '// a bend moved'),
  section('function lampLip408(', 'function quarterLamp408('),
  section('const feRake324=', '// At each sill station'),
  section('function profileRim409(','function feParts190('),
  section('function lampSwitch379(', 'function blendLight379('),
  `const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),f=xeLine165,R=2,A=1.458;
  const lamps=Array.from({length:night?10:6},(_,i)=>({kind:'head',p:[.5,.64,2],r:.075,n:[0,0,1]}));
  const P=(x,y,u)=>[x/1000,y/1000,A-feU324(y,u)/1000];
  const lamp=(kind,p,d,r,w,h,l)=>lamps.push({kind,p:P(...p),n:[0,0,d],ax:[1,0,0],ay:[0,1,0],r:r/1e3,w:w/1e3,h:h/1e3,...l});
  const steel=[],B={begin(name){this.name=name},quad(...q){steel.push([this.name,...q.slice(0,4)])},end(){}};
  const rear=[0,0,4],up=[0,-3,0],outside=[0,.5,0],seal=0,iron=0,ink=0,rib=0,silver=0,
        strip=()=>{},field=()=>{},cyl=()=>{},T=null;
  {`,
  part('function feParts190(','   const aperture=f2Oct(.117','   for(const x of [620,722])'),
  `}
  const tip=y=>f(y,[[633,2992],[724,2974],[802,2952],[879,2907]]);
  for(const s of [-1,1]){`,
  part('function feParts190(','     const lo=454,hi=494;', '     for(const t of [-1,1])fastener409('),
  part('function feParts190(','     // Each hatch lantern','     cyl([s*517,862,'),
  `}
  const rig={lamps};turnWindows380(rig,45);
  turnWindows380(rig,45);
  const cells=lampSegments(lamps);signalCells380(rig,cells);
  const groups=Array.from({length:12},(_,g)=>{
    const fixtures=cells.filter(s=>s.g===g);return {fixtures,count:fixtures.length};
  });
  rig.circuits379={groups};
  const cases=[];
  for(let bits=0;bits<32;bits++){
    const st=lampSwitch379({mode:'off'},rig,{},bits&1,0,0,0,bits&2,0,bits&4);
    st.turnL=bits&8;st.turnR=bits&16;
    const raw=[],F=[];lampOutput379(rig,st,raw,F,{uSide:{value:0}});
    cases.push({bits,F});
  }
  return {rig,cells,cases,get:f2BendAt,steel};`
].join('\n'));

test('Felucca keeps the saved turn indices and assigns each new unit to the part carrying it',()=>{
  for(const night of [false,true]){
    const {rig:{lamps,stock380:i},cells}=felucca(night);
    assert.equal(i,night?10:6);
    assert.equal(lamps.length,i+5);
    assert.deepEqual(lamps.slice(i).map(l=>[l.fitting155,l.panel155]),[
      ['bumperF',0],['bumperF',0],['bumperR',0],['',2],['',2]
    ]);
    const groups=lamps.slice(i).map(l=>cells.filter(s=>s.l===l).map(s=>s.g).sort((a,b)=>a-b));
    assert.deepEqual(groups,[[8,10],[8,11],[5],[4,8],[4,8]]);
    assert.ok(lamps[i+2].p[0]>.65);
    assert.ok(lamps[i+3].p[0]<0&&lamps[i+4].p[0]>0);
    assert.equal(new Set(lamps.slice(i).map(l=>l.key155)).size,5);
  }
});

test('Felucca keeps the plate and pilot circuit steady with reverse, fog and hazard combinations',()=>{
  for(const {bits,F} of felucca(true).cases){
    assert.equal(F[8],bits&3?.31:0);
    assert.equal(!!F[5],!!(bits&2));
    assert.equal(!!F[4],!!(bits&4));
    assert.equal(!!F[10],!!(bits&8));
    assert.equal(!!F[11],!!(bits&16));
  }
});

test('Felucca hatch lanterns have an inward return and a separate rear lens seated on the sloping panel',()=>{
  const {rig:{lamps},get,steel}=felucca(false);
  const rim=steel.filter(q=>q[0]==='glass return').flatMap(q=>q.slice(1));
  for(const l of lamps.slice(-2)){
    const [wide,slot]=l.facets;
    assert.ok(Math.abs(wide.uv[1]-wide.uv[0])>.06);
    assert.ok(Math.abs(slot.uv[1]-slot.uv[0])<.01);
    assert.ok(Math.abs(get(l.bend,slot.uv[0],0)-get(l.bend,slot.uv[1],0))>.018);
    for(const f of l.facets)for(const [x,y]of f.poly){
      const p=[l.p[0]+x,l.p[1]+y,l.p[2]-get(l.bend,x,y)];
      const d=Math.min(...rim.map(q=>Math.hypot(...p.map((v,i)=>v-q[i]))));
      assert.ok(d<.00016,d);
    }
  }
});
