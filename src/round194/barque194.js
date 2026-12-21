// Barque 21T • 1981 Group 4 long-wheelbase coupe. Millimetres from the
// front axle, X left, Y up, U rearwards. The road wheels use the game rig.
function baStyle194(L){
 return {name:'Barque 21T',ba194:true,layout:'Two-door coupe, front-mounted turbo five, four-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.321,.304],len:.48,park:-.058,t:.128},frame:'black',flare:'box',rim:['spokes',15,'#f2f1e9'],rimIn:15,
   livery:{base:'#f3f2ef',band:'#292830',pin:'#c5142b',roof:'#faf9f6',hood:'#f8f6f4'},
   aero:[],mudflaps:false,exhaust:{x:-.224,y:.239,r:.035,tip:.023}};
}
const baArc194=[-386,-363,-336,-303,-255,-196,-128,-65,0,65,128,196,255,303,336,363,386];
const baStations194=[-826,-803,-758,-678,-532,-434,...baArc194,429,478,498,555,571,587,603,710,832,1045,1288,1494,1530,1598,1670,1900,1995,2083,...baArc194.map(u=>u+2524),3011,3048,3084,3170,3280,3376,3399];
const baHood194=[[-826,737],[-803,751],[-758,765],[-678,779],[-532,799],[-255,835],[0,867],[255,895],[478,920],[555,926]];
const baDeck194=[[2950,989],[3014,985],[3084,982],[3170,975],[3280,964],[3376,949],[3399,939]];
// Lower rail station, glass foot U, glass head U/Y, gutter U/Y, half-width,
// plan bow and transverse roof crown. The side glass is sheared independently
// from the box arches for the long door, slanted B post and tapered quarter.
const baCab194=[
 [555,559,572,909,555,926,697,-76,13],
 [571,575,735,1015,704,1025,668,-75,18],
 [587,592,961,1160,945,1187,622,-71,23],
 [603,624,1139,1232,1129,1295,575,-66,26],
 [710,713,1194,1255,1185,1316,580,-43,27],
 [832,834,1260,1266,1255,1328,581,-25,27],
 [1045,1045,1352,1272,1347,1336,581,-9,28],
 [1288,1288,1452,1275,1448,1341,581,-5,29],
 [1494,1494,1557,1277,1550,1344,581,0,29],
 [1530,1530,1593,1277,1593,1344,581,0,29],
 [1598,1598,1652,1277,1652,1344,581,0,29],
 [1670,1670,1728,1277,1728,1343,581,0,29],
 [1900,1900,1884,1276,1884,1342,582,0,29],
 [1995,1995,1950,1276,1951,1341,582,0,29],
 [2083,2083,1994,1275,1995,1340,582,0,29],
 [2138,2138,2012,1275,2013,1339,582,1,29],
 [2161,2161,2020,1275,2022,1339,582,1,29],
 [2188,2188,2030,1275,2032,1339,582,1,29],
 [2221,2221,2040,1275,2042,1338,582,1,29],
 [2269,2269,2054,1275,2056,1337,582,1,29],
 [2328,2328,2068,1275,2070,1336,582,2,29],
 [2396,2396,2082,1275,2084,1335,582,2,29],
 [2459,2459,2094,1274,2096,1334,582,3,29],
 [2524,2524,2102,1273,2104,1332,582,3,29],
 [2589,2571,2108,1272,2110,1328,582,4,29],
 [2652,2616,2130,1264,2131,1323,582,5,29],
 [2720,2702,2155,1250,2154,1310,581,12,29],
 [2779,2766,2183,1236,2176,1294,574,29,27],
 [2827,2820,2461,1131,2453,1179,615,48,22],
 [2860,2861,2767,1003,2773,1065,656,55,16],
 [2887,2896,2927,955,2925,998,687,63,12],
 [2910,2921,2942,953,2953,989,684,50,12]
];

