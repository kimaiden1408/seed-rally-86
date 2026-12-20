// Build 192 • Felucca 14T, early Renault 5 Turbo Group 4.
// Coordinates in millimetres, +X to vehicle left and +Z towards the nose.
// The large assemblies deform with the body. Finer hardware shares the
// workshop detail mesh, including damage when a panel opens on stage.
function feBay192(B,service,out,tips){
 const prev=[B.tag,B.unit],part=k=>{B.tag=k;B.unit='fe192.'+k};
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
 const paint=[.466,.018,.013],enamel=[.742,.044,.023],flange=[.253,.009,.006],gold=[.726,.438,.068],graphite=[.066,.071,.084],web=[.26,.177,.091],chrome=[.76,.793,.809];
 const aft=[0,0,-1];
 // The front wheel sits nose-down. The second wheel is secured to
 // a removable cover. Both have eight rounded spokes and four holes.
 function spare(p,angle,fine,back){
   const n=[0,Math.cos(angle),Math.sin(angle)],v=cross(X,n);
   const f=(x,y,z)=>madd(madd(madd(p,X,x),v,z),n,y);
   const a=(r,t,h)=>f(r*Math.cos(t),h,r*Math.sin(t));
   const N=back?32:24;
   if(!fine){
     lathe(p,n,[[-89,208,black],[-82,264,rub],[-66,288,black],[62,288,rub],[82,274,graphite],[91,230,rub],[90,189,black],[85,181,steel],[77,166,graphite],[41,159,wall],[7,152,black]],N);
     lathe(p,n,[[5,78,wall],[62,84,graphite],[74,61,steel],[74,31,graphite],[55,31,black]],16);
     for(let i=0;i<8;i++){
       const t=i*Math.PI/4;
       sweep([[a(57,t,53),26,graphite],[a(95,t+.025,62),25,steel],[a(128,t+.036,59),21,graphite],[a(164,t+.045,45),26,steel]].map(([c,r,k])=>[c,r,k,norm(sub(a(156,t,0),p))]),7);
     }
   }else{
     for(const y of [-37,5,46])arc(f(0,y,0),X,v,288,2.2,black,32);
     for(const [r,h,k] of [[180,85,zinc],[195,90,wall],[249,87,wall],[279,74,wall]])arc(f(0,h,0),X,v,r,2.2,k,32);
     for(let j=0;j<48;j++){
       const t=j*Math.PI/24;
       for(const h of [-57,18])rod(a(288,t,h),a(288,t+.04,h+36),1.8,black,4,false);
     }
     for(let j=0;j<4;j++){
       const t=Math.PI*(j+.5)/2;
       lathe(a(52,t,74),n,[[0,13,zinc],[2,12,alloy],[2,9,bright],[3,8,black]],8);
     }
     if(!back){cap(f(0,52,0),13,27,zinc,8,n);rod(f(-32,80,0),f(32,80,0),6,brass,6)}
   }
 }

 // Front service bay, viewed from the nose. Return air exits behind
 // two electric fans through the flared aluminium deflector.
 const wheel=[-25,602,1304];
 part('front spare');
 spare(wheel,.362,service,false);
 if(!service){
   part('front structure');
   box([0,392,1294],[650,21,591],flange);
   for(const s of sides){
     box([s*208,449,1297],[33,49,516],paint,[.33,0,0]);
     casting(s*312,1458,[[398,21,105,14,flange],[624,21,96,12,paint],[664,20,79,9,enamel]]);
     box([s*327,536,1714],[17,324,232],paint);
     // Shallow painted returns follow the high front tubs under the lid.
     const arch=[[988,739],[1128,733],[1231,756],[1295,773],[1363,783],[1458,788],[1553,781],[1623,764],[1685,745],[1774,698],[1868,644]];
     for(let i=1;i<arch.length;i++){
       const [z,y]=arch[i-1],[b,h]=arch[i];
       const p=[s*333,y,z],q=[s*333,h,b];
       plate([p,q,[s*618,h+1,b],[s*618,y+1,z]],[0,200,z],paint);
       plate([p,q,[s*333,378,b],[s*333,378,z]],[s*660,618,z],flange);
       rod(p,q,5,enamel,6);
     }
   }
   part('radiator');
   box([0,508,1758],[617,315,48],graphite);
   box([0,682,1758],[654,39,67],alloy);
   box([0,352,1758],[656,35,62],zinc);
   for(const s of sides){
     box([s*310,507,1757],[28,315,54],zinc);
     rod([s*148,514,1739],[s*148,514,1696],132,black,14);
     rod([s*148,514,1699],[s*148,514,1662],47,steel);
   }
   // Rolled duct with a wider mouth at its crest.
   for(const s of sides){
     const a=[s*313,697,1732],b=[s*293,725,1581],c=[s*311,363,1712],d=[s*289,442,1614];
     plate([a,b,d,c],[0,493,1651],zinc);plate([a,b,d,c],[s*450,492,1651],alloy);
     rod(a,b,4,bright,5);
   }
   for(const t of [1530,1780])plate([[-293,725,1581],[293,725,1581],[289,442,1614],[-289,442,1614]],[0,563,t],alloy);
   rod([-293,725,1581],[293,725,1581],4,bright,6);
   part('air intakes');
   for(const s of sides){
     const x=s*411;
     casting(x,1185,[[737,51,78,26,black],[771,54,83,32,rub],[795,68,100,32,wall],[804,66,98,30,rub],[805,58,90,23,graphite],[784,54,85,21,black]]);
   }
   part('hydraulics');
   for(let j=0;j<2;j++){
     const z=1226+j*138;
     lathe([299,668,z],Y,[[0,23,black],[16,28,steel],[57,32,brass],[88,32,ivory],[91,35,ceramic],[96,31,bright],[100,24,black],[111,23,rub]],10);
   }
 }else{
   part('cooling hardware');
   badge(0,703,1759,179,35,bright,red,2);
   for(const s of sides){
     const x=s*148;
     box([x,703,1756],[106,4,62],zinc);
     bolts(x,1756,705,46,24,4);
     cap([s*308,662,1458],26,7,rub,10);
     stud([s*308,669,1458],11);
     arc([x,514,1691],X,Y,129,6,wall,20);
     for(let j=0;j<7;j++){
       const t=j*2*Math.PI/7,f=(a,d)=>[x+a*Math.cos(t+d),514+a*Math.sin(t+d),1687-a*.039];
       plate([f(38,0),f(118,.20),f(119,.53),f(39,.65)],[x,514,1870],graphite);
     }
     for(let j of [-1,1])rod([x+j*97,624,1701],[x-j*97,405,1701],6,rub,6);
     for(let j=0;j<6;j++)stud([x-91+36*j,702,1734],3);
     for(const z of [1092,1656,1727]){
       box([s*325,698,z],[15,10,26],enamel);
       stud([s*324,703,z],4);
     }
   }
   for(let j=0;j<27;j++)box([0,375+j*10.8,1732],[594,3,5],steel);
   hose([[-304,680,1751],[-311,681,1723],[-314,668,1644],[-308,576,1593],[-311,441,1473]],19);
   lathe([-307,662,1639],Y,[[0,20,steel],[72,14,zinc],[75,20,alloy],[82,21,bright]],9);
   hose([[292,354,1757],[315,364,1701],[304,366,1434],[314,353,1020]],18);
   part('brake lines');
   for(let j=0;j<2;j++){
     const z=1226+j*138;
     cap([299,727,z],34,6,ivory,12);
     box([299,674,z],[69,5,17],zinc);
     line([[299,676,z],[321,657,z],[314,628,z-36],[314,601,1040],[208,599,985]],5,steel);
   }
   for(let j=0;j<2;j++){
     box([298,662,1226+138*j],[70,13,34],zinc);
     box([325,678,1226+138*j],[9,47,34],steel);
     cap([299,773,1226+138*j],13,7,wall);
   }
   box([309,656,1576],[51,35,118],black);
   for(let j=0;j<5;j++){
     box([309,676,1532+j*22],[39,9,15],ivory);
     box([297,682,1532+j*22],[11,5,9],j===1?red:steel);
   }
   for(const s of sides){
     line([[s*286,670,983],[s*317,702,1055],[s*319,715,1276],[s*318,674,1463],[s*314,671,1562],[s*321,637,1691]],7,black);
     box([s*414,746,1694],[80,2,62],ceramic,[.49,0,0]);
     rod([s*303,718,1310],[s*329,716,1310],5,zinc,6);
     for(const z of [1350,1458,1533]){
       const y=z===1350?784:z===1458?790:785;
       cap([s*403,y,z],9,4,flange);
       stud([s*403,y+4,z],5);
     }
     line([[s*548,744,1054],[s*548,756,1210],[s*548,784,1325],[s*548,796,1458],[s*548,790,1520],[s*548,761,1661],[s*548,731,1713]],5,black);
     for(let j=0;j<2;j++)box([s*412,789-j*5,1181],[101,2,161],rub);
   }
 }

 // Behind the glazed bulkhead. Longitudinal Cleon-Fonte engine and
 // transaxle. Vehicle right is on the right when seen through the hatch.
 const lead=[.927,.534,.019],oxide=[.24,.117,.073],stove=[.149,.122,.122];
 const down=[[-159,529,-1135],[-184,485,-1171],[-236,449,-1224],[-292,360,-1297],[-309,272,-1336],[-277,252,-1357]];
 const gear=[0,324,-926];
 if(!service){
   part('rear structure');
   for(const s of sides){
     const x=437*s;
     casting(x,-972,[[225,81,133,18,flange],[415,80,119,16,paint],[642,61,92,19,paint],[718,58,85,11,paint],[731,67,92,9,enamel]]);
     box([s*508,574,-985],[47,334,802],flange);
     box([s*514,726,-913],[31,72,717],paint);
     box([s*511,691,-1178],[31,47,366],paint);
     box([s*492,766,-968],[34,21,809],paint);
     box([s*417,349,-1248],[138,19,327],paint);
     box([s*376,479,-698],[176,19,297],paint);
     box([s*468,766,-913],[17,18,702],flange);
   }
   box([0,644,-564],[974,270,13],flange);
   box([0,771,-583],[957,29,37],black);
   rod([-422,704,-1040],[422,704,-1040],15,wall,12);
   part('block');
   casting(0,-730,[[198,78,137,12,wall],[237,99,176,25,steel],[323,105,176,18,wall],[461,105,178,16,graphite],[468,113,178,17,black],[549,111,174,21,zinc],[568,110,169,19,alloy]]);
   casting(-5,-733,[[566,84,169,13,black],[581,86,168,13,steel],[585,82,166,14,alloy],[651,68,157,29,zinc],[663,49,146,21,alloy]]);
   lathe([-14,660,-807],Y,[[0,26,zinc],[24,25,alloy],[25,33,black],[38,33,rub],[42,29,black]]);
   part('transaxle');
   lathe(gear,aft,[[-72,146,steel],[-46,151,zinc],[29,118,steel],[148,111,zinc],[163,100,steel],[279,87,zinc],[337,76,steel],[385,69,zinc],[398,53,steel]],12);
   for(const s of sides)rod([s*73,284,-972],[s*169,284,-972],78,steel,10);
   part('induction');
   rod([192,638,-591],[192,638,-880],56,alloy,12);
   for(let j=0;j<4;j++)line([[175,634,-608-j*78],[146,609,-608-j*78],[102,526,-605-j*78]],23,zinc);
   hose([[192,638,-858],[204,632,-916],[248,618,-947],[339,599,-947],[448,593,-895]],33,zinc,9);
   box([398,575,-750],[130,189,283],steel);
   part('injection');
   lathe([278,446,-1123],Y,[[0,98,steel],[79,106,zinc],[86,111,alloy],[99,111,zinc],[108,92,steel],[153,90,rub],[174,75,black]],14);
   rod([95,521,-1125],[268,521,-1125],45,black,10);
   lathe([84,450,-1297],X,[[0,64,black],[14,86,rub],[225,86,wall],[244,60,rub],[260,54,black]],14);
   hose([[328,450,-1297],[404,476,-1295],[498,507,-1283]],52,rub);
   // Oval intake neck and lid over the air metering assembly.
   const sn=[[219,477,-1296,58,51],[219,568,-1294,36,38],[228,650,-1275,53,51],[256,681,-1209,87,90],[270,679,-1152,103,121],[270,689,-1152,106,123],[270,700,-1152,88,106],[270,705,-1152,53,64]];
   const rings=sn.map(([x,y,z,rx,rz])=>Array.from({length:16},(_,i)=>M([x+rx*Math.cos(i*Math.PI/8),y,z-rz*Math.sin(i*Math.PI/8)])));
   B.begin('metering hood',null,true,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<16;j++){
     const a=rings[i-1],b=rings[i],h=(j+1)%16;B.quad(a[j],a[h],b[h],b[j],i===5?graphite:i===6?black:rub);
   }
   for(let j=1;j<15;j++){const a=rings[0],b=rings.at(-1);B.tri(a[0],a[j+1],a[j],black);B.tri(b[0],b[j],b[j+1],wall)}
   B.end();
   part('drive');
   rod([121,589,-844],[121,589,-952],63,zinc,12);
   rod([8,477,-889],[8,477,-959],69,steel,14);
   rod([0,366,-908],[0,366,-944],53,steel,12);
   part('turbo');
   box([-114,607,-786],[12,215,409],stove);
   for(let j=0;j<4;j++){
     const z=-600-j*78;
     line([[-89,510,z],[-156,556,z],[-218+18*j,604-13*j,z-33],[-211+24*j,613-11*j,z-86],[-204+25*j,595,-978],[-164,573,-1044]],21,stove,8);
   }
   box([-163,563,-1042],[111,57,107],stove);
   lathe([28,525,-1123],[-1,0,0],[[-48,41,alloy],[-34,64,alloy],[-12,80,zinc],[25,77,alloy],[35,45,steel],[91,43,oxide],[102,75,stove],[138,85,stove],[176,82,stove],[194,50,oxide]],14);
   rod([-239,607,-999],[-239,607,-1133],46,zinc,12);
   line(down,36,cast,10);
   rod([-284,252,-1357],[333,252,-1357],64,steel,12);
   const stub=[366,241,-1435],tail=[[305,252,-1357],[349,251,-1372],stub];
   line(tail,32,zinc,9);
   const runs=[down,tail].flatMap(a=>a.slice(1).map((p,j)=>[M(a[j]),M(p)]));
   out.exhaust={ends:[M(stub)],tips,runs,boxes:[[-.284,.333,.188,.316,-1.293,-1.421]],seq:runs.map(q=>[2,...q])};
   part('fluids');
   casting(-359,-739,[[493,75,121,13,steel],[662,77,124,13,zinc],[677,71,118,14,alloy]]);
   cap([-360,675,-786],36,19,bright,12);
   out.rear.push('transaxle','brace','towers','turbocharger','mechanical injection','removable spare shelf');
   out.tops169=[{z0:1.458,xt:.312,yT:.664},{z0:-.972,xt:.437,yT:.731}];
   [B.tag,B.unit]=prev;
   return {x0:-.247,x1:.235,y0:.198,top:.702,z0:-.556,z1:-.909,axis169:'z',gb:{x0:-.15,x1:.15,z0:-.869,z1:-1.324,y0:.173,top:.475}};
 }

 part('ignition');
 lathe([84,581,-646],Y,[[0,34,graphite],[46,35,wall],[53,39,oxide],[96,35,oxide],[101,24,heat]],12);
 for(let i=0;i<4;i++){
   const z=-608-i*80,x=84+20*Math.sin(i*1.57),h=698+7*i,t=-646+20*Math.cos(i*1.57);
   rod([x,677,t],[x,h,t],7,rub,7);
   const u=i<2?58:99;
   line([[x,h,t],[u,h+5,t-8],[42,h-2,z],[31,682,z],[36,664,z]],5,i>0?edge:blue,6);
   cap([36,659,z],9,18,rub);
   stud([-43,662,z],5);
 }
 line([[79,680,-646],[111,710,-667],[231,710,-690],[284,691,-848],[352,641,-911],[376,618,-870]],4,lead);
 badge(-27,664,-676,39,122,graphite,bright,5);
 for(let j=0;j<10;j++){
   const t=Math.PI*j/5;
   cap([-14+31*Math.cos(t),687,-807+31*Math.sin(t)],3,11,wall,5);
 }
 part('drive belt');
 const pulley=(x,y,z,r)=>{
   lathe([x,y,z],aft,[[0,r,steel],[4,r+3,alloy],[8,r,black],[19,r,black],[22,r+3,zinc],[25,r,alloy],[25,r*.8,zinc],[20,r*.62,steel],[20,16,graphite],[31,10,zinc]],16);
   cap([x,y,z-31],8,6,bright,6,aft);
 };
 for(let i=0;i<12;i++){
   const t=i*Math.PI/6;
   box([121+44*Math.cos(t),589+44*Math.sin(t),-952],[28,11,5],wall,[0,0,t]);
 }
 arc([121,589,-942],X,Y,62,5,bright);
 pulley(121,589,-957,30);pulley(8,477,-957,61);pulley(0,366,-957,49);
 for(const [x,y,u,v] of [[151,587,43,342],[99,612,-38,520],[-53,474,-49,364]]){
   box([(x+u)/2,(y+v)/2,-971],[9,Math.hypot(x-u,y-v),13],rub,[0,0,Math.atan2(x-u,v-y)]);
 }
 rod([145,572,-948],[55,484,-948],8,zinc,6);
 rod([83,631,-925],[-41,574,-925],9,alloy,6);
 for(const z of [-971,-1010,-1044,-1097,-1137,-1177,-1217,-1257,-1297]){
   const r=z>-1080?116:z>-1210?103:z>-1250?94:82;
   rod([0,324,z],[0,324,z+6],r,zinc,12,false);
   for(const s of sides)cap([s*41,321+r*.91,z+3],5,7,bright,6);
 }
 box([0,429,-1114],[13,16,197],steel);box([0,406,-1251],[12,14,103],steel);
 part('charge cooler');
 for(let j=0;j<18;j++)box([398,672,-623-j*14],[128,4,6],zinc);
 for(const s of sides)box([398,597,-745+s*134],[132,186,22],alloy);
 hose([[16,469,-1119],[48,432,-1098],[249,408,-1054],[311,441,-940],[336,517,-821]],28,steel,9);
 for(const z of [-612,-778,-855])cap([192,689,z],7,9,bright,6);
 badge(192,695,-719,46,89,zinc,ceramic,2);
 part('wastegate');
 lathe([-239,607,-1105],aft,[[0,47,alloy],[18,49,zinc],[27,46,bright],[45,32,zinc],[49,16,steel],[54,12,oxide],[74,5,brass]],12);
 rod([-239,607,-1176],[-183,516,-1185],4,steel);
 rod([-235,598,-1071],[-170,556,-1088],11,wall,6);
 arc([-126,525,-1123],Y,Z,65,17,stove,16);arc([46,525,-1123],Y,Z,57,16,alloy,16);
 rod([-116,715,-989],[-116,715,-587],10,cast,5);
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   const f=(x,r)=>[x,525+r*Math.sin(a),-1123+r*Math.cos(a)];
   rod(f(-87,55),f(-63,55),6,steel,6);
   rod(f(-64,55),f(-56,55),8,bright,6);
   rod(f(54,55),f(65,55),5,zinc,6);
   rod([-9,525+54*Math.cos(a),-1123+54*Math.sin(a)],[2,525+54*Math.cos(a),-1123+54*Math.sin(a)],6,bright,6);
 }
 hose([[-178,598,-1078],[-151,651,-1091],[-113,672,-1031],[-71,679,-890],[-47,643,-827]],7,alloy);
 hose([[-169,529,-1179],[-166,492,-1196],[-112,441,-1179],[-53,415,-1125],[-46,372,-1089]],8,zinc);
 for(let j=0;j<3;j++)band(down[j],down[j+1],.8,7,37,steel,10);
 part('metering');
 for(let j=0;j<4;j++){
   const z=-615-j*73;
   const x=349-20*j;
   rod([x,533,-1096],[x,585,-1096],7,brass,6);
   line([[x,581,-1096],[x,621-j*6,-1066],[x-8,618-j*7,-978],[296-j*10,575,z-43],[197,565,z],[152,543,z]],3.5,j%2?brass:steel,5);
   cap([152,538,z],7,15,brass,6);
   band([345,456,-1297],[492,507,-1283],.27+j*.13,9,56,black,12);
 }
 for(const x of [122,288])rod([x,450,-1297],[x+9,450,-1297],87,zinc,14,false);
 for(const x of [86,173])rod([x,521,-1125],[x+10,521,-1125],46,bright,12,false);
 hose([[333,535,-1189],[352,552,-1242],[332,567,-1263],[135,550,-1251],[109,542,-1161]],5,brass);
 cap([118,543,-1162],13,55,brass);
 cap([118,598,-1162],9,9,alloy,6);
 // Retaining plates, oil feed and compressor inlet clamps.
 for(const x of [-74,-20,38])rod([x,525,-1123],[x+7,525,-1123],x===-74?56:x===-20?48:79,x===-74?oxide:steel,14,false);
 rod([-91,526,-1123],[-78,526,-1123],55,oxide,10);
 for(const s of sides){
   box([s*414,584,-1331],[135,13,162],paint);
   box([s*456,514,-1341],[18,143,131],flange);
   box([s*432,596,-1382],[39,11,35],black);
   stud([s*432,602,-1382],8,bright);
   for(const z of [-1289,-1384])stud([s*369,592,z],4);
   rod([s*485,718,-1061],[s*495,601,-1282],9,paint,6);
   rod([s*421,718,-1040],[s*390,707,-1040],21,paint,8);
   box([s*415,727,-1037],[87,12,24],paint);
   stud([s*394,733,-1035],6);
 }
 for(const z of [-625,-743,-849]){
   box([-113,669,z],[18,16,41],cast);
   rod([-121,669,z],[-128,669,z],7,steel,6);
 }
 // Hinged clamp on the air filter and a ribbed cap on the wastegate.
 for(const x of [117,285]){
   box([x,511,-1359],[24,19,29],steel);
   rod([x-14,519,-1371],[x+14,519,-1371],5,zinc);
 }
 arc([-239,607,-1128],X,Y,47,3,steel);
 rod([-139,707,-991],[-137,707,-585],8,cast,5);
 for(const x of [-96,99])rod([x,704,-1040],[x+13,704,-1040],16,zinc,10,false);
 hose([[84,697,-1040],[-4,705,-1051],[-124,699,-1051],[-203,698,-1050],[-238,652,-1050]],5,alloy);
 part('fluid lines');
 hose([[-369,678,-688],[-342,705,-660],[-289,711,-663],[-252,661,-702],[-253,556,-766],[-293,537,-771]],13);
 cap([-333,672,-657],17,21,zinc);
 hose([[-323,682,-817],[-301,716,-826],[-261,731,-816],[-210,693,-847],[-179,616,-935],[-181,596,-969]],8,black);
 hose([[-368,577,-853],[-323,645,-948],[-317,659,-1045],[-279,633,-1081]],9,ivory);
 for(const s of sides){
   const x=s*437;
   for(let j=0;j<3;j++){
     const y=679+j*21;
     line([[0,y,-584],[s*289,y,-584],[s*449,y-4,-625],[s*461,y-33,-797],[s*437,y-48,-875]],7,j===1?orange:rub);
   }
   lathe([x,729,-972],Y,[[0,32,flange],[5,33,steel],[8,28,zinc],[11,19,bright],[16,13,wall],[25,12,zinc]],8);
   stud([x,753,-972],8);
   bolts(x,-972,731,49,58);
   rod([s*437,728,-1006],[s*382,702,-1040],17,paint,6);
   rod([s*483,756,-632],[s*496,747,-1302],9,rub,8);
   box([s*397,754,-1039],[36,12,35],enamel);
   for(const z of [-596,-738,-902,-1056,-1211])stud([s*490,777,z]);
 }
 // Draw the loaded shelf as a detachable final range of the same batch.
 // Workshop engine access excludes it. No separate road material or draw.
 B.shelf192=B.p.length/3;
 part('lift-out shelf');
 box([0,809,-930],[981,27,759],graphite);
 for(const s of sides){
   rod([s*486,819,-556],[s*486,819,-1308],7,wall);
   box([s*453,828,-1257],[21,13,46],steel);
   rod([s*447,832,-1258],[s*457,858,-1258],5,black);
   rod([s*397,758,-1039],[s*397,799,-1039],11,zinc);
 }
 rod([-488,813,-1308],[488,813,-1308],8,wall);
 part('rear spare');
 const rp=[0,916,-901];
 spare(rp,0,false,true);spare(rp,0,true,true);
 part('retaining belt');
 const strap=[[834,-576],[987,-627],[1010,-685],[1010,-1130],[992,-1176],[839,-1237]];
 for(let j=1;j<strap.length;j++){
   const [a,b]=strap[j-1],[c,d]=strap[j];
   box([0,(a+c)/2,(b+d)/2],[37,5,Math.hypot(a-c,b-d)+2],web,[Math.atan2(a-c,d-b),0,0]);
 }
 box([0,1016,-1089],[52,11,59],zinc);
 box([0,1022,-1088],[40,4,37],web);
 for(const z of [-570,-1238])box([0,831,z],[62,14,31],alloy);
 [B.tag,B.unit]=prev;
}

