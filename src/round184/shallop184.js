// Build 184 • Shallop 22, 1979 French competition car.
// Coordinates in millimetres, +X to vehicle left and +Z towards the nose.
// The large assemblies deform with the body. Finer hardware shares the
// workshop detail mesh, including damage when a panel opens on stage.
function shBay184(B,service){
 const prev=[B.tag,B.unit],part=k=>{B.tag=k;B.unit='sh184.'+k};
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
 const pots=[947,1051,1155,1259],fire=[262,346,819],towerZ=1134;
 const bolts=(x,z,y,w,l,r=5)=>{for(const s of sides)for(const t of sides)stud([x+s*w,y,z+t*l],r)};
 const plate=(ps,ref,k)=>{B.begin('pressing',M(ref),false);B.quad(...ps.map(M),k);B.end()};
 const arc=(p,u,v,r,d,k,n=20)=>line(Array.from({length:n+1},(_,j)=>madd(madd(p,u,r*Math.cos(j*Math.PI*2/n)),v,r*Math.sin(j*Math.PI*2/n))),d,k,5);
 const badge=(x,y,z,w,h,k,ink,rows=3)=>{
   box([x,y,z],[w,1.8,h],k);
   for(let j=0;j<rows;j++)box([x,y+1.2,z+h*((j+.5)/rows-.5)*.73],[w*(j===0?.52:.81),.7,h*.29/rows],ink);
 };
 // A local frame tilts the block, head, valve covers and belt axes together.
 const angle=.55, u=[Math.cos(angle),-Math.sin(angle),0],v=[-u[1],u[0],0],O=[0,381,1103];
 const L=(x,h,z=1103)=>madd(madd([0,O[1],z],u,x),v,h);
 const block=(x,h,w,d,l,k,z)=>box(L(x,h,z),[w,d,l],k,[0,0,-angle]);
 const cams=[-80,80];
 const top=s=>[s*412,808,towerZ],rail=s=>[s*393,853,towerZ];
 const cold=[.045,.165,.577],foam=[.026,.028,.036],oxide=[.386,.016,.014],fine=[.466,.48,.462];
 const intake=z=>[-111,711,z],airZ=1103;
 const pipe=(i,z)=>[L(118,276,z),[282,520,z],[312,466,z-12],[301,384,z-30],[282+i*9,343+i*13,912-i*13],fire];
 const hoseA=[[-276,693,1536],[-276,730,1494],[-245,753,1460],[-132,753,1457]];
 const hoseB=[[-63,752,1457],[1,752,1454],[39,740,1441],[48,704,1402],[48,678,1350]];
 if(!service){
   part('inner wings');
   box([0,574,613],[1198,528,27],well);
   box([0,849,630],[1162,50,30],shell);
   box([0,876,647],[1090,12,22],rub);
   for(const s of sides){
     box([s*357,510,1120],[11,534,994],well);
     box([s*469,779,1119],[236,13,976],shell);
     box([s*590,791,1124],[24,32,980],shell);
     // Continue each arch from the inner ledge to the fixed wing return.
     box([s*667,788,1105],[160,14,956],well);
     box([s*728,814,1040],[20,43,825],shell);
     box([s*705,804,1515],[18,30,142],shell);
     box([s*701,792,1596],[119,14,79],well);
     box([s*604,824,1044],[22,58,784],well);
     box([s*607,853,1044],[31,7,784],shell);
     box([s*641,777,1613],[175,48,15],well);
     box([s*287,274,1113],[139,27,968],shadow);
     box([s*310,309,1114],[62,54,961],well);
     box([s*469,746,1613],[239,99,16],well);
     casting(s*366,towerZ,[[596,34,143,26,well],[733,35,123,22,well],[779,32,104,20,shell]]);
     casting(s*412,towerZ,[[785,83,111,28,shell],[808,75,81,25,shell]]);
     cap(top(s),63,9,zinc,12);
     cap([s*412,817,towerZ],38,18,rub,12);
     rod([s*393,814,towerZ],rail(s),15,zinc);
   }
   part('turret brace');
   rod(rail(-1),rail(1),14,alloy,10);
   rod([237,853,towerZ],[395,864,656],11,alloy,8);
   part('radiator support');
   box([0,554,1584],[655,404,48],wall);
   box([0,766,1584],[673,46,59],steel);
   for(const s of sides)box([s*331,576,1582],[33,415,48],steel);
   box([0,806,1634],[1086,19,48],shell);
   part('slant four');
   casting(0,1103,[[232,84,150,18,steel],[259,112,191,17,steel],[312,113,220,14,zinc],[318,126,224,14,alloy]]);
   block(0,39,221,154,448,steel);
   block(0,160,202,182,432,zinc);
   block(0,249,236,25,452,steel);
   block(0,287,260,63,456,oxide);
   block(0,324,269,16,454,red);
   part('twin cam carriers');
   for(const x of cams){
     block(x,343,109,32,454,oxide);
     block(x,363,113,10,460,black);
     block(x,386,107,39,454,rub);
     block(x,409,93,9,448,wall);
     cap(L(x,364,1330),58,22,black,16,Z);
     cap(L(x,364,1352),57,27,rub,18,Z);
   }
   part('timing drive');
   cap(L(0,0,1325),64,73,black,16,Z);
   cap(L(-80,395,1290),43,32,steel,12,v);
   part('side draught induction');
   for(const [i,z] of pots.entries()){
     const a=L(-127,287,z);
     line([a,[-10,707,z],[-42,711,z+(i%2?-6:6)],intake(z+(i%2?-7:7))],29,zinc,10);
     rod(intake(z+(i%2?-7:7)),[-218,711,z+(i%2?-7:7)],31,steel,10);
   }
   for(const z of [999,1207])casting(-148,z,[[668,42,49,10,steel],[741,42,49,10,zinc],[748,46,55,10,steel]]);
   // A single capsule perimeter keeps the foam and its red retaining lips flush.
   const outline=[];
   for(const sign of sides)for(let i=0;i<=10;i++){
     const a=i*Math.PI/10;
     outline.push([714+sign*68*Math.cos(a),airZ+sign*(229+68*Math.sin(a))]);
   }
   const Xs=[-349,-345,-337,-219,-209];
   B.begin('foam element',M([-277,714,airZ]),true);
   for(let j=0;j<outline.length;j++){
     const at=(x,n)=>M([x,...outline[n%outline.length]]);
     for(let i=0;i<4;i++)B.quad(at(Xs[i],j),at(Xs[i],j+1),at(Xs[i+1],j+1),at(Xs[i+1],j),[wall,red,foam,red][i]);
     for(const x of [-349,-209])B.tri(M([x,714,airZ]),at(x,j),at(x,j+1),x===-349?wall:oxide);
   }
   B.end();
   part('exhaust manifold');
   pots.forEach((z,i)=>line(pipe(i,z),20,cast,7));
   line([fire,[210,319,754],[172,273,641]],32,steel);
   part('water circuit');
   line(hoseA,22,cold);line(hoseB,22,cold);
   rod(hoseA.at(-1),hoseB[0],21,alloy,10);
   part('rear enclosure');
   // The hatch is glass only. The riveted compartment stays on the shell.
   box([0,485,-1667],[896,246,366],well);
   for(const s of sides){
     box([s*324,673,-1667],[248,130,366],well);
     box([s*324,738,-1667],[248,9,366],fine);
     box([0,673,-1667+s*156],[400,130,54],shell);
     box([0,738,-1667+s*156],[400,9,54],fine);
     // Enclose the spring dome and the outboard shock separately.
     casting(s*426,-1282,[[359,106,201,23,well],[553,105,199,25,shell],[657,104,159,37,shell],[695,102,125,37,lip],[709,97,108,44,shell]]);
     casting(s*520,-1338,[[364,59,94,28,well],[734,59,88,28,shell],[818,57,68,25,shell]]);
     box([s*617,775,-1290],[238,12,738],well);
     box([s*689,789,-1305],[14,72,854],well);
     box([s*536,557,-967],[83,393,266],shell);
     box([s*537,608,-1293],[80,324,677],shell);
     box([s*566,536,-812],[24,336,98],shell);
     box([s*508,592,-1635],[62,463,205],well);
     box([s*629,790,-1661],[205,22,178],shell);
     cap([s*522,792,-1338],54,32,shell,12);
     cap([s*522,824,-1338],32,9,steel,10);
   }
   part('inspection lid');
   box([0,747,-1667],[417,9,270],alloy);
   for(const s of sides)box([s*160,754,-1791],[21,6,25],steel);
   part('rear tools');
   // Soft storage sling. Fold depth changes between the lower seam and the open top.
   const cloth=(j,k,t)=>{
     const a=j/32,x=298*Math.cos(a*2*Math.PI),sn=Math.sin(a*2*Math.PI),w=Math.sin(18*a*Math.PI+1.2*k);
     return M([x*(.87+.15*t)+6*w,372+t*(197+Math.abs(x)*.31+6*w),-1041+sn*(76+28*t+13*w)]);
   };
   B.begin('tool sling',null,false,true);
   for(let j=0;j<32;j++)for(let k=0;k<5;k++){
     B.quad(cloth(j,k,k/5),cloth(j,k+1,(k+1)/5),cloth(j+1,k+1,(k+1)/5),cloth(j+1,k,k/5),k===4?steel:zinc);
   }
   B.end();
   line(Array.from({length:33},(_,i)=>cloth(i,5,1).map(x=>1000*x)),7,black);
   box([-121,580,-1038],[148,158,75],orange,[.21,0,-.19]);
   rod([-185,433,-792],[130,433,-792],55,navy,12);
 }else{
   part('valve cover fins');
   for(const x of cams){
     for(const d of [-42,-29,-15,0,15,29,42]){
       for(const s of sides){
         const a=Math.abs(d)<20?64:0;
         block(x+d,416,4.2,6,213-a,bright,1103+s*(213+a)/2);
       }
     }
     for(const s of sides){
       block(x,416,85,6,5,bright,1103+s*213);
       block(x,416,43,6,4,bright,1103+s*63);
       for(const z of [905,1035,1171,1301]){
         cap(L(x+48*s,401,z),9,5,steel,8,v);
         cap(L(x+48*s,406,z),5,5,bright,6,v);
       }
     }
     // Raised letters on the unribbed pads. Each stroke follows the inclined cover.
     const glyphs=['100100100100111','111101101101111','111010010010010','101101101101111','111100111001111'];
     for(const [j,g] of glyphs.entries())for(let r=0;r<5;r++){
       for(let c=0;c<3;c++)if(g[r*3+c]==='1'){
         let end=c;while(end<2&&g[r*3+end+1]==='1')end++;
         block(x+5*(r-2),416,5,5,5.6*(end-c+1),bright,1103+(j-2)*22+((c+end)*.5-1)*5.6);c=end;
       }
     }
   }
   part('filler neck');
   lathe(L(-80,426,1290),v,[[0,38,alloy],[3,40,bright],[10,41,alloy],[15,33,bright],[16,29,fine]],20);
   block(-80,438,18,7,95,bright,1290);
   hose([L(-118,409,1283),[65,812,1307],[0,815,1312],[-11,760,1329],[-19,626,1358]],8,cold);
   part('ignition');
   const dizzy=[259,631,792];
   lathe(dizzy,Y,[[-46,36,zinc],[4,34,steel],[8,41,rub],[36,40,black],[46,27,wall]],12);
   for(const [i,z] of pots.entries()){
     const h=L(0,354,z);
     cap(L(0,323,z),13,33,black,9,v);
     cap(h,10,10,steel,8,v);
     const lead=[253+i*12,681,781+i*9];
     cap(lead,7,15,rub);
     line([lead,[lead[0],714,811],[266+i*12,724+i*7,858],[271+i*12,732+i*9,z-42],L(4,386,z-12),L(0,363,z)],4,black);
     cap(L(0,335,z-31),6,11,alloy,6,v);
   }
   part('belt and sprockets');
   for(const [x,h,r] of [[-80,364,57],[80,364,57],[0,0,64],[-66,170,31]]){
     const p=L(x,h,1379);
     lathe(p,Z,[[-23,r-5,black],[0,r,rub],[2,r-2,steel],[4,r*.86,black],[5,r*.55,rub],[9,r*.34,steel],[12,r*.25,zinc]],20);
     cap(add(p,[0,0,12]),10,7,alloy,6,Z);
     for(let j=0;j<6;j++){
       const a=j*Math.PI/3;
       rod(add(p,[r*.24*Math.cos(a),r*.24*Math.sin(a),6]),add(p,[r*.86*Math.cos(a),r*.86*Math.sin(a),6]),r*.062,steel,5);
     }
   }
   const belt=[[-133,351],[-137,364],[-120,404],[-80,421],[80,421],[120,404],[137,364],[135,352],[62,-16],[44,-46],[0,-64],[-45,-45],[-62,-14],[-97,170],[-133,351]];
   for(let j=1;j<belt.length;j++){
     const h=(i,z)=>L(...belt[i],z);
     plate([h(j-1,1355),h(j,1355),h(j,1379),h(j-1,1379)],L(0,220),black);
   }
   part('alternator');
   lathe([-142,499,1222],Z,[[0,48,steel],[7,56,alloy],[28,53,zinc],[99,55,steel],[115,55,alloy],[121,28,steel],[175,19,zinc],[183,35,black],[200,35,steel]],14);
   for(const s of sides)line([[-142+s*26,499+s*19,1415],[s*52,381+s*38,1415]],5,black);
   part('Dellorto carburettors');
   for(const [i,z0] of pots.entries()){
     const z=z0+(i%2?-7:7),neck=intake(z);
     lathe(neck,X,[[-98,37,zinc],[-93,36,alloy],[-81,34,wall],[-72,34,steel],[-34,34,zinc],[-24,38,alloy],[-18,37,black],[-13,39,zinc],[-6,37,steel],[1,33,alloy],[9,32,zinc]],12);
     for(const s of sides)stud([-128,740,z+s*17],4);
     rod([-76,728,z],[-16,730,z0],7,fine,6);
     rod([-16,730,z0],L(-109,318,z0),6,alloy,6);
     cap([-69,731,z],10,23,steel,8);cap([-69,754,z],7,6,brass,6);
     rod([-213,772,z],[-203,772,z],4,bright);
   }
   for(const z of [999,1207]){
     casting(-156,z,[[745,41,42,8,steel],[754,40,42,9,alloy],[759,32,34,8,zinc]]);
     bolts(-156,z,754,32,33,3.5);
     cap([-158,759,z],20,6,steel,10);cap([-158,765,z],14,8,brass,6);
     for(const s of sides){
       cap([-184,751,z+s*25],6,20,brass,6);
       cap([-112,746,z+s*23],4,14,bright,6);
     }
     cap([-198,752,z],12,29,steel,8);cap([-198,781,z],9,6,brass,6);
   }
   part('linkage and braided feed');
   rod([-102,754,913],[-102,754,1295],4,bright);
   rod([-104,755,1103],[-111,793,1103],6,brass);
   rod([-125,774,1096],[-95,774,1096],9,steel);
   const coil=Array.from({length:52},(_,i)=>[-107+5*Math.sin(i*1.36),787+5*Math.cos(i*1.36),1104+i*1.65]);
   line(coil,1.4,brass,4);
   line([[-109,793,1103],[-105,805,1025],[-30,828,813],[98,824,663]],3,black);
   hose([[-198,774,999],[-198,774,1207]],7,rub);
   hose([[-198,776,1207],[-203,809,1224],[-257,822,1254],[-375,824,1267],[-442,808,1240],[-475,810,1000],[-466,818,684]],6.5,fine);
   for(const z of [999,1207])rod([-198,775,z-18],[-198,775,z+16],10,oxide);
   for(const x of [-214,-341])for(const z of [898,1103,1304]){
     box([x,785,z],[14,8,48],oxide);
     for(const s of sides)stud([x,789,z+s*16],3);
   }
   for(let j=0;j<31;j++)box([-278,782,894+14*j],[106,1.3,1.8],wall);
   for(let i=0;i<4;i++){
     const z=pots[i],p=L(-128,290,z);
     rod(p,add(p,[-17,9,0]),36,zinc,8);
     cap(add(p,[-7,27,0]),7,9,bright,6);
     const x=-89+i*3;rod([x,726,z-18],[x,726,z+18],9,steel,6);
   }
   // Leads and clamp lands. The static wires bridge the distributor and plug valley.
   line([[311,743,834],[326,774,851],[326,790,1074],[325,777,1293],[312,743,1330]],5,black);
   for(const z of [964,1204])rod([319,761,z],[360,780,z],5,zinc);
   part('water hoses');
   for(const a of [hoseA,hoseB])for(const b of [a,a.slice().reverse()]){
     band(b[0],b[1],.31,11,24,bright,12);band(b[0],b[1],.64,4,22.9,navy,12);
   }
   lathe([22,786,1584],Y,[[0,28,rub],[10,27,steel],[14,37,zinc],[23,37,steel],[25,34,zinc]],16);
   box([22,806,1584],[88,7,15],zinc);
   cap([22,810,1584],9,3,brass);
   hose([[49,794,1584],[189,802,1593],[235,800,1560],[300,790,1490],[329,759,1388]],5,ivory);
   hose([[-301,384,1559],[-295,369,1497],[-196,389,1455],[-98,492,1434],[-64,554,1369]],21,navy);
   cap([0,550,1559],140,-29,black,18,Z);
   arc([0,550,1527],X,Y,139,7,rub,26);
   for(let i=0;i<7;i++){
     const a=i*2*Math.PI/7;
     rod([0,550,1526],[128*Math.cos(a),550+128*Math.sin(a),1526],13,wall,5);
   }
   cap([0,550,1531],41,-28,steel,10,Z);
   for(let i=0;i<20;i++)box([0,390+i*18,1559],[628,4,4],steel);
   part('bulkhead');
   for(const y of [761,811])line([[-315,y,639],[-262,y+7,658],[96,y+7,658],[177,y+18,647],[319,y+18,646]],4,zinc);
   for(const x of [-258,-157,50,182,288])box([x,801,657],[12,85,11],wall);
   for(const s of sides){
     const x=s*411;
     cap([x,832,towerZ],19,8,alloy,12);
     cap([x,840,towerZ],12,10,steel,6);
     for(let j=0;j<6;j++)stud([x+52*Math.sin(j*Math.PI/3),818,towerZ+52*Math.cos(j*Math.PI/3)],5);
     for(let j=0;j<10;j++)cap([s*590,807,679+98*j],4,2,zinc);
     for(let j=0;j<6;j++)cap([s*660,795,733+j*144],16,2,shadow,10);
     for(const z of [836,1354])rod([s*596,816,z],[s*718,795,z],8,shell);
     box([s*631,791,1623],[150,27,38],shell);
     rod(rail(s),[s*314,853,towerZ],17,zinc);
     band(rail(s),[0,853,towerZ],.217,17,18,steel,6);
     for(const j of [0,1,2])stud([s*(149+j*166),816,1632],5);
     box([s*553,795,962],[22,15,619],lip);
     for(const z of [721,1405])box([s*499,789,z],[114,8,11],fine);
   }
   for(const x of [364,437,510]){
     lathe([x,786,793],Y,[[0,16,steel],[12,17,steel],[15,27,ceramic],[53,27,ivory],[58,24,ceramic],[60,27,rub],[71,27,black]],10);
     line([[x,791,777],[x,806,726],[x-30,810,692],[x-45,814,651]],5,rub);
   }
   casting(-256,1460,[[544,75,66,9,well],[699,73,67,7,alloy],[705,74,69,8,bright]]);
   for(const s of sides)stud([-257+s*54,705,1413]);
   casting(-486,805,[[787,58,91,11,wall],[822,58,91,11,steel],[832,54,86,10,black]]);
   badge(-486,834,805,79,83,zinc,black,6);
   line([[-462,822,891],[-469,807,931],[-519,813,1026],[-520,805,1437],[-492,800,1552]],7,rub);
   box([0,819,1631],[109,8,43],steel);
   arc([0,826,1630],X,Z,14,4,black,10);
   for(const x of [-38,38])stud([x,824,1632]);
   part('rear service panel');
   for(const s of sides){
     for(const x of [219,431])for(let j=0;j<5;j++)stud([s*x,743,-1502-j*82],3.6,zinc);
     for(const z of [-1510,-1830])for(let j=0;j<4;j++)stud([s*(46+j*101),743,z],3.6,zinc);
     box([s*125,748,-1525],[62,9,19],zinc);
     rod([s*125-32,755,-1531],[s*125+32,755,-1531],5,bright);
     cap([s*522,834,-1338],19,8,alloy,10);
     cap([s*522,842,-1338],12,7,steel,6);
     for(const z of [-1302,-1374])stud([s*522,825,z],6);
     box([s*481,554,-1650],[35,370,385],shell);
     box([s*453,743,-1667],[11,10,370],zinc);
   }
   // Inspection recess, seen with the access plate removed in the comparison viewer.
   part('recess');
   box([0,610,-1667],[399,6,257],shell);
   casting(115,-1719,[[613,73,64,12,oxide],[666,72,65,12,orange],[673,66,60,10,red]]);
   box([115,674,-1708],[143,7,13],bright);
   lathe([-139,612,-1596],Y,[[0,22,steel],[13,21,black],[18,12,brass],[27,10,brass]],10);
   line([[-139,639,-1596],[-151,651,-1626],[-140,633,-1713],[-114,628,-1754],[-13,629,-1772],[60,641,-1763]],6,black);
   band([-139,639,-1596],[-151,651,-1626],.48,14,8,red);
   for(const s of sides)box([s*184,681,-1667],[27,8,251],zinc);
   part('inspection lid');
   for(const s of sides){
     cap([s*160,756,-1791],8,5,brass,8);
     box([s*160,761,-1791],[11,2,2],steel);
   }
   part('spare and stowage');
   for(const s of sides){
     line([[s*298,374,-1180],[s*330,389,-1180],[s*336,404,-1188]],6,alloy);
     for(const k of [0,1])rod([s*102-18,750+k*31,-1173],[s*102+18,750+k*31,-1173],5,zinc);
     box([s*18,981,-1280],[5,14,68],bright);


   }
   cap([0,672,-1381],46,-13,rub,14,Z);
   for(let j=0;j<8;j++){
     const a=j*Math.PI/4,point=(r,z)=>[r*Math.sin(a),672+r*Math.cos(a),z];
     rod(point(47,-1387),point(139,-1386),14,wall,6);
     if(j%2===0)cap(point(34,-1394),7,-5,steel,6,Z);
   }
   for(const y of [746,759])rod([-31,y,-1506],[31,y,-1506],5,zinc);
   for(const x of [-29,29])rod([x,746,-1506],[x,759,-1506],4,zinc);
   for(const s of sides){
     rod([s*202,544,-878],[s*287,604,-962],8,black);
     rod([s*287,604,-962],[s*297,647,-1038],8,rub);
     rod([s*299,646,-1038],[s*450,772,-1148],8,rub);
     arc([s*300,648,-1039],X,Y,15,3,alloy,10);
     rod([s*282,617,-1021],[s*298,647,-1038],8,steel);
     for(const z of [-1350,-1260,-1200])box([s*423,711,z],[140,6,14],fine);
     box([s*421,369,-886],[172,14,268],shell);
     box([s*538,368,-878],[84,21,325],well);
   }
   for(const s of sides){
     rod([s*35,673,-1244],[s*35,673,-1207],9,black);
     rod([0,673+s*35,-1244],[0,673+s*35,-1207],9,black);
   }
   box([-121,657,-1056],[148,22,81],ceramic,[.21,0,-.19]);
   box([-126,670,-1059],[58,9,21],wall,[.21,0,-.19]);
   box([-118,624,-991],[124,34,4],ivory,[.21,0,-.19]);
   for(const x of [-153,-112,-71])box([x,622+(x+114)*-.19,-986],[28,21,3],navy,[.21,0,-.19]);
   casting(403,-920,[[363,52,68,10,rub],[546,54,70,10,wall],[563,47,63,11,black]]);
   box([404,453,-849],[22,174,6],ivory);
   cap([405,562,-880],19,14,ceramic,10);
   cap([400,561,-948],38,22,rub,10);
   cap([400,583,-948],23,42,black,10);
   line([[416,595,-956],[441,597,-977],[469,526,-1010],[453,389,-1152]],5,black);
   part('extinguisher mount');
   box([-16,372,-792],[436,18,115],fine);
   for(const x of [-190,-100,-10,80,170])cap([x,381,-743],7,3,steel);
   for(const x of [-130,77]){
     arc([x,433,-792],Y,Z,56,6,alloy,16);
     box([x,484,-778],[24,14,30],steel);
   }
   lathe([125,433,-792],X,[[0,55,navy],[18,48,blue],[30,30,blue],[31,14,brass],[60,12,zinc]],12);
   rod([174,434,-792],[223,498,-789],5,red);
   rod([178,434,-792],[240,450,-792],5,oxide);
   hose([[171,433,-792],[201,410,-795],[229,384,-812],[376,378,-835]],5,black);
   box([-29,485,-777],[119,8,39],ceramic);
   box([-29,490,-765],[106,2,5],red);
   for(let j=0;j<6;j++)box([-68+16*j,490,-783],[11,2,14],navy);
 }
 B.tag=prev[0];B.unit=prev[1];
 if(!service)return {x0:-.14,x1:.14,z0:1.399,z1:.879,y0:.232,top:.81,axis169:'z',gb:null,ex:[M(fire)]};
}

