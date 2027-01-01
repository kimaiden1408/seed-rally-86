({id,night,level})=>{
 const S=G.spec,rows=[],all=[],bad=[];
 const assert=(ok,label)=>{if(!ok)bad.push(label)};
 const make=()=>{
   G.car={u:10,v:0,psi:0,hint:0,lastThr:0,vyb:0,dmg:newDamage('real')};
   const m=buildCarMesh(S,false,night);
   CarLights.glowFor(m);CarDmg.prep(m,S);
   return m;
 };
 const old=['guard','stepL','doorFL.mirror','stepR','fieldMirror','lockerL','shieldL','lockerR','shieldR',
   'beam','case','rack','outlet','brow','crest','canister','lockerTop','bow','rear step'];
 const expected=[
   'guard','stepL','doorFL.mirror','stepR','fieldMirror','lockerL tailPanelL','shieldL curtainFL curtainRL',
   'lockerR tailPanelR hand_tools','shieldR curtainFR curtainRR','beam','case','rack','outlet','brow','crest',
   'canister roof_elbow','lockerTop caseR cooler rearBin stowage','bow aerialL aerialR','rear_step'
 ];
 const snap=m=>JSON.parse(JSON.stringify(CarDmg.save(m)));
 const gone=m=>m.dv.fits.filter(q=>q.gone).map(q=>q.unit).sort().join('|');
 const fromNames=s=>s.split(' ').map(w=>'sp331.'+w.replaceAll('_',' ')).sort().join('|');
 const check=(m,why)=>{
   assert(m.dv.M.every(q=>q.g.attributes.position.array.every(Number.isFinite)),why+' coordinates');
   assert(m.lamps.every(l=>!l.broken||m.dv.fits.some(f=>f.gone&&f.lamps.includes(l))),why+' unrelated light');
 };

 const initial=make(),templates=initial.dv.fits.map(q=>q.unit),blank=snap(initial);
 assert(templates.length===35&&new Set(templates).size===35,'independent units');
 const seed=(m,fits,units)=>({...blank,panels:[],fits,lamps:[],units378:units});
 try{
   for(const [i,u] of templates.entries()){
     // Deliberately give a shuffled legacy index with a modern name.
     const q=r2Saved154(initial,seed(initial,[(i+4)%templates.length],[u]));
     assert(q.length===1&&q[0]===i,'shuffled '+u);
   }
   for(const [i,name] of old.entries()){
     const raw=seed(initial,[i]);
     const m=make(),need=fromNames(expected[i]);
     try{
       CarDmg.restore(m,raw,G.car.dmg,true);
       const s=snap(m),found=gone(m);
       assert(found===need&&s.units378.sort().join('|')===need,'old '+name+' expected '+need+' got '+found);
       assert(s.lamps.length===m.dv.fits.reduce((n,f)=>n+(f.gone?f.lamps.length:0),0),'old lamps '+name);
       check(m,'legacy '+name);
       rows.push(['legacy',i,name,s.units378.join(' '),s.lamps.length]);
     }finally{dropCarMesh(m)}
   }
   for(const [i,u] of templates.entries()){
     const m=make();
     let saved;
     try{
       const q=m.dv.fits.find(q=>q.unit===u);
       CarDmg.detach(m,q,null,true);
       saved=snap(m);
       assert(saved.units378.length===1&&saved.units378[0]===u,'solo '+u);
     }finally{dropCarMesh(m)}
     const restored=make();
     try{
       CarDmg.restore(restored,saved,G.car.dmg,true);
       assert(gone(restored)===u&&snap(restored).lamps.join(' ')===saved.lamps.join(' '),'restore '+u);
       check(restored,'current '+u);
       rows.push(['named',i,u,gone(restored),saved.lamps.length]);
     }finally{dropCarMesh(restored)}
   }
   for(const side of ['L','R']){
     const m=make();
     let saved;
     try{
       const Q=m.dv.panels.find(q=>q.P.id==='doorF'+side);
       const f=m.dv.fits.find(q=>q.unit==='sp331.doorF'+side+'.mirror');
       Q.st='loose';Q.latch=1;CarDmg.panelLift(m,Q);
       Q.th=.647;CarDmg.panelPose(Q);
       assert(f.onPanel===Q.k,'mirror owner '+side);
       const tri=new THREE.Vector3(),pre=new THREE.Vector3();
       visitFit375(Q,f,(o,i)=>{
         tri.fromArray(o.geometry.attributes.position.array,9*i);
         pre.copy(tri).add(new THREE.Vector3().fromArray(Q.P.hinge.p));
         tri.applyQuaternion(Q.g.quaternion).add(Q.g.position);
         return true;
       });
       assert(contact375(Q,f,tri,.005)&&!contact375(Q,f,pre,.005),'moved mirror '+side);
       CarDmg.detach(m,f,[0,0,1],true);
       saved=snap(m);
       assert(gone(m)===f.unit,'mirror collateral '+side);
       check(m,'open '+side);
     }finally{dropCarMesh(m)}
     const b=make();
     try{
       CarDmg.restore(b,saved,G.car.dmg,true);
       const Q=b.dv.panels.find(q=>q.P.id==='doorF'+side);
       assert(Q.g&&Math.abs(Q.th-.647)<1e-4,'open restore '+side);
       assert(gone(b)==='sp331.doorF'+side+'.mirror','wrong mirror '+side);
       check(b,'open restore '+side);
       rows.push(['ajar',side,Q.P.id,gone(b),0]);
     }finally{dropCarMesh(b)}
   }
 }finally{dropCarMesh(initial)}
 return{bad,rows,level,night,log:JSON.stringify([rows.length,bad.length,bad.slice(0,4)])};
}
