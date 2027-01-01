({id,num,level,night,extra})=>{
 const s=G.spec,r=buildCarMesh(s,false,night),C=r.crewRig;
 try{
  if(!C)return {id,num,log:'no crew'};
  const R=C.R,cc=level==='vlow'&&C.low||C.mesh,A=new CrewAnim(r,s);
  const a=cc.geometry.attributes,ix=cc.geometry.index.array,T=THREE,V=new T.Vector3();
  const groups={},map=new Map(),data=[],xyz=[];
  const legs=['DHandL','DHandR','DForeL','DForeR','DShinL','DShinR','DThighL','DThighR','Wheel','PaddleL','PaddleR','DFootL','DFootR','Pedal1','Pedal2'];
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
  r.crewAnim=A;
  for(const [i,w,n] of phases)for(let j=0;j<n;j++){
    const dt=1/60,t=j/n,a=(i==='left'||i==='right')?Math.min(t*2,1):1;
    const brake=i==='brake',c={rpm:10000,u:40,v:0,gear:i==='shift'||brake?4:3,delta:w*s.lock*a,lastThr:brake?0:.68};
    const o=crewDrive(r,c,s,false,true);
    o.brk=+brake;o.mode='run';o.rough=.15;
    A.update(dt,o);

   r.root.updateMatrixWorld(true);cc.skeleton.update();
   const parts={};
   for (const k of legs)stash(k,parts,data.length);
   data.push({i,j,rho:A.rho,angles:A.ped.slice(),elbows:['L','R'].flatMap(k=>A.bodyPos(A.b('DFore'+k))),handbrake:A.hbK,parts});
  }
  // Export the rigid interior and the sampled crew into a single file.
  const raw=new Float32Array(xyz);
  if(!raw.every(Number.isFinite))throw Error('non-finite joint');
  let text='';const bytes=new Uint8Array(raw.buffer);
  for(let i=0;i<bytes.length;i+=20000)text+=String.fromCharCode(...bytes.subarray(i,i+20000));
  return {id,num,level,files:{'.bin':btoa(text)},data,pedals:R.pedals,rests:R.rests,
    triangles:Object.fromEntries(legs.map(k=>[k,groups[k].length/3])),low:cc===C.low,log:data.length+' poses, '+bytes.length+' bytes'};
 }finally{dropCarMesh(r)}
}
