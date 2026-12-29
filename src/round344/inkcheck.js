({id,num,night,level})=>{
 const T=THREE,S=G.spec,opt=level==='vlow'?4:2;
 T.ShaderChunk.encodings_pars_fragment = "#ifndef GAMMA_FACTOR\n#define GAMMA_FACTOR 2\n#endif\n"+T.ShaderChunk.encodings_pars_fragment;
 if(!window.checkInk){
   const rr=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
   rr.setSize(624,294,false);rr.toneMapping=T.CustomToneMapping;
   const sc=new T.Scene(),cam=new T.OrthographicCamera(-2.34,2.34,1.103,-1.103,.01,30);
   cam.position.set(5,.853,-.267);cam.lookAt(0,.614,-.267);
   sc.background=new T.Color(.18,.21,.265);
   const sun=new T.DirectionalLight(0xfff7e7,.68);
   sun.position.set(4,6,1);sc.add(sun,new T.HemisphereLight(0xffffff,0xa9b0c0,.62));
   window.checkInk={rr,sc,cam};
 }
 const {rr,sc,cam}=window.checkInk,gl=rr.getContext();
 rr.gammaFactor=opt;
 const files={},details=[],bad=[];
 const check=(v,k)=>{if(!v)bad.push(k)};
 const r=buildCarMesh({...S,num:night?78:10},false,night),q=r.buffers150;
 sc.add(r.root);CarLights.glowFor(r);
 const U=CarLights.lmat.uniforms;
 for(let k of ['uSky','uGnd','uSunC'])U[k].value.setRGB(...(k==='uSky'?[1.16,1.24,1.34]:k==='uGnd'?[.6,.6,.6]:[.65,.61,.52]));
 U.uSunD.value.set(.6,1,.2).normalize();U.uFogN.value=100;U.uFogF.value=120;
 const shot=k=>{
   rr.render(sc,cam);
   const g=q.meshes[0].geometry,a=g.attributes.aFilm344;
   // The road mesh reuses the full finish buffer. Only positions
   // and the selected indices get shorter when the interior drops out.
   const limit=g.attributes.position.count;
   check(a?.normalized&&(k==='road'?a.count>=limit:a.count===limit),k+' attribute');
   if(k==='road'){
     const start=g.drawRange.start,end=start+g.drawRange.count;
     check(a===q.coach.attributes.aFilm344&&g.index.array.subarray(start,end).every(j=>j<limit),'road range');
   }
   const er=gl.getError(),calls=rr.info.render.calls,faces=rr.info.render.triangles;
   check(er===0,k+' gl '+er);
   details.push([k,faces,calls,er,a?.count]);
   files['_'+k+'.jpg']=rr.domElement.toDataURL('image/jpeg',.96).split(',')[1];
 };
 let stats;
 try{
   const base=q.src[0].attributes.aFilm344,save=base.array.slice(),pos=q.src[0].attributes.position.array.slice();
   check(q.meshes[0].material.userData.look.U.uRace344.value===(night?78:10),'number');
   crewShow(r,0);
   shot('source');
   buffers150(q,true);
   const u=q.full[0].attributes.aFilm344,index=q.full[0].index.array;
   const remap=dest=>index.every((v,i)=>dest.array[2*v]===save[i*2]&&dest.array[2*v+1]===save[i*2+1]);
   check(remap(u),'index');
   if(bind150(q,-1)){
     check(q.joined,'batch');
     check(remap(q.meshes[0].geometry.attributes.aFilm344),'coach');
     shot('merged');restore150(q);
   }else bad.push('binding');
   crewShow(r,2);
   if(bind150(q,8)){
     shot('road');restore150(q);
   }
   crewShow(r,0);CarDmg.prep(r,S);
   const D=newDamage('real');
   for(const [x,y,z,nx,ny,nz,d]of [[.8,.631,-.26,-1,0,0,.181],[.512,.622,1.78,-.03,-.15,-1,.267]]){
     D.ver++;D.dents.push({x,y,z,nx,ny,nz,r:.624,s:28,d});
     CarDmg.deform(r,D,true);
   }
   shot('bent');
   check(save.every((v,j)=>base.array[j]===v),'rest coordinates moved');
   let moved=0,total=0;
   for(let j=0;j<base.count;j++)if(save[2*j]){
     total++;
     if(Math.abs(q.src[0].attributes.position.array[3*j]-pos[3*j])>.002)moved++;
   }
   check(moved>0,'no moved printed vertices');
   const dr=r.dv.panels.find(p=>p.P.id==='doorFL');
   dr.st='loose';dr.th=.43;CarDmg.panelLift(r,dr);CarDmg.panelPose(dr);
   CarDmg.deform(r,D,true);shot('open');
   const hand=dr.g.children.find(m=>m.geometry.attributes.aFilm344);
   check(!!hand,'hinge rest');
   const movedPanel=hand.geometry.attributes.aFilm344.array;
   check(movedPanel.length===hand.userData.tl.list.length*6&&hand.userData.tl.list.every((t,j)=>save.slice(t*6,t*6+6).every((v,i)=>movedPanel[j*6+i]===v)),'attachment order');
   const add=Debris.add,rip=Snd.rip,say=Damage.say;
   let item;
   try{
     Debris.add=(mesh,pos,rot)=>{item=mesh;item.position.copy(pos);item.quaternion.copy(rot);sc.add(mesh)};
     Damage.say=Snd.rip=()=>{};
     CarDmg.panelOff(r,{dmg:D,V:[13,0,0]},dr);
     const attr=item?.geometry.attributes.aFilm344;
     check(attr&&attr.count===item.geometry.attributes.position.count&&movedPanel.every((v,i)=>attr.array[i]===v),'debris rest');
     check(item.children.some(m=>m.userData.glass&&m.material.transparent),'glass');
     check(attr.count===item.geometry.drawRange.count+item.children.reduce((s,m)=>s+m.geometry.attributes.position.count,0),'pane range');
     shot('released');
   }finally{
     if(item){sc.remove(item);item.traverse(m=>m.geometry?.dispose())}
     Debris.add=add;Snd.rip=rip;Damage.say=say;
   }
   stats={moved,total,atlas:srPrint344().image.data.byteLength,table:stEdges344().image.data.byteLength};
   check(srPrint344()===srSheet344,'texture');
   return {files,id,level,night,stats,bad,details,log:JSON.stringify({details,bad,stats})};
 }finally{restore150(q);dropCarMesh(r)}
}
