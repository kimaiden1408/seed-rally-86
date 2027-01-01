'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function clip(first,last){
 const i=html.indexOf(first),j=html.indexOf(last,i+first.length);
 assert.ok(i>=0&&j>i,first);
 return html.slice(i,j);
}
// Run the actual front-end builder with a recorder for its solid fittings.
const assemble=new Function([
  clip('function taStation320(','\n}')+'\n}',
  clip('function dome408(','\n}')+'\n}',
  'const xeInk165=[],xeRub165=[],xeDull165=[],xeMix165=(a,b,t)=>a+(b-a)*t,xeLine165=()=>0;',
  'function crest290(){} function worksMark303(){} function fastener409(){} function tray409(){}',
  'function ckBox(B,p,size){B.boxes.push({p,size})}',
  'function ckCyl(B,a,b,r){B.cylinders.push({a,b,r})}',
  'function rim410(B,l,profile){l.profile=profile}',
  clip('function taParts175('," mount('bumperR'")+'\n}',
  'return taParts175'
].join('\n'))();
function nose(night){
 const sink=()=>({parts:[],pn:[],boxes:[],cylinders:[],begin(){},quad(){},tri(){},end(){}});
 const body=sink(),lamps=[];
 const c={D:{taRows:[]},body,trim:sink(),axles:[[1.245]],night,C:{pin:[],band:[],white:[],base:[]},lamps,
  addLamp(kind,p,n,r,w,h,o){lamps.push({kind,p,n,r,w,h,...o})}};
 assemble(c,[{id:'hood',n:1},{id:'boot',n:2}],41);
 return {body,lamps};
}
test('Tartane keeps the night pair separate from the fixed lamps and bumper fogs',()=>{
 const day=nose(false).lamps,night=nose(true).lamps;
 assert.equal(day.length,6);
 assert.equal(night.length,8);
 assert.deepEqual(night.slice(0,6),day);
 assert.deepEqual(night.map(l=>l.fitting155),['','','','','bumperF','bumperF','lightPod','lightPod']);
 const envelope=l=>l.r+Math.max(...l.profile.map(x=>x[0]))/1000;
 for(const [i,a]of night.entries()){
  assert.ok(a.dome408.rise>.005&&a.r>a.dome408.rise);
  for(const b of night.slice(i+1)){
   assert.ok(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1])>envelope(a)+envelope(b),a.key155+' '+b.key155);
  }
 }
});
test('Tartane brackets stay behind the glass and turned rims return into the bowls',()=>{
 const {body,lamps}=nose(true);
 for(const light of lamps.filter(l=>l.fitting155)){
  const [x,y,z]=light.p;
  for(const {p,size}of body.boxes){
   const gap=i=>Math.max(0,Math.abs(p[i]-light.p[i])-.5*size[i]);
   if(Math.hypot(gap(0),gap(1))<light.r)assert.ok(p[2]+.5*size[2]<z,light.key155);
  }
  const [step,depth]=light.profile.at(-1);
  assert.ok(body.cylinders.some(({a,b,r})=>a[0]===x&&a[1]===y&&r>=light.r+step*.001&&
   a[2]<z-depth*.001&&b[2]>=z-depth*.001),light.key155);
 }
});
