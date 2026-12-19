// Evaluate in the game with init() omitted and CarLights.init() called once.
// Each row uses a fresh mesh. The fixed draw makes the hinge and failure
// probabilities reproducible, while preserving the normal game hit queue.
([i,caseName,kit])=>{
 const old=Math.random, S=CARS[i], night=kit==='night',fail=[];
 const test=(ok,msg)=>{if(!ok)fail.push(msg)};
 const rig=()=>{let m=buildCarMesh(S,false,night);CarLights.glowFor(m);CarDmg.prep(m,S);return m};
 const finite=m=>[...m.dv.M.map(mm=>mm.g),m._faces?.geometry,m._glow?.geometry].every(g=>!g||g.attributes.position.array.every(Number.isFinite));
 const lost=m=>m.dv.fits.filter(f=>f.gone).map(f=>f.key155).join(' ');
 const dark=m=>m.lamps.filter(l=>l.broken).map(l=>l.key155).join(' ');
 const lifted=m=>m.dv.panels.filter(q=>q.st!=='shut').map(q=>q.P.id+'-'+q.st).join(' ');
 const faces=f=>f.items.reduce((n,p)=>n+p.end-p.start,0);
 try{
  Math.random=()=>.41;
  G.spec=S;Gfx.level=night?'vlow':'high';G.shake=0;G.T=null;Damage.mode=caseName==='off'?'off':'real';
  Debris.group=new THREE.Group();Particles.spawn=()=>{};
  const m=rig(),H=m.dv,D=newDamage(Damage.mode),c=G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
  const byTag=k=>H.fits.find(f=>f.tag===k);
  const hood=H.panels[0],rear=H.panels[1],wing=H.fits.find(f=>f.tag!=="lmRoofLip"&&/Wing|Lip|Spoiler|whaleTail/.test(f.tag)),pod=byTag('lightPod');
  const main=m.lamps.filter(l=>l.kind==='head'),outer=m.lamps.filter(l=>l.kind==='tail'&&Math.abs(l.p[0])>.1);
  const hit=(p,n,dv,E,k='wall')=>{dmgHit(c,k,...p,...n,dv,-1,false,E);applyHits(c,S);CarDmg.update(m,c,S,.12)};
  const debris=()=>Debris.list.map(o=>o.mesh.geometry.attributes.position.count/3);
  const open=q=>{q.st='loose';CarDmg.panelLift(m,q);q.th=.73;CarDmg.panelPose(q);test(q.g?.children.length>0,'empty '+q.P.id)};
  let focus,checkRestore=true,checks=0,legacy=0;
  test(main.length>=2&&outer.length>=2,'light count');
  switch(caseName){
   case 'hinges':{
    const seen=H.M.map(mm=>mm.gone.slice());
    for(const f of H.fits){
      const panels=new Set();
      for(const it of f.items){
        const mm=H.M[it.mi];
        for(let t=it.start;t<it.end;t++){
          test(!seen[it.mi][t]++,'double owner');panels.add(mm.g.userData.gb.pn[t]);
        }
      }
      test(panels.size===1,'split '+f.key155);
      for(let l of f.lamps)test(panels.has(l.panel155),'circuit '+l.key155);
    }
    for(let f of [byTag('bumperF'),byTag('bumperR'),byTag('mirrorL'),byTag('mirrorR')])test(f&&H.fits.filter(t=>t.tag===f.tag).length===1,'split assembly');
    test(H.panels.length===m.panels.length,'panel lost');
    test(H.fits.filter(f=>f.tag==='flap').length===(S.cls==='F2'?0:4),'mudflaps');
    test(m.oldFits155.every(n=>n>=0),'legacy slots');legacy=m.oldFits155.length;
    const home=m.lamps.map(l=>l.p.slice());
    const fixed=[...main,...outer];
    const face=m._faces.geometry.attributes.position;
    const locked=fixed.map(l=>(l._fv||[]).map(j=>[face.getX(j),face.getY(j),face.getZ(j)]));
    const lenses=[];
    for(const [mi,mm] of H.M.entries())for(const p of mm.parts){
      if(p.kind!=='lens'||p.end===p.start)continue;
      let x=0,y=0,z=0;
      for(let j=p.start*9;j<p.end*9;j+=3){x+=mm.orig[j];y+=mm.orig[j+1];z+=mm.orig[j+2]}
      const n=(p.end-p.start)*3;
      const near=m.lamps.slice().sort((a,b)=>{
        const d=l=>Math.hypot(x/n-l.p[0],y/n-l.p[1],z/n-l.p[2]);return d(a)-d(b)
      })[0];
      test((p.fit155||'')===near.fitting155&&mm.g.userData.gb.pn[p.start]===near.panel155,'lens '+p.tag+' '+near.key155);
      if(fixed.includes(near))lenses.push([mm,p]);
    }
    for(let q of H.panels){
      open(q);checks++;
      test(q.mass>0&&Number.isFinite(q.I)&&q.I>0,'inertia');
      for(let l of q.lamps){
        const pin=new THREE.Vector3().fromArray(q.P.hinge.p);
        const goal=new THREE.Vector3().fromArray(home[m.lamps.indexOf(l)]).sub(pin).applyQuaternion(q.g.quaternion).add(pin);
        test(goal.distanceTo(new THREE.Vector3().fromArray(l.p))<.00001,'moving lamp');
      }
      if(q.P.id.startsWith('doorF'))test(byTag('mirror'+q.P.id.slice(-1))?.onPanel===q.k,'mirror');
    }
    CarDmg.deform(m,D,true);
    test(!dark(m),'unwanted lamp loss');test(!lost(m),'early detachment');
    test(byTag('bumperF').onPanel==null&&byTag('bumperR').onPanel==null,'bumper hinge');
    if(wing)test(wing.onPanel===rear.k,'wing mount');
    if(i===27)test(byTag('lmRoofLip')?.onPanel==null&&byTag('lmRoofLip'),'roof vane');
    for(const q of H.panels.filter(q=>q.P.sd))for(const o of q.g.children){
      const {mi,list}=o.userData.tl,mm=H.M[mi];
      if(!mm.edge155)continue;
      for(let n=0;n<list.length;n++)if(mm.edge155[list[n]])for(let j=2;j<9;j+=3){
        const z=o.geometry.attributes.position.array[n*9+j]+q.P.hinge.p[2];
        test(z>=q.P.zR-.0001&&z<=q.P.zF+.0001,'trim overhang');
      }
    }
    test(lenses.length>0&&lenses.every(([mm,p])=>!mm.gone.slice(p.start,p.end).some(Boolean)),'fixed optics lifted');
    fixed.forEach((l,i)=>test((l._fv||[]).every((j,k)=>locked[i][k].every((v,n)=>face.array[j*3+n]===v)),'moving fixed light'));
    break;
   }
   case 'corner':{
     const end=(f,sign)=>[Math.min(.705,f.b[3]-.03)*sign,Math.max(f.b[1]+.035,.325),sign===1?f.b[5]:f.b[2]];
     const F=byTag('bumperF'),R=byTag('bumperR');
     hit(end(F,1),[0,0,-1],11,34000);checks++;
     test(F.gone&&!R.gone&&debris().includes(faces(F)),'front bumper');
     test(!main.some(l=>l.p[0]<0&&l.broken),'opposite head');
     hit(end(R,-1),[0,0,1],11,34000);checks++;
     test(R.gone&&debris().includes(faces(R)),'rear bumper');
     test(!wing?.gone,'low hit wing');
     if(!R.lamps.includes(outer[0]))test(!outer.some(l=>l.p[0]>0&&l.broken),'opposite tail');
     break;
   }
   case 'lamp':{
     const l=main.find(l=>l.p[0]>0);hit(l.p,[0,0,-1],6,10000);checks++;
     test(l.broken&&!main.some(q=>q.p[0]<0&&q.broken),'headlight localization');
     test(!byTag('bumperF').gone,'low energy bumper');
     break;
   }
   case 'fittings':{
     const direct=(f,n,vel)=>{
       if(!f)return;
       const b=f.items.slice().sort((a,b)=>(b.end-b.start)-(a.end-a.start))[0].bounds155;
       hit([0,1,2].map(j=>(b[j]+b[j+3])*.5),n,vel,4200);checks++;
       test(f.gone&&debris().includes(faces(f)),'debris '+f.tag);
     };
     direct(byTag('mirrorL'),[-1,0,0],6.6);
     test(!byTag('mirrorR').gone,'wrong mirror');
     if(i===27){
       direct(byTag('lmRoofLip'),[0,-1,0],8.3);
       test(!wing.gone,'roof vane took boot wing');
     }
     direct(wing,[0,-1,0],8.3);
     if(pod)direct(pod,[0,0,-1],6.7);
     test(!main.some(l=>l.broken),'pod took headlights');
     test(!byTag('bumperF').gone&&!byTag('bumperR').gone,'unrelated bumper');
     // A prior hit can also shatter glass. Count only triangles still
     // present immediately before opening each panel.
     const prior=H.M.map(mm=>mm.gone.slice());
     open(hood);open(rear);
     for(const q of [hood,rear]){
       const kept=q.tri.reduce((n,{mi,list})=>n+list.filter(t=>!prior[mi][t]).length,0);
       test(kept===q.g.children.reduce((n,t)=>n+t.geometry.attributes.position.count/3,0),'duplicate on lift');
     }
     break;
   }
   case 'rip':{
     for(const q of [hood,rear,H.panels[2]]){
       open(q);const count=debris().length;
       CarDmg.panelOff(m,c,q);checks++;
       test(q.st==='gone'&&debris().length===count+1,'tear '+q.P.id);
       test(q.lamps.every(l=>l.broken),'wiring');
     }
     test(![...main,...outer].some(l=>l.broken),'fixed lights after rip');
     test(!wing||wing.gone&&D.gone66[wing.tag],'aero loss');
     if(i===27)test(!byTag('lmRoofLip').gone,'boot took roof vane');
     test(byTag('mirrorL').gone&&!byTag('mirrorR').gone,'door mirror');
     CarDmg.deform(m,D,true);break;
   }
   case 'off':case 'scrape':{
     if(caseName==='off')hit(main[0].p,[0,0,-1],14,64000);
     else hit([.855,.48,0],[-1,0,0],3,1300,'scrape');
     checks++;test(!lost(m)&&!dark(m)&&!lifted(m)&&D.dents.length===(caseName==='off'?0:1),'minor contact');
     checkRestore=false;break;
   }
   default:throw Error(caseName);
  }
  test(finite(m)&&Debris.list.every(d=>d.mesh.geometry.attributes.position.array.every(Number.isFinite)),'nonfinite');
  if(checkRestore){
    const state=JSON.parse(JSON.stringify(CarDmg.save(m))),copy=rig();
    CarDmg.restore(copy,state,dmgLoad(dmgSave(D),D.mode),true);
    test(lost(copy)===lost(m)&&dark(copy)===dark(m)&&lifted(copy)===lifted(m)&&finite(copy),'restore');
    dropCarMesh(copy);
  }
  const row=[S.cls,S.id,kit,Gfx.level,caseName,checks,D.dents.length,lost(m),lifted(m),dark(m),debris().join(' '),legacy,checkRestore?'tested':'',Array.from(new Set(fail)).join(' / ')||'pass'];
  Debris.clear();dropCarMesh(m);return row;
 }finally{Math.random=old}
}