// The bonnet pressing follows its own hinge. The rear service cover is fixed to the floor.
function shLid184(B,A){
 const white=[.599,.636,.631],edge=[.295,.341,.369],grey=[.121,.134,.153];
 const p=(x,u,h=0)=>[x*.001,(xeLine165(u,shHood182)-8*(x/650)**2-12-h)*.001,A-.001*u];
 const rail=(a,b,r,k)=>ckCyl(B,a,b,r*.001,k,7,true);
 for(const s of [-1,1]){
   const X=s*505;
   const path=[[X,-532],[X,-319],[X,0],[X,319],[X,440],[0,440]];
   for(let i=1;i<path.length;i++)rail(p(...path[i-1]),p(...path[i]),10,white);
   rail(p(X,-532),p(0,-532),10,white);
   const web=[[X,-370],[s*254,-213],[s*66,-37],[s*261,159],[X,349]];
   for(let i=1;i<web.length;i++)rail(p(...web[i-1],3),p(...web[i],3),9,white);
   const x=s*464;
   ckBox(B,p(x,399,4),[.053,.011,.089],edge,[.028,0,0]);
   for(const d of [-22,22])rail(p(x,399+d,7),p(x,399+d,16),6,grey);
   rail(p(x,399,16),p(x,466,24),9,white);
   rail(p(x,466,24),p(x,494,10),8,edge);
   rail(p(x-23,494,10),p(x+23,494,10),7,grey);
 }
 rail(p(-65,-37,3),p(65,-37,3),9,white);
}
// Each tube endpoint is an expression in body or wheel space. Keep the
// road physics and steering transforms supplied by the existing vehicle.
function shFront184({i,q,qn,qb,z,ht,tube,seat,sc,top,LBJ,C,along,mix}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,sh184:name,wheel:i});
 const pivot=qb(.262,.223,z+.038),joint=mix(LBJ,pivot,.293),anchor=qb(.323,.261,z+.393);
 piece('lower arm',LBJ,pivot,.019,C.arm,6);
 piece('reinforcement',along(LBJ,pivot,.045),qb(.262,.223,z-.016),.015,C.arm,5);
 piece('adjuster',mix(LBJ,pivot,.52),mix(LBJ,pivot,.79),.022,C.rod,6);
 piece('inner bush',qb(.262,.223,z-.035),qb(.262,.223,z+.059),.029,C.bush);
 piece('tie bar',joint,anchor,.012,C.bar);
 piece('tie sleeve',along(joint,anchor,.061),along(joint,anchor,.157),.014,C.rod,6);
 for(const [a,b] of [[joint,anchor],[anchor,joint]])piece('spherical end',a,along(a,b,.043),.021,C.hat);
 piece('chassis clevis',anchor,qb(.323,.303,z+.43),.03,C.arm,4);
 piece('strut tube',sc,seat,.031,C.damp,10);
 piece('fixed spring pan',along(seat,sc,.023),seat,.047,C.damp,12);
 piece('strut decal',mix(sc,seat,.47),mix(sc,seat,.6),.032,[.017,.152,.401],10);
 piece('stub axle',LBJ,qn(.119,-.017,.01),.032,C.up);
 piece('hose',q(.109,.033,-.064),along(sc,top,.066),.005,C.boot,6);
 return joint;
}
function shLinks184({i,qn,qb,z,ht,tube,C,damper,spring,along,mix}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,sh184:name,wheel:i});
 const ax=(x,y,d)=>qn(ht-x,y,d),low=ax(.449,-.068,.012),high=ax(.161,.093,.029);
 piece('lower clevis',ax(.449,0,0),low,.026,C.axle,4);
 piece('upper clevis',ax(.161,0,0),high,.023,C.axle,4);
 for(const [tag,a,b] of [['lower link',low,qb(.443,.232,z+.556)],['upper link',high,qb(.416,.347,z+.281)]]){
   piece(tag,a,b,.015,C.arm);
   for(const [p,t] of [[a,b],[b,a]]){
     piece('rod end',p,along(p,t,.032),.022,C.hat);
     piece('adjuster',along(p,t,.036),along(p,t,.079),.017,C.rod,6);
   }
   piece('box mount',b,along(b,a,-.054),.026,C.axle,4);
 }
 // Separate coil platforms and outboard telescopic dampers.
 const pad=ax(.405,.051,0),cap=qb(.405,.667,z),foot=ax(.497,-.05,-.077),head=qb(.515,.788,z-.059);
 piece('spring plinth',ax(.405,0,0),pad,.049,C.axle,8);
 piece('coil seat',pad,along(pad,cap,.015),.073,C.hat,12);
 piece('coil cup',cap,along(cap,pad,.026),.075,C.bush,12);
 spring(along(pad,cap,.015),along(cap,pad,.026),.059,.009,6);
 piece('stop',cap,along(cap,pad,.093),.034,C.bush);
 piece('shock bracket',ax(.497,0,0),foot,.024,C.axle,4);
 piece('eye bolt',ax(.526,-.05,-.077),ax(.462,-.05,-.077),.013,C.hat,6);
 const len=damper(foot,head,.023);
 piece('shock body',foot,along(foot,head,len),.025,C.damp,10);
 piece('shock guard',head,along(head,foot,.148),.028,C.boot,10);
 piece('axle flange',qn(.12,0,0),qn(.157,0,0),.059,C.hat,12);
}
function shAxle184({q0,tube,C}){
 const piece=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,sh184:name});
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
}
