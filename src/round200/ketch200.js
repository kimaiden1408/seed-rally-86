// Ketch 30 • SC Group 4, rear flat six with front-facing type 915.
// Body space, mm, +X to the driver's left, +Z forward. Recess the floor
// over the rack and power unit while keeping all shared panel boundaries.
function keFloor200(v,u,side){
 if(u>=505&&u<=1540)return;
 const h=xeLine165(u,[[-827,301],[-620,308],[-330,310],[0,324],[373,290],[505,170],[1540,170],[1693,311],[1790,423],[1899,470],[2272,495],[2451,506],[2645,461],[2880,444],[3100,414],[3180,351],[3210,312]]);
 const w=xeLine165(u,[[-827,381],[0,345],[373,342],[505,476],[1540,491],[1693,191],[1874,194],[2272,218],[2451,369],[2645,408],[2880,443],[3100,464],[3210,495]]);
 v[0][1]=h*.001;
 v[1][0]=side*Math.min(w*.001,Math.abs(v[2][0])-.018);
 v[1][1]=Math.max(v[1][1],(h-12)*.001);
}
function keDrive200(out,prims){
 const z=-.88608;
 out.drive={r:{x:.156,y:.302,z,nose:null}};
 out.sub=[{z:1.38592,hx:.315,y0:.18,y1:.234,zc:null}];
 prims.push({k:'diff',t:[[-.156,.302,z],[.156,.302,z]],r:.106},
            {k:'sub',b:[-.314,.314,.18,.234,1.284,1.211]});
 out.front.push('subframe','torsion bars');
 out.rear.push('gearbox','differential','torsion tube','sump guard');
}

// Both arm assemblies use the actual wheel and body frames. The bar
// anchors stay on the chassis while the ball joints move with the hubs.
function keFront200({i,z,qn,qb,tube,sc,top,LBJ,C,along,mix}){
 const t=(name,a,b,r,k=C.arm,n=8)=>tube(a,b,r,k,{ke200:name,wheel:i,n,cap:true});
 const A=qb(.315,.212,z-.14),B=qb(.315,.212,z+.386),gold=[.46,.305,.114];
 t('torsion tube',A,B,.026);
 for(const [a,b] of [[A,B],[B,A]]){
   t('front bushing',along(a,b,-.027),along(a,b,.036),.04,C.bush);
   t('pivot clamp',along(a,b,-.016),along(a,b,.023),.044);
   t('torsion cap',along(a,b,-.038),along(a,b,-.028),.025,C.up);
   t('adjuster',along(a,b,-.047),along(a,b,-.037),.013,gold,6);
 }
 const a=mix(A,B,.13),b=mix(A,B,.867),root=mix(a,LBJ,.73);
 t('arm',a,LBJ,.03,C.arm,6);
 t('lower pressing',mix(A,B,.064),LBJ,.019,C.arm,6);
 t('diagonal brace',b,root,.012,C.arm,8);
 t('bar socket',mix(a,LBJ,.48),mix(b,root,.816),.022);
 t('outer sleeve',mix(A,B,.942),mix(A,B,.994),.041,gold,10);
 t('ball joint',LBJ,along(LBJ,sc,.039),.034,C.bush);
 t('spindle',qn(.106,0,0),sc,.044,C.up);
 t('strut clamp',sc,along(sc,top,.063),.035,C.damp);
 t('dust tube',along(top,sc,.042),mix(sc,top,.43),.034,C.damp,12);
 t('wiper',mix(sc,top,.426),mix(sc,top,.45),.036,C.bush);
 t('tower washer',along(top,sc,.028),along(top,sc,.036),.046,C.up);
 return mix(a,LBJ,.48);
}
function keRearArm200({i,z,qn,qb,tube,C,along,mix,damper}){
 const t=(name,a,b,r,k=C.up,n=8)=>tube(a,b,r,k,{ke200:name,wheel:i,n,cap:true});
 const a=qb(.238,.27,z+.37),o=qb(.565,.27,z+.47),b=qn(.163,-.016,.074),bearing=qn(.156,0,0);
 const zinc=[.318,.205,.076],edge=[.29,.312,.321],nut=[.563,.554,.497];
 // Aluminium banana arm, curved in plan, with a swept rib and shock lug.
 const bend=mix(a,qn(.233,-.055,.194),.76),foot=qn(.214,-.079,-.105);
 t('inner pivot',qb(.187,.27,z+.366),qb(.281,.27,z+.333),.036,C.bush);
 t('banana arm',a,bend,.038);t('banana arm',bend,b,.05);
 t('casting rib',mix(a,bend,.42),qn(.204,-.052,.041),.021,edge,6);
 t('hub boss',qn(.086,0,0),qn(.191,0,0),.072,C.up,12);
 t('shock web',b,foot,.041);t('shock web',bearing,foot,.042);
 t('shock eye',qn(.181,-.079,-.105),qn(.247,-.079,-.105),.026,C.bush);
 t('pin',qn(.238,-.079,-.105),qn(.257,-.079,-.105),.013,nut,6);
 const top=qb(.46,.751,-.992);
 damper(foot,top,.026);
 t('rear damper',along(foot,top,.019),mix(foot,top,.56),.027,C.damp,12);
 t('dust cover',mix(foot,top,.546),along(top,foot,.048),.031,C.damp,12);
 t('seal',mix(foot,top,.54),mix(foot,top,.56),.033,C.bush);
 t('upper bush',top,along(top,foot,.046),.032,C.bush);
 // Thin spring blade on the outer face of the arm and four-bolt cover.
 const plate=qn(.144,-.008,.058);
 for(const j of [-1,0,1])t('spring plate',qb(.565,.27+.02*j,z+.47),qn(.144,-.008+.02*j,.058),.014,zinc,5);
 t('spring boss',qb(.51,.27,z+.47),qb(.578,.27,z+.47),.054,C.bush,12);
 t('cover',qb(.571,.27,z+.47),qb(.585,.27,z+.47),.064,C.arm,8);
 t('end cap',qb(.585,.27,z+.47),qb(.603,.27,z+.47),.04,edge,12);
 for(const j of [-1,1])for(const k of [-1,1]){
   const at=x=>qb(x,.27+.044*j,z+.47+.043*k);
   t('cover ear',o,at(.58),.018,C.arm);
   t('cover bolt',at(.581),at(.598),.01,nut,6);
   const bolt=x=>qn(x,-.009+.019*j,.097+.038*k);
   t('camber bolt',bolt(.185),bolt(.121),.011,nut,6);
 }
 return mix(plate,bend,.43);
}

