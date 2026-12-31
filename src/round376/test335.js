({id,num,night,level})=>{
 const S=G.spec,old=Math.random;Math.random=()=>.4;
 const panes=[],mounts=[],panels=[],sweeps=[],alerts=[],hits=[];
 const letCar=()=>G.car={dmg:newDamage('real'),u:17,v:0,psi:0,hint:0,lastThr:0,vyb:0};
 const make=()=>{letCar();const m=buildCarMesh(S,false,night);CarLights.glowFor(m);CarDmg.prep(m,S);return m};
 const test=(ok,key)=>{if(!ok)alerts.push(key)};
 const valid=m=>m.dv.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite));
 try{
   const m=make(),H=m.dv,gm=H.M.find(mm=>mm.glass),P=gm.orig;
   const labels=m.design.paneId320,pn=gm.g.userData.gb.pn;
   let used=new Set();
   for(const [name,z] of Object.entries(H.panes)){
     const carrier=m.panels.find(q=>q.n===pn[z[0]])?.id||'fixed';
     if(!z.length)continue;
     const groups=new Set(z.map(i=>pn[i]));
     test(z.every(i=>labels?.[i]===name.replace(/[0-9]+$/,'')),'wrong pane '+name);
     test(groups.size===1,'multiple owners '+name);
     for(const i of z)used.add(i);
     panes.push([name,z.length,carrier])
   }
   test(used.size*9===P.length,'pane count');
   const check=w=>{
     const {sx,sg,p0,inner,reach,park,sweep,sn,cs,baseY,baseZ,table}=w,h=glass115(P,w),x=p0[0],s0=(p0[1]-baseY)*sn-(p0[2]-baseZ)*cs;
     let fail=0,miss=0,worst=1,high=-1;
     for(let k=0;k<=128;k++){
       const a=sweep*k/128-park,j=Math.min(31,Math.floor(k/4)),d=k/4-j;
       const q=i=>table[j*5+i]*(1-d)+table[j*5+i+5]*d;
       for(let t=0;t<=48;t++){
         const g=inner+(reach-inner)*t/48,i=Math.min(3,Math.floor(t/12)),f=t/12-i;
         const z=x-sx*Math.cos(a)*g+(w.crank||0)*Math.sin(a),r=s0+sg*Math.sin(a)*g+(w.crank||0)*Math.cos(a),y=h(z,r),dh=q(i)*(1-f)+q(i+1)*f-y;
         if(y==null){fail++;continue;}
         if(h(z,r-.012)==null||h(z+.012,r)==null||h(z-.012,r)==null||h(z,r+.012)==null)miss++;
         worst=Math.min(worst,dh);high=Math.max(high,dh)
       }
     }
     test(!fail&&!miss&&worst>=0,'sweep '+[fail,miss,worst,high]);
     return [Math.round(x*1000),Math.round(sweep*180/Math.PI),129,49,fail,miss,+(worst*1000).toFixed(3),+(high*1000).toFixed(3)];
   };
   sweeps.push(...m.wipePlans.map(check));
   let gone=0;
   for(const [name,z] of Object.entries(H.panes))if(name!=='ws'&&z.length){
     CarDmg.breakPane(m,name,true);gone+=z.length;
     test(z.every(i=>gm.gone[i])&&gm.gone.reduce((a,v)=>a+v,0)===gone,'break '+name)
   }
   test(!H.panes.ws.some(i=>gm.gone[i]),'windscreen broke with a side');
   if(m.design.sail251||m.design.sail255){
     const visor=H.M.flatMap(mm=>mm.parts.filter(p=>p.tag==='visor'||p.kind==='sun strip'&&m.design.sail255).map(p=>({mm,p})));
     test(visor.length>0&&visor.every(({mm,p})=>!mm.gone.slice(p.start,p.end).some(Boolean)),'shade off early');
     CarDmg.screenOut(m,true);
     test(visor.every(({mm,p})=>mm.gone.slice(p.start,p.end).every(Boolean)),'shade floating over broken screen');
   }
   if(H.panes.Lq&&m.design.ouzel163)for(const side of ['L','R']){
     // The pillar and rear quarter are fixed. Only the middle pane
     // and its two linear guides should ever be lifted onto the door.
     for(const which of [0,1,2])for(const early of [true,false]){
       const c=make(),H=c.dv,Q=H.panels.find(q=>q.P.id==='doorF'+side),P=H.panes;
       const glass=H.M.find(mm=>mm.glass),names=[side+'q',Q.pane,side],broken=names[which];
       const keep=names.filter(k=>k!==broken);
       test(!Q.quarter&&new Set(names).size===3&&names.every(k=>P[k].length>0),'three lights '+side);
       if(early)CarDmg.breakPane(c,broken,true);
       Q.st='loose';CarDmg.panelLift(c,Q);
       Q.th=Q.P.stay;CarDmg.panelPose(Q);
       if(!early)CarDmg.breakPane(c,broken,true);
       CarDmg.deform(c,G.car.dmg,true);
       const windows=Q.g.children.filter(m=>m.visible&&m.userData.glass);
       for(const fixed of [side,side+'q'])test(P[fixed].every(i=>!!glass.gone[i]===(broken===fixed)),'fixed pane '+fixed);
       const panes=windows.filter(m=>c.dv.M[m.userData.tl.mi].glass);
       test(which===1?windows.length===0:panes.length===1&&windows.every(w=>w.userData.pane===Q.pane)&&
         panes[0].geometry.attributes.position.count===3*P[Q.pane].length,'lifted pane '+broken);
       const d=CarDmg.save(c);dropCarMesh(c);
       const copy=make();CarDmg.restore(copy,d,G.car.dmg,true);
       test(copy.dv.broken[broken]&&keep.every(k=>!copy.dv.broken[k])&&valid(copy),'restored '+broken);
       dropCarMesh(copy);
     }
   }else if(H.panes.Lq&&m.design.sail255)for(const side of ['L','R']){
     // Fixed quarters on the three-door body have no rear door node.
     const small=side+'q',key='doorF'+side;
     for(const first of [true,false]){
       const c=make(),Q=c.dv.panels.find(q=>q.P.id===key),P=c.dv.panes;
       const glass=c.dv.M.find(mm=>mm.glass);
       test(!Q.quarter&&P[small].length>0,'fixed quarter '+side);
       const broken=first?Q.pane:small,kept=first?small:Q.pane;
       if(first)CarDmg.breakPane(c,broken,true);
       Q.st='loose';CarDmg.panelLift(c,Q);
       Q.th=Q.P.stay;CarDmg.panelPose(Q);
       if(!first)CarDmg.breakPane(c,broken,true);
       CarDmg.deform(c,G.car.dmg,true);
       const windows=Q.g.children.filter(m=>m.visible&&m.userData.glass);
       test(P[small].every(i=>!!glass.gone[i]===!first),'quarter followed door '+side);
       test(first?windows.length===0:windows.length===1&&windows[0].userData.pane===Q.pane&&
         windows[0].geometry.attributes.position.count===3*P[Q.pane].length,'moving pane '+side);
       const d=CarDmg.save(c);dropCarMesh(c);
       const copy=make();CarDmg.restore(copy,d,G.car.dmg,true);
       test(copy.dv.broken[broken]&&!copy.dv.broken[kept]&&valid(copy),'restored '+broken);
       dropCarMesh(copy);
     }
   }else if(H.panes.Lq)for(const side of ['L','R']){
     const key='doorR'+side;
     for(const small of [true,false])for(const early of [true,false]){
       const c=make(),Q=c.dv.panels.find(p=>p.P.id===key);
       test(Q.quarter===side+'q','missing quarter window '+key);
       const broken=small?Q.quarter:Q.pane,kept=small?Q.pane:Q.quarter;
       if(early)CarDmg.breakPane(c,broken,true);
       Q.st='loose';CarDmg.panelLift(c,Q);
       Q.th=Q.P.stay;CarDmg.panelPose(Q);
       if(!early)CarDmg.breakPane(c,broken,true);
       CarDmg.deform(c,G.car.dmg,true);
       const windows=Q.g.children.filter(m=>m.visible&&m.userData.glass);
       test(windows.length===1&&windows[0].userData.pane===kept&&windows[0].geometry.attributes.position.count===3*c.dv.panes[kept].length,
         'open '+key+' lost '+broken+' kept '+kept+' first '+early);
       const d=CarDmg.save(c);dropCarMesh(c);
       const copy=make();CarDmg.restore(copy,d,G.car.dmg,true);
       test(copy.dv.broken[broken]&&!copy.dv.broken[kept]&&valid(copy),'restored '+broken);
       dropCarMesh(copy);
     }
   }
   const names=H.panels.map(q=>q.P.id),tags=H.fits.map(f=>f.key155||f.tag);
   dropCarMesh(m);
   for(const name of names){
     const m=make(),D=G.car.dmg,H=m.dv,q=H.panels.find(q=>q.P.id===name);
     const prev=m.lamps.map(l=>l.p.slice());
     q.st='loose';CarDmg.panelLift(m,q);
     const moved=H.fits.filter(f=>f.onPanel===q.k).map(f=>f.key155||f.tag);
     for(const t of [.32,q.P.stay,q.P.max,0]){
       q.th=t;CarDmg.panelPose(q);CarDmg.deform(m,D,true);
       test(valid(m)&&q.g.children.length,'pose '+name);
       for(const [i,l] of m.lamps.entries()){
         const err=Math.hypot(...l.p.map((v,k)=>v-prev[i][k]));
         if(!t||l.panel155!==q.k+1)test(err<.0001,'lamp drift '+name);
       }
     }
     panels.push([name,q.g.children.reduce((n,t)=>n+t.geometry.attributes.position.count/3,0),q.pane||'',moved.join(' '),q.lamps.map(l=>l.kind).join(' ')]);
     dropCarMesh(m)
   }
   for(const [i,name] of tags.entries()){
     const m=make(),H=m.dv,f=H.fits[i],mask=H.M.map(q=>new Set());
     for(const q of f.items)for(let j=q.start;j<q.end;j++)mask[q.mi].add(j);
     CarDmg.detach(m,f,null,true);
     const n=mask.reduce((a,q)=>a+q.size,0);
     test(n>0&&H.M.every((mm,j)=>mm.gone.every((v,i)=>!!v===mask[j].has(i))),'fitting '+name);
     test(m.lamps.every(l=>l.broken===f.lamps.includes(l)),'lamp '+name);
     const copy=CarDmg.save(m);dropCarMesh(m);
     const restored=make();CarDmg.restore(restored,copy,G.car.dmg,true);
     const ok=restored.dv.fits.every((q,j)=>!!q.gone===(j===i))&&restored.lamps.every((l,j)=>!!l.broken===copy.lamps.includes(j))&&valid(restored);
     test(ok,'restore '+name);
     mounts.push([name,n,f.lamps.map(l=>l.kind).join(' '),ok?'pass':'fail']);dropCarMesh(restored)
   }
   for(const name of ['front','rear','door left','door right','lf','rr']){
     const m=make(),c=G.car,H=m.dv;
     const spot=H.fits.find(f=>f.tag===({front:'bumperF',rear:'bumperR','door left':'mirrorL','door right':'mirrorR',lf:'bumperF',rr:'bumperR'})[name]);
     if(!spot&&!H.fits.some(f=>f.tag==='postWing')){dropCarMesh(m);continue}
     const p=(spot||H.fits.find(f=>f.tag==='postWing')).c.slice(),dir=p[2]>0?-1:1,side=name.includes('door');
     if(name==='lf')p[0]=.634;if(name==='rr')p[0]=-.614;
     const u=side?[-Math.sign(p[0]),0,0]:[0,0,dir];
     dmgHit(c,'wall',...p,...u,side?8:16,-1,false,side?4400:53000);applyHits(c,S);
     CarDmg.update(m,c,S,.12);const save=CarDmg.save(m);
     test(valid(m)&&c.dmg.dents.length,'impact '+name);
     hits.push([name,c.dmg.dents.length,save.fits.map(i=>tags[i]).join(' '),save.lamps.map(i=>m.lamps[i].kind).join(' '),save.panels.map(p=>names[p.k]+' '+p.st).join(' ')]);dropCarMesh(m)
   }
   return {panes,mounts,panels,sweeps,hits,alerts,log:JSON.stringify([panes,panels,sweeps,alerts])}
 }finally{Math.random=old}
}
