// Run on an isolated copy of the Solo page with init() omitted.
// Stock hit queue, energy law, part loss, lamp damage, debris and save/restore.
// Fixed random draw to select reproducible latch and hinge outcomes.
([carIndex,scenario,kit])=>{
 const S=CARS[carIndex], night=kit==='night', real=scenario!=='off', old=Math.random;
 const check=(q,msg)=>{if(!q)throw new Error(S.id+' '+scenario+': '+msg)};
 const broken=m=>m.lamps.filter(l=>l.broken).map(l=>l.kind+Math.sign(l.p[0])).join(' ');
 const missing=m=>m.dv.fits.filter(f=>f.gone).map(f=>f.tag);
 const panels=m=>m.dv.panels.filter(q=>q.st!=='shut').map(q=>q.P.id+'-'+q.st);
 const faceCount=f=>f.items.reduce((n,p)=>n+p.end-p.start,0);
 const finite=m=>m.dv.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite));
 const rig=()=>{let m=buildCarMesh(S,false,night);CarLights.glowFor(m);CarDmg.prep(m,S);return m};
 Math.random=()=>.41;
 try{
  G.spec=S;Damage.mode=real?'real':'off';Gfx.level=night?'vlow':'high';
  G.shake=0;G.T=null;Debris.group=new THREE.Group();Particles.spawn=()=>{};
  const m=rig(),H=m.dv,D=newDamage(Damage.mode),c=G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
  const find=tag=>H.fits.find(f=>f.tag===tag),Q=id=>H.panels.find(q=>q.P.id===id);
  const hit=(p,n,dv,E,k='wall')=>{
   dmgHit(c,k,...p,...n,dv,-1,false,E);applyHits(c,S);CarDmg.update(m,c,S,.12);
  };
  const head=m.lamps.find(l=>l.kind==='head'&&l.p[0]>0),tail=m.lamps.find(l=>l.kind==='tail'&&l.p[0]<0);
  const loc=tag=>find(tag).c;
  let focus='', panel='', aperture='', legacy=false;
  switch(scenario){
   case 'off':hit(head.p,[0,0,-1],14,64000);break;
   case 'scuff':hit([.855,.48,0],[-1,0,0],3,1300,'scrape');break;
   case 'nose':case 'frontLeft':case 'frontRight':
    focus='bumperF';hit([scenario==='nose'?0:scenario==='frontLeft'?.71:-.71,.32,Q('hood').P.zEnd],[0,0,-1],11,34000);break;
   case 'rearLeft':case 'rearRight':
    focus='bumperR';hit([scenario==='rearLeft'?.71:-.71,.34,Q('tail').P.zEnd],[0,0,1],11,34000);break;
   case 'repeat':hit(head.p,[0,0,-1],3.5,2000);hit([head.p[0],head.p[1]-.1,head.p[2]],[-.3,0,-.95],7,14000);hit([0,.43,Q('tail').P.zEnd],[0,0,1],9,18000);break;
   case 'head':hit(head.p,[0,0,-1],6,10000);break;
   case 'rearLamp':hit(tail.p,[0,0,1],6,10000);break;
   case 'mirrorL':case 'mirrorR':focus=scenario;hit(loc(focus),[scenario==='mirrorL'?-1:1,0,0],6.6,3400);break;
   case 'wing':focus='hatchWing';hit([0,1.38,Q('tail').P.zEnd+.09],[0,-1,0],8.3,4800);break;
   case 'roof':focus='roofScoopAir';hit(loc(focus),[0,-1,0],7,4400,'roll');break;
   case 'flap':focus='flap';hit(loc('flap'),[-1,0,0],6.9,3700);break;
   case 'exhaust':focus='exhaust';hit(loc('exhaust'),[0,0,1],11,9000);break;
   case 'hoodRip':case 'tailRip':case 'doorRip':{
    panel=scenario==='doorRip'?'doorFL':scenario.slice(0,-3);
    hit(Q(panel).P.hinge.p,[0,-1,0],17,31000);break;}
   case 'legacy':legacy=true;CarDmg.restore(m,{fits:carIndex===37?[7,8,5]:carIndex===32?[7,9,10]:[6,8,9],lamps:[],panes:{},cracks:[],lost:[],panels:[]},D,true);break;
   case 'sideGlass':case 'fixedGlass':case 'openGlass':{
    const q=Q(carIndex===36?'doorRL':'doorFL');
    aperture=scenario==='fixedGlass'?'L':q.pane;
    if(scenario==='openGlass'){q.st='loose';CarDmg.panelLift(m,q);q.th=.64;CarDmg.panelPose(q)}
    CarDmg.breakPane(m,aperture,true);CarDmg.deform(m,D,true);break;}
   default:{
    const q=Q(scenario);check(!!q,'unknown panel');
    q.st='loose';CarDmg.panelLift(m,q);q.th=.68;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
   }
  }
  let fail=[];const test=(a,b)=>{if(!a)fail.push(b)};
  const gone=missing(m), lamps=broken(m),pieces=Debris.list.map(e=>e.mesh.geometry.attributes.position.count/3);
  const tags=H.fits.map(f=>f.tag);
  const owner=tag=>H.fits.filter(f=>f.tag===tag).length;
  if(['frontRight','frontLeft','repeat','nose','head'].includes(scenario)){
    const b=H.M.find(mm=>mm.m.name==='BodyMesh');
    test(b.seat154?.side.every(side=>side.length===(carIndex>=36?12:carIndex===32?9:10)&&side.filter(r=>r?.top!=null&&r?.bottom!=null&&r.d.every(Number.isFinite)).length===(carIndex>=36?12:carIndex===32?9:10)),'incomplete lamp mount');
    test([m._faces,m._glow].every(o=>o.geometry.attributes.position.array.every(Number.isFinite)),'bad light buffer');
  }
  if(scenario==='repeat')test(lamps==='head1','repeated hit');
  if(focus){
   test(gone.includes(focus),'missing '+focus);
   if(focus!=='flap')test(owner(focus)===1,'split '+focus);
   if(find(focus))test(pieces.includes(faceCount(find(focus))),'incomplete debris');
   if(focus.startsWith('bumper'))test(!gone.includes(focus==='bumperF'?'bumperR':'bumperF'),'opposite bumper');
   if(focus==='mirrorL'||focus==='mirrorR')test(gone.filter(t=>t.startsWith('mirror')).length===1,'opposite mirror');
   if(focus==='hatchWing')test(gone.length===1,'wing disturbed bumper');
   if(focus==='bumperR')test(!gone.includes('hatchWing'),'low impact took wing');
   if(focus==='flap')test(gone.filter(t=>t==='flap').length===1,'multiple flaps');
  }
  if(scenario==='off'||scenario==='scuff')test(!gone.length&&!lamps&&!panels(m).length&&D.dents.length===(real?1:0),'low impact response');
  if(scenario==='head'||scenario==='rearLamp')test(!gone.length&&lamps===(scenario==='head'?'head1':'tail-1'),'wrong light');
  if(panel)test(Q(panel).st==='gone'&&pieces.length,'hinge failure');
  if(scenario==='hood'||scenario==='tail'||scenario.startsWith('door')&&!panel){
    if(scenario==='tail'&&carIndex===37){
      test(m.lamps.filter(l=>l.kind==='tail'&&l.hatch163).length===2&&m.lamps.filter(l=>l.kind==='tail'&&!l.hatch163).length===2&&m.lamps.every(l=>!!l.broken===(l.kind==='stop'||!!l.hatch163)),'hatch lamp separation');
    } else test(lamps===(scenario==='tail'?'stop0':''),'wrong panel wiring');
    let q=Q(scenario);
    test(!!q.g&&q.g.children.length,'empty hinge');
    if(scenario==='hood')test(q.lo[1]>.59,'grille lifted');
    if(scenario==='tail')test(q.lo[1]>.55&&find('hatchWing')?.onPanel===q.k,'tray or wing');
    if(scenario.startsWith('door'))test(q.lo[1]>.24,'sill lifted');
    if(scenario.startsWith('doorF'))test(find('mirror'+scenario.slice(-1))?.onPanel===q.k,'mirror');
  }
  if(aperture){
    const attachments=H.ornaments154?.[aperture]||[],bm=H.M.find(mm=>mm.m.name==='BodyMesh');
    test(attachments.length>0&&attachments.every(p=>bm.gone.slice(p.start,p.end).every(Boolean)),'orphan window parts');
    test(H.panes[aperture].length>0&&H.broken[aperture],'pane');
    if(scenario==='openGlass')test(!H.panels.some(q=>q.g?.children.some(o=>o.visible&&o.userData.glass)),'lifted glass');
  }
  if(legacy)test(gone.join(' ')==='bumperF bumperR mirrorL','legacy fit IDs');
  test(finite(m)&&Debris.list.every(d=>d.mesh.geometry.attributes.position.array.every(Number.isFinite)),'non-finite geometry');
  let saved=CarDmg.save(m),mm=rig();CarDmg.restore(mm,JSON.parse(JSON.stringify(saved)),dmgLoad(dmgSave(D),D.mode),true);
  const ok=JSON.stringify(missing(mm))===JSON.stringify(gone)&&broken(mm)===lamps&&JSON.stringify(panels(mm))===JSON.stringify(panels(m))&&finite(mm);
  test(ok,'restore mismatch');
  const row=[S.id,kit,scenario,D.dents.length,Math.round((D.dents[0]?.d||0)*1000),gone.join(' '),panels(m).join(' '),lamps,pieces.join(' '),ok,fail.join(' / ')||'pass'];
  Debris.clear();dropCarMesh(m);dropCarMesh(mm);return row;
 }finally{Math.random=old}
}
