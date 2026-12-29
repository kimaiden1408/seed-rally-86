// Run in the Solo page without init(), with CarLights.init() called.
([night,scenario])=>{
 const S=carById('palanquin_25d'), old=Math.random;Math.random=()=>.41;
 const assert=(ok,why)=>{if(!ok)throw Error(why)};
 try{
  G.spec=S;Damage.mode='real';Gfx.level=night?'vlow':'high';
  G.shake=0;G.T=null;Debris.group=new THREE.Group();Particles.spawn=()=>{};
  const m=buildCarMesh(S,false,night);CarLights.glowFor(m);CarDmg.prep(m,S);
  const H=m.dv,D=newDamage('real'),c=G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
  const Q=id=>H.panels.find(q=>q.P.id===id), fit=id=>H.fits.find(f=>f.tag===id), lamps=m.lamps;
  const p0=lamps.map(l=>l.p.slice()),dist=(u,v)=>Math.hypot(...u.map((a,i)=>a-v[i]));
  const moved=()=>lamps.filter((l,j)=>dist(l.p,p0[j])>.002).map(l=>l.kind);
  const broken=()=>lamps.filter(l=>l.broken).map(l=>l.kind);
  const list=()=>H.fits.filter(f=>f.gone).map(f=>f.unit||f.tag);
  const check=()=>assert(H.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite)),'invalid positions');
  if(Q(scenario)){
    const q=Q(scenario);q.st='loose';CarDmg.panelLift(m,q);q.th=.78;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
    assert(q.g.children.length>0,'empty panel');assert(!broken().length,'broken lamp');
    for(const o of q.g.children)if(o.userData.glass){const film=o.geometry.attributes.privacy332;assert(film&&film.count===o.geometry.attributes.position.count&&film.array.every(v=>v===(scenario.startsWith("doorF")?0:1)),"film "+scenario);}
    if(scenario.startsWith('doorF'))assert(fit('mirror'+scenario.at(-1)).onPanel===q.k,'mirror');
    assert(moved().length===(scenario==='tail'?1:0),'light moved '+moved());
    q.th=0;CarDmg.panelPose(q);
    assert(!moved().length,'failed to return');
  }else if(scenario==='release'){
    assert(H.fits.length===9,'fittings '+H.fits.length);
    const expected=H.M.map(v=>new Set()),lights=new Set(),out=[];
    for(const f of H.fits){
      assert(f.items.length&&f.items.every(v=>v.end>v.start),'empty fitting');
      for(const v of f.items){
        const q=expected[v.mi];
        for(let i=v.start;i<v.end;i++){
          assert(!q.has(i),'two owners for '+f.unit);
          q.add(i);
        }
      }
      for(const l of f.lamps)lights.add(l);
      CarDmg.detach(m,f,[1,0,0],true);
      CarDmg.deform(m,D,true);
      for(let i=0;i<H.M.length;i++)for(const j of expected[i])assert(H.M[i].gone[j]===1,'part not removed '+f.unit);
      assert(lamps.every(l=>!!l.broken===lights.has(l)),'light ownership '+f.unit+' '+broken());
      for(const g of H.fits)if(!g.gone)for(const t of g.items){
        for(let j=t.start;j<t.end;j++)assert(!H.M[t.mi].gone[j],'lost '+g.unit+' with '+f.unit)
      }
      check();
      out.push(['pass',f.unit,f.lamps.map(l=>l.kind).join(' '),1]);
    }
    return out
  }else{
    const hit=(p,n,v,E)=>{dmgHit(c,'wall',...p,...n,v,-1,false,E);applyHits(c,S);CarDmg.update(m,c,S,.12)};
    const l=lamps.find(l=>l.kind===(scenario==='taillight'?'tail':scenario)&&l.p[0]>.58);
    if(l){
      hit(l.p.slice(),[0,0,scenario==='head'?-1:1],5.9,7000);
      assert(l.broken&&!lamps.some(k=>k.p[0]<0&&k.broken),'wrong assembly '+broken())
    }else{
      const f=fit(scenario),p=f.c.slice(),n=['bumperF','bumperR'].includes(scenario)?[0,0,scenario==='bumperF'?-1:1]:[p[0]<0?1:-1,0,0];
      const [dv,en]=scenario.includes('mirror')?[6.6,3400]:scenario==='roofBox'?[14,73000]:[11,48000];
      if(scenario==='roofBox')n.splice(0,3,0,-1,0);
      if(scenario==='bumperF')p[1]=.411;
      hit(p,n,dv,en);
      assert(f.gone,'mounted: '+scenario+' '+list());
      assert(!H.fits.some(v=>v.gone&&v.c[0]*f.c[0]<-.15),'opposite side lost '+list());
    }
  }
  check();
  for(const o of [m._faces,m._glow])if(o)assert(o.geometry.attributes.position.array.every(Number.isFinite),'lamp buffer');
  return [['pass',list().join(' | '),broken().join(' '),list().length]];
 }finally{Math.random=old}
}
