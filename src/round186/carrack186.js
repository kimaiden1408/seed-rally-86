// Carrack 24 • Build 186. X left, Y up and U aft of the front axle, in mm.
// FIA 666 fixes the wheelbase and overall length. The rally extensions
// project beyond the narrower production shell at both axle stations.
function caStyle186(L){
 return {name:'Carrack 24',ca186:true,layout:'Two-door saloon, front-mounted twin-cam four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.332,.299],len:.475,park:-.058,t:.119},frame:'black',flare:'box',rim:['spokes',5,'#edece2'],rimIn:15,
   livery:{base:'#f7f7ef',band:'#152e62',pin:'#cf1b26',roof:'#f7f7ef',hood:'#f7f7ef'},
   aero:[],mudflaps:false,exhaust:{x:-.39,y:.308,r:.034,tip:.022}};
}
const caArc186=[[-386,268],[-363,395],[-336,520],[-303,612],[-255,674],[-196,707],[-128,724],[-65,732],[0,735],[65,732],[128,724],[196,707],[255,674],[303,612],[336,520],[363,395],[386,268]];
const caStations186=[[-640,0],[-622,0],[-578,0],[-524,0],[-440,0],...caArc186,
 [443,0],[538,0],[566,0],[635,0],[659,0],[677,0],[700,0],[776,0],[923,0],[1064,0],[1288,0],[1515,0],[1640,0],[1748,0],[1818,0],[1900,0],[2034,0],[2095,0],
 ...caArc186.map(([u,y])=>[u+2518,y]),[2954,0],[3006,0],[3156,0],[3316,0],[3414,0],[3464,0],[3490,0],[3510,0]];
