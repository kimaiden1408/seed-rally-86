// Felucca 14T • 190. Millimetres, +X to the left, U aft from the front axle.
// The Group 4 car has narrow front shoulders and separate broad rear boxes.
function feStyle190(L){
 return {name:'Felucca 14T',fe190:true,glazed190:true,layout:'Three-door hatchback, mid-mounted turbo four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'tailgate',
   wipers:{x:[-.305,.272],len:.429,park:-.033,t:.105},frame:'black',flare:'box',rim:['spokes',4,'#bfc2c3'],rimIn:15,
   livery:{base:'#ffd018',band:'#17191e',pin:'#cc2421',roof:'#faf9f2',hood:'#ffd018'},
   aero:[],mudflaps:false,exhaust:{x:.366,y:.241,r:.035,tip:.009}};
}
const feArc190=[[-388,224],[-372,365],[-349,478],[-316,565],[-278,633],[-227,682],[-165,716],[-95,735],[0,747],[95,735],[165,716],[227,682],[278,633],[316,565],[349,478],[372,365],[388,224]];
const feStations190=[[-512,0],[-489,0],[-460,0],[-415,0],...feArc190,
 [445,0],[490,0],[524,0],[549,0],[574,0],[607,0],[692,0],[825,0],[1048,0],[1302,0],[1495,0],[1615,0],[1682,0],[1748,0],[1800,0],[1860,0],[1982,0],
 ...feArc190.map(([u,y])=>[u+2430,y]),[2860,0],[2905,0],[2940,0],[2962,0],[2980,0]];
