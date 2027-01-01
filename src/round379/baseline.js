({id,num,night,level})=>{
 const r=buildCarMesh(G.spec,false,night);
 try{
  const C=CarLights;
  scene.fog ||= new THREE.Fog(0x708495,175,450);
  C.glowFor(r);
  const group=r._faces.geometry.attributes.aG.array;
  const lamps=Array.from(new Set(group)).sort((x,y)=>x-y);
  const snapshots={};
  const run=(name,mode,fogMode,rain,vis,brk,gear,flash)=>{
   Object.assign(Atmos,{W:{rain,snow:0,vis},amb:.035,dark:1,vis});
   Object.assign(C,{mode,fogMode,flashT:flash?.4:0});
   C.update(.5,r,{gear,lastBrk:brk},false);
   const draw=['head','aux','fog','rev','tail','dash'].map(k=>+C[k].intensity.toFixed(5));
   snapshots[name]={draw,state:{...C.st},mist:[BEAM.hi,BEAM.fi,C.puffs.visible],faces:[...C.lmat.uniforms.uI.value]};
  };
  run('off','off','off',0,1000,0,2);
  run('park','side','off',0,1000,0,0);
  run('dip','dip','off',0,1000,0,3);
  run('high','main','off',0,1000,0,3);
  run('brake','off','off',0,1000,1,1);
  run('reverse','off','off',0,1000,0,-1);
  run('fog','off','on',0,1000,0,2);
  run('rain','auto','auto',1,250,0,3);
  run('wet','auto','auto',1,50,0,2);
  run('flash','off','off',0,1000,0,1,1);
  for(let l of r.lamps)CarDmg.breakLamp(r,l,true);
  run('broken','main','on',1,50,1,-1);
  return {id,num,night,level,lamps,snapshots,log:[snapshots.broken.draw,snapshots.broken.mist]};
 }finally{CarLights.off();dropCarMesh(r)}
}
