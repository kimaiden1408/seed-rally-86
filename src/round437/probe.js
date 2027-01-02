({id,num,level,night})=>{
 if(TEX.lens?.image.width!==(lamp37Big()?2048:1024)){
   TEX.lens?.dispose();TEX.lens=null;
   CarLights.lmat.uniforms.uTex.value=lensAtlas();
 }
 const S=G.spec,r=buildCarMesh(S,false,night),s=carShape(S);
 try{
   CarLights.glowFor(r);
   if(r.pods)retract115(r,1,true);
   const map=r.circuits379,A=r._faces.geometry.attributes,p=r._glow.geometry.attributes.position;
   const F=r._faces.geometry.index.array;
   const corners=[],points=[],reflectors=[],logs=[],state=[];
   const xyz=j=>[p.getX(j),p.getY(j),p.getZ(j)];
   const uv=TEX.lensUV;
   function key(i){
     const u=A.uv.getX(i),v=A.uv.getY(i);
     return Object.keys(uv).find(k=>{let q=uv[k];return u>=q.u0-1e-6&&u<=q.u1+1e-6&&v>=q.v0-1e-6&&v<=q.v1+1e-6});
   }
   for(const [j,l]of r.lamps.entries()){
     if(l.roof385)continue;
     let faces=new Set(l._fv),cell={};let hardware398=0;
     for(let i=0;i<F.length;i+=3){
       const q=F[i];if(!faces.has(q))continue;
       const a=F[i+1],b=F[i+2],g=A.aG.getX(q);
       const row=[q,a,b].map(t=>[A.position.getX(t),A.position.getY(t),A.position.getZ(t),A.aL.getX(t),A.aL.getY(t),A.uv.getX(t),A.uv.getY(t)]);
       // Shrouds share the circuit and the fitting. Their vertex colours
       // are opaque hardware and the shader deliberately skips the atlas.
       const hardware=[q,a,b].filter(t=>A.aD.getW(t)<0);
       if(hardware.length){
         if(!l.shroud398||l.skirt398==null||hardware.length!==3||
            hardware.some(t=>!faces.has(t)||t<l.skirt398||A.aD.getW(t)!==-1||A.uv.getX(t)!==0||A.uv.getY(t)!==0))
           throw Error('Unassigned shroud '+j);
         const [v,w,x]=row.map(item=>new THREE.Vector3(...item.slice(0,3)));
         if(!(w.sub(v).cross(x.sub(v)).lengthSq()>1e-24))throw Error('Collapsed shroud '+j);
         hardware398++;
         continue;
       }
       const k=key(q)||key(a)||key(b),type=g+'.'+k;
       cell[type]=(cell[type]||0)+1;
       corners.push([j,g,k,...row]);
     }
     if(l.shroud398){
       const m=l.poly?.length||l.dome408?.sides||lampSides106(l.r);
       if(hardware398!==m*5-2)throw Error('Missing shroud faces '+j);
     }
     reflectors.push({j,hardware398,n:l.n,p:l.p,kind:l.kind,cell,owner:l.fitting155||null,points:l._gp?.length||0});
   }
   map.groups.forEach(({fixtures},g)=>fixtures.forEach(f=>{for(let i of f.indices)points.push([r.lamps.indexOf(f.l),g,f.cell,i,...xyz(i)])}));
   const a=new Array(14).fill(0),b=a.slice(),u={uSide:{value:0}};
   function switches(label,mask,turn=0){
     const args=Array.from({length:8},(_,j)=>+(mask>>j&1));
     const st=lampSwitch379({mode:'off'},r,{},...args);
     st.turnL=turn&1;st.turnR=(turn>>1)&1;
     lampOutput379(r,st,a,b,u);
     state.push([label,mask,turn,a.slice(),b.slice(),u.uSide.value]);
   }
   switches('dark',0);switches('park',1);switches('dip',3);switches('main',7);
   switches('fog',8);switches('rear fog',16);switches('stop',32);switches('reverse',64);
   switches('turn left',0,1);switches('turn right',0,2);switches('hazards',0,3);
   switches('stop with tail',33);switches('all',127,3);
   const saved=[G.mesh,G.car,Debris.group,Math.random,Damage.mode];
   const poses=[],releases=[],problems=[];
   try{
     Math.random=()=>.411;Damage.mode='real';G.mesh=r;
     const D=newDamage('real');
     G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
     Debris.group=new THREE.Group();
     CarDmg.prep(r,S);
     const H=r.dv,T=THREE,ls=r.lamps;
     const errors=(ok,str)=>{if(!ok&&problems.length<32)problems.push(str)};
     const gl=r._glow.geometry.attributes,base=[];
     for(const [j,l]of ls.entries()){
       base.push({l,p:l.p.slice(),sets:[]});
       for(const [mesh,range,keys]of[[gl,l._gp,['position','aN']],[A,l._fv,['position','normal','aX','aY']]]){
         for(const name of keys){
           if(!range||!mesh[name])continue;
           const attr=mesh[name];
           base[j].sets.push({attr,name,range,v:range.map(k=>new T.Vector3().fromBufferAttribute(attr,k))});
         }
       }
     }
     const owners=[{"hood":[],"boot":[4,6,8],"doorFL":[],"doorFR":[],"doorRL":[],"doorRR":[]},{"hood":[0,1,2,3],"boot":[8,10,12],"doorFL":[],"doorFR":[],"doorRL":[],"doorRR":[]}];
     const v=new T.Vector3(),target=new T.Vector3();
     for(const Q of H.panels){
       const indices=Q.lamps.map(l=>ls.indexOf(l));
       const expected=owners[+night][Q.P.id]||[];
       errors(indices.join()===expected.join(),Q.P.id+' '+indices);
       Q.st='loose';CarDmg.panelLift(r,Q);
       const pin=new T.Vector3().fromArray(Q.P.hinge.p);
       for(let step=0;step<=32;step++){
         Q.th=step===32?0:Q.P.max*step/31;
         CarDmg.panelPose(Q);
         let position=0,axis=0,before=0,live=0;
         for(const [j,{l,p,sets}]of base.entries()){
           const ride=expected.includes(j);
           target.fromArray(p);
           if(ride)target.sub(pin).applyQuaternion(Q.g.quaternion).add(Q.g.position);
           position=Math.max(position,target.distanceTo(v.fromArray(l.p)));
           errors(!l.broken,'broken while hinged '+j);
           for(const {attr,name,range,v:source}of sets){
             const pt=name==='position';
             if(pt)ride?live+=range.length:before+=range.length;
             for(let i=0;i<range.length;i++){
               target.copy(source[i]);
               if(ride){
                 if(pt)target.sub(pin);
                 target.applyQuaternion(Q.g.quaternion);
                 if(pt)target.add(Q.g.position);
               }
               const delta=target.distanceTo(v.fromBufferAttribute(attr,range[i]));
               if(pt)position=Math.max(position,delta);
               else axis=Math.max(axis,delta);
             }
           }
         }
         errors(position<=.000002&&axis<=.000002,'pose '+Q.P.id+' '+step+' '+position+' '+axis);
         poses.push([Q.P.id,step,+Q.th.toFixed(6),indices.join('|'),live,before,+position.toExponential(4),+axis.toExponential(4)]);
       }
     }
     const broken=new Set();
     for(const [idx,f]of H.fits.entries()){
       if(!f.lamps?.length&&!['truckStep','ladder','cargoRack'].includes(f.tag))continue;
       const associated=f.lamps?.map(l=>ls.indexOf(l))||[];
       associated.forEach(j=>broken.add(j));
       CarDmg.detach(r,f,[1,0,0],true);CarDmg.deform(r,D,true);
       errors(f.gone,'fitting still on '+idx);
       let mismatch=0,bad=0,stuck=0;
       ls.forEach((l,j)=>{
         mismatch+=+(!!l.broken!==broken.has(j));
         if(broken.has(j)){
           for(const k of l._gp||[])bad+=+(gl.aG.getX(k)!==7);
           for(const k of l._fv||[])bad+=+(v.fromBufferAttribute(A.position,k).distanceTo(target.fromArray(l.p))>.000002);
         }
       });
       for(const item of f.items)for(let i=item.start;i<item.end;i++)stuck+=+!H.M[item.mi].gone[i];
       errors(!mismatch&&!bad&&!stuck,'release '+idx+' '+[mismatch,bad,stuck]);
       releases.push([idx,f.tag,f.unit,associated.join('|'),broken.size,mismatch,bad,stuck]);
     }
   }finally{[G.mesh,G.car,Debris.group,Math.random,Damage.mode]=saved}


   return {id,num,level,night,poses,releases,problems,front:s.zf,rear:s.zr,atlas:TEX.lens.image.width,uv,reflectors,corners,points,state,log:JSON.stringify([poses.length,releases.length,problems.length,problems.slice(0,3)])};
 }finally{dropCarMesh(r)}
}
