({num,id,level,night})=>{
 const r=buildCarMesh(G.spec,false,night);
 try{
   CarLights.glowFor(r);
   const m=r.pods;
   if(m?.lamps.length!==2)throw Error('No pop-up pair');
   retract115(r,1,true);
   const fixed=r.lamps.filter(l=>l.kind==='position');
   if(fixed.length!==2)throw Error('Missing parking pair');
   const faces=r._faces.geometry.attributes.position;
   const check=fixed.flatMap(l=>l._fv.map(i=>[i,faces.getX(i),faces.getY(i),faces.getZ(i)]));
   const data=[];
   for(let n=0;n<511;n++){
     const f=n<=255?n:510-n;
     retract115(r,f/255,true);
     const angle=m.bone.rotation.x,h=Math.cos(angle),s=Math.sin(angle);
     let vertex=0,vec=0,lamp=0,park=0,count=0;
     for(const {buffers,home,light}of m.lamps){
       lamp=Math.max(lamp,Math.hypot(light.p[1]-m.pin-h*(home[1]-m.pin)+s*(home[2]-m.edge),
         light.p[2]-m.edge-s*(home[1]-m.pin)-h*(home[2]-m.edge)));
       for(const {attr,saved,point} of buffers){
         const y0=point?m.pin:0,z0=point?m.edge:0;
         for(const [i,y,z]of saved){
           const e=Math.hypot(attr.getY(i)-y0-h*(y-y0)+s*(z-z0),attr.getZ(i)-z0-s*(y-y0)-h*(z-z0));
           if(point)vertex=Math.max(vertex,e);
           else vec=Math.max(vec,e);
           count++;
         }
       }
     }
     for(const [i,x,y,z]of check)
       park=Math.max(park,Math.hypot(faces.getX(i)-x,faces.getY(i)-y,faces.getZ(i)-z));
     if(!(count>16&&vertex<3e-7&&vec<3e-7&&lamp<3e-7&&park===0))throw Error('Pivot error at '+n);
     data.push([n,f,angle,count,lamp,vertex,vec,park]);
   }
   return {id,num,level,night,data,log:'Stroke '+data.length+' checks at '+data[0][3]+' points and vectors'};
 }finally{dropCarMesh(r)}
}
