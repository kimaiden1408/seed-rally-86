([i,level])=>{
 Gfx.level=level;const S=CARS[i];G.spec=S;
 const m=factoryFor(S.id).buildRig(S.id,{night:level==='vlow'}),b=m.bay||{},q=[],C=(v,x)=>{if(!v)q.push(x)};
 CarDmg.prep(m,S);
 let hood=m.dv?.panels.find(j=>j.P.engine),state='no hinged cover';
 if(hood){
   hood.st='loose';CarDmg.panelLift(m,hood);hood.th=.79;CarDmg.panelPose(hood);
   CarDmg.deform(m,{dents:[],mode:'real'},true);
   state=hood.P.id;C(hood.g&&hood.g.children.length,'empty cover');
   C(!m.detail110||m.detail110.parent===m.body,'lift');
 }
 detail110(m,true);
 const G1=m.detail110.geometry,M=m.motion169,p=M.mesh.geometry,xyz=p.attributes.position.array.slice(),a=G1.attributes.position.array;
 C(M.P.length>0&&a.length>G1.userData.prior169*3,'empty');
 C(m.detail110.parent===m.body&&M.mesh.parent===m.root,'owner');
 C(a.every(Number.isFinite)&&G1.attributes.normal.array.every(Number.isFinite),'fixed finite');
 let clear=[99,99];
 const refs=m.wheels.map(w=>w.piv.position.clone());
 for(let j=G1.userData.prior169*3;j<a.length;j+=3)for(let k=0;k<4;k++){
   let w=refs[k],dy=a[j+1]-w.y,dz=a[j+2]-w.z,dx=Math.abs(w.x-a[j])-(S.tyres?.[k>>1]||205)/2000;
   for(let l=0;l<2;l++)clear[l]=Math.min(clear[l],Math.max(dx,Math.hypot(dy-l*.1,dz)-w.y));
 }
 let changes=0;
 for(let t of [-1,-.5,0,.5,1]){
   m.wheels.forEach((w,k)=>{w.piv.rotation.y=k<2?t*.47:0;w.w.rotation.x=t*3.5;w.piv.position.y=refs[k].y+(t>=0?t*.1:t*.06)*(k%2?-.6:1)});
   m.input110=t*2;
   for(let o of [m.mech,M])MechParts.sync(m,o,null);
   let r=p.attributes.position.array;
   C(r.every(Number.isFinite)&&p.attributes.normal.array.every(Number.isFinite),'dynamic finite');
   if(t===1) for(let l=0;l<xyz.length;l+=3)if(Math.hypot(r[l]-xyz[l],r[l+1]-xyz[l+1],r[l+2]-xyz[l+2])>1e-4)changes++;
 }
 C(changes>0,'travel');
 let gone=0,back=0;
 m.dv.lost=[true,false,true,false];MechParts.sync(m,M,null);
 for(let o of M.P)if([0,2].includes(o.wheel)){
   if(p.attributes.position.array.subarray(3*o.o,3*(o.o+o.nv)).every(v=>v===0))gone++;
 }
 m.dv.lost=[false,false,false,false];MechParts.sync(m,M,null);
 for(let o of M.P)if([0,2].includes(o.wheel)&&p.attributes.position.array.subarray(3*o.o,3*(o.o+o.nv)).some(v=>v!==0))back++;
 C(gone&&gone===back,'repair');
 if(hood){hood.th=0;CarDmg.panelPose(hood)}
 detail110(m,false);C(!m.detail110.visible&&!M.mesh.visible,'close');
 const old=a.slice(),j=G1.userData.prior169*3;
 if(hood){
   const dent={x:a[j],y:a[j+1],z:a[j+2],nx:0,ny:0,nz:-1,d:.052,r:.17,s:2};
   CarDmg.deform(m,{dents:[dent],mode:'real',ver:5},true);
   C(a.every(Number.isFinite)&&Math.abs(a[j+2]-old[j+2])>.007,'no crush');
   CarDmg.deform(m,{dents:[],mode:'real',ver:6},true);
   C(a.every((v,k)=>v===old[k]),'dent repair');
 }
 const A=G1.userData.parts.filter(p=>p.unit?.startsWith('service169.'));
 let row=[S.id,S.name,level,S.epos,S.cyl,S.fs===0?'rear':S.fs===1?'front':S.tandem?'6x6':'4x4',...S.suspT,A.length,(a.length/3-G1.userData.prior169)/3,M.P.length,p.index.count/3,m.mech.P.filter(p=>p.t==='ring').length,m.mech.P.filter(p=>p.t==='coil').length,M.P.filter(p=>p.id==='CV gaiter').length,changes,5,gone,back,state,!M.mesh.visible,...clear.map(v=>Math.round(1000*v)),q.join(' / ')];
 dropCarMesh(m);return row;
}
