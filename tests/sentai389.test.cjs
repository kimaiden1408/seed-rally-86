'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j);
}
const {angle,status}=Function(section('function stAngle257(','function stRead257(')+'return {angle:stAngle257,status:stStatus389}')();
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' differs from '+b);

test('Sentai sweep follows all 81 optical tick centres within a quarter degree',()=>{
  const csv=fs.readFileSync(path.join(__dirname,'../src/round389/tach.csv'),'utf8').trim().split(/\r?\n/).slice(1);
  assert.equal(csv.length,81);
  for(const [i,row] of csv.entries()){
    const [rpm,,,theta,,err]=row.split(',').map(Number),diff=360-angle(rpm)*180/Math.PI-theta;
    assert.equal(rpm,i*100);
    assert.ok(Math.abs(diff)<.25&&Math.abs(diff-err)<.00011);
  }
  near(angle(0),angle(-14));near(angle(8000),angle(9400));
});

test('Sentai shift lenses build towards the dial and the full amber window follows',()=>{
  const d={st257:{value:{x:0,y:90,z:4,w:13.5}},st389:{}};
  const lamps=r=>{d.st257.value.x=r;status(d);return d.st389.value};
  let last=0;
  for(const [r,b] of [[4100,32],[4700,16],[5300,8],[5900,4],[6500,2],[7100,1],[7200,64]]){
    assert.equal(lamps(r-1),last);last+=b;assert.equal(lamps(r),last);
  }
});

test('Sentai oil, upper temperature and lower charging sections retain independent logic',()=>{
  const d={st257:{value:{x:2350}},st389:{}};
  for(let i=0;i<64;++i){
    Object.assign(d.st257.value,{y:i&1?103:102.9,z:i&2?.75:.76,w:i&4?0:i&8?12.39:12.4});
    status(d,!!(i&16),!!(i&32));
    assert.equal(d.st389.value,i&36?-1:i&16?3071:(i&1?256:0)+(i&2?128:0)+(i&8?512:0));
  }
});
