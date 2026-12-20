// Shallop 22 • Build 182. Distances in millimetres from the front axle.
// The homologated base shell and the rally arch extensions have different widths.
function shStyle182(L){
 return {name:'Shallop 22',sh182:true,layout:'Three-door hatchback, front-mounted twin-cam four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'tailgate',
   wipers:{x:[-.326,.264],len:.447,park:-.037,t:.11},frame:'black',flare:'box',rim:['spokes',8,'#bfc2c3'],rimIn:13,
   livery:{base:'#f6f5f0',band:'#128fc7',pin:'#c82732',roof:'#f6f5f0',hood:'#f6f5f0'},
   aero:[],mudflaps:false,exhaust:{x:-.405,y:.234,r:.032,tip:.005}};
}
const shArc182=[[-380,254],[-363,370],[-346,455],[-319,524],[-279,585],[-220,637],[-156,672],[-84,692],[0,700],[84,692],[156,672],[220,637],[279,585],[319,524],[346,455],[363,370],[380,254]];
const shStations182=[[-620,0],[-600,0],[-574,0],[-520,0],[-459,0],[-407,0],...shArc182,
 [430,0],[508,0],[547,0],[584,0],[615,0],[637,0],[670,0],[743,0],[901,0],[1100,0],[1320,0],[1510,0],[1592,0],[1650,0],[1710,0],[1780,0],[1890,0],[1985,0],
 ...shArc182.map(([u,y])=>[u+2413,y]),[2866,0],[2950,0],[3016,0],[3045,0],[3070,0]];
