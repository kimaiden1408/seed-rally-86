({id,num,night,level,extra})=>{
 const S=G.spec,fa=S.wb*(1-S.wf),old=Math.random;
 Math.random=()=>.355;
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 try{
   Damage.mode='real';G.shake=0;G.T=null;Debris.group=new THREE.Group();Particles.spawn=()=>{};
   const A=(x,y,d)=>[x,y,fa-d],C=[];
   const add=(id,p,n,v=11,E=23100)=>C.push([id,p,n,v,E]);
   add('front wing',A(.625,.226,-.467),[0,0,-1],11);
   add('rear wing',A(.461,.844,3.431),[0,0,1],11);
   add('pitot',A(0,.751,.126),[0,0,-1],6);
   add('cowl',A(0,.953,1.827),[0,-1,0],11.7);
   add('diffuser',A(.417,.133,3.379),[0,0,1],10.5);
   add('lamp',A(0,.447,3.415),[0,0,1],8.1);
   for(const k of [-1,1]){
     const d=k>0?'L':'R',n=[-k,0,0];
     add('mirror'+d,A(k*.387,.666,.85),n,6.6,3400);
     add('pod'+d,A(k*.685,.351,1.701),n,11.5);
     add('vane'+d,A(k*.314,.414,.719),n,7.8);
     add('tab'+d,A(k*.719,.568,2.447),n,7.3);
     add('collector'+d,A(k*.449,.36,.993),n,9.1);
     add('fence'+d,A(k*.678,.187,2.474),n,6.6);
     add('tail'+d,A(k*.269,.219,3.03),[0,0,1],10);
   }
   add('nose',A(0,.37,-.999),[0,0,-1],16);
   add('intake',A(0,.889,1.795),[0,-1,0],15.7);
   const report=[],problems=[];
   const reload=(m,D)=>{
     const v=JSON.parse(JSON.stringify(CarDmg.save(m)));
     const fresh=buildCarMesh(S,false,night);
     try{
       CarLights.glowFor(fresh);CarDmg.prep(fresh,S);
       CarDmg.restore(fresh,v,D,true);
       const t=CarDmg.save(fresh);
       // Restoration may explicitly record an intact pane as zero.
       const panes=q=>Object.keys(q.panes).filter(k=>q.panes[k]).sort().join(',');
       return panes(t)===panes(v)&&['units334','lost','lamps','fits','wsOut'].every(k=>JSON.stringify(t[k])===JSON.stringify(v[k]))
          &&JSON.stringify(m.exhaust.stubs)===JSON.stringify(fresh.exhaust.stubs)
          &&fresh.dv.M.every(q=>q.g.attributes.position.array.every(Number.isFinite));
     }finally{dropCarMesh(fresh)}
   };
   for(const [name,p,n,v,E] of C){
     const m=buildCarMesh(S,false,night);
     try{
       CarLights.glowFor(m);CarDmg.prep(m,S);
       const H=m.dv,D=newDamage('real'),c=G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
       const unit=id=>H.fits.find(f=>f.unit==='gp334.'+id);
       check(H.fits.length===22,'count '+H.fits.length);
       const part=unit(name),remnant=[...m.exhaust.tips[0]],near=distance155(part,{x:p[0],y:p[1],z:p[2]});
       if(name==='nose'){
         const geo=r71Geo(S);r71Break(D,r71St(D),geo,'nose',[p[0],p[1]-geo.hc,p[2]],n);
       }else{
         if(name==='intake'){
           dmgHit(c,'wall',0,.971,fa-1.76,0,-1,0,11.7,-1,false,E);
           applyHits(c,S);CarDmg.update(m,c,S,.12);
           check(!part.gone&&unit('cowl').gone,'covered intake');
         }
         dmgHit(c,'wall',...p,...n,v,-1,false,E);applyHits(c,S);
       }
       CarDmg.update(m,c,S,.12);
       const gone=H.fits.filter(q=>q.gone).map(f=>f.unit.slice(6));
       const tests={detached:part.gone,finite:H.M.every(mm=>mm.g.attributes.position.array.every(Number.isFinite))};
       if(part.gone){
         tests.hidden=part.items.every(t=>H.M[t.mi].gone.subarray(t.start,t.end).every(Boolean));
         tests.owned=H.fits.filter(f=>f!==part&&!f.gone).every(f=>!f.items.some(t=>H.M[t.mi].gone.subarray(t.start,t.end).some(Boolean)));
         const twin=unit(name.slice(0,-1)+(name.endsWith('L')?'R':'L'));
         if(twin)tests.opposite=!twin.gone;
         if(name==='lamp')tests.light=!!m.lamps[0].broken;
         if(name==='cowl')tests.arch=H.M.find(q=>q.m.name==='BodyMesh').parts.some(t=>t.unit==='gp334.arch');
         if(name.startsWith('tail')){
           const i=name.endsWith('L')?0:1;
           tests.flame=m.exhaust.stubs[i][2]>m.exhaust.tips[i][2]+.312&&m.exhaust.stubs[1-i][2]===m.exhaust.tips[1-i][2];
         }
         if(name.startsWith('pod'))tests.tab=unit('tab'+name.slice(-1)).gone;
         const key={'front wing':'fw','rear wing':'rw',diffuser:'gpDiffuser'}[name];
         if(key)tests.removed=D.s71?.gone[key]===1&&!r71Boxes(S,D.s71,shellOf(S).boxes).some(b=>b.t71===key);
         if(name==='nose')tests.dependent=unit('front wing').gone&&D.s71.gone.fw===1&&D.s71.gone.nose===1;
         tests.reload=reload(m,D);
         tests.save=JSON.stringify(CarDmg.save(m).fits)===JSON.stringify(r2Saved154(m,CarDmg.save(m)));
       }
       report.push([name,gone,Math.round(near*1e3),tests]);
       if(!Object.values(tests).every(Boolean)){report.at(-1).push([H.broken,H.fits.filter(f=>!f.gone&&f.items.some(t=>H.M[t.mi].gone.subarray(t.start,t.end).some(Boolean))).map(q=>q.unit)]);problems.push(report.at(-1));}
     }finally{dropCarMesh(m)}
   }
   for(let i=0;i<4;i++)for(const flex of [0,1]){
     const m=buildCarMesh(S,false,night);
     try{
       CarLights.glowFor(m);CarDmg.prep(m,S);
       const H=m.dv,D=newDamage('real'),c=G.car={dmg:D,u:13,v:0,psi:0,hint:0,lastThr:0,vyb:0};
       const geo=r71Geo(S),W=geo.K.W[i],M=m.mech;
       if(flex){
         const e={surface:'tarmac',air:20,wet:0};
         WheelViz.attach(m,setupSpec(S,setupBase(S),e),S);check(!!m.wv,'tyres');
       }
       const away=r71Corner(D,S,geo,i,{vn:21,rho:2,pb:[W.lx,0,W.lz],nb:[-Math.sign(W.lx),0,0]});
       CarDmg.update(m,c,S,.12);fm64Torn(m,M);MechParts.sync(m,M,null);
       const n=M.P.filter(p=>p.hid).length,stubs=M.P.filter(p=>p.a0).length;
       const body=Debris.list.at(-1)?.mesh;
       const tests={away,one:H.lost.filter(Boolean).length===1&&H.lost[i]===1,scale:m.wheels[i].w.scale.x<.002,
         hidden:!flex||!m.wv.W[i].g.visible,stubs:stubs>=6,brake:n>=8,other:M.P.every(p=>!p.hid||
           [p.f,p.a?.f,p.b?.f].some(k=>k==='s'+i||k==='w'+i)),
         detached:!!body?.geometry?.attributes?.color||!!body?.children.some(c=>c.geometry?.attributes?.color),
         finite:M.mesh.geometry.attributes.position.array.every(Number.isFinite),reload:reload(m,D)};
       H.lost[i]=0;fm64Torn(m,M);MechParts.sync(m,M,null);
       tests.refit=M.P.every(p=>!p.hid&&!p.a0&&!p.b0);
       report.push(['wheel '+i+(flex?' flex':' rigid'),[n+' hidden',stubs+' stubs'],0,tests]);
       if(!Object.values(tests).every(Boolean))problems.push(report.at(-1));
     }finally{if(m.wv)WheelViz.detach(m);dropCarMesh(m);Debris.clear()}
   }
   const m=buildCarMesh(S,false,night);
   try{
     CarLights.glowFor(m);CarDmg.prep(m,S);
     const v=CarDmg.save(m);delete v.units334;
     v.fits=[0,2,3,6,8,9];CarDmg.restore(m,v,newDamage('real'),true);
     const required=['nose','front wing','rear wing','mirrorL','tailL','tailR','pitot'];
     const restored=CarDmg.save(m).units334.map(k=>k.slice(6));
     const tests={legacy:restored.length===required.length&&required.every(k=>restored.includes(k))};
     report.push(['legacy restore',restored,0,tests]);if(!tests.legacy)problems.push(report.at(-1));
   }finally{dropCarMesh(m)}
   return {id,night,level,report,problems,log:'trials '+report.length+' errors '+problems.length+' '+JSON.stringify(problems).slice(0,460)};
 }finally{Math.random=old}
}
