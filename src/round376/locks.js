({night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),M=m.mech,W=m.wheels;
 const w=W.map(v=>v.piv.position.clone());
 const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
 const poses=[],steps=[],hubs=[];
 for(let i=-14;i<=10;i++)for(const steer of [-.6,-.45,-.3,-.15,0,.15,.3,.45,.6]){steps.push([i,steer]);
   W.forEach((v,j)=>{v.piv.position.copy(w[j]);v.piv.rotation.set(0,j<2?steer:0,0);v.w.rotation.x=i*.8;v.piv.position.y+=.01*i;kpShift(v,j<2?steer:0)});
   MechParts.sync(m,M,null);
   const g=M.mesh.geometry,p=g.attributes.position.array;
   poses.push(buf(p));
   hubs.push(W.map(w=>[...w.piv.position.toArray(),...w.piv.quaternion.toArray()]));
 }
 const g=M.mesh.geometry;
 return {log:poses.length,poses,steps,hubs,index:Array.from(g.index.array),P:M.P.map(t=>[t.o,t.nv,t.kit293||t.po213||t.t,t.wheel])}
}
