'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const THREE=require('../vendor/three.r128.min.js');
const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');

function section(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return html.slice(i,j);
}
const api=new Function('THREE',[
  'const wheelOf=S=>({R:.31}),TYRE_FIT_CLS={WRC:{t:[{rim:18}]}};',
  'const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);',
  section('function pellamFit370(','function wrcDesign('),
  section('function kitRim294(','function kitBrow295('),
  section('function kitBrake293(','function bgStation287('),
  section('const WV_FL =','function wvTex('),
  'return {pellamFit370,kitRim294,kitBrake293,wvRimGeo};'
].join('\n'))(THREE);
const S=new Function('powerKnot','return ('+section('{ id: "pellam_4t", name:', '\n];')+');')(()=>[]);
const approx=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b);

test('Pellam changes disc diameter and calipers with the mounted wheel without changing the stored design',()=>{
  const D=Object.freeze({rimR:.19});
  for(const [shape,dia,disc,pots] of [
    [undefined,18,[368,304],[6,4]],
    [{R0:.3225,rimIn:15},15,[304,304],[4,4]],
    [{R0:.308,rimIn:18},18,[368,304],[6,4]]
  ]){
    const fit=api.pellamFit370(D,S,shape);
    assert.equal(fit.fit370.inches,dia);
    assert.deepEqual(fit.fit370.discs,disc);
    assert.deepEqual(fit.fit370.pots,pots);
    approx(fit.rimR*(shape?.R0||.31)/.31,dia*.0127);
    assert.equal(D.rimR,.19);
  }
});

test('Pellam has a constant five-bolt circle on both its wheel sizes',()=>{
  const fit=section('  pellam_4t: L =>', "livery:");
  const style=section("    case 'pellam_4t':\n      paint(", "break;");
  const spokesIn=(s,r)=>Number(s.match(r)?.[1]);
  const ns=spokesIn(fit,/rim:\['satory',(\d+)/);
  const lr=spokesIn(section('pellam:true,rearLid:', 'arc294:'),/leftRearSpokes:(\d+)/);
  assert.equal(spokesIn(style,/wheels\((\d+),/),ns);
  const select=section('const count=i===2&&k.leftRearSpokes','kitRim294(body,pt,xf');
  const count=new Function('i','k','ns',select+'return count');
  const pattern=[0,1,2,3].map(i=>count(i,{leftRearSpokes:lr},ns));
  assert.deepEqual(pattern,[15,15,16,15]);
  for(const inches of [15,18])for(const spokes of new Set(pattern)){
    const points=[],caps=[],R=inches*.0127;
    const pt=(x,r,a)=>[x,r*Math.cos(a),r*Math.sin(a)];
    const sink={
      tri(a,b,c){if(c[0]===.007)caps.push(c);points.push(a,b,c)},
      quad(a,b,c,d){points.push(a,b,c,d)}
    };
    api.kitRim294(sink,pt,0,R,{rim:[1,1,1]},spokes,5,.1143,false,true);
    const centres=new Set(caps.map(([x,y,z])=>[Math.round(y*1e5),Math.round(z*1e5)].join(',')));
    assert.equal(centres.size,6);
    assert.equal(caps.filter(([x,y,z])=>Math.hypot(y,z)<1e-6).length,12);
    for(const [x,y,z] of caps)if(y||z)approx(Math.hypot(y,z),.05715);
    approx(Math.max(...points.map(([x,y,z])=>Math.hypot(y,z))),1.012*R);
  }
});

test('The narrowest part of each detailed Pellam barrel clears the corresponding brake bridge',()=>{
  for(const [inches,disc,n,width] of [[15,304,4,7],[18,368,6,8],[18,304,4,8]]){
    const rb=.0127*inches,Bw=.0254*width;
    for(const N of [32,48]){
      const g=api.wvRimGeo({rb,Bw,N,shallow370:true,style:'spokes',ns:16,nuts:5,
        col:new THREE.Color('#cececc'),xh:.034,hubR:.065});
      const {position:p,aR}=g.attributes;
      let bore=Infinity;
      for(let i=0;i<p.count;i++){
        if(aR.getX(i)!==1||Math.abs(p.getX(i))>Bw*.25)continue;
        bore=Math.min(bore,Math.hypot(p.getY(i),p.getZ(i)));
      }
      approx(bore,rb-.013);
      let reach=0;
      api.kitBrake293({f:'w0',sd:1,et:.04,x1:.022,dt:.028,ph:.093,rd:disc*.0005,
        n,L:.07+.017*n,C:{},obox(f,c,u,v,[dx,db,dr]){
          for(const b of [-db,db])for(const r of [-dr,dr])
            reach=Math.max(reach,Math.hypot(c[1]+b*u[1]+r*v[1],c[2]+b*u[2]+r*v[2]));
        }});
      assert.ok(reach+.003<bore*Math.cos(Math.PI/N));
      g.dispose();
    }
  }
});
