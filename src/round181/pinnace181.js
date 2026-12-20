// Build 181 • Pinnace 20, FNO 33T tarmac car.
// Coordinates in millimetres, +X to vehicle left and +Z towards the nose.
// The large assemblies deform with the body. Finer hardware shares the
// workshop detail mesh, including damage when a panel opens on stage.
function piBay181(B,service){
 const prev=[B.tag,B.unit],part=k=>{B.tag=k;B.unit='pi181.'+k};
 const black=[.007,.009,.012],rub=[.018,.021,.026],wall=[.033,.039,.044],steel=[.115,.134,.149],
 zinc=[.248,.263,.282],alloy=[.412,.455,.465],bright=[.694,.7,.68],brass=[.575,.322,.083],
 blue=[.009,.129,.478],edge=[.015,.212,.654],navy=[.006,.031,.112],green=[.043,.211,.139],
 red=[.64,.024,.009],orange=[.86,.068,.015],ivory=[.69,.632,.454],ceramic=[.592,.588,.55];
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

 const shell=[.584,.635,.635],lip=[.757,.778,.74],well=[.298,.359,.363],shadow=[.161,.204,.209],seam=[.098,.109,.118];
 const burgundy=[.263,.008,.006],heat=[.224,.089,.033],cast=[.189,.166,.152],gasket=[.021,.024,.027],sides=[-1,1];
 const pots=[1050,1147,1244,1341],timingZ=1456,fire=[235,365,955],towerZ=1287;
 const bolts=(x,z,y,w,l,r=5)=>{for(const s of sides)for(const t of sides)stud([x+s*w,y,z+t*l],r)};
 const plate=(ps,ref,k)=>{B.begin('pressing',M(ref),false);B.quad(...ps.map(M),k);B.end()};
 const arc=(p,u,v,r,d,k,n=20)=>line(Array.from({length:n+1},(_,j)=>madd(madd(p,u,r*Math.cos(j*Math.PI*2/n)),v,r*Math.sin(j*Math.PI*2/n))),d,k,5);
 const badge=(x,y,z,w,h,k,ink,rows=3)=>{
   box([x,y,z],[w,1.8,h],k);
   for(let j=0;j<rows;j++)box([x,y+1.2,z+h*((j+.5)/rows-.5)*.73],[w*(j===0?.52:.81),.7,h*.29/rows],ink);
 };
 const strut=s=>[s*386,781,towerZ],brace=s=>[s*365,803,towerZ];
 const pulley=(x,y,r)=>lathe([x,y,timingZ],Z,[[0,r,black],[22,r,black],[24,r*.97,steel],[27,r*.85,burgundy],[28,r*.65,red],[30,r*.39,burgundy],[35,r*.27,steel],[40,r*.23,black]],service?28:16);
 // Radius section across the aft face of the alloy fuel tank.
 const tank=[[-445,-1553],[-393,-1564],[-333,-1564],[-300,-1558],[-270,-1520],[-209,-1468],[-142,-1438],[-75,-1421],[0,-1414],[75,-1421],[142,-1438],[209,-1468],[270,-1520],[300,-1558],[333,-1564],[393,-1564],[445,-1553]];
 const crown=(x,z,y,w,l)=>casting(x,z,[[y,w,l,13,well],[y+9,w-2,l-2,13,shell],[y+13,w-8,l-8,10,lip]]);
 if(!service){
   part('inner wings');
   box([0,555,831],[1168,496,28],well);
   box([0,807,844],[1172,66,37],shell);
   box([0,835,860],[888,10,14],rub);
   for(const s of sides){
     // Backset front strut towers, welded rails and return on the slam panel.
     box([s*360,496,1314],[12,558,909],well);
     box([s*479,778,1259],[245,10,816],shell);
     box([s*590,790,1266],[31,25,802],shell);
     box([s*471,750,1731],[245,18,128],shell);
     box([s*474,764,1668],[239,25,13],well);
     box([s*606,761,1328],[34,46,898],well);
     box([s*459,704,1787],[223,95,15],well);
     box([s*340,495,1723],[39,477,140],well);
     box([s*274,274,1252],[164,25,810],shadow);
     box([s*285,302,1259],[70,37,857],well);
     casting(s*318,towerZ,[[559,38,145,24,well],[722,38,131,29,well],[755,38,107,27,shell],[779,30,73,21,shell]]);
     casting(s*390,towerZ,[[769,91,107,40,shell],[777,83,98,30,shell],[781,77,90,29,shell]]);
     cap(strut(s),55,5,black,16);
     cap([s*386,786,towerZ],30,5,steel,14);
     cap([s*386,791,towerZ],15,9,black,10);
     rod([s*386,791,towerZ],brace(s),14,zinc,8);
   }
   part('strut brace');
   rod(brace(1),brace(-1),13,alloy,12);
   part('radiator support');
   box([0,735,1797],[1139,35,59],shell);
   box([0,750,1761],[684,13,26],lip);
   box([0,513,1684],[601,358,44],black);
   casting(0,1681,[[678,297,32,12,black],[697,298,38,15,gasket],[728,270,36,15,rub]]);
   cap([0,727,1681],32,15,alloy,16);
   for(const s of sides)box([s*308,527,1681],[27,399,72],rub);
   part('BDG crankcase');
   casting(0,1199,[[232,104,199,23,steel],[271,134,235,33,zinc],[319,136,236,34,steel],[325,113,216,18,black],[584,102,212,17,rub]]);
   for(const s of sides)rod([s*95,395,1181],[s*273,326,1181],27,steel,6);
   part('16 valve head');
   casting(0,1199,[[549,116,228,13,steel],[574,136,241,17,zinc],[623,136,241,16,alloy],[632,141,245,12,black],[664,137,240,11,rub]]);
   for(const s of sides){
     casting(s*72,1199,[[655,66,244,9,black],[680,66,244,13,gasket],[710,60,242,17,rub],[723,50,236,16,gasket]]);
     rod([s*64,674,967],[s*64,674,1455],46,black,12);
   }
   box([0,686,1199],[75,23,471],rub);
   for(const z of pots){
     cap([0,698,z],23,10,burgundy,12);cap([0,708,z],20,6,red,12);cap([0,714,z],10,23,red,10);
   }
   cap([86,723,1368],35,8,steel,16);cap([86,731,1368],33,6,bright,16);
   part('belt drive');
   for(const s of sides)rod([s*64,674,1443],[s*64,674,1478],52,black,16);
   box([0,717,1451],[124,11,42],rub);
   box([0,668,1439],[200,85,40],black);
   const hub=[0,401,1456];
   cap(hub,65,37,steel,16,Z);
   part('injection');
   for(const z of pots)rod([-101,600,z],[-228,638,z],25,zinc,10);
   box([-172,626,1196],[22,68,389],alloy);
   casting(-255,1197,[[541,49,186,31,black],[563,59,200,27,black],[681,59,200,27,rub],[703,50,193,26,gasket]]);
   for(const x of [-304,-206])box([x,700,1197],[9,7,352],burgundy);
   part('exhaust primaries');
   for(let j=0;j<4;j++){
     const z=pots[j];
     line([[111,590,z],[168,589,z],[211+j*17,547,z-10],[222+j*15,487,z-52],[209+j*16,419,1030+j*16],[221+j*9,373,971]],20,cast,9);
   }
   rod([235,374,994],fire,39,steel,10);
   box([232,588,870],[207,322,15],heat);
   part('pedal box reservoirs');
   for(const x of [175,239,303]){
     cap([x,714,911],24,61,ivory,12);cap([x,775,911],26,18,black,12);
   }
   part('boot pan');
   box([0,376,-1620],[1126,20,464],shell);
   box([0,590,-1852],[1146,405,16],well);
   box([0,789,-1850],[1150,14,22],shell);
   box([0,498,-1381],[985,22,152],well);
   for(const s of sides){
     box([s*566,596,-1651],[21,412,393],well);
     box([s*589,797,-1652],[54,12,372],shell);
     box([s*506,563,-1475],[97,349,50],shell);
     box([s*511,722,-1511],[117,15,39],shell);
     box([s*448,639,-1145],[83,329,102],well);
   }
   part('arched tank');
   const T=(i,j)=>M([tank[i][0],j<2?493:786,j===1||j===2?tank[i][1]:-1167]);
   B.begin('tank',null,true,true);
   for(let i=1;i<tank.length;i++)for(let j=0;j<4;j++){
     const l=(j+1)%4;
     B.quad(T(i-1,l),T(i,l),T(i,j),T(i-1,j),[rub,gasket,rub,black][j]);
   }
   const b=tank.length-1;
   B.quad(T(0,3),T(0,2),T(0,1),T(0,0),rub);
   B.quad(T(b,0),T(b,1),T(b,2),T(b,3),rub);B.end();
   // Pressed, perforated vertical web below the tank.
   for(let j=1;j<tank.length;j++){
     const [x,z]=tank[j-1],[a,c]=tank[j];
     plate([[x,386,z-4],[a,386,c-4],[a,499,c-4],[x,499,z-4]],[0,443,-1090],shell);
   }
   part('boot oil vessel');
   box([-391,401,-1693],[202,24,192],black);
   lathe([-391,412,-1693],Y,[[0,76,black],[14,85,rub],[223,85,black],[228,78,steel],[320,78,rub],[329,72,black]],16);
   cap([-391,741,-1693],25,19,zinc,10);
   part('fuel system');
   box([387,416,-1691],[245,36,181],black);
   box([387,489,-1608],[240,135,15],rub);
   for(const x of [340,423])rod([x,478,-1628],[x,478,-1751],30,steel,10);
   part('wheel recess');
   casting(0,-1675,[[384,91,76,30,steel],[414,78,66,26,well],[439,64,57,19,lip]]);
 }else{
   part('timing sprockets');
   for(const s of sides){
     const x=64*s;
     pulley(x,674,48);
     cap([x,674,1495],11,7,steel,6,Z);
     for(let i=0;i<6;i++){
       const a=i*Math.PI/3;
       cap([x+29*Math.cos(a),674+29*Math.sin(a),1484],5,2,black,8,Z);
     }
     line([[x,723,1469],[s*94,714,1469],[s*113,685,1469],[s*113,656,1469],[s*61,390,1469],[s*43,354,1469]],5,black,8);
     box([s*89,529,1468],[8,258,22],rub,[0,0,-s*.197]);
     lathe([s*106,479,1442],Z,[[0,24,steel],[38,24,black],[42,19,zinc],[46,9,steel]],12);
   }
   box([0,725,1467],[133,7,26],black);
   for(let j=-10;j<=10;j++)box([j*6,729,1467],[2,2,24],wall);
   lathe([0,401,1493],Z,[[0,47,black],[4,47,steel],[8,25,black],[11,14,alloy]],16);
   part('cam carrier');
   const lead=[-143,667,995];
   cap([-143,610,995],37,51,black,14);
   cap([-143,661,995],34,13,burgundy,14);
   for(const s of sides){
     for(const z of [981,1096,1192,1290,1413]){
       cap([s*118,690,z],11,36,rub,10);stud([s*118,726,z],6);
     }
     for(const z of [1034,1260,1404])stud([s*35,723,z],5);
     for(const z of pots)box([s*119,520,z],[9,99,13],wall);
     for(const y of [586,598,610,622])box([s*132,y,1199],[12,4,449],steel);
   }
   for(const [j,z] of pots.entries()){
     const q=-139+j*13;
     const path=[[0,733,z],[-9,748,z],[-33,756,z-6],[-77-j*7,752,z-37],[q,737,1043+j*10],[q,716,1002],[q,677,995]];
     line(path,4.8,black,8);
     cap([0,733,z],7,7,rub,8);
     cap([q,663,995],7,20,red,8);
   }
   // Raised BDG identification plate. Local lettering runs along the cam cover.
   box([82,725,1172],[33,4,135],alloy);
   box([82,728,1172],[28,3,130],burgundy);
   for(const z of [1114,1230])stud([82,730,z],3,zinc);
   const glyphs=['110101110101110','110101101101110','111100101101111'];
   for(const [n,g] of glyphs.entries())for(let r=0;r<5;r++){
     for(let j=0;j<3;j++)if(g[r*3+j]==='1'){
       let k=j;while(k<2&&g[r*3+k+1]==='1')k++;
       box([91-r*4.5,731,1134+n*31+(k+j)*3.5],[4.52,3,7*(k-j+1)],bright);
       j=k;
     }
   }
   badge(-56,726,1386,65,45,black,alloy,4);
   arc([86,737,1368],X,Z,31,1.8,alloy);
   part('slide throttle linkage');
   const runner=(x,z)=>[x,621-(x+155)*.314,z];
   rod([-150,703,990],[-150,703,1400],5,bright,8);
   for(const [i,z] of pots.entries()){
     rod(runner(-108,z),runner(-129,z),33,steel,12);
     rod(runner(-132,z),runner(-161,z),29,alloy,14);
     rod(runner(-171,z),runner(-206,z),30,steel,12);
     for(const x of [-156,-192]){
       const p=runner(x,z);
       box(p,[9,67,65],zinc,[0,0,-.26]);
       for(const a of sides)stud([x,p[1]+33,z+24*a],4);
     }
     rod([-149,652,z],[-143,690,z+8],9,brass);
     lathe([-143,690,z+8],Y,[[0,8,steel],[7,10,zinc],[15,9,brass],[20,5,black]],8);
     line([[-143,708,z+8],[-154,726,z],[-180-i*4,718,z-24],[-191+i*6,695,1043],[-168,645,999]],2.8,steel);
   }
   for(const z of [1010,1144,1295,1387]){
     cap([-166,654,z],6,48,steel);
     rod([-150,703,z-6],[-150,703,z+6],10,alloy);
     rod([-150,703,z],[-171,676,z],4,bright);
   }
   for(let j=0;j<10;j++)rod([-150,703,1170+j*5],[-150,703,1173+j*5],8,steel,8,false);
   for(const x of [-304,-206]){
     const band=[[x,542,1012],[x,555,998],[x,677,998],[x,699,1018],[x,705,1043],[x,705,1351],[x,698,1377],[x,676,1394],[x,558,1394],[x,543,1374]];
     line(band,5.7,red,7);
   }
   for(const z of [1037,1350]){
     box([-255,706,z],[106,7,13],black);
     box([-253,710,z],[42,5,15],zinc);
     for(const x of [-298,-212])stud([x,708,z],3);
   }
   part('front accessories');
   // Alternator on the induction side. Pulley shares the crank pulley plane.
   lathe([-186,411,1358],Z,[[0,48,wall],[10,56,zinc],[25,54,steel],[92,54,steel],[98,56,zinc],[109,47,alloy],[115,21,steel],[135,21,black],[143,12,alloy]],14);
   for(let j=0;j<12;j++){
     const a=j*Math.PI/6,x=-186+55*Math.cos(a),y=411+55*Math.sin(a);
     rod([x,y,1374],[x,y,1458],4,zinc,5);
   }
   rod([-103,448,1417],[-171,458,1421],11,zinc,7);
   rod([-120,326,1405],[-186,373,1405],12,steel,7);
   line([[-11,449,1487],[-190,432,1487],[-207,411,1487],[-190,390,1487],[-11,355,1487]],4,black,7);
   hose([[-186,412,1358],[-198,429,1312],[-217,407,1154],[-206,377,981],[-148,372,902]],5,rub,7);
   part('dry sump plumbing');
   for(const z of [1228,1280]){
     cap([128,306,z],14,28,steel,8,X);
     cap([156,306,z],12,20,blue,6,X);
     cap([176,306,z],13,12,red,6,X);
     const dy=z===1280?30:0;
     hose([[184,306,z],[210+dy,302,z-12],[221+dy,291,z-46],[221+dy,291,1072],[195+dy,260,894],[174+dy,234,743]],9,gasket);
   }
   part('transmission hardware');
   // und39Join makes the three main casings between z=957 and z=657.
   const run=norm([0,-1,-3]);
   const base=[0,310,957];
   lathe(base,run,[[0,151,alloy],[9,154,alloy],[16,151,zinc]],18);
   for(let j=0;j<12;j++){
     const a=j*Math.PI/6,x=141*Math.cos(a),y=134*Math.sin(a);
     cap([x,310+y,957-y/3],6,23,steel,6,run);
   }
   for(const s of sides)for(const y of [-32,0,32]){
     rod([s*95,278+y,866-y/3],[s*95,245+y,760-y/3],6,zinc,6);
   }
   rod([-133,342,1031],[-143,329,938],35,steel,10);
   rod([-143,329,938],[-131,315,892],36,zinc,9);
   rod([-158,375,1003],[-158,362,945],17,rub,8);
   part('cooling');
   for(let j=0;j<31;j++)box([0,368+j*10,1659],[568,3,6],wall);
   for(const x of [-221,-197,-167,-142,142,167,197,221])box([x,729,1681],[9,5,51],wall);
   for(const x of [-108,104])badge(x,731,1681,25,48,green,bright,5);
   cap([0,740,1681],28,6,bright,18);cap([0,746,1681],16,3,black,16);
   box([4,752,1682],[43,7,13],red,[0,.31,0]);
   const outlet=[[149,636,1410],[181,650,1442],[189,663,1559],[190,666,1639]];
   hose(outlet,22,black,12);band(outlet[1],outlet[2],.09,12,23,alloy,12);
   hose([[-203,407,1657],[-203,408,1609],[-151,412,1560],[-114,415,1420]],19);
   const fan=[0,508,1655];
   arc(fan,X,Y,135,7,black,28);
   rod(fan,[0,508,1581],46,gasket,14);
   for(let i=0;i<8;i++){
     const a=i*Math.PI/4;
     box([81*Math.sin(a),508+81*Math.cos(a),1631],[41,90,11],rub,[0,.11,-a]);
   }
   // Earth lead and positive coil feed terminate on the same inner wing.
   part('coil and return lines');
   lathe([-302,481,1503],Y,[[0,31,black],[99,31,black],[107,30,steel],[121,23,rub],[146,14,black]],12);
   line([[-302,628,1503],[-328,646,1488],[-333,666,1273],[-329,699,986],[-182,693,958],[-145,672,988]],5,red);
   cap([-302,623,1503],11,14,red);
   hose([[-261,504,1681],[-289,488,1572],[-265,341,1370],[-131,314,1368]],10,steel);
   lathe([-265,529,1591],Y,[[0,42,rub],[97,42,gasket],[104,41,zinc],[114,29,black],[135,24,steel]],12);
   for(let i=0;i<6;i++)stud([-265+32*Math.sin(i*Math.PI/3),633,1591+32*Math.cos(i*Math.PI/3)],4);
   hose([[0,739,1691],[-68,736,1724],[-208,704,1735],[-273,687,1673],[-268,657,1591]],5,rub);
   part('bulkhead heatshield');
   for(let j=0;j<5;j++){
     const x=137+j*46;
     box([x,590,882],[2,311,4],brass);
     for(const y of [455,724])cap([x,y,882],5,4,bright,6,Z);
   }
   for(const x of [175,239,303]){
     cap([x,706,911],10,14,brass);
     cap([x,724,911],24.6,22,[.41,.267,.077],12);
     cap([x,776,911],27,4,steel,12);
     hose([[x,720,911],[x,689,908],[x,641,872],[x,620,844]],4);
     box([x,758,935],[31,12,2],bright);
   }
   line([[-388,785,1276],[-443,787,1263],[-488,790,1218],[-488,790,969],[-445,791,890],[66,780,881],[135,749,884],[158,678,876]],5,blue,7);
   for(const s of sides){
     part('strut hardware');
     const x=s*386;
     for(let j=0;j<3;j++)stud([x+62*Math.cos(j*2*Math.PI/3),781,towerZ+62*Math.sin(j*2*Math.PI/3)],6);
     rod([x,789,towerZ],[x,803,towerZ],10,alloy,8);
     rod([x-15*s,803,towerZ],[x-44*s,803,towerZ],16,zinc,9);
     rod([x-47*s,803,towerZ],[x-55*s,803,towerZ],14,steel,6);
     for(const u of [-1,1])rod([x,792,towerZ+u*39],[x-24*s,802,towerZ],6,steel,7);
     for(const z of [958,1048,1137,1464,1559])cap([s*555,783,z],3,2,zinc,6);
     part('headlamp backs');
     lathe([s*453,605,1810],[0,0,-1],[[0,86,black],[28,84,rub],[82,58,black],[96,30,wall],[113,24,rub]],14);
     line([[s*453,605,1696],[s*431,579,1652],[s*384,519,1636],[s*363,480,1574]],6,black);
   }
   part('inner wing returns');
   for(const s of sides){
     line([[s*323,773,865],[s*354,781,902],[s*359,784,1102],[s*321,781,1209],[s*320,781,1350],[s*361,784,1475],[s*361,784,1657],[s*324,755,1711]],4,lip,6);
     line([[s*567,789,881],[s*569,789,953],[s*571,787,1602],[s*567,777,1664],[s*546,762,1700]],4,lip,6);
     for(const z of [1014,1532])box([s*497,784,z],[140,3,7],shell);
     for(const z of [944,1030,1141,1446,1558,1622]){
       cap([s*373,783,z],3,2,well,6);
       cap([s*573,787,z],4,3,steel,6);
     }
     // The inner wings drop down to the headlamp panel.
     plate([[s*360,784,1652],[s*574,784,1652],[s*574,759,1715],[s*361,759,1715]],[s*446,601,1630],shell);
     line([[s*376,759,1756],[s*479,759,1756],[s*566,759,1741]],3,lip,6);
     for(const x of [350,491,558])stud([s*x,759,1765],4,steel);
     rod([s*377,743,1795],[s*393,753,1805],9,black,8);
   }
   part('nose plates');
   for(const x of [-278,-175,-44,44,176,277]){
     cap([x,753,1803],x===44||x===-44?13:5,2,black,10);
   }
   for(const x of [-401,391])badge(x,754,1793,97,39,black,alloy,4);
   cap([0,754,1793],18,2,steel,12);cap([0,756,1793],13,2,black,12);
   part('boot pressing');
   // Rolled seal across the top of the rear panel and into the side gutters.
   box([0,776,-1873],[1109,31,48],shell);
   box([0,717,-1879],[1088,116,12],well);
   line([[-548,793,-1620],[-548,793,-1764],[-533,793,-1803],[-501,793,-1832],[-453,793,-1841],[453,793,-1841],[501,793,-1832],[533,793,-1803],[548,793,-1764],[548,793,-1620]],6,gasket,8);
   for(const x of [-487,-302,-110,110,302,487])stud([x,792,-1865],4,zinc);
   box([0,792,-1866],[62,6,29],steel);
   box([0,796,-1866],[29,6,14],black);
   for(const x of [-58,58])stud([x,794,-1866],4,steel);
   for(const x of [-190,190]){
     box([x,388,-1584],[77,4,122],seam);
     for(const z of [-1620,-1546])box([x,391,z],[65,3,5],steel);
   }
   for(const s of sides){
     box([s*402,786,-1526],[106,6,63],rub);
     for(const x of [139,185,229])box([x*s,387,-1633],[9,4,295],lip);
     box([s*525,421,-1675],[18,63,306],shell);
     box([s*549,702,-1688],[22,43,54],shell);
     for(const z of [-1589,-1643,-1737,-1810])cap([s*550,412,z],5,6,zinc,6);
     box([s*545,771,-1692],[26,7,37],steel);
     cap([s*545,775,-1692],6,18,bright,8);
   }
   // Filler cup on vehicle left, straps bent over the tank and the
   // perforated edge around the otherwise empty wheel recess.
   part('filler neck');
   lathe([386,622,-1587],Y,[[0,40,black],[107,40,steel],[113,48,rub],[125,48,alloy],[129,43,steel],[136,40,alloy]],20);
   arc([386,750,-1587],X,Z,72,5,black);
   for(let j=0;j<22;j++){
     const t=j*Math.PI/11,v=(a,y)=>[386+71*Math.cos(a),y,-1587+71*Math.sin(a)];
     plate([v(t,708),v(t,750),v(t+Math.PI/11,750),v(t+Math.PI/11,708)],[386,731,-1542],gasket);
   }
   line([[386,694,-1624],[386,646,-1639],[443,562,-1618],[489,461,-1573]],7,steel);
   for(const s of sides){
     const x=s*315;
     box([x,642,-1566],[34,297,10],black);
     box([x,648,-1572],[24,275,3],steel);
     box([x,789,-1368],[35,6,400],steel);
     box([x,499,-1581],[42,11,50],black);
     stud([x,509,-1596],8);
     cap([x,727,-1576],9,12,black,8,[0,0,-1]);
   }
   for(let j=1;j<tank.length-1;j++){
     const [x,z]=tank[j];
     if(Math.abs(x)>315)continue;
     const a=norm([tank[j+1][1]-tank[j-1][1],0,tank[j-1][0]-tank[j+1][0]]);
     const p=[x,449,z-5];
     lathe(p,a,[[0,17,well],[4,16,well],[6,14,black]],10);
   }
   const face=tank.map(([x,z])=>[x,717,z-5]);
   line(face,5,steel,6);line(tank.map(([x,z])=>[x,499,z-4]),5,black,6);
   box([0,649,-1419],[105,55,6],black);
   for(const y of [632,647,662])box([0,y,-1423],[72,4,3],wall);
   part('dry sump tank');
   const O=[-391,741,-1693];
   cap(add(O,[0,16,0]),25,5,black,14);
   arc(add(O,[0,20,0]),X,Z,23,2,zinc,16);
   for(const y of [441,593,637])lathe([-391,y,-1693],Y,[[0,85,steel],[5,88,wall],[9,86,black]],20);
   box([-391,539,-1766],[97,172,51],rub);
   box([-391,539,-1793],[7,102,5],brass);
   for(const y of [485,593])cap([-391,y,-1792],6,8,steel,6,[0,0,-1]);
   for(const s of sides){
     const x=-391+43*s;
     lathe([x,740,-1693],Y,[[0,13,alloy],[11,13,steel],[16,11,brass],[25,10,alloy]],8);
     hose([[x,765,-1693],[x+14*s,773,-1679],[x+20*s,770,-1629],[x+28*s,745,-1586],[x+22*s,655,-1551],[x+29*s,495,-1548],[x+21*s,396,-1556]],9,rub);
     cap([-391+s*83,414,-1767],8,6,zinc,6);
   }
   hose([[-391,759,-1713],[-391,769,-1744],[-391,759,-1770],[-391,723,-1781],[-391,638,-1782]],8,zinc);
   badge(-410,744,-1732,41,14,blue,bright,2);
   part('tank hardware');
   for(const x of [-471,-311]){
     rod([x,417,-1771],[x,639,-1721],7,steel,7);
     rod([x,639,-1721],[x,638,-1693],6,zinc,6);
     stud([x,415,-1766],6);
   }
   for(const x of [-532,534]){
     rod([x,419,-1541],[x,419,-1815],5,well,6);
     for(const z of [-1623,-1769])box([x,419,z],[21,9,14],steel);
   }
   for(const y of [557,573]){
     line([[302,y,-1587],[280,y-18,-1553],[237,y-29,-1504],[175,y-42,-1465],[88,y-57,-1441]],4,rub,6);
   }
   part('twin pumps');
   for(const x of [340,423]){
     lathe([x,478,-1751],Z,[[0,23,alloy],[10,29,steel],[31,31,black],[92,31,gasket],[111,30,zinc],[131,29,steel]],12);
     for(const z of [-1723,-1650])arc([x,478,z],X,Y,31,3,black,16);
     box([x,510,-1687],[19,3,51],burgundy);
     for(const z of [-1666,-1701])box([x,512,z],[16,2,4],bright);
     for(const s of sides){
       const z=-1686+67*s;
       lathe([x,478,z],[0,0,s],[[0,13,steel],[11,13,blue],[15,11,red],[23,10,red]],6);
       const path=[[x,478,z+21*s],[x,509,z+22*s],[x,538,z+8*s],[x,552,z-9*s],[381,561,z-21*s]];
       hose(path,7,steel);band(path[1],path[2],.44,20,11,red,6);
       band(path[3],path[4],.57,23,11,blue,6);
     }
   }
   hose([[381,558,-1669],[408,577,-1664],[458,578,-1684],[477,549,-1717],[479,491,-1738],[475,459,-1666],[472,439,-1551]],7,rub);
   rod([383,560,-1669],[405,573,-1664],11,red,6);
   rod([401,571,-1665],[420,578,-1669],10,blue,6);
   for(const x of [340,423]){
     for(const z of [-1762,-1611])cap([x,504,z],11,19,red,6);
     rod([x-29,486,-1680],[x-27,518,-1682],5,zinc,6);
   }
   rod([381,561,-1735],[381,561,-1634],10,blue,8);
   for(const z of [-1734,-1671,-1635])cap([381,551,z],13,22,blue,6);
   for(const y of [451,468])hose([[343,y,-1761],[295,y,-1740],[264,445,-1663],[270,432,-1570],[300,462,-1549],[322,508,-1543]],5,black);
   for(const x of [274,493])for(const z of [-1766,-1627])stud([x,435,z],5);
   part('tools');
   // No spare fitted in the photographed car. Retain the centre mount,
   // pouch, folded jack, handle and tie-down loops.
   casting(2,-1675,[[438,87,61,18,wall],[456,91,62,22,rub],[480,83,58,21,[.605,.268,.013]],[490,78,54,19,[.836,.417,.014]]]);
   for(const x of [-64,64])box([x,493,-1676],[13,6,97],gasket);
   rod([-54,502,-1669],[75,502,-1669],6,steel);
   cap([-34,494,-1669],14,14,alloy,8);
   arc([-34,509,-1669],X,Z,18,3,steel,12);
   for(const x of [-135,135]){
     rod([x-22,407,-1671],[x+22,407,-1671],9,alloy);
     for(const s of sides)cap([x+s*19,389,-1671],6,21,steel,6);
   }
   box([103,420,-1810],[552,47,55],wall);
   rod([-137,453,-1812],[399,453,-1812],11,zinc);
   rod([399,453,-1812],[452,523,-1803],10,steel);
   for(const x of [-93,221,344])box([x,435,-1812],[17,77,61],black);
   casting(-108,-1807,[[429,133,28,10,steel],[449,147,35,9,alloy],[486,136,32,9,zinc]]);
 }
 B.tag=prev[0];B.unit=prev[1];
 if(!service)return {x0:-.14,x1:.14,z0:1.451,z1:.957,y0:.232,top:.75,axis169:'z',gb:null,ex:[M(fire)]};
}
// The bracing belongs to each lid and is transformed about its hinge by CarDmg.
function piLid181(B,front){
 const white=[.594,.628,.617],edge=[.332,.381,.385],zinc=[.186,.201,.22],ink=[.024,.027,.029];
 const A=1323.85,lo=front?-542:2875,hi=front?430:3164;
 const p=(x,u,h=0)=>[x*.001,(xeLine165(u,front?piHood179:piDeck179)-9*(x/625)**2-11-h)*.001,(A-u)*.001];
 const rail=(a,b,r,k)=>ckCyl(B,a,b,r*.001,k,8,true);
 for(const s of [-1,1]){
   const X=s*(front?556:533);
   const stations=front?[lo,-299,0,252,hi]:[lo,3014,hi];
   for(let j=1;j<stations.length;j++)rail(p(X,stations[j-1]),p(X,stations[j]),10,white);
   for(const u of [lo,hi])rail(p(0,u),p(X,u),10,white);
   if(front){
     const path=[[X,-432],[s*206,-190],[35*s,19],[s*202,233],[X,365]];
     for(let j=1;j<path.length;j++)rail(p(...path[j-1],2),p(...path[j],2),10,white);
   }else{
     rail(p(X,hi-36),p(s*389,lo+12),10,white);
     rail(p(s*18,lo),p(s*126,hi),8,white);
   }
   const u=front?397:2905,x=s*(front?485:499);
   ckBox(B,p(x,u,4),[.047,.012,.082],edge,[front?.025:-.145,0,0]);
   for(const d of [-22,22])rail(p(x,u+d,10),p(x,u+d,15),6,zinc);
   const a=front?486:2834,b=front?447:2856;
   rail(p(x,u,15),p(x,b,22),8,white);
   rail(p(x,b,22),p(x,a,-7),8,white);
   rail(p(x-19,a,-6),p(x+19,a,-6),7,ink);
 }
}
// Suspension uses the same expressions as the wheel rig. Hard points
// follow the shell, hubs and axle ends follow the suspension frames.
function piFront181({i,q,qn,qb,z,ht,tube,seat,sc,top,LBJ,C,along,mix}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,pi181:name,wheel:i});
 const eye=(p,t,h,r)=>piece('rod end',p,along(p,t,h),r,C.hat);
 const inner=qb(.285,.207,z+.054),split=mix(LBJ,inner,.32),anchor=qb(.305,.233,z+.401);
 piece('track control arm',LBJ,inner,.018,C.arm);
 piece('adjuster',mix(LBJ,inner,.42),mix(LBJ,inner,.72),.021,C.rod,6);
 piece('arm sleeve',inner,along(inner,LBJ,.082),.026,C.bush);
 piece('crossmember',inner,qb(.286,.203,z+.157),.026,C.arm,4);
 piece('compression link',split,anchor,.013,C.bar);
 piece('compression bush',anchor,qb(.302,.252,z+.444),.028,C.bush);
 eye(split,anchor,.057,.019);eye(anchor,split,.068,.019);
 piece('strut collar',sc,along(sc,top,.049),.034,C.damp,12);
 piece('Bilstein insert',along(sc,top,.049),along(sc,top,.083),.031,[.032,.133,.434],10);
 piece('strut locknut',along(seat,sc,.021),along(seat,sc,.004),.043,C.hat,10);
 piece('cast steering knuckle',LBJ,qn(.102,-.05,.01),.029,C.up);
 piece('brake hose',q(.112,.016,-.054),along(sc,top,.048),.005,C.boot,6);
 return split;
}
function piRearLinks181({i,qn,qb,z,ht,tube,C,damper,spring,along,mix}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,pi181:name,wheel:i});
 const end=qn(ht-.373,0,0),lower=qn(ht-.373,-.07,.015),upper=qn(ht-.373,.064,.015);
 piece('axle bracket',lower,upper,.024,C.arm,4);
 for(const [p,h] of [[lower,.191],[upper,.326]]){
   const mount=qb(.364,h,z+.56);
   piece('radius arm',p,mount,.013,C.arm);
   for(const [a,b] of [[p,mount],[mount,p]]){
     piece('rose joint',a,along(a,b,.034),.021,C.hat);
     piece('threaded sleeve',along(a,b,.036),along(a,b,.07),.016,C.rod,6);
   }
   piece('link box',mount,qb(.364,h-.061,z+.535),.027,C.axle,4);
 }
 const lo=qn(ht-.466,-.048,-.061),hi=qb(.448,.738,z-.062);
 piece('shock bracket',qn(ht-.466,0,0),lo,.027,C.axle,5);
 piece('eye bolt',qn(ht-.5,-.048,-.061),qn(ht-.432,-.048,-.061),.013,C.hat,6);
 const h=damper(lo,hi,.026),lowerSeat=along(lo,hi,.089),topSeat=along(hi,lo,.035);
 piece('Reiger body',lo,along(lo,hi,h),.027,[.169,.067,.261],10);
 piece('lower spring pan',along(lowerSeat,lo,.019),lowerSeat,.05,C.hat,10);
 piece('upper spring pan',topSeat,hi,.049,C.bush,10);
 spring(lowerSeat,topSeat,.047,.006,6);
 piece('reservoir',qn(ht-.403,-.002,-.093),qn(ht-.403,.122,-.093),.024,[.193,.113,.298],10);
 piece('reservoir union',qn(ht-.403,.003,-.093),along(lo,hi,.051),.009,C.rod,6);
 piece('axle flange',qn(.118,0,0),qn(.153,0,0),.061,C.hat,10);
 // Flat locating blade seen below the four links on the works axle.
 const mid=qn(ht-.516,-.066,0);
 piece('spring pad',qn(ht-.516,0,0),mid,.024,C.axle,4);
 for(const d of [-1,1]){
   const bend=qn(ht-.516,-.047,d*.208),eye=qb(.512,.294,z+d*.534);
   piece('blade',mid,bend,.012,C.arm,4);
   piece('blade',bend,eye,.012,C.arm,4);
   piece('shackle',eye,qb(.512,.235,z+d*.536),.017,C.hat);
 }
}
function piAtlas181({q0,z,tube,C,P,along,mix}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,pi181:name});
 const pin=q0(0,0,-.154);
 piece('Atlas boss',q0(0,0,-.082),pin,.043,C.axle,12);
 for(let j=0;j<10;j++){
   const a=j*Math.PI/5,x=.104*Math.cos(a),y=.104*Math.sin(a);
   piece('cover fastener',q0(x,y,-.083),q0(x,y,-.106),.007,C.rod,6);
 }
 for(const s of [-1,1]){
   const centre=q0(0,0,-.137), mid=P('b',0,.31,z-.137);
   const p={watts181:[centre,mid,s]},a=P('b',s*.446,.31+s*.074,z-.137);
   piece('Watts rocker',centre,p,.022,C.hat,6);
   piece('Watts rod',p,a,.012,C.arm);
   piece('Watts joint',p,along(p,a,.044),.018,C.rod,6);
   piece('Watts joint',a,along(a,p,.035),.018,C.rod,6);
   piece('Watts tower',a,P('b',s*.446,.476,z-.139),.026,C.axle,4);
   piece('brake line',q0(s*.121,.032,-.018),q0(s*.557,.041,-.023),.004,C.rod,5);
 }
 piece('pivot cap',pin,q0(0,0,-.17),.017,C.rod,6);
}
