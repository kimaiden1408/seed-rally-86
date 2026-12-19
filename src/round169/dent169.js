// Reuse the same deformation field and rest coordinates even when the
// powertrain is first revealed *after* a collision. Rebuild from rest
// after repair. A cover can move independently from all these parts.
function dent169(rig,dents){
 const H=rig.dv,g=rig.detail110?.geometry;
 if(!g||!H||(!dents.length&&!rig.crush169))return;
 const attr=g.attributes.position,A=attr.array,n=attr.count;
 let mm=rig.crush169;
 if(!mm){
   const cr=new Float32Array(n*4),cs=H.seed169;
   for(let i=0;i<n;i++){
     const x=A[3*i],y=A[3*i+1],z=A[3*i+2];
     cr[4*i]=crumple(x,y,z,cs);cr[4*i+1]=crumple(z,x,y,cs+7)-.5;
     cr[4*i+2]=crumple(y,z,x,cs+13)-.5;cr[4*i+3]=crumple(x+y,z,y,cs+3)-.5;
   }
   mm=rig.crush169={orig:A.slice(),acc:new Float32Array(A.length),cr,rigid:new Uint8Array(n),bay:new Uint8Array(n).fill(1)};
 }
 mm.acc.fill(0);const touched=new Uint8Array(n);
 for(const d of dents)CarDmg.dentAdd(H,mm,d,1,touched);
 const h=H.H;
 for(let j=0;j<A.length;j+=3){
   const o=mm.orig,a=mm.acc;
   const max=(o[j+2]>h.rzr-.15&&o[j+2]<h.rzf+.35&&o[j+1]>h.floor+.35)?(o[j+1]>h.belt-.05?.14:.2):.6;
   const k=touched[j/3]?Math.min(1,max/(Math.hypot(a[j],a[j+1],a[j+2])||1)):0;
   for(let i=j;i<j+3;i++)A[i]=o[i]+a[i]*k;
 }
 attr.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
 if(!dents.length)rig.crush169=null;
}
