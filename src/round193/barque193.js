// Barque 21T • 1981 Group 4 long-wheelbase coupe. Millimetres from the
// front axle, X left, Y up, U rearwards. The road wheels use the game rig.
function baStyle193(L){
 return {name:'Barque 21T',ba193:true,layout:'Two-door coupe, front-mounted turbo five, four-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.321,.304],len:.48,park:-.058,t:.128},frame:'black',flare:'box',rim:['spokes',15,'#f2f1e9'],rimIn:15,
   livery:{base:'#f3f2ef',band:'#292830',pin:'#c5142b',roof:'#faf9f6',hood:'#f8f6f4'},
   aero:[],mudflaps:false,exhaust:{x:-.224,y:.239,r:.035,tip:.023}};
}
const baArc193=[-386,-363,-336,-303,-255,-196,-128,-65,0,65,128,196,255,303,336,363,386];
const baStations193=[-826,-803,-758,-678,-532,-434,...baArc193,429,478,498,555,571,587,603,710,832,1045,1288,1494,1602,1682,1765,1900,1995,2083,...baArc193.map(u=>u+2524),3011,3048,3084,3170,3280,3376,3399];
const baHood193=[[-826,737],[-803,751],[-758,765],[-678,779],[-532,799],[-255,835],[0,867],[255,895],[478,920],[555,926]];
const baDeck193=[[2950,989],[3014,985],[3084,982],[3170,975],[3280,964],[3376,949],[3399,939]];
// Lower rail station, glass foot U, glass head U/Y, gutter U/Y, half-width,
// plan bow and transverse roof crown. The side glass is sheared independently
// from the box arches for the long door, slanted B post and tapered quarter.
const baCab193=[
 [555,563,574,916,555,926,697,-76,13],
 [571,581,733,1014,698,1019,672,-78,17],
 [587,604,968,1161,942,1181,624,-76,22],
 [603,651,1150,1247,1127,1295,573,-64,26],
 [710,730,1204,1269,1196,1317,581,-42,27],
 [832,849,1274,1277,1261,1327,580,-26,28],
 [1045,1045,1382,1284,1378,1337,580,-10,29],
 [1288,1288,1490,1289,1487,1342,580,-4,30],
 [1494,1494,1591,1291,1590,1344,581,0,30],
 [1602,1602,1675,1292,1674,1344,581,0,30],
 [1682,1682,1754,1292,1754,1343,581,0,30],
 [1765,1765,1825,1291,1826,1342,582,0,30],
 [1900,1900,1915,1289,1916,1340,582,0,30],
 [1995,1995,1961,1287,1963,1339,582,1,30],
 [2083,2083,1998,1285,1999,1337,582,1,30],
 [2138,2138,2015,1284,2016,1336,582,1,30],
 [2161,2161,2022,1283,2023,1335,582,1,30],
 [2188,2188,2030,1282,2031,1334,582,1,30],
 [2221,2221,2039,1281,2040,1333,582,1,30],
 [2269,2269,2051,1279,2052,1331,582,2,30],
 [2328,2328,2065,1277,2066,1329,582,2,30],
 [2396,2396,2083,1274,2084,1326,582,3,30],
 [2459,2459,2100,1270,2102,1323,582,4,30],
 [2524,2524,2117,1266,2121,1319,582,5,30],
 [2589,2589,2130,1261,2136,1316,582,7,30],
 [2652,2643,2140,1257,2146,1313,582,9,29],
 [2720,2710,2151,1250,2157,1308,581,14,29],
 [2779,2760,2172,1240,2173,1294,572,32,27],
 [2827,2820,2461,1131,2453,1179,615,48,22],
 [2860,2861,2767,1003,2773,1065,656,55,16],
 [2887,2896,2927,955,2925,998,687,63,12],
 [2910,2921,2942,953,2953,989,684,50,12]
];

