// Ketch 30 · 1974 Carrera RS 3.0. Millimetres from the front axle.
// X left, Y above the road, U towards the rear of the car.
// Preserve the shared Group B donor. The earlier design measured the
// bonnet at wing height. Measure the centre panel at its actual shut line.
const tasmanBase197={land:G4_LANDMARKS.ketch_30,shape:G4_SHAPE.ketch_30};
G4_LANDMARKS.ketch_30={...tasmanBase197.land,nose:.539,wsTop:[1.01,1.282],roofHW:.588,
 hw:{...tasmanBase197.land.hw,nose:.73,tail:.675},blister:{out:.039,profile:'round'}};
G4_SHAPE.ketch_30={...tasmanBase197.shape,nose:{...tasmanBase197.shape.nose,db:.136,ds:.014},tail:{...tasmanBase197.shape.tail,db:.119}};
function keStyle197(){
 return {name:'Ketch 30',ke197:true,layout:'2+2 coupe, rear-mounted flat six, rear-wheel drive',
  noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
  wipers:{x:[-.252,.289],len:.414,park:-.055,t:.135},frame:'black',flare:'round',rim:['spokes',5,'#be944e'],rimIn:15,
  livery:{base:'#eae8df',hood:'#eae8df',roof:'#f1eee9',band:'#ba8d43',pin:'#bc1717'},
  aero:[],mudflaps:false,exhaust:{x:.597,y:.244,r:.032,tip:.007}};
}
const keArch197=[-373,-356,-330,-293,-244,-179,-99,0,99,179,244,293,330,356,373];
const keU197=[-827,-813,-777,-728,-638,-510,-424,...keArch197,439,505,560,642,680,706,729,749,830,1041,1061,1320,1540,1657,1693,1790,1874,...keArch197.map(v=>v+2272),2740,2880,3005,3100,3180,3210];
// The profile of the bonnet falls away between the taller lamp housings.
// The engine lid has a short, steep lower return below the spoiler.
const keHood197=[[-827,526],[-813,539],[-777,566],[-728,600],[-638,657],[-510,715],[-373,768],[-179,826],[0,859],[244,884],[439,898],[642,908]];
const keLid197=[[2645,957],[2740,922],[2880,870],[3005,809],[3100,755],[3180,697],[3210,657]];
// Rail U, foot U, window head U/Y, roof edge U, crown, roof half width,
// bow at the glass edge and drop at the gutter. The drip rail and window
// frame have their own curves, independent of the wheel arch stations.
const keTop197=[
 [680,687,696,911,668,915,684,174,13],
 [706,714,845,1065,802,1045,637,155,19],
 [729,746,996,1211,964,1201,583,130,24],
 [749,788,1066,1221,1104,1282,536,95,30],
 [830,848,1095,1227,1135,1299,536,78,31],
 [1041,1041,1140,1228,1175,1310,537,60,35],
 [1061,1061,1159,1229,1203,1315,538,49,36],
 [1320,1320,1353,1229,1349,1320,541,11,39],
 [1540,1540,1575,1214,1570,1308,543,0,40],
 [1657,1657,1723,1192,1702,1285,541,0,39],
 [1693,1693,1763,1185,1750,1275,539,0,38],
 [1790,1790,1864,1164,1812,1260,535,0,37],
 [1874,1874,1961,1138,1854,1248,532,0,36],
 [1899,1906,2026,1117,1876,1242,529,0,36],
 [1916,1930,2079,1097,1884,1239,526,0,36],
 [1942,1971,2124,1077,1904,1233,524,0,35],
 [1979,2019,2168,1055,1925,1226,522,0,35],
 [2028,2088,2206,1034,1940,1221,520,0,34],
 [2093,2160,2244,1011,1955,1215,519,0,34],
 [2173,2251,2270,971,1965,1210,517,0,33],
 [2272,2280,2291,945,1991,1201,514,0,33],
 [2371,2321,2332,936,2148,1136,527,-19,30],
 [2451,2391,2402,912,2329,1063,543,-28,23],
 [2516,2461,2476,891,2450,1004,550,-51,17],
 [2565,2513,2532,870,2490,987,556,-43,17],
 [2602,2580,2585,855,2560,975,554,-21,15],
 [2628,2613,2619,847,2613,965,549,-9,13],
 [2645,2644,2652,839,2650,955,536,0,12]
];
const keSpan197=[1,.96,.862,.638,.353,0];
function keScreen197(rear,t,r){
 const m=xeMix165,h=rear?1-t:t,w=rear?m(550,514,h):m(684,536,h);
 const roll=.55*r*r+.45*r**4,rad=1-Math.sqrt(1-Math.max(0,(r-.904)/.096)**2);
 const corner=rad*(1-4*h*(1-h))**9;
 const v=h+(h<.5?1:-1)*.059*corner,b=4*v*(1-v);
 const x=(w+6*b)*r-14*corner;
 return rear?[x,m(1004,1201,v)-m(17,33,v)*r*r+5*b,m(2501,1991,v)-51*(1-v)*roll+9*b]:
   [x,m(915,1282,v)-m(13,30,v)*r*r+8*b,m(494,1009,v)+m(174,95,v)*roll-14*b];
}
function keSection197(u){
 const f=xeLine165,m=xeMix165,front=u<1000,v=Math.abs(front?u:u-2272),arch=v<=373;
 const floor=f(u,[[-827,301],[-510,213],[-244,170],[2272,170],[2645,205],[3100,285],[3210,312]]);
 const sill=f(u,[[-827,350],[-373,248],[439,270],[1693,270],[1899,253],[2645,259],[3100,313],[3210,356]]);
 const low=arch?Math.max(sill,f(v,[[0,675],[99,665],[179,641],[244,601],[293,535],[330,452],[356,368],[373,252]])-(front?0:8)):sill;
 const wall=f(u,[[-827,392],[373,395],[505,547],[1790,547],[1899,495],[2645,495],[2880,523]]);
 const tub=arch?Math.max(low+10,v<327?Math.ceil(389+Math.sqrt(327**2-v**2)):0):sill-4;
 const width=f(u,[[-827,730],[-777,783],[-728,805],[-638,817],[-510,826],[-424,836],[-373,841],[-244,855],[-99,864],[0,865],[179,859],[330,839],[439,822],[560,816],[1320,815],[1657,825],[1693,827],[1790,835],[1899,861],[2028,880],[2173,888],[2272,889],[2451,886],[2565,869],[2740,837],[2880,813],[3005,787],[3100,760],[3180,721],[3210,672]]);
 const flare=f(v,[[0,1],[244,.96],[373,.77],[510,.32],[635,0]]);
 const press=front?55:93;
 const shoulder=f(u,[[-827,507],[-813,558],[-777,669],[-728,745],[-638,766],[-510,777],[-244,791],[0,807],[505,826],[1657,828],[2093,842],[2272,837],[2516,816],[2740,800],[3005,738],[3180,660],[3210,624]]);
 const rise=f(u,[[-827,524],[-813,569],[-777,695],[-728,777],[-638,810],[-510,827],[-244,840],[0,862],[439,889],[680,899],[1657,898],[2093,903],[2272,901],[2451,874],[2645,844],[2880,807],[3005,761],[3180,687],[3210,643]]);
 const toe=width-(arch?0:21),peak=Math.max(tub+7,low+22,Math.min(shoulder-30,low+48+(1-flare)*211));
 const waist=width-press*flare;
 const pts=[[0,floor],[wall,floor+1],[wall+2,tub-2],[toe-5,tub],[toe,low],[toe,low+15],
  [width-.3,arch?peak:low+59],[m(width,waist,.32)-1,m(peak,shoulder,.53)],[waist-10,shoulder],[waist-27,m(shoulder,rise,.68)]].map(([x,y])=>[x,y,u]);
 const cab=keTop197.find(row=>row[0]===u);
 if(cab){
   const [,b,d,h,e,y,w,bow,sag]=cab;
   const taper=z=>Math.max(0,z-1800)*.099;
   const belt=f(b,[[680,900],[1657,905],[2225,912],[2286,929],[2644,830]]);
   const edge=751-taper(d)-.417*(h-900);
   pts.push([751-taper(b),belt,b],[edge,h,d],[edge-9,h+17,d-3],[w+35,y-sag-4,e]);
   const t=({680:0,706:.32,729:.72,749:1,2272:0,2371:.31,2451:.67,2516:1})[u];
   for(const r of keSpan197)pts.push(t==null?[w*r,y-sag*r*r,e-bow*(1-r*r)]:keScreen197(u>=2272,t,r));
 }else{
   const deck=f(u,front?keHood197:keLid197);
   const mid=f(u,front?[[-827,621],[-638,638],[-244,651],[439,672],[642,712]]:[[2645,632],[2880,603],[3100,570],[3210,532]]);
   const edge=f(u,front?[[-827,415],[-510,476],[0,547],[439,623],[642,672]]:[[2645,531],[2880,505],[3210,475]]);
   const crown=front?rise:Math.max(deck-91,rise);
   pts.push([m(mid,waist-24,.55),crown-8,u],[mid,crown,u],
      [m(mid,edge,.39),m(crown,deck,.16),u],[edge+14,deck-7,u]);
   for(const r of keSpan197)pts.push([r*edge,deck-9*r*r,u]);
 }
 if(u>=-813&&u<=-510){
   // Tighten the inboard shoulder behind the headlight before it blends
   // into the taper of the bonnet. Avoid a vertical slab between the two.
   const h=f(u,[[-813,606],[-777,755],[-728,814],[-638,818],[-510,827]]);
   pts[11][1]=h;pts[10][1]=h-18;
   pts[12][1]=m(h,pts[14][1],.28);
 }
 if(u>439&&u<680)for(const q of pts.slice(12)){
   q[2]-=Math.min(1,(u-439)/203)*161*(1-Math.min(1,q[0]/675)**2);
 }
 return {u,pts,arch};
}
function keHull197({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001];
 Object.assign(H,{hinge:{p:p(0,895,439),a:[-1,0,0]},latch:p(0,539,-813),stay:1.15,max:1.45,z0:a-.439,zEnd:a+.813});
 Object.assign(R,{kind:'boot',id:'boot',hatch:false,hinge:{p:p(0,957,2645),a:[1,0,0]},latch:p(0,697,3180),stay:1.12,max:1.39,z0:a-2.645,zEnd:a-3.18});
 for(const d of doors)Object.assign(d,{zF:a-.505,zR:a-1.693,hinge:{p:p(801*d.sd,577,505),a:[0,-d.sd,0]},latch:p(811*d.sd,794,1657)});
 const rows=D.keRows=keU197.map(keSection197);
 // Share every glass edge with the pressed shell, including the little
 // triangular vent ahead of the sliding glass and the curved quarter.
 B.begin('shell',null,true,true);G.begin('glass',null,false,true);
 for(const sd of [-1,1]){
   const rings=rows.map(row=>row.pts.map(([x,y,z])=>p(sd*x,y,z))),door=doors.find(d=>d.sd===sd).n;
   for(let i=1;i<rings.length;i++){
     const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)*.5;
     const screen=u>680&&u<749||u>2272&&u<2516;
     for(let j=0;j<x.length-1;j++){
       const side=j===10&&(u>749&&u<1041||u>1061&&u<1657||u>1693&&u<2272);
       const glass=side||screen&&j>=14,s=glass?G:B;
       let k=glass?C.white:j<4?xeRub165:C.base,n=0;
       if(j===4&&rows[i-1].arch&&rows[i].arch)k=xeInk165;
       if(j>=14&&u>-813&&u<439)n=H.n;
       if(j>=14&&u>2645&&u<3180)n=R.n;
       if(j>=6&&j<=9&&u>505&&u<1693||j>=10&&j<=11&&u>749&&u<1693)n=door;
       if(j===10&&!side&&u>749&&u<2272||j===11&&u>749&&u<2272)k=xeInk165;
       const start=s.pn.length;
       if(sd>0)s.quad(x[j],y[j],y[j+1],x[j+1],k);else s.quad(x[j],x[j+1],y[j+1],y[j],k);
       s.pn.fill(n,start);
     }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?491:416,end?3210:-827);
     for(let j=1;j<r.length;j++){
       if(end?sd<0:sd>0)B.tri(o,r[j-1],r[j],C.base);else B.tri(o,r[j],r[j-1],C.base);
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
function keParts197(c,panels,num){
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
 const rows=D.keRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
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
 const gold=C.band,red=C.pin;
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
     const depth=d<0?d*(u<0?.46:.38):d;
     return [s*(x+n*depth),y,u+m*depth];
   };
   for(let j=1;j<section.length;j++)
     strip(path.map(row=>[pt(row,section[j-1]),pt(row,section[j])]),section[j][2],ref,kind);
   poly(section.slice(0,-1).map(q=>pt(path.at(-1),q)),body,outside,kind);
 }
 const circle=(n,point)=>Array.from({length:n},(_,i)=>point(Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)));
 const sign=(to,k,ref=rear)=>{
   // Condensed period lettering. The angular strokes are cut to the
   // available span so the name reads in both mirrors and at the tail.
   const glyphs=[
     [[0,0,0,1],[.07,.46,1,1],[.4,.63,1,0]],
     [[0,0,0,1],[0,0,1,0],[0,.5,.85,.5],[0,1,1,1]],
     [[0,1,1,1],[.5,1,.5,0]],
     [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
     [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]]];
   glyphs.forEach((g,j)=>{for(const [x,y,a,b] of g){
     const h=(x,y)=>to((j*1.38+x-3.26)/6.52,y-.5);
     if(a===x||b===y)plate([h(Math.min(x,a)-.068,Math.min(b,y)-.079),h(Math.max(x,a)+.068,Math.min(b,y)-.079),h(Math.max(x,a)+.068,Math.max(b,y)+.079),h(Math.min(x,a)-.068,Math.max(b,y)+.079)],k,ref);
     else plate([h(x,y-.103),h(a,b-.103),h(a,b+.103),h(x,y+.103)],k,ref);
   }});
 };
 mount('bumperF',0,'bumperF',()=>{
   const path=[[0,-927,0,-1],[330,-927,0,-1],[470,-921,.06,-1],[614,-899,.1,-1],[730,-873,.27,-.96],[779,-845,.56,-.8],[807,-798,.85,-.49],[817,-739,1,-.18],[822,-639,1,0],[828,-510,1,0],[839,-403,1,0]];
   for(const s of sides){
     sweep(s,path,[[509,-145],[522,-104,body],[522,0,body],[512,29,body],[503,36,body],[386,33,body],[371,24,body],[359,0,body],[265,-12,body],[212,-17,body],[198,-26,body],[198,-95,body],[262,-120,body],[509,-145,body]],[0,.369,1.946]);
     // The centre of the bumper reaches farther back than the curved corners.
     plate([[0,529,-932],[s*618,529,-898],[s*635,529,-792],[0,529,-797]],body,up,'bumper');
     sweep(s,path,[[520,-28],[522,1,ink],[530,1,seal],[530,-12,seal],[530,-115,body],[520,-28,ink]],[0,.523,1.91],'bumper seal');
     const turn=(o,d)=>[[547,416],[552,410],[704,411],[724,416],[729,466],[725,472],[553,473],[547,470]].map(([x,y])=>{
       x+=o*Math.sign(x-640);
       return [s*x,y+o*Math.sign(y-444),-953+(x-544)*.193+Math.max(0,x-614)*.041-d];
     });
     poly(turn(0,5),amber,front,'indicator');
     border(turn,[[0,6],[4,7,seal],[8,6,body],[11,-13,body]],front);
     const point=(x,y)=>[s*x,y,-958+(x-544)*.193+Math.max(0,x-614)*.041];
     for(let j=0;j<23;j++){
       const x=553+j*7.45;
       plate([point(x,415),point(x+3,415),point(x+3,469),point(x,469)],j%4?[.59,.094,.003]:[.98,.31,.009],front,'prism');
     }
     for(const x of [561,707])cyl(point(x,441),point(x,441).map((v,i)=>i===2?v-3:v),3.3,silver,6,T);
     // Circular brake feeds in the inset face below the indicators.
     const duct=(r,d)=>circle(20,(x,y)=>[s*(481+r*x),293+r*y,-932+r*(.113*x-.117*y)-d]);
     poly(duct(38,-10),black,front,'brake duct');
     border(duct,[[36,-12],[38,1,rib],[42,3,dark],[49,4,body],[65,-10,body]],front,'brake duct');
   }
   const cooler=(d,z)=>[[-296,206],[296,206],[309,209],[318,218],[318,341],[313,355],[299,360],[-299,360],[-313,355],[-318,341],[-318,218],[-309,190]].map(([x,y])=>[x+Math.sign(x)*d,y+Math.sign(y-270)*d,-944-z]);
   poly(cooler(0,1),black,front,'oil cooler');
   border(cooler,[[0,0],[0,9,grille],[5,14,seal],[13,15,body],[17,12,body],[22,-33,body],[22,-94,body]],front,'intake');
   for(let i=0;i<22;i++)rect(0,215+i*6.52,-947,623,2.2,grille);
   for(let i=-13;i<=13;i++)rect(22*i,283,-948,2.4,134,i%4?seal:rib);
 });
 mount('headlamps',0,'',()=>{
   for(const s of sides){
     const x=s*626,y=671,u=-799;
     // Raked H4 face in a bright retaining ring. A longer return below
     // the glass turns the housing into the crown of the front wing.
     const ring=(r,d)=>circle(32,(a,b)=>[x+a*r,y+b*r*.965,u+r*b*.351-d]);
     border(ring,[[105,1],[110,6,chrome],[116,7,silver],[120,4,iron],[123,2,seal],[126,-2,body],[130,-22,body],[138,-84,body],[143,-188,body]],P(x,y,u+194),'headlamp bucket');
     poly(ring(109,-7),seal,front);
     const grid=[-.106,-.068,0,.068,.106];
     const bend={us:grid,vs:grid,d:grid.map(v=>grid.map(t=>.013*(1-(t*t+v*v)/.106**2)))};
     lamp('head',[x,y,u-6],1,106,0,0,{bend,face:'caH4',n:[0,.351,.936],ay:[0,.936,-.351],reflectorDepth:.097});
     cyl([x,549,-849],[x,549,-855],4.5,iron,8,T);
   }
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   cyl([-411,606,-944],[411,606,-944],10,seal,10);
   for(const s of sides){
     cyl([s*332,517,-916],[s*341,616,-943],11,iron);
     for(const [a,y,u,r] of [[108,715,-974,91],[318,705,-971,87],[492,379,-1032,75]]){
       const x=a*s;
       if(a>400)cyl([x,377,-942],[x,377,u+16],20,iron);
       else cyl([x,605,-942],[x,665,-947],10,seal);
       const ring=(d,z)=>circle(20,(a,b)=>[x+a*(r+d),y+b*(r+d),u-z]);
       border(ring,[[0,0],[4,3,silver],[8,2,seal],[12,-5,dark],[11,-41,dark],[-12,-87,seal],[-56,-102,ink]],P(x,y,u+62),'spot');
       poly(ring(-52,-102),seal,rear,'spot');
       lamp(a>400?'fog':'aux',[x,y,u-3],1,r,0,0,{tint:[1.55,1.44,1.18],reflectorDepth:.081});
     }
   }
 });
 // The centre reflector is fixed to the rear valance. The clear reverse
 // window and red running/brake lens sit inboard of the amber corner.
 mount('bumperR',0,'bumperR',()=>{
   const path=[[0,3304,0,1],[375,3304,0,1],[532,3292,.13,.99],[667,3274,.23,.92],[731,3246,.45,.81],[758,3213,.79,.57],[780,3155,1,.18],[793,3073,1,0],[811,2916,1,0],[833,2758,1,0],[849,2655,1,0]];
   for(const s of sides){
     sweep(s,path,[[500,-143],[500,-37,body],[493,12,body],[480,25,body],[377,21,body],[358,11,body],[327,-14,body],[302,-37,body],[288,-69,body],[289,-119,body],[500,-143,body]],[0,.383,-1.61]);
     plate([[0,498,3316],[s*681,498,3275],[s*692,498,3183],[0,498,3182]],body,up,'bumper');
     sweep(s,path,[[495,-129],[496,9,dark],[508,8,ink],[508,-135,seal],[495,-129,ink]],[0,.501,-1.545],'bumper seal');
     cyl([s*343,418,3322],[s*343,418,3348],26,dark,12);
     cyl([s*343,418,3348],[s*343,418,3351],10,silver,8,T);
     box(s*509,322,3301,53,26,11,red);
   }
   box(0,422,3330,465,101,11,ink);
   rect(0,422,3338,448,87,[.845,.841,.769],rear);
   const reg=(x,y,w,h)=>rect(x,y,3340,w,h,black,rear);
   reg(162,436,11,33);reg(142,420,49,11);reg(126,422,11,63);
   reg(78,449,45,11);reg(61,422,11,62);
   for(const x of [-30,-85,-140]){
     reg(x,448,39,10);reg(x,396,39,10);
     if(x===-85){reg(x-16,422,10,54);reg(x+16,422,10,54)}
     else{reg(x,422,39,10);reg(x-16,435,10,25);reg(x===-30?x+16:x-16,407,10,25)}
   }
   reg(32,422,14,14);
 });
 mount('rearLamps',0,'',()=>{
   box(0,566,3252,940,129,93,seal);
   rect(0,567,3300,915,94,[.362,.003,.006],rear);
   for(const y of [528,605])rect(0,y,3301,906,4,[.58,.009,.004],rear);
   sign((u,v)=>[-u*719,566+44*v,3303],black);
   for(const s of sides){
     const outline=[[465,515],[732,515],[751,522],[756,535],[756,606],[749,614],[465,614]];
     const bend=(x,y)=>-.066*(x-465)-.00174*Math.max(0,x-592)**2-.045*(y-515);
     const lens=optical(s,'tail',610.5,564.5,3299,outline,[465,505,563,600,649,701,735,756],[515,558,614],bend,
      [['tred','tail',0,.155,0,1],['tred','stop',.155,.319,0,1],['rev','rev',.319,.464,0,1],['tamb','none',.464,1,0,1]],.037);
     lamps.at(-1).cellTints={tred:[1.63,.34,.26],rev:[1.6,1.67,1.69],tamb:[1.4,1.05,.52]};
     poly(lens(3,-17),ink,rear,'tail bucket');
     border(lens,[[0,0],[5,3,seal],[11,2,dark],[12,-103,body]],P(540*s,560,3060),'tail housing');
     const flank=[[756,3230],[776,3194],[788,3147],[798,3082],[802,3040]];
     const wrap=(y,d)=>flank.map(([x,u],i)=>[s*(x+d),y,u-(i===4?(y-515)*.35:0)]);
     const band=(l,h,d,k)=>strip(wrap(l,d).map((v,i)=>[v,wrap(h,d)[i]]),k,outside,'lamp return');
     band(499,628,1,seal);band(515,611,4,[.69,.142,.003]);
     for(let j=0;j<6;j++)band(520+j*15,524+j*15,6,amber);
     track(wrap(616,4),5,black,outside,[s,0,0]);
     // The short lower return closes the gap under the deck above the lamps.
     const rows=[[0,3300,3208,654],[470,3300,3209,648],[660,3273,3208,633],[756,3238,3155,663],[798,3080,3055,722]];
     strip(rows.map(([x,u,t,h])=>[[s*x,628,u],[s*x,h,t]]),body,rear,'rear apron');
     cyl([s*412,660,3193],[s*412,660,3249],19,silver,12);
     cyl([s*412,660,3248],[s*412,660,3253],8,iron,8,T);
   }
 });
 mount('engineLid',R,'',()=>{
   // Gold model badge below the painted deck, next to the right catch.
   const badge=(x,y,w,h)=>plate([[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([u,v])=>[-u-.28*(v-690),v,3193-(v-690)*1.35]),gold,rear,'badge');
   for(const y of [704,724])badge(257,y,43,7);
   for(const y of [684,704,724])badge(311,y,43,7);
   badge(257,684,8,44);badge(292,708,8,20);badge(293,684,8,21);
   badge(311,707,8,21);badge(346,688,8,20);
   // Raised glass-fibre plinth below the wide rubber lip. Section curves
   // converge to rounded corners in plan, leaving space to see underneath.
   const span=[0,.5,.78,.895,.96,1];
   const atWing=(r,[u,h,w,bow])=>[w*r,h-13*r*r,u-bow*r**4];
   const path=[[2662,946,451,-81],[2772,957,486,-66,body],[2960,960,546,-28,body],[3060,956,590,-17,body],[3140,955,624,12,body],[3230,960,645,38,body],[3270,966,662,65,body],[3318,984,685,89,seal],[3343,1008,685,90,dark],[3341,978,685,90,ink],[3311,952,678,78,seal],[3272,936,649,58,seal],[3180,910,538,25,body],[3063,883,452,-15,body],[2943,832,443,-18,body],[2767,893,439,-33,body],[2662,946,451,-81,body]];
   for(const s of sides){
     const ref=P(s*220,933,3040);
     for(let j=1;j<path.length;j++){
       strip(span.map(r=>[mirror(atWing(r,path[j-1]),s),mirror(atWing(r,path[j]),s)]),path[j][4],ref,'spoiler');
       const a=mirror(atWing(1,path[j-1]),s),b=mirror(atWing(1,path[j]),s);
       poly([a,b,[s*491,934,2960]],j>=7&&j<=11?seal:body,outside,'spoiler');
     }
     const rubber=[[2865,966,514,503],[2988,967,592,520],[3081,970,648,529],[3167,983,684,526],[3220,996,698,518],[3253,1008,685,505]];
     // Broad black corner pieces lap over the painted centre.
     const lip=[[0,3263,3343],[309,3254,3339],[505,3236,3316],[605,3228,3288],[685,3220,3253]];
     strip(lip.map(([x,l,h])=>[[s*x,974,l],[s*x,1008-8*(x/685)**2,h]]),seal,up,'wing edge');
     strip(lip.map(([x,l,h])=>[[s*x,1008-8*(x/685)**2,h],[s*x,972,h-2]]),ink,rear,'wing edge');
     strip(rubber.map(([u,h,x,inset])=>[[s*inset,968,u],[s*x,h,u]]),seal,up,'wing edge');
     strip(rubber.map(([u,h,x])=>[[s*x,h,u],[s*(x-5),h-36,u]]),ink,outside,'wing edge');
   }
   for(const [u,d,w,y,rise,n] of [[2670,217,433,951,14,16],[3074,96,261,961,0,8]]){
     const f=(x,t,o)=>[x,y+t*rise+o,u+t*d];
     plate([f(-w,0,0),f(w,0,0),f(w,1,0),f(-w,1,0)],black,up,'grille');
     for(let i=0;i<n;i++){
       const a=i/n,b=(i+.54)/n;
       plate([f(6-w,a,5),f(w-6,a,5),f(w-6,b,7),f(6-w,b,7)],rib,up,'grille vane');
     }
     for(let j=-2;j<=2;j++)cyl(f(j*w*.48,0,7),f(j*w*.48,1,7),3,seal,5);
   }
 });
 // Follow the actual loft and its piecewise interpolation for graphics,
 // opening lines and trim. Offsets below are in millimetres.
 const across=(q,y)=>{
   for(let j=4;j<10;j++){
     const a=q[j],b=q[j+1];
     if(y<=b[1])return mix(a[0],b[0],Math.max(0,(y-a[1])/(b[1]-a[1])));
   }
   return q[10][0];
 };
 const surface=(u,y)=>{
   const i=rows.findIndex(r=>r.u>=u),a=rows[i-1],b=rows[i];
   return mix(across(a.pts,y),across(b.pts,y),(u-a.u)/(b.u-a.u));
 };
 const lid=(x,u,table,edge)=>[x,f(u,table)-9*(x/edge)**2+4,u];
 const centreline=(u,j)=>[...at(u).slice(j),...at(u).slice(j,-1).reverse().map(q=>mirror(q,-1))];
 for(const [u,back] of [[-813,0],[439,0],[2645,1],[3180,1]]){
   mount(back?'engineLid':'hood',back?R:H,'',()=>track(centreline(u,14),6,seal,up));
 }
 mount('hood',H,'',()=>{
   sign((a,b)=>lid(a*696,-752+48*b,keHood197,439),gold,front);
   // A thin pressed perimeter is visible when the front lid is open.
   for(const s of sides){
     const q=range(-777,373);
     strip(q.map(r=>{const [x,y,u]=r.pts[14];return [[s*(x-39),y-17,u],[s*(x-66),y-33,u]]}),body,[0,2,0],'inner rib');
   }
 });
 mount('cowl',0,'',()=>{
   const pt=(x,y,u)=>[x,y-6*(x/227)**2,u+18*(x/227)**2];
   const lip=(x,t)=>pt(x,901+t*12,446+t*32);
   const line=[-221,-115,0,115,221];
   strip(line.map(x=>[lip(x,0),lip(x,1)]),black,up,'vent');
   for(let i=0;i<44;i++){
     const x=-212+i*9.8;
     plate([lip(x,.05),lip(x+3,.05),lip(x+3,.9),lip(x,.9)].map(([a,b,c])=>[a,b+1,c]),rib,up,'slot');
   }
 });
 for(const s of sides){
   const N=[s,0,0],pt=(q,d=0)=>[s*(q[0]+d),q[1],q[2]],side=(u,y,d)=>[s*(surface(u,y)+d),y,u];
   const door=panels.find(t=>t.sd===s&&t.kind==='door').n;
   const paint=(l,h,y,z,k,d,tag='paint')=>{
     const list=[l,...range(l+1,h-1).map(r=>r.u),h];
     strip(list.map(u=>[side(u,y,d),side(u,z,d)]),k,outside,tag);
   };
   const doorEdge=(u,sweep)=>{
     const curve=([y,k])=>side(u+sweep*k,y,5);
     return [[324,34],[333,17],[352,5],[393,0],[508,0],[676,0],[800,2],[846,11],[870,31],[881,66]].map(curve);
   };
   mount('door',door,'',()=>{
     const front=doorEdge(505,1),aft=doorEdge(1693,-1);
     track(front,5,iron,outside,N);track(aft,5,iron,outside,N);
     track(range(505,1693).map(r=>side(r.u,323,5)),6,iron,outside,N);
     track(range(560,1657).map(r=>side(r.u,880,5)),4,iron,outside,N);
     paint(507,1692,355,431,gold,6);
     paint(507,1692,343,349,gold,6);
     sign((x,y)=>side(1096+s*(x*774+y*23),393+52*y,10),body,outside);
     // Individual strokes keep the competition number readable in the
     // narrow space above the sill stripe. Both door panels read 47.
     const number=(x,y)=>side(1078+s*x,y,11);
     const stroke=(x,y,a,b)=>plate([number(x,y),number(x,b),number(a,b),number(a,y)],ink,outside,'race number');
     stroke(-92,487,-38,776);stroke(-194,562,-14,610);
     plate([number(-197,606),number(-146,606),number(-55,776),number(-111,776)],ink,outside,'race number');
     stroke(18,727,185,776);
     plate([number(131,730),number(185,730),number(87,487),number(26,487)],ink,outside,'race number');
     // Recessed finger cup and sprung handle with round lock.
     const oval=circle(16,(x,y)=>side(1535+71*x,785+27*y,7));
     poly(oval,iron,outside,'handle cup');
     cyl(side(1457,803,6),side(1457,803,28),11,dark);
     cyl(side(1454,803,24),side(1617,803,24),12,seal,8);
     cyl(side(1615,801,4),side(1615,801,31),21,ink,10);
     cyl(side(1615,801,31),side(1615,801,34),10,silver,10,T);
     cyl(side(1615,801,34),side(1615,801,35),5,dark,6,T);
     for(const [l,h] of [[749,1041],[1061,1657]]){
       for(const j of [10,11])track(range(l,h).map(r=>pt(r.pts[j])),17,seal,outside,N,6,'glass seal');
       for(const u of [l,h])track(at(u).slice(10,12).map(q=>pt(q)),17,seal,outside,N,6,'window post');
     }
     track(range(749,1693).map(r=>pt(r.pts[10])),4,iron,outside,N,8);
     // The demonstration car has one small black mirror on the driver side.
     });
   if(s===1)mount('mirror',door,'mirrorL',()=>{
       cyl(side(798,873,-8),side(798,873,21),25,ink,12);
       cyl(side(798,873,7),[877,936,815],12,seal);
       const shape=(r,d)=>[[835,934],[842,920],[979,920],[989,929],[989,1005],[981,1014],[843,1014],[835,1006]].map(([x,y])=>[x+Math.sign(x-913)*r,y+Math.sign(y-965)*r,832-(x-910)*.19+d]);
       poly(shape(0,0),[.238,.276,.32],rear,'mirror glass');
       border(shape,[[0,1],[5,6,dark],[9,3,seal],[8,-30,seal],[1,-48,ink],[-11,-53,ink]],P(909,965,805),'mirror case');
       poly(shape(-11,-53),seal,front,'mirror back');
   });
   mount('rocker',0,'',()=>{
     for(const [a,b] of [[385,504],[1695,1886]]){
       paint(a,b,354,431,gold,7);paint(a,b,343,349,gold,7);
     }
     const rail=range(373,1899);
     strip(rail.map(r=>[pt(r.pts[5],4),[s*(r.pts[4][0]+1),239,r.u]]),body,outside,'sill');
     strip(rail.map(r=>[[s*(r.pts[4][0]+1),240,r.u],[s*(r.pts[4][0]-20),210,r.u]]),dark,outside,'sill');
     for(const [lo,hi] of [[-373,373],[1899,2645]]){
       const arch=range(lo,hi);
       track(arch.map(r=>pt(r.pts[4])),9,dark,outside,N,2,'arch return');
       track(arch.map(r=>pt(r.pts[5])),6,body,outside,N,1,'arch lip');
       // The black liner returns behind the tread at the inner tub.
       strip(arch.map(r=>[[s*(r.pts[2][0]+11),190,r.u],[s*(r.pts[2][0]+11),r.pts[2][1]-1,r.u]]),ink,outside,'wheel tub');
     }
     if(s===1){
       const q=circle(22,(x,y)=>side(289+96*x,821+31*y,6));
       track([...q,q[0]],4,iron,outside,N);
     }
   });
   mount('quarterGlass',0,'',()=>{
     const rows=range(1693,2272);
     for(const j of [10,11])track(rows.map(r=>pt(r.pts[j])),20,seal,outside,N,6,'quarter seal');
     for(const u of [1693,2272])track(at(u).slice(10,12).map(q=>pt(q)),18,dark,outside,N,6);
     track(range(749,2272).map(r=>pt(r.pts[12])),10,seal,outside,N,5,'drip rail');
     track(range(749,2272).map(r=>pt(r.pts[12])),2,iron,outside,N,9);
   });
   for(const [a,b,back] of [[-813,439,0],[2645,3180,1]])mount(back?'engineLid':'hood',back?R:H,'',()=>{
     const sections=range(a,b).map(r=>pt(r.pts[14]));
     track(sections,6,dark,up,[0,1,0],3,'panel edge');
     strip(sections.map(([x,y,u])=>[[x,y,u],[x-s*8,y-17,u+3]]),iron,outside,'lid edge');
     strip(sections.map(([x,y,u])=>[[x-s*8,y-17,u+3],[x-s*39,y-17,u+3]]),body,[0,2,0],'lid return');
   });
   mount('screen',0,'',()=>{
     for(const [l,h,back] of [[680,749,0],[2272,2516,1]]){
       const norm=back?[0,.94,.37]:[0,.81,-.58];
       const line=[...at(l).slice(14).reverse(),...range(l+1,h-1).map(r=>r.pts[14]),...at(h).slice(14)];
       track(line.map(q=>pt(q)),23,ink,up,norm,5,'rubber surround');
       track(line.map(q=>pt(q)),3.5,iron,up,norm,7,'screen bead');
     }
   });
 }
}
function keRim197(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.056:.036),o=pt(-1,0,0),silver=[.693,.713,.724],lip=[.94,.937,.88],dark=[.012,.014,.016],gold=C.band;
 B.end();B.begin('rim',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   B.tri(pt(back,0,a),pt(back,r-.01,a),pt(back,r-.01,b),dark,null,o);
   const bands=[[xf,r],[xf+.009,r-.009,lip],[back+.005,r-.026,silver],[back+.004,r-.037,gold]];
   for(let i=1;i<bands.length;i++){
     const [x,w]=bands[i-1],[y,v,k]=bands[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o);
   }
 }
 // Scalloped five-petal centres. Keep the broad gold faces in road views.
 for(let i=0;i<5;i++){
   const a=(.25+i*.4)*Math.PI,p=(dx,h,t)=>pt(back+dx,h,a+t);
   const rows=[[.028,.031,.628],[.073,.027,.628],[.103,.022,.36],[.14,.019,.32],[.159,.011,.393]];
   for(let j=1;j<rows.length;j++){
     const [h,d,t]=rows[j-1],[w,e,b]=rows[j];
     B.quad(p(d,h,-t),p(d,h,t),p(e,w,b),p(e,w,-b),gold,null,o);
   }
 }
 B.end();B.begin('rimDetail',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   const layers=[[xf,r+.01],[xf+.011,r+.003,silver],[xf+.012,r-.008,lip],[xf+.006,r-.013,silver],[back+.011,r-.022,lip],[back+.012,r-.032,gold]];
   for(let i=1;i<layers.length;i++){
     const [x,w]=layers[i-1],[y,v,k]=layers[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o);
   }
   B.quad(pt(back+.03,.037,a),pt(back+.03,.037,b),pt(back+.039,.031,b),pt(back+.039,.031,a),dark,null,o);
   B.tri(pt(back+.039,0,a),pt(back+.039,.031,a),pt(back+.039,.031,b),dark,null,o);
 }
 for(let i=0;i<5;i++){
   const a=(.25+i*.4)*Math.PI,p=(dx,h,t)=>pt(back+dx,h,a+t);
   const hub=p(.015,.135,0);
   B.end();B.begin('rimDetail',hub,false);
   for(const s of [-1,1]){
     const rows=[[.073,.027,.628],[.103,.022,.36],[.14,.019,.32],[.159,.011,.393]];
     for(let j=1;j<rows.length;j++){
       const [h,d,t]=rows[j-1],[w,e,b]=rows[j];
       B.quad(p(d,h,t*s),p(e,w,b*s),p(.006,w,b*s),p(.006,h,t*s),[.232,.127,.044],null,hub);
     }
   }
   B.end();B.begin('rimDetail',o,false);
   for(const [r,d,k] of [[.014,.029,dark],[.008,.033,silver]]){
     const v=j=>{const y=.057+r*Math.cos(j*Math.PI/3),z=r*Math.sin(j*Math.PI/3);return p(d,Math.hypot(y,z),.628+Math.atan2(z,y))};
     for(let j=1;j<5;j++)B.tri(v(0),v(j),v(j+1),k,null,o);
   }
 }
}
