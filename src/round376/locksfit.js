({night,extra})=>{
 const surface=extra.includes('winter')||extra.includes('snow')?'snow':extra.includes('gravel')?'gravel':'tarmac';
 const env={surface,air:surface==='snow'?-3:17,wet:0,lay:{gravel:surface==='gravel'?1:0,snow:surface==='snow'?1:0,ice:0,slush:0}};
 const rec=setupRec(G.spec,env),run=setupSpec(G.spec,{...rec,c:extra.includes('winter')?'tWi':tyresFor(G.spec,surface)[0]},env);
 if(extra.includes('winter')&&(run.tyreKey!=='tWi'||run.tySh[0].rimIn!==18))throw Error('Winter kit '+run.tyreKey+' '+run.tySh[0].rimIn);
 const fitted=(S,_,night)=>{const rig=buildCarMesh(S,false,night,null,run);tyreMeshFit(rig,run);return rig};
 const S=G.spec,m=fitted(S,false,night),M=m.mech,W=m.wheels;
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
 return {log:[poses.length,run.tySh[0].rimIn,M.P.find(x=>x.t==='ring')?.ro],poses,steps,hubs,index:Array.from(g.index.array),P:M.P.map(t=>[t.o,t.nv,t.kit293||t.po213||t.t,t.wheel])}
}
