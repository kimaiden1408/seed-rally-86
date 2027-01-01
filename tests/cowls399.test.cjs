'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const THREE=require('../vendor/three.r128.min.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function block(start,end){
  const lo=html.indexOf(start),hi=html.indexOf(end,lo+start.length);
  assert.ok(lo>=0&&hi>lo,start);
  return html.slice(lo,hi);
}
const rig=Function('THREE','ckCyl','ckBox',
  block('const wiperSpec115=','function ckBox(')+
  'return {wiperPads399,plan115,pose115,fit115}')(
  THREE,
  (s,base,cap,r,colour,count,closed)=>s.posts.push({base,cap,r,count,closed,bone:s.bone,tag:s.tag}),
  (s,centre,size,col,rot)=>s.parts.push({centre,size,col,rot,bone:s.bone,tag:s.tag})
);
const {wiperPads399,plan115,pose115,fit115}=rig;
const spec={yBase:.91,zBase:.81,yTop:1.37,zTop:.17,wBase:1.46,wTop:1.18};
const vec=(...a)=>new THREE.Vector3(...a);
function build(w,fine){
  const s={bone:0,tag:'outer',posts:[],parts:[]};
  fit115(s,w,5,8,[],fine);
  return s;
}
test('cowl pivots use the body frame in both meshes and never move with the blade',()=>{
  assert.equal(Object.keys(wiperPads399).length,26);
  for(const [id,both]of Object.entries(wiperPads399)){
    const plan=plan115(id,{},spec,[]);
    assert.equal(plan.length,2);
    for(const fine of [false,true])for(const [i,w]of plan.entries()){
      const [x,y,z,,length,,sweep,,radius=9,inset=4,height=24,vertical]=both[i];
      const s=build(w,fine);
      assert.equal(s.posts.length,1);
      const q=s.posts[0],post=vec(x,y,z).multiplyScalar(.001);
      const normal=vec(0,w.cs,w.sn),axis=vertical?vec(0,1,0):normal;
      const expected=post.clone().addScaledVector(axis,height*.001);
      assert.ok(q.closed&&q.bone===0&&q.tag==='wiper'&&s.bone===0&&s.tag==='outer',id);
      assert.ok(Math.abs(q.r-radius*.001)<1e-7);
      assert.ok(vec(...q.base).addScaledVector(axis,inset*.001).distanceTo(post)<1e-7,id);
      assert.ok(vec(...q.cap).addScaledVector(axis,-.006).distanceTo(expected)<1e-7,id);
      assert.ok(Math.abs(w.len-length*.001)<1e-7&&Math.abs(w.sweep*180/Math.PI-sweep)<1e-7,[id,i,w.len,length,w.sweep,sweep].join(' '));
      assert.equal(s.parts.filter(p=>p.bone===5).length,2);
      for(let j=0;j<=32;j++){
        pose115(w,j/32);
        const [arm,,,middle]=w.nodes;
        assert.ok(arm.position.distanceTo(expected)<1e-7,id);
        arm.updateMatrix();
        const joint=vec(w.mid,0,0).applyMatrix4(arm.matrix);
        const saddle=middle.position.clone().addScaledVector(normal,.018);
        assert.ok(joint.distanceTo(saddle)<1e-6,id+' at '+j);
      }
    }
  }
});
test('the rain coordinates follow a bent arm across a crowned pane',()=>{
  const sn=Math.sin(Math.atan2(.46,.64)),cs=Math.cos(Math.atan2(.46,.64));
  const pt=(x,t)=>{
    const arc=.017*(1-x*x);
    return [x,spec.yBase+t*sn+arc*cs,spec.zBase-t*cs+arc*sn];
  };
  const glass=[];
  for(let j=-12;j<12;j++){
    const a=j/10,b=a+.1;
    glass.push(...pt(a,-1),...pt(b,-1),...pt(a,2),...pt(b,-1),...pt(b,2),...pt(a,2));
  }
  for(const id of ['acrobat_2t','bastion_rs','caspen_4t','dunlin_16t']){
    for(const w of plan115(id,{},spec,glass)){
      build(w,true);
      for(let i=0;i<=128;i++){
        const phase=i/128,theta=w.sweep*phase-w.park;
        pose115(w,phase);
        const {p0,crank}=w;
        for(let j=0;j<=4;j++){
          const R=w.inner+j*w.len/4,b=w.nodes[Math.min(j+1,4)];
          b.updateMatrix();
          const p=vec(j===4?w.len/4:0,0,0).applyMatrix4(b.matrix);
          const run=(p.y-p0[1])*w.sn-(p.z-p0[2])*w.cs;
          const offset=p0[0]-p.x;
          assert.ok(Math.abs(Math.cos(theta)*offset+Math.sin(theta)*run-R)<1e-6,id);
          assert.ok(Math.abs(Math.cos(theta)*run-Math.sin(theta)*offset-crank)<1e-6,id);
        }
      }
    }
  }
});
test('the lower glass boundary supplies the cowl and both exposed joints',()=>{
  const seal=Function(block('function gcSeal265(', '// ST185. Follow each glass')+'return gcSeal265')();
  const D={sail294:[[1,0,0,.75,.90,0,.92],[.6,0,0,.71,1.19,0,1.22],[.2,0,0,.61,1.38,0,1.40]],arcTop294:.2,
    crown294:(z,w,h,c,t)=>[t*w,h+(c-h)*(1-t*t),z]};
  const edge=Array.from({length:19},(_,j)=>[.72-.08*j,.94-.00017*(9-j)**2,.84-.00062*(9-j)**2]);
  const groups={};
  const sink=()=>({
    begin(name){this.quads=groups[name]??=[]},
    quad(a,b,c,d){this.quads.push([a,b,c,d])},end(){}
  });
  const profileAt=z=>({9:[.68,1.38-z*.45],11:[0,1.4-z*.45]});
  seal({D,cowl399:edge,zOff:0,trim:sink(),body:sink(),profileAt,C:{},K0:[0,0,0],fine:true},1);
  const links=['plenum','cowl return','cowl lip','scuttle'].map(k=>groups[k]);
  for(let i=0;i<18;i++){
    for(let j=0;j<3;j++){
      const [a,b,c,d]=links[j][i],next=links[j+1][i];
      assert.ok([...a,...b,...c,...d].every(Number.isFinite));
      assert.deepEqual(d,next[0]);
      assert.deepEqual(c,next[1]);
    }
    assert.deepEqual(links[1][i][2],edge[17-i]);
    assert.deepEqual(links[1][i][3],edge[18-i]);
  }
});
test('a transverse crown retains the full glass foot when a legacy visor is present',()=>{
  const build=Function('D','prof',`
    const st=[.85,.73],ribs=st.map(z=>({z})),kindOf=()=> 'ws',visorZ=.75;
    ${block('    // The profiled screen already follows','    if (rvOn) { const j = st.findIndex')}
    return prof[0];
  `);
  const row=()=>Object.assign(Array(12),{8:[.774,.827],9:[.699,.866],10:[.19,.88]});
  for(const design of [{sail259:[]},{sail280:[]},{sail284:[]},{f2kit:{corvid138:true}}]){
    const ring=build({...design,visorCrown:true},[row()]);
    assert.deepEqual(ring[8],row()[8]);
    assert.deepEqual(ring[9],row()[9]);
  }
  const visor=build({visorCrown:true},[row()]);
  assert.deepEqual(visor[8],row()[9]);
  assert.deepEqual(visor[9],row()[10]);
});