const feHood190=[[-512,701],[-489,739],[-460,759],[-415,769],[-227,793],[0,817],[227,838],[445,853],[490,857],[524,861]];
// At each sill station: foot and head of the side window, roof, half-width,
// longitudinal screen bow and roof crown. The two panes meet a slim B post.
const feCab190=[
 [524,525,540,859,526,861,653,-44,11],
 [549,557,701,991,686,1001,632,-57,19],
 [574,594,945,1182,908,1193,587,-53,24],
 [607,686,1125,1218,1037,1287,542,-39,24],
 [692,740,1147,1228,1093,1304,538,-28,28],
 [825,836,1187,1232,1158,1311,537,-15,32],
 [1048,1050,1275,1235,1276,1316,535,-6,34],
 [1302,1303,1421,1239,1421,1321,534,-2,36],
 [1495,1496,1546,1241,1546,1323,534,0,37],
 [1615,1615,1611,1241,1611,1323,534,0,37],
 [1682,1673,1667,1237,1679,1322,534,0,37],
 [1748,1759,1762,1236,1747,1321,534,0,37],
 [1800,1800,1788,1239,1782,1320,534,0,37],
 [1860,1860,1820,1239,1815,1319,534,0,36],
 [1982,1982,1899,1235,1899,1317,534,0,36],
 [2042,2042,1932,1234,1932,1316,534,0,36],
 [2058,2058,1943,1234,1943,1315,534,0,36],
 [2081,2081,1959,1234,1959,1315,534,0,36],
 [2114,2114,1977,1233,1977,1314,534,0,36],
 [2152,2152,1997,1233,1997,1313,534,0,36],
 [2203,2203,2023,1232,2023,1312,534,1,36],
 [2265,2265,2059,1230,2059,1310,534,2,36],
 [2335,2335,2094,1227,2094,1307,534,3,36],
 [2430,2396,2107,1227,2138,1304,535,5,35],
 [2525,2428,2146,1221,2194,1301,535,8,34],
 [2595,2527,2203,1216,2280,1295,534,11,32],
 [2657,2625,2276,1213,2338,1289,531,12,30],
 [2708,2691,2341,1204,2382,1281,530,14,28],
 [2746,2746,2401,1180,2421,1268,522,16,24],
 [2779,2779,2492,1114,2481,1212,458,22,21],
 [2802,2802,2619,1001,2600,1118,485,29,19],
 [2818,2818,2734,894,2726,1009,507,35,17],
 [2860,2859,2825,831,2824,927,516,34,13],
 [2905,2903,2882,780,2861,879,499,35,11]
];
const feGlass190=[1,.947,.739,.409,0];
const feSill190=u=>xeLine165(u,[[524,851],[1048,854],[1748,857],[2525,863],[2746,863],[2818,831],[2860,795],[2905,766]]);
function feCanopy190(pts,u){
 const [,foot,head,top,ut,h,x,bow,sag]=feCab190.find(r=>r[0]===u);
 const base=feSill190(u),taper=z=>Math.max(0,z-2390)*.096;
 const edge=715-taper(head)-Math.max(0,top-845)*.316;
 pts[10]=[715-taper(foot),base,foot];
 const pillar=u>=2779&&u<=2905?Math.max(x+66,548):Math.min(x+34,edge-12);
 pts.push([edge,top,head],[edge-3,top+10,head],[pillar,h-sag-7,ut]);
 // Rounded screen corners follow the same welded transverse sections.
 const inset=u===607?17:u===2779?20:u===524?12:u===2905?18:0;
 for(const r of feGlass190){
   const d=r===1?inset:0;
   pts.push([x*r,h-sag*r*r+((u===524||u===2905)?d:-d),ut+bow*(1-r*r)+(u===607||u===2905?-d:d)]);
 }
}
function feSide190(u,v){
 const t=[0,.023,.082,.48,.918,.977,1],A=v[10],B=v[11];
 return t.map((h,k)=>{
  if(!k)return A;if(k===6)return B;
  const r=A.map((a,j)=>xeMix165(a,B[j],h));
  r[2]+=u===607?[0,-27,-39,-42,-30,-15,0][k]:
         u===2525?[0,31,48,51,34,18,0][k]:
         u===1682?[0,14,19,18,18,14,0][k]:
         u===1748?[0,-14,-19,-17,-19,-14,0][k]:0;
  r[0]+=16*h*(1-h);return r;
 });
}
function feHull190({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,857,490),a:[-1,0,0]},latch:p(0,739,-489),stay:1.12,max:1.39,z0:a-.490,zEnd:a+.489});
 Object.assign(R,{id:'tail',kind:'tailgate',hatch:true,hinge:{p:p(0,1268,2421),a:[1,0,0]},latch:p(0,532,2971),stay:1.47,max:1.83,z0:a-2.421,zEnd:a-2.97});
 for(const d of doors)Object.assign(d,{zF:a-.524,zR:a-1.748,hinge:{p:p(716*d.sd,584,524),a:[0,-1*d.sd,0]},latch:p(730*d.sd,744,1748)});
 const rows=D.feRows=feStations190.map(([u,arch])=>{
   const fore=u<524,v=Math.abs(fore?u:u-2430),wheel=!!arch;
   const floor=f(u,[[-512,368],[-460,278],[-349,170],[2595,170],[2818,239],[2980,323]]);
   const wall=f(u,[[-512,337],[388,337],[524,515],[1982,515],[2042,533],[2818,533],[2980,547]]);
   const crown=r=>v<r?Math.ceil(426+Math.sqrt(r*r-v*v)):0;
   const tunnel=arch?Math.max(arch+11,crown(fore?352:335)):0;
   const bottom=f(u,[[-512,390],[-460,313],[-388,233],[445,211],[1982,211],[2042,226],[2818,252],[2980,328]]);
   const low=wheel?Math.max(arch,bottom):bottom;
   const belt=f(u,[[-512,662],[-489,708],[-415,732],[-278,767],[0,796],[524,815],[1748,815],[2430,821],[2708,822],[2779,816],[2818,808],[2860,770],[2905,738],[2940,692],[2962,645],[2980,533]]);
   // The rear shoulder grows in front of the wheel and stays flat above it.
   const w=f(u,[[-512,721],[-489,748],[-415,757],[-349,774],[-227,784],[0,788],[227,787],[349,783],[388,772],[445,745],[524,738],[1048,743],[1682,738],[1748,742],[1800,802],[1860,850],[1982,873],[2152,876],[2430,873],[2657,869],[2779,856],[2860,854],[2905,844],[2940,832],[2962,818],[2980,783]]);
   const root=f(u,[[-512,693],[-278,709],[524,730],[1748,728],[2430,722],[2746,687],[2905,658],[2980,615]]);
   const lip=low+(wheel?11:16);
   const land=fore?Math.min(belt-5,Math.max(tunnel+9,lip+37,belt-62)):belt-17;
   const peak=wheel?Math.min(land-5,Math.max(lip+12,tunnel+4,land-(fore?23:40))):u<445?land-39:u<1800?belt-88:land-48;
   const toe=wheel?w:w-(u>1750?13:31);
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[toe-14,wheel?tunnel:u===2980?bottom-1:bottom+5],[toe,low],[wheel?w:toe+5,lip],
    [wheel?w-1:w-6,wheel?m(lip,peak,.65):bottom+68],[w,peak],[w-(fore?15:19),land],[root,belt],[root-11,belt+11]].map(([x,y])=>[x,y,u]);
   if(u<524||u>2905){
     const nose=u<524,deck=nose?f(u,feHood190):f(u,[[2940,802],[2962,724],[2980,551]]);
     const edgeX=nose?f(u,[[-512,551],[-489,577],[-415,593],[0,607],[490,648]]):f(u,[[2940,542],[2962,536],[2980,532]]);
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
   }else feCanopy190(pts,u);
   // The door has a pressed lower return, a slight crown and a rolled
   // upper edge. The box wings turn out from a much narrower cabin.
   if(u>=524&&u<=1748){
     pts[6][0]=w-9;pts[6][1]=bottom+68;
     pts[7][0]=w;pts[7][1]=548;
     pts[8][0]=w-2;pts[8][1]=764;
   }
   if(u>=1800&&u<=2905){
     pts[8][0]=w-13;
     if(u<=1982)pts[7][1]=718;
   }
   const step=[m(w-(fore?15:19),root,.58),m(land,belt,.79),u];
   const pane=u>=524&&u<=2905?feSide190(u,pts):[pts[10]];
   const ledge=[w-5,m(land,peak,.38),u];
   if(u>=524&&u<=1748){ledge[0]=w+1;ledge[1]=700;step[0]=w-5;step[1]=800;}
   if(u>=1800&&u<=2905){
     ledge[0]=w-3;ledge[1]=m(pts[7][1],pts[8][1],.53);
     step[0]=m(w-13,root,.24);step[1]=m(pts[8][1],belt,.82);
   }
   if(wheel){
     // Pressed arch return softens into a broader, flatter shoulder.
     // The inside wall and swept tyre envelope keep their own profiles.
     const depth=Math.min(1,(peak-lip)/56);
     pts[6][0]=w-(fore?8:10)*depth;
     pts[6][1]=m(lip,peak,Math.min(.62,17/(peak-lip)));
     pts[7][0]=w-3*depth;
   }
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

function feParts190(c,panels,num){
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
 const headProfile=[[389,559],[596,559],[610,563],[617,571],[619,584],[611,642],[599,704],[593,717],[584,724],[568,727],[400,727],[387,724],[379,716],[375,704],[369,582],[371,570],[378,562]];
 const tailProfile=[[559,638],[680,638],[687,644],[690,654],[685,720],[671,826],[665,854],[658,862],[593,862],[584,856],[578,842],[555,651],[555,642]];
 mount('headlamps',0,'',()=>{
   // Short horizontal slats below the painted leading edge. The lamp
   // pockets stay on the wings when the bonnet lifts.
   box(0,604,-518,758,113,16,black);
   for(let j=0;j<5;j++){
     const y=555+j*22;
     box(0,y,-531,747,8,17,grille);
     rect(0,y+3,-540,741,1.8,iron);
   }
   box(0,693,-518,749,74,22,body);
   for(const s of sides){
     plate([[0,728,-529],[s*369,728,-529],[s*369,737,-491],[0,740,-491]],body,up);
     for(const x of [122,284,361])box(s*x,599,-532,5,93,9,rib);
     for(const x of [94,226,348])cyl([s*x,645,-531],[s*x,645,-543],3.3,alloy,6,T);
     // The fluted headlamp has a shallow metal frame over an inset black seal.
     const lens=optical(s,'head',494,643,-550,headProfile,[369,398,484,573,619],[559,594,670,727],
       (x,y)=>-8*((x-470)/132)**2-.071*(y-640)-5*((y-640)/86)**2,[['caH4','head',0,1,0,1]],.063);
     lamps.at(-1).cellTints={caH4:[1.62,1.64,1.59]};
     poly(lens(10,-20),black,front,'reflector bucket');
     border(lens,[[9,-42],[10,-8,seal],[9,-2,ink],[7,0,iron],[5,1,chrome],[1,0,silver],[0,-1,rib]],front);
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
     rect(x+64*s,474,-582,65,48,[.71,.566,.39]);
     for(let j=0;j<15;j++)rect(x-91+13*j,475,-583,2,48,chrome);
     for(const t of [-1,1])cyl([x+t*91,474,-581],[x+t*91,474,-584],4,seal,6,T);
     box(506*s,320,-569,177,98,12,seal);
     box(507*s,318,-576,158,91,3,iron);
     lamp('fog',[507*s,318,-579],1,0,146,80,{cells:[['caH4','fog',0,1,0,1]],cellTints:{caH4:[1.61,1.62,1.42]},reflectorDepth:.05});
     for(const t of [-1,1])cyl([s*507+t*82,318,-575],[s*507+t*82,318,-579],4,alloy,6,T);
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
       const x=s*(i?402:184),y=i?438:345,u=i?-719:-746,r=i?105:89;
       cyl([x,411,-641],[x,y,-639],10,black,8);
       cyl([x,y,u+112],[x,y,u+67],r*.68,seal,12);
       cyl([x,y,u+69],[x,y,u+18],r*.97,black,16);
       cyl([x,y,u+18],[x,y,u+7],r+9,iron,18);
       ring(x,y,u,r,[[0,0],[4,-1,gold],[7,0,chrome],[11,7,ink]],20,front);
       lamp(i?'aux':'fog',[x,y,u],1,r,0,0,{face:i?'fogR':'drive',tint:i?[2.13,1.89,1.04]:[1.5,1.52,1.46]});
       cyl([x,y+r,-696],[x*.82,549,-561],3,alloy,6,T);
     }
   }
 });
 mount('bumperR',0,'bumperR',()=>{
   // One swept rear moulding. The central return is relieved for the
   // silencer, rising towards the middle with both corners turned under.
   const rail=[[0,2976,0,1,340],[393,2973,0,1,339],[470,2972,0,1,327],[508,2971,.012,1,293],[529,2970,.03,1,268],[667,2969,.065,.99,256],[737,2956,.31,.94,255],[771,2930,.52,.8,256],[789,2896,.59,.45,262],[798,2856,.6,.067,274],[799,2824,.62,0,278]];
   for(const s of sides){
     const section=([x,u,a,b,l])=>[[519,-16],[520,77],[511,100],[501,104],[421,104],[405,96],[l+21,61],[l+6,46],[l,27],[l,-23],[519,-16]].map(([y,d])=>[s*(x+a*d),y,u+b*d]);
     const layers=rail.map(section);
     for(let j=1;j<layers[0].length;j++)
       strip(layers.map(row=>[row[j-1],row[j]]),j>=9?seal:white,[0,.453,-1.37],'bumper');
     poly(layers.at(-1).slice(0,-1),white,outside,'bumper end');
     rect(s*593,458,3076,116,51,iron,rear);rect(s*602,458,3077,91,43,[.44,.006,.009],rear);
     for(let i=-3;i<=3;i++)rect(s*602+i*12,458,3078,2.6,38,[.79,.021,.009],rear);
     for(const y of [469,359])cyl([s*735,y,3013],[s*735,y,y===469?3059:3043],5,iron,7,T);
   }
   // Offset left-hand rectangular rear fog lamp with a stepped black surround.
   box(671,321,3048,131,79,53,ink);
   rect(671,321,3076,126,71,iron,rear);
   rect(671,321,3077,117,64,[.56,.004,.008],rear);
   for(let j=0;j<6;j++)rect(671,297+j*10,3079,108,2.8,[.9,.03,.02],rear);
   for(const x of [622,720])cyl([x,321,3076],[x,321,3080],3,silver,6,T);
 });
 mount('rearApron',0,'',()=>{
   for(const s of sides){
     const run=[[545,2994],[656,2994],[735,2991],[777,2983],[798,2963]];
     strip(run.map(([x,u])=>[[s*x,517,u],[s*x,635,u]]),body,rear,'rear apron');
     strip(run.map(([x,u])=>[[s*x,635,u],[s*x,635,u-30]]),body,up,'return');
     rect(s*544,579,2996,5,111,seal,rear);
   }
 });
 mount('hatch',R,'',()=>{
   // The centre apron and lock rise with the hatch between the fixed lights.
   box(0,580,2989,1080,107,16,body);
   rect(0,634,2998,1080,7,seal,rear);
   cyl([0,596,2994],[0,596,3010],18,black,12);
   cyl([0,596,3008],[0,596,3012],10,alloy,8,T);
   rect(0,596,3013,3,10,ink,rear);
 });
 mount('rearLights',0,'',()=>{
   // One amber optic above a continuous red tail/stop optic. Both red
   // circuits sample the same lens so there is no false third divider.
   for(const s of sides){
     const sag=(x,y)=>-((y-640)*.255+Math.max(0,y-730)*.347)-.075*(x-615)-2.6*((x-625)/66)**2;
     const lens=optical(s,'tail',620,750,3013,tailProfile,[554,602,646,691],[638,703,762,816,862],
       sag,[['tred','tail',0,1,0,.254],['tred','stop',0,1,.254,.548],['tamb','none',0,1,.552,1]],.04);
     const l=lamps.at(-1);
     l.cellTints={tred:[1.55,.41,.43],tamb:[1.6,1.12,.4]};
     const cell=(index,lo,hi)=>{
       const a=lo-.750,b=hi-.750;
       return {index,poly:clipConvex([[-.09,a],[.09,a],[.09,b],[-.09,b]],l.poly),
          uv:[s*-.068,s*.073,-.112,.011],bulb:[0,(a+b)/2,.046]};
     };
     l.facets=[cell(0,.638,.695),cell(1,.695,.761),
       {...cell(2,.762,.862),uv:[s*-.065,s*.067,.012,.112],bulb:false}];
     l.outline190=l.poly;delete l.poly; // the facets already carry their clipped outlines
     poly(lens(10,-9),black,rear,'lamp pocket');
     border(lens,[[10,-11],[8,-2,rib],[6,0,ink],[3,2,black],[0,-1,[.16,.013,.012]]],rear);
     for(const [x,y] of [[614,666],[621,777],[630,842]]){
       const u=3013+sag(x,y);
       cyl([s*x,y,u],[s*x,y,u+3],4.3,seal,8,T);
       cyl([s*x,y,u+3],[s*x,y,u+4],2.5,alloy,6,T);
     }
     const edge=[[631,694,734,3006],[635,694,755,3006],[649,693,772,3004],[672,691,784,2999],[699,689,785,2990],[745,685,777,2974],[787,680,765,2952],[814,677,748,2932],[837,673,715,2916],[859,670,681,2904]];
     const pt=(x,y,u,rise=0)=>[s*x,y,u+rise];
     const lip=(y,a,b,u,d=0)=>[pt(a,y,u,d),pt(b,y,u-(b-a)*.13,d)];
     strip(edge.map(q=>lip(...q)),black,rear,'extractor');
     strip(edge.map(([y,a,b,u])=>[pt(b,y,u-(b-a)*.13),pt(b+7,y,u-(b-a)*.13,4)]),seal,rear,'outlet seal');
     strip(edge.map(([y,a,b,u])=>[pt(b+7,y,u-(b-a)*.13,4),pt(b+(y>800?22:41),y-(y>800?21:4),u-(b-a)*.13,-53)]),body,rear,'wing return');
     for(let i=0;i<11;i++){
       const y=642+i*19,a=f(y,edge.map(q=>[q[0],q[1]])),b=f(y,edge.map(q=>[q[0],q[2]])),u=f(y,edge.map(q=>[q[0],q[3]]));
       strip([lip(y,a,b,u,4),lip(y+3.6,a,b,u,2)],rib,rear,'louvre');
     }
   }
 });
 mount('bonnet',H,'',()=>{
   const surface=(x,u,offset=0)=>[x,f(u,feHood190)+offset-9*(x/f(u,[[-489,577],[-415,593],[0,607],[490,648]]))**2,u];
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
   const tip=y=>f(y,[[633,2992],[724,2974],[802,2952],[879,2907]]);
   const field=(x,y,w,h,d,k)=>strip([y-h/2,...[724,802].filter(v=>v>y-h/2&&v<y+h/2),y+h/2].map(Y=>[[x-w/2,Y,tip(Y)+d],[x+w/2,Y,tip(Y)+d]]),k,rear,'tailgate');
   field(0,829,1081,77,4,blue);
   field(0,710,546,131,9,ink);field(0,710,510,115,14,black);
   field(0,768,510,5,15,iron);
   for(const s of sides){
     field(s*310,717,91,79,13,ink);field(s*323,717,71,73,22,iron);
     field(s*323,717,64,65,24,[.63,.651,.619]);
     for(let j=0;j<6;j++)field(s*323,692+j*10,61,2.8,26,white);
     for(const x of [299,346])cyl([s*x,717,2998],[s*x,717,3005],3,iron,6,T);
     cyl([s*517,862,2895],[s*517,862,2938],7,iron,8,T);
   }
   for(let j=0;j<5;j++){
     const digit=digits[[8,1,4,5,0][j]];
     for(let i=0;i<15;i++)if(digit[i]==='1')field((2-j)*66+(j<2?17:-17)-(i%3-1)*13,710+(2-Math.floor(i/3))*16,13.1,16.2,18,white);
   }
   // Horizontal rear blade, brushed metal hinges and a cambered roof lip.
   cyl([0,835,2924],[0,835,2946],10,ink,10);
   for(const s of sides){
     const rows=[[0,1281,2416],[316,1274,2421],[460,1266,2428],[532,1252,2437],[558,1241,2442]];
     const v=([x,h,u],j)=>[s*x,h+[0,10,18,12,-9,-24,-17,0][j],u+[0,36,112,131,126,96,25,0][j]];
     for(let j=0;j<7;j++)strip(rows.map(q=>[v(q,j),v(q,j+1)]),j===2?rib:ink,[0,1.26,-.97],'roof spoiler');
     poly(Array.from({length:7},(_,i)=>v(rows.at(-1),i)),seal,outside,'end plate');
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
   box(-65,269,2968,744,110,54,ink);
   for(let i=0;i<6;i++)box(-65,219+19*i,2999,744,7,9,seal);
   for(let i=-3;i<=3;i++)box(-65+113*i,269,3002,32,110,7,rib);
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
      const q=range(2779,2905);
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
    const decal=(u,v,y,z,k,d)=>strip([y,...[548,700,764,800].filter(h=>h>y&&h<z),z].map(h=>[side(u,h,d),side(v,h,d)]),k,outside,'door paint');
    decal(824,1430,318,802,iron,5);
    decal(829,1425,323,798,white,7);
    // Thin lower pressing and the shut at the bottom of the curved door.
    track(range(524,1748).map(r=>point(r.pts[7])),3,[.74,.43,.018],outside,skin,2);
    track(range(524,1748).map(r=>point(r.pts[6])),3,iron,outside,skin,7);
    const stroke=(a,b,y,z)=>decal(1127+s*a,1127+s*b,y,z,ink,13);
    stroke(-82,-34,369,747);stroke(-209,-8,476,524);
    strip([[-187,520],[-109,747]].map(([x,y])=>[side(1127+s*(x-25),y,14),side(1127+s*(x+25),y,14)]),ink,outside);
    for(const y of [369,534,699])stroke(26,189,y,y+48);
    stroke(140,189,417,534);stroke(26,75,582,699);
    const x=side(1619,795)[0];
    box(x+s*7,790,1626,16,46,142,ink);
    box(x+s*17,797,1626,15,18,121,seal);
    box(x+s*24,806,1626,6,4,117,iron);
    cyl([s*732,729,1680],[s*746,729,1680],14,alloy,9);
    cyl([s*746,729,1680],[s*749,729,1680],7,ink,6,T);
    // Small identification band under the main pane.
    for(let j=0;j<3;j++)decal(879+22*j,901+22*j,810,838,[blue,white,red][j],10);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
    cyl([s*700,869,737],[s*755,887,740],17,ink);
    cyl([s*749,884,740],[s*796,918,747],9,dark);
    const v=(i,d,r)=>[s*(793+r*Math.cos(i*Math.PI/8)),916+r*.853*Math.sin(i*Math.PI/8),762+d-.178*r*Math.cos(i*Math.PI/8)];
    const rows=[[-74,12],[-54,43],[-37,54],[-16,58],[4,57],[9,52]];
    for(let j=1;j<rows.length;j++)strip(Array.from({length:17},(_,i)=>[v(i,...rows[j-1]),v(i,...rows[j])]),j===5?rib:ink,P(s*793,916,736),'mirror');
    poly(Array.from({length:16},(_,i)=>v(i,8,52)),[.32,.384,.438],rear,'mirror');
    poly(Array.from({length:16},(_,i)=>v(i,-73,11)),dark,front,'mirror');
  });
  mount('quarter',0,'',()=>{
    frame(1748,2525);
    // The rear box opens out immediately after the shut line. Three
    // separate surfaces form the sloping throat, grid and rolled edge.
    for(const upper of [false,true]){
      const vent=(v,t,d)=>{
        const a=upper?1769:1764,z=upper?1963+55*t:1927+40*t;
        const u=mix(a,z,v),h=upper?mix(529-12*v,743-17*v,t):mix(303-14*v,507-11*v,t);
        const p=side(u,h,d);
        return [p[0],p[1],p[2]-.54*d];
      };
      const bars=[0,.14,.34,.53,.72,.88,1],heights=[0,.2,.42,.7,.87,1];
      const row=(a,b,d,e,k)=>strip(bars.map(x=>[vent(x,a,d),vent(x,b,e)]),k,[-s*2,.51,-.4],'inlet');
      const post=(a,b,d,e,k)=>strip(heights.map(t=>[vent(a,t,d),vent(b,t,e)]),k,[-s*2,.51,-.4],'inlet');
      for(let j=1;j<heights.length;j++)row(heights[j-1],heights[j],9,9,black);
      for(let j=1;j<7;j++){
        const t=j/7;
        row(t-.024,t+.012,12,15,grille);row(t+.012,t+.019,15,11,iron);
      }
      for(let j=1;j<6;j++)post(j/6-.009,j/6+.01,15,16,rib);
      row(0,.027,16,14,seal);row(.967,1,14,15,seal);
      post(.966,1,16,13,seal);post(0,.029,12,15,iron);
      row(-.03,0,4,15,body);row(1,1.03,15,3,body);
      post(1,1.034,14,2,body);
    }
    // Fixed air slots occupy the rear face of each C-post. The quarter
    // pane has a pressed surround and two bright catches on its front edge.
    for(const h of [.17,.81]){
      const v=rows.find(q=>q.u===1748).pane;
      const a=point(v[1].map((z,k)=>mix(z,v[5][k],h)),10);
      cyl(a,[a[0]+s*7,a[1],a[2]],9,alloy,7,T);
    }
    const face=range(2779,2905).map(r=>{
      const a=r.pts[12],b=r.pts[13];
      return [[b[0]+7,b[1]+3,b[2]+12],[a[0]-9,b[1]+1,b[2]+20]];
    });
    const louvre=(t,r,d)=>{
      const k=Math.min(face.length-2,Math.floor(t));
      const at=i=>face[i][0].map((x,j)=>mix(x,face[i][1][j],r));
      const a=at(k),b=at(k+1);
      return point(a.map((x,j)=>mix(x,b[j],t-k)),3,d*.62).map((x,j)=>j===2?x+d:x);
    };
    const rails=[.08,1,2,3,3.86];
    for(const [a,b,d,k] of [[-.1,1.1,0,iron],[-.05,1.05,2,seal],[.055,.94,4,black]])
      strip(rails.map(t=>[louvre(t,a,d),louvre(t,b,d)]),k,rear,'pillar vent');
    for(let j=0;j<20;j++){
      const t=.18+j*.178;
      strip([.05,.94].map(r=>[louvre(t,r,6),louvre(t+.024,r,7)]),rib,rear,'post slat');
    }
    // Slanted markings continue from the window rail over the shoulder.
    const mark=(u,g)=>{
      // Interpolate along each edge separately. The aft lower corner
      // of the quarter window is forward of the shoulder underneath it.
      const a=range(1860,2779);
      const sample=j=>[0,1,2].map(k=>f(u,a.map(r=>[r.pts[j][2],r.pts[j][k]])));
      const inner=sample(10),outer=sample(8),rail=sample(9);
      const q=g>=0?inner:outer;
      return point(q.map((v,k)=>mix(rail[k],v,Math.abs(g))),6,3);
    };
    for(let i=0;i<17;i++){
      const u=1991+39*i;
      strip([[0,.85],[29,.01],[51,-.65]].map(([a,t])=>[mark(u+a,t),mark(u+22+a,t)]),white,outside,'speed stripe');
    }
    // Flush oval filler in the black deck at the base of the quarter light.
    const filler=(x,y,r,k)=>{
      const a=Array.from({length:16},(_,j)=>{
        const w=j*Math.PI/8;
        return [s*(x+22*r*Math.cos(w)),y-8*r*Math.cos(w),1897+47*r*Math.sin(w)];
      });
      poly(a,k,up,'filler');
    };
    filler(751,830,1.1,ink);filler(751,833,.91,iron);filler(751,836,.76,seal);
    cyl([s*751,839,1877],[s*751,839,1916],3,alloy,6,T);
    // Pinstripe along the rolled band, returning down at the headlamp.
    const shoulder=range(-460,490).map(row=>{
      const a=row.pts[9],b=row.pts[8];
      return [point(a,3,2),point(a.map((x,j)=>mix(x,b[j],.32)),3,2)];
    });
    strip(shoulder,white,[-s,.06,0],'front wing stripe');
    // The pressed sill folds back under the door.
    strip([[424,763,203],[529,760,195],[1660,758,201],[1748,760,205],[1800,807,209],[1860,851,212],[1989,876,216]].map(([u,x,h])=>[[s*x,h,u],[s*(x-5),h+61,u]]),white,outside,'sill');
    for(const [ax,hx] of [[0,357],[2430,554]]){
      const ring=range(ax-388,ax+388);
      track(ring.map(row=>point(row.pts[5],2)),3,[.77,.441,.015],outside,skin,1,'arch lip');
      // Inner return on the body side of the swept tyre volume.
      strip(ring.map(row=>[[s*hx,198,row.u],[s*hx,row.pts[2][1]-2,row.u]]),black,outside,'wheel tub');
      track(ring.map(row=>point(row.pts[4],1)),4,seal,outside,skin,1,'arch return');
    }
  });
 }
}

