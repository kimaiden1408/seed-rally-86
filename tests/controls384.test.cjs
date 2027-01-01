'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function section(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+1);
  assert.ok(i>=0&&j>i,a);
  return src.slice(i,j);
}
const G={car:{gear:2},mesh:{design:{sp332:true}}},inp={auto:true},sky={t0:0,Rg:{tz:0}};
const {clock,local,position,move,update}=new Function('G','inp','Atmos',
  section('function vanDistance383(','CK_CABIN.spRescueCab =')+
  'return {clock:setVanClock384,local:localTime384,position:vanSelect384,move:vanLever384,update:vanLights383}'
)(G,inp,sky);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);

test('Palanquin clock advances by H and M, rounds at 30 minutes and wraps midnight',()=>{
  for(let n=0;n<86400;n+=7){
    assert.equal(clock(n,'H'),(n+3600)%86400);
    assert.equal(clock(n,'M'),(n+60)%86400);
    assert.equal(clock(n,'R'),Math.round(n/3600)%24*3600);
  }
  assert.equal(clock(84599,'R'),82800);
  assert.equal(clock(84600,'R'),0);
  assert.equal(clock(34205,'R'),36000);
  assert.equal(clock(-.1),86399);
});

test('Local clock follows stage time through midnight and reverse seeks independently of the workbench',()=>{
  sky.t0=14.75;sky.Rg.tz=9;
  for(const t of [0,900,1200,19.7,900,86401]){
    const a={phase:t,time:37200};
    assert.equal(local({},a),(85500+Math.floor(t))%86400);
    assert.equal(local({lampTest379:true},a),37200);
  }
  sky.Rg.tz=-6.5;sky.t0=.5;
  assert.equal(local({},{phase:-4}),64800);
});

test('Palanquin keeps the gate, ratio, blink phase and clock display independent',()=>{
  const m={vanLamps383:new Float32Array(8),trip109:{x:0}};
  for(const manual384 of [false,true])for(const clock24 of [false,true]){
    for(const phase of [0,.5,.8,1,1.9])for(const gear of [-1,0,1,2,3,4,5]){
      const c={manual384,gear,clock24,lampTest379:true};
      const a={run:true,phase,oilP:3,volts:14,fuelFraction:.6,water:85,time:80100};
      update(m,c,a,false);
      const value=m.vanLamps383[7];
      assert.equal(value&3,gear<0?1:gear===0?2:3);
      assert.equal(value&4,phase%1>=.5?4:0);
      assert.equal((value&56)>>3,manual384&&gear>0?gear:0);
      assert.equal(!!(value&64),clock24);
      assert.equal(m.trip109.z,80100);
      assert.equal(m.vanLamps383[6],0);
    }
  }
  inp.auto=false;
  assert.equal(position(G.car),5);
  assert.equal(position({gear:2}),3);
  inp.auto=true;
  assert.equal(position(G.car),3);
});

test('Selector follows P R N D before crossing the gate and springs back after each manual shift',()=>{
  const a={knob:{position:{set(x,y,z){Object.assign(this,{x,y,z})}},rotation:{}},hb:{rotation:{}},rest:[.108,.802,.953]};
  for(const [j,z] of [.989,.962,.935,.908,.908].entries()){
    move(a,j,.5,true,j===0,{});
    near(a.knob.position.z,z);near(a.knob.position.x,j===4?.067:.108);
    near(a.hb.rotation.x,j===0?-.3:0);
  }
  for(const down of [true,false]){
    const len=down?.35:.4;
    for(const t of [len,len*.5,0]){
      move(a,6,.5,false,false,{shiftT:t,shiftDn:down});
      near(a.knob.position.z,.908+(t===len*.5?(down?-.016:.016):0));
    }
  }
  move(a,0,.5,false,false,{});
  for(let i=0;i<30;i++){
    move(a,8,1/60,false,false,{});
    if(a.at<3)near(a.knob.position.x,.108);
    else near(a.knob.position.z,.908);
  }
  near(a.knob.position.x,.067);
});

test('Manual selector replay bit preserves all existing light detents, turn modes and pod fractions',()=>{
  const encode=new Function('G','inp','F','CarLights','RLIGHT','RFOG','const o=0;'+
    section('F[o + 52] =','    F[o + 53]')+'return F[52]');
  for(let i=0;i<5;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(const auto of [true,false]){
    const switches={mode:i,fogMode:j,st:{turn380:k}};
    const value=encode(G,{auto},new Float32Array(53),switches,[0,1,2,3,4],[0,1,2,3]);
    assert.equal(value,4*i+j+32*k+(auto?0:128));
    assert.equal(value&127,4*i+j+32*k);
  }
  const other={mesh:{pods:{step:.5},design:{}}};
  assert.equal(encode(other,{auto:false},[],{mode:0,fogMode:0,st:{dip:true}},[0],[0]),384/1024);
});
