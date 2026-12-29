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
// Read the production generators with a small recording mesh. The ring
// joints must agree on position and winding even on the mirrored wheels.
const {rim,shield,restore,section,stations}=new Function([
  fragment('function keRim198('),fragment('function tsShield340('),fragment('function restoreFits155('),
  fragment('const xeMix165=', 'const xeArc165='),
  fragment('function keStyle198()', 'function keHull198('),
  'return {rim:keRim198,shield:tsShield340,restore:restoreFits155,section:keSection198,stations:keU198}'
].join('\n'))();
function recorder(){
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
}
test('Tasman front trunk has three staggered rows of 38 mm openings with continuous flanges',()=>{
  const mesh=recorder(),skin={},edge={};
  shield(mesh,p=>p,skin,edge);
  const loops=mesh.loops(),holes=loops.filter(l=>l.length===16);
  assert.equal(loops.length,18);
  assert.equal(holes.length,17);
  const rows=new Map();
  for(const ring of holes){
    const x=Math.round(ring.reduce((a,p)=>a+p[0],0)/16);
    const z=Math.round(ring.reduce((a,p)=>a+p[2],0)/16);
    for(const p of ring)assert.ok(Math.abs(Math.hypot(p[0]-x,p[2]-z)-19)<1e-6);
    if(!rows.has(z))rows.set(z,[]);
    rows.get(z).push(x);
  }
  assert.deepEqual([...rows.values()].map(r=>r.length),[6,5,6]);
  assert.equal(rows.get(1197)[0]-rows.get(1103)[0],35);
  assert.ok(mesh.faces.filter(p=>p.k===skin).every(p=>p.nr[1]>0));
});
test('Tasman wheels keep all five windows open with a deeper rear dish and five studs on a 130 mm circle',()=>{
  for(const sd of [-1,1])for(const rear of [false,true])for(const fine of [false,true]){
    const mesh=recorder(),paint={},xf=rear?.1065:.0915,rad=.203;
    rim(mesh,(x,r,a)=>[sd*x,r*Math.sin(a),r*Math.cos(a)],xf,rad,null,30,xf+.011,{rim:paint},rear,true,fine);
    const rr=p=>Math.hypot(p[1],p[2]),loops=mesh.loops();
    const windows=loops.filter(q=>q.length===6&&q.every(p=>rr(p)>.08));
    assert.equal(windows.length,fine?0:5);
    // Project the actual triangles along the axle so a false dark
    // patch or a plate behind a window fails as well.
    function covered(r,a){
      const y=r*Math.cos(a),z=-r*Math.sin(a);
      const side=(p,q)=>(q[1]-p[1])*(z-p[2])-(q[2]-p[2])*(y-p[1]);
      return mesh.faces.some(({a,b,c})=>{
        const signs=[side(a,b),side(b,c),side(c,a)];
        return Math.min(...signs)>=-1e-10||Math.max(...signs)<=1e-10;
      });
    }
    for(let i=0;i<5;i++){
      assert.equal(covered(rad*.6,i*.4*Math.PI),false);
      assert.equal(covered(rad*.6,(i+.5)*.4*Math.PI),true);
    }
    const dish=Math.max(...mesh.faces.filter(f=>f.k===paint&&rr(f.a)<1e-6).map(f=>sd*f.a[0]));
    assert.ok(Math.abs(dish-xf+(rear?.025:.008))<1e-6);
    for(const pts of windows)assert.ok(pts.every(p=>rr(p)<.8*rad));
    assert.equal(loops.filter(q=>q.length===30&&q.every(p=>Math.abs(rr(p)-rad)<1e-7)).length,fine?2:1);
    const studs=mesh.faces.filter(f=>[f.a,f.b,f.c].some(p=>Math.abs(rr(p)-.065)<1e-7));
    assert.equal(studs.length,30);
    for(const q of mesh.faces.filter(f=>f.k===paint))assert.ok(q.nr[0]*sd>0);
    assert.equal(mesh.faces.length,fine?914:408);
  }
});
test('Tasman wing and pillar surfaces stay ordered across both wheel openings and the door step',()=>{
  const rows=stations.map(u=>section(u,true).pts);
  for(let i=1;i<rows.length;i++)for(let j=4;j<19;j++){
    const mesh=recorder();
    mesh.quad(rows[i-1][j],rows[i][j],rows[i][j+1],rows[i-1][j+1]);
    for(const {nr:[x,y]}of mesh.faces)assert.ok(-x>0||-y>0,`${stations[i]} ${j}`);
  }
  for(const [u,width]of [[0,853],[2272,875]])assert.equal(section(u,true).pts[4][0],width);
});
test('Either previous Tasman aerial key restores a single broken antenna without affecting other models',()=>{
  const dv={fits:['antenna','mirrorL','antenna0','antenna1'].map(key155=>({key155}))};
  const rig={design:{ts239:true},dv,oldFits155:[1,0,0]};
  const v={fitKeys155:['mirrorL','antenna1','antenna0','missing']};
  assert.deepEqual(restore(rig,v),[1,0]);
  assert.deepEqual(restore(rig,{fits:[2,1,0]}),[0,1]);
  assert.deepEqual(restore({design:{},dv},v),[1,3,2]);
});