// Polished two-piece wheel with a pierced centre, four studs and
// distinct front and rear dish depths. All vertices use the wheel bone.
function feRim190(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.058:.036),o=pt(-1,0,0),matte=[.341,.36,.39],
   silver=[.68,.715,.741],lip=[.851,.86,.84],coal=[.012,.015,.019],steel=[.132,.14,.16];
 B.end();B.begin('rim',o,false);
 // Outer flange, conical return and inboard plate remain in the road mesh.
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.01,0,a),pt(back-.01,r-.008,a),pt(back-.01,r-.008,d),coal,null,o);
   const layers=[[xf,r],[xf+.006,r-.009,lip],[back,r-.026,matte],[back+.005,r-.048,silver]];
   for(let i=1;i<layers.length;i++){
     const [x,w]=layers[i-1],[y,v,k]=layers[i];
     B.quad(pt(x,w,a),pt(x,w,d),pt(y,v,d),pt(y,v,a),k,null,o);
   }
 }
 B.end();B.begin('rimDetail',o,false);
 const join=(j,u,v,x,y,k)=>{
   const a=th(j),b=th(j+1);
   B.quad(pt(x,u,a),pt(x,u,b),pt(y,v,b),pt(y,v,a),k,null,o);
 };
 for(let j=0;j<N;j++){
   // The rolled outer edge projects over the bead seat.
   join(j,r+.014,r+.012,xf+.006,xf+.009,matte);
   join(j,r+.012,r+.003,xf+.009,xf+.008,lip);
   join(j,r+.003,r-.003,xf+.008,xf+.006,steel);
   join(j,r-.013,r-.021,xf-.007,xf-.012,steel);
   join(j,r-.026,r-.031,back+.002,back+.007,lip);
   join(j,r-.048,r-.052,back+.005,back+.001,steel);
   join(j,r-.081,r-.087,back+.006,back+.011,silver);
   join(j,r-.087,.048,back+.011,back+.016,silver);
   join(j,.035,.024,back+.024,back+.026,steel);
   join(j,.024,.016,back+.026,back+.028,silver);
   B.tri(pt(back+.029,0,0),pt(back+.028,.016,th(j)),pt(back+.028,.016,th(j+1)),C.pin,null,o);
 }
 const screw=(a,l,x,w,k,n=6)=>{
   const q=Array.from({length:n},(_,i)=>{
     const t=i*2*Math.PI/n,b=l+w*Math.cos(t),y=w*Math.sin(t);
     return pt(back+x,Math.hypot(y,b),a+Math.atan2(y,b));
   });
   for(let i=1;i<n-1;i++)B.tri(q[0],q[i],q[i+1],k,null,o);
 };
 for(let j=0;j<32;j++){
   const a=(j+.5)*Math.PI/16;
   screw(a,r-.038,.008,.0075,steel);
   screw(a,r-.038,.009,.0049,coal);
 }
 for(let j=0;j<8;j++){
   const t=j*Math.PI/4;
   // Cast webs between the eight black ventilation apertures.
   B.quad(pt(back+.001,r-.05,t-.052),pt(back+.001,r-.05,t+.052),
     pt(back+.006,r-.081,t+.044),pt(back+.006,r-.081,t-.044),steel,null,o);
 }
 for(let j=0;j<4;j++){
   const a=(j+.5)*Math.PI/2;
   for(const s of [-1,1]){
     const p=(v,w,x)=>pt(back+x,w,a+v*s);
     const star=[[0,.082],[.155,.079],[.295,.063],[.52,.052],[.785398,.05]];
     for(let i=1;i<star.length;i++){
       const [u,w]=star[i-1],[v,h]=star[i];
       B.quad(p(u,w,.022),p(v,h,.022),p(v,.033,.024),p(u,.033,.024),coal,null,o);
       B.quad(p(u,w,.022),p(v,h,.022),p(v,h,.013),p(u,w,.013),steel,null,o);
     }
   }
   screw(a,.055,.024,.012,steel);
   screw(a,.055,.025,.008,silver);
   screw(a,.055,.026,.005,matte);
 }
}

// Sightline through both screens. The rear partition stays in the
// car when the hatch is up. Only its opaque lower half is bodywork.
function fePartition190(B,G,z,ink){
 const v=(x,y)=>[x,y,z];
 const rail=(a,b,r,k)=>ckCyl(B,v(...a),v(...b),r,k,8,true);
 const surround=[[-.545,.84],[-.527,1.182],[-.482,1.226],[.482,1.226],[.527,1.182],[.545,.84]];
 ckBox(B,v(0,.835),[1.295,.033,.025],ink);
 for(const s of [-1,1]){
   rail([s*.539,.842],[s*.547,1.248],.016,ink);
   rail([s*.518,1.222],[s*.584,1.261],.012,ink);
 }
 for(let j=1;j<surround.length;j++)rail(surround[j-1],surround[j],.009,ink);
 G.begin('partition',null,false,true);
 for(let i=2;i<surround.length;i++)G.tri(v(...surround[0]),v(...surround[i-1]),v(...surround[i]),[1,1,1]);
 G.end();
}