const shHood182=[[-620,803],[-600,837],[-574,858],[-520,866],[-319,893],[0,922],[319,944],[508,954],[547,958]];
const shRear182=[[2750,898],[3016,889],[3045,858],[3070,825]];
// U at the belt, U at window foot, U/Y at the window head, U/Y of
// the roof edge at centre height, half width, screen bow, roof crown.
const shCab182=[
 [584,598,608,940,592,957,702,-45,11],
 [615,623,742,1057,717,1068,680,-46,14],
 [637,646,946,1220,911,1243,630,-44,18],
 [670,679,1110,1312,1061,1362,593,-35,22],
 [743,756,1150,1316,1110,1374,584,-25,27],
 [901,912,1238,1320,1210,1385,582,-10,30],
 [1100,1107,1357,1322,1340,1394,580,-5,32],
 [1320,1326,1488,1324,1479,1401,580,-1,32],
 [1510,1511,1598,1325,1594,1404,580,-2,32],
 [1592,1592,1651,1325,1650,1403,580,0,32],
 [1650,1650,1698,1325,1698,1402,580,0,32],
 [1710,1710,1758,1324,1758,1401,580,0,32],
 [1780,1780,1802,1323,1803,1400,580,0,32],
 [1890,1890,1860,1321,1860,1399,580,0,32],
 [1985,1985,1915,1320,1916,1398,580,0,32],
 [2033,2033,1936,1319,1937,1397,580,0,32],
 [2050,2050,1945,1319,1946,1396,580,0,32],
 [2067,2067,1954,1319,1955,1395,580,0,32],
 [2094,2094,1968,1318,1969,1394,580,0,32],
 [2134,2134,1989,1317,1990,1393,580,0,32],
 [2193,2193,2021,1316,2022,1391,581,0,32],
 [2257,2257,2054,1314,2055,1389,581,0,31],
 [2329,2329,2091,1312,2093,1387,582,0,31],
 [2413,2413,2133,1310,2136,1384,582,0,30],
 [2497,2497,2170,1308,2175,1380,583,0,29],
 [2569,2569,2203,1305,2212,1377,584,1,28],
 [2633,2633,2234,1301,2257,1373,585,1,27],
 [2692,2692,2260,1297,2310,1368,587,3,26],
 [2732,2732,2324,1287,2356,1363,590,7,25],
 [2759,2759,2386,1269,2400,1350,593,13,21],
 [2776,2776,2458,1227,2466,1304,605,16,20],
 [2793,2793,2518,1187,2530,1255,620,19,19],
 [2866,2866,2693,1086,2720,1112,651,24,16],
 [2950,2950,2848,982,2888,989,678,29,13],
 [3016,3016,3017,876,3019,905,692,7,8]
];
const shGlass182=[1,.95,.78,.46,0];
const shSill182=u=>xeLine165(u,[[584,933],[1100,927],[1710,928],[2413,931],[2692,933],[3016,872]]);
function shCanopy182(pts,u){
 const [,foot,head,top,ut,h,x,bow,sag]=shCab182.find(r=>r[0]===u);
 const base=shSill182(u),taper=z=>Math.max(0,z-2280)*.041;
 const edge=768-taper(head)-Math.max(0,top-928)*.366;
 pts[10]=[768-taper(foot),base,foot];
 pts.push([edge,top,head],[edge-3,top+13,head],[x+36,h-sag-8,ut]);
 const inset=u===670?12:u===2759?6:u===584?7:0;
 for(const r of shGlass182){
   const d=r===1?inset:0;
   pts.push([x*r,h-sag*r*r+(u===584?d:-d),ut+bow*(1-r*r)+(u===670?-d:d)]);
 }
}
function shSide182(u,v){
 const t=[0,.036,.094,.48,.897,.964,1],A=v[10],B=v[11];
 return t.map((h,k)=>{
  if(!k)return A;if(k===6)return B;
  const r=A.map((a,j)=>xeMix165(a,B[j],h));
  r[2]+=u===670?[0,-9,-10,-9,-4,2,0][k]:
          u===2692?[0,24,29,17,11,7,0][k]:
          u===1650?[0,7,8,8,8,6,0][k]:
          u===1710?[0,-6,-7,-7,-7,-6,0][k]:0;
  r[0]+=5*h*(1-h);return r;
 });
}
function shHull182({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,954,508),a:[-1,0,0]},latch:p(0,838,-600),stay:1.16,max:1.42,z0:a-.508,zEnd:a+.600});
 Object.assign(R,{id:'tail',kind:'tailgate',hatch:true,hinge:{p:p(0,1348,2406),a:[1,0,0]},latch:p(0,905,3026),stay:1.43,max:1.89,z0:a-2.406,zEnd:a-3.026});
 for(const d of doors)Object.assign(d,{zF:a-.508,zR:a-1.710,hinge:{p:p(784*d.sd,604,508),a:[0,-d.sd,0]},latch:p(795*d.sd,770,1710)});
 const rows=D.shRows=shStations182.map(([u,arch])=>{
   const fore=u<508,v=Math.abs(fore?u:u-2413),wheel=!!arch;
   const floor=f(u,[[-620,356],[-520,244],[-346,180],[2413,180],[2793,244],[3045,326],[3070,369]]);
   const wall=f(u,[[-620,365],[380,365],[508,553],[1985,553],[2033,498],[2793,498],[3070,535]]);
   const crown=r=>v<r?Math.ceil(422+Math.sqrt(r*r-v*v)):0;
   const tunnel=arch?Math.max(arch+9,crown(fore?342:326)):0;
   const bottom=f(u,[[-620,392],[-520,321],[-380,254],[430,210],[1985,210],[2033,254],[2793,267],[3045,325],[3070,385]]);
   const low=Math.max(arch?Math.max(arch,crown(fore?304:277)):0,bottom);
   const end=f(u,[[-620,739],[-520,774],[-319,791],[0,798],[508,800],[1710,800],[2413,796],[2793,786],[3045,764],[3070,741]]);
   const wa=end-13,belt=f(u,[[-620,764],[-520,814],[0,861],[547,903],[1710,909],[2413,910],[2793,902],[3016,853],[3045,823],[3070,786]]);
   const w=wheel?f(v,[[0,854.5],[156,854],[279,851],[346,846],[380,833]]):end;
   const lip=wheel?low+16:bottom+20;
   const peak=wheel?Math.max(tunnel+14,lip+29,407+Math.sqrt(Math.max(0,383**2-v**2))):f(u,[[-620,521],[-520,432],[-407,366],[430,313],[508,308],[1985,308],[2866,353],[3070,538]]);
   const land=wheel?Math.min(belt-10,Math.max(795,peak+9)):f(u,[[-620,744],[-459,784],[380,800],[1710,800],[2793,792],[3070,759]]);
   const toe=wheel?w:end-57;
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[toe-14,wheel?tunnel:bottom+5],[toe,low],[wheel?w:toe+9,lip],
    [wheel?w-5:end-26,wheel?m(lip,peak,.67):bottom+70],[wheel?end+6:end-15,peak],[end,land],[wa,belt],[wa-20,belt+14]].map(([x,y])=>[x,y,u]);
   if(u<584||u>3016){
     const nose=u<584,deck=f(u,nose?shHood182:shRear182),edgeX=f(u,nose?[[-620,646],[-319,694],[547,708]]:[[3045,675],[3070,649]]);
     pts.push(pts[10],[edgeX+36,deck-15,u],[edgeX+10,deck-9,u]);
     for(const r of [1,.81,.54,.27,0])pts.push([edgeX*r,deck-8*r*r,u]);
     if(u===-620||u===3070)for(const q of new Set(pts)){
       const d=nose?1:-1;
       q[2]+=d*(Math.max(q[0]-605,0)*.125+Math.max(490-q[1],0)*.135);
     }
   }else shCanopy182(pts,u);
   const step=[end-5,land+6,u];
   const pane=u>=584&&u<=3016?shSide182(u,pts):[pts[10]];
   const ledge=[end-1,land-Math.min(13,(land-peak)*.39),u];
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
    if(u<584||u>3016){r[11]=r[10];r[15]=r[14];r[17]=r[18]}
    return r;
   });
   const door=doors.find(d=>d.sd===sd).n;
   const map=([x,h,z])=>p(sd*x,h,z);
   const runs=rows.map((row,i)=>{
     const v=rings[i],line=row.pane.map(map);
     line[0]=v[10];line[line.length-1]=v[11];
     // Only the window ends need the corner radii. Join them to full-height
     // strips across the flat portion of each pane without T-junctions.
     const curved=[670,1650,1710,2692].includes(row.u);
     const window=curved?line:line.length>1?[v[10],v[11]]:line;
     return {7:[v[7],map(row.ledge),v[8]],8:[v[8],map(row.step),v[9]],10:window};
   });
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    for(let j=0;j<x.length-1;j++){

     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>508&&u<1710&&j>=6&&j<=9||u>670&&u<1710&&j===10)n=door;
     if(j>=14&&u>-600&&u<508)n=H.n;
     if(j>=13&&u>2759&&u<3016){n=R.n;if(j===13)k=xeInk165;}
     const wind=u>584&&u<670||u>2759&&u<3016;
     if(j===10&&(u>670&&u<1650||u>1710&&u<2692)||j>=14&&wind){s=G;k=C.white}
     if(j===11&&u>670&&u<2692)k=xeInk165;
     if(j===10&&u>1650&&u<1710){n=door;k=C.base}
     if(j===11&&u>670&&u<1710)n=door;
     if(j===5&&u>430&&u<1985)k=xeRub165;
     if(j>=12&&u>=901&&u<=2329)k=C.roof;
     if(n===H.n&&j>=14)k=C.hood;
     if(j===4&&(u<430||u>1985))k=xeRub165;
     if(j===1&&((u>-380&&u<380)||(u>2033&&u<2793)))k=xeInk165;
     if(j===2&&((u>-380&&u<380)||(u>2033&&u<2793)))k=[.004,.006,.008];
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
       const col=j===8&&t===1?[.755,.77,.765]:k;
       face(s,sd>0?[l,r,R,L]:[l,L,R,r],col,n);
     }
    }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?638:582,end?3070:-620);
     for(let j=0;j<r.length-1;j++){
       const a=runs[end?rings.length-1:0][j]||[r[j],r[j+1]];
       for(let i=1;i<a.length;i++)face(B,(end?sd<0:sd>0)?[o,a[i-1],a[i]]:[o,a[i],a[i-1]],C.base,0);
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}