function keBay200(B,service,out,tips){
 const prev=[B.tag,B.unit],part=(k,unit)=>{B.tag=k;B.unit=unit||'ke200.'+k};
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
 const sides=[-1,1],aft=[0,0,-1],down=[0,-1,0],F=1385.92,R=-886.08;
 const gasket=[.026,.029,.032],carbon=[.064,.071,.081],mag=[.272,.258,.22],
 al=[.408,.395,.355],cast=[.182,.179,.161],bronze=[.395,.219,.121],heat=[.227,.147,.11],tin=[.337,.322,.278],
 ochre=[.72,.461,.129],rust=[.302,.047,.018],satin=[.121,.135,.15];
 const fan=[0,563,-1470],crank=[0,342,-1528],snout=[0,746,-1376];
 const cylinders=s=>[0,1,2].map(i=>-1165-119*i+15*s);
 const ports=s=>cylinders(s).map(z=>[s*244,252,z]);
 const header=(s,p,j)=>{
   const [x,,z]=p,t=s*[181,286,356][j],u=[-1058,-1033,-1101][j];
   // Each primary turns toward the flywheel before curling back beneath
   // the bank. The upper run clears the three lower pipes.
   const a=s*[218,266,337][j];
   return [p,[x,231,z],[x,217,z+14],[a,213,z+38],[a,213,u-30],
      [a,212,u-12],[(a+t)*.5,199,u],[t,183,u-12],[t,181,u-34],
      [t,181,-1441],[t,185,-1465],[s*(242+j*49),196,-1510],[s*(278+j*20),217,-1548]];
 };
 const merge=s=>[[298*s,218,-1548],[s*314,237,-1572],[s*316,250,-1599],[s*291,255,-1631],[s*254,255,-1649]];
 const tail=[[335,259,-1707],[389,259,-1707],[436,251,-1687],[513,244,-1643],[566,244,-1640],[597,244,-1661],[597,244,-1699]];
 const fanPoint=(a,r,z)=>[r*Math.cos(a),563+r*Math.sin(a),z];
 const flat=(a,b,r,k,n=8)=>rod(a,b,r,k,n,false);
 if(!service){
   part('engine surround');
   box([0,604,-1071],[911,365,23],wall);
   box([0,472,-1624],[945,22,147],gasket);
   for(const s of sides){
     box([s*467,570,-1360],[37,262,586],carbon);
     box([s*471,709,-1227],[38,51,305],wall);
     box([s*401,451,-1339],[134,17,543],gasket);
     lathe([460*s,453,-992],Y,[[0,76,steel],[83,71,steel],[255,57,steel],[293,62,zinc],[299,36,rub]],10);
   }
   part('crankcase');
   casting(0,-1292,[[177,77,160,17,cast],[203,95,217,18,mag],[303,114,234,27,cast],[407,109,231,21,mag],[466,85,192,26,cast]]);
   cap([0,179,-1291],67,9,steel,12,down);
   for(const s of sides){
     const p=[s,0,0],z=-1284+15*s;
     part('cylinder bank');
     for(const zz of cylinders(s))cap([s*91,342,zz],62,129,cast,9,p);
     casting(s*265,z,[[241,71,165,18,mag],[282,84,177,16,cast],[410,84,177,12,mag],[461,69,170,14,cast]]);
     box([s*347,310,z],[26,104,362],zinc);
     for(const j of [-1,1])box([s*296,253,z+j*78],[74,23,136],mag);
     box([s*336,416,z],[39,58,355],al);
     part('chain case');
     casting(s*156,-1491,[[284,109,37,14,cast],[390,135,39,21,zinc],[466,101,38,18,mag]]);
     part('throttle bodies','induction111');
     for(const zz of cylinders(s))line([[s*258,435,zz],[s*258,527,zz],[s*253,644,zz]],34,mag,8);
   }
   part('cooling shroud');
   casting(0,-1281,[[439,226,182,42,carbon],[490,221,184,46,satin],[559,131,173,47,carbon],[603,91,121,37,wall]]);
   lathe(fan,aft,[[-88,108,wall],[0,126,carbon],[13,132,mag],[97,132,zinc],[102,129,alloy]],24);
   lathe([0,563,-1572],aft,[[0,121,black],[2,121,black]],32);
   lathe([0,563,-1573],aft,[[0,56,mag],[16,54,al],[23,44,steel],[32,42,mag],[37,23,brass]],16);
   lathe(crank,aft,[[0,68,cast],[55,68,wall],[63,72,steel],[80,71,rub],[85,74,steel]],16);
   for(const s of sides)rod([s*69,342,-1601],[s*40,566,-1601],6,rub,5);
   part('fan wheel');
   const polar=(a,r,z)=>M(fanPoint(a,r,z));
   for(let j=0;j<11;j++){
     const a=2*Math.PI*j/11;
     const blade=(u,v)=>polar(a+.083*u+.34*v+.048*u*v,48+69*u,-1575-17*v-.9*u+5*Math.sin(v*Math.PI));
     B.begin('fan vane',null,false,true);
     for(let i=0;i<3;i++){
       const u=i/3,t=(i+1)/3;
       B.quad(blade(u,0),blade(u,.56),blade(t,.56),blade(t,0),mag);
       B.quad(blade(u,.56),blade(u,1),blade(t,1),blade(t,.56),al);
     }
     B.end();
     flat(fanPoint(a+.34,48,-1592),fanPoint(a+.471,117,-1593),1.5,bright,4);
   }
   part('intake housing','induction111');
   // Two long filter beds and a rounded transverse lid over the MFI stacks.
   for(const s of sides){
     const x=s*249,z=-1284+s*15;
     casting(x,z,[[607,61,159,38,gasket],[639,73,182,42,wall],[661,76,184,43,carbon],[681,75,183,45,carbon]]);
     // The oblong filter covers rise into a single pressed centre bridge.
     // Rounded shoulders share their lower lip with the filter bed.
     const rings=[[679,78,188,44],[689,80,188,48],[708,75,184,49],[724,62,165,49],[732,45,136,35]];
     const shape=rings.map(([y,w,h,r])=>Array.from({length:24},(_,i)=>{
       const j=Math.floor(i/6),a=.5*Math.PI*(j+(i%6)/5);
       return M([x+(j===0||j===3?1:-1)*(w-r)+Math.cos(a)*r,y,z-(j<2?1:-1)*(h-r)-Math.sin(a)*r]);
     }));
     B.begin('filter lid',null,false,true);
     for(let i=0;i<24;i++){
       const h=(i+1)%24;
       for(let j=1;j<shape.length;j++){
         const a=shape[j-1],b=shape[j];
         B.quad(a[i],a[h],b[h],b[i],j===1?steel:carbon);
       }
       B.tri(shape.at(-1)[i],shape.at(-1)[h],M([x,736,z]),carbon);
     }
     B.end();
   }
   // Oval sections along the shoulders tie both lids into the round mouth.
   const bridge=[[-294,686,26,64],[-264,699,41,103],[-205,711,46,126],[-139,717,59,83],[-79,723,77,60],[0,725,86,63],[79,723,77,60],[139,717,59,83],[205,711,46,126],[264,699,41,103],[294,686,26,64]];
   const row=bridge.map(([x,y,r,h])=>Array.from({length:20},(_,j)=>M([x,y+r*Math.cos(Math.PI*j/10),-1292+x*.035+h*Math.sin(Math.PI*j/10)])));
   B.begin('air bridge',null,false,true);
   for(let i=1;i<row.length;i++)for(let j=0;j<20;j++){
     const a=row[i-1],b=row[i],h=(j+1)%20;
     B.quad(a[j],a[h],b[h],b[j],carbon);
   }
   B.end();
   lathe(snout,aft,[[-119,91,carbon],[-7,98,carbon],[0,101,steel],[8,98,wall],[18,91,carbon],[31,63,satin],[40,54,carbon]],18);
   line([[0,746,-1416],[0,746,-1431],[9,743,-1450],[23,737,-1464],[35,729,-1477]],43,carbon,22);
   lathe([35,729,-1477],norm([12,-8,-13]),[[-1,41,black],[1,41,black]],22);
   part('dry sump tank');
   casting(-398,-1392,[[456,47,78,19,wall],[607,47,81,19,steel],[633,36,61,19,carbon]]);
   rod([-398,604,-1392],[-393,692,-1441],28,steel,10);
   rod([-393,687,-1438],[-392,706,-1449],39,zinc,12);
   part('ignition');
   lathe([269,452,-1511],Y,[[0,32,zinc],[44,37,alloy],[50,49,rust],[88,47,rust],[94,43,rust]],10);
   // The crank flange meets the flared clutch cover. The differential
   // centre is exactly at the rear axle, ahead of all six cylinders.
   part('bellhousing');
   lathe([0,342,-1064],Z,[[0,153,mag],[17,155,al],[25,142,cast],[97,125,mag],[122,107,mag]],14);
   part('final drive');
   lathe([-156,302,R],X,[[0,55,steel],[21,56,steel],[38,66,mag],[48,110,cast],[83,126,mag],[230,123,mag],[272,102,zinc],[282,61,steel],[312,55,steel]],14);
   part('five speed');
   lathe([0,313,-831],Z,[[0,110,mag],[57,121,cast],[78,113,mag],[85,122,al],[98,109,mag],[267,103,mag],[274,112,al],[284,99,cast],[354,88,mag],[394,56,mag],[425,39,cast]],12);
   cap([0,333,-420],17,166,steel,7,Z);
   part('mounts');
   for(const s of sides){
     line([[0,204,-564],[s*128,204,-564],[s*168,227,-564],[s*241,227,-564]],21,steel,6);
     line([[0,440,-1633],[s*192,446,-1633],[s*333,507,-1633],[s*437,521,-1633]],19,wall,6);
   }
   part('torsion carrier');
   for(const s of sides)rod([s*62,270,-416.08],[s*561,270,-416.08],41,carbon,9);
   line([[-76,270,-416.08],[-55,254,-398],[-24,251,-383],[24,251,-383],[55,254,-398],[76,270,-416.08]],32,carbon,10);
   part('front crossmember');
   box([0,207,F-139],[647,50,72],zinc);
   for(const s of sides){
     box([s*315,253,F-141],[73,101,79],carbon);
     box([s*315,261,F+386],[70,102,71],carbon);
   }
   part('floor rails');
   for(const s of sides){
     box([s*397,167,367],[31,12,1157],carbon);
     box([s*462,167,367],[21,9,1157],wall);
   }
   part('sump guard');
   box([0,151,-1277],[265,6,624],steel);
   box([0,176,-902],[265,6,136],steel,[-.365,0,0]);
   part('front guard');
   box([0,156,F+68],[477,8,450],steel);
   box([0,189,F+362],[477,8,154],steel,[-.427,0,0]);
   part('primaries','header111');
   for(const s of sides){
     ports(s).forEach((p,j)=>line(header(s,p,j),20,heat,7));
     line(merge(s),34,bronze,9);
   }
   part('silencer','flow111');
   lathe([-343,259,-1707],X,[[0,76,cast],[15,85,mag],[668,85,mag],[686,76,cast]],16);
   part('tail bend','flow111');
   line(tail,32,heat,10);
   const runs=tail.slice(1).map((p,i)=>{const r=[M(tail[i]),M(p)];r.r=.032;return r});
   out.exhaust={ends:[M(tail.at(-1))],tips,runs,boxes:[],seq:runs.map(r=>[2,...r])};
   out.rear.push('engine','towers','cooling fan','mechanical injection','dry sump tank');
   [B.tag,B.unit]=prev;
   return {x0:-.365,x1:.365,y0:.17,top:.847,z0:-1.047,z1:-1.613,axis169:'z',ex:sides.flatMap(s=>ports(s).map(M)),
     gb:{x0:-.156,x1:.156,y0:.176,top:.497,z0:-.406,z1:-1.064,along:true}};
 }
 // Inspection mesh. The split pulley sits in front of eleven swept
 // aluminium vanes. Keep a gap from the ID plate to the closed deck.
 part('fan pulley');
 arc([0,563,-1574],X,Y,125,5,al,36);
 arc([0,563,-1594],X,Y,47,3,alloy,24);
 lathe([0,563,-1604],aft,[[0,39,bronze],[5,41,brass],[9,38,tin],[11,33,brass],[12,17,steel],[16,14,al]],24);
 cap([0,563,-1619],12,8,alloy,6,aft);
 cap([0,563,-1627],6,3,steel,10,aft);
 for(let i=0;i<8;i++)cap(fanPoint(i*Math.PI/4,27,-1615),3.7,1.5,wall,8,aft);
 for(const d of [17,78])band(fan,[0,563,-1572],d/102,9,134,steel,32);
 for(let i=0;i<10;i++){
   const a=1.17+i*.08;
   box(fanPoint(a+.04,133,-1518),[11,2,40],ochre,[0,0,a-Math.PI/2]);
   for(const z of [-1504,-1514,-1519,-1524,-1531])box(fanPoint(a+.04,134.5,z),[8,1,1.5],bronze,[0,0,a-Math.PI/2]);
 }
 for(const s of sides){
   const a=fanPoint(1.57+s*1.02,128,-1537);
   rod(a,add(a,[s*82,-28,78]),8,mag);
   cap(a,9,12,bright,6,aft);
   flat([s*69,342,-1596],[s*40,566,-1596],6,rub,6);
 }
 cap([0,342,-1613],39,4,carbon,18,aft);
 cap([0,342,-1617],20,8,mag,6,aft);
 part('air filter clips','induction111');
 arc([0,746,-1384],X,Y,98,3.5,zinc,28);
 arc([0,746,-1391],X,Y,89,3,wall,28);
 const lip=[35,729,-1477],normal=norm([12,-8,-13]);
 arc(lip,norm(cross(normal,Y)),norm(cross(normal,cross(normal,Y))),43,2,zinc,22);
 for(const s of sides){
   box([s*102,743,-1383],[29,23,7],steel);
   cap([s*104,743,-1386],6,9,bronze,6,aft);
   const x=s*249,z=-1284+15*s;
   for(const y of [646,662])casting(x,z,[[y,78,186,42,wall],[y+4,78,186,42,y===646?satin:steel]]);
   for(const [dx,dz] of [[-79,-90],[-79,79],[79,-90],[79,79],[13,-187]]){
     const u=x+dx,v=z+dz;
     line([[u-6,663,v-6],[u-11,649,v-9],[u+2,631,v-10],[u+10,639,v-9],[u+7,664,v-6]],2,bright);
     rod([u-11,663,v-5],[u+11,663,v-5],3.8,al);
   }
 }
 part('injection pump','induction111');
 casting(106,-1161,[[506,57,72,9,cast],[598,61,77,16,mag],[621,58,73,9,zinc]]);
 for(let j=0;j<6;j++){
   const x=76+13*j;
   cap([x,621,-1186],6,15,brass,6);
   const s=j<3?1:-1,z=cylinders(s)[j%3];
   line([[x,636,-1186],[x,649,-1172],[s*129,636,-1118-j*5],[s*180,584,-1141],[s*191,557,z],[s*227,503,z]],2.8,al,5);
 }
 for(const s of sides){
   part('individual throttle','induction111');
   for(const z of cylinders(s)){
     const x=258*s;
     lathe([x,457,z],Y,[[0,41,al],[10,43,zinc],[15,36,mag],[30,36,mag],[36,42,brass],[44,42,cast],[51,36,al],[94,36,al],[98,44,mag],[107,46,zinc],[120,36,satin],[146,40,wall],[153,43,wall]],10);
     for(const k of sides)stud([x+32*k,466,z+25],5);
     rod([x,514,z],[s*308,514,z],8,brass,6);
     cap([s*308,514,z],6,6,bright,6,[s,0,0]);
     rod([s*300,514,z],[s*300,539,z-15],5,al,6);
     rod([s*227,503,z],[s*247,479,z],7,brass,6);
   }
   rod([s*300,539,-1115],[s*300,539,-1450],4,al);
   rod([s*300,539,-1450],[s*300,602,-1465],4.5,bright);
   cap([s*300,602,-1465],8,8,brass,6,aft);
   line([[s*300,602,-1465],[s*247,593,-1456],[s*184,576,-1447],[0,573,-1445]],6,alloy);
   part('cam covers');
   for(const y of [310,415]){
     const x=s*(y===310?360:356);
     for(let j=0;j<4;j++)box([x,y+(j-1.5)*(y===310?22:12),-1284+s*15],[9,5,342],al);
     for(let j=0;j<5;j++){
       const z=-1449+82*j+15*s;
       box([x,y,z],[8,y===310?99:52,6],al);
       for(const k of sides)cap([x,y+k*(y===310?42:22),z],6,9,mag,6,[s,0,0]);
     }
   }
   for(const z of cylinders(s)){
     box([s*305,238,z],[81,9,91],tin);
     for(const h of sides){
       box([s*325,232,z+h*38],[38,6,6],cast);
       cap([s*338,232,z+h*38],6,6,al,6,down);
     }
   }
   part('cylinder fins');
   for(const z of cylinders(s)){
     for(let j=0;j<9;j++)flat([s*(107+12*j),342,z],[s*(111+12*j),342,z],71,j===0?steel:mag,12);
     for(const j of sides)rod([s*84,251,z+21*j],[s*229,261,z+21*j],9,al);
   }
   part('chain case');
   lathe([s*197,385,-1528],aft,[[0,64,mag],[7,61,al],[12,48,tin],[15,44,mag]],14);
   for(let j=0;j<6;j++){
     const a=j*Math.PI/3;
     cap([s*197+54*Math.cos(a),385+54*Math.sin(a),-1537],6,5,bright,6,aft);
   }
   part('rocker oil lines');
   hose([[s*47,449,-1493],[s*95,494,-1539],[s*192,496,-1552],[s*236,469,-1545],[s*296,456,-1451]],7,steel);
   for(const z of [-1153,-1287,-1401])stud([s*295,461,z],5);
 }
 part('ignition');
 // One lead to each plug, the seventh from the coil. The outer bank
 // runs across the back of the shroud, clear of the belt.
 const coilA=[154,602,-1499],coilB=[129,674,-1551];
 rod(coilA,coilB,26,carbon,14);band(coilA,coilB,.47,16,28,al,12);
 cap(coilB,18,14,black,12,norm(sub(coilB,coilA)));
 hose([[130,683,-1557],[155,672,-1577],[178,619,-1591],[186,561,-1580],[262,584,-1541],[269,553,-1511]],4,rub);
 for(let j=0;j<6;j++){
   const a=j*Math.PI/3,x=269+33*Math.cos(a),z=-1511+33*Math.sin(a),s=j<3?1:-1;
   const t=cylinders(s)[j%3],y=572+6*j;
   cap([x,537,z],10,20,rust);
   cap([x,555,z],9,21,rub);
   const path=s>0?[[300,y+12,-1481],[329,y,-1388]]:[[203,y,-1513],[145,y+26,-1396],[58,y+35,-1332],[-96,y+31,-1304],[-194,y-17,-1349]];
   line([[x,572,z],[x,y+18,z-11],...path,[s*340,531,t-19],[s*325,487,t],[s*315,458,t]],4.4,black,6);
   cap([s*315,455,t],13,22,rub);
 }
 part('dry sump tank');
 cap([-392,703,-1447],34,6,al,16,norm([0,19,-11]));
 box([-392,709,-1451],[54,9,10],bright,[-.53,0,0]);
 hose([[-388,619,-1341],[-405,659,-1302],[-392,674,-1152],[-293,628,-1101],[-114,578,-1114]],13,rub);
 hose([[-397,491,-1370],[-411,365,-1240],[-394,302,-1106],[-244,236,-1061],[-95,236,-1150]],13,wall);
 part('external oil lines');
 for(let j=0;j<2;j++){
   const x=-542-23*j;
   const ps=[[-400,521+j*34,-1441],[-447,489,-1382],[-454,399,-1074],[-446,357,-756],[-461,292,-536],[x,202,-381],[x,195,1004],[-503,236,1099],[-445,366,1278]];
   hose(ps,9,bronze);
   for(const u of [.07,.38,.69,.96])band(ps[5],ps[6],u,24,11,steel);
 }
 part('engine surround');
 for(const s of sides){
   hose([[s*424,657,-1104],[s*435,645,-1254],[s*438,576,-1424],[s*444,553,-1560],[s*426,532,-1626]],7,black);
   for(const z of [-1238,-1334,-1512])rod([s*429,518,z],[s*447,594,z+9],6,steel);
   line([[s*454,715,-1111],[s*463,698,-1318],[s*460,609,-1651],[s*403,587,-1723],[0,588,-1723]],10,rub,8);
   box([s*448,673,-1200],[13,95,218],steel);
   for(let i=0;i<5;i++)stud([s*463,701,-1111-i*40],5);
   lathe([s*460,743,-992],Y,[[0,52,steel],[10,48,zinc],[17,24,wall],[22,14,al]],12);
   stud([s*460,765,-992],10);
   rod([s*413,518,-1633],[s*413,582,-1633],37,wall,10);
   cap([s*413,582,-1633],31,7,al,10);
   stud([s*413,589,-1633],10);
 }
 casting(399,-1283,[[510,41,90,9,gasket],[627,38,87,8,steel],[635,36,85,6,zinc]]);
 for(let j=0;j<10;j++)box([357,574,-1351+15*j],[8,91,6],al);
 for(let j=0;j<3;j++)hose([[397,528,-1321+33*j],[378,495,-1341+25*j],[345,498,-1438],[304,518,-1482]],4,j===1?rust:black,5);
 part('sump plate');
 arc([0,169,-1291],X,Z,60,3.5,tin);
 for(let j=0;j<6;j++){
   const a=Math.PI*j/3;
   cap([51*Math.cos(a),172,-1291+51*Math.sin(a)],6,8,alloy,6,down);
 }
 cap([0,171,-1291],13,9,brass,6,down);
 for(const s of sides){
   box([s*8,183,-1449],[13,12,137],al);
   for(const z of [-1117,-1183,-1408,-1480])cap([s*64,182,z],7,9,steel,6,down);
 }
 part('bellhousing');
 const circle=(a,r,z)=>[Math.cos(a)*r,342+Math.sin(a)*r,z];
 for(let j=0;j<16;j++){
   const a=j*Math.PI/8;
   flat(circle(a,151,-1042),circle(a,110,-944),5,al,5);
   if(j%2===0)cap(circle(a,146,-1049),8,12,bright,6,Z);
 }
 lathe([-104,451,-1041],Z,[[0,43,cast],[25,46,al],[36,39,black],[183,39,wall],[193,34,steel]],10);
 cap([-139,436,-993],23,81,zinc,10,Z);
 part('final drive');
 for(const s of sides){
   const axis=[s,0,0],pt=(x,r,a)=>[x*s,302+r*Math.cos(a),R+r*Math.sin(a)];
   for(const r of [67,94,109])arc(pt(116,0,0),Y,Z,r,4,al,24);
   for(let j=0;j<20;j++){
     const a=Math.PI*j*.1;
     rod(pt(128,55,a),pt(116,110,a),4,al,5);
     rod(pt(115,109,a),pt(104,111,a),4,mag,5);
     if(j%2===0)cap(pt(115,109,a),7,11,alloy,6,axis);
   }
   cap(pt(135,0,0),62,8,steel,16,axis);
   cap(pt(144,0,0),58,10,cast,16,axis);
   for(let j=0;j<6;j++)cap(pt(154,49,Math.PI*j/3),5.5,7,al,6,axis);
 }
 part('five speed');
 for(let j=0;j<14;j++){
   const a=Math.PI*j/7;
   const at=(r,z)=>[r*Math.sin(a),313+r*Math.cos(a),z];
   line([at(113,-729),at(112,-714),at(106,-570),at(109,-562)],4.8,al,5);
   for(const z of [-750,-559])cap(at(z===-750?115:105,z),7,11,bright,6,Z);
 }
 for(const z of [-733,-684,-630,-570,-526,-465]){
   const r=z<-690?116:z<-554?111:z<-510?103:97;
   arc([0,313,z],X,Y,r,4,mag,16);
 }
 box([0,206,-676],[96,14,103],mag);
 for(const s of sides)for(const z of [-714,-637])cap([s*36,201,z],7,7,al,6,down);
 cap([0,181,-869],13,11,mag,6,down);
 part('selector');
 cap([0,333,-409],23,36,rub,12,Z);
 for(let j=0;j<5;j++)cap([0,333,-401+6*j],27,3,wall,12,Z);
 hose([[41,312,-446],[76,289,-462],[109,286,-541],[133,293,-661],[118,259,-794],[124,251,-908]],5,black);
 part('mounts');
 for(const s of sides){
   rod([s*219,204,-564],[s*219,244,-564],34,rub,10);
   cap([s*219,205,-564],28,6,zinc,10,down);
   cap([s*219,200,-564],10,10,mag,6,down);
   rod([s*237,270,-416],[s*235,270,-542],33,wall,9);
   rod([s*221,231,-550],[s*232,270,-536],23,wall,8);
 }
 part('front crossmember');
 for(const s of sides){
   for(let i=0;i<4;i++)box([s*(97+i*48),182,F-139],[8,12,78],alloy);
   cap([s*277,185,F-139],12,13,mag,6,down);
 }
 part('floor rails');
 for(const s of sides)for(let j=0;j<4;j++){
   box([s*(86+j*67),170,383],[29,12,1044],carbon);
   box([s*(86+j*67),164,383],[15,3,978],wall);
 }
 for(const [label,w,z,l] of [['sump guard',132,-1277,312],['front guard',238,F+68,225]]){
   part(label);
   const y=z<0?151:156;
   for(const s of sides){
     box([s*(w-4),y+12,z],[8,24,2*l],zinc);
     for(const v of [-1,-.5,0,.5,1])cap([s*(w-18),y-2,z+v*(l-20)],7,6,alloy,6,down);
     for(const a of [.25,.53])box([s*w*a,y-5,z],[13,5,1.77*l],mag);
   }
 }
 for(const s of sides){
   part('collector','header111');
   ports(s).forEach((p,i)=>{
     const ps=header(s,p,i);
     cap(p,36,12,mag,10,down);
     for(const h of sides)cap(add(p,[s*h*26,-11,h*14]),6,9,al,6,down);
     for(const t of [.08,.87])band(ps[8],ps[9],t,6,21.8,bronze);
   });
   const ps=merge(s);
   band(ps[0],ps[1],.72,10,39,al,12);
   band(ps[1],ps[2],.47,10,42,mag,12);
   for(const h of sides)cap([s*317+h*39,235,-1566],6,24,alloy,6,aft);
   part('silencer straps','flow111');
   for(const [x,w,k] of [[330,9,al],[319,5,steel],[171,26,steel],[158,3,alloy],[184,3,alloy]])rod([s*x-w/2,259,-1707],[s*x+w/2,259,-1707],87,k,24,false);
   box([s*171,339,-1678],[34,30,42],mag);
   rod([s*171,340,-1679],[s*171,433,-1633],12,steel);
   stud([s*171,355,-1678],8);
 }
 band(tail[0],tail[1],.36,12,35,bronze,12);
 [B.tag,B.unit]=prev;
}