// The reinforcing rails and latch striker follow their respective hinges.
function feLid192(B,A,rear){
 const p=(x,u,y)=>[x*.001,(y??(xeLine165(u,feHood190)-9-9*(x/600)**2))*.001,A-u*.001];
 const ink=[.019,.022,.026],rub=[.047,.051,.062],metal=[.352,.379,.403],gold=[.641,.378,.011];
 const rail=(a,b,r,k)=>ckCyl(B,p(...a),p(...b),r*.001,k,6,true);
 for(const s of [-1,1]){
   if(!rear){
     for(const a of [[[s*501,413],[s*502,36]],[[s*502,36],[s*496,-178]],[[s*496,-178],[s*486,-398]],[[s*486,-398],[0,-399]],[[s*501,413],[0,413]],[[s*491,-334],[s*239,-114]],[[s*239,-114],[s*236,131]],[[s*236,131],[s*489,381]]])rail(...a,6,gold);
     rail([s*388,411],[s*388,462],10,metal);
     rail([s*248,-116],[0,-116],8,ink);
   }else{
     rail([s*498,2878,879],[s*477,2943,730],10,ink);
     rail([s*477,2943,730],[s*458,2952,629],10,ink);
     rail([s*458,2952,629],[0,2952,629],11,rub);
     rail([s*498,2878,879],[0,2878,879],8,rub);
     rail([s*30,2941,636],[s*30,2923,605],6,metal);
   }
 }
 if(rear)rail([-30,2923,605],[30,2923,605],6,metal);
}
// Reuse the game's upright, steering and travel frames. Spring and damper
// ends interpolate on the wishbones, so the lower seat follows the bridge.
function feSuspension192({i,front,q,qb,qn,z,tube,LBJ,C,along,mix,spring,kpAxis,tc,ly,K}){
 const piece=(name,a,b,r,k,n=7)=>tube(a,b,r,k,{n,cap:true,fe192:name,wheel:i});
 const uy=-ly,UBJ=q(front?.075+(uy-ly)*Math.tan((K.sp.kpi||10)*Math.PI/180):.093,uy,-uy*tc);
 if(front)kpAxis(i,LBJ,UBJ);
 piece('upright',LBJ,UBJ,.025,C.up);
 piece('spindle',q(.145,0,0),q(.061,0,0),.035,C.up);
 const l=.3,h=.19,dx=front?.316:.35,span=front?.146:.216;
 const la=qb(l,h,z-span),lb=qb(l,h,z+span);
 for(const [name,end,a,b] of [['lower wishbone',LBJ,la,lb],['upper wishbone',UBJ,qb(dx,.418,z-(front?.098:.155)),qb(dx,.418,z+(front?.112:.155))]]){
   piece('pivot',a,b,.012,C.arm);
   for(const [t,u] of [[a,b],[b,a]]){
     piece(name,end,t,.016,C.arm);
     piece('bush',along(t,u,-.021),along(t,u,.024),.025,C.bush,8);
     piece('pin',along(t,u,-.031),along(t,u,-.019),.014,C.rod,6);
     if(front)piece('pressed flange',mix(end,t,.18),mix(end,t,.73),.021,C.arm,5);
   }
   piece('ball joint',end,along(end,end===LBJ?UBJ:LBJ,.032),.029,C.boot);
   piece('gusset',mix(end,a,.19),mix(end,b,.19),.017,C.arm);
 }
 const offset=front?.44:.50,a=mix(LBJ,la,offset),b=mix(LBJ,lb,offset);
 const foot=mix(a,b,front?.5:.91),top=front?qb(.312,.657,z):qb(.437,.723,z);
 piece('bridge',a,b,.023,C.arm,5);
 const len=front?.222:.262;
 piece('piston',along(foot,top,len),top,.011,C.rod,8);
 piece('shock body',foot,along(foot,top,len),.023,C.damp,9);
 piece('dust shield',top,along(top,foot,.139),.026,C.boot,9);
 piece('top mount',top,along(top,foot,.027),.043,C.up,9);
 if(front){
   const end=qb(l,h,z-1.055);
   piece('torsion bar',la,end,.012,C.bar,8);
   piece('splined socket',la,along(la,end,.093),.023,C.hat);
   piece('adjuster',end,along(end,la,.091),.024,C.hat);
   piece('anchor',end,qb(.364,h+.038,z-1.055),.019,C.arm);
 }else{
   piece('coil seat',along(foot,top,.087),along(foot,top,.101),.062,C.hat,12);
   piece('coil cup',along(top,foot,.062),along(top,foot,.023),.063,C.bush,12);
   spring(along(foot,top,.101),along(top,foot,.062),.050,.008,6);
   piece('toe link',qn(.12,-.045,-.11),qb(.305,.259,z-.219),.013,C.arm);
   piece('steering arm',qn(.12,-.045,-.11),q(.084,-.046,0),.017,C.up);
 }
 piece('brake hose',q(.111,.018,-.092),qb(.399,.419,z-.167),.005,C.boot,5);
 return mix(LBJ,la,.29);
}