const baGlass194=[1,.919,.716,.391,0];
const baSpan194=[1,.974,.919,.84,.716,.391,0];
const baScreen194=(rear,t,r)=>{
 const m=xeMix165,head=rear?1-t:t;
 const radius=head<.5?(rear?61:47):(rear?66:52);
 const w=rear?m(679,574,head):m(697,575,head);
 const corner=Math.max(0,(head<.5?1-head*2:head*2-1));
 const dx=Math.max(0,1-w*(1-r)/radius);
 // Elliptical roll-off toward the two outside edges. The first and
 // last side stations are pulled inward along the pane, clear of the roof.
 const d=(1-Math.sqrt(1-dx*dx))*radius*.41*corner**14;
 const f=head+(head<.5?1:-1)*d/665;
 const x=r*(w+5.5*4*head*(1-head)-radius*.26*corner**16);
 const bow=rear?m(71,29,f):m(75,66,f);
 const roll=.66*r*r+.34*r**4;
 const q=4*f*(1-f);
 const u=rear?m(2988,2205,f)-bow*roll+9*q:m(480,1063,f)+bow*roll-11*q;
 const h=rear?m(990,1294,f)-m(12,27,f)*r*r+6*q:m(926,1295,f)-m(13,26,f)*r*r+7*q;
 return [x,h,u];
};
const baSlices194=[0,.064,.276,.5,.772,.936,1];
const baSill194=u=>xeLine165(u,[[555,897],[1045,905],[1598,914],[2138,919],[2652,925],[2887,934]]);
function baCanopy194(pts,u){
 const [,foot,head,top,ut,h,x,bow,sag]=baCab194.find(r=>r[0]===u);
 const base=baSill194(u),taper=z=>Math.max(0,z-2140)*.043;
 const edge=787-taper(head)-(top-902)*.414;
 pts[10]=[787-taper(foot),base,foot];
 pts.push([edge,top,head],[edge-1,top+12,head-2],[x+33,h-sag-11,ut]);
 const t=({555:0,571:.27,587:.687,603:1,2779:0,2827:.411,2860:.786,2887:1})[u];
 for(const r of baGlass194){
   pts.push(t==null?[x*r,h-sag*r*r,ut+bow*(1-r*r)]:baScreen194(u>=2779,t,r));
 }
}
function baSide194(u,v){
 const t=u===2652?[0,.019,.055,.111,.182,.242,.324,.795,.921,.974,1]:[0,.045,.137,.26,.826,.95,1],A=v[10],B=v[11];
 return t.map((h,k)=>{
   if(!k)return A;if(k===t.length-1)return B;
   const r=A.map((a,j)=>xeMix165(a,B[j],h));
   // The quarterlight ends in a rounded heel below a raked C pillar.
   r[2]+=u===603?[0,-17,-19,-16,-4,0,0][k]:
     u===2652?[0,24,32,31,29,27,23,7,2,1,0][k]:
     u===1598?[0,7,8,8,7,7,0][k]:u===1670?[0,-4,-7,-8,-7,-3,0][k]:0;
   r[0]+=11*h*(1-h);return r;
 });
}

