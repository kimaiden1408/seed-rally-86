()=>{
 const m=buildCarMesh(carById('lugger_18'),false,false);
 const V=THREE.Vector3,mesh=m.root.getObjectByName('InteriorMesh').geometry;
 const helms=[m.crewRig.R.J.D.helm,m.crewRig.R.J.C.helm].map(p=>new V(...p)),eye=m.eye.position;
 const tri=new THREE.Triangle(),tmp=new V(),d=[Infinity,Infinity], shell=m.root.getObjectByName('GlassMesh').geometry.attributes.position;
 const glass=[],T=crewKind('pad',0);
 for(let i=0;i<shell.count;i+=3){
   const face=new THREE.Triangle(...[0,1,2].map(j=>new V().fromBufferAttribute(shell,i+j)));
   glass.push(face);
 }
 const rays=Array.from({length:51},(_,j)=>new THREE.Ray(eye,new V(0,Math.tan(j*Math.PI/360),1).normalize()));
 const sections=[];let gap=Infinity, first=90;
 const check=(attr,i,j,k)=>{
   tri.a.fromBufferAttribute(attr,i);tri.b.fromBufferAttribute(attr,j);tri.c.fromBufferAttribute(attr,k);
   sections.push(tri.clone());helms.forEach((p,l)=>d[l]=Math.min(d[l],p.distanceTo(tri.closestPointToPoint(p,tmp))));
   for(let s=0;s<rays.length&&s*.5<first;s++)if(rays[s].intersectTriangle(tri.a,tri.b,tri.c,false,tmp))first=s*.5;
   if(tri.a.y>.7)for(const f of glass)gap=Math.min(gap,tri.a.distanceTo(f.closestPointToPoint(tri.a,tmp)));
 };
 for(const p of mesh.userData.gb.parts)if(p.tag==='cage')
   for(let i=p.start*3;i<p.end*3;i+=3)check(mesh.attributes.position,i,i+1,i+2);
 const g=m.crewRig.mesh.geometry,ix=g.index.array,p=g.attributes.aPat;
 let pads=0;
 for(let i=0;i<ix.length;i+=3)if(p.getW(ix[i])===T){check(g.attributes.position,ix[i],ix[i+1],ix[i+2]);pads++}
 let gaps=[Infinity,Infinity],count=[0,0];
 for(let i=0;i<p.count;i++){
   if(Math.floor(p.getW(i)%32+.5)!==crewKind('open',0))continue;
   const v=new V().fromBufferAttribute(g.attributes.position,i),s=v.x>0?0:1;count[s]++;
   for(const t of sections)gaps[s]=Math.min(gaps[s],t.closestPointToPoint(v,tmp).distanceTo(v));
 }
 if(!count.every(n=>n>10))throw Error('no helmet geometry');
 const a=[SR86_BUILD,pads,...d.map(v=>Math.round(v*1000)),Math.round(gap*10000)/10,first,...count,...gaps.map(v=>Math.round(v*10000)/10)];dropCarMesh(m);return a;
}
