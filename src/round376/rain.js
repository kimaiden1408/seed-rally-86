({id,num,level})=>{
 const S=G.spec,m=buildCarMesh(S,false,false),fx=ScreenFx,report=[];
 CarLights.glowFor(m);CarDmg.prep(m,S);
 if(!fx.streak)fx.init();
 fx.attach(m);
 const Q=m.screen,project=(t)=>fx.toUV(...t);
 for(const [j,w]of (m.wipePlans||[]).entries()){
   const W=fx.W[j],stats={name:w.rear?'rear':j,x:w.p0[0],k:w.crank,all:0,miss:0,skip:0,at:0,phase:0,bad:0,high:0,bins:0};
   if(!W)continue;
   const both=fx.W;fx.W=[W];
   for(let v=0;v<=128;v++){
    const phase=v/128;
    pose115(w,phase);
    const theta=phase*w.sweep-w.park;
    for(let i=1;i<48;i++){
      const b=Math.min(3,Math.floor(i/12)),t=i/12-b;
      const o=w.nodes[b+1],p=o.position.clone().lerp(b===3?new THREE.Vector3(.25*w.len*o.scale.x,0,0).applyQuaternion(o.quaternion).add(o.position):w.nodes[b+2].position,t).toArray();
      const z=fx.polar(W,p);stats.all++;
      if(Math.abs(z[0]-i/48)>1e-5||Math.abs(z[1]-phase)>1e-5)stats.bad++;
      const uv=project(p),q=fx.bladeUV(W,phase,i/48);
      if(!uv||!q){stats.skip++;continue}
      const e=Math.hypot((uv[0]-q[0])*fx.gw,(uv[1]-q[1])*fx.gh)*1000;
      stats.at+=e;stats.high=Math.max(stats.high,e);
      if(fx.swept(...uv,phase-.004,phase+.004)!==0)stats.miss++;
      if(fx.swept(...q,phase-.004,phase+.004)!==0)stats.phase++;
    }
   }
   stats.at=+(stats.at/(stats.all-stats.skip)).toFixed(3);
   const A=W.ord;let worst=0;
   for(let j=0;j<A.length;j++){
     const k=A[j],p=fx.at(((k%fx.dW)+.5)/fx.dW,(Math.floor(k/fx.dW)+.5)/fx.dH,[0,0,0]);
     const z=fx.polar(W,p);
     if(Math.abs(z[1]-W.fo[j])>.00154)stats.bins++;
     worst=Math.max(worst,Math.abs(z[1]-W.fo[j]));
   }
   fx.W=both;report.push({...stats,sorted:A.length,worst});
 }
 return {Q,report,log:JSON.stringify(report)};
}