function shParts182(c,panels,num){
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
 const rows=D.shRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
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

 // Series 1 lamp panel. The lamps and grille stay with the body.
 const black=[.0035,.0045,.006],rib=[.069,.079,.088],seal=[.012,.014,.016],silver=[.538,.57,.58];
 const corners=(x,y,w,h,r)=>[[-w+r,-h],[w-r,-h],[w,-h+r],[w,h-r],[w-r,h],[-w+r,h],[-w,h-r],[-w,-h+r]].map(([a,b])=>[x+a,y+b]);
 const bezel=(x,y,u,w,h,stages,ref)=>{
  const loop=([v,z])=>corners(x,y,w/2+v,h/2+v,10+v*.3).map(([a,b])=>[a,b,u+z]);
  for(let j=1;j<stages.length;j++){
   const q=loop(stages[j-1]),t=loop(stages[j]);
   strip([...q,q[0]].map((v,i)=>[v,t[i%8]]),stages[j][2],ref,'lamp trim');
  }
 };
 mount('headlamps',0,'',()=>{
   box(0,690,-620,1434,219,13,black);
   rect(0,692,-628,848,206,shadow);
   for(const s of sides){
     const x=s*521;
     for(const k of [-1,1]){
       rect(s*389,691+k*103,-631,644,5,iron);
       rect(s*215,690+k*99,-638,430,5,rib);
     }
     box(x,691,-593,252,198,86,ink);
     bezel(x,691,-640,209,137,[[0,0],[3,-3,silver],[8,-4,chrome],[12,-3,iron],[15,0,ink],[18,1,iron],[23,8,dark]],front);
     lamp('head',[x,691,-642],1,0,209,137,{reflectorDepth:.091,cells:[['hdip','head',0,1,0,1]]});
     for(const dx of [-1,1])for(const dy of [-1,1])cyl([x+dx*114,691+dy*79,-644],[x+dx*114,691+dy*79,-646],3.1,ink,6,T);
     // Tall amber indicators bend around the ends of the lamp panel.
     const amberFace=[[641,-630],[649,-637],[712,-637],[730,-630],[742,-617],[749,-600],[750,-580]];
     for(const [h,t,col] of [[586,597,dark],[597,606,iron],[606,616,[.54,.085,.003]],[616,762,amber],[762,778,[.67,.121,.004]],[778,785,iron],[785,792,dark]]){
       strip(amberFace.map(([x,u])=>[[s*x,h,u],[s*x,t,u]]),col,outside,'corner lens');
     }
     for(let j=0;j<11;j++){
       const y=620+13*j;
       strip(amberFace.slice(1).map(([x,u])=>[[s*(x+1),y,u-1],[s*(x+1),y+2,u-1]]),[.625,.121,.005],outside,'prism');
     }
     for(const y of [629,748])cyl([s*678,y,-637],[s*678,y,-642],4,iron,6,T);
     box(s*639,691,-628,10,197,23,seal);
     box(s*401,691,-633,13,194,14,seal);
     for(let j=0;j<13;j++){
       const y=603+14.6*j;
       strip([[0,y,-634],[391*s,y,-634]].map(([a,h,d])=>[[a,h-4,d],[a,h+2,d-3]]),grille,front);
       rect(195*s,y+3,-638,390,1.65,rib);
     }
     for(const d of [61,131,198,265,337])rect(s*d,693,-631,4,190,rib);
   }
   box(0,690,-641,69,62,8,ink);
   ring(0,690,-649,19,[[0,0],[3,-1,silver],[5,0,iron]],16,front);
   rect(0,697,-651,23,4,silver);rect(0,688,-652,5,16,silver);
   for(const y of [575,799])rect(0,y,-628,1419,7,ink);
 });
 // Wraparound beams with separate rubber end caps and a pressed lower lip.
 mount('bumperF',0,'bumperF',()=>{
  for(const s of sides){
   const half=[[0,-621,0,-1],[276,-621,0,-1],[560,-616,0,-1],[676,-608,.1,-.994]];
   const corner=[[657,-608,0,-1],[727,-600,.16,-.99],[762,-584,.54,-.85],[772,-553,.93,-.36],[774,-506,1,0],[775,-430,1,0]];
   bumper(s,half,[[571,0],[578,44,iron],[569,66,rib],[504,68,dark],[493,68,ink],[445,65,seal],[436,58,ink],[441,0,black],[571,0,dark]],[0,.5,1.36]);
   bumper(s,corner,[[570,0],[583,17,iron],[573,45,seal],[545,52,dark],[457,51,dark],[432,40,ink],[439,0,black],[570,0,black]],[0,.5,1.63]);
   strip(half.map(([x,u])=>[[s*x,532,u-68],[s*x,537,u-68]]),iron,front,'bumper');
   // Cut air openings into the valance. Four return walls lead to a
   // recessed core under each side of the number plate.
   const levels=[[457,-648,751],[425,-657,753],[343,-669,769],[304,-681,790],[269,-686,796],[258,-687,798],[256,-651,785]];
   const pt=([y,u],x)=>[s*x,y,u+Math.max(0,x-498)*.067+Math.max(0,x-710)*.21];
   for(let j=1;j<levels.length;j++){
    const a=levels[j-1],b=levels[j],c=j<3?body:j===3?body:j===4?blue:j===5?dark:ink;
    const v=[0,248,305,549,642,a[2]],w=[0,248,305,549,642,b[2]];
    for(let k=0;k<5;k++){
     if(j===2&&(k===0||k===2)){
       const q=[pt(a,v[k]),pt(a,v[k+1]),pt(b,w[k+1]),pt(b,w[k])];
       const core=q.map(([x,y,u])=>[x*.984,y+(y<385?6:-6),u+29]);
       plate(core,black,front,'duct');
       for(let i=0;i<4;i++)if(k||i!==3)plate([q[i],q[(i+1)%4],core[(i+1)%4],core[i]],i===2?iron:seal,P(s*(v[k]+v[k+1])*.5,390,-689),'duct');
       for(let i=0;i<5;i++){
         const y=354+i*14;
         const line=[v[k]+3,v[k+1]-10].map(x=>pt([y,-643+i*1.85],x));
         strip(line.map(v=>[v,[v[0],y+3,v[2]]]),rib,front,'cooler');
       }
     }else plate([pt(a,v[k]),pt(a,v[k+1]),pt(b,w[k+1]),pt(b,w[k])],c,front,'bumper');
    }
    const side=r=>[s*(r[2]+10),r[0],-487],end=r=>[s*811,Math.max(r[0],250),-396];
    strip([[pt(a,a[2]),pt(b,b[2])],[side(a),side(b)],[end(a),end(b)]],c,outside,'bumper');
   }
  }
  box(0,452,-689,468,112,13,ink);
  rect(0,452,-697,460,104,white);tag('79 430',0,453,-699,1,13,ink);
  cyl([302,318,-586],[302,297,-692],9,iron);
  ring(302,279,-696,19,[[0,0],[8,0,sky]],12,front);
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
  for(const s of sides)for(const i of [0,1]){
   const x=s*(i?367:258),y=i?458:657,u=i?-816:-778;
   cyl([s*(i?431:198),552,-679],[x,y-51,u+58],12,iron);
   cyl([x,y,u+117],[x,y,u+64],61,ink,14);
   cyl([x,y,u+64],[x,y,u+7],96,dark,20);
   ring(x,y,u,89,[[0,0],[3,-3,chrome],[7,-2,iron],[10,8,ink]],20,front);
   lamp(i?'fog':'aux',[x,y,u],1,89,0,0,{face:'drive'});
  }
 });
 mount('bumperR',0,'bumperR',()=>{
  for(const s of sides){
   bumper(s,[[0,3068,0,1],[400,3068,0,1],[694,3056,.02,1],[747,3042,.46,.89],[768,3018,.89,.45],[777,2970,1,0],[779,2852,1,0]],
    [[565,0],[576,41,rib],[568,63,iron],[554,70,dark],[469,72,seal],[443,63,ink],[437,32,black],[446,0,dark],[565,0,dark]],[0,.503,-1.65]);
   box(s*497,571,3115,32,10,33,iron);
   box(s*475,498,3132,13,137,19,ink);
   cyl([s*492,407,3040],[s*493,391,3138],9,iron);
   ring(s*493,375,3140,17,[[0,0],[7,1,sky]],12,rear);
   strip([[0,3059],[575,3057],[694,3042],[735,3010]].map(([x,u])=>[[s*x,434,u],[s*x,364,u-32]]),body,rear,'bumper');
  }
 });
 mount('rearLights',0,'',()=>{
  box(0,687,3069,1487,190,12,blue);
  rect(0,789,3076,1456,6,sky,rear);
  rect(0,800,3075,1427,6,iron,rear);
  rect(0,682,3077,516,167,body,rear);
  box(0,684,3082,457,121,13,ink);
  rect(0,684,3090,445,109,[.94,.545,.022],rear);tag('79 430',0,684,3092,-1,14,ink);
  for(const s of sides){
   const x=s*530;
   box(x,687,3072,424,174,22,shadow);
   bezel(x,687,3087,394,143,[[0,0],[5,3,dark],[10,2,iron],[14,-4,seal]],rear);
   lamp('tail',[x,687,3091],-1,0,394,143,{cells:[
      ['tred','tail',0,.29,0,1],['rev','rev',.3,.515,0,.55],['tred','stop',.3,.515,.56,1],
      ['tred','stop',.525,.79,0,1],['tamb','none',.8,1,0,1]]});
   for(const t of [448,536,646])box(s*t,687,3092,4,145,2,dark);
   for(let i=0;i<6;i++)rect(x,631+i*22,3093,394,1.85,seal,rear);
   for(const t of [349,714])cyl([s*t,691,3092],[s*t,691,3095],4,silver,6,T);
   for(const [lo,hi,k] of [[604,615,dark],[615,755,amber],[755,768,ink]]){
    strip([[730,3091],[747,3083],[758,3054],[761,3015]].map(([x,u])=>[[s*x,lo,u],[s*x,hi,u]]),k,outside,'lens return');
   }
   box(s*242,674,3088,27,66,28,dark);
   rect(s*242,668,3103,17,25,chrome,rear);
   for(const q of [285,340,395,450,505])box(s*q,826,3073,39,8,3,iron);
  }
 });
 const bonnet=(x,u,d=0)=>[x,f(u,shHood182)-8*(x/f(u,[[-620,646],[-319,694],[547,708]]))**2+d,u];
 mount('bonnet',H,'',()=>{
  for(const s of sides){
   const path=range(-600,508);
   track(path.map(r=>mirror(r.pts[14],s)),5,ink,up);
   for(const u of [-600,508])track([14,16,18].map(j=>mirror(at(u)[j],s)),5,iron,up);
   // Two pressed edges run back to the scuttle.
   const fold=path.slice(1,-1).map(r=>bonnet(s*(539+(r.u+560)*.046),r.u,2));
   track(fold,11,[.54,.55,.54],up,[0,1,0],1);
   track(fold.map(q=>[q[0]+s*4,q[1],q[2]]),6,white,up,[0,1,0],2);
   const x=s*538,y=bonnet(x,-469)[1];
   cyl([x,y-3,-469],[x,y+5,-469],19,iron,12);
   cyl([x,y+5,-469],[x,y+12,-469],10,silver,8);
   cyl([x-18,y+13,-469],[x+17,y+14,-469],3,chrome,6,T);
   cyl([s*276,943,392],[s*276,953,392],7,ink,6);
  }
 });
 mount('scuttle',0,'',()=>{
   for(const s of sides){
     const q=u=>[s*268,xeLine165(u,shHood182),u];
     const v=(x,u)=>[x*s,q(u)[1]-8*(x/708)**2+3,u];
     strip([54,288,486].map(x=>[v(x,513),v(x,544)]),seal,up);
     for(let i=0;i<25;i++){
       const x=62+i*17;
       strip([x,x+4].map(x=>[v(x,514),v(x,542)].map(([a,b,c])=>[a,b+2,c])),iron,up);
     }
   }
 });
 mount('aerial',0,'',()=>{
   for(const [x,u,y,h] of [[0,1290,1398,382],[-21,2010,1392,456]]){
     cyl([x,y-10,u],[x,y+12,u],15,ink);
     cyl([x,y+10,u],[x,y+43,u],6,iron);
     cyl([x,y+41,u],[x-3,y+h,u+22],2.25,dark,5,T);
   }
 });
 // Only the glazed portion of the tailgate opens. The lower cross panel
 // carries the lock striker, number plate and separate combination lamps.
 mount('hatch',R,'',()=>{
   for(const s of sides){
     box(s*453,1321,2421,65,18,46,dark);
     const a=[s*453,1334,2411],b=[s*453,1298,2462];
     for(const j of [-1,1])cyl([a[0]+j*17,a[1],a[2]],[b[0]+j*17,b[1],b[2]],9,ink,6);
     cyl([s*453-33,1334,2411],[s*453+33,1334,2411],9,iron);
     cyl([s*453,1297,2463],[s*453,1306,2473],7,silver,6);
   }
   box(0,903,3026,167,22,29,ink);
   box(0,915,3039,152,6,8,iron);
   cyl([0,895,3037],[0,895,3048],9,silver,10);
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
  for(const [lo,hi,n,panel] of [[584,670,[0,.74,-.78],0],[2759,3016,[0,.83,.62],R]]){
    mount(panel?'hatch':'windscreen',panel,'',()=>{
     const sealLine=(v,w)=>{track(v,w,ink,outside,n,5,'seal');track(v,3,iron,outside,n,7,'seal')};
     for(const u of [lo,hi])sealLine([14,15,16,17,18].map(j=>point(at(u)[j])),panel?30:21);
     sealLine(range(lo,hi).map(r=>point(r.pts[14])),panel?27:20);
     if(!panel){
      const v=(i,t)=>point(at(637)[i].map((a,j)=>mix(a,at(670)[i][j],t)+n[j]*4));
      strip([14,15,16,17,18].map(i=>[v(i,.457),v(i,.925)]),white,front);
     }else{
      const q=range(2759,3016).slice(1,-1);
      // Glass side border just inside the sealing rubber.
      strip(q.map(r=>[point(r.pts[14],0,3),point(r.pts[14].map((v,j)=>mix(v,r.pts[15][j],.67)),0,3)]),dark,rear);
     }
    });
  }
  mount('gutter',0,'',()=>{
    const rain=range(584,2732).map(r=>point(r.pts[12],4));
    track(rain,13,ink,outside,sideN,4,'gutter');track(rain,6,alloy,outside,sideN,7,'gutter');
    const q=range(670,2732).map(r=>point(r.pts[13],4));
    track(q,8,iron,outside,sideN,4,'drip rail');
  });
  // Clip colour breaks to the faces on both sides of the swage.
  const wing=(a,b)=>{
   const nodes=r=>[...r.pts.slice(5,8),r.ledge,r.pts[8],r.step,r.pts[9]].map(v=>[...v,v[1],r.arch?v[0]-r.pts[7][0]:-10]);
   const cut=(p,bound,d,index=3)=>{
    const out=[];
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length],A=(a[index]-bound)*d,B=(b[index]-bound)*d;
      if(A>=0)out.push(a);
      if(A*B<0)out.push(a.map((x,j)=>mix(x,b[j],A/(A-B))));
    }
    return out;
   };
   const q=range(a,b).map(nodes);
   B.begin('paint',null,false,true);
   const paint=(tri,lo,hi,k)=>{
    const w=cut(cut(cut(tri,0,-1,4),lo,1),hi,-1).map(v=>P(s*(v[0]+2.4),v[1]+.5,v[2]));
    for(let i=2;i<w.length;i++){
     const a=w[0],b=w[i-1],c=w[i];
     if(Math.hypot(...ckCross(ckSub(a,b),ckSub(a,c)))<1e-7)continue;
     if(s>0)B.tri(a,b,c,k);else B.tri(a,c,b,k);
    }
   };
   for(let i=1;i<q.length;i++)for(let j=1;j<q[i].length;j++){
    const a=q[i-1],b=q[i];
    for(const tri of [[a[j-1],b[j-1],b[j]],[a[j-1],b[j],a[j]]]){
     paint(tri,596,602,sky);paint(tri,603,771,blue);paint(tri,776,786,sky);
    }
   }
   B.end();
  };
  mount('door',door,'',()=>{
    frame(670,1650);wing(508,1710);
    const bar=rows.find(r=>r.u===1650).pane;
    strip(bar.map((v,j)=>[point(v,4),point(rows.find(r=>r.u===1710).pane[j],4)]),ink,outside,'post');
    track(rows.find(r=>r.u===1710).pane.map(v=>point(v)),5,dark,outside,sideN,8);
    for(const u of [508,1710]){
     const row=rows.find(r=>r.u===u),q=row.pts;
     const shut=[q[6],q[7],row.ledge,q[8],row.step,q[9],q[10]];
     track(shut.map((v,i)=>[s*v[0],v[1],v[2]+(i<2?(u===508?21:-26):0)]),5,dark,outside,skin,4);
    }
    track(range(508,1710).map(r=>point(r.pts[6])),6,dark,outside,skin,4);
    track(range(508,1710).map(r=>point(r.pts[9])),4,iron,outside,skin,4);
    const decal=(u,v,y,z,k,d)=>strip([y,...[308,787,800,806].filter(h=>h>y&&h<z),z].map(h=>[side(u,h,d),side(v,h,d)]),k,outside,'door paint');
    for(const [d,k] of [[0,iron],[5,white]])decal(905+d,1391-d,344+d,888-d,k,7+d*.6);
    decal(911,1385,767,882,[.078,.145,.222],12);
    for(let i=0;i<8;i++)decal(944+i*51,976+i*51,804,850,i<6?white:blue,15);
    const stroke=(a,b,y,z)=>decal(1148+s*a,1148+s*b,y,z,ink,16);
    stroke(-77,-32,389,727);stroke(-188,-7,476,524);
    strip([[-166,521],[-91,727]].map(([x,y])=>[side(1148+s*(x-22),y,17),side(1148+s*(x+22),y,17)]),ink,outside);
    for(const y of [389,535,681])stroke(30,177,y,y+46);
    stroke(132,177,431,545);stroke(132,177,566,684);
    const w=side(1545,854)[0];
    box(w+s*4,850,1545,11,48,155,ink);
    box(w+s*14,862,1545,13,23,148,iron);
    box(w+s*21,869,1545,5,5,140,chrome);
    cyl([s*786,848,1662],[s*802,848,1662],12,alloy);
    cyl([s*802,848,1662],[s*805,848,1662],6,ink,6);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
   box(s*777,894,823,24,27,102,ink);
   cyl([s*779,897,817],[s*837,961,827],13,ink);
   const edge=[[-69,-21],[-57,-45],[50,-45],[70,-25],[70,24],[56,43],[-54,43],[-69,28]];
   const pt=([x,y],d,k)=>[s*(860+k*x),976+y*k,837+d-x*.21];
   const band=(d,h,g,b,k)=>strip([...edge,edge[0]].map(q=>[pt(q,d,h),pt(q,g,b)]),k,P(860*s,976,813),'mirror');
   band(-56,.61,-17,.97,ink);band(-17,.97,5,1,dark);band(5,1,9,.88,iron);
   for(const [d,k,h,ref] of [[-56,.61,dark,front],[8,.886,[.289,.361,.413],rear]]){
     B.begin('mirror',ref,false);
     for(let i=1;i<edge.length-1;i++)B.tri(...[0,i,i+1].map(j=>P(...pt(edge[j],d,k))),h);
     B.end();
   }
  });
  mount('quarter',0,'',()=>{
    frame(1710,2692);wing(-600,508);wing(1710,3045);
    track(range(1710,3016).map(r=>point(r.pts[9])),4,iron,outside,skin,5);
    // Three slanted extraction slots follow the solid C pillar.
    const onC=(t,h)=>[s*(768-Math.max(0,2260+432*t-2280)*.041-(h-928)*.366+9),h,2260+432*t+102];
    for(let i=0;i<3;i++){
     const t=.024+i*.225,y=1292-t*360;
     const pts=[onC(t,y),onC(t+.139,y-50)];
     track(pts,14,seal,outside,sideN,1);track(pts,4,iron,outside,sideN,2);
    }
    if(s===-1){
     cyl([-757,854,2832],[-782,854,2832],46,iron,16);
     cyl([-782,854,2832],[-785,854,2832],42,body,16);
     box(-787,854,2832,4,7,39,dark);
    }
    for(const ax of [0,2413]){
      const arc=range(ax-380,ax+380);
      track(arc.map(r=>point(r.pts[4])),8,ink,outside,skin,2);
      track(arc.map(r=>point(r.pts[5])),3,iron,outside,skin,2);
      track(arc.map(r=>point(r.pts[7])),3,iron,outside,skin,4);
      for(let j=1;j<arc.length;j+=2){
       const v=arc[j].pts[7],p=point(v,4);
       cyl(p,[p[0]+s*3,p[1]+1,p[2]],4.4,iron,6,T);
      }
    }
    for(const [u,w] of [[397,201],[2821,211]]){
      const q=(x,y)=>[s*x,y,u+(260-y)*.34];
      const flap=[q(844-w,296),q(843,296),q(842,66),q(842-w,66)];
      plate(flap,dark,rear,'flap');plate(flap.map(v=>[v[0],v[1],v[2]-4]),ink,front,'flap');
      plate([q(850-w,249),q(827,249),q(827,237),q(850-w,237)].map(v=>[v[0],v[1],v[2]+2]),iron,rear,'flap');
    }
  });
 }
}

