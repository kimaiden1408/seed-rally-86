// Galliot V8 • 1980 C107 rally coupé. X to vehicle left, Y up, U aft
// from the front axle in mm. Keep the chassis data for the original rig.
const glLand201={...G4_LANDMARKS.galliot_v8,W:1.86,fo:.875,ro:1.06,nose:.777,
 cowl:[.692,.94],wsTop:[1.209,1.29],peak:[1.845,1.33],roofEnd:[2.493,1.295],
 hatch:59.5,belt:.887,sill:.249,gc:.2,hw:{nose:.774,fa:.93,b:.895,ra:.93,tail:.806},
 roofHW:.675,beltHW:.874,blister:{out:.035,profile:'round'}};
const glShape201={...G4_SHAPE.galliot_v8,xB:1.916,xC:2.25,xC2:2.48,glassBase:.904,
 nose:{...G4_SHAPE.galliot_v8.nose,db:.109,ds:.037},tail:{...G4_SHAPE.galliot_v8.tail,db:.125}};
const glLegacy201={land:G4_LANDMARKS.galliot_v8,shape:G4_SHAPE.galliot_v8};
G4_LANDMARKS.galliot_v8=glLand201;
G4_SHAPE.galliot_v8=glShape201;
function glStyle201(){
 return {name:'Galliot V8',gl201:true,layout:'Pillarless hardtop, front V8, rear-wheel drive, automatic',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.253,.332],len:.448,park:-.036,t:.12},frame:'black',flare:'round',
   rim:['multi',16,'#d3d2cc'],rimIn:15,livery:{base:'#c5c8ca',hood:'#232529',roof:'#c8cbce',band:'#242528',pin:'#c73831'},
   aero:[],mudflaps:false,exhaust:{x:.491,twin:.078,y:.299,r:.033,tip:.146}};
}
const glHood201=[[-782,752],[-729,777],[-626,805],[-520,829],[-402,849],[-280,866],[-107,882],[0,889],[202,903],[402,916],[560,921],[636,926],[690,929]];
const glLid201=[[3024,930],[3125,925],[3178,921],[3300,914],[3500,898],[3650,883],[3750,874],[3785,862]];
const glArc201=[[0,742],[101,732],[196,701],[275,651],[335,585],[372,503],[391,415],[399,341],[405,270]];
const glArch201=[-405,-399,-391,-372,-335,-275,-196,-101,0,101,196,275,335,372,391,399,405];
// Section station, glass foot, window head (U,Y), roof edge (U,Y,X).
// The screen edges move independently of the side glass. The sloping
// quarter posts follow the rear louvres, with no solid centre pillar.
const glCab201=[
 [690,708,746,922,815,940,738],
 [740,759,887,1005,931,1023,701],
 [795,817,1012,1101,1061,1122,667],
 [850,864,1135,1194,1180,1210,634],
 [900,905,1255,1251,1294,1290,605],
 [937,946,1306,1261,1339,1311,620],
 [1030,1030,1352,1265,1397,1319,641],
 [1270,1270,1455,1270,1492,1324,651],
 [1510,1510,1598,1273,1620,1328,658],
 [1738,1738,1745,1274,1758,1329,660],
 [1845,1845,1847,1274,1845,1330,660],
 [1916,1916,1916,1274,1916,1329,660],
 [1937,1937,1937,1274,1937,1329,659],
 [2070,2070,2048,1272,2050,1327,657],
 [2250,2250,2151,1270,2166,1325,654],
 [2290,2290,2180,1269,2190,1324,653],
 [2410,2410,2252,1266,2260,1321,650],
 [2416,2422,2260,1265,2274,1320,649],
 [2424,2442,2269,1264,2288,1319,648],
 [2443,2478,2290,1260,2310,1318,645],
 [2480,2520,2315,1255,2338,1316,642],
 [2540,2572,2342,1248,2379,1311,632],
 [2619,2651,2409,1239,2451,1295,589],
 [2714,2740,2578,1165,2609,1209,617],
 [2815,2832,2742,1084,2761,1118,646],
 [2916,2931,2902,1001,2914,1028,682],
 [3011,3010,3009,944,3061,941,717]
];
const glU201=[-782,-766,-729,-681,-626,-520,-461,...glArch201,461,560,636,...glCab201.map(r=>r[0]),3090,3150,3187,3206,3214,3220,3300,3500,3650,3750,3785];
const glSpan201=[1,.973,.923,.816,.645,.436,.215,0];
function glScreen201(back,t,r){
 const mix=xeMix165,b=t*(1-t),roll=r*r,corner=Math.max(0,r-.91)*Math.max(0,Math.abs(t-.5)-.245)*490;
 const w=back?mix(589,717,t):mix(738,605,t);
 const x=(w+14*b)*r-corner;
 return back?[x,mix(1295,941,t)-mix(24,9,t)*roll+9*b,mix(2493,3094,t)-mix(42,33,t)*roll+5*b]:
 [x,mix(940,1290,t)-mix(10,23,t)*roll+12*b,mix(692,1209,t)+mix(123,85,t)*roll-11*b];
}
function glSection201(u){
 const f=xeLine165,m=xeMix165,front=u<1410,v=Math.abs(front?u:u-2815),arch=v<=405;
 const bottom=f(u,[[-782,348],[-626,317],[-405,237],[-196,200],[3011,200],[3220,229],[3500,279],[3785,339]]);
 const wall=f(u,[[-782,424],[405,426],[560,518],[2250,519],[2410,487],[3220,487],[3785,522]]);
 const sill=f(u,[[-782,410],[-626,345],[-405,259],[405,249],[2410,249],[3220,270],[3650,345],[3785,389]]);
 const edge=f(u,[[-782,774],[-766,806],[-729,830],[-626,864],[-405,884],[0,895],[461,891],[1030,895],[2070,895],[2815,895],[3220,882],[3500,870],[3650,861],[3750,839],[3785,806]]);
 const low=arch?Math.max(sill,f(v,glArc201)-(front?0:10)):sill;
 const upper=f(u,[[-782,710],[-729,741],[-626,777],[-405,815],[-196,835],[0,846],[405,864],[740,875],[1916,879],[2815,873],[3220,860],[3500,844],[3750,817],[3785,802]]);
 const crease=f(u,[[-782,676],[-520,688],[-196,704],[0,721],[405,734],[740,747],[1916,756],[2815,755],[3220,747],[3500,739],[3785,721]]);
 const flare=arch?35*(1-Math.max(0,v-275)*.001):0;
 const x=arch?edge+flare:edge-26,shoulder=Math.max(low+58,crease);
 const pts=[[0,bottom],[wall,bottom+1],[wall+3,low+9],[x-19,low+8],[x,low],[x,low+10],
   [arch?x-2:edge-12,arch?low+26:low+65],[arch?edge+4:edge-3,arch?low+50:low+184],
   [edge,shoulder],[edge-4,shoulder+9],[edge-21,upper]].map(([x,y])=>[x,y,u]);
 if(arch)for(const j of [5,6,7]){
   const w=[10,26,50][j-5],t=(front?u:u-2815)/405;
   pts[j][2]+=w*t*.58;pts[j][1]-=w*t*t*.55;
 }
 const cab=glCab201.find(row=>row[0]===u);
 if(cab){
   const [,b,t,h,e,y,w]=cab;
   const belt=f(b,[[708,893],[817,896],[905,899],[1030,902],[1916,904],[2290,908],[2572,916],[3010,922]]);
   const glassX=810-.395*(h-940)-Math.max(0,940-h)*.54-Math.max(0,t-2260)*.023;
   pts.push([810-Math.max(0,b-2500)*.049,belt,b],[glassX,h,t],
      [Math.min(glassX-7,w+32),h+9,t+(u>=2619?-9:9)]);
   const a=glCab201.indexOf(cab),screen=a<=4||a>=22,back=a>=22;
   const span=glSpan201.map(r=>screen?glScreen201(back,(back?a-22:a)/4,r):[w*r,y-25*r*r,e+(u<1750?-33:26)*(1-r*r)*Math.min(1,Math.abs(u-1845)/418)]);
   pts.push([span[0][0]+13,span[0][1]-5,span[0][2]],...span);
 }else{
   const h=f(u,front?glHood201:glLid201),r=front?f(u,[[-782,496],[-729,518],[0,634],[636,693]]):f(u,[[3090,726],[3650,713],[3785,699]]);
   pts.push([edge-47,upper+(h-upper)*.43,u],[m(edge-47,r,.36),h-14,u],[m(edge-47,r,.77),h-12,u],[r+11,h-12,u]);
   for(const t of glSpan201)pts.push([r*t,h-10*t*t,u]);
 }
 // Round the ends around the lamps. Retain the raised bonnet centre.
 if(u<-626||u>3650)for(const p of pts){
   const t=u<0?(-626-u)/156:(u-3650)/135;
   p[2]+=(u<0?1:-1)*t*Math.max(0,p[0]-481)**2*(u<0?.00019:.000305);
 }
 return {u,arch,pts};
}
function glHull201({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001];
 Object.assign(H,{hinge:{p:p(0,921,560),a:[-1,0,0]},latch:p(0,777,-729),stay:1.07,max:1.4,z0:a-.56,zEnd:a+.729});
 Object.assign(R,{kind:'boot',id:'boot',hatch:false,hinge:{p:p(0,921,3150),a:[1,0,0]},latch:p(0,863,3785),stay:1.11,max:1.42,z0:a-3.15,zEnd:a-3.785});
 for(const d of doors)Object.assign(d,{zF:a-.74,zR:a-1.916,hinge:{p:p(858*d.sd,617,740),a:[0,-d.sd,0]},latch:p(887*d.sd,779,1916)});
 const rows=D.glRows=glU201.map(glSection201),hood=[.013,.015,.02],lip=[.009,.01,.012];
 B.begin('shell',null,true,true);G.begin('glass',null,false,true);
 for(const sd of [-1,1]){
   const rings=rows.map(row=>row.pts.map(([x,y,z])=>p(sd*x,y,z))),door=doors.find(d=>d.sd===sd).n;
   for(let i=1;i<rings.length;i++){
     const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)*.5;
     const screen=u>690&&u<900||u>2619&&u<3011;
     for(let j=0;j<x.length-1;j++){
       const side=j===11&&(u>937&&u<1916||u>1937&&u<2250);
       const glass=side||screen&&j>=15,s=glass?G:B;
       let k=glass?C.white:j<4?xeRub165:C.base,n=0;
       if(j>=4&&j<=6&&rows[i-1].arch&&rows[i].arch)k=lip;
       if(j>=15&&u>-729&&u<560){k=hood;n=H.n}
       if(j>=15&&u>3150)n=R.n;
       if(j>=5&&j<=10&&u>740&&u<1916||j===11&&u>937&&u<1916)n=door;
       if(j===11&&u>1916&&u<1937||j===11&&u>2250&&u<2540)k=xeRub165;
       const start=s.pn.length;
       if(sd>0)s.quad(x[j],y[j],y[j+1],x[j+1],k);else s.quad(x[j],x[j+1],y[j+1],y[j],k);
       s.pn.fill(n,start);
     }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?584:544,end?3785:-782);
     for(let j=1;j<r.length;j++){
       if(end?sd<0:sd>0)B.tri(o,r[j-1],r[j],C.base);else B.tri(o,r[j],r[j-1],C.base);
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
function glParts201(c,panels,num){
 const {body:B,trim:T,C,lamps,D,night}=c,A=c.axles[0][0],ink=xeInk165,dark=xeRub165,iron=xeDull165,amber=[.98,.192,.008];
 const P=(x,y,u)=>[x*.001,y*.001,A-u*.001],box=(x,y,u,w,h,d,k,s=B)=>ckBox(s,P(x,y,u),[w/1e3,h/1e3,d/1e3],k);
 const cyl=(p,q,r,k,n=8,s=B)=>ckCyl(s,P(...p),P(...q),r*.001,k,n,true);
 const front=[0,0,-3],rear=[0,0,4],up=[0,-3,0],outside=[0,.5,0],sides=[-1,1];
 const quad=(a,b,d,e,k,ref=up,kind='moulding',s=B)=>{s.begin(kind,ref,false);s.quad(a,b,d,e,k);s.end()};
 const plate=(w,k,ref=up,kind='moulding',s=B)=>quad(...w.map(t=>P(...t)),k,ref,kind,s);
 const strip=(w,k,ref=up,kind='moulding')=>{
   if(kind==='headlamp bucket'||kind==='bumper'||kind==='spoiler'){
     B.begin(kind,ref,false);
     for(let i=1;i<w.length;i++)B.quad(...[...w[i-1],w[i][1],w[i][0]].map(q=>P(...q)),k);
     B.end();
   }else for(let i=1;i<w.length;i++)plate([...w[i-1],w[i][1],w[i][0]],k,ref,kind);
 };
 T.partPanel=null;
 function mount(tag,n,fit,fn){
  const starts=[B.parts.length,T.parts.length],first=lamps.length;
  fn();
  for(const [i,S] of [B,T].entries())for(const p of S.parts.slice(starts[i])){
    p.fit155=fit;p.tag=tag;S.pn.fill(n,p.start,p.end);
  }
  for(const [j,l] of lamps.slice(first).entries()){
   if(l.r&&!l.w)l.reflectorDepth=l.reflectorDepth||.127;
   l.panel155=n;l.fitting155=fit;l.key155=tag+'-'+l.kind+'-'+(first+j);
  }
 }
 const lamp=(k,v,s,r,w=0,h=0,o={})=>c.addLamp(k,P(...v),[0,0,s],r*.001,w*.001,h*.001,{ax:[1,0,0],ay:[0,1,0],...o});
 const rows=D.glRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==='boot').n;
 const body=C.base,chrome=[.69,.727,.73],grille=[.044,.053,.061],mix=xeMix165,f=xeLine165;
 const rect=(x,y,u,w,h,k,ref=front)=>plate([[x-w/2,y-h/2,u],[x+w/2,y-h/2,u],[x+w/2,y+h/2,u],[x-w/2,y+h/2,u]],k,ref);
 const track=(points,width,k,ref,normal=[0,1,0],rise=3,kind='seam')=>{
  const profile=points.map((q,i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
   const t=ckCross(normal,ckSub(b,a)),L=Math.hypot(...t)||1;
   return [-1,1].map(d=>q.map((v,j)=>v+normal[j]*rise+d*width*.5*t[j]/L));
  });
  strip(profile,k,ref,kind);
 };
 const mirror=(q,s)=>[s*q[0],q[1],q[2]];
 const black=[.002,.003,.004],rib=[.055,.063,.071],silver=[.544,.582,.592],seal=[.012,.014,.019];
 const red=C.pin;
 const poly=(w,k,ref,kind='panel')=>{
   B.begin(kind,ref,false);
   for(let i=2;i<w.length;i++)B.tri(...[w[0],w[i-1],w[i]].map(q=>P(...q)),k);
   B.end();
 };
 const border=(loop,levels,ref,kind="bezel")=>{
   for(let j=1;j<levels.length;j++){
     const q=loop(...levels[j-1]),t=loop(...levels[j]);
     strip([...q,q[0]].map((v,i)=>[v,t[i%t.length]]),levels[j][2],ref,kind);
   }
 };
 // Local glass coordinates share one analytic depth field with the
 // edge mouldings. The renderer cuts the lens along that field's grid.
 const optical=(s,kind,xc,yc,zc,loop,knots,hs,sag,cells,depth)=>{
   const dir=kind==='head'?1:-1;
   const xx=knots.map(x=>s*(x-xc)*.001).sort((a,b)=>a-b),yy=hs.map(y=>(y-yc)*.001);
   const bend={us:xx,vs:yy,d:yy.map(y=>xx.map(x=>.001*sag(x*s*1000+xc,y*1000+yc)))};
   const poly=loop.map(([x,y])=>[s*(x-xc)*.001,(y-yc)*.001]);
   const skin=(x,y,d=0)=>[s*x,y,zc-dir*(d+1000*f2BendAt(bend,s*(x-xc)*.001,(y-yc)*.001))];
   lamp(kind,[s*xc,yc,zc],dir,0,knots.at(-1)-knots[0],hs.at(-1)-hs[0],
     {bend,poly,wrapNormals:true,reflectorDepth:depth,cells});
   return (offset,d)=>loop.map(([x,y])=>skin(x+(x-xc)*offset/115,y+(y-yc)*offset/78,d));
 };

 // A cross-section swept around the front and rear bumper corners. The
 // offsets turn with the corner so the two lips continue onto the wings.
 function sweep(s,path,section,ref,kind='bumper'){
   const pt=([x,u,n,m],[y,d])=>{
     // A constant inset past the corner radius folds the inner return.
     const turn=Math.max(0,Math.min(1,(n-.83)/.17));
     const depth=d<0?d*(u<0?.46:.38)*(1-turn*.5):d;
     return [s*(x+n*depth),y,u+m*depth];
   };
   for(let j=1;j<section.length;j++)
     strip(path.map(row=>[pt(row,section[j-1]),pt(row,section[j])]),section[j][2],ref,kind);
   poly(section.slice(0,-1).map(q=>pt(path.at(-1),q)),body,outside,kind);
 }
 const circle=(n,point)=>Array.from({length:n},(_,i)=>point(Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)));
 const zinc=[.319,.355,.39],bright=[.86,.88,.885],paper=[.824,.816,.78],scarlet=[.63,.019,.013],olive=[.039,.136,.066];
 const badge=(y,u,r,dir)=>{
   const v=(x,h,d)=>[x*r,y+h*r,u+dir*d];
   const ring=(a,d)=>circle(24,(x,h)=>v(a*x,a*h,d));
   border(ring,[[.86,1],[.89,3,zinc],[.97,3,chrome],[1,0,silver],[1,-4,iron]],dir<0?front:rear);
   for(let i=0;i<3;i++){
     const a=i*2*Math.PI/3,p=(h,x,d)=>v(Math.sin(a)*h+Math.cos(a)*x,Math.cos(a)*h-Math.sin(a)*x,d);
     for(const s of sides)poly([p(-.08,0,4),p(.06,s*.106,2),p(.955,0,3)],s>0?chrome:zinc,dir<0?front:rear,'badge');
   }
 };
 // Raised strokes for the number boards and boot badge. Screen-space
 // handedness changes between the two doors.
 const font={
   G:['0111','1000','1011','1001','0111'],A:['0110','1001','1111','1001','1001'],
   L:['1000','1000','1000','1000','1111'],I:['111','010','010','010','111'],
   O:['0110','1001','1001','1001','0110'],T:['11111','00100','00100','00100','00100'],
   V:['10001','10001','10001','01010','00100'],'8':['0110','1001','0110','1001','0110'],
   '4':['0010','0110','1010','1111','0010'],'2':['1110','0001','0110','1000','1111'],
   '0':['0110','1001','1001','1001','0110'],'1':['010','110','010','010','111'],
   ' ':['0','0','0','0','0']};
 function word(str,map,k,ref){
   const length=[...str].reduce((n,t)=>n+font[t][0].length+1,-1);
   let a=-length/2;
   for(const t of str){
     font[t].forEach((row,j)=>{
       for(const m of row.matchAll(/1+/g)){
         const x=(a+m.index)/length,b=x+m[0].length/length,y=.5-j*.2;
         plate([map(x,y),map(b,y),map(b,y-.2),map(x,y-.2)],k,ref,'lettering');
       }
     });
     a+=font[t][0].length+1;
   }
 }
 mount('bumperF',0,'bumperF',()=>{
   for(const s of sides){
     const path=[[0,-849,0,-1],[382,-846,.015,-1],[654,-822,.14,-.99],[761,-802,.3,-.95],[803,-781,.6,-.8],[832,-747,.85,-.475],[847,-698,.99,-.14],[854,-628,1,0],[862,-518,1,0],[869,-455,1,0]];
     sweep(s,path,[[517,-165],[513,4,silver],[506,20,zinc],[495,26,seal],[469,26,black],[459,22,seal],[452,9,chrome],[447,-8,zinc],[447,-128,iron],[517,-165,iron]],[0,.486,1.956]);
     const val=[[447,-6],[431,-14],[388,-42],[349,-85],[337,-114]];
     for(let j=1;j<val.length;j++){
       const pt=([x,u,n,m],[y,d])=>[s*(x+n*d*.44),y,u+m*d];
       strip(path.map(q=>[pt(q,val[j-1]),pt(q,val[j])]),j===1?iron:rib,front,'front apron');
     }
     for(let j=0;j<4;j++){
       const y=388+12*j;
       strip(path.slice(2,7).map(([x,u,n,m])=>[[s*(x-14*n),y,u+28-4*j],[s*(x-14*n),y+4,u+26-4*j]]),ink,front,'apron louvre');
     }
     // Shallow air slots behind the bumper and the folded lower guard.
     const inlet=(x,y,d)=>[s*x,y,-837+(435-y)*.64-d];
     poly([[80,389],[402,389],[443,427],[80,427]].map(([x,y])=>inlet(x,y,2)),black,front,'lower grille');
     for(let j=0;j<14;j++)cyl(inlet(96+j*23,390,4),inlet(96+j*23,426,4),2.3,rib,4);
   }
   const pan=[[-837,378,469],[-816,333,465],[-766,289,453],[-663,224,427],[-481,202,412],[-252,197,409]];
   strip(pan.map(([u,y,x])=>[[-x,y,u],[x,y,u]]),[.159,.058,.031],front,'skid plate');
   for(const s of sides)strip(pan.map(([u,y,x])=>[[s*x,y,u],[s*(x+9),y+32,u]]),iron,outside,'guard edge');
 });
 mount('grille',0,'',()=>{
   const frame=(r,d)=>[[-336,510],[336,510],[371,526],[388,697],[374,729],[347,738],[-347,738],[-374,729],[-388,697],[-371,526]].map(([x,y])=>[x+r*Math.sign(x),y+r*Math.sign(y-622),-806-d+Math.abs(x)*.021+(y-615)*.034]);
   poly(frame(0,0),black,front,'radiator opening');
   for(let y=526;y<732;y+=17)rect(0,y,-811,722,4,grille);
   for(const x of [-292,-148,148,292])rect(x,621,-813,5,207,zinc);
   border(frame,[[0,10],[5,14,chrome],[11,12,iron],[16,4,ink],[17,-45,seal]],front);
   rect(0,626,-826,754,28,zinc);rect(0,631,-829,754,9,chrome);
   poly(circle(24,(a,b)=>[96*a,626+96*b,-831]),ink,front,'boss');
   badge(626,-834,91,-1);
 });
 mount('headlamps',0,'',()=>{
   for(const s of sides){
     // The C107 headlight unit follows the curve of the wing. A second
     // amber lens carries the direction indicator around the corner.
     const loop=[[401,529],[662,529],[695,544],[708,573],[710,674],[691,711],[657,720],[416,720],[400,702],[395,554]];
     const sag=(x,y)=>-.046*(x-395)-.00052*Math.max(0,x-546)**2-.031*(y-624);
     const face=optical(s,'head',552.5,624.5,-810,loop,[395,421,485,558,604,653,687,710],[529,571,632,686,720],sag,
      [['caH4','head',0,.555,0,1],['caH4','head',.555,1,0,1]],.078);
     lamps.at(-1).cellTints={caH4:[1.48,1.49,1.39]};
     poly(face(1,-18),seal,front,'headlamp bucket');
     border(face,[[0,0],[2,4,bright],[6,4,zinc],[9,2,seal],[11,-8,body],[11,-80,iron]],front,'bezel');
     for(const x of [402,566,700])cyl([s*x,530,-812-sag(x,530)],[s*x,717,-811-sag(x,717)],3.7,chrome,6,T);
     const path=[[688,-794],[726,-793],[775,-786],[815,-769],[840,-737],[854,-690],[862,-615]];
     const point=([x,u],y,d)=>[s*(x+d*Math.max(0,(x-723)/130)),y,u-d*Math.min(1,(858-x)/71)+(y-624)*.045+Math.max(0,Math.abs(y-624)-52)*.18];
     const band=(y,h,d,k)=>strip(path.map(p=>[point(p,y,d),point(p,h,d)]),k,front,'indicator');
     band(535,714,1,seal);band(544,706,5,[.763,.091,.004]);
     for(let j=0;j<10;j++)band(551+j*15,557+j*15,8,j%3?amber:[.907,.289,.02]);
     for(let j=0;j<2;j++)band(540+j*169,544+j*169,6,chrome);
     // Black protective rail over the lenses turns down at the wings.
     const guard=[[0,768,-818],[385,754,-813],[653,748,-789],[775,738,-785],[833,722,-759],[861,699,-714],[876,663,-641],[882,510,-610]];
     for(let i=1;i<guard.length;i++)cyl(mirror(guard[i-1],s),mirror(guard[i],s),13,seal,8);
     // The fine rectangular stone screen stands clear of the lamp glass.
     const net=(x,y)=>[s*x,y,-838+.059*(x-394)];
     for(let i=0;i<2;i++){
       cyl(net(400,523+i*204),net(697,523+i*204),4,zinc,6,T);
       cyl(net(400+i*297,523),net(400+i*297,727),4,zinc,6,T);
     }
     for(let j=0;j<17;j++)cyl(net(410+j*17,524),net(410+j*17,726),.78,rib,4,T);
     for(let j=0;j<11;j++)cyl(net(400,542+j*16),net(697,542+j*16),.77,rib,4,T);
   }
 });
 mount('lightPod',0,'lightPod',()=>{
   cyl([-443,496,-891],[443,496,-891],12,seal,10);
   for(const s of sides){
     cyl([s*346,470,-851],[s*346,502,-891],14,iron);
     for(const [v,y,u] of [[112,619,-963],[337,617,-955]]){
       const x=s*v;
       cyl([x,482,-894],[x,548,-914],13,zinc);
       const ring=(r,d)=>circle(22,(a,b)=>[x+a*r,y+b*r,u-d]);
       border(ring,[[92,1],[96,5,chrome],[101,4,zinc],[105,0,seal],[105,-18,dark],[100,-30,paper],[87,-70,paper],[54,-107,iron],[25,-111,seal]],P(x,y,u+64),'rally light');
       poly(ring(25,-111),seal,rear,'back');
       lamp('aux',[x,y,u-3],1,92,0,0,{tint:[1.5,1.44,1.26],reflectorDepth:.082});
     }
   }
 });
 mount('bumperR',0,'bumperR',()=>{
   for(const s of sides){
     const path=[[0,3850,0,1],[389,3847,.024,1],[643,3832,.111,.993],[754,3813,.222,.97],[799,3798,.45,.89],[834,3772,.76,.66],[857,3733,.934,.36],[866,3693,.996,.09],[874,3591,1,.06],[885,3425,1,.05],[894,3280,1,.03]];
     sweep(s,path,[[504,-165],[504,1,silver],[495,18,chrome],[484,25,iron],[452,25,seal],[446,20,black],[439,11,chrome],[432,-6,zinc],[432,-151,iron],[504,-165,iron]],[0,.467,-2.316]);
     const section=[[432,0],[394,-26],[344,-82],[337,-137]];
     for(let j=1;j<section.length;j++){
       const v=([x,u,n,m],[y,d])=>[s*(x+n*d*.49),y,u+m*d];
       strip(path.map(q=>[v(q,section[j-1]),v(q,section[j])]),j===3?iron:body,rear,'rear apron');
     }
     for(let j=0;j<4;j++){
       const y=397-j*12;
       strip(path.slice(4,9).map(([x,u,n,m])=>[[s*(x-n*(7+j*6)),y,u-m*(13+j*12)],[s*(x-n*(7+j*6)),y-5,u-m*(13+j*12)]]),zinc,rear,'apron bead');
     }
   }
   const eye=(r,d)=>circle(16,(x,y)=>[-466+x*r,331+y*r,3760+d]);
   border(eye,[[18,3],[27,3,scarlet],[27,-12,red]],rear,'tow eye');
   cyl([-466,353,3754],[-466,398,3731],10,red);
 });
 mount('rearLamps',0,'',()=>{
   box(0,611,3785,718,208,12,body);
   box(0,607,3796,465,120,13,iron);
   rect(0,607,3804,448,106,paper,rear);
   word('G  48  201',(x,y)=>[-x*385,607+y*68,3806],ink,rear);
   for(const s of sides){
     const contour=[[341,559],[350,547],[778,547],[827,557],[839,576],[831,683],[802,700],[351,700],[341,693]];
     const sag=(x,y)=>-.035*(x-341)-.00183*Math.max(0,x-685)**2-.073*(y-547);
     const lampFace=optical(s,'tail',590,623.5,3811,contour,[341,385,424,508,632,701,749,785,813,839],[547,585,624,662,700],sag,
      [['rev','rev',0,.167,0,1],['tred','tail',.167,.49,0,1],['tred','stop',.49,.802,0,1],['tamb','none',.802,1,0,1]],.052);
     lamps.at(-1).cellTints={tred:[1.41,.27,.201],rev:[1.35,1.38,1.37],tamb:[1.47,.76,.36]};
     poly(lampFace(1,-18),seal,rear,'lamp bucket');
     border(lampFace,[[0,0],[2,2,dark],[4,4,chrome],[5,0,iron],[5,-44,body]],rear,'lamp seal');
     // Ribbed lenses turn the corner into the return on the quarter panel.
     const back=(x,y,d)=>[s*x,y,3811+sag(x,y)+d],flank=[[835,3749],[850,3718],[863,3668],[867,3612]];
     const wrap=(y,d)=>flank.map(([x,u],i)=>[s*(x+d),y,u-(y-547)*(.09+i*.034)]);
     const bar=(lo,hi,d,k)=>strip(wrap(lo,d).map((q,i)=>[q,wrap(hi,d)[i]]),k,outside,'amber corner');
     bar(544,702,2,iron);bar(550,698,5,[.695,.107,.002]);
     for(let j=0;j<5;j++){
       const y=562+29*j;
       for(const [l,h,k] of [[350,424,silver],[425,739,[.37,.006,.004]],[741,834,[.76,.096,.003]]]){
         const xs=[l,...[508,632,701,749,785,813].filter(x=>x>l&&x<h),h];
         strip(xs.map(x=>[back(x,y,5),back(x,y+5,6)]),k,rear,'lens rib');
         strip(xs.map(x=>[back(x,y+5,6),back(x,y+7,5)]),j%2?rib:iron,rear,'lens edge');
       }
       bar(y,y+7,8,amber);
     }
   }
 });
 mount('boot lid',R,'',()=>{
   box(0,770,3784,1375,133,18,body);
   box(0,706,3797,1386,10,11,chrome);
   box(0,698,3797,659,6,14,seal);
   badge(778,3798,49,1);
   word('GALLIOT V8',(x,y)=>[471-306*x,742+26*y,3797],iron,rear);
   for(const s of sides){
     const lip=[[0,3769,873],[415,3766,871],[609,3751,869],[678,3741,866],[697,3731,862]];
     const sec=[[0,-25],[13,-17],[23,14],[25,42],[16,49],[-12,46],[-23,30],[-26,-12]];
     for(let j=1;j<sec.length;j++){
       const v=([x,u,y],[d,h])=>[s*x,y+h,u+d];
       strip(lip.map(q=>[v(q,sec[j-1]),v(q,sec[j])]),j===4?rib:seal,rear,'spoiler');
     }
     poly([[s*667,879,3787],[s*702,907,3741],[s*709,718,3778],[s*694,712,3786]],seal,rear,'spoiler end');
     cyl([s*292,794,3798],[s*292,795,3816],16,zinc,9);
     cyl([s*292,794,3813],[s*292,647,3821],8,seal);
     box(s*292,716,3817,32,39,16,iron);
     for(const y of [655,720,790])cyl([s*292,y,3819],[s*292,y,3830],7,chrome,6,T);
   }
 });
 // Follow the actual loft and its piecewise interpolation for graphics,
 // opening lines and trim. Offsets below are in millimetres.
 const across=(q,y)=>{
   for(let j=4;j<11;j++){
     const a=q[j],b=q[j+1];
     if(y<=b[1])return mix(a[0],b[0],Math.max(0,(y-a[1])/(b[1]-a[1])));
   }
   return q[11][0];
 };
 const surface=(u,y)=>{
   const i=rows.findIndex(r=>r.u>=u),a=rows[i-1],b=rows[i];
   return mix(across(a.pts,y),across(b.pts,y),(u-a.u)/(b.u-a.u));
 };
 const panelTop=(x,u,add=0)=>{
   const w=u<800?f(u,[[-782,496],[-729,518],[0,634],[636,693]]):f(u,[[3090,726],[3650,713],[3785,699]]);
   return [x,f(u,u<800?glHood201:glLid201)-10*(x/w)**2+add,u];
 };
 for(const [p,l,h] of [[H,-729,560],[R,3150,3785]])mount(p===H?'bonnet':'boot',p,'',()=>{
   for(const u of [l,h]){
     const half=at(u).slice(15);
     track([...half,...half.slice(0,-1).reverse().map(q=>mirror(q,-1))],6,seal,up);
   }
   for(const s of sides){
     const seam=range(l,h).map(r=>mirror(r.pts[15],s));
     track(seam,7,seal,up);
     track(seam.map(([x,y,z])=>[x-s*7,y+1,z]),2.7,p===H?iron:silver,up);
   }
 });
 mount('bonnet',H,'',()=>{
   // The broad matt panel has a shallow power bulge and two fine pressed ridges.
   const rise=u=>f(u,[[-729,0],[-626,5],[-335,11],[391,15],[560,2]]);
   for(const s of sides){
     const shape=range(-729,560);
     const at=(u,t,h)=>panelTop(s*t*(260+u*.102),u,3+rise(u)*h);
     for(const [lo,a,hi,b,k] of [[0,1,.866,.83,seal],[.866,.83,.94,.63,grille],[.94,.63,1,0,ink]])
       strip(shape.map(r=>[at(r.u,lo,a),at(r.u,hi,b)]),k,up,'bonnet pressing');
     const pin=(r,d)=>circle(12,(x,y)=>panelTop(s*464+r*x,-568+r*y,d));
     border(pin,[[4,8],[15,7,chrome],[18,4,zinc],[21,0,dark]],up);
     cyl(panelTop(s*464,-568,4),panelTop(s*464,-568,20),6,zinc,8);
     cyl(panelTop(s*464,-568,19),panelTop(s*424,-559,14),3,chrome,6,T);
     cyl(panelTop(289*s,435,3),panelTop(289*s,435,15),7,ink,6);
   }
   const rally=(x,z)=>panelTop(x,-426+z,20);
   plate([rally(-174,-104),rally(174,-104),rally(174,104),rally(-174,104)],paper,up,'plaque');
   word('GALLIOT',(x,y)=>panelTop(293*x,-489+49*y,22),ink,up);
   word('48',(x,y)=>panelTop(137*x,-392+94*y,23),scarlet,up);
 });
 mount('cowl',0,'',()=>{
   for(const s of sides){
     const tab=(x,u,d)=>panelTop(x*s,u,d);
     const port=[[66,584],[480,584],[539,626],[58,626]];
     poly(port.map(([x,u])=>tab(x,u,4)),grille,up,'scuttle vent');
     for(let j=0;j<29;j++){
       const x=72+14*j;
       plate([tab(x,585,6),tab(x+6,585,6),tab(x+12,626,6),tab(x+6,626,6)],zinc,up,'scuttle slot');
     }
   }
 });
 for(const s of sides){
   const N=[s,0,0],pt=(q,d=0)=>[s*(q[0]+d),q[1],q[2]],side=(u,y,d)=>[s*(surface(u,y)+d),y,u];
   const door=panels.find(t=>t.sd===s&&t.kind==='door').n;
   const paint=(l,h,y,z,k,d,tag='paint')=>{
     const list=[l,...range(l+1,h-1).map(r=>r.u),h];
     // A single chord would disappear under the beltline and rocker.
     const levels=[y,...[433,748,754,761,875,880].filter(v=>v>y&&v<z),z];
     for(let i=1;i<levels.length;i++)
       strip(list.map(u=>[side(u,levels[i-1],d),side(u,levels[i],d)]),k,outside,tag);
   };
   // The upper and lower edges of the frameless side glass do not share
   // longitudinal stations. Interpolate the two rails independently.
   const pane=(a,b,x,y,d)=>pt(cv3.lerp(cv3.lerp(at(a)[11],at(b)[11],x),cv3.lerp(at(a)[12],at(b)[12],x),y),d);
   const rail=(a,b,j,k,w,d)=>track(range(a,b).map(r=>pt(r.pts[j],d)),w,k,outside,N,0,'rail');
   const vert=(u,w,k,d)=>track([pt(at(u)[11],d),pt(at(u)[12],d)],w,k,outside,N,0,'upright');
   mount('roof surround',0,'',()=>{
     rail(900,2619,13,iron,18,3);rail(900,2619,13,chrome,8,7);
     rail(900,2619,12,ink,14,4);rail(900,2619,12,silver,4,7);
     vert(900,30,silver,5);vert(937,13,seal,6);vert(937,5,chrome,9);
     rail(1937,2540,11,seal,19,5);rail(1937,2540,11,chrome,10,8);
     vert(1937,11,seal,6);vert(1937,5,chrome,9);
     vert(2250,14,chrome,6);vert(2540,17,chrome,8);
     // Seven slanted ribs fill the fixed trim panel at the back of
     // the sliding glass. The darker side of each rib faces aft.
     for(let j=0;j<7;j++){
       const at=(t,y,d)=>pane(2250,2540,(j+t)/7,y,d);
       for(const [l,d,h,e,k] of [[.02,5,.2,13,bright],[.2,13,.68,9,zinc],[.68,9,.99,4,grille]])
         plate([at(l,.024,d),at(h,.024,e),at(h,.973,e),at(l,.973,d)],k,outside,'quarter louvre');
     }
   });
   mount('door',door,'',()=>{
     // The central closing strip belongs to the front window.
     vert(1916,19,iron,6);vert(1916,9,chrome,9);
     rail(937,1916,11,ink,18,5);rail(937,1916,11,chrome,10,9);
     for(const [u,k] of [[740,1],[1916,-1]]){
       const rim=[[341,30],[352,19],[407,10],[521,4],[758,0],[834,2],[864,13],[882,27]];
       track(rim.map(([y,d])=>side(u+k*d,y,6)),5,iron,outside,N,1,'door shut');
     }
     track([770,1005,1270,1510,1738,1886].map(u=>side(u,341,6)),5,grille,outside,N);
     paint(764,1916,876,882,iron,6);
     paint(764,1916,882,889,silver,7);
     paint(1113,1669,381,878,ink,9);
     paint(1124,1658,393,868,paper,11);
     paint(1124,1658,814,868,scarlet,13);
     paint(1124,1658,393,421,olive,13);
     const lettering=(x,y)=>side(1391+s*x*367,841+35*y,17);
     word('GALLIOT',lettering,paper,outside);
     // No. 48, drawn in the car's own condensed competition lettering.
     const num=(x,y)=>side(1391+s*x,y,24);
     const fill=(a,b,c,d)=>plate([num(a,b),num(c,b),num(c,d),num(a,d)],ink,outside,'race number');
     fill(-95,457,-45,754);fill(-95,754,-45,798);fill(-205,547,-18,607);
     plate([num(-205,607),num(-151,607),num(-45,798),num(-99,798)],ink,outside,'race number');
     for(const y of [535,705]){
       const ring=(r,d)=>circle(16,(x,h)=>num(114+(r+3)*x,y+r*h));
       border(ring,[[41,0],[92,0,ink]],outside,'race number');
     }
     const cup=circle(12,(x,y)=>side(1778+81*x,798+26*y,7));
     poly(cup,iron,outside,'handle cup');
     const a=side(1703,801,17),b=side(1854,801,17);
     cyl(a,b,10,chrome,9);cyl(a,side(1703,792,2),13,zinc);
     cyl(b,side(1854,792,2),12,silver);
     cyl(side(1841,799,22),side(1841,799,34),8,dark,8,T);
   });
   if(s===1)mount('mirror',door,'mirrorL',()=>{
     poly([side(901,881,3),side(1041,886,4),[785,1018,1055]],ink,outside,'mirror foot');
     cyl(side(976,878,1),[898,970,1018],19,iron);
     cyl([895,964,1018],[939,1003,1016],16,silver);
     const shape=(r,d)=>[[865,976],[1019,980],[1032,997],[1025,1064],[1012,1072],[871,1070],[857,1054],[856,990]].map(([x,y])=>[x+Math.sign(x-933)*r,y+Math.sign(y-1023)*r,1007-(x-946)*.17+d]);
     poly(shape(0,0),[.186,.244,.303],rear,'mirror glass');
     border(shape,[[0,1],[4,4,dark],[8,1,silver],[9,-29,chrome],[3,-48,zinc],[-9,-61,iron]],P(944,1024,982),'mirror case');
     poly(shape(-9,-61),silver,front,'mirror back');
   });
   for(const [l,h,n] of [[428,740,0],[740,1916,door],[1916,2394,0]])mount('rocker',n,'',()=>{
     for(let j=0;j<6;j++){
       const y=364+18*j;
       paint(l,h,y,y+6,zinc,6,'sill flute');
       paint(l,h,y+6,y+10,chrome,7,'pressed bead');
     }
     paint(l,h,285,305,iron,5);paint(l,h,305,311,silver,6);
   });
   mount('side pressings',0,'',()=>{
     for(const [l,h] of [[-626,740],[1916,3650]]){
       rail(l,h,8,zinc,4,4);rail(l,h,9,silver,3,5);
     }
     paint(483,712,568,838,ink,9);paint(491,704,576,830,paper,11);
     paint(491,704,785,802,ink,13);
     word('V8',(x,y)=>side(598+x*s*137,654+79*y,15),scarlet,outside);
     word('GALLIOT',(x,y)=>side(598+x*s*194,750+35*y,15),ink,outside);
     if(s<0){
       const p=(u,y)=>side(u,y,7);
       const flap=[p(2821,803),p(2825,881),p(3012,878),p(3017,804),p(2821,803)];
       for(let i=1;i<flap.length;i++)track(flap.slice(i-1,i+1),4,iron,outside,N,1,'fuel flap');
     }
   });
   mount('wheel arches',0,'',()=>{
     for(const a of [0,2815]){
       const arch=range(a-405,a+405);
       rail(a-405,a+405,4,seal,9,2);rail(a-405,a+405,5,grille,4,3);
       rail(a-405,a+405,7,ink,6,2);
       for(let i=1;i<arch.length;i+=2){
         const [x,y,u]=pt(arch[i].pts[6],4);
         poly(circle(6,(r,t)=>[x,y+3.8*r,u+3.8*t]),zinc,outside,'rivet');
       }
       const flap=[[640,322,a+347],[925,321,a+377],[947,104,a+490],[658,137,a+461]];
       for(const d of [0,5])poly(flap.map(([x,y,u])=>[s*x,y,u+d]),seal,d?rear:front,'mudflap');
       cyl([s*678,148,a+459],[s*712,282,a+586],5,iron,5);
       cyl([s*925,282,a+389],[s*926,282,a+393],7,chrome,6,T);
     }
   });
 }
 mount('glass trim',0,'',()=>{
   for(const [l,h,back] of [[690,900,false],[2619,3011,true]]){
     const normal=back?[0,.854,.521]:[0,.817,-.576];
     const path=[...at(l).slice(15).reverse(),...range(l+1,h-1).map(r=>r.pts[15]),...at(h).slice(15)];
     for(const s of sides){
       const ref=[0,-5,back?6:-5],q=[];
       for(let i=0;i<path.length;i++){
         if(i===6||i===12)continue;
         const p=mirror(path[i],s);
         if(i!==7&&i!==11){q.push(p);continue}
         const along=j=>{
           const d=ckSub(mirror(path[j],s),p),len=Math.hypot(...d);
           return p.map((v,a)=>v+d[a]*31/len);
         };
         const a=along(i===7?5:10),b=along(i===7?8:13);
         q.push(a,p.map((v,j)=>.5*v+.25*(a[j]+b[j])),b);
       }
       track(q,25,seal,ref,normal,4,'screen rubber');
       track(q,11,chrome,ref,normal,7,'screen bead');
       track(q,4,zinc,ref,normal,9,'screen rim');
     }
   }
 });
 mount('roof',0,'',()=>{
   const roof=(x,u,d)=>[x,1330-.000058*x*x-.000019*(u-1845)**2+d,u];
   for(const [a,b,d,k] of [[1616,2044,2,paper],[1616,1680,3,scarlet]])
     strip([-208,-142,-70,0,70,142,208].map(x=>[roof(x,a,d),roof(x,b,d)]),k,up,'roof number');
   word('48',(x,y)=>roof(-236*x,1854-244*y,4),ink,up);
   cyl([334,1270,2438],[341,1313,2463],12,iron,8);
   cyl([341,1296,2463],[357,1665,2628],3,grille,6);
 });
}
function glRim201(B,pt,xf,r,th,N){
 const back=xf-.047,o=pt(-1,0,0),silver=[.586,.61,.637],lip=[.886,.89,.897],dark=[.018,.019,.02],alloy=[.318,.354,.388];
 B.end();B.begin('rim',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   B.tri(pt(back-.008,0,a),pt(back-.008,r-.01,a),pt(back-.008,r-.01,b),dark,null,o);
   const bands=[[xf,r+.007],[xf+.009,r-.003,lip],[xf+.008,r-.015,silver],[back,r-.039,alloy],[back+.005,r-.046,silver]];
   for(let i=1;i<bands.length;i++){
     const [x,w]=bands[i-1],[y,v,k]=bands[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o);
   }
 }
 // Paired crossing spokes with a recessed bolt circle and deep outer lip.
 for(let i=0;i<16;i++)for(const s of [-1,1]){
   const a=i*Math.PI/8,t=a+s*.43;
   B.quad(pt(back+.023,.061,a+s*.083-.072),pt(back+.023,.061,a+s*.083+.072),pt(back+.009,r-.031,t+.033),pt(back+.009,r-.031,t-.033),s<0?alloy:silver,null,o);
 }
 B.end();B.begin('rimDetail',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   const bands=[[back+.022,.079],[back+.028,.069,silver],[back+.025,.044,alloy],[back+.032,.039,silver]];
   for(let i=1;i<bands.length;i++){
     const [x,w]=bands[i-1],[y,v,k]=bands[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o);
   }
   B.tri(pt(back+.032,0,a),pt(back+.032,.039,a),pt(back+.032,.039,b),dark,null,o);
 }
 for(const [n,h,d,k,dx] of [[5,.056,.013,dark,.029],[5,.056,.007,silver,.03],[32,r-.032,.003,alloy,.015]])for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n;
   const v=j=>{const y=h+d*Math.cos(j*Math.PI/3),z=d*Math.sin(j*Math.PI/3);return pt(back+dx,Math.hypot(y,z),a+Math.atan2(z,y))};
   for(let j=1;j<5;j++)B.tri(v(0),v(j),v(j+1),k,null,o);
 }
}
