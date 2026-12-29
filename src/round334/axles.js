({night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),M=m.mech,W=m.wheels;
 try{
   const w=W.map(v=>v.piv.position.clone());
   const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
   const poses=[];
   for(const [mode,scale,lock,heights] of [
     ['stage',5,.3,[-30,-20,-10,0,10,20,30,40]],
     ['stand',3,.488692,[-50,-30,0,40,70,90]]]){
     for(let i=-scale;i<=scale;i++)for(const h of heights){
       const steer=i*lock/scale,spin=i*.87+h*.14;
       W.forEach((v,j)=>{
         const s=j<2?steer:0,camber=j<2?3+h*.022:1.5+h*.018;
         v.piv.position.copy(w[j]);v.piv.position.y+=.001*h;
         v.piv.rotation.set(0,s,mode==='stage'?Math.sign(w[j].x)*camber*Math.PI/180:0);
         v.w.rotation.x=spin;
         if(mode==='stage')kpShift(v,s);
       });
       MechParts.sync(m,M,null);
       const g=M.mesh.geometry,p=g.attributes.position.array;
       if(!p.every(Number.isFinite))throw Error('motion');
       poses.push({mode,h,spin,steer,q:W.map(v=>[v.piv.position.toArray(),v.piv.quaternion.toArray()]),p:buf(p)});
     }
   }
   const g=M.mesh.geometry;
   return {log:poses.length,poses,index:Array.from(g.index.array),P:M.P.map(t=>[t.o,t.nv,t.t,t.f,t.a?.f,t.b?.f])}
 }finally{dropCarMesh(m)}
}
