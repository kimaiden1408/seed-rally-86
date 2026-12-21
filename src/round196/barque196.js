// Barque 21T, Group 4. Measurements below are in mm in the shell frame.
// +x is vehicle left. Front and rear axle stations are +1009.6 and -1514.4.
// The same ring edge feeds the floor and the tunnel. Leave the end caps intact.
function baFloor196(v,u,side){
 if(u<=-678||u>=3280)return [v[0],v[1]];
 const h=xeLine165(u,[[-678,229],[-434,261],[-196,295],[0,422],[255,413],[478,363],[710,287],[1045,265],[1900,265],[2138,303],[2396,401],[2652,401],[2910,282],[3170,285],[3280,284]]);
 const y=v[0][1],z=v[0][2],w=xeLine165(u,[[-678,112],[0,175],[478,139],[832,79],[1900,79],[2138,119],[2524,153],[2910,121],[3280,104]]);
 const at=(x,a)=>[side*x*.001,Math.max(y+.001,a*.001),z];
 v[0][1]=h*.001;
 return [v[0],at(w,h-4),at(w+38,h-39),at(w+62,y*1000+3),v[1]];
}

function baDrive196(out,prims){
 // The two front output flanges are in the gearbox casting. There is no
 // short front prop. The centre unit feeds a split, rotating rear prop.
 const f=1.0096,r=-1.5144;
 out.drive={f:{x:.166,y:.29,z:f},r:{x:.166,y:.286,z:r,nose:[0,.268,-1.285]}};
 out.prop={r:1,a:[0,.231,.422],b:out.drive.r.nose,ym:.209,zm:-.431};
 out.sub=[f,r].map((z,i)=>{
   const hx=i?.318:.302,y0=.161,y1=.215;
   for(const s of [-1,1])for(const d of [-1,1]){
     const m=z+d*.173;
     prims.push({k:'sub',b:[s*hx-.029,s*hx+.029,y0,y1,m+.107,m-.107]});
   }
   prims.push({k:'diff',t:[[-.166,.29,z],[.166,.29,z]],r:.106});
   return {z,hx,y0,y1,zc:null};
 });
 for(const [a,b] of [[out.prop.a,[0,.209,-.431]],[[0,.209,-.431],out.prop.b]])prims.push({k:'prop',t:[a,b],r:.036});
 out.front.push('gearbox','differential','centre differential','propshaft','subframe','sump guard');
 out.rear.push('subframe','differential');
}

// Keep all the moving hardware in the wheel, strut and body frames used by
// MechParts. The steering axis and travel still come from the live rig.
function baStrut196({i,front,q,qn,qb,z,tube,pa,pb,seat,sc,top,LBJ,C,along,mix}){
 const part=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,ba196:name,wheel:i});
 const ring=(a,b,u,v,r,k)=>part('spring seat',along(a,b,u),along(a,b,v),r,k,12);
 const gold=[.405,.26,.098],plate=[.207,.21,.218];
 for(const [u,v,r,k] of [[-.029,-.013,.035,C.up],[-.013,-.003,.044,plate],[.001,.01,.052,plate],[.011,.016,.048,C.arm]])ring(seat,top,u,v,r,k);
 ring(top,sc,.018,.027,.053,plate);
 ring(sc,top,-.049,-.037,.034,C.arm);
 ring(sc,top,-.007,.006,.034,C.arm);
 for(let j=0;j<4;j++)ring(seat,top,-.045+j*.004,-.043+j*.004,.0315,gold);
 // Paired webs connect the hub carrier to the clamp on the strut.
 const inner=qn(.127,.034,0),bracket=mix(sc,inner,.53);
 for(const s of [-1,1]){
   const root=qn(.098,.035,s*.029),knee=qn(.117,.067,s*.026);
   part('carrier web',root,knee,.018,C.arm,6);
   part('carrier web',knee,sc,.019,C.arm,6);
   part('carrier rib',knee,bracket,.016,C.up,5);
 }
 const joint=qn(.132,-.098,.006);
 part('knuckle',joint,LBJ,.031,C.up);
 part('knuckle',joint,sc,.022,C.up);
 for(const [a,b] of [[pa,pb],[pb,pa]]){
   const knee=mix(a,LBJ,.33);
   part('pressed arm',a,knee,.027,C.arm,6);
   part('pressed arm',knee,LBJ,.022,C.arm,6);
   part('bush',along(a,b,-.027),along(a,b,.027),.034,C.bush);
   part('bush cap',along(a,b,-.03),along(a,b,-.025),.024,plate);
   part('bolt',along(a,b,-.04),along(a,b,-.03),.012,gold,6);
 }
 for(const f of [.42,.56,.69,.81])part('arm web',mix(pa,LBJ,f),mix(pb,LBJ,f),.022,C.arm,6);
 part('ball joint',LBJ,along(LBJ,sc,.031),.029,C.boot);
 if(!front){
   const p=qb(.294,.281,z-.147),k=q(.127,-.023,-.119);
   part('toe arm',joint,k,.017,C.up);
   part('toe link',p,k,.011,C.arm);
   part('adjuster',mix(p,k,.27),mix(p,k,.46),.016,plate,6);
   for(const [a,b] of [[p,k],[k,p]])part('rod end',a,along(a,b,.038),.024,C.boot);
 }
 const a=q(.076,front?.04:-.035,-.116),b=qn(.163,.118,-.067),c=qb(front?.377:.428,.471,z-.092);
 part('brake hose',a,b,.0044,C.bush,5);
 part('brake hose',b,c,.0044,C.bush,5);
 part('union',a,along(a,b,.017),.008,gold,6);
 return mix(LBJ,mix(pa,pb,.5),.31);
}

