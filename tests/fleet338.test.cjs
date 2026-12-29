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
const {rim227,vePan336,haCrest338,haDoors233,haSelector233}=new Function('ckBox','ckCyl','f2Ring','f2Oct','f2Panel',[
  'const ckLerp=(a,b,t)=>a+(b-a)*t,clamp=(x,l,h)=>Math.max(l,Math.min(h,x))',
  fragment('function rim227('),fragment('function vePan336('),fragment('function haCrest338('),
  fragment('function haDoors233('),fragment('function haSelector233('),
  'return {rim227,vePan336,haCrest338,haDoors233,haSelector233}'
].join('\n'))((c,p,size)=>c.boxes.push([p,size]),()=>{},()=>[],()=>[],(c,p,x,y,n,r,k,name)=>c.card.push([p,name]));
test('Halberd five-spoke rims have open windows, opposite shared edges and four studs',()=>{
  for(const sd of [-1,1])for(const fine of [false,true]){
    const roots=new Set(),edges=new Map(),bolts=new Set(),rim=[1,1,1];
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
      for(const p of [a,b,c]){
        const r=Math.hypot(p[1],p[2]);
        if(Math.abs(r-.2032*.567)<.000001)roots.add(point(p.slice(1)));
        if(r<.031)assert.ok(p[0]*sd<=.076-.027);
      }
      drawn++;
    }
    rim227({tri,quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k);}},
      (x,r,t)=>[x*sd,r*Math.sin(t),r*Math.cos(t)],.075,.2032,{rim},fine,sd,true,.042);
    for(const pair of edges.values()){
      assert.ok(pair.length<=2);
      if(pair.length===2)assert.equal(pair[0],-pair[1]);
    }
    assert.equal(bolts.size,4);assert.equal(roots.size,10);
    assert.ok(drawn<=(fine?697:260));
  }
});
test('The twin shaft chase rises towards the engine without closing either tyre opening',()=>{
  const axles=[[1.2903],[-1.2397]];
  let prior=.5;
  for(let z=-.662;z<.75;z+=.005){
    const a=vePan336([[0,.207],[.821,.211]],z,axles,true,true);
    assert.equal(a.length,14);
    assert.ok(Math.abs(a[6][0])>.148&&a[6][1]>=.398&&a[6][1]<=prior);
    prior=a[6][1];
    for(const [j,[x,y,t]] of a.entries()){
      assert.ok(Number.isFinite(x+y)&&t===z);
      assert.deepEqual(a.at(-1-j),[-x,y,z]);
      if(j)assert.ok(x>a[j-1][0]);
    }
  }
  for(const [z] of axles){
    const a=vePan336([[0,.207],[.874,.749]],z,axles,true,true);
    assert.ok(a[3][0]<-.86&&a[3][1]>.75);
  }
});
test('The Halberd door cards are mirrored with the same physical holes and recesses',()=>{
  const c={boxes:[],card:[]},CARD={yT:.747,z0:-.367,z1:.827};
  haDoors233(c,{skin:[0,0,0]},.778,CARD,true);
  assert.equal(c.card.filter(q=>q[1]==='door aperture').length,6);
  assert.equal(c.card.filter(q=>q[1]==='door pressing').length,14);
  for(const [[x,y,z],k] of c.card){
    assert.ok(c.card.some(([[a,b,d],n])=>-x===a&&y===b&&z===d&&n===k));
    assert.ok(z>CARD.z0&&z<CARD.z1&&y<CARD.yT&&y>.368);
  }
});
test('The red transfer knob and folded boot share a centred base at both detail levels',()=>{
  const counts=[];
  for(const fine of [false,true]){
    const rows=new Map();
    let name;
    const cab={begin(k){name=k;},end(){name='';},quad(...args){
      if(!rows.has(name))rows.set(name,[]);
      rows.get(name).push(...args.slice(0,4));
    }};
    haSelector233(cab,()=>{},()=>{},.441,.484,.415,[],[],fine);
    const p=rows.get('transfer boot'),q=rows.get('selector');
    assert.ok(p.length&&q.length);
    for(const [x,y,z] of [...p,...q])assert.ok(x<0&&y>.435&&z>.392&&z<.5);
    assert.ok(Math.max(...p.map(v=>v[1]))<Math.min(...q.map(v=>v[1])));
    counts.push(p.length);
  }
  assert.ok(counts[1]>counts[0]);
});
