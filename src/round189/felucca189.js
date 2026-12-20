// Felucca 14T • 189. Millimetres, +X to the left, U aft from the front axle.
// The Group 4 car has narrow front shoulders and separate broad rear boxes.
function feStyle189(L){
 return {name:'Felucca 14T',fe189:true,layout:'Three-door hatchback, mid-mounted turbo four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'tailgate',
   wipers:{x:[-.305,.272],len:.429,park:-.033,t:.105},frame:'black',flare:'box',rim:['spokes',4,'#bfc2c3'],rimIn:15,
   livery:{base:'#ffd018',band:'#17191e',pin:'#cc2421',roof:'#faf9f2',hood:'#ffd018'},
   aero:[],mudflaps:false,exhaust:{x:.366,y:.241,r:.035,tip:.009}};
}
const feArc189=[[-388,224],[-372,365],[-349,478],[-316,565],[-278,633],[-227,682],[-165,716],[-95,735],[0,747],[95,735],[165,716],[227,682],[278,633],[316,565],[349,478],[372,365],[388,224]];
const feStations189=[[-512,0],[-489,0],[-460,0],[-415,0],...feArc189,
 [445,0],[490,0],[524,0],[549,0],[574,0],[607,0],[692,0],[825,0],[1048,0],[1302,0],[1495,0],[1615,0],[1682,0],[1748,0],[1800,0],[1860,0],[1982,0],
 ...feArc189.map(([u,y])=>[u+2430,y]),[2860,0],[2905,0],[2940,0],[2962,0],[2980,0]];