const caHood186=[[-640,795],[-622,802],[-578,815],[-524,828],[-440,842],[-255,861],[0,882],[255,899],[538,917],[566,918],[635,921]];
const caDeck186=[[2881,921],[2904,918],[2954,916],[3156,895],[3316,881],[3464,870],[3490,864],[3510,839]];
// Lower station, foot of side glass, head U/Y, roof U/Y, screen
// half-width, bow and transverse curvature. The roof and pillar contours
// are independent of the wheel arch spacing below the window line.
const caCab186=[
 [635,655,674,901,667,926,715,-48,13],
 [659,674,844,1026,803,1046,680,-51,17],
 [677,701,1050,1174,1008,1213,632,-56,21],
 [700,746,1196,1244,1161,1315,598,-59,27],
 [776,804,1240,1260,1210,1333,588,-38,30],
 [923,924,1320,1273,1305,1348,583,-18,32],
 [1064,1064,1414,1279,1406,1353,581,-5,33],
 [1288,1288,1523,1281,1517,1358,579,0,34],
 [1515,1515,1632,1283,1631,1360,579,0,34],
 [1640,1640,1717,1283,1716,1359,579,0,34],
 [1748,1748,1804,1281,1804,1357,579,0,34],
 [1818,1818,1875,1280,1875,1355,579,0,34],
 [1900,1900,1912,1279,1912,1354,579,0,34],
 [2034,2034,1950,1278,1950,1352,579,0,34],
 [2095,2095,1971,1277,1971,1351,579,1,34],
 [2132,2132,1983,1276,1984,1350,579,1,34],
 [2155,2155,1993,1276,1994,1349,579,1,34],
 [2182,2182,2005,1275,2006,1348,579,2,34],
 [2215,2215,2016,1275,2018,1347,579,2,34],
 [2263,2263,2033,1274,2035,1346,579,2,34],
 [2322,2295,2052,1273,2054,1344,579,2,34],
 [2390,2320,2066,1268,2076,1343,579,3,33],
 [2453,2341,2081,1259,2098,1340,580,5,33],
 [2518,2367,2110,1248,2127,1337,581,8,33],
 [2583,2578,2161,1226,2159,1330,583,12,32],
 [2646,2638,2183,1208,2187,1321,588,27,30],
 [2714,2696,2218,1184,2210,1307,579,43,36],
 [2773,2740,2436,1056,2443,1152,638,59,25],
 [2821,2782,2644,943,2641,1012,684,62,19],
 [2854,2810,2787,909,2774,935,707,54,15]
];
// The screen follows a convex section in plan and a shallow transverse
// crown. The edge rounds into the header and scuttle on the same surface.
// t runs rearwards on both screens. All positions use the shell datum.
const caGlass186=[1,.919,.716,.391,0];
const caSpan186=[1,.974,.919,.84,.716,.391,0];
const caScreen186=(rear,t,r)=>{
 const m=xeMix165,head=rear?1-t:t;
 const radius=head<.5?(rear?61:47):(rear?66:52);
 const w=rear?m(699,564,head):m(719,579,head);
 const corner=Math.max(0,(head<.5?1-head*2:head*2-1));
 const dx=Math.max(0,1-w*(1-r)/radius);
 // Elliptical roll-off toward the two outside edges. The first and
 // last side stations are pulled inward along the pane, clear of the roof.
 const d=(1-Math.sqrt(1-dx*dx))*radius*.51*corner**14;
 const f=head+(head<.5?1:-1)*d/665;
 const x=r*(w+5.5*4*head*(1-head)-radius*.26*corner**16);
 const bow=rear?m(112,67,f):m(105,69,f);
 const roll=.66*r*r+.34*r**4;
 const q=4*f*(1-f);
 const u=rear?m(2870,2281,f)-bow*roll+9*q:m(568,1094,f)+bow*roll-11*q;
 const h=rear?m(933,1307,f)-m(14,34,f)*r*r+11*q:m(926,1315,f)-m(12,32,f)*r*r+12*q;
 return [x,h,u];
};
const caSlices186=[0,.064,.276,.5,.772,.936,1];
const caSill186=u=>xeLine165(u,[[635,889],[1064,885],[1748,887],[2132,889],[2518,896],[2854,900]]);
function caCanopy186(pts,u){
 const [,foot,head,top,ut,h,x,bow,sag]=caCab186.find(r=>r[0]===u);
 const base=caSill186(u),taper=z=>Math.max(0,z-2080)*.041;
 const edge=785-taper(head)-(top-884)*.355;
 pts[10]=[785-taper(foot),base,foot];
 pts.push([edge,top,head],[edge-1,top+16,head-2],[x+33,h-sag-11,ut]);
 const t=({635:0,659:.27,677:.687,700:1,2714:0,2773:.411,2821:.786,2854:1})[u];
 for(const r of caGlass186){
   pts.push(t==null?[x*r,h-sag*r*r,ut+bow*(1-r*r)]:caScreen186(u>=2714,t,r));
 }
}
function caSide186(u,v){
 const t=u===2518?[0,.019,.055,.111,.182,.242,.324,.795,.921,.974,1]:[0,.045,.137,.26,.826,.95,1],A=v[10],B=v[11];
 return t.map((h,k)=>{
   if(!k)return A;if(k===t.length-1)return B;
   const r=A.map((a,j)=>xeMix165(a,B[j],h));
   // The quarterlight ends in a rounded heel below a raked C pillar.
   r[2]+=u===700?[0,-17,-21,-18,-7,0,0][k]:
     u===2518?[0,46,83,118,145,160,163,54,19,7,0][k]:
     u===1748?[0,7,8,8,7,7,0][k]:u===1818?[0,-4,-7,-8,-7,-3,0][k]:0;
   r[0]+=13*h*(1-h);return r;
 });
}
function caHull186({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,917,538),a:[-1,0,0]},latch:p(0,802,-622),stay:1.15,max:1.42,z0:a-.538,zEnd:a+.622});
 Object.assign(R,{id:'boot',kind:'boot',hatch:false,hinge:{p:p(0,916,2954),a:[1,0,0]},latch:p(0,864,3490),stay:1.19,max:1.46,z0:a-2.954,zEnd:a-3.490});
 for(const d of doors)Object.assign(d,{zF:a-.538,zR:a-1.818,hinge:{p:p(803*d.sd,594,538),a:[0,-d.sd,0]},latch:p(830*d.sd,780,1806)});
 const rows=D.caRows=caStations186.map(([u,arch])=>{
   const fore=u<538,t=fore?u:u-2518,v=Math.abs(t),wheel=!!arch;
   const floor=f(u,[[-640,364],[-524,247],[-336,180],[2518,180],[2904,249],[3414,333],[3510,376]]);
   const wall=f(u,[[-640,360],[386,360],[538,555],[2095,555],[2132,504],[2904,504],[3510,558]]);
   const crown=r=>v<r?Math.ceil(436+Math.sqrt(r*r-v*v)):0;
   const tunnel=arch?Math.max(arch+10,crown(fore?353:346)):0;
   const bottom=f(u,[[-640,389],[-524,321],[-386,268],[443,228],[2095,228],[2132,268],[2904,271],[3414,361],[3510,398]]);
   // Keep the outer return thin on the near-vertical rear arch.
   // The turned lip clears the wide tyre while the inner tub rises above it.
   const low=wheel?Math.max(bottom,f(v,fore?
     [[0,738],[65,733],[128,713],[196,682],[255,650],[303,584],[336,496],[363,388],[386,268]]:
     [[0,672],[65,670],[128,667],[196,660],[255,643],[303,603],[336,527],[363,399],[386,271]])):bottom;
   const end=f(u,[[-640,768],[-524,796],[-255,818],[0,829],[538,830],[1818,830],[2518,832],[2904,827],[3414,806],[3510,771]]);
   const wa=end-12,belt=f(u,[[-640,745],[-524,778],[0,823],[566,857],[1818,862],[2518,868],[2854,873],[3316,844],[3510,816]]);
   const w=wheel?f(v,[[0,880],[196,880],[303,877],[336,869],[386,837]]):end;
   // Integral, nearly horizontal flared shoulders with a turned-down arch lip.
   const lip=wheel?low+13:Math.max(bottom+15,272);
   const peak=wheel?Math.max(tunnel+14,lip+24,f(v,fore?[[0,799],[196,779],[255,752],[303,689],[336,607],[386,457]]:[[0,779],[196,767],[255,751],[303,704],[336,636],[386,511]])):f(u,[[-640,571],[-524,559],[-440,533],[443,430],[538,369],[2034,369],[2095,419],[2954,471],[3156,499],[3510,564]]);
   const fold=f(u,[[-640,670],[-440,690],[538,696],[1818,696],[2904,702],[3510,714]]);
   const land=wheel?Math.min(belt-8,Math.max(fold,peak+11)):fold;
   const toe=wheel?w:end-58;
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[wheel?toe-(fore?11:8):toe-15,wheel?tunnel:bottom+5],[toe,low],[wheel?w:toe+8,lip],
    [wheel?w-2:end-21,wheel?Math.max(tunnel+6,m(lip,peak,.65)):Math.max(308,bottom+29)],[wheel?w-17:end-9,peak],[end,land],[wa,belt],[wa-22,belt+18]].map(([x,y])=>[x,y,u]);
   if(u<635||u>2854){
     const nose=u<635,deck=f(u,nose?caHood186:caDeck186),edgeX=f(u,nose?[[-640,607],[-255,644],[566,669]]:[[2904,660],[3510,635]]);
     pts.push(pts[10],[edgeX+42,deck-21,u],[edgeX+12,deck-11,u]);
     for(const r of [1,.81,.54,.27,0])pts.push([edgeX*r,deck-9*r*r,u]);
     if(u===-640||u===3510){
       for(const q of new Set(pts))q[2]+=(nose?1:-1)*(Math.max(q[0]-596,0)*.119+Math.max(538-q[1],0)*.084);
     }
   }else caCanopy186(pts,u);
   const step=[end-4,land+Math.min(10,(belt-land)*.42),u];
   const pane=u>=635&&u<=2854?caSide186(u,pts):[pts[10]];
   const ledge=[end-(wheel?1:3),land-Math.min(14,(land-peak)*.41),u];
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
    if(u<635||u>2854){r[11]=r[10];r[15]=r[14];r[17]=r[18]}
    return r;
   });
   const door=doors.find(d=>d.sd===sd).n;
   const map=([x,h,z])=>p(sd*x,h,z);
   const runs=rows.map((row,i)=>{
     const v=rings[i],line=row.pane.map(map);
     line[0]=v[10];line[line.length-1]=v[11];
     // Only the window ends need the corner radii. Join them to full-height
     // strips across the flat portion of each pane without T-junctions.
     const curved=[700,1748,1818,2518].includes(row.u);
     const window=curved?line:line.length>1?[v[10],v[11]]:line;
     return {7:[v[7],map(row.ledge),v[8]],8:[v[8],map(row.step),v[9]],10:window};
   });
   for(const back of [false,true]){
     const [a,b,c,d]=(back?[2714,2773,2821,2854]:[635,659,677,700]).map(u=>rows.findIndex(r=>r.u===u));
     const grid=caSlices186.map(t=>caSpan186.map(r=>map(caScreen186(back,t,r))));
     for(const [i,v] of [[a,grid[0]],[d,grid.at(-1)]]){
       runs[i][14]=v.slice(0,3);runs[i][15]=v.slice(2,5);
     }
     const panel=(v,k,s=B)=>face(s,sd>0?v:v.slice().reverse(),k,0);
     for(let t=1;t<grid.length;t++)for(let j=1;j<grid[t].length;j++){
       panel([grid[t-1][j-1],grid[t][j-1],grid[t][j],grid[t-1][j]],C.white,G);
     }
     const edge=grid.map(v=>v[0]),post=[a,b,c,d].map(i=>rings[i][13]);
     for(let i=0;i<3;i++){
       const x=2*i,k=back?C.band:C.base;
       panel([post[i],post[i+1],edge[x+1]],k);
       panel([post[i],edge[x+1],edge[x]],k);
       panel([post[i+1],edge[x+2],edge[x+1]],k);
     }
   }
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    for(let j=0;j<x.length-1;j++){

     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>538&&u<1818&&j>=6&&j<=9||u>700&&u<1818&&j===10)n=door;
     if(j>=14&&u>-622&&u<538)n=H.n;
     if(j>=14&&u>2954&&u<3490)n=R.n;
     const wind=u>635&&u<700||u>2714&&u<2854;
     if(j>=13&&wind)continue;
     if(j===10&&(u>700&&u<1748||u>1818&&u<2518)){s=G;k=C.white}
     if(j===11&&u>700&&u<2518)k=xeInk165;
     if(j===10&&u>1748&&u<1818){n=door;k=xeInk165}
     if(j===10&&u>2518||j>=11&&j<14&&u>2453||j>=8&&j<=9&&u>2854)k=C.band;
     if(j>=14&&u>2854||u>2854&&j>=10&&j<14)k=C.band;
     if(j===11&&u>700&&u<1818)n=door;
     if(j===5&&u>443&&u<2095)k=xeRub165;
     if(j>=12&&u>=923&&u<=2390)k=C.roof;
     if(n===H.n&&j>=14)k=C.hood;
     if(j===4&&(u<443||u>2095))k=xeRub165;
     if(j===1&&((u>-386&&u<386)||(u>2132&&u<2904)))k=xeInk165;
     if(j===2&&((u>-386&&u<386)||(u>2132&&u<2904)))k=[.004,.006,.008];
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
       const col=j===8&&t===1?[.74,.751,.72]:k;
       face(s,sd>0?[l,r,R,L]:[l,L,R,r],col,n);
     }
    }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?645:589,end?3510:-640);
     for(let j=0;j<r.length-1;j++){
       const a=runs[end?rings.length-1:0][j]||[r[j],r[j+1]];
       for(let i=1;i<a.length;i++)face(B,(end?sd<0:sd>0)?[o,a[i-1],a[i]]:[o,a[i],a[i-1]],end&&j>=8?C.band:C.base,0);
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
function caParts186(c,panels,num){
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
 const rows=D.caRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==='boot').n;
 const body=C.base,chrome=[.69,.727,.73],mix=xeMix165,f=xeLine165;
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
 const cover=(lo,hi,k)=>{
  for(const s of sides){
   track(range(lo,hi).map(r=>mirror(r.pts[14],s)),6,k,up);
   for(const u of [lo,hi])track([14,16,18].map(j=>mirror(at(u)[j],s)),6,k,up);
  }
 };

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
 // Oval rear silencer follows the stock diagonal pipe after the axle.
 // The muffler and clips remain under the floor if the outlet tears off.
 if(!D.ex36)mount('silencer',0,'',()=>{
   const shape=[[-73,20],[-43,45],[43,45],[73,20],[73,-20],[43,-45],[-43,-45],[-73,-20]];
   const section=(u,b)=>shape.map(([x,y])=>[-250-(u-2770)*.304+x*b,185+y*b,u]);
   const rim=(u,b)=>[...section(u,b),section(u,b)[0]];
   for(const [u,v,a,h,k] of [[2898,2914,.71,1,iron],[2914,3176,1,1,[.158,.149,.135]],[3176,3192,1,.71,iron]]){
     const tail=rim(v,h);
     strip(rim(u,a).map((p,i)=>[p,tail[i]]),k,P(-335,185,3040),'silencer');
   }
   for(const u of [2898,3192])poly(section(u,.71),iron,u<3000?front:rear,'silencer end');
   for(const u of [2940,3142]){
     const edge=rim(u+14,1.037);
     strip(rim(u,1.037).map((p,i)=>[p,edge[i]]),rib,P(-250-(u-2770)*.304,185,u),'strap');
     box(-250-(u-2770)*.304,242,u+7,24,u<3000?47:97,14,seal);
   }
 });
 const border=(loop,levels,ref,kind='bezel')=>{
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
 const headProfile=[[468,607],[648,607],[673,612],[690,630],[699,663],[700,709],[693,738],[679,759],[662,767],[503,767],[485,760],[477,746],[451,629],[455,613]];
 const tailProfile=[[315,625],[319,614],[331,611],[710,611],[736,615],[749,628],[754,649],[754,707],[748,730],[735,742],[714,747],[331,747],[318,741],[315,733]];
 // Recessed trapezoid. The grille gets wider towards the bonnet edge.
 mount('headlamps',0,'',()=>{
   box(0,678,-639,1368,211,13,black);
   for(const s of sides){
     const face=(h,d,u)=>[s*(406+.26*(h-580)+d),h,u];
     plate([[0,573,-648],face(573,3,-648),face(786,2,-648),[0,786,-648]],black,front,'grille');
     for(let j=0;j<7;j++){
       const y=583+j*32,x=406+(y-580)*.26;
       box(s*x/2,y,-655,x,7,18,seal);
       rect(s*x/2,y+3,-665,x,2.5,rib);
     }
     for(let j=0;j<7;j++){
       const x=39+j*59;
       box(x*s,678,-651,4,198,7,rib);
     }
     strip([571,577,783,790].map(y=>[face(y,-4,-669),face(y,6,-668)]),iron,front);
     strip([575,787].map(y=>[face(y,6,-668),face(y,12,-653)]),dark,front);
     for(const y of [575,787])rect(s*(y===575?203:230),y,-667,y===575?406:460,6,iron);
     // The corner light wraps behind the reflector rim. The flutes turn
     // with the end of the wing and terminate short of the bumper.
     const surround=optical(s,'head',576,687,-665,headProfile,
       [451,560,650,700],[607,691,767],
       (x,y)=>-9*((x-566)/132)**2-3*((y-686)/80)**2,
       [['caH4','head',0,1,0,1]],.068);
     const frame=[[423,589],[714,589],[722,613],[721,735],[697,781],[473,781]];
     poly(frame.map(([x,y])=>[s*x,y,-643]),black,front,'lamp pocket');
     const corner=[[638,-650,0],[699,-652,0],[750,-652,4],[774,-641,8],[790,-617,7],[799,-584,4],[806,-554,1]];
     const turn=(x,u,d,y)=>[s*(x-d*((y-640)/122)**2),y,u+.027*(y-689)+3*((y-689)/90)**2];
     for(const [a,b,k] of [[587,594,ink],[594,601,chrome],[601,618,[.61,.066,.002]],[618,658,[.85,.145,.005]],[658,708,amber],[708,755,[.74,.101,.002]],[755,771,[.45,.045,.002]],[771,777,silver],[777,784,seal]]){
       strip(corner.map(t=>[turn(...t,a),turn(...t,b)]),k,outside,'indicator');
     }
     for(let j=0;j<10;j++){
       const y=617+j*15;
       strip(corner.slice(1).map(([x,u,d])=>[turn(x+1,u-1,d,y),turn(x+1,u-1,d,y+2.5)]),[.41,.053,.003],outside,'prism');
     }
     // A second stepped edge remains visible around the live glass.
     poly(surround(12,-7),iron,front,'lamp backing');
     border(surround,[[14,-5],[11,0,black],[8,2,alloy],[5,3,chrome],[2,3,silver],[-1,1,rib]],front);
     box(s*559,684,-610,228,164,74,dark);
     for(const y of [620,751])cyl([s*725,y,-650],[s*725,y,-656],3,alloy,6,T);
     plate([[s*402,560,-654],[s*776,565,-631],[s*762,588,-641],[s*413,589,-655]],body,front);
     plate([[s*447,784,-656],[s*761,780,-635],[s*751,788,-620],[s*450,793,-638]],body,front);
   }
   // Thin metal ring with a lightning-shaped cross bar.
   ring(0,683,-671,53,[[0,0],[4,-2,alloy],[9,-2,chrome],[12,3,iron]],26,front);
   for(const s of sides)plate([[s*86,683+s*7,-675],[s*9,683+s*13,-675],[-s*14,683-s*2,-675],[s*66,683+s*1,-675]],chrome,front);
   plate([[-20,673,-676],[-4,673,-676],[20,693,-676],[4,693,-676]],silver,front);
   rect(0,793,-656,903,6,rib);
 });
 // White air dam. The bumper rubbing strips stop each side of the plate.
 mount('bumperF',0,'bumperF',()=>{
   for(const s of sides){
     const beam=[[0,-640,0,-1],[307,-640,0,-1],[580,-637,.017,-1],[736,-623,.11,-.988],[776,-610,.345,-.89],[792,-573,.627,-.32],[798,-519,.661,0],[804,-435,.67,0]];
     bumper(s,beam,[[583,-18],[575,35,body],[561,54,white],[489,54,body],[476,44,body],[468,-10,iron],[583,-18,body]],[0,.515,1.77]);
     bumper(s,beam.slice(1),[[551,50],[546,63,seal],[537,69,rib],[497,69,ink],[492,61,black],[490,49,seal],[551,50,ink]],[0,.52,1.77]);
     for(const x of [337,678]){
       cyl([s*x,518,-695],[s*x,518,-713],6,silver,8,T);
       cyl([s*x,518,-713],[s*x,518,-715],3,dark,6,T);
     }
     // Recessed cooling ducts flank the plate. Build the cheeks, floor and rear baffle.
     const opening=(d,u)=>[[-27,-39],[27,-39],[40,-24],[43,23],[30,38],[-30,38],[-43,23],[-40,-24]].map(([x,y])=>[s*(352+x*(1+d/40)),396+y*(1+d/40),u]);
     const outer=opening(9,-685),grid=[[257,321],[425,321],[440,355],[440,437],[420,475],[271,475],[257,446],[257,357]];
     strip([...outer,outer[0]].map((v,j)=>[v,[s*grid[j%8][0],grid[j%8][1],-685]]),body,front,'air dam');
     border(opening,[[9,-685],[5,-689,white],[0,-686,alloy],[-4,-676,rib],[-6,-654,ink]],front,'duct');
     poly(opening(-6,-652),black,front,'duct');
     for(let j=-2;j<=2;j++)rect(s*(352+j*11),396,-656,2,51,seal);
     poly([[s*257,475,-685],[s*271,475,-685],[s*257,446,-685]],body,front);
     poly([[s*420,475,-685],[s*440,475,-685],[s*440,437,-685]],body,front);
     poly([[s*425,321,-685],[s*440,321,-685],[s*440,355,-685]],body,front);
     const tray=[[440,-685],[633,-684],[745,-669],[790,-650],[812,-603],[820,-532],[822,-439]];
     strip(tray.map(([x,u])=>[[s*x,321,u],[s*x,476,u]]),body,outside,'air dam');
     strip([[611,-686],[745,-671],[788,-652]].map(([x,u])=>[[s*x,324,u],[s*x,472,u]]),[.85,.86,.825],front,'return');
     const edge=[[0,-685,0,-1],[441,-685,0,-1],[631,-684,.04,-1],[743,-670,.23,-.96],[790,-650,.68,-.72],[812,-603,.91,-.36],[820,-532,1,0],[822,-439,1,0]];
     bumper(s,edge,[[325,-10],[318,10,body],[308,33,body],[301,35,white],[294,31,body],[294,-20,iron],[325,-10,ink]],[0,.31,1.74]);
     box(s*431,459,-687,83,19,7,body);
   }
   box(0,422,-672,518,202,29,body);
   box(0,412,-691,504,126,16,iron);
   rect(0,412,-701,490,114,white);
   rect(-226,412,-703,33,112,blue);tag('82  440',17,412,-704,1,13,ink);
   box(0,522,-697,608,11,7,iron);
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   // Four rally spots on a detachable frame across the grille.
   cyl([-513,536,-746],[513,536,-746],11,iron);
   for(const s of sides){
     cyl([s*410,513,-687],[s*411,536,-746],14,iron);
     for(const i of [0,1]){
       const x=s*(i?438:211),y=i?666:628,u=i?-841:-847;
       cyl([x,536,-746],[x,y,-759],12,dark);
       cyl([x,y,u+132],[x,y,u+86],64,ink,12);
       cyl([x,y,u+87],[x,y,u+18],96,seal,16);
       cyl([x,y,u+23],[x,y,u+7],108,iron,18);
       ring(x,y,u,96,[[0,0],[4,-2,chrome],[8,0,silver],[12,9,seal]],20,front);
       lamp(i?'fog':'aux',[x,y,u],1,96,0,0,{face:'drive'});
     }
   }
 });
 mount('bumperR',0,'bumperR',()=>{
   for(const s of sides){
     const rail=[[0,3507,0,1],[336,3507,0,1],[651,3503,.03,1],[751,3495,.13,.98],[787,3478,.34,.84],[805,3442,.463,.3],[813,3393,.47,0],[819,3282,.46,0]];
     bumper(s,rail,[[572,-23],[569,48,body],[557,74,white],[464,74,body],[451,62,body],[445,-19,iron],[572,-23,body]],[0,.516,-2.231]);
     bumper(s,rail,[[543,71],[537,87,seal],[529,93,rib],[482,93,ink],[474,84,black],[472,71,dark],[543,71,ink]],[0,.51,-2.267]);
     for(const x of [301,700])cyl([s*x,504,3582],[s*x,504,3600],6,alloy,8,T);
     strip([[0,3508],[505,3506],[752,3492],[793,3468]].map(([x,u])=>[[s*x,388,u-45],[s*x,450,u]]),blue,outside,'lower apron');
   }
 });
 mount('rearLights',0,'',()=>{
   rect(0,689,3512,1502,227,blue,rear);
   rect(0,677,3516,731,185,ink,rear);
   box(0,679,3525,505,130,15,iron);
   rect(0,679,3535,489,115,white,rear);
   rect(224,679,3536,32,113,blue,rear);tag('82  440',-17,679,3538,-1,13,ink);
   for(const s of sides){
     const rearLoop=optical(s,'tail',535,679,3541,tailProfile,
       [315,609,703,754],[611,747],(x,y)=>-(x-315)*.021-13*(Math.max(0,x-626)/128)**2-.009*(y-679),
       [['rev','rev',0,.164,0,1],['tred','tail',.171,.401,0,1],['tred','stop',.407,.708,0,1],['tamb','none',.716,1,0,1]],.04);
     lamps.at(-1).cellTints={rev:[1.54,1.62,1.73],tred:[1.25,.58,.51],tamb:[1.34,1.08,.68]};
     // Small reflector facets above and below the two separate red cells.
     for(const y of [620,734]){
       strip([[396,3541],[494,3539],[595,3537],[618,3536]].map(([x,u])=>[[s*x,y,u],[s*x,y+3,u]]),[.338,.001,.003],rear,'refractor');
     }
     poly(rearLoop(7,-5),ink,rear,'recess');
     border(rearLoop,[[9,-12],[7,-1,blue],[5,2,ink],[2,2,rib],[0,0,black]],rear);
     // The outer amber lens rounds back into a narrow black gasket.
     for(const [y,h,k] of [[606,617,ink],[617,627,seal],[627,733,[.675,.114,.002]],[733,740,iron],[740,751,ink]]){
       const v=(x,u,w)=>[s*(x-5*((w-680)/74)**2),w,u];
       strip([[748,3516],[765,3513],[783,3503],[796,3481],[800,3461]].map(([x,u])=>[v(x,u,y),v(x,u,h)]),k,outside,'corner lens');
     }
     box(s*278,677,3522,26,58,28,seal);
     rect(s*278,663,3538,19,10,alloy,rear);
     // Retaining straps are split at the lid shut.
     box(s*299,745,3531,19,126,18,ink);
     box(s*299,791,3514,20,14,51,ink);
     for(const y of [692,785])cyl([s*299,y,3540],[s*299,y,3546],7,silver,8);
     box(s*299,784,3544,32,17,5,iron);
   }
 });

 const hood=(x,u,h=0)=>[x,f(u,caHood186)-9*(x/f(u,[[-640,607],[-255,644],[566,669]]))**2+h,u];
 
 mount('bonnet',H,'',()=>{
   cover(-622,538,iron);
   for(const s of sides){
     const runs=range(-622,538),line=(x,u,d)=>hood(x*s,u,d);
     // Central competition colour panel with a light keyline.
     for(const [a,b,k] of [[0,222,blue],[223,231,gold],[231,242,red]]){
       strip(runs.map(r=>[line(a,r.u,3),line(b,r.u,3)]),k,up,'bonnet paint');
     }
     const ridge=range(-578,443);
     strip(ridge.map(r=>[line(263+r.u*.024,r.u,1),line(274+r.u*.024,r.u,7)]),body,up,'pressed edge');
     strip(ridge.map(r=>[line(274+r.u*.024,r.u,7),line(291+r.u*.024,r.u,1)]),[.718,.734,.72],up,'pressed edge');
     // The two tapered deflectors stand on the bonnet. Their feet follow
     // both the rising fore-aft profile and the crown across the panel.
     const fin=(r,dx,t)=>{
       const u=r.u,h=f(u,[[-578,3],[-524,24],[-440,39],[255,40],[386,35],[443,6]]);
       return line(522+u*.044+dx,u,t?h+2:1);
     };
     for(const d of [-1,1])strip(ridge.map(r=>[fin(r,d*6,0),fin(r,d*4,1)]),d>0?dark:ink,P(s*520,849,0),'windsplit');
     strip(ridge.map(r=>[fin(r,-4,1),fin(r,4,1)]),rib,up,'windsplit');
     strip(ridge.map(r=>[fin(r,-12,0),fin(r,14,0)]),seal,up,'windsplit foot');
     for(const r of [ridge[0],ridge.at(-1)])plate([fin(r,-6,0),fin(r,6,0),fin(r,4,1),fin(r,-4,1)],ink,r.u<0?front:rear);
     const x=s*451,z=-464,h=hood(x,z)[1];
     cyl([x,h-3,z],[x,h+6,z],19,iron,10);
     cyl([x,h+5,z],[x,h+19,z],5,chrome);
     cyl([x-19,h+14,z-5],[x+19,h+14,z+5],2.4,alloy,6,T);
   }
 });
 mount('scuttle',0,'',()=>{
   for(const s of sides){
     const q=(x,u,d)=>hood(x*s,u,d);
     strip([36,183,317,487].map(x=>[q(x,547,4),q(x,578,5)]),ink,up,'cowl slot');
     for(let j=0;j<28;j++){
       const x=42+16*j;
       plate([q(x,547,6),q(x+5,547,6),q(x+5,579,7),q(x,579,7)],body,up,'vent');
     }
     cyl(q(520,563,0),q(520,563,10),8,dark,8);
   }
 });
 mount('deck',R,'',()=>{
   cover(2954,3490,ink);
   // A deep, kicked-up spoiler with a hollow rear channel and rolled upper edge.
   const sections=[[3156,895],[3316,906],[3393,942],[3461,977],[3483,983],[3495,972],[3494,910],[3486,883],[3414,875],[3316,881],[3156,895]];
   const cross=(s,x,j)=>{
     const [u,h]=sections[j],t=x/718;
     return [s*x,h-13*t*t-Math.max(0,t-.882)*132*(j>=3&&j<=5?1:0),u-19*t*t];
   };
   for(const s of sides){
     const xs=[0,320,554,634,686,718];
     for(let i=1;i<sections.length;i++)strip(xs.map(x=>[cross(s,x,i-1),cross(s,x,i)]),i===6?[.008,.019,.07]:blue,P(s*300,916,3441),'spoiler');
     const end=sections.slice(0,-1).map((_,j)=>cross(s,718,j));
     for(let i=0;i<end.length;i++)plateFan([s*718,903,3396],end[i],end[(i+1)%end.length]);
     function plateFan(a,b,c){poly([a,b,c],blue,outside,'spoiler end')}
     const returns=[[0,904,3495],[314,902,3493],[579,896,3483],[632,890,3480],[673,876,3475]];
     strip(returns.map(([x,y,u])=>[[s*x,y,u],[s*x,y-32,u-7]]),blue,rear,'spoiler return');
     box(s*299,839,3496,24,79,20,ink);
     box(s*299,872,3502,41,18,24,dark);
     cyl([s*299,873,3512],[s*299,873,3519],7,alloy,8,T);
   }
   rect(0,844,3497,1228,38,blue,rear);
   cyl([0,857,3497],[0,857,3508],11,iron,10);
 });
 mount('aerial',0,'',()=>{
   cyl([0,1350,1657],[0,1373,1657],16,ink);
   cyl([0,1373,1657],[0,1414,1665],6,iron);
   cyl([0,1414,1665],[0,1741,1718],2.35,dark,5,T);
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
      track(w,29,ink,outside,sideN,5,'seal');
      track(w,3.3,iron,outside,sideN,7,'seal');
    };
    for(const j of [10,11])rim(q.map(r=>point(r.pts[j])));
    for(const u of [lo,hi])rim(q.find(r=>r.u===u).pane.map(v=>point(v)));
  };
  mount('windscreen',0,'',()=>{
    for(const back of [false,true]){
      const n=back?[0,.83,.56]:[0,.79,-.68];
      const sealLine=v=>{
        track(v,25,ink,outside,n,6,'seal');
        track(v,4.2,alloy,outside,n,8,'seal');
      };
      for(const t of [0,1])sealLine(caSpan186.map(r=>point(caScreen186(back,t,r))));
      sealLine(caSlices186.map(t=>point(caScreen186(back,t,1))));
      if(!back){
        // Follow the glass triangles, including the curve into the A post.
        const row=t=>caSpan186.map(r=>caScreen186(false,t,r)),lo=row(.772),hi=row(.936),top=row(1);
        const v=(i,t)=>point((t<=1?lo:hi)[i].map((x,j)=>mix(x,(t<=1?hi:top)[i][j],t<=1?t:t-1)+n[j]*5));
        for(const [a,b,k] of [[.01,.068,gold],[.068,1,blue],[1,1.68,blue]]){
          strip(caSpan186.map((_,i)=>[v(i,a),v(i,b)]),k,front,'visor');
        }
      }
    }
    const rain=range(635,2453).map(r=>point(r.pts[12],4));
    // The chrome drip rail rounds the roof corner and runs down beside
    // the rear glass, above the extractor rather than across the slots.
    rain.push(...range(2518,2854).map(r=>point(r.pts[13],5,2)));
    track(rain,12,ink,outside,sideN,5,'gutter');
    track(rain,5,alloy,outside,sideN,8,'gutter');
    track(range(700,2646).map(r=>point(r.pts[13],2)),6,iron,outside,sideN,3,'drip rail');
  });
  // Clip painted stripes against each shell triangle. Compression over
  // the arch crowns keeps the stripe on the flare and out of the opening.
  const bandLine=u=>f(u,[[-640,684],[-440,692],[538,695],[1818,697],[2904,705],[3510,719]]);
  const paint=(lo,hi)=>{
    const cut=(p,bound,d)=>{
      // Signed distance in millimetres keeps each boundary straight
      // through all the triangles of a single longitudinal section.
      const delta=a=>(a[1]-mix(a[3],a[4],bound))*d;
      const out=[];
      for(let i=0;i<p.length;i++){
        const a=p[i],b=p[(i+1)%p.length],A=delta(a),D=delta(b);
        if(A>=0)out.push(a);
        if(A*D<0)out.push(a.map((x,j)=>mix(x,b[j],A/(A-D))));
      }
      return out;
    };
    const nodes=r=>{
      const h=bandLine(r.u),low=r.pts[5][1]+5;
      const u=Math.min(Math.abs(r.u),Math.abs(r.u-2518));
      const ramp=f(u,[[0,9],[196,19],[255,33],[303,62],[336,108],[363,151],[386,175],[443,185]]);
      const bottom=Math.max(h-ramp,low),top=Math.max(h+54,low+48);
      return [...r.pts.slice(5,8),r.ledge,r.pts[8],r.step,r.pts[9],r.pts[10]].map(v=>[...v,bottom,top]);
    };
    const path=range(lo,hi).map(nodes);
    B.begin('paint',null,false,true);
    for(let i=1;i<path.length;i++)for(let j=1;j<path[i].length;j++){
      const a=path[i-1],b=path[i];
      for(const p of [[a[j-1],b[j-1],b[j]],[a[j-1],b[j],a[j]]]){
        for(const [l,h,k] of [[0,.273,blue],[.287,.314,gold],[.331,.609,red],[.635,.656,gold],[.673,1,blue]]){
          const v=cut(cut(p,l,1),h,-1).map(t=>P(s*(t[0]+3.2),t[1]+1,t[2]));
          for(let t=2;t<v.length;t++){
            const [q,r,w]=[v[0],v[t-1],v[t]];
            if(Math.min(Math.hypot(...ckSub(q,r)),Math.hypot(...ckSub(q,w)),Math.hypot(...ckSub(w,r)))<.00018)continue;
            if(s>0)B.tri(q,r,w,k);else B.tri(q,w,r,k);
          }
        }
      }
    }
    B.end();
  };
  mount('door',door,'',()=>{
    frame(700,1748);paint(538,1818);
    for(const u of [538,1818]){
      const row=rows.find(r=>r.u===u),q=row.pts;
      const shut=[q[6],q[7],row.ledge,q[8],row.step,q[9],q[10]];
      track(shut.map((v,i)=>[s*v[0],v[1],v[2]+(i===0?(u===538?21:-19):0)]),5,seal,outside,skin,8);
    }
    track(range(538,1818).map(r=>point(r.pts[6])),6,dark,outside,skin,5);
    track(range(538,1818).map(r=>point(r.pts[9])),6,iron,outside,skin,4);
    // The glazing ends at the leading edge of the black B post.
    track(rows.find(r=>r.u===1818).pane.map(v=>point(v)),5,iron,outside,sideN,7);
    const decal=(u,v,h,t,k,d)=>{
      const cuts=[h,...[369,682,696,706,857].filter(y=>y>h&&y<t),t];
      strip(cuts.map(y=>[side(u,y,d),side(v,y,d)]),k,outside,'number panel');
    };
    for(const [d,k] of [[0,ink],[5,white]])decal(950+d,1476-d,333+d,841-d,k,8+d*.58);
    decal(956,1470,764,836,red,13);
    for(let j=0;j<3;j++)decal(1126+j*67,1176+j*67,788,810,white,15);
    for(const offset of [-106,106]){
      const u=d=>1213+s*(offset+d);
      decal(u(21),u(69),396,719,ink,17);
      decal(u(-84),u(89),492,539,ink,17);
      strip([[45,719],[-67,538]].map(([x,h])=>[side(u(x-23),h,17),side(u(x+24),h,17)]),ink,outside,'number');
    }
    const h=793,v=1633;
    box(s*826,h,v,19,29,159,ink);
    box(s*837,h+3,v,11,14,136,alloy);
    for(const t of [-1,1])box(s*832,h+2,v+t*67,9,18,10,iron);
    cyl([s*822,779,1740],[s*834,779,1740],10,chrome,9,T);
    cyl([s*834,779,1740],[s*837,779,1740],5,ink,6,T);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
    const foot=[[s*793,878,751],[s*791,878,891],[s*768,943,908],[s*760,968,853]];
    plate(foot,ink,outside);
    cyl([s*769,896,823],[s*864,936,840],16,seal);
    const edge=[[-77,-21],[-62,-43],[39,-45],[64,-31],[76,-6],[68,23],[42,42],[-39,44],[-71,27]];
    const pt=([x,y],d,k)=>[s*(887+k*x),947+y*k,863+d-x*.18];
    const rim=(d,h,g,b,k)=>strip([...edge,edge[0]].map(q=>[pt(q,d,h),pt(q,g,b)]),k,P(s*887,947,838),'mirror');
    rim(-77,.27,-59,.71,iron);rim(-59,.71,-32,.97,dark);rim(-32,.97,4,1,ink);rim(4,1,8,.87,rib);
    for(const [d,k,h,ref] of [[-77,.27,dark,front],[7,.875,[.37,.448,.494],rear]])poly(edge.map(q=>pt(q,d,k)),h,ref,'mirror');
  });
  mount('quarter',0,'',()=>{
    frame(1818,2518);
    track(range(1818,2854).map(r=>point(r.pts[9])),6,iron,outside,skin,4);
    paint(-578,538);paint(1818,3490);
    // Three dark extractor louvres behind the fixed side glass.
    const vent=(a,y,d=0)=>[s*(773-(y-892)*.328+d),y,2529+a-(y-912)*.083];
    plate([vent(0,909),vent(158,909),vent(81,981),vent(0,981)],ink,outside,'extractor');
    for(let j=0;j<3;j++){
      const y=917+j*22,w=152-23*j;
      strip([3,w].map(a=>[vent(a,y,4),vent(a,y+9,9)]),iron,outside,'louvre');
      strip([3,w].map(a=>[vent(a,y+9,9),vent(a,y+13,2)]),rib,outside,'louvre');
    }
    for(const u of [2308,2354]){
      const p=point(at(2390)[10],7,23);p[2]=u;
      cyl(p,[p[0]+s*5,p[1],p[2]],5,alloy,6,T);
    }
    for(const ax of [0,2518]){
      const arc=range(ax-386,ax+386);
      track(arc.map(r=>point(r.pts[5])),5,body,outside,skin,1.4);
      track(arc.map(r=>point(r.pts[4])),9,seal,outside,skin,2);
      track(arc.map(r=>point(r.pts[7])),2.6,white,outside,skin,4);
    }
    for(const [u,w] of [[424,222],[2944,249]]){
      const q=(x,y,d=0)=>[s*x,y,u+(260-y)*.303+d];
      const flap=[q(855-w,286),q(857,286),q(861,71),q(868-w,71)];
      plate(flap,dark,rear,'flap');
      plate(flap.map(v=>[v[0],v[1],v[2]-3]),ink,front,'flap');
      plate([q(866-w,270,3),q(847,270,3),q(847,247,3),q(866-w,247,3)],alloy,rear,'flap');
      for(const x of [884-w,765,833])cyl(q(x,259,4),q(x,259,8),5,iron,6,T);
    }
    box(s*805,272,1260,42,61,1628,body);
    box(s*821,251,1260,17,13,1624,blue);
    box(s*819,243,1259,15,6,1624,iron);
  });
 }
}

