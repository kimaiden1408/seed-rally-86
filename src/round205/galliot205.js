// Galliot V8. C107, longitudinal five litre V8 and three-speed automatic.
// Workshop dimensions use mm, +x left, +z forward. Axles 1323.05 / -1491.95.
// Form the transmission tunnel out of the shell's first strip. Keep the
// original end sections and the outer sill, wheel tub and panel vertices.
function glFloor205(v,u,sd){
 if(u<=-729||u>=3650)return v.slice(0,2);
 const h=xeLine165(u,[[-729,345],[-440,310],[-250,364],[385,550],[553,539],[785,473],[1070,402],[1290,343],[2260,335],[2510,386],[2660,424],[2980,424],[3200,320],[3650,317]]);
 const w=xeLine165(u,[[-729,274],[-250,249],[438,204],[710,157],[916,136],[1220,83],[2240,74],[2640,183],[2990,210],[3320,112],[3650,91]]);
 // Raise the shelf under the rear seat to clear the shaft flanges.
 if(u>=2424&&u<=3090)v[1][1]=xeLine165(u,[[2424,.201],[2540,.312],[2670,.378],[2940,.378],[3090,.231]]);
 const y=v[1][1]*1000,z=v[0][2],pt=(x,b)=>[sd*x*.001,b*.001,z];
 v[0][1]=h*.001;
 return [v[0],pt(w,h-4),pt(w+33,h-35),pt(w+51,y+3),v[1]];
}
function glJoin205(B,a,b,sd,k){
 const face=(...p)=>{if(sd<0)p.reverse();if(p.length===4)B.quad(...p,k);else B.tri(...p,k)};
 if(a.length===b.length){
   for(let j=1;j<a.length;j++)face(a[j-1],b[j-1],b[j],a[j]);
 }else if(a.length===2){
   for(let j=1;j<b.length;j++)face(a[0],b[j-1],b[j]);
   face(a[0],b.at(-1),a[1]);
 }else{
   for(let j=1;j<a.length;j++)face(a[j-1],b[0],a[j]);
   face(a.at(-1),b[0],b[1]);
 }
}
function glDrive205(out,prims){
 const f=1.32305,r=-1.49195,m=[0,.253,-.54];
 out.drive={r:{x:.158,y:.3,z:r,nose:[0,.29,-1.272]}};
 out.prop={r:1,a:[0,.31,.164],b:out.drive.r.nose,ym:m[1],zm:m[2]};
 out.sub=[{z:f,hx:.308,y0:.185,y1:.248,zc:1.234},{z:r,hx:.42,y0:.213,y1:.288,zc:-1.17}];
 for(const s of [-1,1]){
   prims.push({k:'sub',b:[s*.308-.038,s*.308+.038,.185,.248,1.524,1.115]});
   prims.push({k:'sub',t:[[s*.53,.26,-1.116],[s*.206,.253,-1.246]],r:.04});
 }
 prims.push({k:'diff',t:[[-.158,.30,r],[.158,.30,r]],r:.108},
   {k:'diff',t:[[0,.29,r],out.drive.r.nose],r:.07});
 for(const t of [[out.prop.a,m],[m,out.prop.b]])prims.push({k:'prop',t,r:.033});
 out.front.push('engine','gearbox','propshaft','subframe','sump guard','radiator','radiator support','air cleaner','header tank','brake reservoirs');
 out.rear.push('subframe','differential');
}
// Use the same live hub, kingpin and anti-roll links as the driving rig.
// The broad rear arm has two inboard eyes on an oblique pivot axis.
function glLinks205({i,front,z,q,qn,qb,tube,LBJ,C,along,mix,spring,damper,kpAxis,tc,rimR}){
 const t=(name,a,b,r,k=C.arm,n=8)=>tube(a,b,r,k,{gl205:name,wheel:i,n,cap:true});
 const eye=(p,v)=>{t('pivot',along(p,v,-.024),along(p,v,.024),.034,C.bush);t('sleeve',along(p,v,-.029),along(p,v,.029),.014,C.up)};
 const coil=(a,b,r)=>{
   t('spring pan',along(a,b,-.014),a,r+.016,C.arm,12);
   t('upper cup',b,along(b,a,-.022),r+.013,C.bush,12);
   spring(a,b,r,.0085,6.5)
 };
 const shock=(a,b)=>{
   damper(a,b,.022);
   t('boot',b,mix(b,a,.315),.026,C.bush);
   t('damper foot',a,along(a,b,.037),.026,C.up)
 };
 if(front){
   const h=Math.min(.142,rimR-.045),u=q(.125,h,-h*tc),a=qb(.308,.217,z+.174),b=qb(.308,.217,z-.168);
   const c=qb(.411,.445,z+.107),d=qb(.411,.445,z-.102);
   kpAxis(i,LBJ,u);
   t('upright',LBJ,u,.025,C.up);t('spindle',q(.068,0,0),q(.125,0,0),.038,C.up);
   for(const [l,r,p] of [[a,b,LBJ],[c,d,u]]){
     eye(l,r);eye(r,l);
     for(const j of [l,r]){
       const k=mix(j,p,.71);
       t(l===a?'lower arm':'upper arm',j,k,l===a?.032:.021);
       t('ball joint',k,p,l===a?.026:.018)
     }
     t('web',mix(l,p,.7),mix(r,p,.7),.021)
   }
   const foot=mix(LBJ,mix(a,b,.47),.46);
   t('bridge',mix(LBJ,a,.46),mix(LBJ,b,.46),.029);
   coil(foot,qb(.444,.529,z),.064);
   shock(mix(LBJ,b,.53),qb(.429,.635,z-.137));
   return mix(LBJ,a,.26)
 }
 const a=qb(.205,.254,z+.246),b=qb(.531,.26,z+.376),h=qn(.121,-.044,0),j=qn(.169,-.059,-.067);
 eye(a,b);eye(b,a);
 t('bearing',qn(.076,0,0),qn(.16,0,0),.067,C.up,12);
 t('hub web',h,j,.048);t('hub web',j,qn(.135,.019,0),.034);
 for(const [start,end] of [[a,j],[b,h]]){
   const knee=mix(start,end,.56);
   t('semi-trailing arm',start,knee,.04);t('arm flange',knee,end,.048);
   t('pressed edge',mix(start,end,.17),mix(start,end,.9),.042);
 }
 const a1=mix(a,j,.55),b1=mix(b,h,.55),seat=mix(a1,b1,.39);
 t('spring bridge',a1,b1,.036);t('brace',mix(a,j,.72),mix(b,h,.72),.03);
 coil(seat,qb(.445,.498,z+.108),.067);
 t('shock ear',j,qn(.192,-.079,-.104),.029);
 shock(qn(.192,-.079,-.104),qb(.456,.619,z-.13));
 return j
}

