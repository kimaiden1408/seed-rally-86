'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const path=require('node:path');
const src=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const names=['utilityAngle331','utilityWell386','utilityLights386','utilitySelector386','utilityLever386'];
const code=names.map(name=>{
 const a=src.indexOf('function '+name+'('),b=src.indexOf('\n}',a);
 assert(a>=0&&b>a,name);
 return src.slice(a,b+2);
});
const [angle,well,lamps,selector,lever]=Function(code.join('\n')+'\nreturn ['+names+']')();
const sen={volts:14,run:true,fuelFraction:.74,oilP:2,water:86,phase:9};
function read(options={},s={},setup={},park=false,panels=[]){
 const m={utilityLamps386:Float32Array.of(1,.32,1,0,0,0,0,0),trip109:{x:0},dv:{panels}};
 lamps(m,options,{...sen,...s},park,setup);
 assert.equal(m.utilityLamps386[0],1);
 return [m.utilityLamps386[6],m.utilityLamps386[7],m.trip109.w];
}
test('Three short arcs and trim at the inner edge of each outer dial',()=>{
 for(const [i,a,b]of [[2,1.948,-.136],[3,2.025,-2.025],[6,-2.113,-.633]]){
  for(let j=-20;j<=120;j++){
   const f=Math.min(1,Math.max(0,j/100));
   assert.ok(Math.abs(angle(i,j/100)-(a*(1-f)+b*f))<1e-6);
  }
 }
 for(const x of [-1,1]){
  assert.equal(well(x,x),1);assert.equal(well(0,x),1);
  assert.ok(107-57.2*well(x,-x)>63.2);
 }
});
test('PRND stays in D across eight automatic ratios and interpolates through the gate',()=>{
 const pos={set(x,y,z){this.z=z}},a={knob:{position:pos,rotation:{}},rest:[.036,1.137,.951],hb:{rotation:{}}};
 for(let gear=-2;gear<=8;gear++){
  const c=gear===-2?{park386:true,gear:0}:{gear};
  const key=gear<1?gear+2:3;
  assert.equal(selector(c),key);assert.equal(read(c)[1],key);
  lever(a,key,.5,true,gear===0);
  assert.ok(Math.abs(pos.z-(.99-.026*key))<1e-7);
  assert.equal(a.hb.rotation.x,gear===0?-.3:0);
 }
 for(let i=1;i<=6;i++){lever(a,0,.05,false,false);assert.equal(a.at,3-i*.5)}
});
test('Oil, alternator, parking brake, engine and low-fuel windows report independent states',()=>{
 assert.equal(read()[0],0);
 assert.equal(read({}, {oilP:.54})[0],1);
 assert.equal(read({}, {volts:12.3})[0],2);
 assert.equal(read({}, {run:false})[0],3);
 assert.equal(read({lastBrk:1})[0],0);
 assert.equal(read({}, {},{},true)[0],4);
 assert.equal(read({lowBrakeFluid:true})[0],4);
 assert.equal(read({dmg:{eng:.6}})[0],16);
 assert.deepEqual(read({gear:-1},{fuelFraction:.04}),[8,1,17]);
 assert.equal(read({}, {fuelFraction:1})[2],432);
 assert.equal(read({check386:true})[0],16383);
});
test('The cold and hot windows share a lens, with a dark centre range and a separate preheat timer',()=>{
 assert.deepEqual(read({gear:2},{water:23}).slice(0,2),[64,7]);
 assert.deepEqual(read({gear:4},{water:115}).slice(0,2),[64,3]);
 for(let water=53;water<115;water++)assert.equal(read({}, {water})[0],0);
 for(const phase of [0,1,2,4,7,12]){
  const m=read({keyOn386:true},{phase,water:22,run:false})[0];
  assert.equal(!!(m&256),phase<3.04);assert.equal(!!(m&128),phase<3);
  assert.equal(!!(m&512),phase<6);assert.equal(!!(m&8192),phase<3);
 }
});
test('Door latches and both mechanical locks reach their own warning windows',()=>{
 for(const st of ['shut','loose','gone'])for(const kind of ['door','rear access','bonnet']){
  const result=read({},{},{},false,[{P:{kind},st}])[0];
  assert.equal(result,kind==='door'&&st!=='shut'?32:0);
 }
 for(const c of [0,1])for(const r of [0,1]){
  const spec={diff:{c:{lock:c},r:{lock:r}}};
  assert.equal(read({}, {},spec)[0],c*1024+r*2048);
  assert.equal(read({centre386:false,rear386:false},{},spec)[0],0);
 }
});
