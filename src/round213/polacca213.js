// Polacca V4 • Fulvia 1.6 HF. Millimetres in body builders, metres on the
// articulated suspension. +X points toward the driver, +Z toward the grille.
function poFloor213(pts,u){
 if(u<=-697||u>=3060)return pts.slice(0,2);
 const h=xeLine165(u,[[-697,228],[-510,349],[158,376],[398,339],[583,248],
   [1650,240],[1900,315],[2160,518],[2523,523],[2728,374],[2930,357],[3060,294]]);
 const w=xeLine165(u,[[-697,274],[0,353],[398,263],[741,135],[1650,137],[2160,365],[2683,366],[3060,309]]);
 const a=pts[0],b=pts[1],y=b[1];
 a[1]=h;
 if(u>=-353&&u<=353)b[1]=xeLine165(u,[[-353,y],[-193,368],[193,368],[353,y]]);
 if(u>=1900&&u<=2770)b[1]=xeLine165(u,[[1900,y],[2137,413],[2523,415],[2683,328],[2770,y]]);
 return [a,[w,h-3,u],[w+9,h-10,u],[w+29,b[1]-13,u],b];
}
function poDrive213(out,prims){
 const z=.8854;
 out.drive={f:{x:.157,y:.306,z}};
 out.sub=[{z,hx:.312,y0:.189,y1:.247,zc:1.529}];
 out.front.push('engine','five-speed gearbox','front differential','radiator','sump guard','battery','twin carburettors','transverse leaf spring');
 out.rear.push('beam axle','longitudinal leaf springs');
 for(const s of [-1,1])prims.push({k:'sub',b:[s*.312-.029,s*.312+.029,.189,.247,1.556,.558]});
 prims.push({k:'diff',t:[[-.157,.306,z],[.157,.306,z]],r:.106});
}
// Each spring strip reuses the capped four-sided link buffer. Preserve its
// rectangular section while its endpoints follow the active suspension.
function poLeaf213(put,a,b,p){
 const {sub,norm,cross,madd,mul}=cv3,d=norm(sub(b,a));
 const u=norm(cross([0,1,0],d)),v=cross(d,u);
 const offsets=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>madd(mul(u,p.leaf213*x),v,p.r*y));
 const vertex=(j,q,n)=>{
   const k=offsets[j];put(q[0]+k[0],q[1]+k[1]+(q===a?p.dy:p.endDy),q[2]+k[2],n[0],n[1],n[2]);
 };
 for(const [j,n] of [mul(v,-1),u,v,mul(u,-1)].entries()){
   const k=(j+1)%4;vertex(j,a,n);vertex(k,a,n);vertex(k,b,n);vertex(j,b,n);
 }
 for(const end of [a,b])for(let j=0;j<4;j++)vertex(j,end,end===a?mul(d,-1):d);
}
function poLinks213({i,front,z,q,qn,qb,tube,LBJ,C,along,mix,damper,kpAxis,tc}){
 const t=(name,a,b,r,k=C.arm,n=8)=>tube(a,b,r,k,{po213:name,wheel:i,n,cap:true});
 const stack=(a,b,count,bow,width)=>{
   for(let j=0;j<count;j++){
     const stop=1-j*.138;
     let prev=a;
     for(let k=1;k<=5;k++){
       const f=stop*k/5,q=mix(a,b,f);
       // Small parabolic camber between the axle (or bridge) and eye.
       const height=t=>-j*.0072+bow*4*t*(1-t);
       tube(prev,q,.00325,j%2?C.arm:C.leaf,{po213:front?'transverse leaf':'rear leaf',n:4,wheel:i,leaf213:width/2,cap:true,dy:height(f-stop/5),endDy:height(f)});
       prev=q;
     }
   }
 };
 const bush=(a,b)=>{
   t('silent block',along(a,b,-.023),along(a,b,.023),.026,C.bush);
   t('pivot',along(a,b,-.03),along(a,b,.03),.01,C.up);
 };
 const shock=(a,b)=>{
   damper(a,b,.021);
   t('damper sleeve',b,mix(b,a,.44),.025,C.damp);
   t('damper eye',a,along(a,b,.023),.024,C.up);
 };
 if(front){
   const top=q(.129,.131,-.131*tc),lo=LBJ;
   kpAxis(i,lo,top);
   t('upright',lo,top,.027,C.up);
   t('hub carrier',q(.039,0,0),q(.139,0,0),.045,C.up,12);
   const A=qb(.312,.212,z+.143),B=qb(.312,.212,z-.151);
   const H=qb(.365,.462,z+.101),K=qb(.365,.462,z-.101);
   for(const [a,b,c,lower] of [[A,B,lo,true],[H,K,top,false]]){
     for(const [j,k] of [[a,b],[b,a]]){
       bush(j,k);
       t(lower?'lower wishbone':'upper wishbone',j,c,lower?.023:.018);
       t('pressed arm flange',mix(j,c,.09),mix(j,c,.67),lower?.026:.021);
     }
     t('cross brace',mix(a,c,.52),mix(b,c,.52),.016);
     t('joint gaiter',c,along(c,lower?top:lo,.026),.028,C.bush);
   }
   const pad=mix(mix(H,K,.5),top,.71),end=along(pad,along(pad,lo,-.1),.087);
   t('spring pad',pad,end,.031,C.up);
   t('slipper',along(end,pad,.029),end,.034,C.bush);
   stack(qb(0,.541,z),end,5,.012,.057);
   shock(mix(mix(A,B,.72),lo,.68),qb(.424,.699,z-.118));
   t('anti-roll link',mix(A,lo,.57),qb(.426,.18,z+.108),.012,C.bar);
   return;
 }
 const seat=qn(.192,-.048,0),f=qb(.476,.32,z+.49),rear=qb(.476,.338,z-.509);
 t('stub axle',qn(.043,0,0),qn(.212,0,0),.041,C.axle,12);
 t('spring saddle',seat,qn(.192,.01,0),.037,C.axle);
 stack(seat,f,4,-.028,.053);stack(seat,rear,4,-.029,.053);
 for(const [p,d] of [[f,.49],[rear,-.509]]){
   bush(p,qb(.515,p.p[1],z+d));
   if(p===rear)for(const x of [.447,.505])t('shackle',qb(x,.404,z-.53),qb(x,.338,z-.509),.012);
 }
 for(const l of [-.046,.046]){
   for(const x of [.158,.226])t('U bolt',qn(x,-.095,l),qn(x,.039,l),.005,C.up);
   t('clamping plate',qn(.151,-.084,l),qn(.233,-.084,l),.011,C.axle);
 }
 shock(qn(.227,-.054,.048),qb(.375,.579,z+.108));
 t('rear stabilizer link',qn(.144,.016,-.026),qn(.144,.087,-.087),.011,C.bar);
}
function poBeam213({tube,P,C,m0,m1,z,mix,along}){
 const t=(name,a,b,r,k=C.axle,n=9)=>tube(a,b,r,k,{po213:name,n,cap:true});
 const a=m0.sd>0?m0.e:m1.e,b=m0.sd>0?m1.e:m0.e;
 t('dead axle',a,b,.032,C.axle,14);
 for(const [p,r] of [[a,b],[b,a]])t('axle flange',along(p,r,.006),along(p,r,.086),.038);
 const lug=P('w2',-.23,.047,-.056),end=P('b',-.424,.357,z-.056);
 t('lateral bracket',mix(a,b,.112),lug,.021);
 t('Panhard rod',lug,end,.012,C.arm);
 t('Panhard anchor',end,P('b',-.424,.454,z-.056),.02);
 t('lateral bush',lug,along(lug,end,.04),.021,C.bush);
 for(const s of [-1,1]){
   const p=P('b',s*.414,.343,z-.14);
   t('rear stabilizer arm',p,P(s>0?'w2':'w3',-s*.144,.087,-.087),.009,C.bar);
   t('rear stabilizer',p,P('b',0,.343,z-.14),.009,C.bar);
 }
}
function poSteering213({P,tube,A,C,z}){
 const t=(name,a,b,r,k=C.arm)=>tube(a,b,r,k,{po213:name,n:8,cap:true});
 const bar=(s,x,y,l)=>P('b',s*x,y,z+l);
 for(const s of [-1,1]){
   const end=P('r',s*.28,A.yr,A.zk);
   t('drag link',end,P('r',0,A.yr,A.zk),.012);
   t(s>0?'pitman arm':'idler',end,bar(s,.322,A.yr+.069,-.193),.016);
   t('pivot housing',bar(s,.322,A.yr+.069,-.193),bar(s,.322,A.yr+.163,-.193),s>0?.046:.023,C.up);
   t('stabilizer',bar(s,.426,.18,.108),bar(s,.312,.171,.246),.012,C.bar);
   t('stabilizer clamp',bar(s,.312,.171,.246),bar(s,.312,.209,.246),.019,C.bush);
   t('stabilizer',bar(s,.312,.171,.246),bar(s,0,.171,.246),.012,C.bar);
 }
}
// Restored works chassis 2263. The two rows of cylinders share a single head.
// Its forward-facing timing chest precedes the clutch and front final drive.
function poBay213(B,service,out,tips){
 const prev=[B.tag,B.unit],part=(tag,unit)=>{B.tag=tag;B.unit=unit||'po213.'+tag};
 const {black,rub,wall,steel,zinc,alloy,bright,brass,add,sub,norm,madd,lerp,cross,X,Y,Z,M,box,rod,cap,stud,sweep,lathe,line,band,hose,casting,arc}=mechanicalTools209(B);
 const sides=[-1,1],left=[-1,0,0],down=[0,-1,0],aft=[0,0,-1],F=885.4,R=-1444.6;
 const red=[.576,.018,.009],ox=[.286,.013,.008],blue=[.006,.155,.58],gold=[1,.684,.008],
   loom=[.013,.168,.138],head=[.33,.327,.287],mag=[.203,.216,.229],porcelain=[.79,.77,.702],
   cream=[.636,.49,.27],oxide=[.224,.143,.094],tin=[.417,.406,.367],bakelite=[.218,.046,.019],
   air='induction111',gas='flow111',hot='header111';
 const fast=(p,v,r=5,k=bright)=>{cap(p,r*1.32,1.8,steel,9,v);cap(madd(p,v,1.8),r,4,k,6,v)};
 // U runs toward the exhaust edge. V follows the 45 degree cylinder centreline.
 const c=Math.SQRT1_2,U=[c,-c,0],V=[c,c,0],ang=-Math.PI/4;
 const b=(u,v,z)=>madd(madd([-48,369,z],U,u),V,v);
 const slab=(u,v,z,w,h,l,k)=>box(b(u,v,z),[w,h,l],k,[0,0,ang]);
 const station=[1082,1170,1264,1352],pots=[1126,1308],dist=[33,673,970];
 const port=station.map(z=>b(109,220,z)),throat=station.map(z=>[-207,664,z]);
 const tubes=port.map(([x,y,z],i)=>[[x,y,z],[x+42,y-36,z],[x+60,y-93,z-11],[259-i*18,315,z-43],
   [237-i*21,261,z-84],[i===0||i===3?177:224,227+(i<2?-12:12),988]]);
 const branches=[[0,3],[1,2]].map(([i,j],n)=>[lerp(tubes[i].at(-1),tubes[j].at(-1),.5),
   [177+47*n,207,931],[177+47*n,201,F],[169+47*n,192,734],[151+44*n,187,604],[142,188,486]]);
 const route=[[142,188,486],[122,187,412],[63,183,284],[39,182,193],[39,180,-282],[39,174,-726],
   [22,174,-819],[-46,222,-939],[-99,346,-1162],[-139,413,-1298],[-169,444,R],[-182,438,-1541],
   [-199,416,-1628],[-228,319,-1721],[-264,262,-1794],[-284,253,-1846]];
 const tail=[[-388,255,-2084],[-424,255,-2103],[-445,255,-2134],
   tips?tips[0].map((n,i)=>n*1000+(i===2?140:0)):[-445,255,-2162.6]];
 // Upper seams of the red wheel housings, from bulkhead to radiator panel.
 const wings=[[499,746],[663,781],[832,773],[989,760],[1191,753],[1364,731],[1498,691],[1575,663]];
 if(!service){
   part('crankcase');
   casting(-26,1218,[[191,104,154,23,mag],[208,134,172,27,zinc],[259,139,177,21,head],[286,142,183,25,alloy],[410,132,186,22,mag]]);
   slab(0,88,1217,201,192,367,mag);
   slab(0,163,1217,224,14,372,steel);
   part('cylinder head');
   slab(0,226,1217,228,115,381,head);
   slab(0,286,1217,236,15,397,zinc);
   part('timing chest');
   slab(0,135,1415,195,306,38,zinc);
   lathe(b(0,0,1412),Z,[[0,95,head],[18,99,zinc],[25,78,alloy]],18);
   // The cover has two broad shoulders, a shallow centre valley and a blue
   // diagonal across the radiator end. Build the stripe into the same skin.
   part('cam cover');
   const profile=[[-116,292],[-114,317],[-108,339],[-96,353],[-81,361],[-55,364],
     [-31,361],[-19,352],[-12,344],[12,344],[19,352],[31,361],[55,364],[81,361],
     [96,353],[108,339],[114,317],[116,292],[0,292]];
   const rings=[[1012,.888],[1021,.97],[1034,1],[1246,1],[1333,1],[1400,1],[1414,.962],[1422,.868]].map(([z,r],j)=>
     profile.map(([u,v])=>M(b(u*r,292+(v-292)*r,z-(j===3||j===4?u*.444:0)))));
   B.begin('valve cover',null,true,true);
   for(let l=1;l<rings.length;l++)for(let j=0;j<profile.length;j++){
     const p=rings[l-1],q=rings[l],k=(j+1)%p.length;
     B.quad(p[j],q[j],q[k],p[k],l===4||l<4&&j>=9?blue:gold);
   }
   for(const [i,z] of [[0,1012],[7,1422]]){
     const row=rings[i],mid=M(b(0,313,z));
     for(let j=0;j<row.length;j++){
       const a=row[j],d=row[(j+1)%row.length];
       if(i)B.tri(mid,d,a,gold);else B.tri(mid,a,d,j>=9?blue:gold);
     }
   }
   B.end();
   part('inlet manifold',air);
   for(const z of station){
     line([b(-111,224,z),b(-142,224,z),[-20,650,z],[-49,664,z],[-92,664,z]],29,alloy,12);
     cap([-86,664,z],36,12,zinc,12,left);
   }
   part('twin carburettors',air);
   for(const z of pots){
     casting(-149,z,[[596,37,51,10,steel],[613,52,63,13,mag],[659,49,66,9,head],[692,52,66,11,zinc],[703,49,64,12,head]]);
     for(const t of sides)cap([-92,664,z+t*44],32,115,mag,12,left);
   }
   part('velocity stacks',air);
   for(const p of throat){
     lathe(p,left,[[0,31,zinc],[9,32,steel],[14,25,tin],[58,27,tin],[79,33,tin],[90,39,alloy],[95,40,bright],[97,38,tin],[98,36,black]],18);
   }
   part('distributor');
   lathe(dist,Y,[[-110,34,steel],[-36,43,zinc],[-29,46,steel],[-22,48,bakelite],[18,48,bakelite],[29,41,bakelite]],16);
   part('exhaust manifold',hot);
   for(const path of tubes)line(path,18.5,oxide,10);
   for(const path of branches)line(path,21.5,tin,10);
   part('alternator');
   lathe([-227,432,1317],Z,[[0,49,mag],[18,66,alloy],[83,65,mag],[99,68,alloy],[109,52,zinc],[123,21,steel]],16);
   part('clutch housing');
   lathe([-48,369,931],Z,[[0,103,mag],[36,128,alloy],[72,148,head],[98,152,zinc],[108,149,alloy]],20);
   part('front differential');
   lathe([-157,306,F],X,[[0,48,zinc],[13,57,steel],[34,65,mag],[46,95,alloy],[86,113,zinc],[222,112,head],[265,94,alloy],[279,62,mag],[298,58,steel],[314,48,zinc]],18);
   part('five speed gearbox');
   lathe([-27,332,461],Z,[[0,53,zinc],[37,71,head],[92,94,zinc],[119,100,alloy],[220,105,head],[260,105,alloy],[311,109,zinc],[367,115,alloy],[433,119,head],[487,121,zinc]],16);
   casting(-22,727,[[207,69,155,13,mag],[233,95,174,18,alloy],[332,98,172,17,zinc],[408,85,165,25,head]]);
   part('selector');
   cap([18,395,603],15,423,steel,10,aft);
part('inner wings');
   for(const s of sides){
     const panel=(z,h)=>[[s*398,335,z],[s*404,h-89,z],[s*423,h-16,z],[s*454,h,z],[s*588,h-6,z]].map(M);
     B.begin('apron',null,false,true);
     for(let j=1;j<wings.length;j++){
       const a=panel(...wings[j-1]),d=panel(...wings[j]);
       for(let k=1;k<a.length;k++){
         const quad=[a[k-1],d[k-1],d[k],a[k]];
         B.quad(...(s>0?quad:quad.reverse()),k===1?ox:red);
       }
     }
     B.end();
     box([s*408,709,835],[144,74,295],red);
     cap([s*391,744,767],48,17,wall,16);
     cap([s*391,761,767],38,8,zinc,14);
     cap([s*391,769,767],22,8,rub,12);
     stud([s*391,776,767],9);
   }
   box([0,593,510],[918,409,21],ox);
   box([0,731,532],[529,138,34],wall);
   box([0,483,1587],[1111,374,25],ox);
   box([0,679,1586],[1116,19,59],red);
   part('radiator');
   box([-155,505,1515],[493,309,52],rub);
   casting(-155,1515,[[652,244,39,13,black],[684,245,45,17,wall],[709,240,43,11,rub],[720,223,38,11,wall]]);
   box([-154,356,1514],[481,59,67],black);
   hose([[54,681,1513],[110,681,1504],[136,677,1484],[146,666,1443],[138,653,1399],[91,655,1374],[52,655,1361]],22);
   part('battery');
   box([-244,631,678],[217,206,204],black);
   box([-244,742,678],[225,21,211],rub);
   part('brake reservoir');
   box([-32,668,623],[151,77,80],cream);
   cap([-31,705,623],24,17,black,12);
   part('brake servo');
   cap([226,591,524],81,97,steel,18,Z);
   cap([226,599,602],26,117,mag,10,Z);
   part('front carrier');
   for(const s of sides){
     box([s*312,218,1057],[58,58,990],wall);
     for(const dz of [-151,143]){
       rod([s*312,217,F+dz],[s*365,457,F+dz*.68],30,wall);
       cap([s*365,446,F+dz*.68],30,80,wall,10);
     }
     rod([s*312,218,558],[s*425,231,404],33,wall);
     rod([s*312,218,1552],[s*431,243,1552],32,wall);
     cap([s*426,215,1552],37,67,black,10);
     cap([s*425,205,404],42,94,black,10);
   }
   box([0,221,1552],[842,54,56],wall);
   // The single exhaust passes under a notch in the rear crossmember.
   box([-178,221,408],[486,54,56],wall);
   box([301,221,408],[240,54,56],wall);
   box([123,248,408],[122,44,56],wall);
   box([0,488,F],[759,43,83],wall);
   // Side rails carry an open sump protector. Leave the finned centre visible.
   part('sump guard');
   for(const s of sides){
     box([s*254,147,1348],[58,9,390],zinc);
     box([s*252,179,1577],[64,10,109],alloy,[-.61,0,0]);
     box([s*254,174,1212],[47,56,16],steel);
   }
   box([0,150,1511],[522,10,83],mag);
   part('rear mounts');
   for(const s of sides){
     for(const [z,y] of [[R+490,320],[R-530,405]])box([s*475,y+39,z],[67,109,80],ox);
     cap([s*375,528,R+108],47,81,ox,12);
     box([s*414,392,R-140],[48,112,58],wall);
   }
   part('tank');
   casting(108,-1920,[[277,227,144,42,ox],[309,248,165,27,red],[358,245,161,45,ox]]);
   part('floor rails');
   for(const s of sides)box([s*344,173,-287],[62,25,1331],ox);
   part('centre resonator',gas);
   lathe([39,184,-577],Z,[[0,28,steel],[41,50,wall],[398,50,rub],[433,28,steel]],14);
   part('rear silencer',gas);
   lathe([-337,253,-2095],Z,[[0,63,steel],[8,85,wall],[27,87,black],[237,87,rub],[259,84,wall],[271,59,steel]],18);
   const runs=[];
   for(const [i,ps] of [route,tail].entries()){
     part(i?'outlet bend':'single pipe',gas);line(ps,26,tin,12);
     for(let j=1;j<ps.length;j++){
       const a=[M(ps[j-1]),M(ps[j])];a.r=.026;runs.push(a);
     }
   }
   const ends=[M(tail.at(-1))];
   out.exhaust={ends,tips:ends.map(p=>p.slice()),runs,boxes:[[-.011,.089,.134,.234,-.144,-.577],[-.424,-.25,.166,.34,-1.824,-2.095]],
     branches:[[0,route.length-1,runs.length]],seq:runs.map(v=>[2,...v])};
   [B.tag,B.unit]=prev;
   return {x0:-.314,x1:.331,y0:.191,top:.758,z0:1.481,z1:1.014,axis169:'z',ex:port.map(M),inclination:45,
     clutch:[-.048,.369,.996],gb:{x0:-.157,x1:.157,y0:.193,top:.512,z0:1.034,z1:.461,along:true}};
 }
// Workshop pass. The main drive assembly above also stays in the road mesh.
 part('cam cover');
 for(const s of sides){
   slab(109*s,307,1217,5,6,386,bright);
   for(const z of [1048,1165,1280,1385])fast(b(s*113,315,z),V,5);
   for(const z of [1061,1371])fast(b(55*s,364,z),V,6,wall);
 }
 for(const z of [1024,1409])slab(0,344,z,45,4,7,zinc);
 // Shallow raised script on the outboard shoulder.
 const glyph={P:[6,5,6,4,4],O:[2,5,5,5,2],L:[4,4,4,4,7],A:[2,5,7,5,5],C:[3,4,4,4,3]};
 for(const [i,ch] of [...'POLACCA'].entries())for(const [j,row] of glyph[ch].entries()){
   for(let k=0;k<3;k++)if(row&(4>>k))slab(46+4*j,364,1182-(4*i+k)*4,4.2,3,4.1,blue);
 }
 const round=ps=>[ps[0],...ps.slice(1).flatMap((p,i)=>[lerp(ps[i],p,.26),lerp(ps[i],p,.74)]),ps.at(-1)];
 const wire=(ps,r,k=black,n=7)=>line(round(round(ps)),r,k,n);
 part('plug leads');
 for(const [i,z] of station.entries()){
   const plug=b((i%2?1:-1)*6,347,z);
   const root=[33+31*Math.cos(i*1.57),692,970+31*Math.sin(i*1.57)];
   cap(plug,12,15,black,10,V);cap(madd(plug,V,14),7,14,rub,9,V);
   cap(root,11,21,bakelite,10);cap(madd(root,Y,18),9,17,black,10);
   const lead=madd(plug,V,27);
   wire([madd(root,Y,33),[root[0],750-i*4,root[2]+8],[12+i*6,789-i*2,1016],[79+i*10,789-i*3,1063+i*12],
     [173+i*6,758-i*5,1074+i*59],[208+i*2,717,z-18],madd(lead,V,22),lead],4.5,loom,7);
 }
 cap([33,700,970],11,35,rub,10);
 wire([[33,733,970],[37,759,943],[7,767,902],[-4,751,808],[59,744,717],[96,785,632],[118,802,553],[118,780,553]],5,loom);
 part('ignition coil');
 cap([118,636,553],29,85,wall,16);
 cap([118,701,553],30,9,steel,16);
 cap([118,720,553],18,55,bakelite,12);
 cap([118,774,553],19,6,bright,12);
 cap([118,779,553],8,13,rub,10);
 // Two cast twin-choke Solexes, brass float chamber plugs, accelerator
 // pumps and separate link arms sharing the longitudinal throttle shaft.
 for(const z of pots){
   part('float bowl',air);
   casting(-151,z,[[688,53,68,12,steel],[698,55,69,13,alloy],[703,52,67,11,head],[712,49,62,10,mag]]);
   cap([-153,712,z],25,5,head,16);
   cap([-153,717,z],17,5,alloy,14);cap([-153,722,z],11,6,brass,6);
   for(const s of sides){
     for(const x of [-192,-112])fast([x,712,z+s*51],Y,5);
     cap([-157,712,z+s*42],9,6,zinc,10);
     fast([-157,718,z+s*42],Y,4,brass);
     cap([-98,679,z+s*44],7,31,head);
     fast([-98,710,z+s*44],Y,4);
     cap([-215,659,z+s*44],34,6,steel,14,X);
     fast([-204,681,z+s*23],left,5);
   }
   part('accelerator linkage',air);
   cap([-80,699,z-58],7,116,brass,10,Z);
   rod([-80,699,z-58],[-60,733,z-58],5,zinc);
   rod([-60,733,z-58],[-108,720,z-51],3,steel);
   for(let j=0;j<8;j++)cap([-80,699,z+21+j*3],9,1.6,brass,8,Z);
   part('fuel lines',air);
   cap([-169,676,z-60],9,33,brass,10,aft);
   wire([[-169,676,z-86],[-216,682,z-90],[-237,699,z-57],[-239,703,z+41],[-198,691,z+77],[-164,691,z+77],[-164,684,z+46]],5,black);
   cap([-164,684,z+52],8,22,brass,8,Z);
 }
 cap([-80,699,997],3,391,bright,8,Z);
 hose([[-169,676,1043],[-195,690,1004],[-190,691,930],[-116,667,884],[-55,548,861]],6);
 part('throttle cable');
 wire([[-60,733,1068],[14,733,1057],[85,746,974],[178,739,716],[221,687,542]],4,steel);
 for(const [i,p] of throat.entries()){
   part('mesh screen',air);
   // A convex woven screen, bounded by a rolled annular lip.
   cap(madd(p,left,96),37,3,steel,22,left);
   cap(madd(p,left,99),35,1,black,22,left);
   arc(madd(p,left,100),Y,Z,36.7,1.9,bright,24);
   for(const e of [-1,1])for(let k=-7;k<=7;k++){
     const a=k*4.7,d=Math.sqrt(35*35-a*a);
     const nodes=[];
     for(let j=-3;j<=3;j++){
       const t=d*j/3;
       nodes.push(add(p,[-101-9*(1-(a*a+t*t)/1225)-e*.45,c*(a-e*t),c*(e*a+t)]));
     }
     line(nodes,.62,steel,4);
   }
   part('inlet manifold',air);
   const z=station[i];
   cap([-63,664,z],31,15,steel,12,X);
   for(const x of [-60,-49])cap([x,664,z],32,3,bright,12,X);
   fast([-21,675,z],Y,6);
 }
 part('exhaust manifold',hot);
 for(const [i,p] of port.entries()){
   cap(p,28,13,mag,10,U);band(tubes[i][1],tubes[i][2],.47,9,21,steel);
   for(const s of sides)fast(add(p,[0,0,s*31]),U,6);
 }
 for(const path of branches){
   band(path[0],path[1],.27,18,26,steel);
   band(path[3],path[4],.36,25,24,mag);
 }
 band(route[0],route[1],.37,24,31,alloy,12);
 // Crank pulley, pump, alternator and their continuous front belt.
 const wheels=[[-48,369,1443,62],[-228,432,1443,29],[42,532,1443,39]];
 for(const [x,y,z,r] of wheels){
   part('pulleys');
   lathe([x,y,z],Z,[[-19,r,steel],[-3,r,zinc],[0,r-6,black],[10,r-6,wall],[12,r,mag],[15,r,steel],[16,r*.52,head]],16);
   fast([x,y,z+16],Z,8);
 }
 part('fan belt');
 line([[-244,455,1448],[28,566,1448],[61,561,1448],[76,532,1448],[8,350,1448],[-14,325,1448],[-56,313,1448],
   [-236,408,1448],[-250,424,1448],[-244,455,1448]],5,black,7);
 part('alternator');
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6;cap([-227+64*Math.sin(a),432+64*Math.cos(a),1332],4,77,zinc,6,Z);
 }
 rod([-224,443,1403],[-32,426,1403],11,steel);
 part('crankcase');
 for(let i=-7;i<=7;i++)box([-26+i*14,189,1218],[6,15,287],zinc);
 for(const s of sides)for(const z of [1078,1148,1218,1288,1358])fast([-26+114*s,199,z],down,5);
 fast([-31,180,1132],down,12,brass);
 for(const z of station)slab(99,103,z,12,104,13,zinc);
 part('timing chest');
 for(const i of sides)for(const t of [48,127,210,271])fast(b(i*82,t,1435),Z,6);
 part('clutch housing');
 for(let j=0;j<14;j++){
   const a=j*Math.PI/7,x=Math.sin(a),y=Math.cos(a);
   rod([-48+110*x,369+110*y,943],[-48+148*x,369+148*y,1027],6,zinc);
   fast([-48+147*x,369+147*y,1017],aft,6.5);
 }
 part('five speed gearbox');
 for(const [z,r] of [[528,91],[587,107],[651,112],[733,112],[811,119],[902,126]]){
   cap([-27,332,z],r,11,alloy,16,Z);
   for(let j=0;j<8;j++){
     const a=j*Math.PI/4;
     fast([-27+r*Math.sin(a),332+r*Math.cos(a),z],aft,5);
   }
 }
 for(const s of sides){
   for(let i=0;i<5;i++)box([-22+s*96,257+i*25,724],[13,7,309],alloy);
   for(let j=0;j<4;j++)box([-22+s*97,311,600+j*83],[13,122,8],alloy);
   for(const z of [595,769,903])fast([-22+102*s,308,z],[s,0,0],9);
   part('front differential');
   cap([s*121,306,F],69,16,zinc,16,[s,0,0]);
   cap([s*137,306,F],53,16,alloy,14,[s,0,0]);
   for(let j=0;j<8;j++){
     const a=j*Math.PI/4;
     fast([s*137,306+61*Math.sin(a),F+61*Math.cos(a)],[s,0,0],6);
   }
   part('five speed gearbox');
 }
 fast([-32,207,679],down,10,brass);
 part('selector');
 cap([18,395,401],34,74,black,12,Z);
 for(let i=0;i<6;i++)cap([18,395,406+i*11],38,5,rub,12,Z);
