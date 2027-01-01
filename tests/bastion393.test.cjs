'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j);
}
const status=Function(section('function rsStatus393(','function rsPrint274(')+'return rsStatus393;')();

test('Bastion · telltales sample both lighting circuits, low voltage and oil pressure',()=>{
 const d={rs274:{value:{z:0,w:0}},lit:{value:[0,0,0,0]},st389:{value:0}};
 for(let i=0;i<32;i++){
  const turn=i&3;
  d.lit.value[0]=turn;d.lit.value[3]=i&4?.55:0;
  d.rs274.value.z=i&8?.75:.7501;
  d.rs274.value.w=i&16?12:12.01;
  status(d);
  assert.equal(d.st389.value,+!!turn+(i&4?2:0)+(i&8?8:0)+(i&16?4:0));
  status(d,{check393:true});assert.equal(d.st389.value,2063);
  status(d,{check393:true,isolate393:true});assert.equal(d.st389.value,-1);
 }
});

test('Bastion · bumper indicator and wing parking bulb are independent of each stop and fog filament',()=>{
 const map=Function('LAMP_KIND','signalPoints380',section('function signalCells380(','function stationFaces380(')+
   'return signalCells380;')({tail:3,none:7,drl:8,rfog:5},()=>{});
 for(const side of [-1,1]){
  const cluster={kind:'tail',p:[.661*side,.759,-2.19]};
  const cells=[{cell:'rev',g:7,l:{kind:'none',p:[.76*side,.661,1.72]}},
    {cell:'tamb',g:7,l:{kind:'none',skin380:{},p:[.685*side,.48,1.83]}},
    ...[-1,1].map(s=>({cell:'tred',l:cluster,g:3,poly:[[s*side*.1,-.09],[s*side*.12,0],[s*side*.12,-.09]]})),
    {cell:'tref',l:cluster,g:7},{cell:'tamb',l:cluster,g:7},{cell:'rev',l:cluster,g:4}];
  map({num380:13,park391:true},cells);
  assert.deepEqual(cells.map(s=>s.g),[8,side>0?10:11,side>0?5:7,3,7,side>0?10:11,4]);
  assert.equal(cells[3].dual380,14);
  assert.equal(cells[2].dual380,undefined);
  assert.equal(cells[3].bulb[0],side*.096);
 }
});

test('Bastion · the first four channels of the shared glass remain separate',()=>{
 const hood=section('CK_CABIN.bastionCab =','  // Steering column shroud');
 assert.equal((hood.match(/\bdigits\(cx/g)||[]).length,3);
 assert.match(hood,/78,4/);
 assert.match(hood,/cab\.dial=null;\s*digits/);
 assert.equal((hood.match(/lamp\(cx/g)||[]).length,4);
 assert.ok(html.includes('if(rs&&dash.st389.value>=0&&dash.st389.value<1024)rsStatus393(dash)'));
});
