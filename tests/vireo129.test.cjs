'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function block(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return html.slice(i,j);
}
// Exercise the shipped lamp builder without rendering or loading Three.
const {lens,shape,at}=new Function([
  block('function clipConvex(', 'const LAMP_K ='),
  block('function f2BendAt(', 'function f2BendShift('),
  block('function f2Offset(', 'function f2LensAxes('),
  block('function f2Cells(', 'function f2HalfAt('),
  block('const VIREO129 =', 'function vireoStrip129('),
  'return {lens:vireoLens129,shape:VIREO129,at:f2BendAt}'
].join('\n'))();
function area(q){
  return .5*Math.abs(q.reduce((sum,[x,y],i)=>{
    const [u,v]=q[(i+1)%q.length];return sum+x*v-y*u;
  },0));
}
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<=tol,x+' vs '+y);
const noop=()=>{};
const mir=fn=>{fn(1);fn(-1);};
const sink={begin:noop,end:noop,tri:noop,quad:noop};
for (const kind of ['head','tail']){
  test('206 WRC '+kind+' lens covers the entire seal and mirrors its folded surface',()=>{
    const lamps=[];
    lens({axles:[[1.086],[-1.382]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
      addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})},kind==='tail');
    assert.equal(lamps.length,2);
    const [a,b]=lamps;
    assert.equal(a.id,kind);
    const spec=shape[kind];
    near(a.p[0],-b.p[0]);
    near(a.p[2],b.p[2]);
    const expected=kind==='head'?['main','head','none']:['tail','rev','tail','none'];
    assert.deepEqual(a.cells.map(q=>q[1]),expected);
    for(const l of lamps){
      near(l.facets.reduce((sum,q)=>sum+area(q.poly)*1e6,0),area(spec.edge));
      for(const {poly,uv} of l.facets){
        assert.ok(area(poly)>0);
        for(const [x,y] of poly){
          assert.ok((x-uv[0])*(x-uv[1])<=0 && (y-uv[2])*(y-uv[3])<=0);
          near(at(a.bend,x,y),at(b.bend,-x,y));
        }
      }
    }
    const offsets=a.facets.flatMap(f=>f.poly.map(([x,y])=>at(a.bend,x,y)));
    assert.ok(Math.max(...offsets)-Math.min(...offsets)>.28);
  });
}

test('25/04 WR front opening projects to 1116 by 192 mm and 1848 square centimetres',()=>{
  const lip=shape.mouth.filter(row=>row.length===4);
  const xy=lip.map(([x,,b])=>[x,b]).concat(lip.reverse().map(([x,,,t])=>[x,t]));
  near(2*Math.max(...xy.map(q=>q[0])),1116);
  const ys=xy.map(q=>q[1]);
  near(Math.max(...ys)-Math.min(...ys),192);
  near(2*area(xy)/100,1848,.01);
});
