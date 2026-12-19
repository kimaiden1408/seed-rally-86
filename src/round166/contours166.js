// Evaluate in the loaded Solo page with init() suppressed. All distances
// are in mm from the vehicle centre plane, ground and front axle.
()=>{
 CarLights.init();
 const car=factoryFor('xebec_24v').buildRig('xebec_24v',{night:false});
 const rows=car.design.xeSections,front=car.cab.axles[0];
 const pos=car.root.getObjectByName('GlassMesh').geometry.attributes.position.array;
 const data=[],points=new Set(),key=(x,y,z)=>[x,y,z].map(Math.round).join('/');
 for(let i=0;i<pos.length;i+=3)points.add(key(pos[i]*1000,pos[i+1]*1000,(front-pos[i+2])*1000));
 function record(name,r,index,glass=false){
   const [x,y,u]=r.pts[index];
   if(glass&&(!points.has(key(x,y,u))||!points.has(key(-x,y,u))))throw Error('missing glass vertex '+name+'/'+r.u);
   data.push([SR86_BUILD,name,r.u,index,...[x,y,u].map(n=>+n.toFixed(2))]);
 }
 for(const r of rows){
   if(r.u>=690&&r.u<=1012)for(let j=14;j<=22;j++)record('windscreen',r,j,true);
   if(r.u>=716&&r.u<=1550){
     record('side_lower',r,10,true);record('side_upper',r,11,true);
     if(r.pts[10][1]>=r.pts[11][1])throw Error('crossed side window');
   }
   if(r.u>=1012&&r.u<=1688)record('roof_centre',r,22);
   if(r.u>=432&&r.u<=1590)record('door_crease',r,7);
 }
 const w=car.wipePlans[0],sample=glass115(pos,w);
 const s0=(w.p0[1]-w.baseY)*w.sn-(w.p0[2]-w.baseZ)*w.cs;
 let misses=0;
 for(let i=0;i<=128;i++)for(let j=0;j<=16;j++){
   const theta=w.sweep*i/128-w.park,r=w.inner+(w.reach-w.inner)*j/16;
   if(sample(w.p0[0]-Math.cos(theta)*r,s0+Math.sin(theta)*r)==null)misses++;
 }
 // Verify the driver's central field, excluding exterior views beyond the screen.
 car.root.updateMatrixWorld(true);
 const restore=new Map();
 car.root.traverse(obj=>{if(obj.isMesh)for(const mat of [].concat(obj.material)){
   if(!restore.has(mat))restore.set(mat,mat.side);mat.side=THREE.DoubleSide;
 }});
 let blocked=0;
 try{
   for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++){
     const dir=new THREE.Vector3(i*.04,j*.028,1).normalize();
     const hits=new THREE.Raycaster(car.eye.position,dir,.01,1.8).intersectObject(car.root,true);
     if(hits[0]?.object.name!=='GlassMesh')blocked++;
   }
 }finally{for(const [mat,side] of restore)mat.side=side}
 if(+SR86_BUILD===166&&(misses||blocked))throw Error('wiper misses '+misses+', obstructed rays '+blocked);
 return {data,misses,blocked};
}