const baGlass193=[1,.919,.716,.391,0];
const baSpan193=[1,.974,.919,.84,.716,.391,0];
const baScreen193=(rear,t,r)=>{
 const m=xeMix165,head=rear?1-t:t;
 const radius=head<.5?(rear?61:47):(rear?66:52);
 const w=rear?m(679,572,head):m(697,573,head);
 const corner=Math.max(0,(head<.5?1-head*2:head*2-1));
 const dx=Math.max(0,1-w*(1-r)/radius);
 // Elliptical roll-off toward the two outside edges. The first and
 // last side stations are pulled inward along the pane, clear of the roof.
 const d=(1-Math.sqrt(1-dx*dx))*radius*.51*corner**14;
 const f=head+(head<.5?1:-1)*d/665;
 const x=r*(w+5.5*4*head*(1-head)-radius*.26*corner**16);
 const bow=rear?m(63,32,f):m(75,64,f);
 const roll=.66*r*r+.34*r**4;
 const q=4*f*(1-f);
 const u=rear?m(2988,2205,f)-bow*roll+9*q:m(480,1063,f)+bow*roll-11*q;
 const h=rear?m(990,1294,f)-m(12,27,f)*r*r+11*q:m(926,1295,f)-m(13,26,f)*r*r+12*q;
 return [x,h,u];
};
const baSlices193=[0,.064,.276,.5,.772,.936,1];
const baSill193=u=>xeLine165(u,[[555,901],[1045,905],[1682,911],[2138,919],[2652,931],[2887,938]]);
function baCanopy193(pts,u){
 const [,foot,head,top,ut,h,x,bow,sag]=baCab193.find(r=>r[0]===u);
 const base=baSill193(u),taper=z=>Math.max(0,z-2140)*.043;
 const edge=787-taper(head)-(top-902)*.391;
 pts[10]=[787-taper(foot),base,foot];
 pts.push([edge,top,head],[edge-1,top+12,head-2],[x+33,h-sag-11,ut]);
 const t=({555:0,571:.27,587:.687,603:1,2779:0,2827:.411,2860:.786,2887:1})[u];
 for(const r of baGlass193){
   pts.push(t==null?[x*r,h-sag*r*r,ut+bow*(1-r*r)]:baScreen193(u>=2779,t,r));
 }
}
function baSide193(u,v){
 const t=u===2652?[0,.019,.055,.111,.182,.242,.324,.795,.921,.974,1]:[0,.045,.137,.26,.826,.95,1],A=v[10],B=v[11];
 return t.map((h,k)=>{
   if(!k)return A;if(k===t.length-1)return B;
   const r=A.map((a,j)=>xeMix165(a,B[j],h));
   // The quarterlight ends in a rounded heel below a raked C pillar.
   r[2]+=u===603?[0,-16,-21,-17,-4,0,0][k]:
     u===2652?[0,13,17,17,16,15,13,6,3,1,0][k]:
     u===1682?[0,7,8,8,7,7,0][k]:u===1765?[0,-4,-7,-8,-7,-3,0][k]:0;
   r[0]+=11*h*(1-h);return r;
 });
}

