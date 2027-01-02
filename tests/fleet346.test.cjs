'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const THREE=require('../vendor/three.r128.min.js');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function span(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+1);
  assert.ok(i>0&&j>i,a);
  return src.slice(i,j);
}
const fit=new Function('wheelOf','clamp',span('function tyreMeshFit(','const wheelSc =')+'return tyreMeshFit;')(P=>P.tyWheel,THREE.MathUtils.clamp);

test('The wider of the two mounted sections clears the lip on both sides after refits',()=>{
  const wheels=[1,-1,1,-1].map(side=>({
    w:new THREE.Object3D(),piv:{position:{x:side*.741}},fit343:{half:.1,edge:.115}
  }));
  const car={wheels,tyres0:[200,200],wheelR:.31};
  const P={tySh:[{sec:.27},{sec:.2}],tyres:[300,240],tyWheel:{R:.34}};
  for(let rep=0;rep<3;rep++){
    fit(car,P);
    for(const [i,w] of wheels.entries()){
      const half=Math.max(P.tySh[i>>1].sec/2,.1*w.w.scale.x);
      assert.ok(Math.abs(half+Math.sign(w.piv.position.x)*w.w.position.x-.115)<1e-9);
      assert.ok(Math.abs(w.w.scale.y-.34/.31)<1e-9);
    }
    fit(car,{tySh:[{sec:.19},{sec:.19}],tyres:[190,190],tyWheel:{R:.319}});
    assert.ok(wheels.every(w=>Math.abs(w.w.position.x)<1e-10));
  }
  car.dv={lost:[true,false,false,false]};
  wheels[0].w.scale.setScalar(0);
  fit(car,P);
  assert.deepEqual(wheels[0].w.scale.toArray(),[0,0,0]);
});

test('The low and high front lips include the raised crown and follow the bumper',()=>{
  const steps=new Function('D','ai',span('const frontSteps=!ai&&(D.sail255','const path = archPath(z0, ai,frontSteps)')+'return frontSteps||D.archSteps;');
  const trace=[];
  const arch=new Function('sweep219','clamp','ckLerp','ckBox',
    span('function evoArch343(','function evoSection251(')+'return evoArch343;')(
    (b,tag,d,rows)=>{if(tag==='flare')trace.push(rows)},
    THREE.MathUtils.clamp,THREE.MathUtils.lerp,()=>{});
  for(const lift of [false,true])for(const archSteps of [7,24]){
    const spec={archSteps,sail251:!lift,sail255:lift},n=steps(spec,0);
    assert.equal(steps(spec,1),archSteps);
    assert.equal(steps({archSteps},0),archSteps);
    assert.ok(n>=12&&n%2===0);
    const rad=lift?.356:.351,rows=[[rad,.28]];
    for(let j=0;j<=n;j++)rows.push([rad*Math.cos(Math.PI*j/n),.311+rad*Math.sin(Math.PI*j/n)]);
    rows.push([-rad,.28]);
    const b={tag:'body',begin(){},tri(){},end(){}};
    for(const side of [1,-1]){
      arch(b,rows,0,0,side,{},lift?.872:.885,()=>[null,[.68,.781],[.8,.81]],[],lift);
      assert.equal(b.tag,'body');
    }
    const rhs=trace.pop(),lhs=trace.pop();
    assert.equal(rhs.length,n+1);
    // Check the exposed lip separately from the higher inner return.
    assert.equal(lhs[n/2][1][1],lift?.716:.715);
    for(let j=1;j<n;j++){
      const [,y,z]=lhs[j][1];
      if(Math.abs(z)<.344){
        const arc=lift?.716-1.379*z*z-5.495*z**4-4.82*Math.max(0,Math.abs(z)-.316):.715-1.303*z*z-6.502*z**4;
        assert.ok(Math.abs(y-Math.max(rows[j+1][1]-(lift?.005:.004),arc))<1e-9);
      }
    }
    for(let j=0;j<=n;j++){
      const [x,y,z]=lhs[j][1];
      assert.ok([x,y,z].every(Number.isFinite));
      assert.deepEqual(rhs[j][1],[-x,y,z]);
      if(j)assert.ok(z<lhs[j-1][1][2]);
      if(j===0||j===n)assert.ok(y<.3);
    }
  }
});

test('The Galliot filler connects the tank to the sleeve underneath the flap',()=>{
  const chunk=span('lathe([-281,704,-1168]',"part('spare');");
  let route,collar;
  new Function('hose','lathe','const X=[1,0,0],Y=[0,1,0],steel=0,tin=1,zinc=2,cam=3,wall=4;'+chunk)(
    points=>{route=points},(origin,direction,profile)=>{if(direction[0])collar={origin,profile}});
  const [x,y,z]=route.at(-1);
  assert.ok(Math.hypot(x-collar.origin[0],y-collar.origin[1],z-collar.origin[2])<2);
  assert.ok(x<-830&&Math.abs(y-841)<10&&Math.abs(z+1596)<15);
  assert.ok(collar.profile.every(([d,r])=>r>=26&&r<40));
  for(let j=1;j<route.length;j++)assert.ok(route[j][1]>route[j-1][1]);
});

test('The open Ketch damper housing retains a continuous wall under the cap',()=>{
  const section=span('lathe([s*405,606,1334]', 'lathe([s*405,761,1334]');
  let rings;
  new Function('lathe','const s=1,Y=[0,1,0],wall=1,white=2,steel=3,mag=4,rub=5,carbon=6;'+section)((p,d,profile,n,closed)=>{
    assert.equal(closed,false);
    rings=profile;
  });
  assert.deepEqual(rings.slice(0,4).map(([, ,finish])=>finish),[1,1,1,6]);
  assert.deepEqual(rings[0].slice(0,2),rings.at(-1).slice(0,2));
  assert.ok(rings.every(([,r])=>r>0&&405+r<520));
  const peak=rings.findIndex(([y])=>y===Math.max(...rings.map(k=>k[0])));
  const outer=rings.slice(0,peak+1),inner=rings.slice(peak,-1).reverse();
  function radius(list,y){
    const j=list.findIndex(([h])=>h>=y);
    if(!j)return list[0][1];
    const [a,r]=list[j-1],[b,s]=list[j];
    return r+(s-r)*(y-a)/(b-a);
  }
  for(let y=0;y<outer.at(-1)[0];y++)assert.ok(radius(outer,y)>radius(inner,y));
});

test('A scaled display rim, its replacement and its detached centre use one absolute offset',()=>{
  const wheels=[1,-1,1,-1].map((side,i)=>{
    const inset=i<2?.0345:.017;
    return {w:new THREE.Object3D(),piv:{position:{x:side*(i<2?.8235:.814)}},
      fit343:{half:.1125,edge:.1125-inset,bind:-side*inset}};
  });
  const m={wheels,tyres0:[225,225],wheelR:.316};
  for(const mm of [225,190,250,165,225,190,250,165,225]){
    const width=mm/1000;
    fit(m,{tyDesign:true,tySh:[{sec:width},{sec:width}],tyres:[mm,mm],tyWheel:{R:.316}});
    for(const w of wheels){
      const expected=-Math.sign(w.piv.position.x)*Math.max(0,width*.5-w.fit343.edge);
      const display=w.w.position.x+w.fit343.bind*w.w.scale.x;
      assert.ok(Math.abs(w.wheelOffset353-expected)<1e-10);
      assert.ok(Math.abs(display-expected)<1e-10);
    }
  }
});
