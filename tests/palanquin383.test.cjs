'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const src=readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const section=(a,b)=>{
  const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return src.slice(i,j);
};
const {angle,heat,range,lamps}=new Function(
  section('function rescueAngle332(','function vanSheet383(')+
  section('function vanDistance383(','CK_CABIN.spRescueCab =')+
  'return {angle:rescueAngle332,heat:vanTemperature383,range:vanDistance383,lamps:vanLights383}'
)();
const rig={vanLamps383:new Float32Array(8),trip109:{x:0,w:-1}};
const read=(car={},state={},handbrake=false)=>{
  lamps(rig,{gear:3,...car},{run:true,phase:0,oilP:3,water:87,volts:14.1,fuelFraction:.68,...state},handbrake);
  return rig.vanLamps383[6];
};

test('Palanquin uses an independent damped coolant scale and a 75 litre range estimate',()=>{
  assert.equal(heat(-18),0);assert.equal(heat(124),1);
  assert.ok(Math.abs(heat(100)-heat(79))<.05);
  for(let i=1;i<=135;i++)assert.ok(heat(i)>=heat(i-1));
  assert.equal(angle(6,0),-angle(9,0));assert.ok(angle(9,heat(97))<0);
  assert.equal(range(.07,0),50);assert.equal(range(.069,0),49);
  assert.equal(range(.68,0),485);assert.equal(range(0,0),0);
  assert.equal(range(-.2,4),0);assert.equal(range(1,9),999);
  assert.ok(range(.6,30)<range(.6,80));
});

test('Palanquin PRND holds D through internal changes and the blinking bit leaves the letter alone',()=>{
  for(const [gear,park383,want] of [[0,true,0],[-1,false,1],[0,false,2],[1,false,3],[3,false,3],[5,false,3]]){
    for(const phase of [0,.5,.9,1]){
      read({gear,park383},{phase});
      assert.equal(rig.vanLamps383[7],want+(phase%1>=.5?4:0));
    }
  }
});

test('Palanquin warning inputs stay independent of the service pedal and of panel geometry',()=>{
  assert.equal(read({lastBrk:1}),0);
  assert.equal(read({}, {},true),4);assert.equal(read({lowBrakeFluid:true}),4);
  for(const [key,value,expected] of [['oilP',.3,1],['volts',10.8,2],['fuelFraction',.05,8],['run',false,3]]){
    assert.equal(read({},{[key]:value}),expected);
  }
  assert.equal(read({dmg:{eng:.28}}),16);
  assert.equal(read({doorOpen:true,tailOpen:true}),96);
  const q={P:{id:'doorRL',kind:'sliding door'},st:'shut'};
  rig.dv={panels:[q]};
  assert.equal(read(),0);
  for(const state of ['loose','gone']){q.st=state;assert.equal(read(),32)}
  q.P.id='tail';assert.equal(read(),64);
  q.P={id:'hood',kind:'bonnet'};assert.equal(read(),0);
  delete rig.dv;
});
test('Palanquin lamp check and diesel preheat leave the normal cluster clear',()=>{
  assert.equal(read({warningTest383:true}),32767);
  const first=read({keyOn383:true},{phase:0,water:15,run:false});
  assert.equal(first,16275);
  assert.equal(read({keyOn383:true},{phase:.6,water:15,run:false}),first-512);
  assert.equal(read({keyOn383:true},{phase:4,water:15,run:false}),3+16+512+1024+2048);
  assert.equal(read({keyOn383:true},{phase:7,water:15,run:false}),3+16+2048);
  assert.equal(read(),0);
});