const baGrey193=[.293,.288,.319];
function baHull193({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,920,478),a:[-1,0,0]},latch:p(0,751,-803),stay:1.13,max:1.41,z0:a-.478,zEnd:a+.803});
 Object.assign(R,{id:'boot',kind:'boot',hatch:false,hinge:{p:p(0,982,3084),a:[1,0,0]},latch:p(0,949,3376),stay:1.22,max:1.49,z0:a-3.084,zEnd:a-3.376});
 for(const d of doors)Object.assign(d,{zF:a-.478,zR:a-1.765,hinge:{p:p(793*d.sd,596,478),a:[0,-d.sd,0]},latch:p(802*d.sd,782,1753)});
 const rows=D.baRows=baStations193.map(u=>{
   const fore=u<478,v=Math.abs(fore?u:u-2524),wheel=v<=386;
   const floor=f(u,[[-826,313],[-678,229],[-336,180],[2524,180],[2910,232],[3280,284],[3399,313]]);
   const wall=f(u,[[-826,361],[386,361],[478,549],[2083,549],[2138,505],[2910,505],[3399,548]]);
   const bottom=f(u,[[-826,368],[-532,296],[-386,258],[429,241],[2083,241],[2138,268],[2910,273],[3280,311],[3399,328]]);
   const low=wheel?Math.max(bottom,f(v,fore?
     [[0,738],[65,733],[128,715],[196,691],[255,654],[303,588],[336,515],[363,420],[386,258]]:
     [[0,724],[65,720],[128,704],[196,673],[255,632],[303,580],[336,516],[363,411],[386,273]])):bottom;
   const r=fore?354:341,tunnel=wheel?Math.max(low+9,v<r?Math.ceil(427+Math.sqrt(r*r-v*v)):0):0;
   const end=f(u,[[-826,779],[-758,793],[-434,804],[478,805],[1765,806],[2524,806],[2910,801],[3280,795],[3399,777]]);
   const belt=f(u,[[-826,706],[-758,732],[-434,777],[0,826],[478,876],[1765,891],[2524,910],[2910,919],[3280,909],[3399,897]]);
   // The pressed wings have straight, level sides and a swept top break.
   // Only the return into the tub follows a circular profile.
   const flare=f(u,[[-826,0],[-678,8],[-532,45],[-386,59],[0,62.5],[336,58],[386,48],[429,22],[478,0],[1765,0],[1900,32],[2083,57],[2524,62.5],[2910,61],[3084,48],[3280,26],[3399,5]]);
   const w= wheel&&!fore&&v<=255?866.5:Math.min(866.5,end+flare),toe=wheel?w:w-24;
   const peak=Math.max(tunnel+8,low+18,f(u,[[-826,565],[-758,608],[-678,662],[-532,704],[-386,731],[-196,768],[0,789],[196,793],[303,785],[386,764],[478,738],[1765,704],[1995,772],[2138,794],[2524,810],[2910,808],[3170,788],[3399,774]]));
   const land=Math.min(belt-9,peak+Math.min(47,flare*.51+11));
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[wheel?toe-(fore?9:1.1):toe-15,wheel?tunnel:bottom+5],[toe,low],[wheel?w:toe+10,low+13],
    [wheel?w-(fore?.5:0):w-4,wheel?Math.max(tunnel+4,m(low+13,peak,.65)):Math.max(302,bottom+34)],[w-3,peak],[end,land],[end-10,belt],[end-18,belt+15]].map(([x,y])=>[x,y,u]);
   if(u<555||u>2910){
     const nose=u<555,deck=f(u,nose?baHood193:baDeck193),edgeX=f(u,nose?[[-826,656],[-255,685],[498,709]]:[[2950,697],[3399,644]]);
     pts.push(pts[10],[edgeX+38,deck-17,u],[edgeX+9,deck-10,u]);
     for(const t of [1,.826,.507,.27,0])pts.push([edgeX*t,deck-8*t*t,u]);
     if(u===-826||u===3399)for(const q of new Set(pts))q[2]+=(nose?1:-1)*(Math.max(q[0]-592,0)*.093+Math.max(538-q[1],0)*.064);
   }else baCanopy193(pts,u);
   const step=[end-1,land+Math.min(11,(belt-land)*.42),u];
   const pane=u>=555&&u<=2910?baSide193(u,pts):[pts[10]];
   const ledge=[w-3,peak+Math.min(8,(land-peak)*.41),u];
   return {u,pts,arch:wheel,pane,step,ledge};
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
    if(u<555||u>2910)r[11]=r[10]
    return r;
   });
   const door=doors.find(d=>d.sd===sd).n;
   const map=([x,h,z])=>p(sd*x,h,z);
   const runs=rows.map((row,i)=>{
     const v=rings[i],line=row.pane.map(map);
     line[0]=v[10];line[line.length-1]=v[11];
     // Only the window ends need the corner radii. Join them to full-height
     // strips across the flat portion of each pane without T-junctions.
     const curved=[603,1682,1765,2652].includes(row.u);
     const window=curved?line:line.length>1?[v[10],v[11]]:line;
     return {7:[v[7],map(row.ledge),v[8]],8:[v[8],map(row.step),v[9]],10:window};
   });
   for(const back of [false,true]){
     const [a,b,c,d]=(back?[2779,2827,2860,2887]:[555,571,587,603]).map(u=>rows.findIndex(r=>r.u===u));
     const grid=baSlices193.map(t=>baSpan193.map(r=>map(baScreen193(back,t,r))));
     for(const [i,v] of [[a,grid[0]],[d,grid.at(-1)]]){
       runs[i][14]=v.slice(0,3);runs[i][15]=v.slice(2,5);
     }
     const panel=(v,k,s=B)=>face(s,sd>0?v:v.slice().reverse(),k,0);
     for(let t=1;t<grid.length;t++)for(let j=1;j<grid[t].length;j++){
       panel([grid[t-1][j-1],grid[t][j-1],grid[t][j],grid[t-1][j]],C.white,G);
     }
     const edge=grid.map(v=>v[0]),post=[a,b,c,d].map(i=>rings[i][13]);
     for(let i=0;i<3;i++){
       const x=2*i,k=C.band;
       panel([post[i],post[i+1],edge[x+1]],k);
       panel([post[i],edge[x+1],edge[x]],k);
       panel([post[i+1],edge[x+2],edge[x+1]],k);
     }
   }
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    for(let j=0;j<x.length-1;j++){

     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>478&&u<1765&&j>=6&&j<=9||u>603&&u<1765&&j===10)n=door;
     if(j>=14&&u>-803&&u<478)n=H.n;
     if(j>=14&&u>3084&&u<3376)n=R.n;
     const wind=u>555&&u<603||u>2779&&u<2887;
     if(j>=13&&wind)continue;
     if(j===10&&(u>603&&u<1682||u>1765&&u<2652)){s=G;k=C.white}
     if(j===11&&u>603&&u<2652)k=xeInk165;
     if(j===10&&u>1682&&u<1765){n=door;k=xeInk165}
     if(j>=10&&j<=13&&(u>555&&u<603||u>2652))k=C.band;
     if(j>=14&&u>2887)k=C.band;
     if(j===11&&u>603&&u<1765)n=door;
     if(j===5&&u>429&&u<2083)k=[.66,.671,.65];
     if(j>=12&&u>=710&&u<=2589)k=C.roof;
     if(j>=12&&j<=13&&u>2589&&u<=2779)k=C.pin;
     if(j>=8&&j<=13&&u<478)k=u<-363?C.pin:u<255?baGrey193:C.band;
     if(j>=8&&j<=9&&u>1765&&u<2779)k=u<2083?C.pin:u<2589?baGrey193:C.band;
     if(j>=8&&j<=9&&u>=2779)k=C.band;
     if(n===H.n)k=j<=15?(u<-363?C.pin:u<255?baGrey193:C.band):C.hood;
     if(j===4&&(u<429||u>2083))k=xeRub165;
     if(j===1&&((u>-386&&u<386)||(u>2138&&u<2910)))k=xeInk165;
     if(j===2&&((u>-386&&u<386)||(u>2138&&u<2910)))k=[.004,.006,.008];
     const a=runs[i-1][j]||[x[j],x[j+1]],b=runs[i][j]||[y[j],y[j+1]];
     if((j===14||j===15)&&(a.length===3||b.length===3)){
       const wedge=(x,y,z)=>face(B,sd>0?[x,y,z]:[x,z,y],k,n);
       if(a.length===3){wedge(a[0],b[0],a[1]);wedge(a[1],b[0],b[1]);wedge(a[1],b[1],a[2])}
       else{wedge(a[0],b[0],b[1]);wedge(a[0],b[1],a[1]);wedge(a[1],b[1],b[2])}
       continue;
     }
     if(Math.min(a.length,b.length)===2&&Math.max(a.length,b.length)>2){
       const mid=Math.floor(Math.max(a.length,b.length)/2);
       const tri=(a,b,c)=>face(s,sd>0?[a,b,c]:[a,c,b],k,n);
       if(a.length===2){
         for(let q=1;q<b.length;q++)tri(a[q>mid?1:0],b[q-1],b[q]);
         tri(a[0],b[mid],a[1]);
       }else{
         for(let q=1;q<a.length;q++)tri(a[q-1],b[q>mid?1:0],a[q]);
         tri(a[mid],b[0],b[1]);
       }
       continue;
     }
     for(let t=1;t<Math.max(a.length,b.length);t++){
       const l=a[t-1]||a[0],r=b[t-1]||b[0],L=a[t]||a[0],R=b[t]||b[0];
       const col=j===8&&t===1?[.63,.64,.62]:k;
       face(s,sd>0?[l,r,R,L]:[l,L,R,r],col,n);
     }
    }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?645:589,end?3399:-826);
     for(let j=0;j<r.length-1;j++){
       const a=runs[end?rings.length-1:0][j]||[r[j],r[j+1]];
       for(let i=1;i<a.length;i++)face(B,(end?sd<0:sd>0)?[o,a[i-1],a[i]]:[o,a[i],a[i-1]],end&&j>=8?C.band:C.base,0);
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
function baParts193(c,panels,num){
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
 const rows=D.baRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==='boot').n;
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
 const headProfile=[[572,566],[726,566],[737,568],[741,573],[743,680],[738,687],[728,689],[573,689],[568,685],[566,676],[566,572]];
 const tailProfile=[[632,566],[781,566],[788,572],[786,671],[772,742],[750,812],[745,817],[620,817],[614,811],[622,677],[626,572]];
 mount('headlamps',0,'',()=>{
   // The black lamp mask follows the two front wings. The centre slats
   // occupy the space between the rectangular, upright inset reflectors.
   box(0,622,-833,1520,178,24,black);
   for(let j=0;j<12;j++){
     const y=548+14*j;
     rect(0,y,-852,1092,7,grille);
     rect(0,y+3,-853,1089,1.4,iron);
   }
   for(const s of sides){
     box(770*s,620,-820,32,176,41,seal);
     for(const x of [106,299,467,542])box(x*s,623,-849,5,159,7,rib);
     for(const y of [537,712])box(s*383,y,-847,765,8,18,ink);
     const lens=optical(s,'head',654,627,-864,headProfile,[566,587,653,719,743],[566,590,645,689],
       (x,y)=>-5*((x-654)/89)**2-.053*(x-654)-3*((y-627)/61)**2-.03*(y-627),[['caH4','head',0,1,0,1]],.058);
     lamps.at(-1).cellTints={caH4:[1.66,1.62,1.43]};
     poly(lens(18,-22),ink,front,'head pocket');
     border(lens,[[16,-37],[17,-11,black],[15,-3,seal],[12,-3,rib],[10,-6,black],[7,-5,iron],[5,-2,silver],[2,-2,chrome],[0,-3,ink]],front);
     for(const x of [555,754])for(const y of [548,697])cyl([s*x,y,-849],[s*x,y,-854],3.7,alloy,6,T);
   }
   // A small silver lozenge and slanted bars identify the in-game marque.
   for(let j=-2;j<=2;j++){
    const x=j*41;
    plate([[x-24,590,-857],[x-9,590,-857],[x+22,660,-857],[x+7,660,-857]],j===-2?red:chrome,front);
   }
 });
 mount('bumperF',0,'bumperF',()=>{
   const rail=[[0,-839,0,-1],[462,-839,0,-1],[612,-837,0,-1],[737,-828,.11,-.98],[775,-813,.36,-.83],[796,-779,.46,-.48],[803,-738,.41,0],[811,-646,.37,0],[833,-471,.37,0]];
   for(const s of sides){
     bumper(s,rail,[[529,-18],[533,33,white],[520,62,white],[509,64,white],[405,57,body],[391,46,body],[383,-17,iron],[529,-18,body]],[0,.457,1.83]);
     bumper(s,rail,[[399,-24],[398,42,body],[373,51,white],[290,52,body],[250,63,body],[236,69,white],[220,69,white],[213,28,dark],[217,-27,seal],[399,-24,body]],[0,.31,1.81]);
     // Two central radiator apertures and the paired horizontal brake ducts.
     const slot=(x,y,w,h,u,k,bow)=>{
       const at=(x,y,j)=>[s*x,y,u+bow*Math.max(x-593,0)-j];
       const shape=(r,d)=>[[x-w/2+3,y-h/2],[x+w/2-5,y-h/2],[x+w/2,y-h/2+4],[x+w/2,y+h/2-5],[x+w/2-4,y+h/2],[x-w/2+4,y+h/2],[x-w/2,y+h/2-4],[x-w/2,y-h/2+4]].map(([a,b])=>at(a+Math.sign(a-x)*r,b+Math.sign(b-y)*r,d));
       poly(shape(0,2),k,front,'duct');
       border(shape,[[0,2],[2,4,dark],[5,4,body],[7,-3,body]],front,'duct lip');
     };
     slot(266,459,488,67,-904,black,0);
     for(let i=0;i<6;i++)rect(266*s,433+10*i,-908,481,3,rib);
     for(const y of [305,356]){
       slot(274,y,508,28,-893,black,0);slot(668,y,152,26,-895,black,.062);
       rect(274*s,y+6,-896,499,2,grille);
     }
     slot(672,458,146,83,-904,seal,.063);
     const v=(x,y,d)=>[s*x,y,-906.8+.064*(x-596)-d];
     const lens=[[604,422],[725,422],[738,428],[744,449],[744,492],[739,497],[608,497],[602,492]];
     poly(lens.map(([x,y])=>v(x,y,1)),[.61,.126,.004],front);
     for(let i=0;i<22;i++){
       const x=609+5.68*i;
       plate([v(x,425,1.3),v(x+2.6,425,1.3),v(x+2.6,494,1.3),v(x,494,1.3)],i%3?amber:gold,front);
     }
     for(const x of [610,732])cyl([x*s,459,-899],[x*s,459,-908],3.2,chrome,6,T);
     if(s===1)ring(s*552,364,-898,21,[[0,0],[8,0,red],[9,8,red]],12,front);
   }
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   cyl([-536,388,-943],[536,388,-943],9,iron,10);
   for(const s of sides){
     cyl([s*399,382,-872],[s*401,390,-943],12,seal);
     cyl([s*398,389,-943],[s*388,601,-939],9,iron);
     // The pair over the grille sits above four closely spaced lower lamps.
     for(const [dx,y,u,r] of [[391,626,-1003,101],[498,395,-1032,98],[263,395,-1032,98]]){
       const x=s*dx;
       cyl([x,y,u+139],[x,y,u+72],r*.64,seal,12);
       cyl([x,y,u+73],[x,y,u+16],r*.99,black,16);
       cyl([x,y,u+17],[x,y,u+6],r+10,iron,18);
       ring(x,y,u,r,[[0,0],[3,-1,iron],[7,-1,chrome],[12,7,white]],20,front);
       lamp(y>500?'aux':'fog',[x,y,u],1,r,0,0,{face:y>500?'drive':'fogR',tint:y>500?[1.65,1.63,1.46]:[1.77,1.68,1.26]});
       cyl([x,y-r,-958],[x,y-r-21,-934],7,silver,6,T);
     }
   }
 });
 mount('bumperR',0,'bumperR',()=>{
   const rail=[[0,3404,0,1,291],[378,3404,0,1,291],[406,3404,0,1,282],[421,3404,0,1,243],[650,3400,.042,1,243],[760,3395,.14,.98,242],[789,3376,.31,.76,247],[797,3345,.41,.54,249],[809,3280,.42,.06,254],[824,3120,.39,0,265],[837,2971,.29,0,271]];
   for(const s of sides){
     const section=([x,u,a,b,l])=>[[489,-23],[489,46],[481,87],[469,92],[394,92],[382,84],[376,65],[l+31,29],[l+11,41],[l,47],[l,-36],[489,-23]].map(([y,d])=>[s*(x+a*d),y,u+b*d]);
     const layers=rail.map(section);
     for(let j=1;j<layers[0].length;j++)
       strip(layers.map(row=>[row[j-1],row[j]]),j>=10?seal:j===6?[.62,.63,.64]:body,j===7?rear:[0,.392,-2.39],'bumper');
     const cap=layers.at(-1);for(let j=1;j<cap.length;j++)poly([[s*845,394,2971],cap[j-1],cap[j]],body,outside,'bumper end');
     rect(s*676,435,3495,134,42,ink,rear);rect(s*676,435,3496,124,31,[.41,.004,.009],rear);
     for(let j=-5;j<=5;j++)rect(s*676+10*j,435,3496,3,27,[.69,.012,.008],rear);
   }
 });
 mount('rearLights',0,'',()=>{
   box(0,712,3404,1526,397,24,body);
   box(0,796,3416,1270,265,17,black);
   rect(0,616,3427,1264,103,[.248,.001,.004],rear);
   rect(0,618,3428,1248,89,[.42,.006,.014],rear);
   for(let j=-39;j<=39;j++)rect(j*15.78,617,3429,2.5,84,[.272,.004,.009],rear);
   for(const s of sides){
     box(700*s,864,3413,153,106,19,blue);
     for(let j=0;j<17;j++)rect(454*s,673+j*8.4,3427,332,3.9,grille,rear);
     const lens=optical(s,'tail',701,692,3440,tailProfile,[614,633,711,750,788],[566,610,666,719,755,817],
       (x,y)=>-.04*(y-566)-.103*Math.max(0,y-718)-.15*Math.max(0,x-699),
       [['tred','tail',0,1,0,.227],['tred','stop',0,1,.227,.422],['rev','rev',0,1,.43,.602],['tamb','none',0,1,.611,1]],.035);
     lamps.at(-1).cellTints={rev:[1.54,1.62,1.73],tred:[1.57,.49,.38],tamb:[1.6,1.25,.48]};
     poly(lens(7,-17),black,rear,'tail bucket');
     border(lens,[[9,-43],[9,-9,black],[8,-2,rib],[5,-1,iron],[3,0,seal],[0,0,ink]],P(s*702,690,3310));
     rect(s*627,540,3418,4,62,ink,rear);
     box(s*513,528,3421,26,53,17,ink);box(s*513,528,3431,17,25,6,iron);
     for(const y of [509,547])cyl([s*513,y,3429],[s*513,y,3434],3,silver,6,T);
   }
   rect(0,740,3430,560,148,grille,rear);
   rect(0,740,3432,482,119,ink,rear);rect(0,740,3433,474,112,white,rear);
   tag('81  046',0,740,3435,-1,13,ink);
   rect(0,501,3419,1543,6,iron,rear);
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
      track(w,lo===1765?16:19,ink,outside,sideN,5,'seal');
      track(w,3.3,iron,outside,sideN,7,'seal');
    };
    for(const j of [10,11])rim(q.map(r=>point(r.pts[j])));
    for(const u of [lo,hi])rim(q.find(r=>r.u===u).pane.filter((_,j)=>u!==2652||j!==1&&j!==2).map(v=>point(v)));
  };
  mount('windscreen',0,'',()=>{
    for(const back of [false,true]){
      const n=back?[0,.83,.56]:[0,.79,-.68];
      const sealLine=v=>{
        track(v,25,ink,outside,n,6,'seal');
        track(v,3.2,iron,outside,n,8,'seal');
      };
      for(const t of [0,1])sealLine(baSpan193.map(r=>point(baScreen193(back,t,r))));
      sealLine(baSlices193.map(t=>point(baScreen193(back,t,1))));
      if(!back){
        // Follow the glass triangles, including the curve into the A post.
        const row=t=>baSpan193.map(r=>baScreen193(false,t,r)),lo=row(.772),hi=row(.936),top=row(1);
        const v=(i,t)=>point((t<=1?lo:hi)[i].map((x,j)=>mix(x,(t<=1?hi:top)[i][j],t<=1?t:t-1)+n[j]*5));
        for(const [a,b,k] of [[.01,.068,red],[.068,1,blue],[1,1.68,blue]]){
          strip(baSpan193.map((_,i)=>[v(i,a),v(i,b)]),k,front,'visor');
        }
      }
    }
    const rain=range(555,2459).map(r=>point(r.pts[12],4));
    // The drip rail rounds the roof corner and runs down beside
    // the rear glass, above the extractor slots.
    rain.push(...range(2652,2887).map(r=>point(r.pts[13],5,2)));
    track(rain,12,ink,outside,sideN,5,'gutter');
    track(rain,3,iron,outside,sideN,8,'gutter');
    track(range(603,2720).map(r=>point(r.pts[13],2)),6,iron,outside,sideN,3,'drip rail');
  });

  mount('door',door,'',()=>{
    frame(603,1682);
    const b=rows.find(r=>r.u===1682).pane;
    strip(b.map((v,j)=>[point(v,5),point(rows.find(r=>r.u===1765).pane[j],5)]),body,outside,'post');
    track(rows.find(r=>r.u===1765).pane.map(v=>point(v)),7,ink,outside,sideN,8);
    for(const u of [478,1765]){
      const r=rows.find(v=>v.u===u),q=r.pts;
      track([q[6],q[7],r.ledge,q[8],r.step,q[9],q[10]].map(v=>point(v)),6,dark,outside,skin,4);
    }
    for(const j of [6,9])track(range(478,1765).map(r=>point(r.pts[j])),5,ink,outside,skin,4);
    const decal=(u,v,y,z,k,d)=>strip([y,...[700,714,725].filter(h=>h>y&&h<z),z].map(h=>[side(u,h,d),side(v,h,d)]),k,outside,'door paint');
    decal(820,1432,324,849,iron,5);
    decal(825,1427,329,844,white,7);
    decal(825,1427,785,844,blue,8);
    for(let i=0;i<3;i++)decal(855+i*42,890+i*42,794,836,[red,baGrey193,body][i],10);
    decal(1001,1400,806,822,silver,10);
    const stroke=(a,b,y,z)=>decal(1127+s*a,1127+s*b,y,z,ink,13);
    stroke(-85,-32,365,750);stroke(-215,-8,473,526);
    strip([[-192,525],[-110,750]].map(([x,y])=>[side(1127+s*(x-26),y,14),side(1127+s*(x+26),y,14)]),ink,outside);
    for(const y of [365,531,697])stroke(28,198,y,y+53);
    stroke(146,198,418,531);stroke(28,80,418,697);
    const x=side(1595,805)[0];
    box(x+s*5,807,1590,15,45,197,ink);
    box(x+s*17,815,1590,20,23,171,seal);
    box(x+s*28,823,1590,4,3,158,iron);
    cyl([s*797,796,1665],[s*817,796,1665],13,chrome,10);
    cyl([s*817,796,1665],[s*821,796,1665],7,dark,6,T);
    // Sliding clear panel and aluminium runners on each competition door.
    const v=(u,y,d=0)=>[s*(787-.391*(y-902)+d),y,u];
    for(const y of [982,1169]){
      plate([v(1117,y,11),v(1560,y,11),v(1560,y+10,11),v(1117,y+10,11)],iron,outside,'rail');
      plate([v(1117,y+4,12),v(1560,y+4,12),v(1560,y+8,12),v(1117,y+8,12)],alloy,outside,'rail');
    }
    for(const u of [1121,1295,1553])track([v(u,984,10),v(u,1170,10)],6,iron,outside,sideN,4);
    track([v(1304,1051,13),v(1304,1110,13)],12,dark,outside,sideN,5);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
    box(s*793,902,778,62,53,75,ink);
    cyl([s*794,908,781],[s*856,936,769],19,seal);
    const section=(u,a,b)=>[[-1,-.78],[-.93,-1],[.91,-1],[1,-.83],[1,.76],[.92,1],[-.92,1],[-1,.78]].map(([y,z])=>[s*(897+y*a),972+b*z+5*y,u-12*y]);
    const loops=[[680,64,35],[688,82,44,white],[707,94,50,body],[763,94,50,white],[768,89,46,ink],[765,83,40,seal]]; for(let i=1;i<loops.length;i++){const a=section(...loops[i-1]),b=section(...loops[i]);strip([...a,a[0]].map((v,j)=>[v,b[j%8]]),loops[i][3],P(s*897,972,723),'mirror')}
    poly(section(680,64,35),body,front,'mirror');poly(section(765,83,40),[.32,.407,.47],rear,'mirror');
  });
  mount('quarter',0,'',()=>{
    frame(1765,2652);
    // Six slots ventilate the C-post just aft of the fixed quarterlight.
    const ven=(h,i,d)=>[s*(768-(h-936)*.38+d),h,2692-(h-940)*1.55+i];
    for(let i=0;i<6;i++){
      const h=944+i*12;
      plate([ven(h,0,8),ven(h,173,8),ven(h+8,165,8),ven(h+8,0,8)],black,outside,'post vent');
      plate([ven(h,2,10),ven(h,171,10),ven(h+2,168,11),ven(h+2,1,11)],iron,outside,'post vent');
    }
    // The diagonal colour breaks run across the top of the boxed shoulder.
    const slash=(u,delta,k)=>{
      const list=range(u,u+delta+30);
      const interp=(h,z)=>{const row=list.findIndex(r=>r.u>=z);const b=list[row],a=list[Math.max(row-1,0)];
        return point(b.pts[h].map((x,j)=>mix(a.pts[h][j],x,(z-a.u)/(b.u-a.u||1))),4,2)};
      for(let i=1;i<list.length;i++){
        const u0=list[i-1].u,u1=Math.min(list[i].u,u+delta);
        if(u1<=u0)break;
        const v=(z,r)=>interp(8,z).map((x,k)=>mix(x,interp(9,z)[k],r));
        plate([v(u0,(u0-u)/delta),v(u1,(u1-u)/delta),v(u1,1),v(u0,1)],k,outside,'paint');
      }
    };
    slash(2083,110,red);slash(2589,106,baGrey193);
    for(let j=0;j<3;j++){
      const x=1793+j*62;
      plate([side(x,620,6),side(x+44,620,6),side(x+93,679,6),side(x+49,679,6)],j?blue:red,outside,'mark');
    }
  });
  mount('rocker',0,'',()=>{
    const q=range(429,2083);
    track(q.map(r=>point(r.pts[5])),8,iron,outside,skin,4);
    for(const [from,to] of [[-386,386],[2138,2910]]){
      const arch=range(from,to);
      track(arch.map(r=>point(r.pts[4])),9,dark,outside,skin,1,'lip');
      track(arch.map(r=>point(r.pts[5])),4,body,outside,skin,1,'lip');
      for(const r of arch.filter((_,i)=>i%2===1)){
        const [x,y,u]=point(r.pts[5]);
        cyl([x,y,u],[x+s*4,y,u],4,iron,6,T);
      }
      const v=(x,y,d=0)=>[s*x,y,to+28+(285-y)*.13+d];
      const flap=[v(639,285),v(855,285),v(858,84),v(647,83)];
      plate(flap,dark,rear,'flap');plate(flap.map(q=>[q[0],q[1],q[2]-3]),ink,front,'flap');
      plate([v(652,268,2),v(846,268,2),v(846,253,2),v(652,253,2)],iron,rear,'flap');
    }
  });
 }
 const hood=(x,u,d=0)=>[x,f(u,baHood193)-8*(x/f(u,[[-826,656],[-255,685],[498,709]]))**2+d,u];
 const seams=(lo,hi)=>{
   for(const s of sides){
     track(range(lo,hi).map(r=>mirror(r.pts[14],s)),7,ink,up);
     for(const u of [lo,hi])track(at(u).slice(14).map(q=>mirror(q,s)),6,ink,up);
   }
 };
 mount('bonnet',H,'',()=>{
   seams(-803,478);
   for(const s of sides){
     const line=(x,u,d)=>hood(x*s,u,d);
     for(const [a,b,d,e,k] of [[348,357,1,6,white],[357,368,6,1,[.62,.63,.63]]])
       strip(range(-758,429).map(r=>[line(a+r.u*.031,r.u,d),line(b+r.u*.031,r.u,e)]),k,up,'crease');
     for(let i=0;i<14;i++){
       const x=189+i*17;
       plate([line(x,326,3),line(x+11,326,3),line(x+11,444,3),line(x,444,3)],ink,up,'bonnet vent');
       plate([line(x,326,4),line(x+3,326,5),line(x+3,443,5),line(x,443,4)],iron,up,'bonnet vent');
     }
     const x=s*559,z=-675,h=hood(x,z)[1];
     cyl([x,h-3,z],[x,h+6,z],22,iron,10);
     cyl([x,h+4,z],[x,h+9,z],15,alloy,10);
     cyl([x,h+7,z],[x,h+19,z],5,chrome);
     cyl([x-19,h+14,z-5],[x+19,h+14,z+5],2.4,alloy,6,T);
   }
 });
 mount('boot',R,'',()=>{
   seams(3084,3376);
   // Short boot with a squared bridge aerofoil, turned-under trailing
   // edge and two triangular cheeks. The window is fixed to the roof.
   const profile=[[3113,1093],[3132,1108],[3311,1153],[3430,1181],[3440,1174],[3428,1141],[3318,1129],[3142,1088],[3113,1093]];
   const span=[-686,-646,-341,0,341,646,686];
   const wing=(x,j)=>[x,profile[j][1]-4*(x/686)**2,profile[j][0]-13*(x/686)**2];
   for(let j=1;j<profile.length;j++)strip(span.map(x=>[wing(x,j-1),wing(x,j)]),j===5?iron:body,P(0,1130,3279),'wing');
   for(const s of sides){
     const loop=[[3095,973],[3121,1058],[3143,1099],[3428,1179],[3441,1174],[3409,978],[3371,951]];
     const fin=x=>loop.map(([u,y])=>[s*x,y,u]);
     border(fin,[[647,0],[657,0,body],[679,0,white],[692,0,body]],P(s*667,1056,3281),'endplate');
     for(const x of [647,692])poly(fin(x),white,P(s*667,1056,3281),'cheek');
     box(657*s,973,3215,65,31,215,blue);
   }
   // Finned cooler visible through the opening below the aerofoil.
   box(0,1036,3181,1172,112,38,ink);
   for(let i=0;i<12;i++)rect(0,985+i*9,3202,1154,4.4,alloy,rear);
   for(const x of [-601,-556,-237,237,556,601])box(x,1035,3200,Math.abs(x)>560?32:6,122,12,iron);
 });
 mount('aerial',0,'',()=>{
   cyl([0,1321,1852],[0,1354,1852],15,ink,9);
   cyl([0,1354,1852],[0,1622,1886],2.3,dark,6);
 });
}

