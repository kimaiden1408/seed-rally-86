// Build 188 • Carrack 24, Ascona 400 Group 4.
// Coordinates in millimetres, +X to vehicle left and +Z towards the nose.
// The large assemblies deform with the body. Finer hardware shares the
// workshop detail mesh, including damage when a panel opens on stage.
function caBay188(B,service){
 const prev=[B.tag,B.unit],part=k=>{B.tag=k;B.unit='ca188.'+k};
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
 const bolts=(x,z,y,w,l,r=5)=>{for(const s of sides)for(const t of sides)stud([x+s*w,y,z+t*l],r)};
 const plate=(ps,ref,k)=>{B.begin('pressing',M(ref),false);B.quad(...ps.map(M),k);B.end()};
 const arc=(p,u,v,r,d,k,n=20)=>line(Array.from({length:n+1},(_,j)=>madd(madd(p,u,r*Math.cos(j*Math.PI*2/n)),v,r*Math.sin(j*Math.PI*2/n))),d,k,5);
 const badge=(x,y,z,w,h,k,ink,rows=3)=>{
   box([x,y,z],[w,1.8,h],k);
   for(let j=0;j<rows;j++)box([x,y+1.2,z+h*((j+.5)/rows-.5)*.73],[w*(j===0?.52:.81),.7,h*.29/rows],ink);
 };
 // Installation from the 1981 Invelt car. The timing chest faces the radiator.
 // The four inlet tracts are on vehicle left. The primary pipes are on the right.
 const bore=[976,1080,1184,1288],acid=[.367,.462,.022],silicone=[.005,.084,.58],
  oxide=[.35,.06,.021],lead=[.94,.112,.012],flame=[.82,.035,.004],paint=[.739,.737,.676],
  champagne=[.497,.456,.344],dull=[.205,.204,.186],dark=[.03,.032,.034];
 const intakeZ=[985,1074,1190,1279],branches=[1029.5,1234.5];
 const outlet=[-208,393,828];
 const hoses=[
  [[-106,660,1311],[-137,666,1341],[-137,669,1415],[-124,672,1444],[-91,675,1454],[-59,675,1454]],
  [[73,675,1454],[139,675,1454],[174,673,1465],[196,672,1494],[197,671,1556]]
 ];
 const belts=[[-107,488,39],[0,361,67],[0,557,46]];
 // Raised diamond mesh across the curved face of the oval foam filter.
 function filter(){
   const a=255,b=341,h=696,lo=988,hi=1276;
   const loop=[];
   for(let i=0;i<=12;i++)loop.push([i*Math.PI/12,hi]);
   for(let i=0;i<=12;i++)loop.push([Math.PI+i*Math.PI/12,lo]);
   const ring=(x,t)=>loop.map(([u,z])=>M([x,h+t*Math.cos(u),z+t*Math.sin(u)]));
   let last;
   B.begin('filter',null,false,true);
   for(const [x,t,k] of [[a,66,flame],[a+3,72,flame],[a+11,72,lead],[a+11,68,flame],[b-8,68,black],[b-8,71,flame],[b,71,flame],[b+2,66,flame]]){
     const v=ring(x,t);
     if(last)for(let j=0;j<26;j++){const n=(j+1)%26;B.quad(last[j],last[n],v[n],v[j],k)}
     last=v;
   }
   for(const [x,k] of [[a,wall],[b+2,rub]]){
     const v=ring(x,66);if(x===a)v.reverse();
     for(let j=1;j<25;j++)B.tri(v[0],v[j],v[j+1],k);
   }
   B.end();
 }
 if(!service){
   part('pressed inner wings');
   box([0,612,644],[1183,466,19],shell);
   box([0,845,675],[1112,18,61],shell);
   box([0,858,695],[1158,13,16],rub);
   box([-68,720,661],[502,232,19],wall);
   for(const s of sides){
     box([s*323,328,1142],[48,188,966],well);
     box([s*353,508,1140],[13,525,963],well);
     box([s*529,746,1166],[357,15,934],well);
     box([s*650,771,1142],[71,69,947],shell);
     box([s*547,567,695],[372,375,19],shell);
     box([s*510,578,1595],[312,313,21],shell);
     box([s*313,266,1151],[102,21,979],shadow);
     // Crown the wheel housings before rolling the panel up to the flange.
     // Each rib clears the curved wheel tub, then drops to the forward apron.
     const ribs=[[700,765],[910,766],[992,774],[1080,796],[1183,808],[1274,799],[1369,763],[1608,743]];
     const pt=(i,x)=>[s*x,ribs[i][1]+(x===345?-8:x===618?6:0),ribs[i][0]];
     for(let j=1;j<ribs.length;j++)for(const [x,X] of [[345,410],[410,618]]){
       plate([pt(j-1,x),pt(j-1,X),pt(j,X),pt(j,x)],[0,270,1155],shell);
       if(x===345){
         const a=pt(j-1,x),b=pt(j,x);
         plate([a,b,[s*x,718,b[2]],[s*x,718,a[2]]],[s*550,540,1152],paint);
         rod(a,b,3.2,lip,6);
       }
     }
     rod([s*620,842,690],[s*620,768,1653],9,shell);
     part('upper damper mounts');
     lathe([s*457,698,1183],Y,[[0,79,well],[88,95,well],[102,88,shell],[122,44,paint],[125,29,shell],[126,22,shell]],16);
     cap([s*457,824,1183],23,8,rub,12);
     cap([s*457,832,1183],16,4,dull,12);
     cap([s*457,836,1183],10,13,steel,6);
     part('pressed inner wings');
   }
   part('radiator support');
   box([0,552,1576],[605,398,51],black);
   casting(0,1576,[[688,307,36,14,wall],[726,308,39,22,wall],[737,293,35,22,dark]]);
   box([0,716,1666],[1214,25,94],well);
   box([0,753,1695],[1214,21,57],shell);
   box([0,742,1752],[1224,19,78],shell);
   box([0,661,1779],[1167,156,14],wall);
   box([0,662,745],[560,124,121],wall);
   rod([-297,661,690],[-297,665,762],45,steel,14);
   box([0,742,1666],[589,16,103],paint);
   box([0,749,1624],[648,17,16],shell);
   for(const s of sides)box([s*468,724,1643],[314,24,84],shell);
   part('bottom end');
   casting(0,1127,[[214,95,227,18,steel],[279,123,228,22,dull],[287,127,231,24,alloy],[293,121,225,16,steel],[563,117,231,16,acid],[571,118,233,16,gasket]]);
   for(const s of sides){
     rod([s*97,412,1142],[s*259,296,1164],35,steel,6);
     box([s*267,269,1164],[94,75,85],rub);
     for(const z of bore)box([s*116,431,z],[16,228,25],acid);
   }
   part('cylinder head');
   casting(0,1132,[[571,115,232,18,cast],[586,124,240,13,alloy],[670,125,237,15,zinc],[678,128,240,15,alloy],[685,126,236,13,gasket]]);
   casting(0,1132,[[685,129,242,19,alloy],[697,129,242,19,alloy],[702,117,235,24,steel],[763,115,234,25,alloy],[778,106,225,22,alloy],[783,97,220,19,bright]]);
   box([0,674,1379],[191,163,22],zinc);
   for(const s of sides)rod([s*56,653,1376],[s*56,653,1397],47,steel,18);
   cap([-63,783,1305],37,21,alloy,16);cap([-63,802,1305],34,4,bright,16);
   for(const z of bore){
     cap([0,783,z],17,4,black,12);cap([0,787,z],12,18,rub,12);
     rod([0,804,z],[33,804,z],8,lead,9);
   }
   part('timing drive');
   for(const [x,y,r] of belts)lathe([x,y,1387],Z,[[0,r*.72,zinc],[25,r*.72,wall],[28,r,steel],[64,r,black],[67,r,dull]],16);
   part('inlet');
   for(const [j,z] of bore.entries()){
     rod([111,644,z],[171,678,intakeZ[j]],31,alloy,12);
     rod([161,673,intakeZ[j]],[181,680,intakeZ[j]],35,steel,10);
     rod([177,681,intakeZ[j]],[262,700,intakeZ[j]],29,zinc,12);
   }
   for(const z of branches){
     box([213,668,z],[75,104,132],zinc);
     casting(211,z,[[680,38,61,8,steel],[733,37,60,7,alloy],[736,40,63,6,gasket],[742,37,62,7,zinc]]);
   }
   filter();
   part('primary pipes');
   for(const [j,z] of bore.entries()){
     const x=-174-28*j;
     line([[-118,632,z],[-161,635,z],[x-18,631,z-12],[x-34,605,z-31],[x-37,558,z-53],[x-33,498,z-89],[x-22,459,z-142],[-234-j*13,427,906-j*9],outlet],21,cast,10);
   }
   part('cooling');
   for(const a of hoses)line(a,25,silicone,10);
   rod([-61,675,1454],[77,675,1454],23,alloy,12);
   part('expansion bottle');
   casting(-487,1453,[[675,64,74,24,ivory],[727,82,94,22,[.66,.392,.316]],[764,83,96,20,[.788,.517,.403]],[785,77,90,25,[.862,.676,.58]]]);
   cap([-501,785,1475],32,23,[.917,.384,.003],16);
   part('brake and oil reservoirs');
   for(const x of [276,363]){
     rod([x,734,667],[x,734,814],33,steel,12);
     cap([x,742,769],36,65,[.351,.384,.278],14);
     cap([x,805,769],38,18,champagne,16);
   }
   lathe([-294,597,778],Y,[[0,64,wall],[18,65,ivory],[170,62,ivory],[186,53,ivory],[192,31,ivory],[212,30,champagne]],14);
 }else{
   part('cam cover');
   for(const x of [-116,116])for(let j=0;j<6;j++){
     const z=923+83*j;
     cap([x,695,z],12,49,alloy,10);stud([x,745,z],7);
   }
   for(const x of [-89,0,89])stud([x,702,1374],7,steel);
   for(const s of sides){
     const x=56*s;
     arc([x,653,1398],X,Y,39,3.2,zinc,20);
     cap([x,653,1397],24,3,dark,14,Z);
     for(const n of [-1,1])cap([x+n*29,672,1398],6,6,alloy,6,Z);
     for(const z of [925,1340])stud([x,783,z],6,zinc);
   }
   // Raised foundry lettering along the exhaust-side shoulder.
   const letters=['111101101101111','110101110100100','111100110100111','100100100100111'];
   letters.forEach((bits,i)=>{for(let j=0;j<15;j++)if(bits[j]==='1')
     box([-51-Math.floor(j/3)*7,785,1025+56*i+(j%3)*9],[7.1,5,9.1],zinc)});
   part('ignition');
   lathe([193,434,1346],Y,[[0,32,steel],[55,39,alloy],[59,39,rub],[117,45,oxide],[127,39,oxide]],12);
   for(const [i,z] of bore.entries()){
     const y=804+i*3;
     line([[27,804,z],[71,y,z],[108,y,z+14],[141,y-8,z+48],[165,y-25,z+100],[178+12*i,760,1314],[202+i*10,721,1375],[220+i*9,631,1398],[209+i*10,587,1389],[169+15*i,576,1354]],5.1,lead,7);
     cap([169+15*i,550,1354],7,29,black,8);
   }
   for(let j=0;j<2;j++)box([196+j*15,756-j*41,1318+j*60],[59,16,9],rub,[.56,0,0]);
   line([[193,551,1346],[181,584,1382],[207,627,1432],[286,681,1447],[311,729,1485],[342,803,1509],[402,808,1504],[438,773,1496]],5,lead);
   part('chain case and drive belt');
   for(const [x,y,r] of belts){
     cap([x,y,1454],r*.71,3,steel,14,Z);cap([x,y,1458],12,7,bright,6,Z);
     for(const d of [33,55])cap([x,y,1387+d],r+1.4,7,wall,16,Z);
   }
   line([[-56,320,1427],[-144,474,1427],[-138,510,1427],[-28,592,1427],[10,602,1427],[45,568,1427],[66,369,1427],[54,324,1427],[0,294,1427],[-56,320,1427]],6,black,6);
   rod([-109,488,1287],[-109,488,1397],57,zinc,14);
   for(let j=0;j<9;j++)cap([-108,488,1286+11*j],58,3,steel,14,Z);
   part('Webers');
   for(const z of branches){
     const x=211;
     cap([x,741,z],20,7,steel,12);cap([x,748,z],17,6,brass,6);
     cap([x+19,743,z+31],8,9,bright,6);cap([x-14,743,z-25],9,12,brass,6);
     for(const j of sides){
       const y=z+44*j;
       rod([160,721,y],[178,725,y],10,brass,8);
       cap([174,723,y],6,15,zinc,6);
       cap([170,738,y],5,6,brass,6);
       for(const x of [181,255])cap([x,682,y],34,6,wall,12,X);
     }
     bolts(x,z,742,32,50,4);
     hose([[213,752,z],[223,767,z],[251,773,z+4]],5.4,black);
   }
   part('throttle linkage');
   rod([169,719,942],[169,719,1318],4.3,brass);
   for(const z of [989,1080,1179,1274]){
     cap([169,719,z],8,12,alloy,8,Z);rod([169,719,z+3],[184,757,z+3],4,steel);
   }
   for(const z of [1108,1146])rod([162,687,z],[186,760,z],5,zinc);
   rod([184,757,1080],[184,757,1179],5,brass);
   hose([[184,759,1132],[182,787,1051],[176,814,931],[83,827,842],[-29,836,759],[-109,805,665]],4,rub);
   hose([[248,773,1239],[256,772,1129],[248,774,1036],[224,806,873],[183,815,751],[178,795,664]],6,navy);
   for(const z of [1029,1234])cap([247,773,z],8,18,silicone,6,Z);
   part('air filter screen');
   // Crossed strands run on the curved exposed surface of the filter.
   for(const s of sides)for(let j=0;j<=22;j++){
     const z=950+j*16,ps=[];
     for(let k=0;k<=6;k++){
       const x=267+10.8*k,d=z+s*(k-3)*10.8,H=Math.max(0,988-d,d-1276);
       if(H<63)ps.push([x,696+Math.sqrt(68**2-H**2)+1.1,d]);
     }
     if(ps.length>1)line(ps,1.32,[.156,.166,.169],4);
   }
   for(let i=0;i<4;i++)for(const x of [261,337])stud([x,765,1000+85*i],3,steel);
   part('cooling hardware');
   for(const path of hoses)for(const a of [path,path.slice().reverse()])band(a[0],a[1],.42,10,27,alloy,12);
   for(let i=-8;i<=8;i++)box([i*31,539,1549],[3,311,4],steel);
   for(const x of [-144,144]){
     rod([x,535,1543],[x,535,1492],38,wall,12);
     arc([x,535,1537],X,Y,128,7,dark,26);
     for(let j=0;j<6;j++){
       const a=j*Math.PI/3;
       rod([x+26*Math.cos(a),535+26*Math.sin(a),1521],[x+117*Math.cos(a+.19),535+117*Math.sin(a+.19),1521],16,rub,6);
     }
   }
   cap([25,736,1575],23,16,dark,14);cap([25,751,1575],24,6,steel,14);
   for(const x of [-264,-212,-128,-93,91,132,218,264])box([x,728,1578],[5,21,76],steel);
   for(const x of [-545,-379,373,545])stud([x,752,1760],6,steel);
   for(const s of sides){
     box([s*357,761,1739],[38,9,64],wall);
     rod([s*357,765,1739],[s*357,773,1739],11,zinc,8);
     rod([s*357,774,1711],[s*357,774,1769],3,bright,6);
   }
   cap([0,765,1693],16,3,black,12);badge(-220,766,1693,104,46,alloy,steel);
   for(const s of sides){
     for(let j=0;j<6;j++)stud([s*620,852-j*13,715+172*j],5,brass);
     for(const j of [-1,1])stud([s*245+j*14,754,1631],5,steel);
     rod([s*243,753,1635],[s*264,695,1581],8,black);
     cap([s*457,849,1183],6,9,alloy,8);
     for(const t of [-1,1])rod([s*457+t*75,805,1160],[s*457+t*35,821,1170],5,shell);
   }
   hose([[-449,767,1376],[-397,797,1353],[-352,813,1353],[-273,804,1404],[-239,790,1498],[-204,710,1550]],8,black);
   hose([[-415,732,1513],[-373,717,1559],[-307,680,1572]],11,rub);
   for(const x of [-522,-493,-464])box([x,809,1477],[2,2,21],brass);
   part('bulkhead fittings');
   for(const x of [-294,-419]){
     rod([x,700,652],[x,700,762],31,steel,10);
     rod([x,755,652],[x,755,764],19,zinc,10);
   }
   hose([[-313,716,790],[-336,732,846],[-337,773,933],[-299,797,994],[-208,788,968],[-146,784,961],[-120,762,1001]],11,steel);
   for(const z of [804,836])rod([-278,794,z-8],[-249,807,z+11],7,rub,7);
   rod([174,706,671],[174,706,716],108,black,18);
   rod([174,706,715],[174,706,739],85,wall,18);
   for(const x of [276,363]){
     for(const y of [780,787,811])cap([x,y,769],37,3,y===811?alloy:steel,14);
     cap([x,823,769],31,4,ivory,14);
     hose([[x,705,785],[x-16,729,830],[x-19,705,869],[x-44,632,872],[x-53,593,794]],4,brass);
   }
   rod([232,778,691],[428,778,691],32,zinc,14);
   rod([255,778,691],[283,778,691],35,steel,14);
   box([-419,758,756],[49,105,52],steel);
   cap([-419,753,772],32,55,champagne,16);
   for(const [j,t] of [[-294,0],[-406,1],[-79,2]]){
     hose([[j,790,768],[j+35,826,754],[j+91,835,722],[86,830-t*17,715],[197,791-t*17,736],[244,726-t*15,856]],8,rub);
   }
   for(const z of bore){
     rod([-122,635,z],[-138,635,z],32,heat,10);
   }
   part('ignition modules');
   box([479,772,1413],[223,14,185],dull);
   for(const x of [426,534]){
     box([x,791,1412],[89,25,134],zinc);badge(x,806,1412,55,72,champagne,steel,5);
     bolts(x,1412,804,35,55,4);
     box([x,784,1494],[58,22,37],black);
     for(let i=0;i<4;i++)line([[x-17+i*9,788,1501],[x-15+i*9,787,1534],[415+i*10,783,1564],[343+i*7,781,1539],[310+i*6,764,1515],[286+i*8,648,1452]],3,[orange,green,black,red][i]);
   }
   rod([457,770,1539],[534,770,1539],24,black,12);
 }
 // From the rear, the alloy filler is at the viewer's left (+X), with
 // a clamp on the floor and the pump plate on the opposite inner wing.
 const foot=468,capX=341,capZ=-1972;
 if(!service){
   part('boot floor');
   box([0,459,-1931],[1126,18,592],paint);
   box([0,655,-2222],[1218,184,28],shell);
   box([0,758,-2243],[1233,30,81],shell);
   for(const s of sides){
     box([s*566,632,-1942],[21,337,548],shell);
     box([s*622,804,-1978],[132,20,454],shell);
     box([s*631,676,-2165],[154,246,64],well);
     box([s*652,658,-1825],[185,287,24],well);
     casting(s*471,-1688,[[448,88,158,22,well],[649,89,150,21,shell],[748,80,128,32,paint],[811,57,86,42,shell]]);
     box([s*483,717,-1535],[104,190,373],well);
     cap([s*483,803,-1385],27,13,wall,12);cap([s*483,816,-1385],11,10,zinc,6);
     rod([s*591,835,-1799],[s*591,792,-2202],8,rub);
   }
   part('alloy fuel cell');
   casting(-43,-1652,[[466,285,178,21,steel],[487,304,191,24,zinc],[768,302,191,24,alloy],[790,283,183,22,zinc]]);
   box([-37,590,-1846],[485,9,7],bright);
   for(const x of [186,-265]){
     box([x,638,-1849],[27,292,7],dull);
     box([x,792,-1657],[27,6,280],dull);
     box([x,488,-1861],[38,7,42],zinc);
   }
   part('filler enclosure');
   casting(339,-1923,[[467,124,245,17,zinc],[542,120,236,18,alloy],[568,119,200,9,zinc],[724,116,189,12,alloy],[730,121,193,11,steel],[740,120,191,11,alloy]]);
   box([341,620,-2126],[222,9,41],bright);
   cap([capX,740,capZ],68,9,steel,16);
   cap([capX,749,capZ],61,13,zinc,16);
   lathe([capX,762,capZ],Y,[[0,51,paint],[19,52,paint],[33,45,bright],[39,26,bright]],20);
   part('fluid reservoir');
   box([497,569,-1997],[113,204,179],zinc);
   cap([497,671,-1995],51,66,alloy,16);cap([497,736,-1995],32,12,steel,14);
   cap([497,746,-1995],34,13,bright,14);
   part('pump plate');
   box([-493,585,-1947],[14,215,192],zinc);
   box([-524,488,-1947],[77,24,199],steel);
   cap([-443,491,-2002],32,153,[.645,.379,.022],16);
   cap([-443,491,-1893],31,159,brass,14);
   part('spare clamp');
   cap([-34,468,-2064],65,6,zinc,20);
   cap([-34,474,-2064],21,37,wall,12);
   cap([-34,511,-2064],6,151,steel,8);
 }else{
   part('boot seams');
   for(const j of [-3,-2,-1,1,2,3]){
     const x=-34+j*78;
     box([x,469,-2049],[15,5,287],shell);
   }
   for(const s of sides){
     for(const x of [311,495])stud([s*x,469,-2179],5,steel);
     for(const j of [-1,1])box([s*541+j*15,702,-2201],[17,29,15],wall);
     line([[s*500,686,-2202],[s*533,630,-2164],[s*546,570,-2087],[s*540,576,-1804]],4,black);
   }
   line([[-585,792,-2196],[-560,785,-2225],[-487,782,-2231],[487,782,-2231],[560,785,-2225],[585,792,-2196]],7,black,8);
   part('fuel cell straps');
   for(const x of [186,-265]){
     stud([x,492,-1870],6);
     for(const y of [513,579,697,753])cap([x,y,-1852],4,-5,alloy,6,Z);
   }
   box([135,695,-1846],[64,79,4],champagne);
   for(const y of [669,676,683,690,697,704,723])box([136,y,-1849],[49,3,3],y===723?red:steel);
   part('filler ring');
   for(let i=0;i<10;i++){
     const a=i*Math.PI/5;
     stud([capX+58*Math.cos(a),762,capZ+58*Math.sin(a)],3.6);
   }
   box([340,796,capZ],[106,12,17],paint);
   for(const s of sides){
     box([capX+107*s,744,-1923],[7,9,356],rub);
     box([capX,744,-1923+176*s],[217,9,8],rub);
     for(let i=0;i<6;i++)cap([capX+95*s,738,-1792-i*53],3,5,bright,6);
   }
   for(let i=0;i<14;i++)cap([240+i*15,702,-2117],3,-5,bright,6,Z);
   cap([461,646,-1999],5,78,alloy,6,X);
   box([505,686,-2084],[124,13,17],alloy);
   line([[499,701,-1923],[510,744,-1889],[530,745,-1847],[532,781,-1733],[476,799,-1652]],9,black);
   part('fuel and return');
   for(const [j,z] of [-2002,-1893].entries()){
     const x=-443;
     for(const h of [508,617,644])cap([x,h,z],33,7,h===617?steel:alloy,14);
     cap([x,651,z],11,13,zinc,6);
     box([-472,574,z],[34,23,49],steel);
     box([x,588,z-31],[34,57,4],j?brass:ivory);
     for(let i=0;i<4;i++)box([x,573+i*8,z-34],[26,3,2],i===3?red:dark);
     const h=534+53*j;
     rod([x,h,z],[-388,h,z],10,blue,8);rod([-397,h,z],[-378,h,z],11,red,6);
     const lineZ=-1872-j*38;
     hose([[-378,h,z],[-360,h,z],[-354,h,lineZ],[-347,h,-1814],[-334,h,-1789]],7,rub);
     line([[x,665,z],[-452,681,z+17],[-479,681,z+28],[-487,649,-1930]],2,j?blue:lead,5);
     line([[-475,618,-1912],[-482,667,-1905],[-518,679,-1883],[-543,679,-1819]],3,j?green:brass,5);
   }
   box([-483,662,-1945],[51,26,31],ceramic);
   for(const y of [502,671])for(const z of [-1876,-2019])cap([-488,y,z],6,7,bright,6,X);
   part('wheel retainer');
   for(const s of sides)for(const t of sides)stud([-34+s*38,474,-2064+t*38],4,brass);
   box([-34,512,-2064],[88,9,32],steel);
   for(const y of [544,551,558,565,572,579,586,593,600,607,614,621,628,635,642,649])cap([-34,y,-2064],7,2,alloy,8);
 }
 B.tag=prev[0];B.unit=prev[1];
 if(!service)return {x0:-.129,x1:.129,z0:1.45,z1:.896,y0:.214,top:.806,axis169:'z',gb:null,ex:[M(outlet)]};
}

