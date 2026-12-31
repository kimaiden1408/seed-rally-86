'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(label,end,after=0){
  const a=html.indexOf(label,after),b=html.indexOf(end,a+label.length);
  assert.ok(a>=0&&b>a,label);
  return html.slice(a,b+end.length);
}
function fn(name){return section('function '+name+'(','\n}')}
function close(a,b,eps=1e-6){
  assert.ok(Math.abs(a-b)<eps,a+' vs '+b);
}

test('Saving just a fixed side window leaves adjacent panes intact after reload',()=>{
  const methods=section('  save(rig) {\n    const H = rig && rig.dv;', '\n  },\n  // ---- the panels that open');
  const damage=new Function('r2Saved154','savedLamps371','return {\n'+methods+'\n}')(()=>[],()=>[]);
  const frame=()=>({lamps:[],dv:{fits:[],cracks:[],holes:[],lost:[0,0,0,0],broken:{},panes:{L:1,Lq:1,L3:1,R:1,Rq:1,R4:1}}});
  damage.breakPane=(r,k)=>r.dv.broken[k]=1;
  function read(payload){
    const r=frame();
    damage.restore(r,JSON.parse(JSON.stringify(payload)),null,true);
    return Object.keys(r.dv.broken).filter(k=>r.dv.broken[k]).sort();
  }
  for(const k of Object.keys(frame().dv.panes)){
    const r=frame();damage.breakPane(r,k);
    const v=damage.save(r);
    assert.deepEqual(read(v),[k]);
    delete v.paneMask376;
    assert.deepEqual(read({...v,layout154:1}),[k]);
    assert.deepEqual(read({...v,fitKeys155:[]}),[k]);
    const old=k.length===1?Object.keys(r.dv.panes).filter(j=>j.startsWith(k)).sort():[k];
    assert.deepEqual(read(v),old);
  }
});

test('Screen coordinates follow the glass normal, including the tapered top corners',()=>{
  const uv=new Function(fn('screenV376')+fn('screenUV376')+';return screenUV376')();
  const Q=[[.662,.933,.946],[-.662,.933,.946],[-.562,1.313,.001],[.562,1.313,.001]];
  for(const v of [0,.2,.5,.7,1])for(const u of [0,.175,.5,.89,1])for(const h of [0,.07,-.02]){
    const p=uv(Q,(1-2*u)*(.662-.1*v),.933+.38*v+.945*h,.946-.945*v+.38*h,[]);
    close(p[0],u);close(p[1],v);
  }
});

test('Cranked blades and the dirt mask agree across both directions of travel',()=>{
  const a=html.indexOf('const ScreenFx = {');
  const methods=['wipePhase(W,','polar(W,','bladeUV(W,'].map(n=>section('  '+n,'},',a));
  const fx=new Function('return {_q:[], toUV:(...v)=>v,'+methods.join('\n')+'}')();
  for(const [sg,sx,offset] of [[1,1,.045],[1,-1,.017],[-1,-1,-.026],[1,1,0]]){
    const w={P:[.24,.97,.91],park:.061,sweep:Math.PI*92/180,sg,sx,offset,es:[.6,-.8],len:.523,inner:.057};
    for(let j=0;j<=32;j++)for(let k=0;k<=16;k++){
      const p=fx.bladeUV(w,j/32,k/16);
      p[1]+=.8*.056;p[2]+=.6*.056;
      const [u,t]=fx.polar(w,p);
      close(u,k/16);close(t,j/32);
    }
  }
});

test('Bonnet linkage keeps both leaf lengths and both anchors as the panel rotates',()=>{
  const fold=new Function('THREE','avoK151',fn('ouFold376')+';return ouFold376')(THREE,{rim:[.02,.02,.02]});
  const g=new THREE.Group(),p=[0,.892,.81613],z=1.02213;
  const rig={mech:{mesh:{material:new THREE.MeshLambertMaterial()}},cab:{axles:[z]}};
  g.position.fromArray(p);
  fold(rig,{g,P:{hinge:{p}}});
  const m=g.children[0],pos=m.geometry.attributes.position;
  function centre(i){
    const a=new THREE.Vector3();
    for(let j=0;j<8;j++)a.add(new THREE.Vector3().fromBufferAttribute(pos,i+j));
    return a.multiplyScalar(1/8).applyMatrix4(g.matrix);
  }
  for(let k=0;k<=48;k++){
    g.rotation.x=-k*1.209/48;g.updateMatrix();g.userData.stays375();
    for(let i=0;i<2;i++){
      const j=i*144,s=i?-1:1,F=centre(j),A=centre(j+40),B=centre(j+48),H=centre(j+88);
      close(F.distanceTo(A),.171);close(B.distanceTo(H),.16497);
      close(F.distanceTo(new THREE.Vector3(.603*s,.829,z+.058)),0);
      close(A.distanceTo(B),.007);
      close(H.distanceTo(new THREE.Vector3(.61*s,.846-p[1],z+.068-p[2]).applyMatrix4(g.matrix)),0);
    }
  }
  m.geometry.dispose();m.material.dispose();
});

test('Restarting keeps each wiper offset and clears water from the previous run',()=>{
  const a=html.indexOf('const ScreenFx = {');
  const build=section('    this.REACH=1;this.PARK=0;', 'C.delete(C.keys().next().value);',a);
  const methods=['wipePhase(W,','polar(W,','bladeUV(W,'].map(n=>section('  '+n,'},',a));
  const fx=new Function('return {_q:[],toUV:(...p)=>p,'+methods.join('\n')+'}')();
  Object.assign(fx,{dW:48,dH:32,FW:16,FH:8,NB:12,streak:new Float32Array(48*32),
    dustMap:new Float32Array(48*32),at:(u,v)=>[.65-1.3*u,.9+v*.42,1-v*.56]});
  const Q=[[.65,.9,1],[-.65,.9,1],[-.65,1.32,.44],[.65,1.32,.44]];
  const attach=new Function('rig','Q','mulberry32','strHash',build);
  const run=crank=>{
    const blade={p0:[.24,.94,.94],ang:Math.atan2(.42,.56),sx:-1,sg:1,inner:.06,
      reach:.58,len:.52,park:.061,sweep:1.6,crank};
    fx.W=[];
    attach.call(fx,{id:'test',wipers:[{userData:blade}]},Q,()=>()=>.4,()=>1);
    return fx.W[0];
  };
  const first=run(.071),tip=fx.bladeUV(first,.77,.93);
  assert.ok(first.ord.length>0);
  first.water=1; first.ld[4]=.7;
  const next=run(.071);
  assert.equal(next.ord,first.ord);
  assert.deepEqual(fx.bladeUV(next,.77,.93),tip);
  assert.notEqual(next.ld,first.ld);
  assert.equal(next.water,0);
  assert.equal(next.ld[4],0);
  const changed=run(.017);
  assert.notEqual(changed.ord,first.ord);
  assert.notDeepEqual(fx.bladeUV(changed,.77,.93),tip);
});
