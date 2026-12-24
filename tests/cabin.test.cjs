'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const refs=require('../src/round109/sources.json');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const start=html.indexOf('const GB107 = {');
const end=html.indexOf('// Local-coordinate construction.',start);
assert.ok(start>=0&&end>start);
const {profiles,driver,trip,draw}=new Function(html.slice(start,end)+
  'return {profiles:GB107,driver:worksDriver107,trip:readTrip109,draw:fasciaAtlas109};')();

test('each competition cabin has a photo, wheel, trim and enough switch labels',()=>{
  assert.deepEqual(refs.map(q=>q.id).sort(),Object.keys(profiles).sort());
  for(const {id,source,photo} of refs) {
    for(const url of [source,photo])assert.equal(new URL(url).protocol,'https:');
    const p=profiles[id];
    const defaults=Object.freeze({wheel:Object.freeze({style:'dish',t:0.0155})});
    const d=driver({id,cls:'B'},defaults);
    assert.equal(p.legends.split(' ').length,p.panel[2],id);
    assert.equal(d.wheel.works,p.cut);
    assert.equal(d.colors.belt,'#'+p.cloth[2]);
    assert.equal(driver({id,cls:'A'},defaults),defaults);
    assert.ok(p.gauges.every(([,x,,r])=>x+r+(p.bezel||5)<=p.brow[1]||x<0),id);
  }
  assert.deepEqual(refs.filter(q=>profiles[q.id].cut==='twin').map(q=>q.id),['mamba_tc']);
  assert.equal(profiles.vespera_sc.cut,'ve037');
  assert.equal(profiles.ardent_5t.gauges.filter(g=>g[0]===14).length,1);
});

test('trip reads km, speed, stage seconds and average speed and follows rewind or restart',()=>{
  const t={set(...x){this.values=x;}};
  trip(t,1500,60,12,16);
  assert.deepEqual(t.values,[1.5,72,60,90]);
  trip(t,750,30,0,0);
  assert.deepEqual(t.values,[0.75,0,30,90]);
  trip(t,0,0,0,0);
  assert.deepEqual(t.values,[0,0,0,0]);
  trip(t);
  assert.deepEqual(t.values,[0,0,0,0]);
});

test('switch faces, timing graphics and the second speedometer stay in the two spare dial cells',()=>{
  const boxes=[];
  // Rotated scale ticks are checked via their enclosing dial circles.
  let depth=0;
  draw({save(){depth++;}, restore(){depth--;},translate(x,y){if(depth===1) assert.deepEqual([x,y],[2048,1024]);},
    rotate(){},beginPath(){},fill(){},fillText(){},
    arc(x,y,r){boxes.push([x-r,y-r,x+r,y+r]);},
    fillRect(x,y,w,h){if(depth===1)boxes.push([x,y,x+w,y+h]);}
  });
  assert.equal(depth,0);
  assert.ok(boxes.length>120);
  for(const [x,y,u,v] of boxes) assert.ok(x>=0&&y>=0&&u<=512&&v<=256,[x,y,u,v].join(','));
});
