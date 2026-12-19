// node verify164.cjs path/to/index.html [setups.csv]
const fs=require('node:fs');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script id="sr86core">')[1].split('</script>')[0];
new Function('require','process',src+'\n('+verify.toString()+')()')(require,process);
function verify(){
 const assert=require('node:assert/strict'), rows=[];
 const near=(a,b,epsilon=.000001)=>assert(Math.abs(a-b)<epsilon,a+' != '+b);
 const cases=[
 ['gravel',0],['tarmac',0],['mixed',0],['snow',0],['tarmac',.35],['tarmac',.8],
 ['mixed',0,{gravel:.12}],['tarmac',0,{ice:.15,snow:.1,slush:0}],['gravel',0,null,true]];
 const targets=[[216,432,2569],[210,410,2556],[210.28736,420,2567],[223.70996,350,2560],[211.08814,425,2550],[216.25296,475,2493]];
 assert.equal(CARS_R2.length,6);
 for(const [i,S] of CARS_R2.entries()){
  const P=S.period,p=engineRating(S),[kw,nm,wb]=targets[i];
  near(p.watts/1000,kw,.001);near(p.nm,nm);near(S.wb*1000,wb);
  if(P.rpm)near(p.rpm,P.rpm);
  const original=JSON.stringify([S.gears,S.susp,S.diff,S.r2Tune]);
  for(const [surface,wet,lay,safari] of cases){
   const env={surface,wet,air:surface==='snow'?-5:15,lay,safari},u=setupRec(S,env),E=setupSpec(S,u,env),K=carSetup(E);
   const B=K.bk,road=E.tySh[0].rimIn===18;
   assert.equal(K.m,1390);assert.equal(S.hbCut,true);assert.equal(K.df.c.type,'locked');assert.equal(u.diff.c,undefined);
   for(const [j,ax] of ['f','r'].entries()){
    const q=K.df[ax],d=u.diff[ax],a=ax.toUpperCase(),w=K.W[j*2];
    near(q.ramp,d.pow/100);near(q.coast,d.coa/100);near(q.pre,d.pre);
    near(w.k,u['k'+a]*1000);near(Math.abs(w.lx),S.track[j]/2);
    near(B[a].d*1000,road&&(i!==1||!j)?355:300);near(B[a].t*1000,i===2&&!road?29:32);
   }
   assert.equal(E.gears.length,5);near(K.sp.bias*100,u.bias);
   if(i===2&&surface==='tarmac'&&!lay){
    near(u.kF,wet>=.6?45:wet>=.25?50:55);near(u.kR,u.kF-5);near(u.bias,3000/51);
    near(u.rhF,-57);near(u.rhR,-54);near(u.fd,52/12);near(E.gears[0],34/12);
    near(u.diff.r.pre,wet>=.6?80:75);near(u.diff.r.coa,0);
   }
   if(i===3&&['gravel','tarmac'].includes(surface)&&!safari&&!lay){
    near(u.kR,road?42.5:17.5);near(u.kF,road?47:23);near(u.fd,57/13);
   }
   for(const [idx,box] of S.r2Tune.boxes.entries()){
    const A=setupSpec(S,{...u,box164:idx,fd:box.fd},env);
    assert.deepEqual(A.gears,box.gears);near(A.final,box.fd);assert(finalDrives(S).includes(box.fd));
    let last=0;for(const gear of A.gears){const v=gearSpeed(A,A.final,gear);assert(v>last);last=v}
   }
   if(lay||safari||wet&&i!==2)continue;
   const {g,t,blend,snow}=r2Plan164(S,env),ref=blend===1?t:blend===0&&!snow?g:null;
   const row={car:S.name,reference:P.model,year:P.year,surface,wet,air_C:env.air,rating:P.rating,reference_power_rpm:P.rpm??'estimated',sim_kW:p.watts/1000,sim_power_rpm:p.rpm,sim_Nm:p.nm,sim_torque_rpm:p.torqueRpm,cc:S.cc,cylinders:S.cyl,restrictor_mm:S.restrictorMM,sim_limit_rpm:S.redline,car_kg:S.mass,with_crew_kg:K.m,wb_mm:S.wb*1000,length_mm:S.len*1000,width_mm:S.width*1000,track_F_mm:S.track[0]*1000,track_R_mm:S.track[1]*1000,sim_front_pct:100*S.wf,sim_cg_mm:1000*K.sp.hcg,gear_set:r2Gear164(S,u).name,final:u.fd};
   for(const [j,r] of E.gears.entries()){row['gear_'+(j+1)]=r;row['kmh_at_limit_'+(j+1)]=gearSpeed(E,E.final,r)}
   Object.assign(row,{compound:E.tyreKey,rim_in:E.tySh[0].rimIn,tyre_radius_mm:driveRadius(E)*1000,brake_bias_pct:u.bias,road_lock_deg:u.lock});
   for(const [j,a] of ['F','R'].entries()){
    const q=u.diff[a.toLowerCase()],r=ref?.diffs[j],w=K.W[2*j];
    const data={disc_mm:B[a].d*1000,disc_thick_mm:B[a].t*1000,cold_bar:u['p'+a],wheel_N_mm:u['k'+a],bar_N_mm:u['a'+a],ride_delta_mm:u['rh'+a],camber_deg:u['cam'+a],toe_in_deg:u['toe'+a],bump:u['b'+a],fast_bump:u['fb'+a],rebound:u['r'+a],travel_mm:w.travel*1000,preload_Nm:q.pre,sim_power_pct:q.pow,sim_coast_pct:q.coa,ref_drive_deg:r?.drive,ref_coast_deg:r?.coast,ref_faces:r?.faces,ref_datum_mm:ref?.datum?.[j]};
    for(const [name,value] of Object.entries(data))row[a+'_'+name]=value;
   }
   row.ref_tyre=ref?.datum?(road?'Michelin 20/65-18':'Michelin 17/65-15'):'';row.ref_static_check_bar=ref?.datum?2:'';row.sim_tyre=E.tySh[0].dim;row.ref_bars=ref?.hardware;row.ref_damper_LSB_HSB_Reb=ref?.adjusters;
   row.notes=P.detail;row.assumptions='Simulation values include estimates for unsourced dimensions, map shape, inertia, damping, ARB stiffness and differential locking. Direct strut motion. Mixed and snow are adaptations. Speeds exclude slip.';
   row.sources=P.links.join(' | ');rows.push(row);
  }
  assert.equal(original,JSON.stringify([S.gears,S.susp,S.diff,S.r2Tune]));
 }
 assert.equal(rows.length,26);
 const quote=x=>typeof x==='number'?+x.toFixed(6):'"'+String(x??'').replaceAll('"','""')+'"';
 const data=[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n';
 if(process.argv[3])require('node:fs').writeFileSync(process.argv[3],'\ufeff'+data);
 console.log('54 setup cases, 81 ratio combinations, 26 setup rows passed');

const dry=[['fast','gravel'],['sweep','tarmac'],['mixed','mixed'],['arctic','snow']];
for (let [type,surface] of dry) {
 const T=dressRoad(generateStage('164',{type,pass:1,len:[1100,1400]}),{wx:'clear',wet:0},REGIONS[type],12);
 console.log('running',type,T.surface,T.startIdx,T.finishIdx);
 assert.equal(T.surface,surface);
 for(const S of CARS_R2) {
  let env={surface,air:T.air,wet:0},su=setupRec(S,env), E=setupSpec(S,su,env),K=carSetup(E), steps=+process.env.STEPS||1680;
  let a=StageAI.make(T,E,{pace:.85,err:0,aggr:.4},'off',mulberry32(43));a.ev=[];a.pace=.85;
  let c=a.c,dt=1/240,peak=0,gear=0;
  ftPrep(E);
  for(let i=0;i<steps;i++){
    let I=StageAI.drive(a,dt),h=driveHelp(c,E,I,a.H,dt,a.A);
    stepCar(c,E,h,dt,T,{ft:true}); a.t+=dt;c.ev.length=0;
    if(i%24===0)StageAI.think(a,.1);
    peak=Math.max(peak,c.u);gear=Math.max(gear,c.gear);
    if(i%20===0)assert([c.x,c.z,c.u,c.v,c.rpm,c.r,...c.w.flatMap(w=>[w.Fz,w.omega,w.Fx,w.Fy])].every(Number.isFinite),S.id+' '+surface+' '+i);
  }
  console.log(S.id,Math.round(peak*3.6),gear,c.hint-T.startIdx,Math.round(c.rpm));
  assert(peak>2 && gear>=1,S.id+' '+surface);
 }
}
}
