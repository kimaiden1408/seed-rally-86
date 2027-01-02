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
  section('const f2Ring =','\n'),
  section('function clipConvex(', 'const LAMP_K ='),
  section('const LAMP_KIND =','\n'),
  section('const TURN_WINDOWS380=','function circuitMap379('),
  section('function lampSegments(', 'function lensBoundary394('),
  section('function lamp37Faces(', 'const lamp37Big =')
].join('\n');

test('The amber cover ends above the pressed lower shield on both wings',()=>{
  const [glass,lid,edge]=new Function(geometry+'\n'+section('const turns=28,r=.067',"socket('head',[x(.723)")+
    'return [glass,lid,edge]')();
  assert.ok(glass.length>=17&&lid.length>=11&&edge<0);
  assert.ok(glass.every(([x,y])=>y>=edge-1e-6&&Math.hypot(x,y)<=.067001));
  assert.ok(lid.every(([x,y])=>y<=edge-.0009&&Math.hypot(x,y)<=.070001));
  assert.ok(Math.min(...glass.map(p=>p[1]))<0);
});

test('Every rear optical window fits between the step support and the fixed ladder',()=>{
  const code=section('const rear=A(5.106);', "  ckBox(trim,[0,.715,rear-.046]");
  const collect=new Function(`
    const A=t=>-t,unit=()=>{},ckBox=()=>{},shackle=()=>{},body={},trim={};
    const c=[],back=[0,0,-1],C={},red={},dk={},amber={},st={},ol={};
    const fastener409=()=>{},utilityLens423=(c,k,p,n,w,h,col,o)=>c.push([k,p,w,h,o]);
    ${code}
    return c;
  `);
  const lamps=collect();
  assert.equal(lamps.length,6);
  for(const sign of [-1,1]){
    const spans=lamps.filter(l=>l[1][0]*sign>0).map(([kind,[x,y],w,h,o])=>{
      const half=o.r||w/2;
      assert.ok(y+(o.r||h/2)<.805-.027/2);
      assert.ok(y-(o.r||h/2)>.675);
      if(w)assert.ok(o.sk>0&&o.sk<w*.5);
      return [Math.abs(x)-half,Math.abs(x)+half];
    }).sort((a,b)=>a[0]-b[0]);
    assert.equal(spans.length,3);
    assert.ok(spans[0][0]>(sign>0?.713+.012:.695+.009));
    assert.ok(spans[0][1]<spans[1][0]&&spans[1][1]<spans[2][0]);
    assert.ok(spans[2][1]<.968-.012);
  }
});

test('The paired van signals wrap below and outboard of the main reflectors',()=>{
  const code=part('CK_PARTS.spAmbulance =','    const head=[',"    spLamp(c,'none',side(s,1.312");
  const assembly=new Function('s',geometry+`
    const Z=z=>z,L=(a,b,u)=>a+(b-a)*u;
    const span=()=>{},lampSides106=()=>16,b={},ink=0,grey=0,chrome=0,tint=0,
      satin=0,smoke=0,bright=0,lip=0,C={lamp:0},c={},lamps=[];
    c.addLamp=(kind,p,n,r,w,h,o)=>lamps.push({kind,p,n,r,w,h,...o});
    const spLamp=(c,k,p,n,w,h,_,o)=>c.addLamp(k,p,n,o.r,w,h,o.rec);
    ${code}
    const segs=lampSegments(lamps);
    signalCells380({num380:53},segs);
    return segs;
  `);
  for(const s of [1,-1]){
    const pieces=assembly(s);
    assert.deepEqual(pieces.map(q=>q.g),[0,7,s>0?10:11,7,7]);
    const [beam,inner,signal]=pieces;
    assert.equal(beam.l.optics.caH4,'vanBowl');
    assert.ok(inner.l.p[0]*s<beam.l.p[0]*s);
    assert.ok(signal.l.p[0]*s>beam.l.p[0]*s&&signal.l.p[1]<beam.l.p[1]);
    for(const {skin380:q} of pieces.slice(1)){
      assert.ok(q.exposed393);
      assert.equal(q.stations[0].u,0);
      assert.equal(q.stations.at(-1).u,1);
      for(const [i,t] of q.stations.entries()){
        assert.ok(!i||t.u>q.stations[i-1].u);
        assert.ok(t.a[1]<t.b[1]);
        assert.ok(Math.abs(Math.hypot(...t.n)-1)<1e-6);
      }
    }
  }
});

test('The five red chambers follow a single stop switch and damage record',()=>{
  const code=section('const stop406=',"  mir(s=>{");
  const out=new Function(geometry+`
    const c={},Z=z=>z,ruby=0,lamps=[];
    const spLamp=(_,kind,p,n,w,h,k,o)=>lamps.push({kind,p,n,w,h,poly:o.shape(),...o.rec});
    ${code}
    const rig={lamps};
    turnWindows380(rig,53);
    const segments=lampSegments(lamps);
    signalCells380(rig,segments);
    return segments;
  `)();
  assert.equal(out.length,5);
  assert.equal(new Set(out.map(s=>s.l)).size,1);
  for(const [i,p] of out.entries()){
    assert.equal(p.g,9);
    assert.ok(Math.abs(p.x0-.117+i*.0468)<1e-6&&p.x1<p.x0);
    assert.ok(!i||Math.abs(p.x0-out[i-1].x1)<1e-6);
  }
});
