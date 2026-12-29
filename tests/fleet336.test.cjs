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
const {rim223,veHigh336,vePan336,arch223,veEnd336}=new Function([
  'const ckLerp=(a,b,t)=>a+(b-a)*t,clamp=(x,l,h)=>Math.max(l,Math.min(h,x));',
  'const ckBox=(s,p,size)=>s.push([p,size]),ckCyl=(s,a,b,r)=>s.push([a,b,r]);',
  'const sweep219=(s,id,sd,rows)=>s.push({id,sd,rows});',
  fragment('const xeMix165=', 'const xeArc165='),
  fragment('function rim223('),fragment('function archWidth223('),
  fragment('const veHouse336=', 'function arch223('),
  fragment('function arch223('),fragment('function veEnd336('),
  'return {rim223,veHigh336,vePan336,arch223,veEnd336}'
].join('\n'))();
test('Vespera has two moulded wheel openings and shallow returns of consistent width',()=>{
  for(const k of [0,1]){
    const n=k?.905:.87,z=k?-.976:1.464;
    for(let i=0;i<430;i++)assert.ok(veHigh336(k,i*.001)>=veHigh336(k,(i+1)*.001));
    const path=Array.from({length:17},(_,i)=>[z+.04*(8-i),.699-.004*(i-8)**2]);
    for(const sd of [-1,1]){
      const shapes=[];
      arch223(shapes,path,z,k,sd,{},()=>.838,k?.91:.87);
      assert.equal(shapes[0].id,'flare');
      assert.ok(Math.abs(shapes[0].rows[8][2][0]-sd*n)<1e-6);
      for(const row of shapes[0].rows){
        assert.equal(row.length,5);
        for(const pt of row)assert.ok(pt.every(Number.isFinite));
        assert.ok(row[0][1]>row[2][1]);
      }
    }
  }
});
test('The Vespera floor narrows to a folded rim at both space frames',()=>{
  const axles=[[1.464],[-.976]];
  for(let i=-1529;i<=2253;i+=3){
    const z=i*.001;
    const P=[[0,.2],[.862,.234]];
    const row=vePan336(P,z,axles);
    for(const [j,[x,y,t]] of row.entries()){
      assert.ok(Number.isFinite(x+y)&&t===z);
      assert.deepEqual(row.at(-1-j),[-x,y,z]);
      if(j)assert.ok(row[j-1][0]<x);
    }
    if(axles.some(([a])=>Math.abs(z-a)<.32))assert.ok(row[3][0]<-.84);
  }
});
test('Ten front and twenty rear ventilation pockets share a five stud circle',()=>{
  const depths=[];
  for(const rear of [false,true]){
    const xyz=[],counts={};
    const T=(a,b,c,k)=>{
      xyz.push(a,b,c);
      counts[k]=(counts[k]||0)+1;
      assert.ok(a.every(Number.isFinite));
    };
    const s={tri:T,quad:(a,b,c,d,k)=>{T(a,b,c,k);T(a,c,d,k);}};
    rim223(s,(x,r,t)=>[x,r*Math.sin(t),r*Math.cos(t)],0,.205,{rim:[1,1,1]},rear);
    assert.equal(counts['0.46,0.175,0.052'],5*4);
    assert.equal(counts['0.011,0.011,0.012'],20+(rear?20:10)*6);
    depths.push(Math.min(...xyz.map(p=>p[0])));
  }
  assert.ok(depths[1]<depths[0]-.02);
});
test('The exposed selector cover follows the final drive and stays above the lower rail',()=>{
  const rows=[],coarse=[];
  veEnd336(rows,-1.454,1);veEnd336(coarse,-1.454,0);
  assert.ok(rows.length>coarse.length);
  for(const [a,b,d] of rows)for(const p of d?[a,b]:[a]){
    assert.ok(p.every(Number.isFinite));
    assert.ok(Math.abs(p[0])<.32 && p[1]>.23 && p[1]<.56 && p[2]<-1.2 && p[2]>-1.53);
  }
});
