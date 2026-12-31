'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function block(first,last='\n}',include=true){
  const a=html.indexOf(first),b=html.indexOf(last,a+first.length);
  assert.ok(a>=0&&b>a,first);
  return html.slice(a,include?b+last.length:b);
}
const K=new Function('THREE',[
  block('function instrumentIndex317('),
  block('function dialLayout317('),
  block('const CK_SCR = {','return { head, lcd, tft, leds };\n}'),
  'class RallyCarKit {static dialTexture(){return null} static screenTexture(){return null}',
  block('  static dashLighting(m) {','\n  }\n  // The digital instruments',false),
  '}}',
  'return {instrumentIndex317,dialLayout317,RallyCarKit}'
].join('\n'))({Vector4:class {}});
const signal=rows=>({array:new Float32Array(rows.flatMap(([id,w=0])=>[0,0,id,4096*w]))});
function shade(rows,solid=false){
  const m={userData:{}},sh={uniforms:{},vertexShader:'#include <color_vertex>',
    fragmentShader:'#include <color_fragment>\n#include <emissivemap_fragment>',
    dial317:K.dialLayout317(signal(rows)),solid317:solid};
  K.RallyCarKit.dashLighting(m);
  m.onBeforeCompile(sh);
  return sh.fragmentShader;
}
test('Instrument grouping preserves each source triangle, including its winding and label order',()=>{
  const dial=new Uint16Array(4*18);
  dial[2]=4;dial[4*7+2]=25;dial[4*17+2]=5;
  const g=K.instrumentIndex317(18,null,dial);
  assert.equal(g.n,9);
  assert.deepEqual([...g.out],[3,4,5,9,10,11,12,13,14,0,1,2,6,7,8,15,16,17]);
  const src=new Uint32Array([65537,65539,65538,8,6,7,3,4,5,8,7,9]);
  const a=K.instrumentIndex317(src.length,src,dial);
  assert.equal(a.n,6);
  assert.ok(a.out instanceof Uint32Array);
  assert.deepEqual([...a.out],[65537,65539,65538,3,4,5,8,6,7,8,7,9]);
  assert.equal(src[3],8);
  assert.ok(K.instrumentIndex317(65538,null,[]).out instanceof Uint32Array);
});
test('Layout keys retain alternate instrument inks, both displays and page selection',()=>{
  const layout=rows=>K.dialLayout317(signal(rows));
  assert.notEqual(layout([[19]]).key,layout([[39]]).key);
  assert.equal(layout([[6],[25,5],[5,.86],[6]]).key,layout([[5,.86],[6],[25,5]]).key);
  assert.deepEqual([...layout([[5,.86],[5,3],[5,5],[25,7],[25,9],[25,11]]).pages],[0,1,2,3,4,5]);
  const split=shade([[5,12],[25,13]]);
  assert.deepEqual([...layout([[5,12],[25,13]]).pages],[6]);
  assert.match(split,/vDial.w>11.5 && vDial.w<13.5/);
  assert.match(split,/vDial.w<12.5/);
  const dual=shade([[6],[5,.86],[5,5]]);
  assert.match(dual,/vDial.w > 3.5/);
  assert.match(dual,/vDial.w<4.5/);
  assert.doesNotMatch(dual,/vDial.w>5.5/);
  assert.match(dual,/else if \(dk > 4.5 && dk < 5.5\) \{/);
});
test('Gauges compile just their own texture reads and interior surfaces keep emission',()=>{
  const reads=rows=>[...new Set([...shade(rows).matchAll(/texture2D\((u\w+),/g)].map(e=>e[1]))]
    .filter(t=>t!=='uScrTex').sort();
  assert.deepEqual(reads([[19]]),['uXe167']);
  assert.deepEqual(reads([[39]]),['uLu173']);
  assert.deepEqual(reads([[19],[39]]),['uLu173','uXe167']);
  assert.deepEqual(reads([[55],[54],[51]]),['uGl204','uPo212','uYa208']);
  assert.deepEqual(reads([[5,9],[6]]),[]);
  assert.deepEqual(reads([[5,12],[25,13]]),[]);
  const solid=shade([[4],[39]],true);
  assert.match(solid,/totalEmissiveRadiance \+= vGlow/);
  assert.doesNotMatch(solid,/texture2D|uScr|vDial/);
});
