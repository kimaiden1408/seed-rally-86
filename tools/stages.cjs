'use strict';
const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const core = html.split('<script id="sr86core">')[1].split('</script>')[0];
const {generateStage,STAGE_TYPES} = new Function(core + 'return {generateStage,STAGE_TYPES};')();
const defaults = [...Array.from({length:100},(_,i)=>String(i+1)),'202'];
const cases = defaults.map(seed=>[seed,null]);
for (const type of Object.values(STAGE_TYPES).flat()) cases.push(['86',{type:type.id}]);
function measure([seed,opt]) {
  const T=generateStage(seed,opt);
  const points=T.pts.slice(T.startIdx,T.finishIdx+1);
  let maxGrade=0;
  const data=points.map(({x,y,z,h,w,surf},i)=>{
    assert.ok([x,y,z,h,w].every(Number.isFinite) && w>0,seed+' point '+i);
    if (i>0) {
      const p=points[i-1], run=Math.hypot(x-p.x,z-p.z);
      assert.ok(run>0,seed+' step '+i);
      maxGrade=Math.max(maxGrade,Math.abs(y-p.y)/run);
    }
    return [x,y,z,h,w,surf];
  });
  const hash=crypto.createHash('sha256').update(JSON.stringify([data,T.notes])).digest('hex');
  return {seed,type:T.type.id,maxGrade,hash};
}
const first=cases.map(measure);
for (let i=0;i<cases.length;i++) assert.deepEqual(measure(cases[i]),first[i]);
const tested=first.slice(0,defaults.length);
const steep=tested.filter(row=>row.maxGrade>0.50);
console.log({repeated:cases.length,defaultStages:tested.length,
  maxDefaultGrade:Math.max(...tested.map(row=>row.maxGrade)),aboveHalf:steep.map(row=>row.seed)});
assert.equal(steep.length,0);
