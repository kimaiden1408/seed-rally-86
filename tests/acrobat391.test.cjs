'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j);
}
const {angle,temp,status}=Function('clamp',section('function gcAngle266(','function gcPrint266(')+
 'return {angle:gcAngle266,temp:gcWater266,status:gcStatus391}')((v,a,b)=>Math.min(b,Math.max(a,v)));
const rows=f=>fs.readFileSync(path.join(__dirname,'../src/round391/'+f+'.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(a=>a.split(','));

test('Acrobat · 63 in-car and 78 bench marks follow the same clocked scale',()=>{
 const v=rows('angles');
 for(const [name,count,mean,peak] of [['driver',63,.18,.4],['catalogue',78,.40,1.4]]){
  const group=v.filter(t=>t[0]===name);
  assert.equal(group.length,count);
  const d=group.map(([,r,,,,,a])=>Math.abs(-angle(+r)*180/Math.PI-a));
  assert.ok(d.reduce((a,b)=>a+b)/d.length<mean);
  assert.ok(Math.max(...d)<peak);
 }
 for(const t of [40,60,80,90,100,110,120])assert.ok(temp(t-1)>temp(t)||t===40);
 assert.ok(Math.abs(temp(120)*180/Math.PI+44)<1e-7);
});

test('Acrobat · four shifts are separate from the two setting indicators and two warnings',()=>{
 const q={x:0,y:80,z:1},d={gc266:{value:q},st389:{value:0}};
 const read=(n,c)=>{q.x=n;status(d,c);return d.st389.value};
 for(const [r,w]of [[0,0],[5199,0],[5200,1],[5800,3],[6400,7],[7000,15],[8900,15]])assert.equal(read(r),w);
 for(let g=0;g<=600;g+=100)for(let p=2000;p<=20000;p+=100)for(const b of [-1,0,1]){
  for(let k=0;k<=3;k++){
   const r=p-g*k+b;
   assert.equal(read(r,{gap391:g,point391:p}),[p-3*g,p-2*g,p-g,p].reduce((z,v,i)=>z+(r>=v?2**i:0),0));
  }
 }
 for(const [i,m] of [[0,0],[1,16],[2,128],[3,144]])assert.equal(read(7200,{adjust391:i}),15+m);
 q.z=.75;assert.equal(read(20),32);
 q.y=103;assert.equal(read(20),96);
 q.z=.75001;assert.equal(read(20),64);
 assert.equal(read(20,{check391:true}),2303);
 assert.equal(read(7200,{check391:true,isolate391:true}),-1);
});

test('Acrobat · the front corner is a parking light and the indicator is mounted on the bumper',()=>{
 const slots=section('const rows=[];\n            for(let i=0;i<=10;i++){\n              const f=i/10,t=.061','          body.begin(\'corner slots\'');
 assert.ok(slots.includes("indicator391=[['bumperF',0,rows]]"));
 assert.ok(html.includes("rig.park391&&front&&cell==='rev'"));
 assert.ok(html.includes('rig.park391?.31'));
});
