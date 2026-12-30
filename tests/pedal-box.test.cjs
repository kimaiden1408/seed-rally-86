'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const src=require('node:fs').readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(name){
  const a=src.indexOf(name),b=src.indexOf('\n}',a);
  assert.ok(a>=0&&b>a,name);
  return src.slice(a,b+2);
}
const {v,step}=new Function([
  section('const cv3 = {'),section('function ankle110('),section('function footSweep362('),
  'return {v:cv3,step:footSweep362};'
].join('\n'))();
const X=[1,0,0],Y=[0,Math.cos(.96),-Math.sin(.96)],Z=[0,Math.sin(.96),Math.cos(.96)];
const C=[0,.17,.279],sole=v.sub(v.mul(Z,.13),v.mul(Y,.079));
function box(xs,wrc){
  const pedals=xs.map((x,i)=>{
    const pad=v.add([x,C[1],C[2]],sole);
    return {pad,hinge:[x,wrc?.4:.339,pad[2]+(wrc?.061:.056)],Y:Z,N:Y,
      box362:true,angle:(wrc?[-.268,-.166,-.213]:[-.296,-.206,-.25])[i]};
  });
  const d={anL:[xs[0]+.11,...C.slice(1)],anR:[xs[2],...C.slice(1)],footL:{X,Y,Z},footR:{X,Y,Z}};
  return {R:{J:{D:d},pedals},ft:{L:d.anL.slice(),R:d.anR.slice()},poses:{},
    roll73:0,ped:[0,0,0],leg(driver,k,p,frame,pole){this.poses[k]={p,frame,pole};}};
}

test('the contact point follows each hanging pedal around the shaft',()=>{
  for(const wrc of [false,true])for(const [k,i] of [['L',0],['R',1],['R',2],['L',1]]){
    const a=box([.38,.279,.183],wrc),pd=a.R.pedals[i];
    for(let j=0;j<=32;j++){
      a.ped[i]=j/32;
      for(let n=0;n<14;n++)step(a,1/60,k,i,false);
      const {p,frame:f}=a.poses[k];
      const actual=v.add(p,v.sub(v.mul(f.Z,.13),v.mul(f.Y,.079)));
      const expected=v.add(pd.hinge,v.rot(v.sub(pd.pad,pd.hinge),X,a.ped[i]*pd.angle));
      if(k==='L'&&i===1)expected[0]+=.011;
      assert.ok(v.len(v.sub(actual,expected))<1e-8);
      assert.ok(Math.abs(v.dot(f.Y,f.Z))<1e-9);
    }
  }
});

test('the left brake releases before the right shoe rolls across the throttle',()=>{
  for(const xs of [[.38,.279,.183],[.428,.323,.219],[.379,.276,.179]]){
    for(const hz of [15,30,60,144]){
      const a=box(xs,false);
      for(const [L,R,blip] of [[1,2,false],[0,1,true],[-1,1,false],[-1,2,false],[1,2,false]]){
        a.ped=[L===0?.78:0,.81,blip?.42:0];
        for(let n=0;n<hz;n++){
          step(a,1/hz,'L',L,false);
          step(a,1/hz,'R',R,blip);
          const {L:l,R:r}=a.poses;
          assert.ok(l.p[0]-r.p[0]>=.09999+.22*Math.sin(a.roll73));
          assert.ok(Math.abs(v.len(r.frame.X)-1)<1e-7);
          assert.ok(v.dot(r.frame.Z,Z)>.87);
        }
        if(blip)assert.ok(a.roll73>.12);
        else assert.ok(a.roll73<.001);
      }
    }
  }
});