// The closed car carries the principal castings. The inspection mesh adds
// pipe unions, fasteners, fins and linkage detail without extra road draws.
function baBay196(B,service,out,tips){
 const prev=[B.tag,B.unit],part=(k,unit)=>{B.tag=k;B.unit=unit||'ba196.'+k};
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
 const arc=(p,u,v,r,d,k,n=20)=>line(Array.from({length:n+1},(_,j)=>madd(madd(p,u,r*Math.cos(j*Math.PI*2/n)),v,r*Math.sin(j*Math.PI*2/n))),d,k,5);
 const ink=[.012,.016,.019],carbon=[.029,.034,.041],silver=[.523,.553,.546],honey=[.521,.256,.058],bronze=[.244,.115,.052];
 const darkIron=[.067,.073,.081],oxide=[.147,.096,.073],paint=[.702,.694,.639],aft=[0,0,-1];
 const bar=(p,q,r,k,n=6)=>rod(p,q,r,k,n,false);
 const dry=(ps,r,k,n=7)=>line(ps,r,k,n);
 const coil=[-256,471,1320],charge=[-270,471,1408],F=1009.6,R=-1514.4;
 // Inclined SOHC five. Positive local height leans to vehicle right.
 const tilt=.338,axis=[Math.cos(tilt),Math.sin(tilt),0],up=[-axis[1],axis[0],0];
 const head=(a,y,z)=>madd(madd([0,365,z],axis,a),up,y);
 const block=(x,h,z,w,d,l,k)=>box(head(x,h,z),[w,d,l],k,[0,0,tilt]);
 const cylinders=[1236,1324,1412,1500,1588];
 const turbine=[-256,471,1237];
 const pipe=[turbine,[-256,463,1176],[-244,392,1120],[-237,319,1062],[-222,247,940],[-215,172,798],[-204,148,661],[-171,148,417],[-150,148,202],[-150,148,-810],[-179,149,-1077],[-201,148,-1286],[-215,149,-1495],[-219,157,-1700],[-230,181,-1857],[-236,204,-1986],[-226,224,-2196],[-224,239,-2309.4]];
 const rack=[[-489,813,978],[-415,839,934],[-335,843,912],[335,843,912],[415,839,934],[489,813,978]];
 const elbow=[[-448,691,1255],[-447,727,1289],[-434,736,1334],[-413,717,1380],[-396,680,1428],[-382,631,1475]];
 const plumb=[[-251,666,1555],[-252,658,1604],[-259,632,1639],[-268,603,1645],[-274,542,1641],[-291,474,1621]];
 const water=[[65,574,1452],[151,632,1439],[201,682,1417],[266,684,1406],[319,651,1412]];
 const tank=[455,0,1175];
 const rot=(p,x,r,k,n=6)=>{rod(p,madd(p,x,7),r,k,n)};
 if(!service){
   part('inner wings');
   for(const s of sides){
     box([s*550,478,1064],[10,443,641],shell);
     box([s*341,402,1165],[34,63,953],rub);
     box([s*544,742,895],[222,15,408],paint);
     box([s*463,656,761],[214,187,137],shell);
     box([s*591,594,1496],[82,187,125],shell);
     casting(s*491,978,[[731,108,124,54,well],[793,90,96,45,shell],[805,72,78,44,paint]]);
     cap([s*491,805,978],43,10,carbon,10);
     box([s*480,682,645],[312,201,66],paint);
   }
   // Sloping inner fenders and punched aprons enclose the sides of the bay.
   for(const s of sides){
     box([s*594,667,1205],[92,19,322],shell,[0,0,s*.25]);
     box([s*577,696,1469],[111,13,195],shell);
     box([s*396,639,841],[58,153,279],paint);
     box([s*438,696,1552],[135,9,118],carbon);
   }
   box([0,650,592],[1215,305,27],paint);
   box([0,739,1692],[1215,21,77],ink);
   box([0,522,1664],[585,208,52],black);
   part('tower brace');
   dry(rack,15,steel,9);
   part('sump');
   casting(0,1394,[[222,101,177,32,steel],[259,117,218,35,zinc],[299,123,229,29,alloy],[314,134,232,22,darkIron]]);
   part('crankcase');
   block(0,60,1406,216,232,447,darkIron);
   block(0,180,1411,232,15,452,black);
   part('cylinder head');
   block(0,232,1411,239,94,460,zinc);
   block(0,284,1411,203,14,458,black);
   block(0,316,1411,166,60,451,ink);
   block(0,350,1411,145,12,438,carbon);
   part('cam drive');
   rod(head(0,298,1632),head(0,298,1670),83,ink,14);
   rod([0,365,1622],[0,365,1696],74,carbon,12);
   block(0,143,1650,141,286,45,black);
   part('intake plenum');
   lathe([-252,667,1134],Z,[[0,37,steel],[30,55,zinc],[114,61,alloy],[365,57,zinc],[410,49,alloy],[433,36,steel]],12);
   for(const z of cylinders)dry([head(-90,232,z),[-207,568,z],[-234,623,z-22],[-252,667,z-49]],27,zinc);
   part('turbocharger');
   lathe(coil,Z,[[-94,41,oxide],[-68,83,oxide],[-20,77,heat],[10,42,darkIron],[45,41,steel],[55,85,alloy],[111,82,zinc],[137,52,alloy],[172,42,black]],12);
   part('manifold','header111');
   for(const z of cylinders)dry([head(-88,194,z),[-211,492,z],[-221,477,1377+(z-1412)*.32],[-246,469,1275]],20,oxide,6);
   part('air metering','induction111');
   box([-433,627,1232],[170,136,232],rub);
   cap([-423,682,1179],60,47,steel,10);
   dry(elbow,56,alloy,10);
   dry([elbow.at(-1),[-363,553,1506],[-318,493,1519],[-256,471,1492]],39,blue,8);
   part('charge cooler');
   box([-196,425,1598],[287,168,67],darkIron);
   dry([[-284,491,1401],[-327,477,1467],[-327,425,1544],[-306,413,1590]],29,alloy,8);
   dry(plumb,35,steel,9);
   part('radiator');
   box([343,507,1441],[408,387,73],darkIron);
   box([343,703,1441],[426,58,83],alloy);
   rod([340,511,1412],[340,511,1354],155,ink,14);
   box([372,715,1566],[468,9,190],black,[-.069,0,0]);
   dry(water,22,black);
   part('expansion bottle');
   casting(455,1175,[[655,68,79,28,bronze],[718,86,89,29,honey],[725,89,91,28,brass],[775,77,77,24,honey],[793,51,54,23,brass]]);
   cap([448,790,1160],30,27,blue,10);
   part('washer bottle');
   casting(576,1244,[[593,47,70,15,well],[734,47,70,22,ceramic],[761,28,44,17,ivory]]);
   cap([569,759,1230],24,12,red,10);
   part('ignition');
   rod([8,538,1218],[60,667,1102],45,darkIron);
   rod([60,667,1102],[74,699,1077],49,[.693,.085,.022],10);
   part('brake reservoir');
   cap([187,670,743],46,102,ivory,10);
   cap([187,770,743],51,18,ink,10);
   part('bellhousing');
   lathe([0,365,1194],aft,[[0,174,zinc],[24,181,alloy],[42,170,zinc],[152,142,alloy],[247,123,zinc],[359,108,alloy]],12);
   part('front final drive');
   rod([-121,290,F],[121,290,F],107,steel,12);
   for(const s of sides)rod([s*111,290,F],[s*160,290,F],58,zinc,10);
   part('five speed');
   lathe([0,302,924],aft,[[0,124,zinc],[106,127,zinc],[118,131,alloy],[132,113,steel],[212,110,ink],[229,111,carbon],[252,95,zinc],[352,86,alloy],[440,67,zinc]],12);
   part('centre differential');
   lathe([0,231,641],aft,[[0,70,zinc],[125,73,alloy],[152,62,zinc],[178,49,steel],[219,51,ink]],10);
   part('rear final drive');
   lathe([0,286,R-131],Z,[[0,83,steel],[23,109,alloy],[42,112,zinc],[148,109,steel],[217,95,zinc],[264,72,steel],[326,52,zinc]],12);
   rod([0,268,-1338],[0,268,-1285],48,ink,10);
   for(const s of sides)rod([s*62,286,R],[s*158,286,R],56,zinc,10);
   part('subframes');
   for(const [z,h] of [[F,302],[R,318]])for(const s of sides){
     const x=h*s;
     box([x,188,z],[63,49,546],ink);
     for(const d of sides){
       const end=z+d*235;
       // The front bridge dips under the sump. Behind the gearbox the
       // rails carry separate rubber mounts. Leave the prop line open.
       if(z===F&&d>0)dry([[x,192,end],[s*245,191,end+27],[0,190,end+35]],20,carbon,6);
       else if(z===R&&d<0)dry([[x,192,end],[s*258,228,end-18],[s*131,242,end-32],[0,244,end-35]],23,carbon);
       else dry([[x,192,end],[s*257,221,end],[s*157,237,end-d*47]],19,carbon);
     }
   }
   part('sump guard');
   box([0,157,1388],[614,8,606],zinc);
   box([0,215,1745],[614,9,164],zinc,[-.79,0,0]);
   part('single exhaust','flow111');
   const route=pipe.map(p=>p.slice());
   // The detachable outlet continues the fixed pipe behind its socket.
   dry(route,31,oxide,9);
   const runs=route.slice(1).map((p,i)=>{const run=[M(route[i]),M(p)];run.r=.031;return run});
   out.exhaust={ends:[M(route.at(-1))],tips,runs,boxes:[],seq:runs.map(q=>[2,...q])};
   out.front.push('engine','radiator','radiator support','towers','brace','turbocharger','mechanical injection','charge pipes','header tank','air filter');
   [B.tag,B.unit]=prev;
   return {x0:-.302,x1:.141,y0:.222,top:.737,z0:1.696,z1:1.181,axis169:'z',ex:[M(turbine)],gb:{x0:-.166,x1:.166,z0:1.194,z1:.422,y0:.158,top:.546,along:true}};
 }
 // Close inspection. The full-width cross brace sits on two separate
 // caps. The wiring and scuttle pass behind it, below the rear hood seal.
 part('scuttle');
 for(const s of sides){
   const x=s*491,z=978;
   arc([x,807,z],X,Z,53,4,silver);
   lathe([x,810,z],Y,[[0,32,darkIron],[8,26,darkIron],[10,23,zinc],[13,15,silver],[19,12,steel]],12);
   stud([x,828,z],9);
   for(let j=0;j<3;j++)stud([x+58*Math.sin(j*2.094),805,z+58*Math.cos(j*2.094)],6);
   rod([x,820,z],[s*393,840,928],12,alloy,10);
   box([s*623,754,1211],[27,16,797],shell);
   for(let j=0;j<8;j++)stud([s*623,763,889+95*j],4);
   dry([[s*617,764,823],[s*589,766,987],[s*589,736,1110],[s*586,625,1431],[s*538,582,1611]],6,ink);
   for(const z of [745,835,921])box([s*371,699,z],[75,9,8],lip);
 }
 box([0,792,633],[1171,16,98],paint);
 rod([-595,802,681],[595,802,681],11,black,10);
 casting(0,632,[[792,138,50,17,rub],[833,125,49,29,zinc],[851,103,42,26,steel]]);
 for(let j=-10;j<=10;j++)box([j*10,842,658],[4,4,59],black,[.48,0,0]);
 rod([263,817,628],[382,817,628],29,carbon,11);
 box([-322,790,665],[158,42,74],ink);
 for(let i=0;i<6;i++){
   const x=-389+i*25;
   box([x,809,694],[15,18,25],i===2||i===4?red:carbon);
   line([[x,807,701],[x,788,729],[x-22,755,764],[-412,747+i*2,822]],3,i===4?burgundy:rub,5);
 }
 part('brake hydraulics');
 cap([187,784,743],27,12,red,12);
 cap([187,795,743],14,5,black);
 rod([184,643,597],[184,643,829],34,zinc,10);
 rod([184,638,633],[184,638,680],94,black,16);
 for(const x of [158,201,216]){
   dry([[x,640,749],[x,634,831],[x+47,679,872],[327,691,903],[410,705,983]],3.5,brass);
   rot([x,661,748],Y,8,zinc);
 }
 part('cylinder head');
 // Parallel cast ribs, perimeter bolts and four interlocking rings.
 for(const x of [-59,-43,43,59])block(x,357,1413,5,5,407,darkIron);
 for(const s of sides)for(const z of [1211,1309,1412,1514,1610]){
   rod(head(s*92,288,z),head(s*92,300,z),7,steel,6);
   rod(head(s*92,300,z),head(s*92,304,z),5,bright,6);
 }
 for(let j=0;j<4;j++)arc(head(1,358,1323+j*26),axis,Z,17,2.7,darkIron,16);
 lathe(head(-2,352,1547),up,[[0,33,black],[7,34,steel],[11,34,ink],[20,30,carbon]],14);
 block(0,375,1547,9,7,53,ink);
 for(const z of cylinders){
   block(0,179,z,241,6,83,alloy);
   for(const s of sides)block(s*108,64,z,14,170,19,steel);
 }
 part('ignition');
 const boot=[74,699,1077],dis=norm([14,32,-25]);
 for(let i=0;i<5;i++){
   const a=i*1.257,z=cylinders[i],plug=head(120,229,z);
   const p=add(boot,[36*Math.cos(a),22*Math.sin(a),25*Math.sin(a)]);
   const q=madd(p,dis,28);
   rod(p,q,11,ink,8);
   const end=madd(plug,axis,36);
   rod(plug,end,11,black,8);
   dry([q,add(q,[22,10,27]),[92+i*6,688,1197],[89+i*4,660,1226+i*68],add(end,[24,34,1]),end],5.2,rub,6);
 }
 rod(boot,madd(boot,dis,34),12,ink,8);
 dry([madd(boot,dis,33),[84,751,949],[57,749,826],[39,701,702],[-114,687,669]],6,black);
 part('auxiliary drive');
 // Alternator and the two belt spans as seen with the nose removed.
 lathe([125,485,1507],Z,[[0,59,darkIron],[20,66,alloy],[56,65,steel],[88,65,zinc],[104,56,alloy],[121,22,steel],[153,35,black]],12);
 for(let i=0;i<10;i++){
   const a=i*.628,dx=65*Math.cos(a),dy=65*Math.sin(a);
   bar([125+dx,485+dy,1521],[125+dx,485+dy,1596],4,alloy,5);
 }
 for(const [x,y,z,r] of [[125,485,1660,34],[0,365,1695,69],[-99,646,1670,73],[-148,355,1663,49]]){
   lathe([x,y,z],Z,[[-13,r,black],[-3,r+2,carbon],[0,r,ink],[3,.71*r,steel],[8,.31*r,darkIron]],14);
   rot([x,y,z+8],Z,10,alloy);
 }
 dry([[-149,305,1651],[-188,332,1651],[-194,382,1651],[-168,652,1651],[-152,692,1651],[-109,719,1651],[-66,710,1651],[144,508,1651],[159,480,1651],[52,317,1651],[10,296,1651],[-149,305,1651]],8,black,5);
 part('air metering','induction111');
 lathe([-423,718,1179],Y,[[0,61,ink],[14,63,zinc],[22,54,darkIron],[33,49,steel],[43,39,ink]],12);
 for(const [z,y] of [[1157,746],[1181,746],[1205,746]])rod([-493,y,z],[-452,y,z],6,brass,7);
 rod([-450,740,1261],[-454,750,1266],11,red,8);
 for(let j=0;j<4;j++)band(elbow.at(-1),[-363,553,1506],.1+j*.249,5,42,bright,12);
 part('intake plenum');
 for(const z of [1170,1512,1546]){
   rod([-252,667,z],[-252,667,z+7],z===1170?57:59,steel,12);
   for(const x of [-297,-208])stud([x,695,z],4);
 }
 box([-252,726,1411],[46,4,161],darkIron);
 // The script is raised metal on the manifold. Short strokes follow its length.
 const letters=[
   [[[0,0],[0,17],[10,17]], [[-5,6],[8,6]]],
   [[[0,5],[0,15],[4,17],[11,17],[13,5]],[[13,5],[13,17]]],
   [[[0,17],[0,5]],[[0,10],[6,5],[11,6]]],
   [[[0,0],[0,17],[8,17],[13,13],[13,8],[9,5],[0,5]]],
   [[[0,8],[4,5],[10,5],[14,9],[14,14],[10,17],[4,17],[0,13],[0,8]]]
 ];
 letters.forEach((paths,i)=>paths.forEach(ps=>line(ps.map(([a,b])=>[-238-1.63*b,730,1354+26*i+a*1.5-.37*b]),2.9,red,5)));
 part('fuel injection','induction111');
 box([-284,722,1187],[93,7,133],brass);
 bolts(-284,1187,727,34,52,4);
 for(let i=0;i<5;i++){
   const a=i*1.257,z=cylinders[i],t=[-423+41*Math.cos(a),751,1179+41*Math.sin(a)],j=[-181,611,z];
   cap(t,8,17,brass,6);
   const path=[add(t,[0,14,0]),add(t,[3,29,0]),[-384+i*6,778+i*3,1121+i*19],[-332+i*4,764+i*5,1145+i*20],[-259,757+i*5,1180+i*19],[-207,747+i*3,1191+i*24],[-185,711,1198+i*44],[-186,688,z],j];
   dry(path,4.6,silver,7);
   band(path[2],path[3],.59,7,6,black);
   rod(j,add(j,[5,16,-3]),8,brass);
 }
 for(const [i,c] of [[0,blue],[1,red]]){
   const a=[-469,746,1154+i*28],b=[-526,767,1124+i*22];
   hose([a,b,[-580,763,1042+i*14],[-557,766,872+i*18],[-447,768,721]],7,steel);
   band(a,b,.5,33,12,c);
 }
 dry([[-332,727,1167],[-321,740,1304],[-309,731,1501],[-263,714,1566]],3,black,5);
 part('turbocharger');
 arc(charge,X,Y,71,17,alloy,20);
 arc([-256,471,1275],X,Y,72,16,oxide,20);
 lathe([-292,563,1212],Y,[[0,32,heat],[52,42,steel],[58,48,alloy],[71,46,steel],[93,24,zinc]],10);
 hose([[-292,652,1212],[-298,684,1292],[-286,693,1503],[-232,670,1564]],5,ink);
 dry([[-257,521,1338],[-295,576,1309],[-292,581,1171],[-179,470,1104],[-39,378,1217]],6,brass);
 part('charge cooler');
 for(let i=-5;i<=5;i++)box([-196,427+i*13,1633],[276,4,3],steel);
 for(const j of [1,2,3])band(plumb[j],plumb[j+1],.39,9,37,j===2?blue:bright,10);
 part('radiator');
 for(let i=-19;i<=19;i++)box([343+i*10,497,1479],[3,338,4],steel);
 for(const x of [151,532])box([x,501,1477],[14,366,14],alloy);
 box([218,734,1441],[153,16,86],silver);
 for(const x of [175,524])for(const z of [1499,1623])stud([x,716+(z-1566)*.069,z],5);
 for(let i=0;i<3;i++)band(water[i],water[i+1],.25,9,23.7,bright,9);
 hose([[521,702,1410],[505,707,1329],[459,724,1281],[450,757,1222]],12,ink);
 hose([[422,683,1132],[371,615,1088],[258,561,1047],[49,526,1178]],15,rub);
 hose([[335,443,1408],[231,401,1343],[168,378,1290],[76,381,1301]],18,ink);
 for(let n=0;n<9;n++)box([573,715+n*4,1244],[87,2,120],n===4?burgundy:ceramic);
 line([[574,759,1230],[547,778,1206],[484,768,1125],[470,721,1089]],4,black);

 part('return plumbing');
 const blackHose=(a,r)=>hose(a,r,black,9);
 blackHose([[-295,667,1181],[-308,716,1118],[-266,742,1062],[-105,739,1033],[-71,697,1137],head(-30,335,1192)],13);
 blackHose([[220,649,1134],[360,695,1113],[391,741,1136],[425,756,1160]],9);
 blackHose([[187,668,766],[275,701,812],[315,709,931],[253,695,1098],[166,661,1167],[99,668,1275],[27,627,1330]],14);
 blackHose([[-399,754,1180],[-350,758,1112],[-301,743,1092],[-184,748,1113],[-106,719,1198]],8);
 for(let j=0;j<3;j++){
   const a=[-112,713+j*7,1152+j*22],b=[-215,734+j*6,1095+j*16];
   dry([a,b,[-318,734+j*6,1070+j*17],[-402,758,1136+j*24]],4.5,rub,6);
   band(a,b,.51,8,6,alloy);
 }
 // Red and blue unions, breather, rubber coolant lines and threaded plugs.
 cap([167,652,1107],51,67,ink,12);
 cap([167,717,1107],55,8,zinc,12);
 cap([167,725,1107],26,8,black,12);
 for(const x of [-368,-480]){
   rod([x,747,1186],[x,780,1186],9,brass,6);
   rot([x,778,1186],Y,9,red);
 }
 for(const j of [1,2,3])band(elbow[j],elbow[j+1],.5,6,56.8,steel,10);
 part('wing fasteners');
 for(const x of [-570,570])for(const z of [1442,1530,1600])stud([x,704,z],5);
 // Ribbed bell and front final drive. The flange circle is concentric
 // with the actual inboard joints, not the higher input shaft.
 part('bellhousing');
 for(let j=0;j<13;j++){
   const a=2*Math.PI*j/13,at=(r,z)=>[r*Math.cos(a),365+r*Math.sin(a),z];
   bar(at(180,1160),at(139,1033),6,alloy,5);
   rot(at(168,1173),Z,8,bright);
 }
 for(const s of sides){
   const side=[s,0,0],p=[s*119,290,F];
   lathe(p,side,[[0,109,steel],[7,109,alloy],[9,93,zinc],[18,73,zinc],[21,64,alloy],[24,60,ink],[41,57,darkIron],[47,62,steel],[48,47,darkIron],[46,32,ink]],16);
   for(let j=0;j<10;j++){
     const a=j*Math.PI/5,at=(r,d)=>[s*d,290+r*Math.sin(a),F+r*Math.cos(a)];
     bar(at(60,143),at(102,127),4,alloy,5);
     rot(at(99,124),side,6,bright);
     if(j%2===0)rot(at(54,167),side,6,silver);
   }
   for(const d of [-81,-44,-6,38,74]){
     const y=365+d;
     dry([[s*168,y,1157],[s*148,y,1073],[s*128,y,992],[s*116,y,867]],4.5,alloy,5);
   }
   rod([s*117,355,940],[s*271,296,897],21,steel,6);
   cap([s*277,232,894],37,61,darkIron,8);
   cap([s*277,289,894],39,8,zinc,8);
   stud([s*277,297,894],10);
 }
 part('selector');
 rod([-99,409,872],[-73,385,533],9,steel,8);
 rod([-73,385,533],[-31,359,396],8,darkIron,8);
 cap([-105,409,881],16,30,zinc,8);
 part('five speed');
 for(const [z,r] of [[905,129],[853,130],[799,133],[725,112],[690,112],[656,100],[604,94],[553,88]]){
   rod([0,302,z-4],[0,302,z+4],r,z<790&&z>675?steel:alloy,14);
 }
 for(let j=0;j<9;j++){
   const a=j*2*Math.PI/9,at=(r,z)=>[r*Math.cos(a),302+r*Math.sin(a),z];
   for(const [u,v] of [[904,859],[850,805],[672,618],[614,560]])bar(at(u>700?123:94,u),at(u>700?124:88,v),5,zinc,5);
   rot(at(119,790),aft,6,bright);
   rot(at(102,697),aft,6,silver);
 }
 for(const z of [636,593,550,498,459])rod([0,231,z-4],[0,231,z+4],z>506?76:z>480?60:50,zinc,12);
 for(const z of [1035,855,600])rod([0,z>900?177:158,z],[0,z>900?221:212,z],13,brass,6);
 part('centre bearing');
 box([0,155,-431],[240,12,42],carbon);
 rod([0,209,-449],[0,209,-411],54,black,14);
 for(const s of sides){
   rod([s*98,146,-431],[s*98,199,-431],9,zinc,6);
   box([s*125,185,-431],[44,13,54],steel);
 }
 part('rear final drive');
 for(const s of sides){
   const x=s*109,p=[x,286,R],a=[s,0,0];
   lathe(p,a,[[-34,87,zinc],[-15,93,steel],[0,89,zinc],[8,88,alloy],[18,61,zinc],[36,58,darkIron],[54,59,steel]],14);
   for(let j=0;j<8;j++){
     const t=Math.PI*j/4;
     rot([x,286+78*Math.sin(t),R+78*Math.cos(t)],a,6,bright);
   }
   rod([s*68,345,R-65],[s*265,234,R-212],16,ink);
   rod([s*51,344,R+77],[s*258,249,R+200],17,carbon);
 }
 for(let i=-3;i<=3;i++)box([i*20,282,R-132],[5,143-Math.abs(i)*11,10],zinc);
 for(let i=0;i<10;i++){
   const a=Math.PI*.2*i,at=(r,z)=>[r*Math.cos(a),286+r*Math.sin(a),z];
   bar(at(108,R-112),at(69,R+137),5,zinc,6);
   rot(at(96,R-117),aft,7,bright);
 }
 part('subframes');
 for(const [z,h] of [[F,302],[R,318]])for(const s of sides){
   for(const d of sides){
     const x=h*s,b=z+d*220;
     box([x,160,b],[66,8,94],carbon);
     cap([x,147,b],29,13,rub,10);
     cap([x,145,b],21,5,zinc,10);
     cap([x,137,b],12,10,steel,6);
     box([x,162,z+d*123],[42,7,92],wall);
     box([x,181,z+d*264],[57,12,21],darkIron);
     rod([x,174,b],[x,245,b],19,rub);
   }
 }
 part('floor pressings');
 for(const s of sides){
   const x=s*425;
   for(const k of [0,1,2,3]){
     const z=288-k*341;
     box([x,181,z],[183,9,245],shell);
     for(const u of [-1,1]){
       box([x+u*69,176,z],[14,7,197],well);
       box([x,176,z+u*98],[146,7,12],well);
     }
     for(const q of [-40,0,40])box([x+q,175,z],[14,9,137],paint);
   }
   box([s*304,178,-240],[62,18,1362],paint);
   for(const z of [-837,-581,-325,-68,190,365]){
     cap([s*304,168,z],9,5,well,7);
     box([s*533,174,z],[30,9,53],shell);
   }
   for(const z of [-904,435])box([s*406,172,z],[249,13,38],shell);
   box([s*217,184,-284],[51,9,1319],silver);
   for(const x of [247,264])dry([[s*x,313,645],[s*x,190,440],[s*x,173,358],[s*x,173,-857],[s*x,197,-972],[s*237,257,-1196]],4,steel);
 }
 part('sump guard');
 for(const s of sides){
   for(const z of [1149,1394,1638]){
     cap([s*273,145,z],14,9,steel,8);
     cap([s*273,140,z],9,6,alloy,6);
   }
   box([s*297,182,1390],[10,48,598],steel);
   box([s*198,151,1398],[22,8,435],alloy);
   box([s*268,213,1477],[17,100,35],steel);
 }
 for(let i=-3;i<=3;i++)box([i*41,152,1611],[17,6,84],darkIron);
 part('exhaust hardware','flow111');
 for(const [i,t] of [[1,.45],[4,.53],[7,.7],[8,.1],[8,.34],[8,.82],[10,.44],[13,.61],[15,.56]]){
   const p=pipe[i],q=pipe[i+1];
   band(p,q,t,21,34,darkIron,12);
   band(p,q,t-.014,7,35,zinc,12);
 }
 for(const [i,t] of [[7,.36],[8,.25],[8,.77],[13,.6],[15,.52]]){
   const p=lerp(pipe[i],pipe[i+1],t);
   const q=add(p,[-73,32,0]);
   bar(p,q,6,steel);
   rod(q,add(q,[0,34,0]),13,rub);
   band(pipe[i],pipe[i+1],t,15,34,steel);
 }
 for(let j=0;j<9;j++)band(pipe[4],pipe[5],.1+j*.073,6,35,j%2?cast:steel,12);
 [B.tag,B.unit]=prev;
}