// Bracing is in the actual hinged panel, never in the workshop overlay.
function caLid188(B,A,boot){
 const k=[.601,.633,.608],edge=[.301,.326,.311],rub=[.037,.038,.04];
 const p=(x,u,h=0)=>[x*.001,(xeLine165(u,boot?caDeck186:caHood186)-10*(x/620)**2-11-h)*.001,A-u*.001];
 const rail=(a,b,r,c=k)=>ckCyl(B,a,b,.001*r,c,7,true);
 const chain=(q,r)=>{for(let i=1;i<q.length;i++)rail(p(...q[i-1]),p(...q[i]),r)};
 for(const s of [-1,1]){
   if(boot){
     const x=524*s;
     chain([[0,3002],[x,3002],[x,3156],[x,3316],[x,3423],[0,3423]],9);
     chain([[x,3036,4],[s*294,3130,6],[s*183,3283,7],[0,3333,6]],8);
     rail(p(x,3122,6),p(x,2996,20),11);
     rail(p(x,2996,20),p(x,2963,13),10,edge);
     rail(p(x-17,2963,13),p(x+17,2963,13),6,rub);
   }else{
     const x=541*s;
     chain([[0,-546],[x,-546],[x,-255],[x,0],[x,255],[x,467],[0,467]],8);
     chain([[x,-397],[s*394,-305],[s*91,-83],[s*132,99],[x,356]],9);
     rail(p(x,411,6),p(x,489,18),10);
     rail(p(x,489,18),p(x,518,9),7,edge);
     rail(p(x-17,518,9),p(x+17,518,9),7,rub);
   }
 }
}
// Suspension points stay in the existing wheel and chassis frames.
function caFront188({i,q,qb,z,tube,LBJ,C,along,mix,damper,spring,kpAxis,tc,ly,K}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,ca188:name,wheel:i});
 const uy=-ly,UBJ=q(.075+(uy-ly)*Math.tan((K.sp.kpi||10)*Math.PI/180),uy,-uy*tc);
 kpAxis(i,LBJ,UBJ);
 piece('upright',LBJ,UBJ,.024,C.up);
 piece('spindle',q(.111,0,0),q(.058,0,0),.033,C.up);
 for(const [tag,ball,x,y,w] of [['lower wishbone',LBJ,.30,.192,.178],['upper wishbone',UBJ,.346,.423,.117]]){
   const a=qb(x,y,z-w),b=qb(x,y,z+w);
   piece('pivot shaft',a,b,.013,C.hat);
   for(const [p,t] of [[a,b],[b,a]]){
     piece(tag,ball,p,.016,C.arm);
     piece('pressed edge',mix(ball,p,.10),mix(ball,p,.58),.021,C.arm,5);
     piece('pivot bush',along(p,t,-.018),along(p,t,.032),.026,C.bush,10);
     piece('pivot nut',along(p,t,-.028),along(p,t,-.018),.014,C.rod,6);
   }
   piece('cross brace',mix(ball,a,.24),mix(ball,b,.24),.017,C.arm);
   piece('ball joint',ball,along(ball,ball===LBJ?UBJ:LBJ,.036),.031,C.bush);
 }
 const foot=mix(LBJ,qb(.30,.192,z),.45),top=qb(.457,.821,z);
 const len=damper(foot,top,.022);
 piece('damper',foot,along(foot,top,len),.024,C.damp,10);
 piece('guard',top,along(top,foot,.156),.027,C.boot,10);
 piece('platform',along(foot,top,.046),along(foot,top,.062),.069,C.hat,12);
 piece('bridge',mix(LBJ,qb(.30,.192,z-.178),.45),mix(LBJ,qb(.30,.192,z+.178),.45),.031,C.arm,4);
 piece('top cup',along(top,foot,.097),along(top,foot,.061),.068,C.bush,12);
 spring(along(foot,top,.062),along(top,foot,.095),.052,.009,6);
 piece('brake hose',q(.109,.033,-.064),qb(.371,.407,z-.144),.005,C.boot,6);
 return foot;
}
function caLinks188({i,qn,qb,z,ht,tube,C,damper,spring,along,mix}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,ca188:name,wheel:i});
 const ax=(x,y,d)=>qn(ht-x,y,d),low=ax(.449,-.068,.012),high=ax(.250,.093,.029);
 piece('lower clevis',ax(.449,0,0),low,.026,C.axle,4);
 piece('upper clevis',ax(.250,0,0),high,.023,C.axle,4);
 for(const [tag,a,b] of [['lower link',low,qb(.45,.235,z+.54)],['upper link',high,qb(.258,.379,z+.34)]]){
   piece(tag,a,b,.015,C.arm);
   for(const [p,t] of [[a,b],[b,a]]){
     piece('rod end',p,along(p,t,.032),.022,C.hat);
     piece('adjuster',along(p,t,.036),along(p,t,.079),.017,C.rod,6);
   }
   piece('box mount',b,along(b,a,-.054),.026,C.axle,4);
 }
 // Separate coil platforms and outboard telescopic dampers.
 const pad=mix(low,qb(.45,.235,z+.54),.2),cap=qb(.449,.658,z+.118),foot=ax(.497,-.05,-.077),head=qb(.483,.80,z-.05);
 piece('spring plinth',pad,along(pad,cap,.035),.049,C.axle,8);
 piece('coil seat',along(pad,cap,.035),along(pad,cap,.05),.073,C.hat,12);
 piece('coil cup',cap,along(cap,pad,.026),.075,C.bush,12);
 spring(along(pad,cap,.05),along(cap,pad,.026),.059,.009,6);
 piece('stop',cap,along(cap,pad,.093),.034,C.bush);
 piece('shock bracket',ax(.497,0,0),foot,.024,C.axle,4);
 piece('eye bolt',ax(.526,-.05,-.077),ax(.462,-.05,-.077),.013,C.hat,6);
 const len=damper(foot,head,.023);
 piece('shock body',foot,along(foot,head,len),.025,C.damp,10);
 piece('shock guard',head,along(head,foot,.148),.028,C.boot,10);
 piece('axle flange',qn(.12,0,0),qn(.157,0,0),.059,C.hat,12);
}
function caAxle188({q0,P,z,tube,C,e0,e1,m0}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,ca188:name});
 piece('cover lip',q0(0,0,-.078),q0(0,0,-.094),.136,C.hat,16);
 piece('cover',q0(0,0,-.094),q0(0,0,-.124),.113,C.diff,16);
 for(let j=0;j<10;j++){
   const x=.124*Math.sin(j*Math.PI/5),y=.124*Math.cos(j*Math.PI/5);
   piece('cover bolt',q0(x,y,-.094),q0(x,y,-.102),.007,C.rod,6);
 }
 for(let y=-.06;y<.061;y+=.03)piece('rib',q0(.008,y,-.125),q0(.085,y,-.125),.006,C.hat,4);
 piece('plug',q0(-.038,.026,-.124),q0(-.038,.026,-.141),.015,C.rod,6);
 for(const s of [-1,1]){
   piece('brake pipe',q0(s*.114,.047,-.047),q0(s*.531,.044,-.013),.004,C.rod,6);
   piece('axle sleeve',q0(s*.145,0,0),q0(s*.191,0,0),.056,C.diff,10);
 }

 const eye=P(m0.sd>0?'w2':'w3',-.22,.028,-.163),bracket=P('b',-.475,.354,z-.163);
 piece('Panhard bracket',m0.sd>0?e0:e1,eye,.022,C.axle,4);
 piece('Panhard rod',eye,bracket,.014,C.arm);
 piece('chassis mount',bracket,P('b',-.475,.564,z-.163),.028,C.axle,4);
 piece('Panhard bush',eye,P(m0.sd>0?'w2':'w3',-.22,.028,-.191),.024,C.bush,10);
}
