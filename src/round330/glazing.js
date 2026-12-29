// Run in the Solo test page after CarLights.init().
()=>{
 const S=carById("caisson_6x6"),res=[],sweeps=[];G.spec=S;Damage.mode='real';
 for(let level of ['high','vlow']) for(let night of [false,true]){
   Gfx.level=level;
   const m=buildCarMesh(S,false,night),g=m.root.getObjectByName('GlassMesh').geometry,P=g.attributes.position.array;
   CarDmg.prep(m,S);
   const H=m.dv,gm=H.M.find(q=>q.glass),labels=Array(P.length/9);
   for(const [k,ts] of Object.entries(H.panes))for(let t of ts){
     if(labels[t])throw Error('duplicate pane '+k);
     const x=P[t*9]+P[t*9+3]+P[t*9+6];
     if(k==='ws'&&(Math.abs(x)<.05||Array.from({length:3},(_,i)=>P[t*9+3*i]*x).some(v=>v<=0)))throw Error('glass spanning centre strip');
     labels[t]=k[0]==='L'||k[0]==='R'?k[0]:k;
   }
   if(labels.includes(undefined))throw Error('missing faces');
   const count={ws:8,L:11,R:11};
 const check=w=>{
   const {sx,sg,p0,inner,reach,park,sweep,sn,cs,baseY,baseZ,table}=w,h=glass115(P,w),x=p0[0],s0=(p0[1]-baseY)*sn-(p0[2]-baseZ)*cs;
   let fail=0,miss=0,worst=1,high=-1;
   for(let k=0;k<=128;k++){
     const a=sweep*k/128-park,j=Math.min(31,Math.floor(k/4)),d=k/4-j;
     const q=i=>table[j*5+i]*(1-d)+table[j*5+i+5]*d;
     for(let t=0;t<=48;t++){
       const g=inner+(reach-inner)*t/48,i=Math.min(3,Math.floor(t/12)),f=t/12-i;
       const z=x-sx*Math.cos(a)*g,r=s0+sg*Math.sin(a)*g,y=h(z,r),dh=q(i)*(1-f)+q(i+1)*f-y;
       if(y==null||z*x<=0||Math.abs(z)<.024){fail++;continue;}
       if(h(z,r-.012)==null||h(z+.012,r)==null||h(z-.012,r)==null||h(z,r+.012)==null)miss++;
       worst=Math.min(worst,dh);high=Math.max(high,dh)
     }
   }
   if(fail||miss||worst<0)throw Error(['sweep clearance',fail,miss,worst,high]);
   return [level,night?'night':'day',Math.round(x*1000),Math.round(sweep*180/Math.PI),129,49,fail,miss,+(worst*1000).toFixed(3),+(high*1000).toFixed(3)];
 };
   sweeps.push(...m.wipePlans.map(check));
   for(let [id,n] of Object.entries(count)){
     const k=Object.keys(H.panes).filter(v=>v.startsWith(id)).flatMap(v=>H.panes[v]), triangles=n;
     if(k.length!==triangles||new Set(k).size!==n||k.some(t=>labels[t]!==id))throw Error([id,n,k.length,triangles]);
     const pn=gm.g.userData.gb.pn;
     const attached=k.filter(t=>pn[t]!==0);
     const door=m.panels.find(p=>p.id==='doorF'+id);
     if(door?(attached.length!==k.length||attached.some(t=>pn[t]!==door.n)):attached.length>0)throw Error('panel '+id);
     res.push([level,night?'night':'day',id,n,k.length,attached.length])
   }
   // Check that each break removes only the requested glass.
   let total=0;
   for(const id of ['L2','R3']){
     CarDmg.breakPane(m,id,true);
     total+=H.panes[id].length;
     if(gm.gone.reduce((a,v)=>a+v,0)!==total||H.panes[id].some(i=>!gm.gone[i]))throw Error('break '+id);
   }
   if(H.panes.ws.some(i=>gm.gone[i]))throw Error('windscreen');
   dropCarMesh(m)
 }
 return [res,sweeps]
}
