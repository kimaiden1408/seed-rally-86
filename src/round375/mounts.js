({id,num,level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),W=m.wheels;
 const bad=new Set(),offset=[],far=[],count=[];
 try{
   detail110(m,true);
   const M=m.mech,D=m.motion169,G=[M,D].filter(Boolean);
   const rest=W.map(w=>w.piv.position.clone());
   let n=0,badverts=0,worst=0,a=0;
   const hi=[],lo=[];
   if(!M?.P||!D?.P)return {id,level,exempt:true,log:'no supplementary mesh'};
   const checked=[],inserts=[],issues=[];
   const diff=(x,y)=>x.map((v,k)=>v-y[k]),dot=(x,y)=>x.reduce((v,g,k)=>v+g*y[k],0),rad=(x,y)=>Math.hypot(...diff(x,y));
   const cm=(q,p)=>{
      const P=q.mesh.geometry.attributes.position.array;
      return [0,1,2].map(k=>{
          let v=0;
          for(let a=0;a<p.nv;a++)v+=P[3*(a+p.o)+k];
          return v/p.nv;
      });
   };
   if(m.bay?.kit293)for(const [i,w]of W.entries()){
      const f='w'+i,O=M.P.filter(o=>o.f===f&&o.t==='obox'&&Math.abs(o.h[0]-.008)<1e-6),
        T=D.P.filter(o=>o.wheel===i&&o.id==='caliper'&&o.t==='tube'&&o.n===10);
      const r=M.P.find(o=>o.f==='s'+i&&o.t==='ring'), wanted=r?.pistons??S.pots[i<2?0:1];
      if(!r||O.length!==2||T.length!==Math.max(1,Math.floor(wanted/2))*2)issues.push([i,O.length,T.length,wanted]);
      for(let p of T){
        const c=p.a.p,e=p.b.p,o=O.slice().sort((u,v)=>rad(c,u.c)-rad(c,v.c))[0];
        if(!o)continue;
        const d=diff(c,o.c),inset=o.h[0]-Math.abs(d[0]),breadth=o.h[1]-Math.abs(dot(d,o.u)),depth=o.h[2]-Math.abs(dot(d,o.v)),
          ext=Math.abs(e[0]-o.c[0])-o.h[0],mid=c.map((v,k)=>(v+e[k])*.5);
        if(inset<=0||breadth<0||depth<0||ext<0||p.a.f!==o.f||p.b.f!==o.f)issues.push([i,inset,ext,breadth,depth]);
        checked.push({p,o,dist:rad(mid,o.c),i});
        inserts.push([i,...[inset,ext,breadth,depth,dot(d,o.v)].map(v=>Math.round(v*1e6)/1e3)]);
      }
   }
   let shift=0;

   for(const [rise,yaw]of [[0,0],[-.06,-.6],[-.06,0],[-.06,.6],[0,.6],[.04,.3],[.08,0],[.1,.6],[.1,-.6],[.1,0],[0,-.6],[0,0]]){
     for(let [i,w]of W.entries()){
       const t=i<2?yaw:0;
       w.piv.position.copy(rest[i]);w.piv.position.y+=rise;
       w.piv.rotation.set(0,t,0);w.w.rotation.x=n*1.24;
       kpShift(w,t);
     }
     for(const [j,Q]of G.entries()){
       MechParts.sync(m,Q,null);
       const P=Q.mesh.geometry.attributes.position.array;
       for(const p of Q.P){
         const a=p.o*3,b=a+p.nv*3,where=p.kit293||p.po213||p.id||p.t;
         let t=0,g=0,r=0,h=0;
         for(let v=a;v<b;v+=3){
           if(!Number.isFinite(P[v]+P[v+1]+P[v+2])){
              bad.add([where,p.wheel||0].join('/'));badverts++;
           }
           if(!j||where!=='caliper')continue;
           g+=P[v];r+=P[v+1];h+=P[v+2];t++;
         }
         if(!n&&t&&j&&p.wheel!=null){
           const i=p.wheel;
           (hi[i]||=[]).push([g/t,r/t,h/t]);
         }
       }
     }
     for(const {p,o,dist,i}of checked){
        const b=rad(cm(M,o),cm(D,p));
        shift=Math.max(shift,Math.abs(b-dist)*1000);
     }
     n++;
   }
   for(const [i,w]of W.entries()){
      if(!hi[i])continue;
      const P=M.P.filter(p=>p.t==='obox'&&p.f==='w'+i);
      if(!P.length)continue;
      const a=hi[i],pts=M.mesh.geometry.attributes.position.array;
      const av=(p,k)=>{let u=0;for(let j=0;j<p.nv;j++)u+=pts[(p.o+j)*3+k];return u/p.nv};
      const target=[0,1,2].map(h=>P.reduce((t,p)=>t+av(p,h),0)/P.length);
      const mid=[0,1,2].map(h=>a.reduce((t,p)=>t+p[h],0)/a.length);
      offset.push([i,...target.map((v,h)=>Math.round((v-mid[h])*1000))]);
      if(m.bay?.kit293)worst=Math.max(worst,Math.round(Math.hypot(target[1]-mid[1],target[2]-mid[2])*1000));
   }
   return {id,level,n,worst,inserts,issues,shift,badverts,bad:[...bad],offset,triangles:G.map(q=>q.mesh.geometry.index.count/3),log:JSON.stringify([n,badverts,bad.size,worst,inserts.length,issues.length,shift])};
 }finally{dropCarMesh(m)}
}
