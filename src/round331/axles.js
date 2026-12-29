({night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),M=m.mech,W=m.wheels;
 const w=W.map(v=>v.piv.position.clone());
 const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
 const poses=[];
 for(let i=-8;i<=8;i++){
   W.forEach((v,j)=>{v.piv.position.copy(w[j]);v.piv.rotation.set(0,j<2?i*.06625:0,0);v.w.rotation.x=i*.8;v.piv.position.y+=i*(i>0?.020:.0175);kpShift(v,j<2?i*.06625:0)});
   MechParts.sync(m,M,null);
   const g=M.mesh.geometry,p=g.attributes.position.array;
   poses.push(buf(p));
 }
 const g=M.mesh.geometry;
 return {log:poses.length,poses,index:Array.from(g.index.array),P:M.P.map(t=>[t.o,t.nv,t.sp331||t.t,t.wheel])}
}
