'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
function fragment(start, end='\n}') {
  const i=source.indexOf(start), j=source.indexOf(end,i+start.length);
  assert.ok(i>=0 && j>i, start);
  return source.slice(i, j + (end==='\n}' ? 2 : 0));
}
const {rim227,peBreak337,vePan336,bonnet228}=new Function([
  'const ckLerp=(a,b,t)=>a+(b-a)*t,clamp=(x,l,h)=>Math.max(l,Math.min(h,x))',
  fragment('function rim227('),fragment('function peBreak337('),
  fragment('function vePan336('),fragment('function bonnet228('),
  'return {rim227,peBreak337,vePan336,bonnet228}'
].join('\n'))();
test('Petrel spoke windows have shared, opposite edges on both faces and detail levels',()=>{
  for(const sd of [-1,1])for(const fine of [false,true]){
    const edges=new Map(),bolts=new Set(),rim=[1,1,1];
    const point=p=>p.map(x=>Math.round(x*1e6)).join(',');
    let drawn=0;
    function tri(a,b,c,k){
      const [x,y,z]=b.map((n,i)=>n-a[i]),[u,v,w]=c.map((n,i)=>n-a[i]);
      const nx=y*w-z*v;
      assert.ok(Math.hypot(nx,z*u-x*w,x*v-y*u)>.00002);
      if(k===rim)assert.ok(nx*sd>0);
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        const A=point(p),B=point(q),id=A<B?A+'/'+B:B+'/'+A;
        if(!edges.has(id))edges.set(id,[]);
        edges.get(id).push(A<B?1:-1);
        if(Math.abs(Math.hypot(p[1],p[2])-.053)<1e-6)bolts.add(point(p));
      }
      drawn++;
    }
    rim227({tri,quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k);}},
      (x,r,t)=>[x*sd,r*Math.sin(t),r*Math.cos(t)],.075,.216,{rim},fine,sd);
    for(const pair of edges.values()){
      assert.ok(pair.length<=2);
      if(pair.length===2)assert.equal(pair[0],-pair[1]);
    }
    assert.equal(bolts.size,4);
    assert.ok(drawn<=(fine?724:280));
  }
});
test('Petrel bonnet shut meets the original strip outside the recessed press',()=>{
  const U=[[.743,.754],[.638,.761],[.442,.764],[0,.766]];
  for(let i=800;i<=1790;i++){
    const u=i/1000;
    const P=Array(8).fill(null).concat(bonnet228(u,U));
    const [x,y]=peBreak337(P,u),[a,b]=P[8],[c,d]=P[9];
    assert.ok(c<=x&&x<a&&Math.abs((a-c)*(y-d)-(b-d)*(x-c))<1e-12);
    if(i<=815||i>=1779)assert.deepEqual([x,y],P[9]);
    if(i>980&&i<1470)assert.ok(x>c+.09);
  }
});
test('Petrel central tunnel clears the shaft and both wheel openings fold back at the axles',()=>{
  const axles=[[1.3716],[-1.1684]];
  for(let i=-1760;i<=2010;i+=4){
    const z=i*.001,near=axles.some(([p])=>Math.abs(p-z)<.35);
    const row=vePan336([[0,.2],[near?.842:.761,.225]],z,axles,true);
    for(const [j,[x,y,t]] of row.entries()){
      assert.ok(Number.isFinite(x+y)&&t===z);
      assert.deepEqual(row.at(-1-j),[-x,y,z]);
      if(j)assert.ok(row[j-1][0]<x);
      if(Math.abs(x)<.14)assert.ok(y>=.342);
    }
    if(near)assert.ok(row[3][0]<-.83);
  }
});
