function cut169(S,previous=false){
 const m=factoryFor(S.id).buildRig(S.id,{night:false}),root=new THREE.Group(),b=m.bay||{},E=b.engF||b.engR||{x0:-.243,x1:.243,z0:-.442,z1:-1.064,y0:.125,top:.688};
 const g=m.root.getObjectByName('BodyMesh').geometry,h=g.userData.gb,cut=new THREE.BufferGeometry(),ix=[];
 for(const p of h.parts)if(p.group==='bay'&&!p.unit?.includes('Lining'))for(let j=p.start*3;j<p.end*3;j++)ix.push(j);
 for(let k of ['position','color'])cut.setAttribute(k,g.attributes[k].clone());
 cut.setIndex(ix);cut.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({roughness:.55,metalness:.21,vertexColors:true,side:THREE.DoubleSide});
 const fixed=new THREE.Mesh(cut,mat);root.add(fixed);
 detail110(m,true);
 const copy=o=>{if(!o)return;let v=new THREE.Mesh(o.geometry,o.material);v.frustumCulled=false;root.add(v);return v};
 let engine=copy(m.detail110),live=copy(m.mech.mesh),extra=copy(m.motion169?.mesh);
 const reset=v=>{if(engine)engine.geometry.setDrawRange(0,v?engine.geometry.userData.prior169:Infinity);if(extra)extra.visible=!v};
 if(previous)reset(true);
 const wp=m.wheels.map(w=>w.piv.position.clone()),cx=(E.x1+E.x0)/2,cz=(E.z0+E.z1)/2;
 function shot(key){
   const rev=b.engR||S.formula||S.id==='ballista_v10',big=S.id==='caisson_6x6',f=wp[0],r=wp[2],z=(f.z+r.z)/2,sp=f.z-r.z;
   if(key==='front'||key==='rear'){let a=key==='front'?f:r;return [[a.x-.21,a.y+.14,a.z],key==='front'?1.02:2.02,.27,big?1.49:.84]}
   if(key==='full')return [[0,big?.92:.39,z],1.02,.61,(big?1.03:.985)*sp+.55];
   if(key==='drive')return [[0,big?.81:.28,z],1.28,-.87,sp*.86+.31];
   return [[cx,E.top-(E.top-E.y0)*.28,cz],rev?3.67:-.55,.87,big?1.27:.96]
 }
 // Separate the outer wheelhouses from the running gear in axle views.
 const axleView=key=>{
   fixed.visible=!['front','rear'].includes(key);
   engine.visible=fixed.visible;
 };
 const dispose=()=>{mat.dispose();cut.dispose();dropCarMesh(m)};
 return {root,m,shot,axleView,dispose,reset,wp,engine,extra,live};
}
