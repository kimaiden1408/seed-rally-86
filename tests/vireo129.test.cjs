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
const {lens,shape,quintel,at}=new Function([
  block('function clipConvex(', 'const LAMP_K ='),
  block('function f2BendAt(', 'function f2BendShift('),
  block('function f2Offset(', 'function f2LensAxes('),
  block('function f2Cells(', 'function f2HalfAt('),
  block('const VIREO129 =', 'function wrcStrip130('),
  block('const XSARA130 =','function quintelBumpers130('),
  'return {lens:wrcLens130,shape:VIREO129,quintel:XSARA130,at:f2BendAt}'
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
for (const [name,model,expectedTail,minWrap] of [
  ['206 WRC',shape,['tail','rev','tail','none'],.28],
  ['Xsara WRC',quintel,['tail','rev','rfog','none'],.21]
]) for (const kind of ['head','tail']){
  test(name+' '+kind+' lens covers the entire seal and mirrors its folded surface',()=>{
    const lamps=[];
    lens({axles:[[1.086],[-1.382]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
      addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})},kind==='tail',model);
    assert.equal(lamps.length,2);
    const [a,b]=lamps;
    assert.equal(a.id,kind);
    const spec=model[kind];
    near(a.p[0],-b.p[0]);
    near(a.p[2],b.p[2]);
    const expected=kind==='head'?['main','head','none']:expectedTail;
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
    assert.ok(Math.max(...offsets)-Math.min(...offsets)>minWrap);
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

test('Xsara 01/01 WR clear aperture areas from the rendered station tables',()=>{
  const projected=rows=>{
    const points=rows.map(([x,b])=>[x,b]).concat(rows.slice().reverse().map(([x,,t])=>[x,t]));
    return area(points)/100;
  };
  const {mouth,duct,vent}=quintel;
  near(2*projected(mouth.map(([x,z,b,t])=>[x,b,t])),1640,.01);
  near(duct.at(-1)[0]-duct[0][0],120);
  near(projected(duct),78,.01);
  near(vent.at(-1)[0]-vent[0][0],276);
  near(projected(vent),473,.01);
});
