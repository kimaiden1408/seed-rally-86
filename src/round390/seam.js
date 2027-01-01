({id,num,level,night})=>{
 const S=G.spec,f=factoryFor(id),r=buildCarMesh(S,false,night),q=r.buffers150;
 try{
  const E=new Map(),groups=[],P=[],index=new Map();
  const vid=(p,i)=>{
    const point=[0,1,2].map(j=>Math.round(p[i+j]*1e4)),key=point.join(',');
    if(!index.has(key)){index.set(key,P.length);P.push(point)}
    return index.get(key);
  };
  let faces=0,volume=0,badArea=0;
  for(let k=0;k<2;k++){
    const name=k?'GlassMesh':'BodyMesh',m=r.root.getObjectByName(name);
    if(!m)continue;
    const geo=m.geometry,p=geo.attributes.position.array;
    for(const a of geo.userData.gb?.parts||[])if(a.kind===(k?'glass':'shell')){
      let n=groups.length;groups.push([name,a.tag,a.start,a.end,a.group,a.unit]);
      faces+=a.end-a.start;
      for(let t=a.start;t<a.end;t++){
        const v=[0,3,6].map(j=>vid(p,t*9+j));
        const [x,y,z]=v.map(i=>P[i]);
        const cross=ckCross(ckSub(y,x),ckSub(z,x));if(Math.hypot(...cross)<.1)badArea++;
        volume+=ckDot(x,ckCross(y,z))/6e12;
        for(let j=0;j<3;j++){
          const a=v[j],b=v[(j+1)%3];
          if(a===b)continue;
          const name=a<b?a+'-'+b:b+'-'+a;
          const m=E.get(name)||[];
          m.push([a,b,n,t]);E.set(name,m);
        }
      }
    }
  }
  const conflict=[],open=[],multi=[];
  let length=0;
  for(const v of E.values()){
    if(v.length===1){
      const [a,b]=v[0];open.push(v[0]);length+=Math.hypot(...ckSub(P[a],P[b]))*.1;
    }else if(v.length>2)multi.push(v);
    else if(v[0][0]===v[1][0])conflict.push(v);
  }
  const count=[open.length,multi.length,conflict.length,badArea];
  const points={};
  for(const [a,b]of [...open,...conflict.flat(),...multi.flat()]){points[a]=P[a];points[b]=P[b];}
  const info=f.debugInspectCar(id,{car:r,quiet:true});
  return {id,num,night,level,wb:S.wb,groups,points,open,conflict,multi,faces,length,volume,count,measured:info.shell,issues:info.issues,range:[info.minTriangles,info.triangles],draws:info.drawCalls,log:[faces,count.join('/'),length.toFixed(0),volume.toFixed(3),info.shell.boundaryEdges,info.triangles].join(' ')};
 }finally{dropCarMesh(r)}
}
