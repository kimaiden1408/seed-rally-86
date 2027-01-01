// Invoke with the inspection scene paused and CarLights initialised.
({num,id,level,night})=>{
 const S=G.spec,report=[],bad=[],restored=[],before=G.car,old=G.mesh,mode=Damage.mode;
 const need=(x,why)=>{if(!x)bad.push(why)};
 let m,H,D;
 function fresh(){
   m=G.mesh=buildCarMesh(S,false,night);CarLights.glowFor(m);CarDmg.prep(m,S);
   H=m.dv;D=newDamage('real');G.car={dmg:D,u:5,v:0,psi:0,hint:0,lastThr:0,vyb:0};
 }
 const door=s=>H.panels.find(q=>q.P.id==='doorF'+s);
 const fit=s=>H.fits.find(f=>f.tag==='mirror'+s);
 const lost=()=>H.fits.filter(f=>f.gone).map(f=>f.tag).sort().join(',');
 const lights=()=>m.lamps.filter(l=>l.broken).length;
 const count=(Q,f)=>{
   let total=0;
   if(Q.g)visitFit375(Q,f,()=>{total++;return false});
   return total;
 };
 try{
  Damage.mode='real';fresh();
  const saves=[];
  for(const side of ['L','R']){
    const q=door(side),f=fit(side);
    if(!f||!q){bad.push('missing '+side);continue}
    const axis=new THREE.Vector3(...q.P.hinge.a),p=new THREE.Vector3(...q.P.hinge.p);
    const pre=[],mi=[];
    for(const t of f.items){
      const mm=H.M[t.mi],g=mm.g,pn=g.userData.gb.pn;
      mi.push(mm.m.name);
      for(let i=t.start;i<t.end;i++){
        need(pn[i]===q.k+1,'panel '+side+'/'+i);
        pre.push(Array.from(g.attributes.position.array.slice(i*9,i*9+9)));
      }
    }
    q.st='loose';CarDmg.panelLift(m,q);
    const size=pre.length;
    need(q.g&&f.onPanel===q.k&&!!carried375(H,f),'carrier '+side);
    need(count(q,f)===size,'lift '+side);
    let err=0,vertices=0;
    const limit=q.P.max||1.15;
    for(let k=0;k<=12;k++){
      const th=limit*k/12;q.th=th;CarDmg.panelPose(q);
      q.g.updateMatrix();
      const a=new THREE.Vector3(),b=a.clone(),expect=new THREE.Quaternion().setFromAxisAngle(axis,th);
      visitFit375(q,f,(z,i,dst)=>{
        for(let j=0;j<3;j++){
          a.fromBufferAttribute(z.geometry.attributes.position,i*3+j).applyMatrix4(q.g.matrix);
          b.fromArray(pre[dst],3*j).sub(p).applyQuaternion(expect).add(p);
          err=Math.max(err,a.distanceTo(b));vertices++;
        }
      });
    }
    need(vertices===size*39&&err<.000002,'pose '+side+' '+err);
    q.th=limit*.55;CarDmg.panelPose(q);
    let hit;
    visitFit375(q,f,(z,i)=>{
      const v=new THREE.Vector3().fromBufferAttribute(z.geometry.attributes.position,3*i).applyQuaternion(q.g.quaternion).add(q.g.position);
      hit={x:v.x,y:v.y,z:v.z};return true;
    });
    need(contact375(q,f,hit,.002)&&!contact375(q,f,{...hit,y:hit.y+1},.01),'contact '+side);
    const held=q.g.children.reduce((n,j)=>n+(j.userData.tl?.list.length||0),0);
    CarDmg.detach(m,f,null,true);
    const left=q.g.children.reduce((n,j)=>n+(j.userData.tl?.list.length||0),0);
    need(lost()===(side==='L'?'mirrorL':'mirrorL,mirrorR')&&!lights(),'neighbour '+side);
    need(held-left===size&&count(q,f)===0&&left>0,'cut '+side);
    CarDmg.deform(m,D,true);
    need(count(q,f)===0,'return '+side);
    need(H.M.every(t=>t.g.attributes.position.array.every(Number.isFinite)),'finite '+side);
    const save=CarDmg.save(m);saves.push(JSON.parse(JSON.stringify(save)));
    report.push({side,limit,p:q.P.hinge.p,a:q.P.hinge.a,size,mi,vertices,err,held,left});
  }
  dropCarMesh(m);m=null;
  fresh();
  need(!lost()&&!lights(),'repair');
  for(const q of report)need(fit(q.side).items.reduce((n,t)=>n+t.end-t.start,0)===q.size,'repair '+q.side);
  CarDmg.restore(m,saves[0],D,true);
  need(lost()==='mirrorL'&&!lights(),'load left '+lost());
  restored.push(lost());
  CarDmg.restore(m,saves[1],D,true);
  need(lost()==='mirrorL,mirrorR'&&!lights(),'load both '+lost());
  restored.push(lost());
  return {id,num,level,night,bad,report,restored,log:JSON.stringify([report.map(q=>q.size),bad.length,bad.slice(0,3)])};
 }finally{
  if(m)dropCarMesh(m);
  G.mesh=old;G.car=before;Damage.mode=mode;
 }
}
