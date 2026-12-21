// Ketch 30 · 911 SC Group 4, Sanremo 1981. Millimetres from the front axle.
// X left, Y above the road, U towards the rear of the car.
// Keep the Group B donor independent. The nose datum is the centre
// of the luggage lid at its front shut line, between the headlamps.
const tasmanBase197={land:G4_LANDMARKS.ketch_30,shape:G4_SHAPE.ketch_30};
G4_LANDMARKS.ketch_30={...tasmanBase197.land,nose:.539,wsTop:[1.01,1.282],roofHW:.588,
 hw:{...tasmanBase197.land.hw,nose:.73,tail:.675},blister:{out:.039,profile:'round'}};
G4_SHAPE.ketch_30={...tasmanBase197.shape,nose:{...tasmanBase197.shape.nose,db:.136,ds:.014},tail:{...tasmanBase197.shape.tail,db:.119}};
function keStyle198(){
 return {name:'Ketch 30',ke198:true,keHood:keHood198,keLid:keLid198,layout:'2+2 coupe, rear-mounted flat six, rear-wheel drive',
  noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
  wipers:{x:[-.252,.289],len:.414,park:-.055,t:.135},frame:'black',flare:'round',rim:['spokes',5,'#191b20'],rimIn:15,
  livery:{base:'#f0efe9',hood:'#f0efe9',roof:'#f2f0ed',band:'#112857',pin:'#cd1425'},
  aero:[],mudflaps:false,exhaust:{x:.597,y:.244,r:.032,tip:.007}};
}
const keArch198=[-373,-356,-330,-293,-244,-179,-99,0,99,179,244,293,330,356,373];
const keU198=[-827,-813,-777,-728,-638,-510,-424,...keArch198,439,505,560,642,680,706,729,749,830,1041,1061,1320,1540,1657,1693,1790,1874,...keArch198.map(v=>v+2272),2740,2880,3005,3100,3180,3210];
// The profile of the bonnet falls away between the taller lamp housings.
// The engine lid has a short, steep lower return below the spoiler.
const keHood198=[[-827,526],[-813,539],[-777,566],[-728,595],[-638,640],[-510,696],[-373,745],[-179,800],[0,842],[244,877],[439,898],[642,908]];
const keLid198=[[2645,957],[2740,922],[2880,870],[3005,809],[3100,755],[3180,697],[3210,657]];
// Rail U, foot U, window head U/Y, roof edge U, crown, roof half width,
// bow at the glass edge and drop at the gutter. The drip rail and window
// frame have their own curves, independent of the wheel arch stations.
const keTop198=[
 [680,692,697,892,668,915,684,174,13],
 [706,714,843,1042,802,1045,637,155,19],
 [729,736,999,1188,964,1201,583,130,24],
 [749,781,1069,1211,1104,1282,536,95,30],
 [830,840,1090,1217,1135,1294,537,78,31],
 [1041,1029,1157,1222,1175,1305,538,60,35],
 [1061,1049,1177,1223,1203,1311,539,49,36],
 [1320,1320,1374,1223,1306,1320,541,11,37],
 [1540,1540,1615,1209,1551,1310,543,0,37],
 [1657,1666,1802,1190,1682,1294,544,0,37],
 [1693,1700,1836,1183,1742,1284,543,0,37],
 [1790,1790,1911,1161,1799,1270,541,0,36],
 [1874,1874,1996,1132,1830,1262,538,0,36],
 [1899,1906,2060,1106,1851,1255,534,0,36],
 [1916,1940,2118,1085,1867,1250,529,0,35],
 [1942,1995,2168,1063,1883,1245,526,0,35],
 [1979,2049,2217,1040,1902,1240,523,0,34],
 [2028,2114,2258,1010,1920,1235,520,0,34],
 [2093,2181,2290,982,1940,1229,518,0,34],
 [2173,2246,2310,954,1964,1220,516,0,33],
 [2272,2301,2317,930,1988,1211,514,0,33],
 [2371,2344,2358,925,2164,1143,527,-19,30],
 [2451,2404,2415,909,2350,1051,543,-28,23],
 [2516,2467,2478,890,2535,978,555,-54,17],
 [2565,2521,2533,872,2563,970,555,-40,17],
 [2602,2580,2585,855,2591,964,553,-25,15],
 [2628,2613,2619,847,2619,961,547,-12,13],
 [2645,2644,2652,839,2650,955,536,0,12]
];
const keSpan198=[1,.96,.862,.638,.353,0];
function keScreen198(rear,t,r){
 const m=xeMix165,h=rear?1-t:t,w=rear?m(555,514,h):m(684,536,h);
 const roll=.55*r*r+.45*r**4,rad=1-Math.sqrt(1-Math.max(0,(r-.904)/.096)**2);
 const corner=rad*(1-4*h*(1-h))**9;
 const v=h+(h<.5?1:-1)*.059*corner,b=4*v*(1-v);
 const x=(w+6*b)*r-14*corner;
 return rear?[x,m(978,1211,v)-m(17,33,v)*r*r+5*b,m(2589,1988,v)-54*(1-v)*roll+9*b]:
   [x,m(915,1282,v)-m(13,30,v)*r*r+8*b,m(494,1009,v)+m(174,95,v)*roll-14*b];
}
function keSection198(u){
 const f=xeLine165,m=xeMix165,front=u<1000,v=Math.abs(front?u:u-2272),arch=v<=373;
 const floor=f(u,[[-827,301],[-510,213],[-244,170],[2272,170],[2645,205],[3100,285],[3210,312]]);
 const sill=f(u,[[-827,350],[-373,248],[439,270],[1693,270],[1899,253],[2645,259],[3100,313],[3210,356]]);
 const low=arch?Math.max(sill,f(v,[[0,675],[99,665],[179,641],[244,601],[293,535],[330,452],[356,368],[373,252]])-(front?0:8)):sill;
 const wall=f(u,[[-827,392],[373,395],[505,547],[1790,547],[1899,495],[2645,495],[2880,523]]);
 const tub=arch?Math.max(low+10,v<327?Math.ceil(389+Math.sqrt(327**2-v**2)):0):sill-4;
 const width=f(u,[[-827,730],[-777,783],[-728,805],[-638,817],[-510,826],[-424,836],[-373,841],[-244,855],[-99,863],[0,865],[179,858],[330,845],[373,837],[439,819],[560,816],[1320,820],[1657,826],[1693,826],[1790,832],[1874,845],[1899,856],[2028,880],[2173,887],[2272,889],[2451,885],[2565,872],[2645,858],[2740,815],[2880,813],[3005,787],[3100,760],[3180,721],[3210,672]]);
 const flare=f(v,[[0,1],[244,.96],[373,.77],[510,.32],[635,0]]);
 const press=front?58:78;
 const shoulder=f(u,[[-827,507],[-813,548],[-777,664],[-728,719],[-638,730],[-510,737],[-244,760],[0,758],[505,768],[1657,764],[2093,775],[2272,769],[2516,750],[2740,760],[3005,710],[3180,655],[3210,617]]);
 const rise=f(u,[[-827,524],[-813,569],[-777,695],[-728,772],[-638,804],[-510,827],[-244,845],[0,862],[439,885],[680,886],[1657,868],[2093,866],[2272,862],[2451,852],[2645,832],[2880,790],[3005,752],[3180,681],[3210,641]]);
 const toe=width-(arch?0:18),peak=Math.max(tub+7,low+22,Math.min(shoulder-30,low+48+(1-flare)*211));
 // The bolted-on arch has a rolled edge, then a short radius into the wing.
 const waist=width-press*flare;
 const archTop=Math.min(shoulder-37,low+35);
 const pts=[[0,floor],[wall,floor+1],[wall+2,tub-2],[toe-14,arch?low+9:tub],[toe,low],[toe,low+14],
  [arch?width-8:width,arch?archTop:low+58],[arch?width-28:m(width,waist,.12),arch?archTop+19:m(peak,shoulder,.53)],[waist-4,shoulder],[waist-20,m(shoulder,rise,.68)]].map(([x,y])=>[x,y,u]);
 if(arch){
   // Fan the flare radially out from the wheel centre to keep the lip
   // approximately the same thickness at the sides and at the crown.
   const k=(front?u:u-2272)/373;
   for(const j of [5,6,7]){
     const w=[12,33,61][j-5];
     pts[j][2]+=w*k;
     pts[j][1]=low+Math.max(2,(pts[j][1]-low)*(1-.8*k*k));
   }
 }
 const cab=keTop198.find(row=>row[0]===u);
 if(cab){
   const [,b,d,h,e,y,w,bow,sag]=cab;
   const taper=z=>Math.max(0,z-1800)*.099;
   const belt=f(b,[[680,884],[1657,883],[2050,885],[2181,888],[2246,893],[2301,910],[2344,919],[2644,830]]);
   const edge=754-taper(d)-.431*(h-876);
   pts.push([754-taper(b),belt,b],[edge,h,d],[edge-9,h+17,d-3],[w+35,y-sag-4,e]);
   const t=({680:0,706:.32,729:.72,749:1,2272:0,2371:.31,2451:.67,2516:1})[u];
   for(const r of keSpan198)pts.push(t==null?[w*r,y-sag*r*r,e-bow*(1-r*r)]:keScreen198(u>=2272,t,r));
 }else{
   const deck=f(u,front?keHood198:keLid198);
   const mid=f(u,front?[[-827,638],[-638,649],[-244,661],[439,670],[642,711]]:[[2645,632],[2880,603],[3100,570],[3210,532]]);
   const edge=f(u,front?[[-827,428],[-510,475],[0,543],[439,622],[642,672]]:[[2645,531],[2880,505],[3210,475]]);
   const crown=front?rise:Math.max(deck-91,rise);
   pts.push([m(mid,waist-24,.55),crown-8,u],[mid,crown,u],
      [m(mid,edge,.39),m(crown,deck,.16),u],[edge+14,deck-7,u]);
   for(const r of keSpan198)pts.push([r*edge,deck-9*r*r,u]);
 }
 if(u>=-813&&u<=-510){
   // Tighten the inboard shoulder behind the headlight before it blends
   // into the taper of the bonnet. Avoid a vertical slab between the two.
   const h=f(u,[[-813,615],[-777,760],[-728,804],[-638,818],[-510,827]]);
   pts[11][1]=h;pts[10][1]=h-33;
   pts[12][1]=m(h,pts[14][1],.28);
   // Pull the inboard edge under the lamp ring where it meets the bonnet.
   if(u===-777){pts[10][0]=712;pts[11][1]=773;pts[12][0]=554}
   if(u===-728){pts[10][0]=707;pts[10][1]=787;pts[12][0]=566;pts[12][1]=763}
 }
 if(u>439&&u<680)for(const q of pts.slice(12)){
   q[2]-=Math.min(1,(u-439)/203)*161*(1-Math.min(1,q[0]/675)**2);
 }
 return {u,pts,arch};
}
function keHull198({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001];
 Object.assign(H,{hinge:{p:p(0,895,439),a:[-1,0,0]},latch:p(0,539,-813),stay:1.15,max:1.45,z0:a-.439,zEnd:a+.813});
 Object.assign(R,{kind:'boot',id:'boot',hatch:false,hinge:{p:p(0,957,2645),a:[1,0,0]},latch:p(0,697,3180),stay:1.12,max:1.39,z0:a-2.645,zEnd:a-3.18});
 for(const d of doors)Object.assign(d,{zF:a-.505,zR:a-1.693,hinge:{p:p(801*d.sd,577,505),a:[0,-d.sd,0]},latch:p(811*d.sd,794,1657)});
 const rows=D.keRows=keU198.map(keSection198);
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
       if(j===4&&rows[i-1].arch&&rows[i].arch)k=xeDull165;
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
function keParts198(c,panels,num){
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
 const navy=C.band,red=C.pin;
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
 // SC impact bumpers end in black accordion boots, with the apron inset below.
 function bellows(s,back){
   const section=(u,x,y,z)=>[[s*x,y,u],[s*x,z,u]];
   const folds=[];
   for(let i=0;i<=16;i++){
     const t=i/16,offset=i%2?8:0;
     folds.push(back?section(3140-144*t,810+17*t+offset,356,509):
       section(-737+157*t,848+10*t+offset,351,531));
   }
   strip(folds,seal,outside,'bellows');
   for(const j of [0,1]){
     strip(folds.map(row=>{
       const [x,y,u]=row[j];return [[x,y,u],[x-s*23,y,u]];
     }),dark,j?up:[0,2,0],'bellows cap');
   }
   for(const [i,row] of folds.entries()){
     if(i===0||i===16)plate([row[0],row[1],...row.slice().reverse().map(([x,y,u])=>[x-s*32,y,u])],seal,i===0?front:rear,'bellows end');
   }
   for(let i=1;i<folds.length;i+=2){
     const [[x,y,u],[,z]]=folds[i];
     plate([[x,y,u-3],[x,y,u+2],[x,z,u+2],[x,z,u-3]],rib,outside,'bellows rib');
   }
 }
 mount('bumperF',0,'bumperF',()=>{
   const path=[[0,-927,0,-1],[264,-925,0,-1],[448,-917,.06,-1],[602,-900,.15,-.99],[698,-879,.29,-.95],[758,-852,.53,-.84],[791,-812,.83,-.54],[810,-749,.98,-.17],[814,-678,1,0],[818,-575,1,0],[812,-388,1,0]];
   for(const s of sides){
     sweep(s,path,[[510,-109],[518,-109,body],[518,8,body],[509,28,body],[497,36,body],[397,34,body],[379,26,body],[367,4,body],[360,-16,seal],[318,-27,body],[247,-54,body],[213,-61,body],[207,-90,body],[260,-144,body],[509,-136,body]],[0,.39,1.95]);
     plate([[0,525,-929],[s*618,525,-898],[s*635,525,-792],[0,525,-797]],ink,up,'bumper');
     sweep(s,path,[[515,-28],[518,8,dark],[528,6,seal],[533,-36,ink],[533,-137,seal],[515,-28,ink]],[0,.523,1.91],'bumper seal');
     bellows(s,false);
     const point=(x,y,d)=>[s*x,y,-952+(x-537)*.109+Math.max(0,x-602)*.123+Math.max(0,x-699)*.22-d];
     const turn=(o,d)=>[[537,421],[542,415],[707,415],[717,421],[717,479],[711,486],[542,486],[537,481]].map(([x,y])=>point(x+o*Math.sign(x-625),y+o*Math.sign(y-448),d));
     poly(turn(0,6),amber,front,'indicator');
     border(turn,[[0,7],[4,8,seal],[9,7,body],[12,-11,body]],front);
     for(let j=0;j<22;j++){
       const x=543+j*7.9;
       plate([point(x,418,9),point(x+3,418,9),point(x+3,482,9),point(x,482,9)],j%4?[.59,.094,.003]:[.98,.31,.009],front,'prism');
     }
     for(const x of [550,703])cyl(point(x,449,9),point(x,449,13),3.3,iron,6,T);
     // Pair of rectangular mesh intakes in the sloping lower valance.
     const slot=(x,y,d)=>[s*x,y,-902+.108*(x-429)-.266*(y-287)-d];
     const duct=(r,d)=>[[406,257],[414,250],[624,250],[635,257],[635,322],[628,329],[413,329],[406,323]].map(([x,y])=>slot(x+r*Math.sign(x-520),y+r*Math.sign(y-287),d));
     poly(duct(0,3),black,front,'brake duct');
     border(duct,[[0,3],[2,12,grille],[6,14,seal],[11,13,body],[14,-20,body]],front,'brake duct');
     for(let x=414;x<633;x+=14)plate([slot(x,254,4),slot(x+2,254,4),slot(x+2,324,4),slot(x,324,4)],rib,front,'mesh');
     for(let y=252;y<328;y+=10)plate([slot(410,y,5),slot(631,y,5),slot(631,y+2,5),slot(410,y+2,5)],grille,front,'mesh');
     cyl([s*467,450,-947],[s*467,450,-957],8,ink,8,T);
     cyl([s*497,450,-944],[s*497,450,-952],8,iron,8,T);
   }
   sign((u,v)=>[852*u,450+47*v,-966+11*u*u],ink,front);
   const guard=[[-923,352,303],[-915,273,329],[-889,211,347],[-838,171,365],[-702,156,383],[-461,158,383]];
   strip(guard.map(([u,y,w])=>[[-w,y,u],[w,y,u]]),iron,[0,1,1.73],'sump guard');
   for(const s of sides)strip(guard.map(([u,y,w])=>[[s*w,y,u],[s*(w+13),y+44,u+18]]),grille,outside,'guard edge');
   for(const x of [-268,-218,218,268])cyl([x,281,-914],[x,281,-920],10,iron,6,T);
   // A red towing eye projects below the right bumper.
   const eye=(r,d)=>circle(14,(x,y)=>[-373+x*r,348+y*r,-929-d]);
   border(eye,[[13,1],[22,1,red],[22,-20,red]],front,'tow hook');
 });
 mount('headlamps',0,'',()=>{
   for(const s of sides){
     const x=s*648,y=683,u=-801;
     // Raked H4 face in a bright retaining ring. A longer return below
     // the glass turns the housing into the crown of the front wing.
     const ring=(r,d)=>circle(32,(a,b)=>[x+a*r,y+b*r*.965,u+r*b*.351-d]);
     border(ring,[[103,0],[106,5,seal],[110,10,chrome],[116,11,silver],[120,7,chrome],[123,2,iron],[126,-2,seal],[128,-12,body],[132,-47,body],[134,-102,body]],P(x,y,u+194),'headlamp bucket');
     poly(ring(109,-7),seal,front);
     const grid=[-.104,-.074,-.038,0,.038,.074,.104];
     const bend={us:grid,vs:grid,d:grid.map(v=>grid.map(t=>.019*(1-(t*t+v*v)/.104**2)))};
     lamp('head',[x,y,u-7],1,104,0,0,{bend,face:'caH4',n:[0,.351,.936],ay:[0,.936,-.351],reflectorDepth:.097});
     cyl([x,566,-849],[x,566,-855],4.5,iron,8,T);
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
   const path=[[0,3304,0,1],[375,3304,0,1],[532,3292,.13,.99],[667,3274,.23,.92],[731,3246,.45,.81],[758,3213,.79,.57],[780,3155,1,.18],[793,3073,1,0],[811,2916,1,0],[821,2758,1,0],[833,2655,1,0]];
   for(const s of sides){
     sweep(s,path,[[500,-143],[500,-37,body],[493,12,body],[480,25,body],[372,21,body],[358,11,body],[351,-17,seal],[325,-27,body],[295,-47,body],[281,-72,body],[281,-125,body],[500,-143,body]],[0,.383,-1.61]);
     plate([[0,498,3316],[s*681,498,3275],[s*692,498,3183],[0,498,3182]],body,up,'bumper');
     sweep(s,path,[[495,-129],[496,9,dark],[508,8,ink],[508,-135,seal],[495,-129,ink]],[0,.501,-1.545],'bumper seal');
     bellows(s,true);
     box(s*304,422,3329,43,120,9,navy);
     box(s*304,412,3336,29,45,12,dark);
     box(s*304,403,3341,26,14,4,silver);
     box(s*505,322,3302,82,30,13,seal);
     box(s*505,322,3311,72,22,6,red);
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
   rect(0,566,3300,921,99,[.409,.003,.008],rear);
   for(let i=-7;i<=7;i++)rect(0,566+6*i,3301,912,1.7,[.321,.005,.006],rear);
   for(const y of [528,605])rect(0,y,3301,906,4,[.58,.009,.004],rear);
   sign((u,v)=>[-u*782,566+51*v,3303],black);
   for(const s of sides){
     const outline=[[465,514],[739,514],[757,519],[766,531],[766,599],[758,614],[465,614]];
     const bend=(x,y)=>-.071*(x-465)-.00203*Math.max(0,x-592)**2-.063*(y-514);
     const lens=optical(s,'tail',615.5,564,3299,outline,[465,502,546,574,614,654,697,727,748,766],[514,564,614],bend,
      [['rev','rev',0,.139,0,1],['tred','tail',.139,.355,0,1],['tred','stop',.355,.596,0,1],['tamb','none',.596,1,0,1]],.037);
     lamps.at(-1).cellTints={tred:[1.63,.34,.26],rev:[1.6,1.67,1.69],tamb:[1.4,1.05,.52]};
     poly(lens(3,-17),ink,rear,'tail bucket');
     border(lens,[[0,0],[5,3,seal],[11,2,dark],[12,-103,body]],P(540*s,560,3060),'tail housing');
     const flank=[[766,3213],[778,3190],[788,3147],[798,3082],[805,3017]];
     for(const x of [481,575,707,748]){
       const u=3299+bend(x,564);
       cyl([s*x,564,u+1],[s*x,564,u+5],4.2,iron,6,T);
     }
     const wrap=(y,d)=>flank.map(([x,u],i)=>[s*(x+d),y,u-(i===4?(y-515)*.35:0)]);
     const band=(l,h,d,k)=>strip(wrap(l,d).map((v,i)=>[v,wrap(h,d)[i]]),k,outside,'lamp return');
     band(499,628,1,seal);band(515,611,4,[.69,.142,.003]);
     for(let j=0;j<6;j++)band(520+j*15,524+j*15,6,amber);
     track(wrap(616,4),5,black,outside,[s,0,0]);
     // The short lower return closes the gap under the deck above the lamps.
     const rows=[[0,3300,3208,654],[470,3300,3209,648],[660,3273,3208,633],[766,3216,3155,663],[798,3080,3055,722]];
     strip(rows.map(([x,u,t,h])=>[[s*x,628,u],[s*x,h,t]]),body,rear,'rear apron');
     cyl([s*412,660,3193],[s*412,660,3249],19,silver,12);
     cyl([s*412,660,3248],[s*412,660,3253],8,iron,8,T);
   }
 });
 mount('engineLid',R,'',()=>{
   // The SC ducktail is continuous with the lid. The concave rear face
   // returns down to the shut line, with a single grille on the forward slope.
   const span=[0,.39,.73,.89,.965,1];
   const profile=[
     [2650,950,435,26],[2720,930,456,26],[2820,891,458,21],
     [2890,878,461,15],[2948,887,468,8],[3016,921,482,-3],
     [3103,969,498,-17],[3141,987,501,-27],[3152,987,499,-28],
     [3154,977,497,-27],[3111,912,484,-14],[3081,860,467,-6],
     [3079,821,452,1],[3098,785,443,5],[3140,744,435,14],[3172,701,427,18]
   ];
   for(const s of sides){
     const tail=(r,[u,h,w,bow])=>[s*r*w,h-(10+Math.max(0,u-2850)*.026)*r*r,u+bow*r**4];
     for(let j=1;j<profile.length;j++){
       strip(span.map(r=>[tail(r,profile[j-1]),tail(r,profile[j])]),body,P(s*227,833,3013),'spoiler');
       const a=tail(1,profile[j-1]),b=tail(1,profile[j]);
       poly([a,b,[s*449,853,3034]],body,outside,'ducktail end');
     }
     strip([[2650,955,424],[2790,908,454],[2935,859,468],[3053,793,459],[3172,701,427]].map(([u,y,x])=>[[s*x,y-8,u],[s*(x+13),y-31,u]]),body,outside,'lid flange');
   }
   const vent=(x,t,h)=>[x,961-67*t-8*(x/412)**2+h,2667+195*t+17*(x/412)**2];
   const cuts=[-405,-312,-185,0,185,312,405];
   const fin=(a,b,d,k)=>strip(cuts.map(x=>[vent(x,a,d),vent(x,b,d)]),k,up,'deck grille');
   fin(0,1,0,black);fin(0,.028,6,dark);fin(.976,1,5,dark);
   for(let i=1;i<14;i++)fin(i/14,(i+.46)/14,5,rib);
   for(let j=-3;j<=3;j++)cyl(vent(j*128,0,6),vent(j*128,1,6),3,seal,5);
   sign((a,b)=>[-a*580,911+b*48,3119+b*35-8*a*a],red,rear);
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
 // Clip the painted bands to each triangle of the pressed skin. The U/Y
 // coordinates also run over the curved tops of the wings and C-pillars.
 function stripes(p,q,sd,edge,top,skew,offset){
   const wrap=pos=>{
     const [x,y,u]=pos;
     return {p:[sd*(x+3),y+3,u],s:u+skew*(y-800)+offset};
   };
   const clip=(tri,limit,keep)=>{
     const out=[];
     for(let i=0;i<tri.length;i++){
       const a=tri[i],b=tri[(i+1)%tri.length],k=keep(a)-limit,l=keep(b)-limit;
       if(k>=0)out.push(a);
       if(k*l<0){
         const t=k/(k-l);
         out.push({p:a.p.map((c,j)=>mix(c,b.p[j],t)),s:mix(a.s,b.s,t)});
       }
     }
     return out;
   };
   for(let j=edge;j<top;j++){
     const a=wrap(p[j]),b=wrap(q[j]),c=wrap(q[j+1]),d=wrap(p[j+1]);
     for(const tri of [[a,b,c],[a,c,d]]){
       const lo=Math.min(...tri.map(v=>v.s)),hi=Math.max(...tri.map(v=>v.s));
       for(let i=Math.floor(lo/186);i<=Math.floor(hi/186);i++){
         const u=186*i;
         for(const [l,h,k] of [[1,116,red],[128,177,navy]]){
           if(u+h<=lo||u+l>=hi)continue;
           const cut=clip(clip(tri,u+l,z=>z.s),-u-h,z=>-z.s);
           if(cut.length>=3)poly(cut.map(z=>z.p),k,outside,'paint');
         }
       }
     }
   }
 }
 const centreline=(u,j)=>[...at(u).slice(j),...at(u).slice(j,-1).reverse().map(q=>mirror(q,-1))];
 for(const [u,back] of [[-813,0],[439,0],[2645,1],[3180,1]]){
   mount(back?'engineLid':'hood',back?R:H,'',()=>track(centreline(u,14),6,seal,up));
 }
 mount('hood',H,'',()=>{
   sign((a,b)=>lid(a*702,-305+139*b,keHood198,497),red,up);
   // Small shield and two flush catches on the rolled front edge.
   poly([[-24,-9],[-19,14],[0,25],[19,14],[24,-9]].map(([x,z])=>lid(x,-713+z,keHood198,443)),[.57,.32,.065],up,'crest');
   for(const s of sides){
     const loop=(r,h)=>circle(12,(a,b)=>{
       const [x,y,z]=lid(s*372+a*r,-746+b*r,keHood198,444);return [x,y+h,z];
     });
     poly(loop(16,3),ink,up,'catch');border(loop,[[6,7],[11,10,silver],[16,7,iron]],up,'catch');
     cyl(loop(7,13)[0],loop(7,13)[6],4,red,6,T);
   }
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
   const belts=(l,h,bot,top,k,offset=0)=>{
     const line=range(l,h);
     for(let j=1;j<line.length;j++)stripes(line[j-1].pts,line[j].pts,s,bot,top,k,offset);
   };
   mount('wing paint',0,'',()=>{
     belts(-728,505,8,12,.39,22);
     belts(1693,2272,8,10,.39,22);
     belts(2645,3180,8,13,.39,22);
     belts(2272,2645,8,14,.39,22);
     belts(1061,2272,12,14,.39,22);
   });
   const doorEdge=(u,sweep)=>{
     const curve=([y,k])=>side(u+sweep*(k+(sweep<0?Math.max(0,706-y)**2*.0011:0)),y,6);
     return [[309,41],[314,22],[335,8],[365,1],[520,0],[685,0],[790,1],[831,9],[852,23],[862,53]].map(curve);
   };
   mount('door',door,'',()=>{
     const front=doorEdge(505,1),aft=doorEdge(1693,-1);
     track(front,5,iron,outside,N);track(aft,5,iron,outside,N);
     track([...range(560,1320).map(r=>side(r.u,309,5)),aft[0]],6,iron,outside,N);
     track(range(560,1657).map(r=>side(r.u,862,6)),4,iron,outside,N);
     belts(505,680,8,12,.39,22);
     belts(680,1693,8,10,.39,22);
     paint(507,1692,321,385,navy,7);
     sign((x,y)=>side(1101+s*(x*757+y*35),353+44*y,12),body,outside);
     paint(803,1348,421,764,body,10);
     paint(803,1348,764,798,body,10);
     paint(803,1348,798,816,red,14);
     paint(803,1348,420,433,red,14);
     paint(803,1348,438,459,navy,14);
     // Individual strokes keep the competition number readable in the
     // narrow space above the sill stripe. Both door panels read 47.
     const number=(x,y)=>side(1078+s*x,487+(y-487)*.928,16);
     const stroke=(x,y,a,b)=>plate([number(x,y),number(x,b),number(a,b),number(a,y)],ink,outside,'race number');
     stroke(-92,487,-38,776);stroke(-194,562,-14,610);
     plate([number(-197,606),number(-146,606),number(-55,776),number(-111,776)],ink,outside,'race number');
     stroke(18,727,185,776);
     plate([number(131,730),number(185,730),number(87,487),number(26,487)],ink,outside,'race number');
     // Recessed finger cup and sprung handle with round lock.
     const oval=circle(16,(x,y)=>side(1535+71*x,749+27*y,7));
     poly(oval,iron,outside,'handle cup');
     cyl(side(1457,767,6),side(1457,767,28),11,dark);
     cyl(side(1454,767,24),side(1617,767,24),12,seal,8);
     cyl(side(1615,766,4),side(1615,766,31),21,ink,10);
     cyl(side(1615,766,31),side(1615,766,34),10,silver,10,T);
     cyl(side(1615,766,34),side(1615,766,35),5,dark,6,T);
     for(const [l,h] of [[749,1041],[1061,1657]]){
       for(const j of [10,11])track(range(l,h).map(r=>pt(r.pts[j])),17,seal,outside,N,6,'glass seal');
       for(const u of [l,h])track(at(u).slice(10,12).map(q=>pt(q)),17,seal,outside,N,6,'window post');
     }
     track(range(749,1693).map(r=>pt(r.pts[10])),4,iron,outside,N,8);
   });
   // One left flag mirror, as in the restored SC photographs.
   if(s===1)mount('mirror',door,'mirrorL',()=>{
     cyl(side(831,833,-5),side(831,833,26),26,ink,12);
     cyl(side(831,833,17),[870,905,862],19,seal);
     const shape=(r,d)=>[[822,911],[831,896],[980,896],[991,907],[991,985],[981,997],[833,997],[822,986]].map(([x,y])=>[x+Math.sign(x-913)*r,y+Math.sign(y-965)*r,872-(x-910)*.19+d]);
     poly(shape(0,0),[.238,.276,.32],rear,'mirror glass');
     border(shape,[[0,1],[5,6,dark],[9,3,seal],[8,-33,seal],[1,-56,ink],[-11,-64,ink]],P(909,945,851),'mirror case');
     poly(shape(-11,-64),seal,front,'mirror back');
   });
   mount('rocker',0,'',()=>{
     for(const [a,b] of [[415,504],[1695,1832]])paint(a,b,321,385,navy,7);
     const rail=range(373,1899);
     strip(rail.map(r=>[[s*(r.pts[5][0]+4),r.pts[5][1],r.u],[s*(r.pts[4][0]+1),239,r.u]]),body,outside,'sill');
     strip(rail.map(r=>[[s*(r.pts[4][0]+1),240,r.u],[s*(r.pts[4][0]-20),210,r.u]]),dark,outside,'sill');
     // The painted apron rounds up at the front arch. The shallow extensions
     // of the impact bumpers end flush against the arch return.
     for(const [u,v,x,z,y,h] of [[-560,-383,825,845,215,357],[2655,2832,855,832,266,348]]){
       const skirt=[[u,x-4],[mix(u,v,.63),mix(x,z,.63)],[v,z-5]];
       strip(skirt.map(([a,b])=>[[s*b,y+14,a],[s*b,h,a]]),body,outside,'spat');
       strip(skirt.map(([a,b])=>[[s*b,y+14,a],[s*(b-17),y,a]]),body,outside,'spat');
       strip(skirt.map(([a,b])=>[[s*b,h,a],[s*(b-36),h+1,a]]),seal,outside,'spat');
       for(const [a,b] of [skirt[0],skirt[2]])plate([[s*b,y+14,a],[s*b,h,a],[s*(b-52),h,a],[s*(b-52),y+8,a]],body,a===u?front:rear,'spat');
     }
     for(const [lo,hi] of [[-373,373],[1899,2645]]){
       const arch=range(lo,hi);
       track(arch.map(r=>pt(r.pts[4])),9,dark,outside,N,2,'arch return');
       track(arch.map(r=>pt(r.pts[5])),6,body,outside,N,1,'arch lip');
       track(arch.map(r=>pt(r.pts[7])),2.5,iron,outside,N,1,'arch seam');
       for(let i=1;i<arch.length;i+=2){
         const centre=arch[i].pts[6];
         poly(circle(6,(x,y)=>{const [a,b,u]=pt(centre,4);return [a,b+3.8*y,u+3.8*x]}),iron,outside,'rivet');
       }
       // The black liner returns behind the tread at the inner tub.
       strip(arch.map(r=>[[s*(r.pts[2][0]+11),190,r.u],[s*(r.pts[2][0]+11),r.pts[2][1]-1,r.u]]),ink,outside,'wheel tub');
     }
     if(s===1){
       const q=circle(22,(x,y)=>side(289+96*x,769+26*y,11));
       track([...q,q[0]],4,iron,outside,N);
     }
   });
   if(s===1)mount('aerial',0,'',()=>{
     cyl([264,1303,1318],[264,1349,1320],13,seal,10);
     cyl([264,1349,1320],[264,1662,1455],3,dark,6,T);
     cyl([264,1660,1453],[264,1672,1459],5,ink,6,T);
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
     // Curve the sun strip over the top of the actual screen.
     const screen=r=>keScreen198(false,1,r);
     const shade=(r,t)=>{
       const q=screen(r),p=keScreen198(false,.72,r);
       return pt(q.map((v,i)=>mix(v,p[i],t)+(i===1?4:i===2?-3:0)));
     };
     strip(keSpan198.map(r=>[shade(r,.07),shade(r,.72)]),body,front,'sun strip');
     if(s===1)sign((a,b)=>{
       const r=Math.abs(a)*1.37,pt=keScreen198(false,1,r),bt=keScreen198(false,.72,r);
       return pt.map((v,i)=>(i===0?Math.sign(a):1)*mix(v,bt[i],.393-.3*b)+(i===1?10:i===2?-9:0));
     },ink,front);
     for(const [l,h,back] of [[680,749,0],[2272,2516,1]]){
       const norm=back?[0,.94,.37]:[0,.81,-.58];
       const line=[...at(l).slice(14).reverse(),...range(l+1,h-1).map(r=>r.pts[14]),...at(h).slice(14)];
       track(line.map(q=>pt(q)),23,ink,up,norm,5,'rubber surround');
       track(line.map(q=>pt(q)),3.5,iron,up,norm,7,'screen bead');
     }
   });
 }
}
function keRim198(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.056:.036),o=pt(-1,0,0),silver=[.693,.713,.724],lip=[.94,.937,.88],dark=[.012,.014,.016],alloy=[.03,.035,.043];
 B.end();B.begin('rim',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   B.tri(pt(back,0,a),pt(back,r-.01,a),pt(back,r-.01,b),dark,null,o);
   const bands=[[xf,r],[xf+.009,r-.009,lip],[back+.005,r-.026,silver],[back+.004,r-.037,alloy]];
   for(let i=1;i<bands.length;i++){
     const [x,w]=bands[i-1],[y,v,k]=bands[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o);
   }
 }
 // Scalloped five-petal centres. Keep the black faces in road views.
 for(let i=0;i<5;i++){
   const a=(.25+i*.4)*Math.PI,p=(dx,h,t)=>pt(back+dx,h,a+t);
   const rows=[[.028,.031,.628],[.073,.027,.628],[.103,.022,.36],[.14,.019,.32],[.159,.011,.393]];
   for(let j=1;j<rows.length;j++){
     const [h,d,t]=rows[j-1],[w,e,b]=rows[j];
     B.quad(p(d,h,-t),p(d,h,t),p(e,w,b),p(e,w,-b),alloy,null,o);
   }
 }
 B.end();B.begin('rimDetail',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   const layers=[[xf,r+.01],[xf+.011,r+.003,silver],[xf+.012,r-.008,lip],[xf+.006,r-.013,silver],[back+.011,r-.022,lip],[back+.012,r-.032,alloy]];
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
   for(const s of [-1,1]){
     const line=[[.079,.027,.55],[.106,.023,.35],[.139,.02,.32],[.155,.014,.38]];
     for(let j=1;j<line.length;j++){
       const [h,d,t]=line[j-1],[k,e,b]=line[j];
       B.quad(p(d+.002,h,t*s),p(e+.002,k,b*s),p(e+.002,k,(b-.028)*s),p(d+.002,h,(t-.03)*s),[.095,.105,.125],null,o);
     }
   }
   B.end();B.begin('rimDetail',hub,false);
   for(const s of [-1,1]){
     const rows=[[.073,.027,.628],[.103,.022,.36],[.14,.019,.32],[.159,.011,.393]];
     for(let j=1;j<rows.length;j++){
       const [h,d,t]=rows[j-1],[w,e,b]=rows[j];
       B.quad(p(d,h,t*s),p(e,w,b*s),p(.006,w,b*s),p(.006,h,t*s),[.007,.009,.011],null,hub);
     }
   }
   B.end();B.begin('rimDetail',o,false);
   for(const [r,d,k] of [[.014,.029,dark],[.008,.033,silver]]){
     const v=j=>{const y=.057+r*Math.cos(j*Math.PI/3),z=r*Math.sin(j*Math.PI/3);return p(d,Math.hypot(y,z),.628+Math.atan2(z,y))};
     for(let j=1;j<5;j++)B.tri(v(0),v(j),v(j+1),k,null,o);
   }
 }
}
