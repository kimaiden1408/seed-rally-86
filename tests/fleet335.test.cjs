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
const {commonEdges150,ckCutSink,arPan335,arArch335,arHigh335}=new Function([
  'const ckLerp=(a,b,t)=>a+(b-a)*t,clamp=(x,l,h)=>Math.max(l,Math.min(h,x));',
  fragment('function ckKey112('), fragment('function ckFace106('),
  fragment('function commonEdges150('), fragment('function ckCutSink('),
  fragment('const xeMix165=', 'const xeArc165='),
  fragment('const arHouse335=', 'function fender219('),
  'return {commonEdges150,ckCutSink,arPan335,arArch335,arHigh335}'
].join('\n'))();
function surface(kind,p,pn,panes335) {
  return {parts:[{kind,start:0,end:pn.length}],p,c:p.map(()=>.5),d:[],g:[],
    b:new Array(3*pn.length).fill(0),pn,panes335};
}
test('A new vertex at a pillar retains the original pane label on both sides of a split',()=>{
  const body=surface('shell',[0,0,0, 1,0,0, .5,-1,0], [0]);
  const glass=surface('glass',[0,0,0, .5,0,0, 0,1,0, 0,0,1, 1,0,1, 0,1,1], [3,0],['L','rw']);
  commonEdges150(body,glass);
  assert.deepEqual(body.pn,[0,0]);
  const frame=surface('shell',[.25,0,1, 0,-1,1, 1,-1,1],[0]);
  commonEdges150(frame,glass);
  assert.deepEqual(glass.panes335,['L','rw','rw']);
  assert.deepEqual(glass.pn,[3,0,0]);
  assert.equal(glass.parts[0].end,3);
  commonEdges150(frame,glass);
  assert.equal(glass.p.length,27);
});
test('Repeated plane cuts on door glass keep panel and fracture arrays in sync',()=>{
  const g=surface('glass',[0,0,0,1,0,0,0,1,0, 2,0,0,3,0,0,2,1,0],[4,0],['R','ws']);
  g.g=Array(24).fill(1);
  g.d=g.g.map(()=>.2);
  for (const cut of [.47,2.34,.67,2.85]) {
    assert.ok(ckCutSink(g,0,cut,()=>true)>0);
    assert.equal(g.panes335.length,g.pn.length);
    assert.equal(g.parts[0].end,g.pn.length);
    assert.equal(g.g.length,12*g.pn.length);
    assert.equal(g.d.length,12*g.pn.length);
    for (let i=0;i<g.pn.length;i++) {
      const door=g.p[i*9]<1.7;
      assert.equal(g.panes335[i],door?'R':'ws');
      assert.equal(g.pn[i],door?4:0);
    }
  }
});
test('Ardent front and rear arch lips follow separate symmetric profiles',()=>{
  for (const i of [0,1]) {
    const top=arArch335(i,0);
    assert.ok(Math.abs(top-(i?.680:.704))<1e-6);
    assert.ok(arHigh335(i,0)>=.76);
    for(let j=1;j<=374;j++){
      const x=j*.001;
      assert.equal(arArch335(i,x),arArch335(i,-x));
      assert.ok(arArch335(i,x)<=arArch335(i,x-.001)+1e-9);
      assert.ok(arHigh335(i,x)>=arHigh335(i,x+.001));
    }
  }
});
test('Ardent wheel wells surround the rear brace and narrow into the shaft tunnel',()=>{
  const axles=[[1.06752],[-1.15648]];
  for(let i=-1964;i<=1835;i+=3){
    const z=i/1000,row=arPan335([[0,.24],[.75,.296]],z,axles);
    for(const [j,[x,y,t]] of row.entries()){
      assert.ok(Number.isFinite(x+y)&&t===z);
      assert.deepEqual(row.at(-1-j),[-x,y,z]);
      if(j)assert.ok(row[j-1][0]<x);
      if(Math.abs(z-axles[1][0]+.073)<.031&&Math.abs(x)>.26&&Math.abs(x)<.36)assert.ok(y>.505);
    }
  }
});
