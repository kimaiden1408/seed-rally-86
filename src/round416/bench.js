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
  if(m.pods)retract115(m,1,true);
  const map=m.circuits379, F=m._faces.geometry.attributes,P=m._glow.geometry.attributes;
  // Build a second inventory directly from the vertex ownership lists.
  const aliases=i=>i===14?[3,9]:i===12?[8,10]:i===13?[8,11]:[i];
  const groups=Array.from({length:12},(_,k)=>m.lamps.filter(l=>l._fv?.some(i=>aliases(F.aG.getX(i)).includes(k))));
  for(let g of [10,11]){
    need(!!groups[g].length===(num!==54),'has turn '+g);
    for(const l of groups[g])need(l.p[0]*(g===10?1:-1)>.01,'side '+g);
    if(num!==54){
      need(groups[g].some(l=>l.p[2]<0),'rear '+g);
      need(groups[g].some(l=>l.p[2]>0),'front or side '+g);
    }
    for(const f of map.groups[g].fixtures)need(f.indices.length<=1,'double filament '+g+' '+f.cell);
  }
  const turns=groups.slice(10).map(a=>a.map(l=>m.lamps.indexOf(l)));
  // Exercise the actual damage ownership map including moving panels.
  CarDmg.prep(m,G.spec);
  const H=m.dv,mount=[],guards=[];
  const guardMesh=H.M.find(mm=>mm.glass),glass=guardMesh.g.attributes;
  const masks=m.lamps.filter(l=>l.guard411);
  need(masks.length===(num===40?2:0),'guard count');
  if(num===40){
    const marked=glass.aGuard411.array;
    need(marked.reduce((a,b)=>a+b,0)===2*192*3,'guard attribute');
    need(!Object.values(H.panes).flat().some(t=>marked[t*3]),'guard assigned to cabin');
    need(Object.values(H.panes).flat().length+384===guardMesh.gone.length,'unassigned pane');
  }else need(!glass.aGuard411,'shared guard buffer');

  for(const [i,l]of m.lamps.entries())if(l.extra409||groups[10].includes(l)||groups[11].includes(l)){
    const fittings=H.fits.filter(f=>f.lamps?.includes(l)).map(f=>f.tag);
    const panels=(H.panels||[]).filter(Q=>Q.lamps?.includes(l)).map(Q=>Q.P.id);
    mount.push([i,l.fitting155||'',l.panel155||0,panels,fittings,l.key155||l.optic376||'']);
    if(l.skin380||l.extra409){
      if(l.fitting155)need(fittings.includes(l.fitting155),'orphan '+i+' '+l.fitting155);
      if(l.panel155)need(panels.length>0,'orphan panel '+i);
    }
  }
  need(!m.stock380||m.lamps.slice(m.stock380).every(l=>l.skin380||l.roof385||l.extra409),'suffix');
  const signal=[];
  setSignal380(m,3);
  const t={gear:1,lastBrk:0,delta:0};
  Object.assign(Atmos,{W:{vis:400,rain:0},amb:.55,dark:.45,vis:400});
  Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
  for(let f=0;f<80;f++){
    C.update(1/30,m,t,false);
    const expected=num===54||f%20>=10?0:3;
    signal.push(C.st.turn380);
    need(C.st.turn380===expected,'phase '+f+' '+C.st.turn380+' '+expected);
  }
  setSignal380(m,0);

  for(let i of [0,1,2,3,4,5,6,8,9,10,11]){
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
  const gear={gear:-1,lastBrk:1,lampTest379:true,signal380:3},raw=()=>C.lmat.uniforms.uI.value;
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
    if(masks.length){
      const [lo,hi]=l.guard411||[0,0];
      const count=guardMesh.gone.reduce((a,b)=>a+b,0);
      need(count===hi-lo,'glass mask '+j);
      for(let t=3*lo;t<3*hi;t++){
        const v=new T.Vector3().fromBufferAttribute(glass.position,t);
        need(guardMesh.gone[t/3|0]&&v.distanceTo(new T.Vector3(...l.p))<2e-6,'guard '+j+' '+t);
      }
      if(hi){
        guards.push([j,lo,hi,count]);
        glass.position.array.set(guardMesh.orig.subarray(lo*9,hi*9),lo*9);
        guardMesh.gone.fill(0,lo,hi);
        glass.position.needsUpdate=true;
      }
    }
    C.update(.5,m,gear,false);
    need(l.broken&&a.every(i=>P.aG.getX(i)===7),'bulb '+j);
    need(b.every(i=>new T.Vector3().fromBufferAttribute(F.position,i).distanceTo(new T.Vector3().fromArray(l.p))<.000002),'glass '+j);
    for(const i of [0,2,3,4,5,8,9,10,11]){
      need(!!raw()[i]===(!!base[i]&&groups[i].some(q=>q!==l)),'remaining lamps '+j+' '+i);
    }
    // A replay supplies the current phase through the recorded switch field.
    const lit=raw().slice();
    C.update(.03,m,{gear:-1,lastBrk:1},false,0,3);
    need(raw().every((v,i)=>Math.abs(v-lit[i])<1e-6),'replay damage '+j);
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
  for(let j=0;j<weather.length;j++)for(const mask of [0,1,2,3]){
    const [mode,fogMode,rain,vis,amb]=weather[j];
    Object.assign(C,{mode,fogMode});
    Object.assign(Atmos,{W:{vis,rain},amb,vis,dark:1-amb});
    const car={gear:j===8||j===7?-1:1,lastBrk:j===7||j===6?1:0};
    C.update(.51,m,car,false,0,mask);
    const st=C.st;
    const bits=(car.lastBrk?1:0)|(st.side?2:0)|(st.dip?4:0)|(st.main?8:0)|(st.fog?16:0)|(car.gear<0?32:0)|(st.rfog?64:0)|(mode==='off'&&!st.side?128:0)|((st.turn380||0)<<8);
    need(st.turn380===(num===54?0:mask),'mask '+mask);
    for(const i of [0,1])need(!!raw()[10+i]===!!(mask&(1<<i)&&groups[10+i].length),'output '+mask+' '+i);
    if(m.pods)m.pods.last379=performance.now()-600;
    C.remote(m,bits);
    const local=raw(),remote=m._rl.l.uI.value;
    need(local.every((v,i)=>Math.abs(remote[i]-v)<.00001),'peer '+j);
    need(C.lmat.uniforms.uSide.value===m._rl.l.uSide.value,'position '+j);
    if(num===39){
      need(Math.abs(local[8]-(st.side?.31:0))<1e-6,'position switch '+j+' '+mask);
      need(groups[8].length===2&&groups[8].every(l=>l.kind==='position'),'position pairing');
    }
    if(num===54)need(local.every((v,i)=>i===5||v===0)&&local[5]>0===[1,3,7,9].includes(j),'rain '+j);
    if(j===1&&num!==54)need(st.dip&&!st.main,'rain dip');
    if(j===8)need(!st.rfog&&!!st.fog===(num!==53&&!!groups[2].length),'front only');
    remotes.push([j,mode,fogMode,vis,rain,amb,bits,...local]);
  }
  const start=performance.now();
  for(let i=0;i<250;i++)circuitPose379(map);
  times.push(performance.now()-start);
  return {num,id,level,night,turns,guards,signal,mount,impacts,remotes,times,bad,log:JSON.stringify([impacts.length,bad.length,bad.slice(0,3)])};
 }finally{C.off();dropCarMesh(m)}
}
