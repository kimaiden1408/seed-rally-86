({num,id,level,night})=>{
 const T=THREE,S=G.spec,r=buildCarMesh(S,false,night),xyz=new T.Vector3(),I=r.I;
 try{
  r.root.updateMatrixWorld(true);
  const rows=[],pts=[],read=v=>v.toArray().map(x=>Math.round(x*1e6)*.001);
  const lists={},bounds={};
  function capture(obj){
   const a=obj.geometry?.attributes;
   if(!a)return;
   const {position:p,aDial:d}=a;
   for(let i=0;i<p.count;i++){
     xyz.fromBufferAttribute(p,i).applyMatrix4(obj.matrixWorld);
     const {x,y,z}=xyz;
     if(z<1.865||z>1.97||y<1.59||y>1.842||x<-.34||x>.65)continue;
     let k=0;
     if(d?.getZ(i)===8){
       k=d.getW(i)/4096;
       const b=bounds[k]??=new T.Box3();b.expandByPoint(xyz);
       (lists[k]??=[]).push(read(xyz));
     }
     if(z>=1.897&&z<=1.923&&y<1.837&&y>1.622&&x<.15&&x>-.28)
       pts.push(read(xyz).join(','));
   }
  }
  r.root.traverse(capture);
  const faces=Object.keys(bounds).map(n=>[+n,read(bounds[n].min),read(bounds[n].max),lists[n].length]);
  for(const [i,b] of [[1,I.tach],[7,I.boost],[8,I.air],...(I.g35||[]).map(g=>[g.dial,g.bone])])if(b){
    rows.push([i,read(b.getWorldPosition(xyz))]);
  }
  const points=[...new Set(pts)].map(v=>v.split(',').map(Number));
  return {faces,points,rows,num,id,level,night,log:[faces.length,points.length,rows.length].join(' ')};
 }finally{dropCarMesh(r)}
}
