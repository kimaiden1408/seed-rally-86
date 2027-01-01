// Exercise removal and save restoration in the running game.
({id,num,level,night})=>{
  const S=G.spec,old=G.mesh,before=G.car,mode=Damage.mode;
  let m,H,D;
  const failures=[],checks=[];
  function fresh(){
    if(m)dropCarMesh(m);
    m=G.mesh=buildCarMesh(S,false,night);
    CarLights.glowFor(m);CarDmg.prep(m,S);H=m.dv;
    D=newDamage('real');G.car={dmg:D,u:5,v:0,psi:0,hint:0,lastThr:0,vyb:0};
  }
  function check(label,lost){
    const glass=H.M.find(g=>g.glass),body=H.M.find(g=>g.m.name==='BodyMesh');
    const film=body.parts.filter(p=>p.film400);
    const covered=new Set(H.panes.ws);
    const markings=new Set();
    for(const p of film)for(let i=p.start;i<p.end;i++)markings.add(i);
    const totals=[0,0,0,0];
    for(const [j,mm]of [glass,body].entries()){
      const selected=j?markings:covered;
      for(let i=0;i<mm.gone.length;i++)if(mm.gone[i])totals[2*j+(selected.has(i)?0:1)]++;
      if(!mm.g.attributes.position.array.every(Number.isFinite))failures.push(label+' mesh');
    }
    if(!covered.size||!!H.wsOut!==lost||totals[0]!==Number(lost)*covered.size||totals[1]||
       totals[2]!==Number(lost)*markings.size||totals[3])failures.push(label+' triangles');
    if(m.lamps.some(l=>l.broken)||H.fits.some(f=>f.gone))failures.push(label+' attachment');
    checks.push([label,covered.size,markings.size,...totals]);
  }
  try{
    Damage.mode='real';fresh();check('intact',false);
    CarDmg.crackScreen(m,null,true);check('cracked',false);
    CarDmg.screenOut(m,true);CarDmg.deform(m,D,true);check('removed',true);
    const save=JSON.parse(JSON.stringify(CarDmg.save(m)));
    fresh();check('repaired',false);CarDmg.restore(m,save,D,true);check('restored',true);
    return {id,num,level,night,checks,failures,log:JSON.stringify([checks[2],...failures])};
  }finally{
    if(m)dropCarMesh(m);
    G.mesh=old;G.car=before;Damage.mode=mode;
  }
}
