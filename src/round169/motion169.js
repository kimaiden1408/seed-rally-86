// Running gear close-up. Derive every moving fitting from its own stock
// part. Don't change the packed road buffers or share cached endpoint
// values across independently updated meshes.
function corners169(m,S){
 const M=m.mech, {P,along:to,mix}=MechParts, parts=[], PI=Math.PI;
 const rubber=[.016,.02,.025],steel=[.246,.261,.283],light=[.49,.48,.44],iron=[.061,.069,.078],nut=[.33,.196,.06],dark=[.008,.011,.016];
 let id='support',wheel=-1;
 const add=o=>parts.push({...o,id,wheel});
 const pipe=(a,b,r,k,n=7,cap=true,spin)=>add({t:'tube',a,b,k,r,n,cap,spin});
 const collar=(a,b,i,j,r,k,n=8,spin)=>pipe(to(a,b,i),to(a,b,j),r,k,n,true,spin);
 const band=(a,b,i,j,r,k,n=8,spin)=>pipe(mix(a,b,i),mix(a,b,j),r,k,n,true,spin);
 const ref=e=>!e?-1:e.f?(/^[swagh]/.test(e.f)?+e.f[1]:-1):Math.max(...(e.m||e.l||[]).map(ref),-1);
 const formula=S.id==='ballista_v10',strut=S.suspT||[],rs=S.cls==='R2',xe=S.id==='xebec_24v';
 const color=S.cls==='F2'?[.01,.132,.323]:S.cls==='WRC'?[.49,.025,.017]:rs?[.031,.095,.232]:[.363,.21,.059];
 const spring=(a,b,R,r)=>{
   id='spring seat';
   for(let [x,y] of [[a,b],[b,a]]){
     collar(x,y,-.009,.002,R+r+.003,steel,12);
     collar(x,y,-.015,-.009,R+.002,iron,12);
     collar(x,y,.002,.006,R+.001,rubber,12);
   }
   collar(a,b,-.023,-.015,Math.min(.039,R),color,10);
 };
 for(let p of M.P){
   wheel=p.f?ref(p):Math.max(ref(p.a),ref(p.b));
   if(p.t==='tube'&&p.spin==='prop')wheel=-1;
   if(p.t==='coil')spring(p.a,p.b,p.R,p.r);
   if(p.t==='ring'){
     const i=wheel,sd=Math.sign(m.wheels[i].piv.position.x),f=p.f,W='w'+i;
     const x=(p.x0+p.x1)*.5,dx=Math.abs(p.x0-p.x1)/2,ro=p.ro,ri=p.ri;
     const stud=(a,y,z)=>P(f,x+sd*a,y,z);
     // Close inspection uses a separate circular friction surface.
     // Preserve the exact disc thickness to within the outer finish.
     if(ro>.08&&Math.abs(p.x0-p.x1)>.005){
       id='friction ring';
       add({t:'ring',f,x0:x-dx-.0008,x1:x+dx+.0008,ri:ri*.989,ro:ro+.0004,k:p.k,k2:p.k2,k3:p.k3,n:48,pat:p.pat});
     }
     id='rotating hub';
     // Concentric shoulder, a locknut and the ring of bobbins at the
     // friction band. These rotate in the spin frame, never with the pad.
     pipe(stud(dx-.003,0,0),stud(dx+.014,0,0),ri*.955,iron,16);
     pipe(stud(dx+.013,0,0),stud(dx+.021,0,0),.032,steel,10);
     pipe(stud(dx+.02,0,0),stud(dx+.031,0,0),.021,nut,6);
     let n=rs||formula||S.cls==='WRC'?10:8;
     for(let j=0;j<n;j++){
       const t=PI*2*j/n,y=(ri+.003)*Math.cos(t),z=(ri+.003)*Math.sin(t);
       pipe(stud(dx-.003,y,z),stud(dx+.0025,y,z),.0075,iron,8);
       pipe(stud(dx+.002,y,z),stud(dx+.006,y,z),.0054,light,6);
     }
     if(dx>.01&&p.k3!==p.k&&ro>.08){
       id='vent bridges';
       for(let j=0;j<24;j++){
         const t=PI*j/12,u=Math.sin(t),v=Math.cos(t);
         add({t:'obox',f,c:[x,(ro-.001)*u,(ro-.001)*v],u:[0,v,-u],v:[0,u,v],h:[dx*.61,.003,.002],k:steel});
       }
     }
     if(!xe&&ro>.08){
       const p0=formula?PI:i<2?2.8:3.4,co=Math.cos(p0),si=Math.sin(p0),r=ro-(formula?.014:.022);
       const a=(u,v,w)=>P(W,x+sd*u,r*si+v*co+w*si,r*co-v*si+w*co);
       const q=formula?.03:dx+.026;id='caliper';
       const box=M.P.find(o=>o.f===W&&o.t==='obox'&&Math.abs(o.c[0]-x)<.002&&Math.abs(o.c[2]-r*co)<.004);
       const count=box?clamp(Math.round((box.h[1]*2-.07)/.034),1,3):2;
       for(let j=0;j<count;j++){
         const z=(j-(count-1)/2)*.036;
         pipe(a(q-.005,z,0),a(q+.004,z,0),.017,box?.k||iron,9);
         pipe(a(q+.004,z,0),a(q+.006,z,0),.009,iron,8);
       }
       for(let j of [-1,1])pipe(a(-q-.003,j*.038,.014),a(q+.003,j*.038,.014),.0055,light,6);
       const feed=a(-q,.022,-.012),loop=P(W,-sd*.159,.062,-.077),end=P('b',sd*(Math.abs(m.wheels[i].piv.position.x)-.32),m.wheels[i].piv.position.y+.108,m.wheels[i].piv.position.z-.092);
       id='flex hose';pipe(feed,loop,.004,rubber,5,false);pipe(loop,end,.004,rubber,5,false);
       collar(feed,loop,-.002,.014,.008,nut,6);
     }
   }
   if(p.t==='cone'&&p.r0!==p.r1){
     const cv=Math.max(p.r0,p.r1)>.04;
     id=cv?'CV gaiter':'rack bellows';
     for(let j=0;j<5;j++){
       const t=.12+j*.186,r=p.r0+(p.r1-p.r0)*t;
       band(p.a,p.b,t-.039,t+.039,r+(cv?.0045:.003),j===4?steel:rubber,8);
     }
     band(p.a,p.b,.025,.068,p.r0+.0015,steel);
   }
   if(p.t!=='tube')continue;
   const {a,b,r,spin}=p;
   if((spin==='input'||spin==='prop')&&r>=.044){
     wheel=-1;id=spin==='input'?'gearbox input coupling':'propeller coupling';
     band(a,b,.04,.25,r+.01,steel,10,spin);band(a,b,.65,.89,r+.009,iron,10,spin);
     band(a,b,.32,.58,r+.002,nut,6,spin);
   }else if(spin?.[0]==='s'&&r>=.015&&r<=.018){
     id='shaft';band(a,b,.35,.42,r+.002,light,8,spin);
     band(a,b,.43,.49,r+.002,color,8,spin);
     if(formula)for(let [u,v] of [[a,b],[b,a]]){
       collar(u,v,.006,.046,.039,rubber,10,spin);
       collar(u,v,.042,.057,.031,steel,8,spin);
     }
   }
   if(r===.011&&a.l&&a.l[1]===b){
     id='damper gland';
     collar(a,b,-.018,-.004,.032,iron,10);collar(a,b,-.004,.002,.03,steel,10);
     band(b,a,.02,.28,.022,rubber);band(b,a,.28,.36,.019,nut);
   }
   if(r===.115&&a.m&&b.m){
     id='axle cover';wheel=-1;
     band(a,b,.9,1.06,.12,steel,12);band(a,b,1.06,1.17,.096,iron,12);
   }
   if(r===.23&&S.tandem||r>.13&&r<=.21&&p.cap&&a.f&&a.f===b.f&&wheel>=0){
     id='brake drum';band(a,b,.09,.155,r+.004,iron,14);band(a,b,.82,.91,r+.005,steel,14);
     band(a,b,-.046,.01,r*.53,steel,12);
   }
   if(S.tandem&&r>=.04&&r<=.045&&!spin){
     id='leaf clamp';band(a,b,.01,.14,.057,light);band(a,b,.75,.93,.058,iron);
   }
   if(r===.036||r===.016&&a.f==='b'&&b.f==='b'&&strut[1]==='trailing'){
     id='beam end';for(let [u,v]of [[a,b],[b,a]])collar(u,v,.002,.052,r+.008,steel);
   }
   if(r<=.024&&r>=.009&&(a.f==='b'||b.f==='b')&&wheel>=0&&a.f!==b.f&&!spin){
     let [from,end]=a.f==='b'?[a,b]:[b,a];id='link bearing';
     collar(from,end,.001,.025,r+.006,steel);collar(from,end,.026,.033,r+.004,iron,6);
     if(formula&&r===.0105){
       id='inboard rocker';
       // Stock pushrod terminates at the rocker. The inner end of
       // the rocker follows a fraction of the lower joint's movement.
       let [x,y,z]=from.p,sg=Math.sign(x),front=wheel<2,ds=front?-.25:.227;
       let pivot=P('b',x*.74,y-.036,z),link=mix(from,end,.095),fixed=P('b',x*.7,y-.016,z+ds);
       pipe(pivot,link,.019,iron);pipe(from,link,.014,steel);
       pipe(P('b',x*.74-.017,y-.036,z),P('b',x*.74+.017,y-.036,z),.014,nut);
       let middle=mix(link,fixed,.61);
       pipe(link,middle,.016,steel);pipe(middle,fixed,.009,light);
       let u=mix(link,fixed,.14),v=mix(link,fixed,.85);
       add({t:'coil',a:u,b:v,R:.027,r:.005,turns:6,k:[.42,.024,.008],steps:10});spring(u,v,.027,.005);
     }
   }
 }
 // Copy anchor graphs just once, preserving shared points and removing
 // prior frame caches. The original running gear has its own version clock.
 const cache=new Map();
 function copy(e){
   if(!e)return e;if(cache.has(e))return cache.get(e);
   const c={...e};cache.set(e,c);delete c._v;delete c.v;
   if(e.m)c.m=e.m.map(copy);if(e.l)c.l=e.l.map(copy);return c;
 }
 for(const p of parts)if(p.a){p.a=copy(p.a);p.b=copy(p.b)}
 const {g,nv}=MechParts.geometry112(parts),mesh=new THREE.Mesh(g,M.mesh.material);
 mesh.name='RunningGearDetail';mesh.frustumCulled=false;mesh.receiveShadow=true;
 const extra={...M,mesh,nv,P:parts,ver:-1,fr:-1,scratch117:null};
 m.root.add(mesh);
 mesh.onBeforeRender=(r,s,c)=>MechParts.sync(m,extra,c);
 MechParts.sync(m,extra,null);return extra;
}