const feHood189=[[-512,701],[-489,739],[-460,759],[-415,769],[-227,793],[0,817],[227,838],[445,853],[490,857],[524,861]];
// At each sill station: foot and head of the side window, roof, half-width,
// longitudinal screen bow and roof crown. The two panes meet a slim B post.
const feCab189=[
 [524,525,540,859,526,861,653,-44,9],
 [549,555,702,1002,690,1007,617,-52,13],
 [574,582,928,1197,908,1196,572,-51,19],
 [607,622,1088,1228,1037,1287,542,-39,18],
 [692,699,1120,1239,1093,1304,537,-27,24],
 [825,829,1172,1242,1158,1311,535,-14,28],
 [1048,1050,1275,1245,1276,1316,534,-6,29],
 [1302,1303,1421,1247,1421,1321,534,-2,30],
 [1495,1496,1546,1247,1546,1323,534,0,31],
 [1615,1615,1611,1246,1611,1323,534,0,31],
 [1682,1682,1679,1245,1679,1322,534,0,31],
 [1748,1748,1747,1244,1747,1321,534,0,31],
 [1800,1800,1782,1243,1782,1320,534,0,31],
 [1860,1860,1815,1242,1815,1319,534,0,31],
 [1982,1982,1899,1240,1899,1317,534,0,31],
 [2042,2042,1932,1239,1932,1316,534,0,31],
 [2058,2058,1943,1239,1943,1315,534,0,31],
 [2081,2081,1959,1239,1959,1315,534,0,31],
 [2114,2114,1977,1238,1977,1314,534,0,31],
 [2152,2152,1997,1238,1997,1313,534,0,31],
 [2203,2203,2023,1237,2023,1312,534,1,31],
 [2265,2265,2059,1235,2059,1310,534,2,30],
 [2335,2335,2094,1232,2094,1307,534,3,30],
 [2430,2430,2138,1229,2138,1304,534,5,29],
 [2525,2511,2176,1222,2194,1299,534,8,29],
 [2595,2595,2240,1217,2280,1291,533,11,27],
 [2657,2657,2296,1210,2338,1284,532,12,26],
 [2708,2708,2355,1200,2382,1274,530,14,23],
 [2746,2746,2401,1180,2421,1268,525,16,21],
 [2779,2779,2492,1114,2481,1212,515,22,19],
 [2802,2802,2619,1001,2599,1117,532,28,16],
 [2818,2818,2734,894,2726,1009,556,33,13],
 [2860,2859,2825,831,2832,908,569,36,11],
 [2905,2903,2882,780,2896,842,570,36,9]
];
const feGlass189=[1,.947,.739,.409,0];
const feSill189=u=>xeLine165(u,[[524,848],[1048,843],[1748,847],[2525,857],[2746,857],[2818,831],[2860,795],[2905,766]]);
function feCanopy189(pts,u){
 const [,foot,head,top,ut,h,x,bow,sag]=feCab189.find(r=>r[0]===u);
 const base=feSill189(u),taper=z=>Math.max(0,z-2390)*.096;
 const edge=715-taper(head)-Math.max(0,top-845)*.295;
 pts[10]=[715-taper(foot),base,foot];
 pts.push([edge,top,head],[edge-3,top+10,head],[x+34,h-sag-7,ut]);
 const inset=u===607?10:u===2779?10:u===524?7:u===2905?9:0;
 for(const r of feGlass189){
   const d=r===1?inset:0;
   pts.push([x*r,h-sag*r*r+((u===524||u===2905)?d:-d),ut+bow*(1-r*r)+(u===607||u===2905?-d:d)]);
 }
}
function feSide189(u,v){
 const t=[0,.038,.104,.48,.892,.956,1],A=v[10],B=v[11];
 return t.map((h,k)=>{
  if(!k)return A;if(k===6)return B;
  const r=A.map((a,j)=>xeMix165(a,B[j],h));
  r[2]+=u===607?[0,-17,-19,-17,-6,-2,0][k]:
         u===2525?[0,15,12,4,2,1,0][k]:
         u===1682?[0,6,7,7,7,6,0][k]:
         u===1748?[0,-6,-7,-7,-7,-6,0][k]:0;
  r[0]+=8*h*(1-h);return r;
 });
}
function feHull189({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,857,490),a:[-1,0,0]},latch:p(0,739,-489),stay:1.12,max:1.39,z0:a-.490,zEnd:a+.489});
 Object.assign(R,{id:'tail',kind:'tailgate',hatch:true,hinge:{p:p(0,1268,2421),a:[1,0,0]},latch:p(0,554,2971),stay:1.47,max:1.83,z0:a-2.421,zEnd:a-2.97});
 for(const d of doors)Object.assign(d,{zF:a-.524,zR:a-1.748,hinge:{p:p(716*d.sd,584,524),a:[0,-1*d.sd,0]},latch:p(730*d.sd,744,1748)});
 const rows=D.feRows=feStations189.map(([u,arch])=>{
   const fore=u<524,v=Math.abs(fore?u:u-2430),wheel=!!arch;
   const floor=f(u,[[-512,368],[-460,278],[-349,170],[2595,170],[2818,239],[2980,323]]);
   const wall=f(u,[[-512,337],[388,337],[524,515],[1982,515],[2042,533],[2818,533],[2980,547]]);
   const crown=r=>v<r?Math.ceil(426+Math.sqrt(r*r-v*v)):0;
   const tunnel=arch?Math.max(arch+11,crown(fore?352:335)):0;
   const bottom=f(u,[[-512,390],[-460,313],[-388,233],[445,211],[1982,211],[2042,226],[2818,252],[2980,328]]);
   const low=wheel?Math.max(arch,bottom):bottom;
   const belt=f(u,[[-512,662],[-489,708],[-415,732],[-278,767],[0,796],[524,822],[1748,825],[2430,834],[2708,836],[2779,822],[2818,808],[2860,770],[2905,738],[2940,692],[2962,645],[2980,533]]);
   // The rear shoulder grows in front of the wheel and stays flat above it.
   const w=f(u,[[-512,721],[-489,748],[-415,757],[-349,774],[-227,784],[0,788],[227,787],[349,783],[388,772],[445,745],[524,738],[1682,738],[1748,742],[1800,845],[1860,865],[1982,873],[2152,876],[2430,873],[2657,869],[2779,856],[2860,846],[2905,830],[2940,814],[2962,792],[2980,750]]);
   const root=f(u,[[-512,693],[-278,709],[524,730],[1748,728],[2430,725],[2746,701],[2905,676],[2980,631]]);
   const lip=low+16;
   const land=fore?Math.min(belt-5,Math.max(tunnel+9,lip+37,belt-62)):belt-17;
   const peak=wheel?Math.min(land-5,Math.max(lip+12,tunnel+4,land-(fore?31:52))):u<445?land-39:u<1800?belt-74:land-70;
   const toe=wheel?w:w-(u>1750?16:31);
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[toe-14,wheel?tunnel:u===2980?bottom-1:bottom+5],[toe,low],[wheel?w:toe+5,lip],
    [wheel?w-1:w-6,wheel?m(lip,peak,.65):bottom+68],[w,peak],[w-(fore?15:19),land],[root,belt],[root-11,belt+11]].map(([x,y])=>[x,y,u]);
   if(u<524||u>2905){
     const nose=u<524,deck=nose?f(u,feHood189):f(u,[[2940,785],[2962,692],[2980,556]]);
     const edgeX=nose?f(u,[[-512,551],[-489,577],[-415,593],[0,607],[490,648]]):f(u,[[2940,567],[2962,551],[2980,536]]);
     pts.push(pts[10],[edgeX+38,deck-(nose?16:5),u],[edgeX+10,deck-7,u]);
     for(const r of [1,.79,.54,.28,0])pts.push([edgeX*r,deck-(nose?9:6)*r*r,u]);
     if(u===-512||u===2980)for(const q of new Set(pts)){
       const d=nose?1:-1;
       q[2]+=d*(Math.max(q[0]-(nose?513:560),0)*(nose?.091:.035)+Math.max(455-q[1],0)*(nose?.148:.042));
     }
     // Roll the wing into the indicator corner in the hull itself. The
     // paint boundary, high point and rolled edge share the same vertices.
     const wing={
       [-512]:[[721,604,-509],[718,646,-512],[696,679,-512],[676,691,-512],[617,701,-512],[589,700,-512]],
       [-489]:[[748,648,-464],[739,675,-478],[721,695,-483],[684,712,-487],[617,729,-489],[587,731,-489]],
       [-460]:[[753,673,-445],[745,701,-455],[723,721,-460],[691,739,-460],[625,748,-460],[596,751,-460]]
     }[u];
     if(wing){
       for(const [i,j] of [7,8,9,10,12,13].entries())pts[j]=wing[i];
       pts[11]=pts[10];
       for(const j of [4,5,6])pts[j][2]=Math.max(pts[j][2],wing[0][2]+1);
     }
   }else feCanopy189(pts,u);
   const step=[m(w-(fore?15:19),root,.58),m(land,belt,.79),u];
   const pane=u>=524&&u<=2905?feSide189(u,pts):[pts[10]];
   const ledge=[w-5,m(land,peak,.38),u];
   if(u<=-460){
     for(const [h,j,t] of [[ledge,7,.43],[step,8,.72]])
       for(let k=0;k<3;k++)h[k]=m(pts[j][k],pts[j+1][k],t);
   }
   return {u,pts,arch,pane,step,ledge};
 });

 B.begin('shell',null,true,true);G.begin('glass',null,false,true);
 function face(s,v,k,n){
  v=v.filter((x,i)=>v.indexOf(x)===i);if(v.length<3)return;
  const start=s.pn.length;
  if(v.length===3)s.tri(...v,k);else s.quad(...v,k);
  s.pn.fill(n,start);
 }
 for(const sd of [1,-1]){
   const rings=rows.map(({u,pts})=>{
    const r=pts.map(([x,h,z])=>p(sd*x,h,z));
    if(u<524||u>2905){r[11]=r[10];r[15]=r[14];r[17]=r[18]}
    return r;
   });
   const door=doors.find(d=>d.sd===sd).n;
   const map=([x,h,z])=>p(sd*x,h,z);
   const runs=rows.map((row,i)=>{
     const v=rings[i],line=row.pane.map(map);
     line[0]=v[10];line[line.length-1]=v[11];
     // Only the window ends need the corner radii. Join them to full-height
     // strips across the flat portion of each pane without T-junctions.
     const curved=[607,1682,1748,2525].includes(row.u);
     const window=curved?line:line.length>1?[v[10],v[11]]:line;
     return {7:[v[7],map(row.ledge),v[8]],8:[v[8],map(row.step),v[9]],10:window};
   });
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    for(let j=0;j<x.length-1;j++){

     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>524&&u<1748&&j>=6&&j<=9||u>607&&u<1748&&j===10)n=door;
     if(j>=14&&u>-489&&u<490)n=H.n;
     if(j>=13&&u>2746){n=R.n;k=C.band;}
     const wind=u>524&&u<607||u>2779&&u<2905;
     if(j===10&&(u>607&&u<1682||u>1748&&u<2525)||j>=14&&wind){s=G;k=C.white}
     if(j===11&&u>607&&u<2525)k=xeInk165;
     if(j===10&&u>1682&&u<1748){n=door;k=C.band}
     if(j===11&&u>607&&u<1748)n=door;
     if(j===5&&u>445&&u<1982)k=C.white;
     if(j>=10&&j<14&&u>524&&u<2905)k=C.band;
     if(j>=14&&u>=607&&u<=2746)k=C.roof;
     if(j===9&&u>=524&&u<2779)k=C.band;
     if(j>=11&&j<=12&&u>2905)k=C.band;
     if(j===8&&u>1748&&u<2779)k=xeInk165;
     if((j===9||j===11)&&u<524&&u>-489)k=C.band;
     if(j>=12&&j<=13&&u<524&&u>-489)k=C.band;
     if(n===H.n&&j>=14)k=C.hood;
     if(j===4&&(u<445||u>1982))k=xeRub165;
     if(j===1&&((u>-388&&u<388)||(u>2042&&u<2818)))k=xeInk165;
     if(j===2&&((u>-388&&u<388)||(u>2042&&u<2818)))k=[.004,.006,.008];
     const a=runs[i-1][j]||[x[j],x[j+1]],b=runs[i][j]||[y[j],y[j+1]];
     if(Math.min(a.length,b.length)===2&&Math.max(a.length,b.length)>2){
       const tri=(a,b,c)=>face(s,sd>0?[a,b,c]:[a,c,b],k,n);
       if(a.length===2){
         for(let q=1;q<b.length;q++)tri(a[q>3?1:0],b[q-1],b[q]);
         tri(a[0],b[3],a[1]);
       }else{
         for(let q=1;q<a.length;q++)tri(a[q-1],b[q>3?1:0],a[q]);
         tri(a[3],b[0],b[1]);
       }
       continue;
     }
     for(let t=1;t<Math.max(a.length,b.length);t++){
       const l=a[t-1]||a[0],r=b[t-1]||b[0],L=a[t]||a[0],R=b[t]||b[0];
       const col=k;
       face(s,sd>0?[l,r,R,L]:[l,L,R,r],col,n);
     }
    }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?443:549,end?2980:-512);
     for(let j=0;j<r.length-1;j++){
       const a=runs[end?rings.length-1:0][j]||[r[j],r[j+1]];
       for(let i=1;i<a.length;i++)face(B,(end?sd<0:sd>0)?[o,a[i-1],a[i]]:[o,a[i],a[i-1]],C.base,0);
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}