function shRim182(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.039:.025),o=pt(-1,0,0),silver=[.58,.601,.614],grey=[.198,.218,.226],rim=[.79,.795,.81],b=xeRub165;
 B.end();B.begin("rim",o,false);
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.019,0,a),pt(back-.019,r-.009,a),pt(back-.019,r-.009,d),b,null,o);
   B.quad(pt(xf,r,a),pt(xf,r,d),pt(xf+.005,r-.009,d),pt(xf+.005,r-.009,a),rim,null,o);
   B.quad(pt(xf+.005,r-.009,a),pt(xf+.005,r-.009,d),pt(back,r-.023,d),pt(back,r-.023,a),grey,null,o);
   B.quad(pt(back,r-.023,a),pt(back,r-.023,d),pt(back+.005,r-.034,d),pt(back+.005,r-.034,a),silver,null,o);
 }
 for(let j=0;j<8;j++){
   const t=j*Math.PI/4,d=t+Math.PI/4;
   const q=(a,l,k)=>pt(back+k,l,t+a);
   B.quad(q(0,.058,.016),pt(back+.016,.058,d),pt(back+.022,.039,d),q(0,.039,.022),grey,null,o);
   B.tri(q(0,0,.022),q(0,.039,.022),pt(back+.022,.039,d),silver,null,o);
   B.tri(q(0,0,.028),q(0,.022,.028),pt(back+.028,.022,d),grey,null,o);
   for(const sd of [1,-1]){
     const edge=(ang,l,k)=>q(sd*ang,l,k);
     B.quad(q(0,.051,.021),edge(.324,.05,.016),edge(.161,.089,.011),q(0,.089,.017),sd>0?rim:silver,null,o);
     B.quad(q(0,.089,.017),edge(.161,.089,.011),edge(.128,r-.029,.005),q(0,r-.027,.011),sd>0?silver:rim,null,o);
     B.quad(edge(.324,.05,.016),edge(.347,.052,-.006),edge(.143,r-.031,-.006),edge(.128,r-.029,.005),grey,null,o);
   }
   if(!(j%2))B.quad(q(.24,.041,.025),q(.27,.056,.024),q(.51,.056,.024),q(.54,.041,.025),b,null,o);
 }
}