// Five broad cast spokes and a turned outer lip, with a deeper rear dish.
function caRim186(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.041:.028),o=pt(-1,0,0),alloy=[.53,.566,.58],iron=[.143,.154,.165],white=[.865,.861,.799],ivory=[.686,.683,.625],rub=xeRub165;
 B.end();B.begin('rim',o,false);
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.013,0,a),pt(back-.013,r-.009,a),pt(back-.013,r-.009,d),rub,null,o);
   const layers=[[xf,r],[xf+.004,r-.011,white],[back,r-.026,alloy],[back+.003,r-.038,white]];
   for(let i=1;i<layers.length;i++){
     const [x,w]=layers[i-1],[y,v,k]=layers[i];
     B.quad(pt(x,w,a),pt(x,w,d),pt(y,v,d),pt(y,v,a),k,null,o);
   }
 }
 const A=Math.PI*2/5;
 for(let j=0;j<5;j++){
   const q=(d,l,h)=>pt(back+h,l,j*A+d);
   for(const s of [-1,1]){
     const p=(a,v,z)=>q(s*a,v,z);
     B.tri(p(0,0,.029),p(0,.029,.029),p(A/2,.029,.029),white,null,o);
     for(const [a,b,h,k,col] of [[.029,.034,.029,.024,iron],[.034,.081,.024,.012,white]]){
       B.quad(p(0,a,h),p(A/2,a,h),p(A/2,b,k),p(0,b,k),col,null,o);
     }
     B.quad(p(0,.075,.015),p(.428,.078,.013),p(.276,r-.031,.004),p(0,r-.031,.008),white,null,o);
     B.quad(p(.428,.078,.013),p(.472,.081,-.002),p(.33,r-.033,-.004),p(.276,r-.031,.004),alloy,null,o);
   }
   const hole=(w,d,l)=>Array.from({length:6},(_,k)=>{
     const a=Math.PI*k/3;
     return q(A/2+Math.atan2(w*Math.sin(a),l+w*Math.cos(a)),Math.hypot(w*Math.sin(a),l+w*Math.cos(a)),d)
   });
   for(const [w,d,k] of [[.012,.025,rub]]){
     const v=hole(w,d,.052);
     for(let t=1;t<5;t++)B.tri(v[0],v[t],v[t+1],k,null,o);
   }
 }
}