function feParts189(c,panels,num){
 const {body:B,trim:T,C,lamps,D,night}=c,A=c.axles[0][0],ink=xeInk165,dark=xeRub165,iron=xeDull165,blue=C.band,white=C.white,alloy=[.45,.485,.49],amber=[.98,.192,.008];
 const P=(x,y,u)=>[x*.001,y*.001,A-u*.001],box=(x,y,u,w,h,d,k,s=B)=>ckBox(s,P(x,y,u),[w/1e3,h/1e3,d/1e3],k);
 const cyl=(p,q,r,k,n=8,s=B)=>ckCyl(s,P(...p),P(...q),r*.001,k,n,true);
 const front=[0,0,-3],rear=[0,0,4],up=[0,-3,0],outside=[0,.5,0],sides=[-1,1];
 const quad=(a,b,d,e,k,ref=up,kind='moulding',s=B)=>{s.begin(kind,ref,false);s.quad(a,b,d,e,k);s.end()};
 const plate=(w,k,ref=up,kind='moulding',s=B)=>quad(...w.map(t=>P(...t)),k,ref,kind,s);
 const strip=(w,k,ref=up,kind='moulding')=>{for(let i=1;i<w.length;i++)plate([...w[i-1],w[i][1],w[i][0]],k,ref,kind)};
 T.partPanel=null;
 function mount(tag,n,fit,fn){
  const starts=[B.parts.length,T.parts.length],first=lamps.length;
  fn();
  for(const [i,S] of [B,T].entries())for(const p of S.parts.slice(starts[i])){
    p.fit155=fit;p.tag=tag;S.pn.fill(n,p.start,p.end);
  }
  for(const [j,l] of lamps.slice(first).entries()){
   if(l.r&&!l.w)l.reflectorDepth=.127;
   l.panel155=n;l.fitting155=fit;l.key155=tag+'-'+l.kind+'-'+(first+j);
  }
 }
 const lamp=(k,v,s,r,w=0,h=0,o={})=>c.addLamp(k,P(...v),[0,0,s],r*.001,w*.001,h*.001,{ax:[1,0,0],ay:[0,1,0],...o});
 const rows=D.feRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==='tail').n;
 const body=C.base,sky=C.pin,chrome=[.69,.727,.73],shadow=[.004,.005,.007],grille=[.044,.053,.061],mix=xeMix165,f=xeLine165;
 const rect=(x,y,u,w,h,k,ref=front)=>plate([[x-w/2,y-h/2,u],[x+w/2,y-h/2,u],[x+w/2,y+h/2,u],[x-w/2,y+h/2,u]],k,ref);
 const ring=(x,y,u,r,sections,n,ref)=>{
   const v=(i,[dr,du])=>[x+(r+dr)*Math.cos(2*Math.PI*i/n),y+(r+dr)*Math.sin(2*Math.PI*i/n),u+du];
   for(let j=1;j<sections.length;j++)strip(Array.from({length:n+1},(_,i)=>[v(i,sections[j-1]),v(i,sections[j])]),sections[j][2],ref,'bezel');
 };
 const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
 const tag=(digitsText,x,y,u,dir,sz,k=white)=>{
   for(let j=0;j<digitsText.length;j++)for(let t=0;t<15;t++)if(digitsText[j]!==' '&&digits[+digitsText[j]]?.[t]==='1'){
    const xx=x+dir*((j-(digitsText.length-1)*.5)*4.5+t%3-1)*sz,yy=y+(2-Math.floor(t/3))*sz,d=.51*sz;
    plate([[xx-d,yy-d,u],[xx+d,yy-d,u],[xx+d,yy+d,u],[xx-d,yy+d,u]],k,dir>0?front:rear);
   }
 };
 const track=(points,width,k,ref,normal=[0,1,0],rise=3,kind='seam')=>{
  const profile=points.map((q,i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
   const t=ckCross(normal,ckSub(b,a)),L=Math.hypot(...t)||1;
   return [-1,1].map(d=>q.map((v,j)=>v+normal[j]*rise+d*width*.5*t[j]/L));
  });
  strip(profile,k,ref,kind);
 };
 const mirror=(q,s)=>[s*q[0],q[1],q[2]];
 const bumper=(s,outline,section,ref)=>{
   const v=([x,u,a,b],[y,d])=>[s*(x+a*d),y,u+b*d];
   for(let j=1;j<section.length;j++)
     strip(outline.map(q=>[v(q,section[j-1]),v(q,section[j])]),section[j][2],ref,'bumper');
   for(const q of [outline[0],outline.at(-1)]){
     B.begin('bumper',ref,false);
     for(let j=1;j<section.length-2;j++)B.tri(P(...v(q,section[0])),P(...v(q,section[j])),P(...v(q,section[j+1])),dark);
     B.end();
   }
 };

 const black=[.002,.003,.004],rib=[.055,.063,.071],silver=[.544,.582,.592],seal=[.012,.014,.019];
 const gold=[.804,.503,.107],red=C.pin;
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
 // Tapered reflector with a broad radius at the outer pair of corners.
 const headProfile=[[378,564],[599,564],[607,568],[612,579],[606,614],[592,687],[582,715],[569,724],[394,724],[383,719],[378,706],[372,581],[373,570]];
 const tailProfile=[[570,553],[674,553],[681,557],[685,581],[685,675],[677,744],[670,779],[660,791],[605,791],[596,781],[578,706],[566,575]];
 mount('headlamps',0,'',()=>{
   // Short horizontal slats below the painted leading edge. The lamp
   // pockets stay on the wings when the bonnet lifts.
   box(0,601,-518,774,109,16,black);
   for(let j=0;j<5;j++){
     const y=560+j*21;
     box(0,y,-531,757,6,13,seal);
     rect(0,y+2,-538,754,2.4,rib);
   }
   box(0,689,-518,747,82,22,body);
   for(const s of sides){
     plate([[0,728,-529],[s*369,728,-529],[s*369,737,-491],[0,740,-491]],body,up);
     for(let j=0;j<3;j++)box(s*(95+134*j),599,-530,4,93,9,iron);
     const lens=optical(s,'head',492,644,-546,headProfile,[372,414,525,584,612],[564,640,724],
       (x,y)=>-5*((x-478)/131)**2-.084*(y-640)-3*((y-640)/82)**2,[['caH4','head',0,1,0,1]],.063);
     poly(lens(10,-20),black,front,'reflector bucket');
     border(lens,[[9,-39],[11,-9,seal],[9,-2,ink],[6,0,iron],[4,1,silver],[1,0,alloy],[0,-1,rib]],front);
     for(const t of [-1,1])cyl([s*(487+t*104),573,-545],[s*(487+t*104),573,-552],3,iron,6,T);
   }
 });
 mount('bumperF',0,'bumperF',()=>{
   // White moulded blade over the deep two-colour front valance.
   const rail=[[0,-519,0,-1],[341,-519,0,-1],[597,-516,.022,-1],[699,-516,.091,-.98],[733,-504,.36,-.80],[749,-474,.54,-.5],[750,-443,.57,0],[752,-397,.55,0]];
   for(const s of sides){
     bumper(s,rail,[[552,-10],[554,31,white],[546,57,white],[535,60,white],[411,60,white],[396,53,white],[391,-5,iron],[552,-10,white]],[0,.465,1.92]);
     const lower=rail.map(([x,u,a,b])=>[x-6*(x/752)**2,u+1,a,b]);
     bumper(s,lower,[[405,-7],[403,54,body],[390,54,body],[254,57,body],[234,60,white],[218,64,white],[207,66,white],[191,66,iron],[192,-17,seal],[405,-7,white]],[0,.315,1.91]);
     // Central cooling slots, white/amber wrap indicators and inset rectangle fog lights.
     for(const [x,w] of [[97,176],[287,174]]){
       box(x*s,473,-580,w,74,1,shadow);
       for(let i=0;i<5;i++)rect(x*s,447+13*i,-581,w-3,2.1,rib);
       for(let i=-1;i<=1;i++)rect(s*(x+46*i),473,-581.8,1.6,71,iron);
     }
     const x=523*s;
     rect(x,474,-579,221,71,iron);
     rect(x,474,-580,211,62,black);
     rect(x,474,-581,201,53,alloy);
     rect(x+64*s,474,-582,65,48,[.78,.426,.11]);
     for(let j=0;j<15;j++)rect(x-91+13*j,475,-583,2,48,chrome);
     for(const t of [-1,1])cyl([x+t*91,474,-581],[x+t*91,474,-584],4,seal,6,T);
     box(507*s,318,-569,174,104,12,seal);
     box(507*s,318,-576,158,91,3,iron);
     lamp('fog',[507*s,318,-579],1,0,146,80,{cells:[['caH4','fog',0,1,0,1]],reflectorDepth:.05});
     rect(s*367,309,-576,91,66,black);
     for(let i=0;i<3;i++)rect(s*367,291+i*17,-577,88,5,rib);
     cyl([s*678,342,-565],[s*678,342,-576],7,dark,7,T);
     box(331*s,223,-572,48,12,24,red);
     cyl([s*331,228,-573],[s*331,195,-576],6,red);
   }
   box(0,307,-570,532,123,18,ink);
   rect(0,307,-580,517,110,black);
   tag('81  450',0,308,-581,1,14,white);
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   // Cibié-style separate rally bowls on a front carrier, below the bonnet.
   cyl([-508,411,-641],[508,411,-641],10,iron,10);
   for(const s of sides){
     cyl([s*372,413,-572],[s*372,411,-642],13,dark);
     for(const i of [0,1]){
       const x=s*(i?410:194),y=i?438:323,u=i?-719:-746,r=i?100:88;
       cyl([x,411,-641],[x,y,-639],10,black,8);
       cyl([x,y,u+112],[x,y,u+67],r*.68,seal,12);
       cyl([x,y,u+69],[x,y,u+18],r*.97,black,16);
       cyl([x,y,u+18],[x,y,u+7],r+9,iron,18);
       ring(x,y,u,r,[[0,0],[4,-1,gold],[7,0,chrome],[11,7,ink]],20,front);
       lamp(i?'aux':'fog',[x,y,u],1,r,0,0,{face:i?'fogR':'drive'});
       cyl([x,y+r,-696],[x*.82,549,-561],3,alloy,6,T);
     }
   }
 });
 mount('bumperR',0,'bumperR',()=>{
   const rail=[[0,2976,0,1],[403,2970,0,1],[659,2969,.065,.99],[731,2961,.31,.94],[759,2934,.52,.8],[776,2896,.59,.45],[790,2856,.6,.067],[792,2824,.62,0]];
   for(const s of sides){
     bumper(s,rail,[[523,-22],[524,85,white],[517,100,white],[499,104,white],[416,104,white],[398,94,white],[377,76,white],[377,-19,seal],[523,-22,white]],[0,.457,-1.39]);
     const lower=[[518,2969,0,1],...rail.slice(2)];
     bumper(s,lower,[[399,-18],[399,94,white],[324,72,white],[262,50,white],[254,19,iron],[253,-15,seal],[399,-18,white]],[0,.315,-1.37]);
     rect(s*581,458,3076,111,55,seal,rear);rect(s*581,458,3077,99,44,[.44,.006,.009],rear);
     for(let i=-2;i<=2;i++)rect(s*581+i*15,457,3078,3,39,[.76,.02,.018],rear);
     for(const t of [-1,1])cyl([s*723,465+t*13,3050],[s*723,465+t*13,3064],5,iron,6,T);
   }
   box(0,375,3021,1040,68,77,white);
   box(0,334,3023,1038,19,61,ink);
   box(-616,305,3051,123,76,54,ink);
   rect(-616,305,3079,112,62,[.65,.014,.009],rear);
   for(const y of [285,299,313,327])rect(-616,y,3079.9,105,3,[.87,.03,.01],rear);
 });
 mount('rearLights',0,'',()=>{
   // Inclined vertical lenses next to the black extraction grilles.
   for(const s of sides){
     const lens=optical(s,'tail',626,672,2999,tailProfile,[566,594,640,685],[553,605,689,742,791],
       (x,y)=>-((y-632)*.226+Math.max(0,y-690)*.202)-.05*(x-615)-3*((x-625)/65)**2,
       [['tred','tail',0,1,0,.294],['tred','stop',0,1,.303,.585],['tamb','none',0,1,.595,1]],.048);
     lamps.at(-1).cellTints={tred:[1.36,.48,.43],tamb:[1.4,.9,.38]};
     poly(lens(10,-10),black,rear,'lamp pocket');
     border(lens,[[11,-11],[9,0,ink],[5,2,rib],[2,0,black],[0,0,iron]],rear);
     const edge=[[550,685,757,3010],[597,690,785,3004],[673,690,787,2985],[733,683,765,2961],[788,669,700,2935]];
     strip(edge.map(([y,a,b,u])=>[[a*s,y,u],[b*s,y,u-(b-a)*.185]]),black,rear,'extractor');
     for(let i=0;i<10;i++){
       const y=567+i*22,u=f(y,edge.map(q=>[q[0],q[3]])),x=f(y,edge.map(q=>[q[0],q[1]])),w=f(y,edge.map(q=>[q[0],q[2]]))-x;
       strip([[0,3],[w,-.185*w+3]].map(([d,h])=>[[s*(x+d),y,u+h],[s*(x+d),y+5,u+h-2]]),rib,rear,'louvre');
     }
   }
 });
 mount('bonnet',H,'',()=>{
   const surface=(x,u,offset=0)=>[x,f(u,feHood189)+offset-9*(x/f(u,[[-489,577],[-415,593],[0,607],[490,648]]))**2,u];
   const ribbon=(x,w,a,b,dy,k)=>strip([a,...range(a+1,b-1).map(q=>q.u),b].map(u=>[surface(x-w/2,u,dy),surface(x+w/2,u,dy)]),k,up,'bonnet');
   // Shallow raised outlet at the rear of the bonnet with dark horizontal vanes.
   ribbon(0,535,-85,168,3,ink);ribbon(0,514,-73,155,4,white);
   ribbon(0,470,-48,-19,6,blue);ribbon(0,470,-15,0,6,red);
   for(const s of sides){
     const side=range(-489,490).map(r=>mirror(r.pts[14],s));
     track(side,6,ink,up,[0,1,0],3);
     track(range(-460,445).map(r=>surface(s*(480+r.u*.045),r.u)),7,[.915,.566,.015],up,[0,1,0],2);
     const pin=surface(429*s,-397,2);
     cyl(pin,[pin[0],pin[1]+7,pin[2]],21,iron,10);
     cyl([pin[0],pin[1]+7,pin[2]],[pin[0],pin[1]+21,pin[2]],6,alloy,6,T);
     cyl([pin[0]-25,pin[1]+17,pin[2]],[pin[0]+28,pin[1]+17,pin[2]],3,chrome,6,T);
     const q=[[s*244,861,195],[s*251,902,346],[s*259,901,421],[s*267,860,458]];
     strip(q.map(([x,y,u])=>[surface(x,u,1),[x*.933,y,u]]),body,outside,'bonnet outlet');
     strip(q.map(([x,y,u])=>[[x*.933,y,u],[0,y+4,u]]),body,up,'bonnet outlet');
   }
   for(let j=0;j<6;j++)ribbon(0,446,277+22*j,293+22*j,69-(j*2.05),dark);
   ribbon(0,528,429,449,27,seal);
   for(const x of [-289,289])cyl(surface(x,424,2),surface(x,424,8),8,ink,6,T);
 });
 mount('hatch',R,'',()=>{
   // The tailgate has a narrow apron below the rear glass. Fixed lamps
   // and extractor slots are on the quarters, outside its cut lines.
   const tip=y=>f(y,[[555,2980],[692,2962],[785,2940],[842,2932]])+9;
   const field=(x,y,w,h,d,k)=>strip([y-h/2,y+h/2].map(Y=>[[x-w/2,Y,tip(Y)+d],[x+w/2,Y,tip(Y)+d]]),k,rear,'tailgate');
   field(0,683,546,152,3,seal);field(0,683,511,117,8,black);
   field(0,801,1094,95,4,blue);
   for(const s of sides){
     field(s*296,687,57,87,8,iron);field(s*297,687,40,67,13,alloy);
     field(s*301,693,30,12,15,white);
     cyl([s*492,577,2982],[s*493,581,2995],8,iron,8,T);
   }
   for(let j=0;j<5;j++){
     const digit=digits[[8,1,4,5,0][j]];
     for(let i=0;i<15;i++)if(digit[i]==='1')field((2-j)*66+(j<2?17:-17)-(i%3-1)*13,683+(2-Math.floor(i/3))*16,13.1,16.2,12,white);
   }
   cyl([0,577,2982],[0,577,3005],18,black,12);
   cyl([0,577,3003],[0,577,3009],10,alloy,8,T);
   // Tail wiper pivot, arm, hinge knuckles and full-width aerofoil.
   cyl([0,820,2936],[0,820,2967],16,ink,10);
   cyl([0,820,2966],[-205,901,2892],7,ink);
   cyl([-402,891,2900],[-29,911,2901],8,dark);
   for(const s of sides){
     const rows=[[0,1278,2427],[422,1266,2432],[534,1258,2438],[561,1242,2442]];
     const v=([x,h,u],j)=>[s*x,h+[0,10,18,12,-9,-24,-17,0][j],u+[0,39,117,138,134,97,22,0][j]];
     for(let j=0;j<7;j++)strip(rows.map(q=>[v(q,j),v(q,j+1)]),j===2?rib:ink,[0,1.26,-.97],'roof spoiler');
     poly(Array.from({length:7},(_,i)=>v(rows[3],i)),seal,outside,'end plate');
     cyl([s*443,1230,2462],[s*443,1268,2461],10,iron);
   }
 });
 mount('roof',0,'',()=>{
   cyl([0,1312,1126],[0,1337,1127],21,ink,10);
   cyl([0,1329,1128],[0,1554,1647],3,ink,6,T);
   cyl([0,1554,1647],[0,1579,1705],4,iron,6,T);
 });
 // Cooling cage below the rear valance and the offset outlet.
 mount('silencer',0,'',()=>{
   box(-81,281,2921,722,144,74,ink);
   for(let i=0;i<5;i++)box(-83,223+26*i,2961,733,6,9,iron);
   for(let i=-3;i<4;i++)box(-81+105*i,276,2964,6,139,9,seal);
   for(const s of sides)cyl([s*367,249,2876],[s*359,341,2897],9,iron,6);
 });

 for(const s of sides){
  const door=panels.find(p=>p.sd===s&&p.id.startsWith('door')).n;
  const point=(v,g=0,d=0)=>[s*(v[0]+g),v[1]+d,v[2]];
  const side=(u,h,g=0)=>{
   let w=0;
   for(let j=1;j<rows.length;j++){
     const a=rows[j-1].pts,b=rows[j].pts;
     if(b[9][2]+75<u||a[5][2]-60>u)continue;
     const cross=(x,y,z)=>{
       const U=y[2]-x[2],V=y[1]-x[1],M=z[2]-x[2],N=z[1]-x[1],det=U*N-M*V;
       if(Math.abs(det)<.0001)return;
       const m=((u-x[2])*N-(h-x[1])*M)/det,n=((h-x[1])*U-(u-x[2])*V)/det;
       if(m<-.0001||n<-.0001||m+n>1.0001)return;
       w=Math.max(w,x[0]+m*(y[0]-x[0])+n*(z[0]-x[0]));
     };
     const path=r=>[r.pts[5],r.pts[6],r.pts[7],r.ledge,r.pts[8],r.step,r.pts[9],r.pts[10]];
     const left=path(rows[j-1]),right=path(rows[j]);
     for(let i=0;i<left.length-1;i++){
       cross(left[i],right[i],right[i+1]);cross(left[i],right[i+1],left[i+1]);
     }
   }
   return [s*(w+g),h,u];
  };
  const skin=[s,0,0],sideN=[s,.32,0];

  const frame=(lo,hi)=>{
   const q=range(lo,hi);
   const rim=w=>{
     track(w,21,ink,outside,sideN,5,'seal');
     track(w,3,iron,outside,sideN,7,'seal');
   };
   for(const j of [10,11])rim(q.map(r=>point(r.pts[j])));
   for(const u of [lo,hi])rim(q.find(r=>r.u===u).pane.map(v=>point(v)));
  };
  for(const [lo,hi,n,panel] of [[524,607,[0,.74,-.78],0],[2779,2905,[0,.86,.78],R]]){
    mount(panel?'hatch':'windscreen',panel,'',()=>{
     const sealLine=(v,w)=>{track(v,w,ink,outside,n,5,'seal');track(v,3,iron,outside,n,7,'seal')};
     for(const u of [lo,hi])sealLine([14,15,16,17,18].map(j=>point(at(u)[j])),panel?30:21);
     sealLine(range(lo,hi).map(r=>point(r.pts[14])),panel?27:20);
     if(!panel){
      const v=(i,t)=>point(at(574)[i].map((a,j)=>mix(a,at(607)[i][j],t)+n[j]*4));
      strip([14,15,16,17,18].map(i=>[v(i,.16),v(i,.916)]),white,front);
     }else{
      const q=range(2779,2905).slice(1,-1);
      // Glass side border just inside the sealing rubber.
      strip(q.map(r=>[point(r.pts[14],0,3),point(r.pts[14].map((v,j)=>mix(v,r.pts[15][j],.67)),0,3)]),dark,rear);
     }
    });
  }
  mount('gutter',0,'',()=>{
    const rain=range(524,2708).map(r=>point(r.pts[12],4));
    track(rain,14,ink,outside,sideN,4,'gutter');track(rain,3,iron,outside,sideN,7,'gutter');
    const q=range(607,2708).map(r=>point(r.pts[13],4));
    track(q,8,iron,outside,sideN,4,'drip rail');
  });
  mount('door',door,'',()=>{
    frame(607,1682);
    // Recessed black waist beneath the side glass.
    const waist=range(607,1748);
    strip(waist.map(r=>[point(r.pts[9],5),point(r.pts[10],5)]),blue,outside,'waist');

    const bar=rows.find(r=>r.u===1682).pane;
    strip(bar.map((v,j)=>[point(v,5),point(rows.find(r=>r.u===1748).pane[j],5)]),ink,outside,'post');
    track(rows.find(r=>r.u===1748).pane.map(v=>point(v)),6,seal,outside,sideN,8);
    for(const u of [524,1748]){
      const row=rows.find(r=>r.u===u),q=row.pts;
      const shut=[q[6],q[7],row.ledge,q[8],row.step,q[9],q[10]];
      track(shut.map(v=>point(v)),6,dark,outside,skin,4);
    }
    track(range(524,1748).map(r=>point(r.pts[6])),6,ink,outside,skin,4);
    track(range(524,1748).map(r=>point(r.pts[9])),5,ink,outside,skin,4);
    track([[524,823,0],[547,845,0],[624,855,0]].map(([u,y])=>[s*714,y,u]),13,ink,outside,sideN,7);
    const decal=(u,v,y,z,k,d)=>strip([y,...[751,806].filter(h=>h>y&&h<z),z].map(h=>[side(u,h,d),side(v,h,d)]),k,outside,'door paint');
    decal(824,1430,318,802,iron,5);
    decal(829,1425,323,798,white,7);
    const stroke=(a,b,y,z)=>decal(1127+s*a,1127+s*b,y,z,ink,13);
    stroke(-82,-34,369,747);stroke(-209,-8,476,524);
    strip([[-187,520],[-109,747]].map(([x,y])=>[side(1127+s*(x-25),y,14),side(1127+s*(x+25),y,14)]),ink,outside);
    for(const y of [369,534,699])stroke(26,189,y,y+48);
    stroke(140,189,417,534);stroke(26,75,582,699);
    const x=side(1619,795)[0];
    box(x+s*5,786,1626,16,54,146,ink);
    box(x+s*18,797,1626,19,24,121,seal);
    box(x+s*24,806,1626,6,4,111,iron);
    cyl([s*732,729,1680],[s*746,729,1680],14,alloy,9);
    cyl([s*746,729,1680],[s*749,729,1680],7,ink,6,T);
    // Small identification band under the main pane.
    for(let j=0;j<3;j++)decal(879+22*j,901+22*j,810,838,[blue,white,red][j],10);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
    cyl([s*697,860,737],[s*760,875,740],20,ink);
    cyl([s*748,872,740],[s*816,916,747],12,dark);
    const v=(i,d,r)=>[s*(826+r*Math.cos(i*Math.PI/8)),930+r*.795*Math.sin(i*Math.PI/8),762+d-.178*r*Math.cos(i*Math.PI/8)];
    const rows=[[-73,11],[-62,41],[-43,60],[-17,69],[5,69],[9,62]];
    for(let j=1;j<rows.length;j++)strip(Array.from({length:17},(_,i)=>[v(i,...rows[j-1]),v(i,...rows[j])]),j===5?rib:ink,P(s*826,930,736),'mirror');
    poly(Array.from({length:16},(_,i)=>v(i,8,62)),[.32,.384,.438],rear,'mirror');
    poly(Array.from({length:16},(_,i)=>v(i,-73,11)),dark,front,'mirror');
  });
  mount('quarter',0,'',()=>{
    frame(1748,2525);
    // Upper and lower intake mouths are separate, with the body-colour web
    // between them. The throat returns into the leading face of the box wing.
    for(const [low,high] of [[280,523],[541,778]]){
      const pt=(u,b,d=0)=>{
        const y=mix(low,high,b);
        const q=side(u,y,3+d);
        return [q[0],q[1],q[2]-.6*d];
      };
      const us=[1755,1781,1800,1860,1945,1968];
      const blade=(a,b,d,e,k)=>strip(us.map(u=>[pt(u,a,d),pt(u,b,e)]),k,outside,'inlet');
      blade(0,1,1,1,black);
      blade(0,.023,6,8,iron);blade(.966,1,10,5,seal);
      for(const x of [1757,1963])strip([0,.5,1].map(t=>[pt(x,t,7),pt(x+6,t,9)]),seal,outside,'inlet jamb');
      for(let j=1;j<7;j++){
        const t=j/7;
        blade(t-.025,t+.008,6,10,grille);blade(t+.008,t+.018,10,8,iron);
      }
      for(let j=0;j<4;j++){
        const x=1786+j*51;
        strip([0,.5,1].map(t=>[pt(x,t,6),pt(x+4,t,7)]),rib,outside,'inlet bar');
      }
    }
    // Canted extractor stack sits on the pillar next to the hatch.
    const onC=(w,t)=>{
      const left=rows.find(q=>q.u===2657),right=rows.find(q=>q.u===2708);
      const a=left.pts[10].map((v,j)=>mix(v,right.pts[10][j],w));
      const b=left.pts[11].map((v,j)=>mix(v,right.pts[11][j],w));
      return point(a.map((v,j)=>mix(v,b[j],t)),7);
    };
    strip([.07,.98].map(t=>[onC(-.7,t),onC(1.07,t)]),black,outside,'extractor');
    for(let j=0;j<13;j++){
      const a=.092+j*.066;
      strip([a,a+.014].map(t=>[-.68,1.07].map(w=>{const q=onC(w,t);q[0]+=s*4;return q})),rib,outside,'extractor');
    }
    // Black-and-white diagonal markings run along the shoulder.
    
    const band=g=>range(1800,2746).map(r=>point(r.pts[9].map((v,j)=>mix(v,r.pts[10][j],g)),7,1));
    const highBand=band(.94);strip(band(.05).map((q,j)=>[q,highBand[j]]),ink,outside,'waist trim');
    const mark=(u,y)=>{
      const h=f(u,[[1800,825],[2430,834],[2708,836]]);
      return side(u,h+y,8);
    };
    for(let i=0;i<16;i++){
      const u=2009+43*i;
      plate([mark(u,8),mark(u+26,8),mark(u+53,-14),mark(u+27,-14)],white,outside,'speed stripe');
    }
    cyl([s*717,833,1901],[s*747,854,1901],38,ink,12);
    cyl([s*747,854,1901],[s*751,857,1901],25,iron,12);
    // The pressed sill folds back under the door.
    strip([[424,763,203],[529,760,195],[1660,758,201],[1748,760,205],[1800,856,209],[1860,870,212],[1989,876,216]].map(([u,x,h])=>[[s*x,h,u],[s*(x-11),h+55,u]]),white,outside,'sill');
    for(const [ax,hx] of [[0,357],[2430,554]]){
      const ring=range(ax-388,ax+388);
      track(ring.map(row=>point(row.pts[5],2)),5,seal,outside,skin,1,'arch lip');
      // Inner return on the body side of the swept tyre volume.
      strip(ring.map(row=>[[s*hx,198,row.u],[s*hx,row.pts[2][1]-2,row.u]]),black,outside,'wheel tub');
      track(ring.map(row=>point(row.pts[4],1)),4,seal,outside,skin,1,'arch return');
    }
  });
 }
}