function glBay205(B,service,out,tips){
 const prev=[B.tag,B.unit],part=(k,unit)=>{B.tag=k;B.unit=unit||'gl205.'+k};
 const black=[.007,.009,.012],rub=[.018,.021,.026],wall=[.033,.039,.044],steel=[.115,.134,.149],
 zinc=[.248,.263,.282],alloy=[.412,.455,.465],bright=[.694,.7,.68],brass=[.575,.322,.083];
 const {add,sub,norm,madd,lerp,cross}=cv3, X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 const M=p=>p.map(t=>t*.001), box=(p,d,k,r)=>ckBox(B,M(p),M(d),k,r);
 const rod=(p,q,r,k,n=8,closed=true)=>ckCyl(B,M(p),M(q),r*.001,k,n,closed);
 const cap=(p,r,h,k,n,axis=Y)=>rod(p,madd(p,axis,h),r,k,n);
 const stud=(p,r=5,k=bright)=>{cap(p,r*1.36,1.6,steel,8);cap(add(p,[0,1.6,0]),r,4,k,6)};
 // Shared section rings on hose bends, casting shoulders and pressed lips.
 const sweep=(sections,N,close=true)=>{
   let u;
   const rings=sections.map(([p,r,k,v])=>{
     if(!u)u=norm(cross(v,Math.abs(v[1])>.91?X:Y));
     const w=norm(cross(v,u));u=cross(w,v);
     return Array.from({length:N},(_,i)=>{
       const a=i*2*Math.PI/N;return M(madd(madd(p,u,r*Math.cos(a)),w,r*Math.sin(a)));
     })
   });
   B.begin('turned',null,close,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<N;j++){
     const a=rings[i-1],b=rings[i],h=(j+1)%N;
     B.quad(a[j],a[h],b[h],b[j],sections[i][2]);
   }
   if(close)for(let i=1;i<N-1;i++){
     const a=rings[0],b=rings.at(-1);
     B.tri(a[0],a[i+1],a[i],sections[0][2]);B.tri(b[0],b[i],b[i+1],sections.at(-1)[2]);
   }
   B.end()
 };
 const lathe=(p,v,rs,n=12)=>sweep(rs.map(([d,r,k])=>[madd(p,v,d),r,k,v]),n);
 const line=(ps,r,k,n=6)=>sweep(ps.map((p,i)=>[p,r,k,norm(sub(ps[Math.min(ps.length-1,i+1)],ps[Math.max(0,i-1)]))]),n,false);
 const band=(a,b,t,w,r,k=alloy,n=8)=>{
   const p=lerp(a,b,t),v=norm(sub(b,a));rod(madd(p,v,-w*.5),madd(p,v,w*.5),r,k,n,false)
 };
 const hose=(ps,r,k=black,n=8)=>{
   line(ps,r,k,n);
   for(const a of [ps,ps.slice().reverse()])band(a[0],a[1],.45,Math.min(11,r*.81),r+1.6,bright,n);
 };
 // Horizontal, chamfered castings. Steps change width, length and finish.
 const casting=(x,z,rows)=>{
   const rings=rows.map(([y,w,l,r])=>[[-w+r,l],[w-r,l],[w,l-r],[w,-l+r],[w-r,-l],[-w+r,-l],[-w,-l+r],[-w,l-r]].map(([a,b])=>M([a+x,y,z+b])));
   B.begin('casting',null,true,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<8;j++){const a=rings[i-1],b=rings[i],h=(j+1)%8;B.quad(a[j],a[h],b[h],b[j],rows[i][4])}
   for(let i=1;i<7;i++){const a=rings[0],b=rings.at(-1);B.tri(a[0],a[i+1],a[i],rows[0][4]);B.tri(b[0],b[i],b[i+1],rows.at(-1)[4])}
   B.end()
 };

 const arc=(p,u,v,r,d,k,n=20)=>line(Array.from({length:n+1},(_,j)=>madd(madd(p,u,r*Math.cos(j*Math.PI*2/n)),v,r*Math.sin(j*Math.PI*2/n))),d,k,5);

 const sides=[-1,1],aft=[0,0,-1],down=[0,-1,0],F=1323.05,R=-1491.95;
 const paint=[.024,.036,.048],cam=[.044,.053,.061],cast=[.232,.222,.205],oil=[.102,.088,.073],
 tin=[.356,.349,.328],oxide=[.205,.132,.092],rust=[.4,.066,.02],blue=[.014,.103,.216],
 amber=[.85,.397,.112],cream=[.855,.704,.451],pale=[.57,.604,.604];
 const cyl=s=>[1068,1183,1298,1413].map(z=>z+s*12);
 const ports=s=>cyl(s).map(z=>[260*s,522,z]);
 const trunk=s=>[[295*s,457,1460],[308*s,431,1340],[311*s,420,1210],[302*s,397,1084],[264*s,341,986]];
 const feeds=s=>s>0?[[264,341,986],[253,306,936],[215,214,835],[200,189,750],[200,177,433],[194,177,354],[188,177,170]]:
   [[-264,341,986],[-251,307,936],[-209,211,833],[-185,178,759],[-173,166,520],[-148,166,453],[-77,166,395],[82,166,303],[111,166,265],[120,170,170]];
 const pipe=s=>{
   const x=s>0?188:120;
   return [...feeds(s),[x,172,-101],[x,166,-356],[x,166,-641],[x,166,-827],[x+4,161,-924],
     [x+48,157,-1020],[x+98,157,-1140],[x+107,157,-1246],[x+107,157,-1530],[x+125,174,-1626],
     [x+187,212,-1736],[x+252,233,-1798],[x+298,241,-1842]]
 };
 // Each existing 146 mm outlet projects from the valance. Its socket
 // lies 80 mm inboard of the body end.
 const end=s=>{const [x,y,z]=tips[s>0?0:1];return [x*1000,y*1000,z*1000+146+80]};
 const tails=s=>[[s>0?482:417,251,-2170],[s>0?486:415,253,-2240],[s>0?491:413,286,-2306],end(s)];
 const v8=(s,x,y,z)=>[s*(x+y)*Math.SQRT1_2,397+(y-x)*Math.SQRT1_2,z+s*12];
 const vdir=s=>[s*Math.SQRT1_2,Math.SQRT1_2,0];
 const eng=(s,x,h,w,d,l,k)=>box(v8(s,x,h,1241),[w,d,l],k,[0,0,-s*Math.PI/4]);
 const pump=[188,601,1524],alt=[-231,464,1524],dist=[51,669,1504];
 // Pressed D-section air cleaner. Its rounded front surrounds the metering plate.
 const cleaner=()=>{
   const rings=[[746,.89,steel],[758,.96,alloy],[809,.99,zinc],[815,1.015,bright],[821,1.015,alloy],[825,.98,pale],[829,.94,alloy]].map(([y,r,k])=>{
     const pts=[];
     for(let i=0;i<28;i++){
       const a=2*Math.PI*i/28,c=Math.cos(a),s=Math.sin(a);
       pts.push(M([253*r*s*(1-.13*c),y,1216+r*(c>=0?225*c:Math.max(-239,309*c))]))
     }
     return {pts,k}
   });
   B.begin('air cleaner',null,true,true);
   for(let i=0;i<28;i++){
     const j=(i+1)%28;
     for(let a=1;a<rings.length;a++){
       const p=rings[a-1].pts,q=rings[a].pts;
       B.quad(p[i],p[j],q[j],q[i],rings[a].k)
     }
     for(const h of [0,6]){
       const p=rings[h].pts,c=M([0,h?829:746,1216]);
       B.tri(c,p[h?i:j],p[h?j:i],h?pale:zinc)
     }
   }
   B.end()
 };
 if(!service){
   part('crankcase');
   casting(0,1241,[[267,134,274,19,steel],[316,157,277,14,cast],[427,157,277,19,zinc],[492,130,272,24,cast]]);
   part('front sump');
   casting(0,1401,[[181,107,116,21,rub],[198,137,131,26,wall],[262,145,142,19,cam],[273,149,147,17,steel]]);
   box([0,262,1115],[278,25,290],zinc);
   for(const s of sides){
     part('V8 cylinder bank');
     eng(s,0,143,204,181,498,zinc);
     eng(s,0,236,219,14,505,oil);
     eng(s,0,268,219,54,512,alloy);
     part('cam cover');
     eng(s,0,297,217,10,520,steel);
     eng(s,0,325,185,49,510,cam);
     lathe(v8(s,0,323,986),Z,[[0,87,wall],[8,96,cam],[497,96,cam],[510,89,wall]],18);
     eng(s,0,412,80,10,434,wall);
   }
   part('chain chest');
   box([0,472,1511],[247,216,51],zinc);
   part('intake manifold');
   casting(0,1241,[[536,64,176,22,cast],[621,109,206,35,zinc],[663,103,201,22,alloy]]);
   part('air cleaner','induction111');
   cap([0,699,1263],120,61,wall,16);
   cleaner();
   lathe([0,829,1244],Y,[[0,166,zinc],[5,161,bright],[16,151,pale],[18,141,alloy],[19,43,alloy],[14,35,zinc]],28);
   cap([0,842,1244],22,6,bright,12);
   part('intake horn','induction111');
   line([[209,777,1176],[268,777,1206],[313,765,1272],[338,749,1351],[346,735,1456]],61,zinc,14);
   lathe([346,735,1442],Z,[[0,60,steel],[23,67,alloy],[49,69,zinc],[51,64,black]],16);
   part('distributor');
   cap([51,549,1504],53,90,steel,12);cap([51,632,1504],57,38,rust,12);
   part('accessories');
   cap(pump,58,74,zinc,12,Z);cap(alt,69,92,alloy,12,Z);
   cap([196,603,1551],51,120,alloy,12);
   part('cooling shroud');
   lathe([0,499,1716],Z,[[0,237,paint],[130,237,paint]],28);
   cap([0,499,1709],213,10,black,24,Z);
   cap([0,521,1541],55,179,steel,12,Z);
   part('radiator');
   box([0,513,1871],[756,422,58],black);
   box([0,713,1871],[700,56,65],steel);
   lathe([-316,736,1862],X,[[0,38,zinc],[9,44,alloy],[623,44,alloy],[632,38,zinc]],16);
   for(const s of sides){
     box([s*386,512,1871],[41,442,68],paint);
     box([s*153,746,1862],[51,76,106],tin);
     box([s*153,724,1943],[56,16,94],tin);
   }
   box([0,722,1966],[896,32,74],paint);
   part('oil cooler');
   box([0,513,1931],[521,224,38],wall);
   part('header tank');
   lathe([-369,714,1324],Z,[[0,28,amber],[11,47,amber],[34,56,amber],[204,56,amber],[226,44,amber],[237,23,amber]],14);
   cap([-369,764,1435],31,18,tin,10);
   part('servo');
   cap([298,672,708],106,107,wall,16,Z);
   cap([298,672,809],31,145,cast,10,Z);
   box([298,722,881],[76,55,97],cream);
   part('inner wings');
   for(const s of sides){
     box([s*412,516,1312],[24,452,1111],paint);
     // Rolled outer lip, sloped damper housing and inner return.
     const rows=[[709,839,465],[836,834,456],[984,812,452],[1090,784,445],
       [1173,757,421],[1280,749,407],[1482,744,407],[1640,732,420],
       [1772,717,439],[1890,710,455],[1996,705,458]];
     const sections=rows.map(([z,y,x])=>[[400,y-53],[x,y-24],[x+35,y],[566,y+4],[590,y+14],[668,y+10]].map(([a,b])=>M([s*a,b,z])));
     B.begin('pressed apron',null,false,true);
     for(let i=1;i<sections.length;i++)for(let j=1;j<6;j++){
       const p=sections[i-1],q=sections[i],v=[p[j-1],q[j-1],q[j],p[j]];
       B.quad(...(s<0?v.reverse():v),j===4?cam:paint)
     }
     B.end();
     line(rows.map(([z,y])=>[s*588,y+16,z]),8,wall);
     line(rows.map(([z,y,x])=>[s*(x+31),y,z]),5,cam);
     box([s*353,353,1307],[79,88,1170],wall);
     rod([s*304,283,1303],[s*354,391,1303],58,rub,8);
   }
   box([0,587,715],[1276,596,17],paint);
   part('bellhousing');
   lathe([0,386,971],aft,[[0,178,steel],[21,190,alloy],[44,182,zinc],[180,145,cast],[209,134,alloy]],16);
   part('three speed automatic');
   lathe([0,366,785],aft,[[0,132,steel],[45,144,alloy],[68,138,zinc],[283,125,cast],[322,119,zinc],[358,108,alloy]],14);
   casting(0,602,[[181,116,152,20,wall],[199,133,166,14,cam],[236,141,174,14,rub],[249,148,178,15,steel],[316,142,171,18,zinc]]);
   rod([0,355,441],[0,309,181],66,zinc,10);
   cap([0,310,207],60,43,wall,12,aft);
   part('centre support');
   cap([0,253,-516],62,48,wall,12,aft);
   box([0,193,-540],[272,14,64],steel);
   part('final drive');
   lathe([-158,300,R],X,[[0,65,cast],[43,72,zinc],[78,112,cast],[225,112,cast],[271,75,zinc],[316,65,cast]],12);
   lathe([0,290,R+34],Z,[[0,92,oil],[111,73,cast],[142,54,steel],[158,60,steel],[186,60,rub]]);
   box([0,303,R-95],[168,197,40],zinc);
   part('front carrier');
   for(const s of sides){
     box([s*308,217,F],[82,68,412],paint);
     rod([s*302,209,1244],[s*170,193,1209],44,wall,8);
     rod([s*341,243,F],[s*411,452,F],53,paint,8);
   }
   box([0,199,1211],[362,59,90],paint);
   part('rear carrier');
   for(const s of sides){
     line([[s*534,260,R+377],[s*390,252,R+334],[s*205,254,R+246],[s*125,287,R+105],[s*107,329,R-64]],44,paint,8);
     rod([s*532,240,R+376],[s*532,337,R+376],54,wall,10);
   }
   box([0,338,R-82],[289,54,66],wall);
   part('floor rails');
   for(const s of sides){
     box([s*382,195,-91],[61,37,2028],wall);
     box([s*268,198,287],[155,35,69],steel);
   }
   box([0,205,287],[399,38,69],steel);
   part('sump guard');
   box([0,155,1401],[655,11,511],zinc);
   box([0,202,1761],[655,11,231],zinc,[-.403,0,0]);
   part('exhaust manifold','header111');
   for(const s of sides){
     for(const [i,p] of ports(s).entries()){
       const z=p[2],q=[s*304,397+(.156*(z-1084)),z-14];
       line([p,[s*303,499,z],[s*320,470,z-9],q],23,oxide,8)
     }
     line(trunk(s),31,oxide,9);
   }
   const runs=[],ends=[],branches=[];
   for(const s of [1,-1]){
     const start=runs.length;
     for(const [j,path] of [pipe(s),tails(s)].entries()){
       part(j?'tail bend':'twin pipes','flow111');
       line(path,25,j?tin:cast,9);
       for(let i=1;i<path.length;i++){
         const r=[M(path[i-1]),M(path[i])];r.r=.025;runs.push(r)
       }
       if(j)ends.push(M(path.at(-1)))
     }
     branches.push([start,start+pipe(s).length-1,runs.length])
   }
   part('resonator','flow111');
   casting(154,-461,[[134,68,161,22,steel],[153,89,182,25,tin],[194,89,182,25,cast],[211,70,161,21,steel]]);
   part('rear silencer','flow111');
   casting(427,-2001,[[178,91,166,29,steel],[202,123,193,28,tin],[269,123,193,30,zinc],[298,98,165,31,cast]]);
   const boxes=[[.065,.243,.134,.211,-.279,-.643],[.304,.55,.178,.298,-1.808,-2.194]];
   out.exhaust={ends,tips:ends.map(p=>p.slice()),runs,branches,boxes,seq:runs.map(r=>[2,...r])};
   [B.tag,B.unit]=prev;
   return {x0:-.329,x1:.329,y0:.181,top:.852,z0:1.612,z1:.954,axis169:'z',ex:sides.flatMap(s=>ports(s).map(M)),
     gb:{x0:-.19,x1:.19,y0:.181,top:.576,z0:.971,z1:.164,along:true}}
 }
 // SERVICE
 // Inspection layer. The lid, fuel meter and filter tray can be hidden
 // independently of the eight inlet branches in the workshop cutaway.
 const fast=(p,v,r=5,k=bright)=>cap(p,r,5,k,6,v);
 const wheel=(p,r,k,n=18)=>lathe(p,Z,[[0,r*.74,steel],[7,r,k],[11,r,k],[13,r-7,black],[24,r-7,rub],[26,r,k],[30,r,k],[31,r*.48,steel],[37,r*.39,k]],n);
 const seat=(p,v,r,k)=>lathe(p,v,[[0,r*.8,steel],[9,r,k],[16,r,k],[20,r*.89,tin]],14);
 part('air cleaner clips','induction111');
 arc([0,843,1244],X,Z,153,2.1,bright,36);
 arc([0,848,1244],X,Z,119,1.6,zinc,36);
 arc([0,848,1244],X,Z,47,2.1,bright,24);
 stud([0,848,1244],9,steel);
 box([0,856,1244],[35,4,8],bright,[0,.47,0]);
 for(let j=0;j<12;j++){
   const a=j*Math.PI/6,x=Math.sin(a),z=Math.cos(a);
   if(j===3)continue;
   const p=[x*253*(1-.13*z),0,Math.max(-239,z*(z>0?225:309))];
   const at=(d,y,w)=>[p[0]+x*d+z*w,y,1216+p[2]+z*d-x*w];
   box(at(-3,791,0),[21,31,12],steel,[0,a,0]);
   line([at(-6,820,-7),at(7,821,-7),at(10,784,-7),at(9,770,-4),at(9,770,4),at(10,784,7),at(7,821,7),at(-6,820,7)],2,bright,5);
   rod(at(4,803,-14),at(4,803,14),3.6,brass,6);
 }
 part('intake horn','induction111');
 for(let j=0;j<3;j++)arc([346,735,1451+8*j],X,Y,63+j,3,wall);
 arc([346,735,1493],X,Y,66,3,alloy,24);
 part('fuel distributor');
 lathe([0,664,1274],Y,[[0,109,cam],[47,117,zinc],[53,116,tin],[58,93,bright],[61,85,wall],[64,77,brass]],20);
 cap([0,730,1274],12,5,steel,10);
 lathe([0,644,1091],Y,[[0,68,steel],[31,75,cast],[49,74,alloy],[52,59,wall],[67,57,steel],[71,46,zinc]],16);
 box([0,716,1091],[24,10,34],tin);
 for(const s of sides){
   const v=vdir(s);
   part('valve cover hardware');
   for(const e of [-1,1])rod(v8(s,e*93,311,991),v8(s,e*93,311,1494),4.7,steel,8);
   for(const z of [1041,1241,1441]){
     for(const d of [-1,1]){
       const p=v8(s,91*d,304,z);
       cap(p,12,27,cam,9,v);fast(madd(p,v,27),v,7);
     }
   }
   // A single raised oil filler on the right bank.
   if(s<0){
     const p=v8(s,-12,404,1384);
     seat(p,v,39,wall);
     cap(madd(p,v,20),32,7,pale,14,v);box(madd(p,v,29),[45,8,11],zinc,[0,0,Math.PI/4]);
   }
   part('chain chest');
   const nose=v8(s,0,322,1491);
   lathe(nose,Z,[[0,92,steel],[11,95,zinc],[20,90,cam],[26,73,cam],[31,63,wall]],18);
   for(let j=0;j<6;j++){
     const a=j*Math.PI/3;
     fast(add(nose,[77*Math.cos(a),77*Math.sin(a),23]),Z,5,zinc)
   }
   rod([0,464,1521],[s*202,602,1511],60,cast,9);
   for(const [i,z] of cyl(s).entries()){
     part('inlet runner');
     const p=[s*136,620,z],q=[s*101,661,z+5];
     line([[s*11,599,1241+.72*(z-1241)],[s*64,639,z],[s*103,642,z],p,[s*159,587,z]],23,alloy,9);
     band(q,p,.82,15,26,zinc);
     part('injector');
     cap(p,10,52,steel,8);cap(add(p,[0,48,0]),9,14,brass,6);
     const a=.35+.78*i,b=[49*s*Math.sin(a),701,1091+49*Math.cos(a)];
     cap(b,8,21,brass,6);fast(add(b,[0,20,0]),Y,7);
     line([add(b,[0,21,0]),add(b,[0,30,0]),[s*(83+i*9),735-i*3,1101+i*4],
       [s*(104+i*8),729-i*3,z-12],[s*136,706,z],[s*136,682,z]],3.1,tin,5);
     part('ignition leads');
     const c=(i+(s>0?0:4))*Math.PI/4+.3,t=[51+41*Math.cos(c),660,1504+41*Math.sin(c)];
     cap(t,10,28,rust,7);cap(add(t,[0,21,0]),10,21,rub,7);
     const x=(90+i*10)*s;
     line([add(t,[0,42,0]),add(t,[0,55+i*3,0]),[x,724-i*3,1512+i*6],
       [s*(155+9*i),729-i*4,1471],[s*(169+6*i),725-i*4,z+34],
       [s*188,708,z],[s*169,667,z]],4.4,blue,6);
     rod([s*189,706,z],[s*153,628,z],10,rub,7);
     part('exhaust flanges','header111');
     rod([s*244,535,z],[s*276,509,z],32,cast,9);
     for(const e of [-1,1])fast([s*271,511,z+31*e],[s,0,0],5,tin);
   }
   part('engine stay');
   rod([s*98,366,1422],[s*227,411,1518],17,steel,8);
   rod([s*151,352,1215],[s*268,311,1313],32,zinc,6);
   box([s*271,309,1316],[62,27,101],wall);
   part('valve cover hardware');
   part('breather');
   hose([v8(s,0,405,1149),v8(s,0,437,1149),[s*287,744,1110],[s*245,783,1066],[s*197,785,1055]],10);
 }
 part('ignition leads');
 for(const s of sides){
   for(const z of [1317,1450])box([s*184,719,z],[39,11,11],rub,[0,0,-.22*s]);
   line([[s*302,516,1487],[s*335,627,1447],[s*302,714,1356],[s*280,734,1262],[s*222,739,1207],[s*187,699,1108]],6,rub);
 }
 cap(dist,15,39,black,9);
 line([[51,706,1504],[56,741,1506],[141,751,1491],[234,711,1431],[289,686,1301],[309,681,1044],[331,688,999]],5,blue,6);
 cap([331,602,999],31,88,wall,10);
 cap([331,685,999],23,14,rust,10);
 part('accessories');
 lathe([196,716,1551],Y,[[0,51,steel],[9,54,zinc],[15,53,alloy],[19,42,tin],[20,11,steel],[35,9,brass]],16);
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6;
   box([-231+55*Math.cos(a),464+55*Math.sin(a),1581],[21,13,85],steel,[0,0,a]);
 }
 rod([-147,469,1516],[-237,461,1528],24,zinc);
 box([181,541,1512],[44,146,39],steel,[0,0,-.45]);
 part('belt drive');
 const crank=[0,397,1611],water=[0,539,1611];
 cap([0,397,1533],74,88,steel,14,Z);
 for(const [p,r] of [[crank,68],[water,58],[[188,601,1611],57],[[-231,464,1611],37]]){
   wheel(p,r,cam);
   fast(add(p,[0,37,0]),Z,10,zinc);
   for(let i=0;i<4;i++)fast(add(p,[r*.31*Math.cos(1.57*i),r*.31*Math.sin(1.57*i),36]),Z,4)
 }
 for(const ps of [[[-27,334],[-235,429],[-262,451],[-261,481],[-242,498],[-19,592]],
   [[-20,593],[180,655],[214,650],[238,625],[241,585],[217,555],[44,347]],[[-61,372],[-55,554]],[[61,394],[57,542]]]){
   line(ps.map(([x,y])=>[x,y,1629]),6,black,6)
 }
 part('fan blades');
 for(let j=0;j<8;j++){
   const a=j*Math.PI*.25;
   box([101*Math.cos(a),539+101*Math.sin(a),1684],[141,46,7],tin,[.19,0,a+.23])
 }
 lathe([0,539,1641],Z,[[0,48,wall],[24,60,steel],[53,63,tin],[62,57,alloy],[70,22,steel]],16);
 part('cooling shroud');
 arc([0,499,1714],X,Y,231,8,zinc,32);
 lathe([0,499,1734],Z,[[0,240,alloy],[35,240,alloy]],32);
 for(const s of sides)box([s*193,631,1751],[47,25,49],steel,[0,0,-s*.75]);
 for(const s of sides){
   box([s*246,497,1792],[36,402,102],paint);
   box([s*323,722,1870],[31,56,52],wall);
   rod([s*153,774,1818],[s*153,782,1890],11,tin);
   for(const z of [1815,1913,1962])stud([s*153,z<1900?783:732,z],8);
   for(let i=0;i<3;i++)stud([s*(49+142*i),739,1973],6,zinc);
 }
 box([0,745,1951],[68,13,51],steel);
 rod([0,743,1944],[0,767,1944],14,black,10);
 part('oil cooler');
 for(let j=0;j<19;j++)box([0,409+11*j,1952],[509,3.5,9],steel);
 for(const s of sides)box([s*253,508,1951],[14,217,15],zinc);
 part('plumbing');
 hose([[-261,728,1865],[-310,721,1841],[-317,686,1774],[-295,653,1705],[-244,633,1643],[-152,621,1584],[-112,593,1526]],27);
 hose([[302,366,1863],[317,357,1814],[297,346,1704],[217,348,1633],[88,417,1577]],26);
 hose([[-363,714,1551],[-349,699,1619],[-323,725,1788],[-281,751,1851]],8);
 hose([[191,681,1550],[172,665,1641],[202,586,1684],[283,463,1668],[332,456,1432],[334,418,1112]],10);
 for(const s of sides){
   line([[s*324,666,771],[s*362,669,917],[s*374,675,1302],[s*389,631,1731],[s*367,576,1853]],7,black);
   line([[s*313,637,780],[s*354,652,903],[s*369,652,1241],[s*382,616,1766],[s*369,541,1861]],3.5,tin);
 }
 part('header tank');
 for(const s of sides){
   const z=1445+s*68;
   arc([-369,714,z],X,Y,57,5,wall);
   cap([-369,709,1445+107*s],47,8,amber,12,[0,0,s]);
 }
 cap([-369,781,1435],26,6,brass,12);
 box([-369,789,1435],[69,7,12],zinc,[0,.26,0]);
 cap([-370,761,1374],20,18,cream,10);
 part('servo');
 arc([298,672,775],X,Y,108,5,steel,20);
 cap([298,748,881],24,15,black,12);
 for(const z of [851,927])line([[289,678,z],[277,633,z],[316,589,z],[368,523,z],[387,431,z+230]],4,brass);
 part('inner wings');
 box([0,744,723],[458,154,28],paint);
 box([0,826,764],[454,17,71],wall);
 for(const s of sides){
   const x=s*469;
   for(const k of [0,1])line([[s*(515+24*k),747,1504],[s*(515+24*k),753,1431],[s*(515+24*k),755,1275],[s*(521+24*k),769,1182],[s*(527+24*k),801,1067]],5,wall);
   seat([x,748,1193],Y,55,cam);cap([x,768,1193],32,8,zinc,12);
   stud([x,776,1193],10);
   for(const [y,z] of [[839,834],[799,1054],[758,1260],[750,1479],[733,1682],[717,1873]])stud([s*553,y,z],5,steel);
   line([[s*557,845,806],[s*552,818,983],[s*550,774,1140],[s*550,757,1236]],6,steel);
   rod([s*549,757,1229],[s*538,725,1791],7,steel);
   box([s*484,723,1772],[101,37,128],black);
   box([s*484,741,1772],[88,7,119],cam);
   for(let j=0;j<6;j++)box([s*484,746,1730+j*16],[76,5,5],wall);
   line([[s*447,730,1767],[s*413,762,1714],[s*390,746,1611],[s*394,727,1438],[s*400,713,1193],[s*427,774,876],[s*373,816,733]],9,rub);
   line([[s*403,747,1700],[s*401,772,1763],[s*329,772,1838],[s*304,735,1901]],5,black);
   for(const z of [933,982,1031])cap([s*500,801,z],14,43,wall,10);
   rod([s*450,832,803],[s*211,878,758],8,black);
   box([s*159,838,746],[57,9,47],wall);
   for(const x of [141,178])stud([s*x,842,746],5);

 }
 part('steering gear');
 box([338,393,1047],[95,122,126],steel);
 cap([342,318,1062],42,120,cam,12);
 rod([335,411,1022],[367,537,699],17,steel,9);
 rod([343,305,1062],[286,278,1181],16,cast,8);
 // Lower castings, sump fasteners and transmission cooler lines.
 part('front sump');
 for(let i=-3;i<=3;i++)box([i*28,180,1406],[7,10,191],steel);
 fast([94,181,1482],down,12,brass);
 for(const s of sides){
   for(let j=0;j<5;j++)fast([s*140,264,1294+54*j],down,6);
   for(let j=0;j<5;j++)box([s*147,311,1030+98*j],[22,58,8],cast)
 }
 part('bellhousing');
 for(let j=0;j<14;j++){
   const a=j*Math.PI/7,x=Math.cos(a),y=Math.sin(a);
   const p=[x*178,386+y*178,943];
   fast(p,aft,8,steel);
   if(y>-.83)rod([x*183,386+y*183,935],[x*140,366+y*140,766],6,tin,6)
 }
 for(const s of sides){
   part('three speed automatic');
   for(let j=0;j<6;j++)box([s*(133-3*j),337,728-48*j],[14,129,9],zinc);
   for(let j=0;j<4;j++)fast([s*128,191,724-84*j],down,8,zinc);
   box([s*137,227,603],[11,12,308],steel);
   box([s*113,192,601],[15,24,251],wall);
   const v=[s,0,0];
   for(const [z,r] of [[672,53],[506,32]]){
     const p=[s*107,368,z];
     lathe(p,v,[[0,r,steel],[29,r+6,alloy],[36,r+6,tin],[41,r,cast],[43,r-7,zinc],[47,r-13,tin]],14);
     fast(madd(p,v,47),v,8,steel)
   }
   part('selector');
   const p=[s*138,302,622];
   cap(p,19,28,steel,10,v);
   rod([s*166,302,622],[s*166,361,579],9,cast);
   line([[s*166,361,579],[s*171,343,463],[s*133,343,311],[s*78,357,252]],4.5,tin);
   part('plumbing');
   line([[s*141,315,518],[s*166,289,559],[s*166,298,862],[s*192,299,982],[s*184,278,1339],[s*185,264,1590],[s*244,352,1828]],6,tin);
 }
 part('three speed automatic');
 for(let j=0;j<4;j++)box([0,180,500+65*j],[174,7,9],cam);
 fast([73,180,491],down,10,brass);
 part('tail housing');
 lathe([0,350,445],[0,-.168,-.98579],[[0,101,cast],[28,108,zinc],[43,93,alloy],[186,61,zinc],[247,57,cast]],12);
 for(let i=0;i<8;i++){
   const a=i*Math.PI*.25;
   rod([98*Math.cos(a),350+98*Math.sin(a),416],[69*Math.cos(a),322+69*Math.sin(a),249],5,tin,6);
 }
 part('centre support');
 for(const s of sides)fast([s*106,186,-540],down,10);
 part('final drive');
 for(const s of sides){
   cap([s*116,300,R],75,17,steel,14,[s,0,0]);
   for(let j=0;j<8;j++){
     const a=j*Math.PI*.25;
     fast([s*133,300+63*Math.cos(a),R+63*Math.sin(a)],[s,0,0],6)
   }
   for(let j=0;j<4;j++)fast([s*72,223+j*50,R-116],aft,7);
 }
 for(let i=-4;i<=4;i++)box([i*14,294,R-121],[6,146,18],alloy);
 for(const p of [[44,269,R-130],[-29,344,R-130]])fast(p,aft,12,brass);
 for(const [y,z] of [[310,181],[290,-1281]])for(let j=0;j<6;j++){
   const a=j*Math.PI/3;
   fast([49*Math.cos(a),y+49*Math.sin(a),z],z>0?aft:Z,8,tin)
 }
 part('mounts');
 for(const s of sides){
   box([s*355,293,1298],[91,42,146],paint);
   for(const z of [1156,1496])fast([s*304,183,z],down,13,zinc);
   fast([s*532,238,R+376],down,14,zinc);
   rod([s*205,245,R+246],[s*390,244,R+333],24,wall,8);
   for(const z of [-981,-544,233,818])fast([s*383,177,z],down,9,steel);
 }
 part('underfloor');
 for(const s of sides){
   for(let i=0;i<7;i++){
     const z=724-i*224;
     box([s*555,199,z],[264,22,26],wall);
     box([s*554,189,z],[241,3,7],cam);
   }
   for(const x of [266,302,643])box([s*x,197,-122],[19,12,1652],paint);
   for(const z of [812,-948])box([s*638,188,z],[137,21,169],paint);
 }
 for(let i=0;i<3;i++){
   const x=-329+14*i;
   line([[x,392,889],[x,232,685],[x,187,625],[x,185,-964],[x-16,214,-1137],[x-67,264,-1619],[x-34,282,-1859]],4,i===1?brass:tin,6);
 }
 for(const z of [421,-133,-726])box([-315,181,z],[62,12,22],steel);
 part('tank well');
 casting(-51,-2014,[[177,225,210,92,paint],[188,269,245,85,wall],[261,297,269,102,paint]]);
 for(const s of sides)box([-51,177,-2014],[482,14,22],cam,[0,s*.732,0]);
 cap([-51,168,-2014],55,16,paint,12);
 part('sump guard');
 for(let j=-2;j<=2;j++)box([j*93,194,1761],[35,6,155],steel,[-.403,0,0]);
 for(let j=-3;j<=3;j++)box([j*71,146,1410],[27,8,338],steel);
 for(const s of sides){
   box([s*319,174,1401],[12,58,513],alloy);
   for(const z of [1177,1624,1731])fast([s*283,z>1700?176:148,z],down,11,wall);
 }
 part('pipe clamps','flow111');
 for(const s of sides){
   const x=s>0?188:120;
   band(trunk(s).at(-2),trunk(s).at(-1),.89,28,38,tin,10);
   for(const z of [54,-168,-733,-854]){
     cap([x,z>0?174:167,z],29,17,zinc,10,Z);
     fast([x,z>0?146:139,z+9],down,5,steel)
   }
   if(s>0)for(const z of [-339,-585])box([154,155,z],[174,13,19],steel);
   for(const z of [-1881,-2118]){
     if(s>0)box([427,181,z],[197,13,22],steel);
     box([427+s*109,228,z],[15,88,22],steel);
   }
 }
 for(const z of [-168,-733])box([154,147,z],[129,11,14],zinc);
 [B.tag,B.unit]=prev;
}
