const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = require('node:fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function cut(a,b='\n'){
  const i=html.indexOf(a),j=html.indexOf(b,i+1);
  assert.ok(i>0&&j>i,a);
  return html.slice(i,j);
}
const fixture=Function('ck74On','L37',[
  cut('const f2V = {','\n};')+'\n};',
  cut('function f2Axes(n) {'),cut('function f2LensAxes(n) {'),
  cut('function f2Offset(Q, e) {','\n}')+'\n}',
  cut('const f2Ring = '),cut('const f2Oct = '),cut('function lampSides106('),
  ...['clipConvex','f2BendAt','f2CutEdge','f2Cells'].map(name=>cut('function '+name+'(', '\n}')+'\n}'),
  cut('const fogUnits398=', 'function lampSegments('),
  'return {fogUnits398,socket398,fogShell398,f2Ring,f2V,f2LensAxes,lampSides106,f2Cells,f2BendAt}'
].join('\n'));
const C={base:[1,.9,.2],pin:[.5,.5,.5]};
const cars=[4,...Array.from({length:22},(_,i)=>i+11)];
function mock(lib,n,sign,night=false){
  const dir=lib.f2V.norm([.129*sign,.024,1]);
  return lib.socket398(n,{kind:'fog',n:dir,...lib.f2LensAxes(dir),p:[sign*.5,.38,1.92],r:.08,shield119:!night&&n!==4},C,night);
}
function key(v){return v.map(p=>Math.round(p*1e7)).join(',')}
function shell(lib,l){
  const p=[],idx=[];
  lib.fogShell398(l,(xyz,n,t)=>{
    assert.ok(Math.abs(Math.hypot(...n)-1)<1e-6);
    assert.ok(xyz.every(Number.isFinite)&&t.every(Number.isFinite));
    return p.push(xyz)-1;
  },idx);
  // Complete the housing with the very same lens outline. The face
  // renderer uses a centre fan for circles and a corner fan otherwise.
  const loop=l.poly||lib.f2Ring(l.r,lib.lampSides106(l.r)),m=loop.length;
  const v=lib.f2V;
  const ring=loop.map(([x,y])=>p.push(v.add(v.add(l.p,v.mul(l.ax,x)),v.mul(l.ay,y)))-1);
  if(l.sealGrid439){
    // Close the real split seam with the curved face, preserving every
    // edge subdivision. A fan across the eight original points misses it.
    for(const cell of lib.f2Cells(loop,l.bend)){
      const points=cell.map(([x,y])=>{
        const d=lib.f2BendAt(l.bend,x,y);
        return p.push(l.p.map((a,j)=>a+l.ax[j]*x+l.ay[j]*y+l.n[j]*d))-1;
      });
      for(let j=2;j<points.length;j++)idx.push(points[0],points[j-1],points[j]);
    }
  }else if(l.poly){
    for(let i=2;i<m;i++)idx.push(ring[0],ring[i-1],ring[i]);
  }else{
    const c=p.push(l.p)-1;
    for(let i=0;i<m;i++)idx.push(c,ring[i],ring[(i+1)%m]);
  }
  const edges=new Set();
  let volume=0,minArea=1;
  for(let i=0;i<idx.length;i+=3){
    const [a,b,c]=idx.slice(i,i+3).map(j=>p[j]);
    const normal=v.cross(v.sub(b,a),v.sub(c,a));
    minArea=Math.min(minArea,.5*Math.hypot(...normal));
    volume+=v.dot(v.sub(a,l.p),normal)/6;
    for(const [j,k] of [[a,b],[b,c],[c,a]]){
      const e=key(j)+'>'+key(k);
      assert.equal(edges.has(e),false,e);
      edges.add(e);
    }
  }
  assert.ok(volume>.000015&&minArea>1e-7);
  for(const e of edges)assert.ok(edges.has(e.split('>').reverse().join('>')),e);
  return {volume,triangles:idx.length/3,loop:m,pts:new Set(p.map(key))};
}

test('Kaiser curved low lamps share all 24 glass edge segments with the recessed casing',()=>{
  const lib=fixture(()=>true,{fg:'own'});
  const grid=Function(cut('const us=[-.0905,-.0855,-.067', "c.addLamp('fog'")+'return {us,vs,d}')();
  assert.equal(lib.f2BendAt(grid,0,0),.0038);
  for(const night of [false,true])for(const sign of [-1,1]){
    const l=mock(lib,14,sign,night);
    const body=shell(lib,{...l,bend:grid,sealGrid439:true});
    assert.equal(body.triangles,24*5+92);
    assert.equal(l.shield119,!night);
  }
});

test('Optional fog inserts keep both lens seams closed, outward and symmetric on each tier',()=>{
  for(const high of [false,true]){
    const lib=fixture(()=>high,{fg:'own'});
    assert.deepEqual(Object.keys(lib.fogUnits398).map(Number),cars);
    for(const id of cars){
      const L=mock(lib,id,1),R=mock(lib,id,-1);
      assert.ok(L.shield119&&R.shield119);
      const a=shell(lib,L),b=shell(lib,R);
      assert.ok(Math.abs(a.volume-b.volume)<1e-10);
      assert.equal(a.triangles,L.poly?6*a.loop-4:6*a.loop-2);
      assert.equal(a.triangles,b.triangles);
      assert.ok(a.triangles<=94);
      for(const point of a.pts){
        const [x,y,z]=point.split(',');
        assert.ok(b.pts.has([-x,y,z].join(',')),id+' '+point);
      }
    }
  }
});

test('Inset rectangular lamps use their cut corners and the two projecting units keep full depth',()=>{
  const lib=fixture(()=>true,{fg:'own'});
  const expected=[[14,181,72],[15,160,81],[23,100,69],[24,104,86],[26,145,96],[31,166,106]];
  for(const [id,w,h]of expected){
    const l=mock(lib,id,1);
    assert.deepEqual([Math.round(l.w*1000),Math.round(l.h*1000),l.poly.length],[w,h,8]);
  }
  // Sorrel's smaller barrel returns behind the bumper lip on each side.
  for (const side of [-1,1]) {
    const l=mock(lib,20,side);
    assert.deepEqual([l.r,l.shroud398.rim,l.shroud398.depth],[.099,.011,.171]);
    const seat=l.p[2]-l.shroud398.depth*l.n[2];
    assert.ok(Math.abs(seat-(1.92-.117))<.001);
  }
  assert.equal(mock(lib,29,1).shroud398.depth,.184);
});

test('Only the two fixed night inserts share the new housing and ordinary lamps pass through',()=>{
  const lib=fixture(()=>true,{fg:'own'});
  for(const n of cars){
    const lamp=mock(lib,n,1,true);
    assert.equal(!!lamp.shroud398,n===13||n===14,n+' night');
    assert.equal(lamp.shield119,false);
    for(const kind of ['main','tail','head','aux','stop','rev','rfog','none']){
      const q=Object.freeze({kind,shield119:true});
      assert.equal(lib.socket398(n,q,C,false),q);
    }
  }
  assert.equal(mock(fixture(()=>true,{fg:'other'}),4,1).shroud398,undefined);
  assert.equal(mock(lib,10,1).shroud398,undefined);
});
