({id,num,level,night,extra})=>{
 const car=buildCarMesh(G.spec,false,night),M=car.mech,W=car.wheels;
 try{
  detail110(car,true);
  const C=car.motion169;
  const nverts=C.mesh.geometry.attributes.position.count;
  const buffer=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
  const map=new Int32Array(nverts).fill(-1),parts=[];
  let select=[];
  for(const [j,o] of C.P.entries()){
    if(!['duct ribs','flex hose','brake union','caliper','five stud flange','vent bridges','rotating hub','rotor slots','shaft'].includes(o.id))continue;
    if(!extra.includes('all')&&!['duct ribs','flex hose','brake union','caliper'].includes(o.id))continue;
    parts.push([select.length,o.nv,o.id,j,o.wheel,o.t,o.r]);
    for(let k=o.o;k<o.o+o.nv;k++){map[k]=select.length;select.push(k)}
  }
  const src=C.mesh.geometry.index.array,idx=[];
  for(let u of src)if(map[u]>=0)idx.push(map[u]);
  const p=W.map(w=>w.piv.position.clone()),G=[],steps=[];
  const dense=extra.includes('dense');
  const yaws=dense?[-.6,-.45,-.3,-.15,0,.15,.3,.45,.6]:[-.6,0,.6];
  for(let i=-14;i<=10;i+=dense?1:4)for(const steer of yaws){
    steps.push([i,steer]);
    W.forEach((v,j)=>{v.piv.position.copy(p[j]);v.piv.rotation.set(0,j<2?steer:0,0);v.w.rotation.x=i*.8;v.piv.position.y+=.01*i;kpShift(v,j<2?steer:0)});
    MechParts.sync(car,M,null);MechParts.sync(car,C,null);
    const pos=C.mesh.geometry.attributes.position.array,V=new Float32Array(select.length*3);
    for(const [k,l]of select.entries())V.set(pos.subarray(3*l,3*l+3),k*3);
    G.push(buffer(V))
  }
  return {id,level,G,steps,idx,parts,log:JSON.stringify([G.length,G[0].length*G.length,idx.length/3,parts.length])}
 }finally{dropCarMesh(car)}
}
