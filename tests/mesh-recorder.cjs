'use strict';
const assert = require('node:assert/strict');

// Record the production triangles, quantize to 0.1 micrometre and
// follow unmatched half-edges around each opening. Repeated edges,
// forks, inconsistent winding and zero area triangles fail the test.
module.exports = function recorder(){
  const edges=new Map(),faces=[];
  const key=p=>p.map(x=>Math.round(x*1e7)).join(',');
  const tri=(a,b,c,k)=>{
    const [x,y,z]=b.map((n,i)=>n-a[i]),[u,v,w]=c.map((n,i)=>n-a[i]);
    const nr=[y*w-z*v,z*u-x*w,x*v-y*u];
    assert.ok(Math.hypot(...nr)>1e-10,`${a} ${b} ${c}`);
    faces.push({a,b,c,nr,k});
    for(const [p,q] of [[a,b],[b,c],[c,a]]){
      const A=key(p),B=key(q),id=A<B?A+'/'+B:B+'/'+A;
      if(!edges.has(id))edges.set(id,[]);
      edges.get(id).push({A,B,p,q});
    }
  };
  const loops=()=>{
    const singles=new Map();
    for(const pair of edges.values()){
      assert.ok(pair.length<=2);
      if(pair.length===2)assert.equal(pair[0].A,pair[1].B);
      else{
        assert.ok(!singles.has(pair[0].A));
        singles.set(pair[0].A,pair[0]);
      }
    }
    const rings=[];
    while(singles.size){
      const ring=[],first=singles.keys().next().value;
      for(let v=first;;){
        const edge=singles.get(v);
        assert.ok(edge,v);
        singles.delete(v);
        ring.push(edge.p);
        v=edge.B;
        if(v===first)break;
      }
      rings.push(ring);
    }
    return rings;
  };
  return {tri,quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k);},begin(){},end(){},faces,loops};
};
