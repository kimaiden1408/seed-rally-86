({id,num,level,night})=>{
 const m=buildCarMesh(G.spec,false,night);
 const bad=[],stats={};
 try{
  detail110(m,true);
  for(const o of [m.mech,m.motion169]){
    if(!o?.P||!o.mesh?.geometry.index)continue;
    const g=o.mesh.geometry,ix=g.index.array,pos=g.attributes.position.array,N=g.attributes.normal.array;
    let p=0;
    for(let j=0;j<ix.length;j+=3){
      const I=ix[j],J=ix[j+1],K=ix[j+2];
      while(p<o.P.length-1&&I>=o.P[p+1].o)p++;
      const z=o.P[p];
      const i=3*I,b=3*J,c=3*K;
      const x=pos[b]-pos[i],y=pos[b+1]-pos[i+1],w=pos[b+2]-pos[i+2],r=pos[c]-pos[i],s=pos[c+1]-pos[i+1],t=pos[c+2]-pos[i+2];
      const a1=y*t-w*s,a2=w*r-x*t,a3=x*s-y*r;
      const len=Math.hypot(a1,a2,a3);
      const dot=(a1*(N[i]+N[b]+N[c])+a2*(N[i+1]+N[b+1]+N[c+1])+a3*(N[i+2]+N[b+2]+N[c+2]))/3/len;
      const tag=z.t;const rec=stats[tag]??=[0,0,0,0,0];
      rec[0]++;rec[1]+=dot<0;rec[2]+=len<1e-12;rec[3]+=!(Number.isFinite(dot));rec[4]+=I===z.o?1:0;
      if((!Number.isFinite(dot)||dot<0)&&bad.length<5)bad.push([o===m.mech?'mech':'detail',p,z.id||z.kit293||z.t,z.f,dot]);
    }
    for(const z of o.P)if(stats[z.t]){let st=stats[z.t];st[5]=(st[5]||0)+z.nv;}
  }
  return {stats,bad,log:JSON.stringify(stats)};
 }finally{dropCarMesh(m)}
}
