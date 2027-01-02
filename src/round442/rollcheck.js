({num,id,level,night})=>{
 const r=buildCarMesh(G.spec,false,night),q=r.buffers150;
 const rows=[];
 try{
   CarLights.glowFor(r);
   crewShow(r,2);
   const body=q.meshes[0],T=THREE;
   const V=new T.Vector3();
   for(let k=0;k<32;k++){
     if(!bind150(q,k))throw Error('No distance mesh '+k);
     const g=body.geometry,ix=g.index.array,roll=q.rolling;
     const start=q.far[0].drawRange.count-roll.length;
     if(start<0||start+roll.length>g.drawRange.count)throw Error('No tyre submission');
     const nodes=new Map();
     for(let j=0;j<roll.length;j++){
       const i=ix[start+j],a=g.attributes;
       if(i!==roll[j]||a.skinWeight.getX(i)!==1)throw Error('Split influence '+j);
       const b=a.skinIndex.getX(i);
       if(!nodes.has(b))nodes.set(b,new Set());
       nodes.get(b).add(i);
     }
     if(nodes.size!==q.bits.wheels435.length)throw Error('Axle count '+nodes.size);
     const update=()=>{r.root.updateMatrixWorld(true);body.skeleton.update()};
     const point=i=>body.boneTransform(i,V.fromBufferAttribute(g.attributes.position,i)).clone();
     update();
     let err=0,minShift=1,count=0;
     for(const [b,ids] of nodes){
       const bone=body.skeleton.bones[b],was=bone.quaternion.clone(),p=bone.position.clone();
       const home=bone.matrixWorld.clone(),old=[...ids].map(i=>point(i).applyMatrix4(body.bindMatrix));
       bone.position.y+=k%2?.059:-.04;
       bone.rotation.x+=.34+.173*k;
       if(b<=2)bone.rotateY((k%3-1)*.41);
       update();
       const m=bone.matrixWorld.clone().multiply(home.invert());
       let a=0,shift=0;
       for(const i of ids){
         const v=point(i).applyMatrix4(body.bindMatrix);
         shift=Math.max(shift,v.distanceTo(old[a]));
         err=Math.max(err,v.distanceTo(old[a++].applyMatrix4(m)));
         count++;
       }
       minShift=Math.min(minShift,shift);
       bone.position.copy(p);bone.quaternion.copy(was);update();
     }
     if(!(minShift>.01&&err<.00001))throw Error('Wheel drift '+err+' '+minShift);
     rows.push([k,roll.length/3,nodes.size,count,minShift,err]);
     restore150(q);
   }
   return {id,num,level,night,rows,log:[rows.length,rows[0][1],rows[0][3],Math.max(...rows.map(x=>x.at(-1)))]};
 }finally{restore150(q);dropCarMesh(r)}
}
