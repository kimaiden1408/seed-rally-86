'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function part(first,last){
  const i=src.indexOf(first),j=src.indexOf(last,i+first.length);
  assert.ok(i>=0&&j>=0,first);
  return src.slice(i,j+last.length);
}
// Run the vehicle's actual forming code without a renderer. Keep the bulb
// descriptions so the cut line can be compared with the metal in front.
const {make,sink}=new Function([
  ...['ckSub','ckCross','ckDot','f2Oct'].map(k=>part('const '+k+' =','\n')),
  ...['ckFace106','ckSink','ckRot','ckBox','ckCyl','ckPrism','baySides106','utilityTube378',
      'f2Panel','worksMark303','clipConvex','f2BendAt','f2CutEdge','f2Cells','f2Offset','f2Lamp',
      'dome408','lampLip408','fastener409','profileRim409','rim410','utilityLens423'].map(k=>part('function '+k+'(','\n}')),
  part('const f2V = {','\n};'),
  part('const F2_LENS = {','\n};'),
  part('function f2Axes(n)','\n'),part('function f2LensAxes(n)','\n'),part('const f2Ring =','\n'),
  'const CK_PARTS={},spCol=()=>[.2,.3,.4],L37={works:true};',
  part('const spLamp =','\n'),
  part('CK_PARTS.spTactical =','\n};'),
  'return {make:CK_PARTS.spTactical,sink:ckSink}'
].join('\n'))();
function build(fine){
  const base=[.3,.33,.1],black=[.02,.02,.02];
  const car={body:sink('BodyMesh'),trim:sink('TrimMesh'),glass:sink('GlassMesh'),fine,lamps:[],
    addLamp(kind,p,n,r,w,h,rec){this.lamps.push({kind,p,n,r,w,h,...rec})},
    axles:[[2.08025]],mir:cb=>{cb(1);cb(-1)},C:{base,black,clear:base,lamp:base},K0:base};
  make(car,{});
  return car;
}
const full=build(true),low=build(false);
function points(car,part){
  const p=car.body.p,pts=[];
  for(let i=part.start*9;i<part.end*9;i+=3)pts.push(p.slice(i,i+3));
  return pts;
}
function extents(pts){
  return [0,1,2].map(i=>[Math.min(...pts.map(p=>p[i])),Math.max(...pts.map(p=>p[i]))]);
}
function closed(p){
  const edges=new Set();
  for(let i=0;i<p.length;i+=3){
    const q=p.slice(i,i+3).map(v=>v.map(x=>Math.round(x*1e6)).join(','));
    assert.equal(new Set(q).size,3);
    q.forEach((a,j)=>{
      const key=a+' '+q[(j+1)%3];
      assert.ok(!edges.has(key),'duplicate edge '+key);
      edges.add(key);
    });
  }
  for(const key of edges)assert.ok(edges.has(key.split(' ').reverse().join(' ')),'open edge '+key);
}
test('Independent access covers, grilles and lamp hardware have paired edges at both detail levels',()=>{
  for(const car of [full,low]){
    const groups={'louvred cover':2,'locker skin':2,'recessed latch':3,'marker shield':2,
      'retaining ring':4,'radiator grille':1,'perforated guard':1,'wing mirror':1,'splash curtain':4,
      'slotted plate':8,'flare':2};
    assert.equal(car.lamps.length,18);
    for(const l of car.lamps){
      if(l.kind==='head'){
        assert.ok(l.bend.us.length>=7&&l.sides>=32);
        assert.ok(l.bend.d[3][3]-l.bend.d[0][3]>.01&&l.reflectorDepth>.05);
      }else if(l.dome408){
        assert.ok(l.dome408.rise>0&&l.dome408.sides>=20);
      }else assert.ok(l.bend&&l.bend.d.flat().some(v=>v!==0));
    }
    assert.equal(car.body.parts.filter(p=>p.kind==='marker cup').length,8);
    assert.equal(car.body.parts.filter(p=>p.kind==='glass return').length,20);
    for(const [kind,n] of Object.entries(groups)){
      const pieces=car.body.parts.filter(p=>p.kind===kind);
      assert.equal(pieces.length,n,kind);
      for(const p of pieces)closed(points(car,p));
    }
  }
});
test('Each raised shield post reaches its own foot and saddle',()=>{
  const parts=full.body.parts.filter(p=>p.unit==='sp331.bow');
  const posts=parts.filter(p=>p.kind==='cylinder'),boxes=parts.filter(p=>p.kind==='box').map(p=>extents(points(full,p)));
  assert.equal(posts.length,2);
  for(const post of posts){
    const [[x0,x1],ys,[z0,z1]]=extents(points(full,post));
    for(const y of ys)assert.ok(boxes.some(([[a,b],[c,d],[e,f]])=>
      a<=x0&&x1<=b&&c<=y&&y<=d&&e<=z0&&z1<=f));
  }
});
test('The amber light stops at the upper edge of each half-moon shield',()=>{
  const lights=full.lamps.filter(q=>q.shieldEdge!=null);
  assert.equal(lights.length,2);
  for(const l of lights){
    const u='sp331.hood.lamps'+Math.sign(l.p[0]);
    const plate=full.body.parts.find(p=>p.unit===u&&p.kind==='marker shield');
    assert.ok(Math.abs(extents(points(full,plate))[1][1]-l.p[1]-l.shieldEdge)<1e-6);
  }
});
test('The simplified panels keep the same outline while omitting the slot returns',()=>{
  const covers=c=>c.body.parts.filter(p=>p.kind==='louvred cover');
  for(let i=0;i<2;i++){
    const a=points(full,covers(full)[i]),b=points(low,covers(low)[i]);
    assert.equal((a.length-b.length)/12,[84,52][i]);
    assert.deepEqual(extents(a),extents(b));
  }
});