part('inner wings');
 for(const s of sides){
   for(const x of [427,548])line(wings.map(([z,y])=>[s*x,y-(x===427?11:2),z]),6,red);
   for(const [z,y] of wings.slice(1,-1))fast([s*524,y-6,z],Y,5);
   for(let j=0;j<3;j++)box([s*401,514,1084+j*132],[12,330,16],red);
   cap([s*459,687,1519],14,64,black,9);
   hose([[s*281,615,535],[s*337,659,599],[s*379,684,796],[s*385,716,1031],[s*394,707,1320],[s*385,676,1516]],8);
 }
 box([-469,772,1013],[54,3,100],zinc,[0,.1,0]);
 for(let j=0;j<7;j++)box([-469,774,984+10*j],[j===0?40:29,2,2],steel);
 part('radiator');
 for(let k=-29;k<=29;k++)box([-155+8*k,514,1487],[3,275,3],steel);
 for(let k=0;k<14;k++)box([-155,395+18*k,1484],[445,3,4],wall);
 for(const x of [-338,-252,-53,39])box([x,689,1516],[14,64,95],rub);
 lathe([-163,714,1519],Y,[[0,31,steel],[9,28,wall],[13,35,zinc],[18,36,bright],[24,29,alloy]],22);
 box([-163,732,1519],[88,8,24],alloy);stud([-163,737,1519],9,tin);
 box([-28,721,1519],[67,2,27],blue);
 for(const s of sides)stud([-28+s*28,723,1519],3);
 for(const x of [-65,65])cap([x,689,1582],12,4,rub,12);
 const fan=[-211,512,1479];
 cap(fan,31,26,mag,12,aft);
 for(let i=0;i<5;i++){
   const a=i*2*Math.PI/5;
   box([-211+76*Math.cos(a),512+76*Math.sin(a),1462],[114,31,7],rub,[.21,0,a]);
 }
 part('coolant hoses');
 hose([[-363,363,1480],[-377,362,1381],[-349,377,1237],[-243,451,1179],[-71,516,1209]],18);
 hose([[-162,719,1492],[-155,721,1453],[-99,713,1426],[-34,696,1403]],5);
 hose([[275,568,1050],[344,652,1033],[359,704,979],[342,727,863],[289,710,733],[179,686,649],[52,684,651]],15);
 hose([[-51,515,1405],[-114,507,1431],[-201,521,1394],[-338,539,1416]],9);
 part('battery');
 for(const s of sides){
   const x=-244+s*78;
   cap([x,752,609],14,12,zinc,10);fast([x,765,609],Y,6,s>0?red:bright);
   line([[x,763,609],[x-26,765,586],[x-49,738,552],[x-50,621,543]],7,black);
   box([x,643,788],[6,198,7],steel);
 }
 for(let i=0;i<3;i++)box([-244,633+i*34,781],[201,5,6],rub);
 box([-243,753,675],[129,3,149],wall);
 for(let i=0;i<5;i++)cap([-266,754,614+30*i],10,3,black,10);
 box([-198,756,680],[48,3,133],blue);
 box([-179,758,680],[11,2,131],gold);
 for(let j=0;j<10;j++)box([-202,759,627+j*11],[j%2?22:13,2,4],porcelain);
 box([-305,757,678],[10,9,214],black);
 hose([[-327,758,618],[-366,726,711],[-332,659,852],[-256,533,905],[-121,467,933]],9);
 part('brake reservoir');
 for(const s of sides){
   cap([-32+s*53,707,623],8,25,cream,10);
   hose([[-32+s*53,659,661],[14+s*44,615,696],[167+s*17,661,680],[226,619,663+s*23]],5);
 }
 cap([-107,662,625],16,153,cream,9,X);
 part('brake servo');
 cap([226,593,609],83,9,brass,20,Z);
 for(const s of sides){
   line([[226,621,679+s*16],[277,641,681+s*32],[311,581,723+s*36],[361,440,795+s*24]],3,brass);
 }
 wire([[118,780,553],[192,775,589],[261,707,653],[293,656,756]],4);
 // Heater housing, return lines, and the electrical loom along the inner wings.
 part('coolant hoses');
 lathe([0,634,537],Z,[[0,112,wall],[13,117,rub],[35,110,black]],18);
 lathe([-31,703,623],Y,[[0,25,black],[16,26,rub],[21,22,black]],17);
 casting(-38,737,[[440,160,124,32,black],[536,152,124,31,wall],[554,126,121,34,rub]]);
 for(const s of sides){
   const ps=[[55+s*15,668,601],[128+s*21,711,657],[223+s*18,756,754],[301+s*17,755,911],[318+s*19,723,1088],[354+s*20,690,1261],[370+s*14,671,1399],[343+s*17,592,1509],[118+s*20,501,1471]];
   hose(round(ps),12);
   wire([[s*362,693,589],[s*379,742,829],[s*381,742,963],[s*364,701,1014],[s*386,653,1086],[s*385,639,1314],[s*398,602,1510]],6);
 }
 box([493,781,729],[57,29,198],black);
 for(const z of [659,717,774]){
   cap([461,766,z],9,15,steel,10,left);
   wire([[451,776,z],[384,766,z+7],[318,748,z+14],[290,696,z+27],[273,646,z+55]],6);
 }
 cap([-365,553,1376],38,92,steel,12);
 cap([-365,644,1376],40,12,black,12);
 cap([-365,655,1376],22,8,zinc,9);
 wire([[-365,653,1376],[-355,681,1342],[-353,681,1250],[-358,654,1121],[-347,604,1001]],6);
 part('inner wings');
 for(const s of sides){
   casting(408*s,824,[[553,77,196,24,ox],[706,80,191,32,red],[745,73,160,29,red]]);
   lathe([s*391,740,767],Y,[[0,51,ox],[22,49,red],[30,47,wall],[34,38,zinc],[37,27,alloy],[38,20,rub],[43,18,black],[44,9,zinc],[51,8,bright]],20);
   box([s*411,731,991],[151,27,23],red);
   for(const z of [630,991])fast([s*423,745,z],Y,5);
 }
 part('front carrier');
 for(const s of sides){
   for(const z of [404,1552])fast([s*425,210,z],down,13,zinc);
   for(const z of [634,712,1064,1227,1383])fast([s*312,188,z],down,8);
   box([s*311,189,1075],[24,5,836],steel);
   for(const x of [91,162,278])fast([s*x,512,F],Y,9);
   for(const z of [F-142,F+145])rod([s*311,205,z],[s*365,468,z*.9+F*.1],9,steel);
 }
 part('guard detail');
 for(const s of sides)for(const z of [1180,1240,1375,1494])fast([s*254,143,z],down,7);
 part('floor pressing');
 for(const s of sides){
   for(let k=0;k<4;k++)box([s*(214+33*k),175,-284],[11,17,1185-12*k],ox);
   for(const z of [-757,-615,-129,27,172])box([s*269,168,z],[154,9,17],red);
   for(const z of [-712,40,183])cap([s*229,171,z],21,7,ox,16,down);
   for(const z of [-948,-1967])fast([s*468,288,z],down,9,mag);
 }
 part('hard lines');
 for(let i=0;i<3;i++){
   const x=-324-i*13;
   line([[x,394,811],[x,246,542],[x,157,239],[x,153,-876],[x,218,-1053],[x,344,-1322],[x,405,-1486],[x,253,-1797],[57,255,-1846]],i===0?5:3.3,i===2?brass:tin);
 }
 line([[-311,151,-717],[-271,153,-717],[-255,157,-741],[-244,159,-819],[-205,166,-866],[-133,194,-876]],4,brass);
 for(const z of [311,14,-335,-697,-821])box([-336,148,z],[49,6,15],black);
 part('pipe hardware',gas);
 for(const z of [-202,-519])cap([39,184,z],53,11,steel,16,Z);
 for(const z of [-1855,-2062])cap([-337,253,z],89,9,steel,16,Z);
 for(const z of [-640,86]){
   cap([39,185,z],29,13,zinc,14,Z);
   rod([34,153,z],[140,167,z],7,wall);
   fast([144,163,z],down,8);
 }
 for(const s of sides){
   rod([-337+s*68,251,-1976],[-337+s*88,352,-1976],9,rub);
   fast([-337+s*88,337,-1976],down,8);
 }
 [B.tag,B.unit]=prev;
}
