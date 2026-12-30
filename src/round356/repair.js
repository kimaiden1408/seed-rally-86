({id,num,night,level,extra})=>{
 const S=G.spec,e={surface:'tarmac',air:19,lay:{gravel:0,snow:0,ice:0,slush:0},wet:0};
 const P=setupSpec(S,setupRec(S,e),e),r=buildCarMesh(S,false,night,null,P);
 const report=[],bad=[],check=(v,n)=>{if(!v)bad.push(n)};
 const c=G.car={u:8,v:.3,psi:0,hint:0,vyb:0,dmg:newDamage('real'),w:r.wheels.map(w=>({Fy:0,Fz:0,omega:0,x:w.piv.position.x,y:.33,z:w.piv.position.z,surf:'tarmac',g:0,gt:[0,1,0]}))};
 const rip=Snd.rip;
 try{
   Snd.rip=()=>{};
   tyreMeshFit(r,P);
   CarLights.glowFor(r);CarDmg.prep(r,S);
   r.root.position.set(4,.5,3);r.root.rotation.set(.03,.34,.08);
   for(const [i,w]of r.wheels.entries()){
     w.a=.3+i*.79;w.w.rotation.x=w.a;
     w.piv.rotation.set(.003,i<2?.36:0,.08);
     if(w.w2){w.w2.rotation.x=-.5;w.beam.rotation.x=.09}
   }
   const types=level==='vlow'||num>50&&num!==54?['basic']:['basic','fitted','bare'];
   for(const type of types){
     const fitted=type!=='basic',bare=type==='bare';
     if(fitted)WheelViz.attach(r,P,S);
     check(!!r.wv===fitted,'renderer');
     for(const [i,w]of r.wheels.entries()){
       const X=r.wv?.W[i];
       c.dmg.w[i].rim=fitted?.91:0;
       c.dmg.w[i].deb=bare?1:0;
       if(fitted)WheelViz.frame(r,c,0,false);
       r.root.updateMatrixWorld(true);
       const at=(X?.g||w.beam||w.w).getWorldPosition(new THREE.Vector3());
       if(!X && w.fit343?.bind)w.w.localToWorld(at.set(w.fit343.bind,0,0));
       const a=X?.sp.quaternion.clone();
       const spin=w.piv.getWorldQuaternion(new THREE.Quaternion());
       if(X)spin.multiply(a);
       const key=type+'/'+i;
       const radius=bare?X.rb+WV_FL:X?.R0||(r.wheelRAx?.[i>>1]||r.wheelR)*(w.sc0?.[1]||1);
       CarDmg.loseWheel(r,i,c);
       CarDmg.loseWheel(r,i,c);
       check(r.dv.lost[i]&&w.w.scale.x<.01&&(!w.w2||w.w2.scale.x<.01)&&(!X||!X.g.visible),key+' lost');
       check(Debris.list.length===1,key+' duplicate');
       const d=Debris.list[0],m=d.mesh,g=m.geometry;
       const metal=bare?g:fitted?m.children[0]?.geometry:g;
       check(!!metal?.attributes.color,key+' rim');
       check(Math.abs(radius-d.r)<.00001,key+' contact');
       check(m.position.distanceTo(at)<1.e-6,key+' centre');
       if(X)check(Math.abs(1-Math.abs(m.quaternion.dot(spin)))<1e-5,key+' rotation');
       metal.computeBoundingBox();
       const b=metal.boundingBox.getSize(new THREE.Vector3());
       check(b.x>.04&&b.y>.22&&b.z>.22,key+' envelope');
       if(w.w2)check(b.z>w.td*2+radius,key+' bogie');
       let moved=0;
       if(X){
         const p=metal.attributes.position,q=X.rm.geometry.attributes.position;
         for(let j=0;j<p.count;j++)if(Math.abs(p.getY(j)-q.getY(j))>.00005||Math.abs(p.getZ(j)-q.getZ(j))>.00005)moved++;
         check(moved>0,key+' dents');
         check(metal!==X.rm.geometry&&g!==X.tm.geometry,key+' clone');
         check(bare?m.children.length===0:m.children.length===1,key+' parts');
       }
       report.push([key,g.index?.count/3||g.attributes.position.count/3,moved,d.r,m.position.distanceTo(at),b.toArray()]);
       Debris.clear();
       r.dv.lost[i]=0;wheelSc(w);c.dmg.w[i].deb=0;
       check(!w.sc0||w.w.scale.distanceTo(new THREE.Vector3(...w.sc0))<1e-7,key+' restored scale');
       if(X){WheelViz.frame(r,c,0,false);check(X.g.visible&&X.tm.visible,key+' repair')}
     }
     WheelViz.detach(r);
   }
   for(const pool of [WheelViz.geo,WheelViz.tex])for(const a of pool.values())check(!WheelViz.users345.has(a),'leak after detach');
   check(WheelViz.geo.size<=8&&WheelViz.tex.size<=4,'limits');
   return {bad,report,log:JSON.stringify([report.length,bad.slice(0,3)])}
 }finally{Snd.rip=rip;Debris.clear();dropCarMesh(r)}
}
