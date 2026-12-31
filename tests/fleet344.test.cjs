'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const recorder=require('./mesh-recorder.cjs');
function component(name){
  const begin=source.indexOf('function '+name+'('),end=source.indexOf('\n}',begin);
  assert.ok(begin>0&&end>begin,name);
  return source.slice(begin,end+2);
}
const rim=new Function(component('stRim255')+';return stRim255')();

// Use the same variant selector as the live corner builder, then exercise
// only the five-stud section without building unrelated rotor geometry.
function fiveStudCentres(m){
  const code=component('corners169');
  const variant=code.match(/const pipit=m\.design\.pipit162[^;]*;/);
  const start=code.indexOf('const pcd=m.bay.ve226?');
  const end=code.indexOf("id='rotor slots';",start);
  assert.ok(variant&&start>variant.index&&end>start);
  const stud=new Function('m','pipe','stud',`
    let id,dx=.012;const iron={},light={},steel={},nut={},dark={};
    const PI=Math.PI,f='s0',x=0,sd=1,add=()=>{};
    ${variant[0]}
    ${code.slice(start,end)}
    return id;
  `);
  const holes=[];
  assert.equal(stud(m,(p,q,r)=>{if(r===.0065)holes.push(p)},(...a)=>a),'five stud flange');
  assert.equal(holes.length,5);
  return holes;
}

test('Pipit uses its own five-stud flange on the turning hub',()=>{
  const holes=fiveStudCentres({design:{pipit162:true},bay:{kit293:true,works110:{cfg:{pcd:.122}}}});
  for(const [i,[x,y,z]] of holes.entries()){
    assert.ok(Math.abs(x-.044)<1e-7);
    assert.ok(Math.abs(y-.061*Math.cos(i*2*Math.PI/5))<1e-7);
    assert.ok(Math.abs(z-.061*Math.sin(i*2*Math.PI/5))<1e-7);
  }
});

test('Ouzel has an open centre and five drilled seats centred on the rotating flange',()=>{
  const studs=fiveStudCentres({design:{ouzel163:true},bay:{kit293:true,works110:{cfg:{pcd:.135}}}});
  const vectors=['ckSub','ckCross','ckDot'].map(v=>{
    const a=source.indexOf('const '+v+' =');
    return source.slice(a,source.indexOf(';',a)+1);
  });
  const {ckSink,ouRim163}=new Function([...vectors,component('ckFace106'),component('ckSink'),
    component('ouRim163'),'return {ckSink,ouRim163}'].join('\n'))();
  for(const side of [-1,1])for(const inches of [15,18]){
    const offset=inches===18?.056:.057;
    const sx=inches===18?1.138:.915,radial=inches===18?.962:1.012;
    const g=ckSink('BodyMesh'),s=recorder();
    ouRim163(g,(x,r,t)=>[x*side,r*Math.sin(t),r*Math.cos(t)],.0895,inches*.0127*radial,0,0,0,
      {rim:[.1,.1,.1]},true,{seat376:{sx,radial,offset}});
    const pts=[];
    let volume=0;
    for(let j=0;j<g.p.length;j+=9){
      const p=[0,3,6].map(k=>[g.p[j+k]*sx,g.p[j+k+1]/radial,g.p[j+k+2]/radial]);
      pts.push(...p);s.tri(...p);
      const {a,nr}=s.faces.at(-1);
      volume+=a.reduce((v,x,i)=>v+x*nr[i],0)/6;
    }
    assert.deepEqual(s.loops(),[]);
    assert.ok(volume>0);
    assert.ok(Math.abs(Math.min(...pts.map(([x,y,z])=>Math.hypot(y,z)))-.05005)<1e-7);
    for(const [x,y,z] of studs){
      assert.ok(Math.abs(x-.064)<1e-7);
      const seat=pts.filter(([u,v,w])=>Math.abs(u*side-offset)<1e-7&&Math.abs(Math.hypot(v-y,w-z)-.0082)<1e-7);
      assert.equal(new Set(seat.map(p=>p.map(v=>Math.round(1e6*v)).join())).size,8);
    }
  }
});

test('Sentai has eighteen open vents and five stud seats aligned with the turning brake flange',()=>{
  const holes=fiveStudCentres({design:{},bay:{tte258:true}});
  for(const side of [-1,1])for(const high of [true,false])for(const spare of [true,false]){
    const s=recorder();
    rim(s,(x,r,t)=>[side*x,r*Math.sin(t),r*Math.cos(t)],.08,.1905,{rim:{}},high,spare);
    const loops=s.loops();
    assert.equal(loops.filter(q=>q.length===4).length,18);
    assert.equal(loops.filter(q=>q.length===36).length,1);
    assert.equal(loops.length,spare?25:19);
    assert.ok(s.faces.length<=(high?684:468));
    if(!spare)assert.ok(s.faces.every(({nr})=>nr[0]*side>=-1e-10));
    else{
      const coords=loops.filter(q=>q.length===6).map(q=>q.reduce((p,v)=>p.map((x,j)=>x+v[j]/6),[0,0,0]));
      assert.equal(coords.length,5);
      for(const [,y,z] of holes){
        assert.ok(Math.abs(Math.hypot(y,z)-.05)<1e-7);
        assert.ok(coords.some(([x,v,w])=>Math.hypot(v-y,w-z)<1e-7));
      }
    }
  }
});

test('Sentai rest coordinates separate top, flank and unpainted triangles on both sides',()=>{
  const THREE={BufferAttribute:class{
    constructor(array,itemSize,normalized){Object.assign(this,{array,itemSize,normalized})}
  }};
  const skin=new Function('THREE','clamp','smooth',component('skinBands344')+';return skinBands344')(
    THREE,(x,a,b)=>Math.max(a,Math.min(x,b)),()=>0);
  const s={bands344:{zOff:-.27775},p:[],parts:[]},g={setAttribute(k,v){this[k]=v}};
  const add=(kind,x,y,u)=>{
    const start=s.p.length/9,z=u+s.bands344.zOff;
    s.p.push(x,y,z,x,y,z+.01,x+.01,y,z);
    s.parts.push({kind,start,end:start+1});
  };
  add('shell',.83,.636,.139);
  add('shell',-.83,.636,.139);
  add('shell',-.01,.72,1.976);
  add('bumper',-.016,.456,-2.15);
  add('aerofoil',.006,.97,-1.888);
  add('rim',.85,.3,1.26);
  skin(s,g);
  const {array:a,itemSize,normalized}=g.aFilm344;
  assert.ok(normalized&&itemSize===2&&a instanceof Uint16Array);
  assert.equal(a.byteLength,4*s.p.length/3);
  for(let i=0;i<6;i+=2){
    assert.ok(a[i]>0&&a[i]<.75*65535);
    assert.equal(a[i],a[6+i]);
    assert.equal(a[i+1]+a[7+i],65535);
    for(let j=2;j<5;j++){
      const x=a[6*j+i]/65535;
      assert.ok(x>.75&&x<1);
    }
    assert.equal(a[30+i],0);
  }
});
