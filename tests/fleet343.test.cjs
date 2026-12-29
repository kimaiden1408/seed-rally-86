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
const [rim,frames]=new Function("const ckCyl=()=>{},ckBox=()=>{};"+['evoRim251','evoStation254','evoFrames254'].map(component).join('\n')+
  ';return [evoRim251,evoFrames254]')();

test('Veloce open rims and turning flanges have the same four holes on 98 mm centres',()=>{
  const code=component('corners169');
  const start=code.indexOf('if(m.bay?.kit293&&m.bay.works110.cfg.lugs===4');
  const stop=code.indexOf("       id='rotor slots';",start);
  assert.ok(start>0&&stop>start);
  const hub=new Function('pipe','m','stud',`
    let id,dx=.012; const iron={},light={},steel={};
    ${code.slice(start,stop)}
    }}return id;`);
  const holes=[];
  assert.equal(hub((p,q,r)=>{if(r===.006)holes.push(p)}, {bay:{evo254:true}}, (...a)=>a),'four stud flange');
  assert.equal(holes.length,4);
  for(const side of [-1,1])for(const high of [true,false]){
    const s=recorder();
    rim(s,(x,r,t)=>[side*x,r*Math.sin(t),r*Math.cos(t)],.1,.216,{rim:{}},high);
    const loops=s.loops();
    assert.equal(loops.filter(q=>q.length===4).length,40);
    assert.equal(loops.filter(q=>q.length===40).length,1);
    const centres=loops.filter(q=>q.length===6)
      .map(q=>q.reduce((p,v)=>p.map((x,j)=>x+v[j]/6),[0,0,0]));
    assert.equal(centres.length,4);
    for(const [,y,z] of holes){
      assert.ok(Math.abs(Math.hypot(y,z)-.049)<1e-7);
      assert.ok(centres.some(([x,v,w])=>Math.hypot(v-y,w-z)<1e-7));
    }
    assert.ok(s.faces.length<=(high?940:550));
  }
});

test('Veloce tapered sump guard and the four tower clevis tabs each enclose positive volume',()=>{
  const panels=[],rig={works110:{F:.992,R:-1.488,shafts:[{ym:.3,zm:-.248}]},front:[],rear:[]};
  let cur;
  frames({
    begin(name){cur=recorder();panels.push([name,cur])},
    end(){cur=null},quad(...p){cur.quad(...p)}
  },rig,[]);
  assert.equal(panels.length,5);
  for(const [name,s] of panels){
    assert.equal(s.loops().length,0,name);
    const volume=s.faces.reduce((v,{a,nr})=>v+nr.reduce((q,n,i)=>q+n*a[i],0)/6,0);
    assert.ok(volume>0,name);
    if(name==='pressing'){
      assert.ok(volume>.004&&volume<.005);
      assert.equal(s.faces.length,476);
      const low=Math.min(...s.faces.map(({a})=>a[1]));
      assert.ok(Math.abs(low-.136)<1e-6);
    }else assert.equal(name,'brace tab');
  }
  assert.deepEqual(rig.tops169.map(t=>Math.round(t.z0*1000)),[953,-1488]);
});
test('Veloce tarmac offset resets on gravel and repeated fitting keeps the same shoulder',()=>{
  const fit=new Function('wheelOf','clamp',component('tyreMeshFit')+';return tyreMeshFit')(
    q=>q.tyWheel,(x,a,b)=>Math.max(a,Math.min(x,b)));
  const m={wheelR:.31,tyres0:[185,185],wheels:[1,-1,1,-1].map((sd,i)=>({
    fit343:i<2?{half:.0925,edge:.0955}:{half:.079,edge:.079},
    piv:{position:{x:sd*(i<2?.7875:.7825)}},w:{position:{x:0},scale:{set(...a){this.value=a}}}
  }))};
  for(const width of [185,245,245,185]){
    const p={tySh:[],tyres:[width,width],tyWheel:{R:width===185?.33:.305}};
    fit(m,p);
    for(const {piv,w,fit343:{half,edge}}of m.wheels){
      assert.ok(w.position.x*Math.sign(piv.position.x)+w.scale.value[0]*half<=edge+1e-9);
      assert.ok(Math.abs(w.scale.value[1]*m.wheelR-p.tyWheel.R)<1e-9);
      if(width===185)assert.ok(w.position.x===0);
    }
  }
});
