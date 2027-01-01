({id,num,level,night,extra})=>{
 const s=G.spec,r=buildCarMesh(s,false,night),C=r.crewRig;
 try{
  if(!C)return {id,num,log:'no crew'};
  const R=C.R,cc=level==='vlow'&&C.low||C.mesh,A=new CrewAnim(r,s);
  const a=cc.geometry.attributes,ix=cc.geometry.index.array,T=THREE,V=new T.Vector3();
  const groups={},map=new Map(),data=[],xyz=[];
  const legs=['DHandL','DHandR','DForeL','DForeR','DShinL','DShinR','DThighL','DThighR'];
  const flags=[];
  for(const k of legs.concat(flags)){
   const take=k[0]==="D" && k.includes("Hand") ? Object.keys(R.bi).filter(t=>/^D(Hand|Middle|Little|Ring|Thumb|Index)/.test(t)&&t.replace(/[12]$/,"").endsWith(k.slice(-1))).map(t=>R.bi[t]) : [R.bi[k]],ids=[];
   for(let i=0;i<ix.length;i+=3)if(take.includes(a.skinIndex.getX(ix[i])))ids.push(ix[i],ix[i+1],ix[i+2]);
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
  const phases=[['rest',0,24],['left',-1,61],['right',1,104],['release',0,55],['shift',0,15],['brake',.13,28],['return',0,34]];
  for (const [i,w,n] of phases)for(let j=0;j<n;j++){
   const dt=1/60;
   const s={steer:w*.592,gear:i==='shift'||i==='brake'||i==='return'?3:2,speed:22,hb:i==='brake',lock:.592,mode:'race',throttle:.38,brake:0,clutch:0};
   A.steer(dt,s);A.jobs(dt,s);A.wheelHands(dt,s);A.apply(dt,s);
   if(j%4 && j!==n-1)continue;
   r.root.updateMatrixWorld(true);cc.skeleton.update();
   const parts={};
   for (const k of legs)stash(k,parts,data.length);
   data.push({i,j,rho:A.rho,handbrake:A.hbK,parts});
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
