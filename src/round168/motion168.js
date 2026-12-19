// Run on the uninitialised game page after CarLights.init(). Check live
// geometry, hinge ownership and movement with the original wheel pivots.
([level,night,tyre])=>{
 Gfx.level=level;
 const S=carById('xebec_24v');G.spec=S;Damage.mode='real';
 const m=factoryFor(S.id).buildRig(S.id,{night,wheelShape:tyreWheelFor(S,tyre).sh[0]});
 CarLights.glowFor(m);CarDmg.prep(m,S);
 const M=m.mech,body=m.dv.M.find(q=>q.m.name==='BodyMesh'),pt=m.wheels.map(w=>w.piv),spr=M.P.filter(p=>p.t==='coil');
 const len=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 const rows=[],check=(v,k)=>{if(!v)throw Error([level,night,tyre,k])};
 check(spr.length===4,'spring count');
 const owner=new Uint8Array(body.gone.length);
 for(const Q of m.dv.panels)for(const v of Q.tri)if(m.dv.M[v.mi]===body)for(const i of v.list)owner[i]=Q.P.n;
 const units=new Set();
 for(const v of body.parts)if(v.unit?.startsWith('xe168.')){
   const k=v.unit.slice(6),p=k==='noseLining'?1:k==='tailLining'?2:0;
   units.add(k);
   check(owner.subarray(v.start,v.end).every(x=>x===p),k+' ownership');
 }
 check(units.size>=15,'missing fittings');
 const base=pt.map(v=>v.position.y);
 for(const steer of [-.34,0,.34]){
  const last=[9,9,9,9];
  for(const y of [-.06,0,.05,.1]){
   for(let i=0;i<4;i++){pt[i].position.y=base[i]+y;pt[i].rotation.y=i<2?steer:0;m.wheels[i].w.rotation.x+=.25;}
   MechParts.sync(m,M,null);
   const lengths=spr.map((c,i)=>{
     const v=len(c.a.v,c.b.v);
     check(v<last[i]&&v>c.turns*2*c.r,'coil '+i+' '+v);
     check(c.b.l[0].f==='b','loose top seat');
     const p=c.b.l[0].v;
     check(Math.abs(Math.abs(p[0])-m.bay.struts[i>>1][0])<.0002,'top seat offset');
     last[i]=v;
     return Math.round(1000*v);
   });
   for(const a of ['position','normal'])check(M.mesh.geometry.attributes[a].array.every(Number.isFinite),a);
   rows.push([level,night?'night':'day',tyre,Math.round(steer*1800/Math.PI)/10,y*1000,...lengths,units.size,'pass']);
  }
 }
 dropCarMesh(m);return rows
}
