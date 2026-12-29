()=>{
 const out=[],S=G.spec=carById('palanquin_25d'),err=(n,r)=>{throw Error(n+' '+r)};
 const a=v=>1.935-3.87*v,b=v=>1.935-3.87*v;
 for(const level of ['high','vlow'])for(const night of [false,true]){
   Gfx.level=level;
   const m=buildCarMesh(S,false,night),R=m.crewRig.R;
   const q={...m,crewRig:null,display:null},angles=()=>{
     const {tach,boost,air}=m.I;
     return [tach,boost,air].map(v=>v.rotation.z)
   };
   const of=r=>Number((r*180/Math.PI).toFixed(2));
   for(let i=0;i<=10;i++){
     const f=i/10,rpm=6000*f,speed=220*f,p=f;
     m.sync({rpm,speed,screen:{fuelFraction:p}});
     let [tach,road,g]=angles();if(Math.abs(g+2.416-1.574*f)>1e-5||!R.noClutch)err("fuel or pedal",g);
     if(Math.abs(tach-a(f))>1e-5||Math.abs(road-b(f))>1e-5)err('sync',[rpm,tach,road]);
     m.sync({rpm:0,speed:0});
     animateInterior(q,{u:speed/3.6,rpm,fuelFraction:p},S,.5,false,false,10);
     const [actual,v,air]=angles();
     const errors=[Math.abs(actual-a(f)),Math.abs(v-b(f)),Math.abs(air+2.416-1.574*f)];
     if(errors.some(n=>!Number.isFinite(n)||n>1e-5))err('angles',[rpm,speed,p,...errors]);
     let high=-1,ax=0;
     for(const [k,pd] of R.pedals.entries()){
       if(k===0)continue;const ang=f*pd.angle;
       const an=ankle110(pd,ang,pd.pad[0]);
       ax=Math.max(ax,an[2]);
       for(const d of [-1,1])for(const t of [-.021,.001]){
         const v=cv3.madd(cv3.madd(pd.pad,pd.Y,d*(k===2?.071:.04)),pd.N,t);
         const z=cv3.add(pd.hinge,cv3.rot(cv3.sub(v,pd.hinge),[1,0,0],ang))[2];
         high=Math.max(high,z)
       }
     }
     if(high>=1.241)err('board contact',[f,high]);
     out.push([level,night?'night':'day',rpm.toFixed(0),speed.toFixed(0),p.toFixed(1),...([tach,actual,v,air].map(of)),(1241-high*1000).toFixed(2),(ax*1000).toFixed(1)]);
   }
   dropCarMesh(m)
 }
 return out
}
