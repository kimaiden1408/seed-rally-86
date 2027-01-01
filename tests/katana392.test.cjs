'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j);
}
const {angle,lights}=Function('clamp',section('function cpAngle270(','function cpPrint270(')+
 'return {angle:cpAngle270,lights:cpStatus392}')((v,a,b)=>Math.min(b,Math.max(a,v)));

test('Katana · oblique works reference and eleven 1,000 rpm graduations',()=>{
 const rows=fs.readFileSync(path.join(__dirname,'../src/round392/angles.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(v=>v.split(',').map(Number));
 assert.equal(rows.length,11);
 let sum=0;
 for(const [rpm,,,a,,mapped] of rows){
   const pos=360-angle(rpm)*180/Math.PI;
   assert.ok(Math.abs(pos-mapped)<1e-6);
   assert.ok(Math.abs(pos-a)<5.7);
   sum+=Math.abs(pos-a);
 }
 assert.ok(sum/rows.length<2.21);
});

test('Katana · independent warnings, combined driver alarm and display cutout',()=>{
 const q={x:0,y:79,z:0,w:11.8},d={cp270:{value:q},st389:{value:0}};
 const read=c=>{lights(d,c);return d.st389.value};
 assert.equal(read(),17);
 q.x=3700;q.z=3.6;q.w=14;assert.equal(read(),8);
 q.z=.75;assert.equal(read(),9);
 q.z=3;q.y=103;assert.equal(read(),11);
 q.x=7500;assert.equal(read(),15);
 q.w=12;assert.equal(read(),31);
 assert.equal(read({check392:true}),2079);
 assert.equal(read({check392:true,isolate392:true}),-1);
});

test('Katana · boot tail, fixed stop and clearance socket have different electrical assignments',()=>{
 const map=Function('LAMP_KIND',section('function signalCells380(', '    if(l.roof385)')+
 '  }\n}\nreturn signalCells380;')({head:0,tail:3});
 const rig={num380:12};
 for(const sign of [-1,1]){
  const cells=[['head',497,0,'hrect'],['tail',456,3,'tred'],['tail',646,3,'tred'],['tail',646,7,'tamb']].map(([kind,u,g,cell])=>({
   g,cell,l:{kind,facets:[],p:[.001*sign*u,.72,kind==='head'?1.7:-2.35],optics:{hrect:'cpH4',tred:'cpRed'}}
  }));
  map(rig,cells);
  assert.equal(rig.pilot392,true);
  assert.equal(cells[0].bulb[0],sign*.025);
  assert.deepEqual(cells.map(c=>c.dual380),[undefined,undefined,14,undefined]);
 }
});