// White radial-vent casting. Both levels share the tyre contact radius
// and the metal flange. The outboard face follows the wheel bone.
function baRim193(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-.023,o=pt(-1,0,0),matte=[.341,.36,.39],
   silver=[.863,.86,.825],lip=[.851,.86,.84],coal=[.012,.015,.019],steel=[.132,.14,.16];
 B.end();B.begin('rim',o,false);
 // Outer flange, conical return and inboard plate remain in the road mesh.
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.01,0,a),pt(back-.01,r-.008,a),pt(back-.01,r-.008,d),coal,null,o);
   const layers=[[xf,r],[xf+.005,r-.008,lip],[back+.012,r-.025,silver],[back+.005,.026,matte]];
   for(let i=1;i<layers.length;i++){
     const [x,w]=layers[i-1],[y,v,k]=layers[i];
     B.quad(pt(x,w,a),pt(x,w,d),pt(y,v,d),pt(y,v,a),k,null,o);
   }
 }
 // A narrow vent silhouette survives the road visibility pass.
 for(let j=0;j<15;j++){
   const a=j*2*Math.PI/15,v=(t,w)=>pt(back+.014,w,a+t);
   B.quad(v(-.118,r-.038),v(.118,r-.038),v(.073,.098),v(-.073,.098),coal,null,o);
 }
 B.end();B.begin('rimDetail',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),b=th(j+1);
   const layers=[[xf,r+.014],[xf+.006,r+.008,lip],[xf+.008,r-.003,silver],[xf+.005,r-.01,matte],[xf+.013,r-.019,lip],[xf+.012,r-.036,silver],[xf+.011,.097,silver],[xf+.016,.077,lip],[xf+.018,.035,silver],[xf+.015,.027,steel],[xf+.011,.01,coal]];
   for(let i=1;i<layers.length;i++){
     const [x,w]=layers[i-1],[y,v,k]=layers[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o);
   }
   B.tri(pt(xf+.011,0,0),pt(xf+.011,.01,a),pt(xf+.011,.01,b),steel,null,o);
 }
 const screw=(a,l,x,w,k,n=6)=>{
   const q=Array.from({length:n},(_,i)=>{
     const t=i*2*Math.PI/n,b=l+w*Math.cos(t),y=w*Math.sin(t);
     return pt(back+x,Math.hypot(y,b),a+Math.atan2(y,b));
   });
   for(let i=1;i<n-1;i++)B.tri(q[0],q[i],q[i+1],k,null,o);
 };
 for(let i=0;i<15;i++){
   const a=i*2*Math.PI/15;
   for(const [dx,k,h] of [[0,steel,.014],[.003,coal,.015]]){
     const corner=(u,t)=>pt(xf+h,u,a+t);
     const profile=[[.097+dx,-.051],[.104+dx,-.087],[r-.043-dx,-.132],[r-.034-dx,-.087],[r-.034-dx,.087],[r-.043-dx,.132],[.104+dx,.087],[.097+dx,.051]];
     for(let j=2;j<profile.length;j++)B.tri(corner(...profile[0]),corner(...profile[j-1]),corner(...profile[j]),k,null,o);
   }
   screw(a+.18,.085,.041,.0098,steel,8);
 }
 for(let i=0;i<5;i++){
   const a=(i+.5)*2*Math.PI/5;
   screw(a,.055,.042,.0138,steel,8);
   screw(a,.055,.043,.0105,coal);
   screw(a,.055,.045,.007,matte);
 }
}
