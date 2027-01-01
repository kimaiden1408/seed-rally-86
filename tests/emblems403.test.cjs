'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function part(first,last){
  const i=src.indexOf(first),j=src.indexOf(last,i+first.length);
  assert.ok(i>=0&&j>=0,first);
  return src.slice(i,j+last.length);
}
const {seats,stamp,print,sink,marks}=new Function([
  ...['ckSub','ckCross','ckDot'].map(k=>part('const '+k+' =','\n')),
  ...['ckFace106','ckSink','clipConvex','facetPrint403','seat403'].map(k=>part('function '+k+'(','\n}')),
  part('const seats403={','\n};'),
  part('const marks290={','\n};'),
  part('function crest290(','\n}'),
  'return {seats:seats403,stamp:crest290,print:facetPrint403,sink:ckSink,marks:marks290}'
].join('\n'))();
function triangles(b,t){
 const out=[];
 for(let i=t.start*9;i<t.end*9;i+=9)
    out.push([0,3,6].map(j=>b.p.slice(i+j,i+j+3)));
 return out;
}
const signed=([a,b,c],x,y)=>(b[x]-a[x])*(c[y]-a[y])-(c[x]-a[x])*(b[y]-a[y]);
function closed(faces){
 const count=new Map();
 let volume=0;
 for(const [a,b,c] of faces){
   for(const [i,j] of [[a,b],[b,c],[c,a]]){
     const k=i+'|'+j;
     count.set(k,(count.get(k)||0)+1);
   }
   volume+=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);
 }
 assert.ok(volume>0);
 for(const [edge,value]of count){
   assert.equal(value,1);
   assert.equal(count.get(edge.split('|').reverse().join('|')),1);
 }
}
test('Body marks have unambiguous centres and closed, outward-wound backs on every mounting plane',()=>{
 const designs=Object.keys(marks);
 let solid=0,paint=0;
 for(const [id,entries]of Object.entries(seats)){
   const key=designs.find(k=>id.startsWith(k+'_'));
   assert.ok(key,id);
   for(const row of entries){
     assert.equal(entries.filter(r=>r.slice(0,3).every((v,j)=>Math.abs(v-row[j])<2)).length,1);
     if(typeof row[4]==='string'){paint++;continue}
     const which=marks[key][0],N=[8,7,5,5][which];
     assert.ok(row.length===9||row.length===8+N);
     assert.ok(row.slice(7).every(q=>Number.isFinite(q)&&q>0));
     const b=sink('BodyMesh');b.mounts403=entries;
     const z=Math.abs(row[3])-1,d=Math.sign(row[3]),x=(z+1)%3,y=(z+2)%3;
     // Exercise the rear-facing and mirrored frames. Use a skewed
     // carrier to ensure the new inlay remains on one plane.
     stamp(b,key,(u,v,h)=>{
       const p=row.slice(0,3).map(q=>q*.001);
       p[x]+=d*u;p[y]+=v;p[z]+=(h*.001+.16*v+.07*u)*d;
       return p;
     },.05,.035,null);
     assert.equal(b.parts.length,1);
     const faces=triangles(b,b.parts[0]),size=N*6-2;
     assert.ok(faces.length>size);
     closed(faces.slice(0,size));
     assert.ok(faces.slice(size).every(f=>d*signed(f,x,y)>0));
     solid++;
   }
 }
 assert.deepEqual([Object.keys(seats).length,solid,paint],[29,54,19]);
});
test('Ink follows each facet at a shallow lift and stops under the raised spine',()=>{
 const b=sink('BodyMesh'),ink=[.7,.5,.3];
 function plate(name,x0,x1,depth){
   b.begin(name,null,false,true);
   const f=(x,y)=>[x,y,depth+.03*x-.04*y];
   b.quad(f(x0,0),f(x1,0),f(x1,.08),f(x0,.08),ink);b.end();
 }
 plate('shell',-.1,.1,0);plate('spine',-.02,.02,.006);
 plate('unrelated',-.1,.1,.012);
 const glyph=[[-.08,.02,0],[.08,.02,0],[.08,.06,0],[-.08,.06,0]];
 const color=print(b,[0,.04,0],glyph,3,'shell|spine');
 b.begin('ink',null,false,true);color(glyph,ink,.48);b.end();
 const faces=triangles(b,b.parts.at(-1));
 let area=0,centre=0;
 for(const f of faces){
   const A=signed(f,0,1)/2;
   const raised=Math.abs(f.reduce((r,p)=>r+p[0],0)/3)<.02;
   assert.ok(A>0);area+=A;if(raised)centre+=A;
   for(const [x,y,z] of f)
     assert.ok(Math.abs(z-.03*x+.04*y-(raised?.006:0)-.00048)<1e-8);
 }
 assert.ok(Math.abs(area-.0064)<1.e-8);
 assert.ok(Math.abs(centre-.0016)<1.e-8);
});
test('The paired grille shares a centre seam, closed returns and a cropped lattice',()=>{
 const make=new Function('body','fine','zf','B','clipConvex','const flat=()=>{},c={},rake114=()=>.066,mir=f=>{f(1);f(-1)};'+
   part('      // One transverse moulding.','      apronMark290(c,\'ronin\'').split('      apronMark290(')[0]);
 const clip=new Function(part('function clipConvex(','\n}')+';return clipConvex')();
 for(const fine of [false,true]){
   const b=sink('BodyMesh');
   make(b,fine,1.6484,[.77,.78,.79],clip);
   const rim=b.parts.find(p=>p.kind==='grille bridge');
   assert.ok(rim.closed);
   const faces=triangles(b,rim);
   closed(faces);
   assert.ok(faces.length<=208);
   assert.equal(b.parts.filter(p=>p.kind==='grille mesh').length,fine?2:0);
   const dark=faces.filter((_,j)=>b.c[9*j]<.01);
   assert.equal(dark.length,28);
 }
});
