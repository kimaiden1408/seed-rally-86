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
const {rim235,vePan336,maDoors237,maFeet237}=new Function('ckBox','ckCyl','f2Ring','f2Oct','f2Panel',[
  'const ckLerp=(a,b,t)=>a+(b-a)*t,clamp=(x,l,h)=>Math.max(l,Math.min(h,x))',
  fragment('function rim235('),fragment('function vePan336('),
  fragment('function maDoors237('),fragment('function maFeet237('),
  'return {rim235,vePan336,maDoors237,maFeet237}'
].join('\n'))((c,p,size,k)=>c.boxes.push({p,size,k}),(c,a,b,r,k)=>c.tubes.push({a,b,r,k}));
const key=p=>p.map(x=>Math.round(x*1e6)).join(',');
test('Mamba castings have twenty vents with consistent returns and a five-stud pattern on each dish',()=>{
  for(const sd of [-1,1])for(const fine of [false,true])for(const rear of [false,true]){
    const bolts=new Set(),rim=[1,1,1],edges=new Map(),bead=new Set(),centres=[];
    let drawn=0;
    function tri(a,b,c,k){
      const [x,y,z]=b.map((n,i)=>n-a[i]),[u,v,w]=c.map((n,i)=>n-a[i]);
      const nx=y*w-z*v;
      assert.ok(Math.hypot(nx,z*u-x*w,x*v-y*u)>.00001);
      if(k===rim)assert.ok(nx*sd>0);
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        const A=key(p),B=key(q),id=A<B?A+'/'+B:B+'/'+A;
        if(!edges.has(id))edges.set(id,[]);
        edges.get(id).push({sign:A<B?1:-1,p,q});
        const r=Math.hypot(p[1],p[2]);
        if(Math.abs(r-.049)<1e-6)bolts.add(key(p));
        if(Math.abs(r-.2032)<1e-6)bead.add(key(p));
        if(r<1e-6)centres.push(sd*p[0]);
      }
      drawn++;
    }
    rim235({tri,quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k);}},
      (x,r,t)=>[x*sd,r*Math.sin(t),r*Math.cos(t)],.109,.2032,{rim},rear,fine,sd);
    const boundary=new Map();
    for(const pair of edges.values()){
      assert.ok(pair.length<=2);
      if(pair.length===2)assert.equal(pair[0].sign,-pair[1].sign);
      else{
        const {p,q}=pair[0],r=Math.hypot(p[1],p[2]);
        if(r>.11&&r<.19){
          assert.ok(!boundary.has(key(p)));
          boundary.set(key(p),key(q));
        }
      }
    }
    // The open edges run around the actual voids, never across them.
    assert.equal(boundary.size,80);
    for(let j=0;j<20;j++){
      const first=boundary.keys().next().value;
      let v=first;
      for(let i=0;i<4;i++){
        const next=boundary.get(v);
        assert.ok(next);
        boundary.delete(v);v=next;
      }
      assert.equal(v,first);
    }
    assert.equal(bolts.size,5);assert.equal(bead.size,40);
    assert.ok(Math.abs(Math.min(...centres)-(rear?.071:.096))<1e-6);
    assert.equal(drawn,fine?900:338);
  }
});
test('Mamba tunnel admits the offset outputs and leaves both wheel housings open',()=>{
  const axles=[[1.342],[-1.098]];
  for(let z=-.61;z<.88;z+=.004){
    const a=vePan336([[0,.207],[.817,.218]],z,axles,true,false,true);
    assert.equal(a.length,14);
    assert.ok(Math.abs(a[6][0])>=.19&&a[6][1]>.36);
    for(const [j,[x,y,t]] of a.entries()){
      assert.ok(Number.isFinite(x+y)&&t===z);
      assert.deepEqual(a.at(-1-j),[-x,y,z]);
      if(j)assert.ok(x>a[j-1][0]);
    }
  }
  for(const [z] of axles){
    const a=vePan336([[0,.207],[.887,.759]],z,axles,true,false,true);
    assert.ok(a[3][0]<-.87&&a[3][1]>.75);
  }
});
test('Both Mamba door cards carry the latch lead, grip and matching anchor eyes',()=>{
  const c={boxes:[],tubes:[]},CARD={yT:.802,z0:-.322,z1:.719};
  maDoors237(c,{skin:[0,0,0]},.793,CARD,true);
  assert.equal(c.tubes.filter(t=>t.r===.007).length,4);
  assert.equal(c.tubes.filter(t=>t.r===.009).length,2);
  for(const {a:[x,y,z],b,r} of c.tubes){
    assert.ok(c.tubes.some(({a,b:q,r:v})=>a[0]===-x&&a[1]===y&&a[2]===z&&v===r&&q[0]===-b[0]));
    assert.ok(z>CARD.z0&&z<CARD.z1&&y<CARD.yT&&y>.356);
  }
});
test('Navigator bottle has straps, saddles and a continuous line from the valve to the bulkhead',()=>{
  const c={boxes:[],tubes:[]};
  maFeet237(c,{rests:[]},.205,true);
  const straps=c.tubes.filter(q=>q.r===.076);
  assert.equal(straps.length,2);
  for(const {a,b} of straps)assert.ok(c.boxes.some(({p,size})=>p[0]>a[0]&&p[0]<b[0]&&size[2]>.14));
  const line=c.tubes.filter(t=>t.r===.005);
  assert.equal(line.length,5);
  for(let i=1;i<line.length;i++)assert.equal(key(line[i-1].b),key(line[i].a));
});