// Deep polished lips, recessed dark centres and the four-petal cutouts
// seen on the Renault collection car. The game supplies the tyre mesh.
function feRim189(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.058:.036),o=pt(-1,0,0),silver=[.6,.626,.63],grey=[.166,.181,.197],
    rim=[.804,.806,.787],b=xeRub165,coal=[.025,.027,.031],steel=[.317,.338,.352];
 B.end();B.begin('rim',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.017,0,a),pt(back-.017,r-.009,a),pt(back-.017,r-.009,d),b,null,o);
   const sections=[[xf,r],[xf+.004,r-.009,rim],[back,r-.023,steel],[back+.008,r-.039,rim]];
   for(let i=1;i<sections.length;i++){
     const [x,w]=sections[i-1],[y,v,k]=sections[i];
     B.quad(pt(x,w,a),pt(x,w,d),pt(y,v,d),pt(y,v,a),k,null,o);
   }
 }
 const A=Math.PI/2;
 for(let j=0;j<4;j++){
   const q=(a,l,x)=>pt(back+x,l,j*A+a);
   for(const s of [-1,1]){
     const p=(u,v,z)=>q(u*s,v,z);
     const outer=[[0,.078],[.31,.085],[.49,.111],[.61,.142],[A/2,.146]];
     B.tri(p(0,0,.03),p(0,.021,.03),p(A/2,.021,.03),C.pin,null,o);
     for(let i=1;i<outer.length;i++){
       const [a,w]=outer[i-1],[d,v]=outer[i];
       B.tri(p(0,0,.026),p(a,w,.013),p(d,v,.013),coal,null,o);
       B.quad(p(a,w,.013),p(d,v,.013),p(d,r-.033,.009),p(a,r-.033,.009),silver,null,o);
     }
   }
   const disk=(a,l,z,h,k)=>{
     const ring=Array.from({length:4},(_,i)=>{
       const x=l+h*Math.cos(i*Math.PI/2),y=h*Math.sin(i*Math.PI/2);
       return q(a+Math.atan2(y,x),Math.hypot(x,y),z);
     });
     for(let i=1;i<3;i++)B.tri(ring[0],ring[i],ring[i+1],k,null,o);
   };
   disk(.7854,.053,.028,.0096,grey);
   disk(.7854,.053,.03,.0065,rim);
   for(let i=0;i<4;i++)disk((i+.5)*A/4,r-.025,.01,.0048,coal);
 }
}