const baGrey194=[.293,.288,.319];
function baHull194({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,920,478),a:[-1,0,0]},latch:p(0,751,-803),stay:1.13,max:1.41,z0:a-.478,zEnd:a+.803});
 Object.assign(R,{id:'boot',kind:'boot',hatch:false,hinge:{p:p(0,982,3084),a:[1,0,0]},latch:p(0,949,3376),stay:1.22,max:1.49,z0:a-3.084,zEnd:a-3.376});
 for(const d of doors)Object.assign(d,{zF:a-.478,zR:a-1.670,hinge:{p:p(793*d.sd,596,478),a:[0,-d.sd,0]},latch:p(802*d.sd,782,1658)});
 const rows=D.baRows=baStations194.map(u=>{
   const fore=u<478,v=Math.abs(fore?u:u-2524),wheel=v<=386;
   const floor=f(u,[[-826,313],[-678,229],[-336,180],[2524,180],[2910,232],[3280,284],[3399,313]]);
   const wall=f(u,[[-826,361],[386,361],[478,549],[2083,549],[2138,505],[2910,505],[3399,548]]);
   const bottom=f(u,[[-826,368],[-532,296],[-386,258],[429,241],[2083,241],[2138,268],[2910,273],[3280,311],[3399,328]]);
   const low=wheel?Math.max(bottom,f(v,fore?
     [[0,719],[65,721],[128,709],[196,681],[255,636],[303,557],[336,484],[363,401],[386,258]]:
     [[0,677],[65,671],[128,653],[196,624],[255,587],[303,527],[336,468],[363,402],[386,273]])):bottom;
   const r=fore?339:330,tunnel=wheel?Math.max(low+9,v<r?Math.ceil(427+Math.sqrt(r*r-v*v)):0):0;
   const end=f(u,[[-826,776],[-758,784],[-434,796],[478,805],[1670,806],[2524,806],[2910,803],[3280,796],[3399,784]]);
   const belt=f(u,[[-826,700],[-758,736],[-434,786],[0,837],[478,870],[1670,893],[2524,905],[2910,909],[3280,910],[3399,901]]);
   // The pressed wings have straight, level sides and a swept top break.
   // Only the return into the tub follows a circular profile.
   const flare=f(u,[[-826,0],[-758,7],[-678,19],[-532,51],[-386,67],[-196,67],[0,66],[196,64],[336,57],[386,49],[429,27],[478,0],[1670,0],[1900,16],[2083,47],[2269,61],[2524,62],[2910,62],[3084,57],[3280,34],[3399,17]]);
   const w= wheel&&v<=255?866.5:Math.min(866.5,end+flare),toe=wheel?w:w-24;
   // Flat upper return over the rounded opening, with a crisp ridge in
   // the vertical panel. The raised inner tub rolls down inside the lip.
   const peak=Math.max(tunnel+7,low+18,f(u,[[-826,597],[-758,645],[-678,678],[-532,704],[-386,722],[-196,743],[0,760],[196,760],[303,755],[386,747],[478,735],[1670,765],[1995,768],[2138,775],[2524,778],[2910,780],[3170,781],[3399,782]]));
   const land=Math.min(belt-9,peak+Math.min(31,flare*.30+8));
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[wheel?toe-(fore?2:2.2):toe-15,wheel?tunnel:bottom+5],[toe,low],[wheel?w:toe+10,low+13],
    [wheel?w-(fore?.36:.24):w-4,wheel?Math.max(tunnel+4,m(low+13,peak,.65)):Math.max(302,bottom+34)],[w-1.8,peak],[end,land],[end-10,belt],[end-18,belt+15]].map(([x,y])=>[x,y,u]);
   if(u<555||u>2910){
     const nose=u<555,deck=f(u,nose?baHood194:baDeck194),edgeX=f(u,nose?[[-826,656],[-255,685],[498,709]]:[[2950,697],[3399,644]]);
     pts.push(pts[10],[edgeX+38,deck-17,u],[edgeX+9,deck-10,u]);
     for(const t of [1,.826,.507,.27,0])pts.push([edgeX*t,deck-8*t*t,u]);
     if(u===-826||u===3399)for(const q of new Set(pts))q[2]+=(nose?1:-1)*(Math.max(q[0]-592,0)*.093+Math.max(538-q[1],0)*.064);
   }else baCanopy194(pts,u);
   const step=[end-1.1,land+Math.min(6,(belt-land)*.42),u];
   const pane=u>=555&&u<=2910?baSide194(u,pts):[pts[10]];
   const ledge=[w-1.8,peak+Math.min(6,(land-peak)*.41),u];
   const swage=[];
   // A shallow longitudinal pressing passes through the door at handle
   // height minus 235 mm. Taper its rise away above each wheel.
   const y=563+u*.005;
   if(y>pts[6][1]+6&&y<peak-10){
    const x=m(pts[6][0],pts[7][0],(y-pts[6][1])/(peak-pts[6][1]));
    swage.push([x,y-6,u],[Math.min(x+(wheel?0:3.8),866.5),y+2,u],[x-.5,y+9,u]);
   }
   return {u,pts,arch:wheel,pane,step,ledge,swage};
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
     const curved=[603,1598,1670,2652].includes(row.u);
     const window=curved?line:line.length>1?[v[10],v[11]]:line;
     return {6:[v[6],...row.swage.map(map),v[7]],7:[v[7],map(row.ledge),v[8]],8:[v[8],map(row.step),v[9]],10:window};
   });
   for(const back of [false,true]){
     const [a,b,c,d]=(back?[2779,2827,2860,2887]:[555,571,587,603]).map(u=>rows.findIndex(r=>r.u===u));
     const grid=baSlices194.map(t=>baSpan194.map(r=>map(baScreen194(back,t,r))));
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
     if(u>478&&u<1670&&j>=6&&j<=9||u>603&&u<1670&&j===10)n=door;
     if(j>=14&&u>-803&&u<478)n=H.n;
     if(j>=14&&u>3084&&u<3376)n=R.n;
     const wind=u>555&&u<603||u>2779&&u<2887;
     if(j>=13&&wind)continue;
     if(j===10&&(u>603&&u<1598||u>1670&&u<2652)){s=G;k=C.white}
     if(j===11&&u>603&&u<2652)k=xeInk165;
     if(j===10&&u>1598&&u<1670){n=door;k=xeInk165}
     if(j>=10&&j<=13&&(u>555&&u<603||u>2652))k=C.band;
     if(j>=14&&u>2887)k=C.band;
     if(j===11&&u>603&&u<1670)n=door;
     if(j===5&&u>429&&u<2083)k=[.66,.671,.65];
     if(j>=12&&u>=710&&u<=2589)k=C.roof;
     if(j>=12&&j<=13&&u>2589&&u<=2779)k=C.pin;
     if(j>=7&&j<=13&&u<478)k=u<-363?C.pin:u<255?baGrey194:C.band;
     if(j>=7&&j<=9&&u>1670&&u<2779)k=u<1900?C.pin:u<2396?baGrey194:C.band;
     if(j>=7&&j<=9&&u>=2779)k=C.band;
     if(n===H.n)k=j<=15?(u<-363?C.pin:u<255?baGrey194:C.band):C.hood;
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
       const col=j===6&&t===3&&a.length>2?[.68,.693,.71]:k;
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
function baParts194(c,panels,num){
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
   // Only cap the two outboard ends. Both halves share the centre line.
   for(const q of [outline.at(-1)]){
     B.begin('bumper',ref,false);
     const hub=P(...v(q,[(section[0][0]+section.at(-3)[0])*.5,-4]));
     for(let j=1;j<section.length;j++)B.tri(hub,P(...v(q,section[j-1])),P(...v(q,section[j])),body);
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

 // Early single reflector inserts, deeper black adjuster pockets, a narrow
 // rolled upper edge and separate rubber seal around each prismatic lens.
 const headProfile=[[583,577],[729,577],[735,578],[740,583],[741,589],[739,672],[736,679],[730,682],[585,682],[578,680],[574,675],[573,669],[573,587],[576,581]];
 const tailProfile=[[632,559],[774,559],[788,561],[793,568],[792,634],[787,672],[773,735],[753,788],[747,796],[630,796],[623,789],[618,685],[616,573],[619,563]];
 mount('headlamps',0,'',()=>{
   box(0,627,-831,1510,183,25,black);
   // The grille face rolls forward at the middle and the upper edge.
   const rails=[-556,-441,-292,-132,0,132,292,441,556];
   const blade=(x,h,g)=>[x,h,-860+12*(x/556)**2+(h-625)*.024-g];
   for(let j=0;j<11;j++){
     const y=546+15.5*j;
     strip(rails.map(x=>[blade(x,y,-5),blade(x,y+6,0)]),grille,front,'grille');
     strip(rails.map(x=>[blade(x,y+6,0),blade(x,y+8,1)]),j%2?iron:alloy,front,'grille lip');
   }
   for(const s of sides){
     for(const x of [126,288,441,542])box(x*s,625,-846,5,171,9,rib);
     const shell=(dx,g)=>[[566,553],[751,553],[764,562],[765,571],[763,690],[756,701],[568,701],[559,693],[559,562]].map(([x,y])=>[s*(x+(x-661)*dx*.009),y+(y-627)*dx*.012,-856+.10*(x-647)-g]);
     border(shell,[[6,-48],[8,-12,seal],[7,1,ink],[5,4,grille],[1,3,black],[0,-14,ink]],P(s*660,626,-797),'headlamp frame');
     poly(shell(2,-16),black,front,'head pocket');
     for(const y of [538,716]){
       strip([0,332,552,673,758,773].map(x=>[[s*x,y-5,-865+23*(x/780)**2],[s*x,y+6,-866+23*(x/780)**2]]),grille,front,'mask');
     }
     // Wrap the dark end cap back into the outer wing.
     const outline=[[748,-849],[765,-845],[777,-835],[782,-824],[784,-786]];
     strip(outline.map(([x,u])=>[[s*x,537,u],[s*x,708,u]]),ink,P(s*690,630,-753),'corner');
     const lens=optical(s,'head',657,629.5,-860,headProfile,[573,593,653,721,741],[577,602,653,682],
       (x,y)=>-3.5*((x-657)/84)**2-.094*(x-657)-2.7*((y-629.5)/53)**2-.025*(y-629.5),[['caH4','head',0,1,0,1]],.066);
     lamps.at(-1).cellTints={caH4:[1.47,1.53,1.51]};
     border(lens,[[15,-25],[14,-4,black],[11,-1,rib],[9,-3,ink],[6,-4,iron],[4,0,silver],[1,1,chrome],[0,0,rib]],P(s*657,630,-800));
     for(const x of [563,752])for(const y of [565,691]){
       const u=-860+.094*(x-657);
       cyl([s*x,y,u+7],[s*x,y,u],3.3,alloy,6,T);
     }
     // The horizontal ribs below each light remain part of the lamp mask.
     for(const y of [546,552])rect(s*658,y,-856,179,3.5,rib);
   }
   // Four interlaced hoops centred on the narrow horizontal slats.
   for(let i=0;i<4;i++){
     const x=(i-1.5)*56,u=-868-(i%2)*1.3;
     ring(x,628,u,34,[[0,0],[2,-1,silver],[7,0,chrome],[8,4,iron]],24,front);
   }
 });
 mount('bumperF',0,'bumperF',()=>{
   const rail=[[0,-839,0,-1],[462,-839,0,-1],[612,-836,0,-1],[715,-828,.12,-.98],[755,-816,.42,-.91],[781,-794,.58,-.76],[798,-757,.58,-.41],[810,-692,.49,0],[829,-550,.415,0],[840,-437,.33,0]];
   for(const s of sides){
     bumper(s,rail,[[529,-18],[534,36,iron],[527,60,white],[515,63,white],[504,62,white],[399,54,body],[391,47,body],[383,-17,iron],[529,-18,body]],[0,.457,1.83]);
     bumper(s,rail,[[399,-24],[398,48,body],[373,49,white],[323,44,body],[281,37,body],[251,55,body],[234,69,white],[218,69,white],[215,18,seal],[221,-26,seal],[399,-24,body]],[0,.31,1.81]);
     // Two central radiator apertures and the paired horizontal brake ducts.
     const slot=(x,y,w,h,u,k,bow)=>{
       const at=(x,y,j)=>[s*x,y,u+bow*Math.max(x-593,0)-j];
       const shape=(r,d)=>[[x-w/2+3,y-h/2],[x+w/2-5,y-h/2],[x+w/2,y-h/2+4],[x+w/2,y+h/2-5],[x+w/2-4,y+h/2],[x-w/2+4,y+h/2],[x-w/2,y+h/2-4],[x-w/2,y-h/2+4]].map(([a,b])=>at(a+Math.sign(a-x)*r,b+Math.sign(b-y)*r,d));
       poly(shape(0,2),k,front,'duct');
       border(shape,[[0,2],[2,4,dark],[5,4,body],[7,-3,body]],front,'duct lip');
     };
     slot(268,456,485,59,-904,black,0);
     for(let i=0;i<6;i++)rect(266*s,432+9.5*i,-908,481,3,rib);
     slot(272,389,492,30,-897,black,0);
     for(const y of [279,333]){
       slot(274,y,508,24,-891,black,0);slot(668,y,126,22,-891,black,.125);
       rect(274*s,y+6,-894,499,2,grille);
     }
     slot(683,451,122,93,-904,seal,.116);
     const v=(x,y,d)=>[s*x,y,-906.8+.117*(x-593)-d];
     const lens=[[628,411],[723,412],[734,419],[743,443],[744,489],[740,495],[632,495],[626,488]];
     poly(lens.map(([x,y])=>v(x,y,1)),[.61,.126,.004],front);
     for(let i=0;i<22;i++){
       const x=631+4.67*i;
       plate([v(x,418,1.3),v(x+2.6,418,1.3),v(x+2.6,494,1.3),v(x,494,1.3)],i%3?[.69,.152,.004]:amber,front);
     }
     for(const x of [630,734])cyl(v(x,459,-8),v(x,459,2),3.2,chrome,6,T);
     if(s===1)ring(s*552,364,-898,21,[[0,0],[8,0,red],[9,8,red]],12,front);
   }
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   cyl([-536,388,-943],[536,388,-943],9,iron,10);
   for(const s of sides){
     cyl([s*399,382,-872],[s*401,390,-943],12,seal);
     cyl([s*398,389,-943],[s*356,601,-939],9,iron);
     // The pair over the grille sits above four closely spaced lower lamps.
     for(const [dx,y,u,r] of [[356,625,-1003,105],[483,403,-1032,102],[236,403,-1032,102]]){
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
   const rail=[[0,3404,0,1,282],[402,3404,0,1,282],[423,3404,0,1,274],[436,3404,0,1,238],[650,3400,.042,1,237],[760,3395,.14,.98,235],[789,3376,.31,.76,247],[797,3345,.41,.54,249],[809,3280,.42,.06,254],[824,3120,.39,0,265],[837,2971,.29,0,271]];
   for(const s of sides){
     const section=([x,u,a,b,l])=>[[495,-23],[495,46],[485,87],[475,92],[390,92],[380,84],[376,65],[l+31,29],[l+11,41],[l,47],[l,-36],[489,-23]].map(([y,d])=>[s*(x+a*d),y,u+b*d]);
     const layers=rail.map(section);
     for(let j=1;j<layers[0].length;j++)
       strip(layers.map(row=>[row[j-1],row[j]]),j>=10?seal:j===6?[.62,.63,.64]:body,j===7?rear:[0,.392,-2.39],'bumper');
     const cap=layers.at(-1);for(let j=1;j<cap.length;j++)poly([[s*845,394,2971],cap[j-1],cap[j]],body,outside,'bumper end');
     rect(s*676,435,3495,134,42,ink,rear);rect(s*676,435,3496,124,31,[.41,.004,.009],rear);
     for(let j=-5;j<=5;j++)rect(s*676+10*j,435,3496,3,27,[.69,.012,.008],rear);
   }
 });

 mount('rearLights',0,'',()=>{
   // Tapered black upper mask and ribbed garnish below the licence panel.
   // The outer lamp shells turn onto each wing under the rear shoulder.
   box(0,709,3405,1502,392,22,body);
   box(0,786,3418,1246,268,14,black);
   rect(0,606,3427,1251,102,[.168,.002,.004],rear);
   rect(0,606,3428,1240,92,[.332,.004,.008],rear);
   for(let j=-43;j<=43;j++)rect(j*14.2,606,3429,2.4,88,[.205,.001,.003],rear);
   for(const y of [565,647])rect(0,y,3430,1240,2.7,[.52,.007,.012],rear);
   for(const s of sides){
     const profile=[[0,3428,927],[622,3428,925],[724,3422,921],[758,3412,917],[779,3394,911],[786,3378,904]];
     strip(profile.map(([x,z,h])=>[[s*x,798,z],[s*x,h,z-9]]),blue,P(s*425,807,3133),'upper fascia');
     strip(profile.map(([x,z,h])=>[[s*x,h,z-9],[s*x,h+11,3383]]),blue,P(s*425,807,3133),'upper corner');
     box(688*s,861,3408,145,96,23,blue);
     for(let j=0;j<17;j++)rect(452*s,662+j*8.1,3427,334,4.1,grille,rear);
     const bend=(x,y)=>-2*((y-672)/116)**2-.015*(y-560)-.032*Math.max(0,y-676)-.05*(x-668)-.0035*Math.max(0,x-714)**2;
     const lens=optical(s,'tail',704.5,677.5,3443,tailProfile,[616,639,708,757,793],[559,613,663,710,755,796],bend,
       [['tred','tail',0,.506,0,.44],['tred','stop',.506,1,0,.44],
        ['tamb','none',0,.183,.445,.646],['rev','rev',.183,.697,.445,.646],['tamb','none',.697,1,.445,.646],['tamb','none',0,1,.646,1]],.04);
     const unit=lamps.at(-1);
     unit.cellTints={rev:[1.73,1.75,1.68],tred:[1.46,.39,.35],tamb:[1.36,1.05,.54]};
     // Keep the brake and running circuits in one uninterrupted lower lens.
     unit.facets=unit.cells.map(([,kind,x0,x1,y0,y1],index)=>{
       const a=(x0-.5)*.177,b=(x1-.5)*.177,c=(y0-.5)*.237,d=(y1-.5)*.237;
       const uv=index<2?[-.0885*s,.0885*s,c,d]:[a*s,b*s,c,d];
       return {index,poly:clipConvex([[a*s,c],[b*s,c],[b*s,d],[a*s,d]],unit.poly),uv,bulb:[s*(a+b)/2,(c+d)/2,.04]};
     });
     poly(lens(7,-20),black,rear,'tail bucket');
     border(lens,[[10,-46],[10,-10,black],[9,-4,rib],[6,-2,iron],[4,0,seal],[0,0,ink]],P(s*707,675,3323));
     const corner=[[564,783],[594,790],[664,785],[714,775],[762,759],[795,743]];
     const cheek=(h,x,k)=>[s*(x+4+k*6),h,3440+bend(x,h)-k*54];
     for(let j=1;j<corner.length;j++){
       const a=corner[j-1],b=corner[j];
       strip([0,.33,1].map(t=>[cheek(...a,t),cheek(...b,t)]),j<=2?[.269,.001,.003]:[.55,.104,.001],P(s*650,677,3234),'side lens');
     }
     rect(s*618,526,3418,5,60,ink,rear);
     box(s*504,525,3421,23,59,18,ink);box(s*504,526,3433,15,36,9,alloy);
     for(const y of [506,547])cyl([s*504,y,3430],[s*504,y,3439],3.8,silver,6,T);
   }
   rect(0,728,3430,557,141,grille,rear);
   rect(0,728,3432,482,118,ink,rear);rect(0,728,3433,474,110,white,rear);
   tag('81  046',0,728,3435,-1,13,ink);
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
      track(w,lo===1670?16:19,ink,outside,sideN,5,'seal');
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
      for(const t of [0,1])sealLine(baSpan194.map(r=>point(baScreen194(back,t,r))));
      sealLine(baSlices194.map(t=>point(baScreen194(back,t,1))));
      if(!back){
        // Follow the glass triangles, including the curve into the A post.
        const row=t=>baSpan194.map(r=>baScreen194(false,t,r)),lo=row(.772),hi=row(.936),top=row(1);
        const v=(i,t)=>point((t<=1?lo:hi)[i].map((x,j)=>mix(x,(t<=1?hi:top)[i][j],t<=1?t:t-1)+n[j]*5));
        for(const [a,b,k] of [[.01,.068,red],[.068,1,blue],[1,1.68,blue]]){
          strip(baSpan194.map((_,i)=>[v(i,a),v(i,b)]),k,front,'visor');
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
    frame(603,1598);
    const b=rows.find(r=>r.u===1598).pane;
    strip(b.map((v,j)=>[point(v,5),point(rows.find(r=>r.u===1670).pane[j],5)]),body,outside,'post');
    track(rows.find(r=>r.u===1670).pane.map(v=>point(v)),7,ink,outside,sideN,8);
    for(const u of [478,1670]){
      const r=rows.find(v=>v.u===u),q=r.pts;
      track([q[6],...r.swage,q[7],r.ledge,q[8],r.step,q[9],q[10]].map(v=>point(v)),6,dark,outside,skin,4);
    }
    for(const j of [6,9])track(range(478,1670).map(r=>point(r.pts[j])),5,ink,outside,skin,4);
    const decal=(u,v,y,z,k,d)=>strip([y,...[559,570,579,732,759,783].filter(h=>h>y&&h<z),z].map(h=>[side(u-64,h,d+2),side(v-64,h,d+2)]),k,outside,'door paint');
    decal(820,1432,324,849,iron,5);
    decal(825,1427,329,844,white,7);
    decal(825,1427,785,844,blue,8);
    for(let i=0;i<3;i++)decal(855+i*42,890+i*42,794,836,[red,baGrey194,body][i],10);
    decal(1001,1400,806,822,silver,10);
    const stroke=(a,b,y,z)=>decal(1127+s*a,1127+s*b,y,z,ink,13);
    stroke(-85,-32,365,750);stroke(-215,-8,473,526);
    strip([[-192,525],[-110,750]].map(([x,y])=>[side(1063+s*(x-26),y,17),side(1063+s*(x+26),y,17)]),ink,outside);
    for(const y of [365,531,697])stroke(28,198,y,y+53);
    stroke(146,198,418,531);stroke(28,80,418,697);
    // Inset pull with a raised blade and a separate key cylinder.
    const pull=(u,y,d)=>side(u,y,d);
    const well=[[1385,802],[1395,792],[1428,792],[1445,778],[1521,778],[1539,791],[1570,791],[1583,801],[1583,816],[1572,823],[1395,823],[1385,815]];
    const mid=pull(1487,813,7);
    for(let j=0;j<well.length;j++)poly([mid,pull(...well[j],7),pull(...well[(j+1)%well.length],7)],ink,outside,'handle well');
    plate([pull(1396,808,13),pull(1556,808,13),pull(1552,819,11),pull(1401,819,11)],grille,outside,'handle');
    plate([pull(1403,819,12),pull(1551,819,12),pull(1551,822,9),pull(1403,822,9)],iron,outside,'handle');
    cyl(pull(1569,805,5),pull(1569,805,14),10,chrome,10);
    cyl(pull(1569,805,14),pull(1569,805,17),5,dark,6,T);
    // Black triangular mirror mounting shoe on the leading window frame.
    poly([[791,898,597],[788,897,808],[753,983,803],[758,970,732]].map(q=>mirror(q,s)),ink,outside,'mirror foot');
    const rail=range(603,1670);
    track(rail.map(r=>point(r.pts[10])),12,ink,outside,sideN,6);
    track(rail.map(r=>point(r.pts[10])),3,silver,outside,sideN,9);
    // The colour flash wraps from the front wing into the upper door.
    const wedge=(u,h,k)=>side(u,h,k);
    for(const [a,b,k] of [[478,841,blue],[841,933,baGrey194]]){
      const band=[0,.24,.56,1].map(t=>{
        const h=746+123*t;
        return [wedge(a===478?a:a+t*108,h,6),wedge(b+t*108,h,6)];
      });
      strip(band,k,outside,'waist');
    }
    // Sliding clear panel and aluminium runners on each competition door.
    const v=(u,y,d=0)=>[s*(787-.414*(y-902)+d),y,u];
    for(const y of [982,1169]){
      plate([v(1060,y,11),v(1518,y,11),v(1518,y+10,11),v(1060,y+10,11)],iron,outside,'rail');
      plate([v(1060,y+4,12),v(1518,y+4,12),v(1518,y+8,12),v(1060,y+8,12)],alloy,outside,'rail');
    }
    for(const u of [1064,1261,1514])track([v(u,984,10),v(u,1170,10)],6,iron,outside,sideN,4);
    track([v(1266,1051,13),v(1266,1110,13)],12,dark,outside,sideN,5);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
    box(s*787,906,755,54,45,70,ink);
    cyl([s*794,908,755],[s*832,934,755],19,seal);
    const section=(u,a,b)=>[[-1,-.78],[-.93,-1],[.91,-1],[1,-.83],[1,.76],[.92,1],[-.92,1],[-1,.78]].map(([y,z])=>[s*(874+y*a),966+b*z+5*y,u-12*y]);
    const loops=[[680,64,35],[688,82,44,white],[709,91,49,body],[763,91,49,white],[768,89,46,ink],[765,83,40,seal]]; for(let i=1;i<loops.length;i++){const a=section(...loops[i-1]),b=section(...loops[i]);strip([...a,a[0]].map((v,j)=>[v,b[j%8]]),loops[i][3],P(s*874,966,723),'mirror')}
    poly(section(680,64,35),body,front,'mirror');poly(section(765,83,40),[.32,.407,.47],rear,'mirror');
  });
  mount('quarter',0,'',()=>{
    frame(1670,2652);
    const vent=(i,h,d)=>[s*(765-(h-926)*.42-.022*i+d),h,2690-(h-939)*1.55+i];
    plate([vent(0,934,9),vent(181,934,9),vent(167,995,9),vent(0,995,9)],ink,outside,'extractor');
    for(let j=0;j<5;j++){
      const h=936+j*11;
      plate([vent(4,h,11),vent(174,h,11),vent(172,h+7,11),vent(4,h+7,11)],black,outside,'post vent');
      plate([vent(4,h,12),vent(172,h,12),vent(171,h+2,14),vent(5,h+2,14)],iron,outside,'post vent');
    }
    // Colour boundaries projected diagonally over each triangular face.
    const flash=(u,z,k)=>{
      const q=range(u,z);
      for(let i=1;i<q.length;i++){
        const a=q[i-1],b=q[i],t=(a.u-u)/(z-u),v=(b.u-u)/(z-u);
        const pt=(r,h)=>point(r.pts[8].map((x,j)=>mix(x,r.pts[9][j],h)),4,1);
        const loop=[pt(a,t),pt(b,v),pt(b,1),pt(a,1)];
        poly(v===1?[loop[0],loop[1],loop[3]]:loop,k,outside,'waist flash');
      }
    };
    flash(1900,2083,red);flash(2396,2524,baGrey194);
    for(const h of [.13,.88]){
      const a=at(1670)[10],b=at(1670)[11],q=point(a.map((x,i)=>mix(x,b[i],h)),6);
      cyl(q,[q[0]+s*4,q[1],q[2]],6,iron,6,T);
    }
    for(let j=0;j<3;j++){
      const x=1704+j*62;
      plate([side(x,620,6),side(x+44,620,6),side(x+93,679,6),side(x+49,679,6)],j?blue:red,outside,'mark');
    }
  });
  mount('rocker',0,'',()=>{
    const q=range(429,2083);
    track(q.map(r=>point(r.pts[5])),8,iron,outside,skin,4);
    for(const [lo,hi] of [[-758,-336],[2860,3376]]){
      track(range(lo,hi).filter(r=>r.swage.length).map(r=>point(r.swage[1],4)),5,iron,outside,skin,2);
    }
    for(const u of [502,1634]){
      plate([[799,282,u-17],[799,282,u+17],[799,249,u+1],[799,249,u-1]].map(v=>mirror(v,s)),ink,outside,'jacking mark');
    }
    for(const [from,to] of [[-386,386],[2138,2910]]){
      const arch=range(from,to);
      track(arch.map(r=>point(r.pts[4])),9,dark,outside,skin,1,'lip');
      track(arch.map(r=>point(r.pts[5])),4,body,outside,skin,1,'lip');
      for(const r of arch.filter((_,i)=>i%2===1)){
        const [x,y,u]=point(r.pts[5]);
        cyl([x,y,u],[x+s*4,y,u],4,iron,6,T);
      }
      const v=(x,y,d=0)=>[s*x,y,to+28+(285-y)*.23+d];
      const flap=[v(639,285),v(855,285),v(858,84),v(647,83)];
      plate(flap,[.245,.014,.022],rear,'flap');plate(flap.map(q=>[q[0],q[1],q[2]-3]),ink,front,'flap');
      plate([v(652,268,2),v(846,268,2),v(846,253,2),v(652,253,2)],iron,rear,'flap');
    }
  });
 }
 const hood=(x,u,d=0)=>[x,f(u,baHood194)-8*(x/f(u,[[-826,656],[-255,685],[498,709]]))**2+d,u];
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
   // Curved upper corners join a thin transverse blade to cast end supports.
   const profile=[[3110,1100],[3124,1110],[3217,1141],[3395,1179],[3425,1183],[3434,1177],[3429,1146],[3412,1139],[3287,1121],[3131,1094],[3110,1100]];
   const span=[-662,-639,-598,-346,0,346,598,639,662];
   const wing=(x,j)=>[x,profile[j][1]-5*(x/662)**2-11*(x/662)**18,profile[j][0]-11*(x/662)**2];
   for(let j=1;j<profile.length;j++)strip(span.map(x=>[wing(x,j-1),wing(x,j)]),j===8?iron:body,P(0,1142,3292),'wing');
   for(const s of sides){
     const loop=[[3098,978],[3110,1067],[3122,1091],[3289,1143],[3401,1172],[3422,1167],[3424,1150],[3389,965],[3352,952]];
     const fin=x=>loop.map(([u,y])=>[s*x,y,u]);
     border(fin,[[618,0],[624,0,body],[650,0,white],[667,0,body]],P(s*645,1051,3305),'endplate');
     for(const x of [618,667])poly(fin(x),white,P(s*645,1056,3281),'cheek');
     const root=[[576,1153],[594,1148],[606,1140],[613,1124],[618,1096],[625,1096],[625,1161],[577,1162]];
     for(let i=1;i<root.length-1;i++)poly([root.at(-2),root[(i+6)%8],root[(i+7)%8]].map(([x,y])=>[s*x,y-17,3415]),body,rear,'wing fillet');
     box(636*s,969,3227,74,35,219,blue);
     cyl([594*s,979,3220],[593*s,1127,3220],10,alloy);
     cyl([594*s,1114,3220],[572*s,1127,3220],12,dark);
   }
   // Exposed cooling matrix, end tanks and mounting rails.
   box(0,1040,3181,1132,153,38,ink);
   for(let i=0;i<13;i++){
     rect(0,981+i*10.5,3202,1102,5.7,alloy,rear);
     rect(0,983+i*10.5,3203,1099,1.9,silver,rear);
   }
   for(const x of [-567,-540,0,540,567])box(x,1045,3203,Math.abs(x)>560?29:5,142,13,iron);
   for(const y of [973,1117])box(0,y,3206,1146,9,12,silver);
 });
 mount('aerial',0,'',()=>{
   cyl([0,1321,1852],[0,1354,1852],15,ink,9);
   cyl([0,1354,1852],[0,1835,1894],2.3,dark,6);
 });
}

// White radial-vent casting. Both levels share the tyre contact radius
// and the metal flange. The outboard face follows the wheel bone.
function baRim194(B,pt,xf,r,th,N,half,C,rear){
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
// Tread and a rolled shoulder. The section width occurs on the sidewall,
// below the crown. Keep the existing tyre radius, width and rim seat.
function baTyre194(B,pt,R,r,half,inset,N,th,C){
 const a=half*.805;
 for(let j=0;j<N;j++){
  const u=th(j),v=th(j+1);
  B.quad(pt(-a,R,u),pt(a,R,u),pt(a,R,v),pt(-a,R,v),C.rubber);
  for(const s of [-1,1]){
   const line=[[a,R],[half*.947,R-.017],[half,R-.059],[half-inset,r]];
   for(let k=1;k<line.length;k++){
    const [x,y]=line[k-1],[h,g]=line[k];
    B.quad(pt(s*x,y,u),pt(s*h,g,u),pt(s*h,g,v),pt(s*x,y,v),k===2?[.022,.022,.025]:C.rubber,null,pt(-s,0,0));
   }
  }
 }
}
