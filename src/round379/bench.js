// Load the paused Solo file with CarLights.init() in place of init().
// Arguments include G.spec.id, its number, the graphics level and night kit.
({id,num,level,night})=>{
 const C=CarLights,bad=[],remotes=[],impacts=[],times=[],T=THREE;
 G.spec=carById(id);
 scene.fog ||= new THREE.Fog(0x7890a2,180,650);
 const m=buildCarMesh(G.spec,false,night);
 const need=(v,name)=>{if(!v)bad.push(name)};
 try{
  C.glowFor(m);
  const map=m.circuits379, F=m._faces.geometry.attributes,P=m._glow.geometry.attributes;
  // Build a second inventory directly from the vertex ownership lists.
  const groups=Array.from({length:10},(_,k)=>m.lamps.filter(l=>l._fv?.some(i=>F.aG.getX(i)===k)));
  for(let i of [0,1,2,3,4,5,6,8,9]){
    const g=map.groups[i];
    need(g.fixtures.length===groups[i].length&&g.fixtures.every(x=>groups[i].includes(x.l)),'ownership '+i);
  }
  const az=(k,l)=>l._gp?.filter(i=>P.aG.getX(i)===k)||[];
  const centre=k=>{
    const list=groups[k].filter(l=>!l.broken);
    const z=new T.Vector3();
    for(const l of list){
      const pts=az(k,l),v=new T.Vector3();
      if(pts.length){
        for(const i of pts)v.add(new T.Vector3().fromBufferAttribute(P.position,i));
        v.divideScalar(pts.length);
      }else v.fromArray(l.p);
      z.addScaledVector(v,1/list.length);
    }
    return z;
  };
  const gear={gear:-1,lastBrk:1},raw=()=>C.lmat.uniforms.uI.value;
  const world=name=>C[name].position.clone().applyMatrix4(new T.Matrix4().copy(m.body.matrixWorld).invert());
  const checkAlign=(i,name,delta)=>{
    const working=groups[i].some(l=>!l.broken);
    need((C[name].intensity>0)===working,'spill '+name);
    if(!working)return 0;
    return world(name).distanceTo(centre(i).add(new T.Vector3(0,0,delta)))*1000;
  };
  Object.assign(Atmos,{W:{vis:75,rain:.19},amb:.08,dark:1,vis:75});
  Object.assign(C,{mode:'dip',fogMode:'on',flashT:0});
  C.update(.5,m,gear,false);
  const base=[...raw()];
  for(let j=0;j<m.lamps.length;j++){
    const l=m.lamps[j],a=l._gp||[],b=l._fv||[],v=a.map(i=>P.aG.getX(i)),p=b.map(i=>new T.Vector3().fromBufferAttribute(F.position,i));
    const affected=groups.flatMap((ls,i)=>ls.includes(l)&&i!==7?[i]:[]);
    CarDmg.breakLamp(m,l,true);
    C.update(.5,m,gear,false);
    need(l.broken&&a.every(i=>P.aG.getX(i)===7),'bulb '+j);
    need(b.every(i=>new T.Vector3().fromBufferAttribute(F.position,i).distanceTo(new T.Vector3().fromArray(l.p))<.000002),'glass '+j);
    for(const i of [0,2,3,4,5,8,9]){
      need(!!raw()[i]===(!!base[i]&&groups[i].some(q=>q!==l)),'remaining lamps '+j+' '+i);
    }
    const errors=[checkAlign(0,'head',.05),checkAlign(2,'fog',.05),checkAlign(4,'rev',-.045)];
    const worst=Math.max(...errors);
    need(worst<.002,'origin '+j+' '+worst);
    const lo=groups[0].filter(l=>!l.broken).length;
    need(Math.abs((C.head.decay-20)*100-Math.min(2,lo))<.00001,'dip count '+j);
    need(C.puffs.visible===!!lo,'air '+j);
    if(lo===1){
      const values=C.ba.slice(C.ba.length/2);
      need(values.every(x=>x===0),'second halo '+j);
    }
    C.mode='main';C.update(.02,m,gear,false);
    const main=groups[6].filter(q=>!q.broken).length;
    need(C.head.intensity>0===!!(lo||main),'main '+j);
    const aux=groups[1].filter(q=>!q.broken).length;
    need(C.aux.intensity>0===!!aux,'aux '+j);
    need(!!raw()[6]===!!main,'high lens '+j);
    impacts.push([j,l.kind,...l.p.map(x=>Math.round(x*1000)),affected.join(' '),a.length,b.length,lo,main,aux,+worst.toFixed(8)]);
    // Restore only the measured lamp. Real game repairs rebuild the mesh.
    for(let k=0;k<a.length;k++)P.aG.setX(a[k],v[k]);
    for(let k=0;k<b.length;k++)F.position.setXYZ(b[k],...p[k].toArray());
    P.aG.needsUpdate=F.position.needsUpdate=true;
    l.broken=false;m._ok=null;C.mode='dip';C.update(.03,m,gear,false);
    need(raw().every((x,i)=>x===base[i]),'restore '+j);
  }
  const weather=[['auto','auto',0,900,1],['auto','auto',1,250,.1],['auto','auto',0,150,.6],['auto','auto',0,90,.6],['off','off',0,1000,.05],['side','off',0,1000,.03],['dip','off',0,900,.05],['main','on',0,1100,.05],['off','front',0,740,.55],['off','on',0,810,.62],['main','off',1,100,.06]];
  for(let j=0;j<weather.length;j++){
    const [mode,fogMode,rain,vis,amb]=weather[j];
    Object.assign(C,{mode,fogMode});
    Object.assign(Atmos,{W:{vis,rain},amb,vis,dark:1-amb});
    const car={gear:j===8||j===7?-1:1,lastBrk:j===7||j===6?1:0};
    C.update(.51,m,car,false);
    const st=C.st;
    const bits=(car.lastBrk?1:0)|(st.side?2:0)|(st.dip?4:0)|(st.main?8:0)|(st.fog?16:0)|(car.gear<0?32:0)|(st.rfog?64:0)|(mode==='off'&&!st.side?128:0);
    if(m.pods)m.pods.last379=performance.now()-600;
    C.remote(m,bits);
    const local=raw(),remote=m._rl.l.uI.value;
    need(local.every((v,i)=>Math.abs(remote[i]-v)<.00001),'peer '+j);
    need(C.lmat.uniforms.uSide.value===m._rl.l.uSide.value,'position '+j);
    if(num===54)need(local.every((v,i)=>i===5||v===0)&&local[5]>0===[1,3,7,9].includes(j),'rain '+j);
    if(j===1&&num!==54)need(st.dip&&!st.main,'rain dip');
    if(j===8)need(!st.rfog&&!!st.fog===!!groups[2].length,'front only');
    remotes.push([j,mode,fogMode,vis,rain,amb,bits,...local]);
  }
  const start=performance.now();
  for(let i=0;i<250;i++)circuitPose379(map);
  times.push(performance.now()-start);
  return {num,id,level,night,impacts,remotes,times,bad,log:JSON.stringify([impacts.length,bad.length,bad.slice(0,3)])};
 }finally{C.off();dropCarMesh(m)}
}
