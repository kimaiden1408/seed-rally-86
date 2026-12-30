({id,num,level,night,extra})=>{
 const s=G.spec,r=factoryFor(id).buildRig(id,{night}),C=r.crewRig;
 try{
  if(!C)return {id,num,log:'no crew'};
  const R=C.R,cc=level==='vlow'&&C.low||C.mesh,A=new CrewAnim(r,s);
  const a=cc.geometry.attributes,ix=cc.geometry.index.array,T=THREE,V=new T.Vector3();
  const groups={},map=new Map(),data=[],xyz=[];
  const legs=['DFootL','DFootR','DThighL','DThighR','DShinL','DShinR'];
  const flags=['CFootL','CFootR','DHead','CHead','Wheel','Pedal0','Pedal1','Pedal2','Lever','HB'];
  for(const k of legs.concat(flags)){
   const pick=R.bi[k],ids=[];
   for(let i=0;i<ix.length;i+=3)if(a.skinIndex.getX(ix[i])===pick)ids.push(ix[i],ix[i+1],ix[i+2]);
   groups[k]=ids;
  }
  function stash(k,g,tag){
    const key=k+tag;
    if(map.has(key)){g[k]=map.get(key);return;}
    const n=xyz.length/9;
    for(const i of groups[k]){
     cc.boneTransform(i,V);
     xyz.push(V.x,V.y,V.z);
    }
    g[k]=[n,xyz.length/9];map.set(key,g[k]);
  }
  for(const p of Object.values(A.P)){p.breath=0;p.ph.fill(0)}
  A.lv=[1,0];A.sense(0);
  function sample(i,t,blip=false){
   const dt=1/60;
   for(let k=0;k<(blip?1:17);k++)A.apply(dt,{});
   r.root.updateMatrixWorld(true);cc.skeleton.update();
   const parts={};
   for(const k of legs)stash(k,parts,data.length);
   for(const k of flags){
    if(k.includes('Head')||k.startsWith('CFoot')){if(!data.length)stash(k,parts,0);continue;}
    stash(k,parts,k.startsWith('Pedal')?A.ped[+k[5]]:0);
   }
   data.push({i,t,L:A.foot.L,R:A.foot.R,inputs:A.ped.slice(),parts});
  }
  sample('rest',0);
  const n=+(extra[0]||16);
  for(const [i,L,H,button] of [['clutch','clu','thr',0],['throttle','rest','thr',2],['rightBrake','rest','brk',1],['leftBrake','brk','thr',1],['overlap','clu','ht',1]]){
   A.foot={L,R:H};
   for(let j=0;j<=n;j++){
    A.ped=[0,0,0];A.ped[button]=j/n;
    if(i==='overlap'){A.ped[0]=.78;A.ped[2]=.48;}
    sample(i,j/n);
   }
  }
  A.ped=[0,0,0];A.foot={L:'rest',R:'thr'};sample('zero',0);
  for(const [i,L,H,cl,br,th] of [['accel','rest','thr',0,0,1],['trail','brk','thr',0,.67,.32],['change','clu','ht',.8,.85,.38],['release','rest','brk',0,.72,0],['lift','rest','thr',0,0,1]]){
   A.foot={L,R:H};
   for(let j=0;j<14;j++){
    for(const [q,v] of [cl,br,th].entries())A.ped[q]+=(v-A.ped[q])*([22,14,14][q]/60);
    sample(i,j,true);
   }
  }

  // Export the rigid interior and the sampled crew into a single file.
  const offset=xyz.length/9;
  const fixed=(()=>{
 const CR=C.R,s=r.root.getObjectByName('InteriorMesh')?.geometry;
 if(!s||!CR.J.D||!CR.J.C)return {id,num,log:'unsupported'};
 const {parts,pn}=s.userData.gb,attr=s.attributes,d={},files={};
 const xyz=[],items=[],v=new THREE.Vector3(),a=attr.position.array;
 for(const {kind,tag,group,start,end} of parts){
   if(group==='bay')continue;
   const lo=xyz.length/9;
   for(let i=start*9;i<end*9;i++)xyz.push(a[i]);
   items.push([tag||'',kind,lo,xyz.length/9,pn[start]]);
 }
 const g=cc.geometry,ix=g.index.array,b=g.attributes.skinIndex;
 const obs=Object.fromEntries(Object.entries(CR.bi).map(([n,q])=>[q,n]));
 r.root.updateMatrixWorld(true);cc.skeleton.update();
 let prev=null;
 for(let i=0;i<ix.length;i+=3){
   const bone=b.getX(ix[i]);
   if(bone>=CR.bi.DHips)continue;
   const style=Math.round(g.attributes.aPat.getW(ix[i]))%32;
   const name=bone!==CR.bi.Fix?obs[bone]:style===CREW_PAT.pad?'Sleeve':style===CREW_PAT.seat?'Seat':'Fix';
   if(prev!==name){const n=xyz.length/9;items.push(['@control',name,n,n,0]);prev=name;}
   for(let j=0;j<3;j++){
     v.fromBufferAttribute(g.attributes.position,ix[i+j]);
     cc.boneTransform(ix[i+j],v);
     xyz.push(v.x,v.y,v.z);
   }
   items.at(-1)[3]=xyz.length/9;
 }

    return {items,xyz};
  })();
  const raw=new Float32Array(xyz.length+fixed.xyz.length);
  raw.set(xyz);raw.set(fixed.xyz,xyz.length);
  let text='';const bytes=new Uint8Array(raw.buffer);
  for(let i=0;i<bytes.length;i+=20000)text+=String.fromCharCode(...bytes.subarray(i,i+20000));
  return {id,num,level,files:{'.bin':btoa(text)},data,pedals:R.pedals,rests:R.rests,
    offset,items:fixed.items,low:cc===C.low,log:data.length+' poses, '+bytes.length+' bytes'};
 }finally{dropCarMesh(r)}
}
