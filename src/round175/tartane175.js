// Build 175 – Tartane 16V. Group 4, late two-door works shell.
// u is measured aft of the front axle in mm. Registration 647 fixes
// the envelope and axle spacing. Intermediate sections follow photos.
function taStyle175(L){
 return {name:'Tartane 16V',ta175:true,layout:'Two-door saloon, front-mounted twin-cam four, rear-wheel drive',
  noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
  wipers:{x:[-.321,.304],len:.466,park:-.061,t:.117},frame:'black',flare:'box',rim:['spokes',4,'#d1d1c9'],rimIn:15,
  livery:{base:'#f4f3ee',band:'#154a96',pin:'#67afe2',hood:'#f4f3ee',roof:'#f4f3ee'},
  cockpit:{...G4_COCKPIT(),speedo:300,gauges:taGauges175()},aero:[],mudflaps:false,exhaust:{x:-.432,y:.249,r:.032,tip:.12}};
}
const taArc175=[[-379,244],[-361,381],[-341,482],[-310,556],[-267,617],[-208,665],[-129,690],[0,696],[129,690],[208,665],[267,617],[310,556],[341,482],[361,381],[379,244]];
const taStations175=[[-666,0],[-626,0],[-515,0],[-434,0],...taArc175,
 [411,0],[449,0],[532,0],[578,0],[837,0],[1102,0],[1352,0],[1568,0],[1613,0],[1676,0],[1758,0],[1936,0],[2064,0],
 ...taArc175.map(([u,h])=>[u+2490,h]),[2985,0],[3125,0],[3274,0],[3356,0],[3393,0]];
const taFlare175=[[-666,768],[-626,790],[-515,839],[-434,854],[-208,860],[129,860],[310,854],[379,836],[411,797],[449,787],[1613,787],[1676,796],[1758,819],[1936,847],[2111,856],[2282,860],[2698,860],[2869,848],[2985,830],[3125,795],[3274,767],[3393,742]];
const taHood175=[[-666,786],[-626,806],[-515,835],[-267,858],[129,880],[411,892],[494,894]];
const taRear175=[[2757,938],[2869,929],[3125,910],[3356,890],[3393,866]];
function taHull175({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,887,411),a:[-1,0,0]},latch:p(0,790,-615),stay:1.06,max:1.38,z0:a-.411,zEnd:a+.626});
 Object.assign(R,{id:'boot',kind:'boot',hatch:false,hinge:{p:p(0,929,2869),a:[1,0,0]},latch:p(0,869,3345),stay:1.31,max:1.53,z0:a-2.869,zEnd:a-3.356});
 for(const d of doors)Object.assign(d,{zF:a-.449,zR:a-1.613,hinge:{p:p(772*d.sd,536,450),a:[0,-d.sd,0]},latch:p(784*d.sd,732,1597)});
 const rows=D.taRows=taStations175.map(([u,arch])=>{
   const front=u<449,v=Math.abs(front?u:u-2490);
   const floor=f(u,[[-666,313],[-515,196],[-310,180],[2490,180],[2869,226],[3274,295],[3393,366]]);
   const wall=f(u,[[-666,384],[379,384],[449,568],[1936,568],[2111,516],[2869,516],[3356,550]]);
   const crown=r=>v<r?Math.ceil(417+Math.sqrt(r*r-v*v)):0;
   const tunnel=arch?Math.max(arch+7,crown(front?335:323)):0;
   const bottom=f(u,[[-666,348],[-515,253],[-379,244],[411,217],[1936,217],[2111,244],[2869,287],[3274,336],[3393,397]]);
   const low=arch?Math.max(arch,front?crown(303):crown(307),bottom):bottom;
   const w=f(u,taFlare175),wa=f(u,[[-666,736],[-515,755],[411,781],[1936,781],[2670,773],[3274,751],[3393,732]]);
   const h=f(u,[[-666,757],[-515,816],[-129,842],[494,860],[1676,864],[2282,873],[2698,898],[3274,875],[3393,835]]);
   const toe=arch?w:w-(u>=411&&u<=1613?34:16);
   const flare=arch||u<411||u>1676;
   const top=Math.max(tunnel+8,low+28,f(u,[[-666,524],[-515,510],[-379,629],[-310,715],[-208,773],[0,783],[208,773],[310,715],[379,576],[411,644],[1613,644],[1758,651],[1936,660],[2111,698],[2180,744],[2282,774],[2490,788],[2698,773],[2800,733],[2869,664],[3125,604],[3393,563]]));
   const edge=Math.min(top-9,low+21),x7=flare?w-9:w-2;
   const pts=[[0,floor],[wall,floor+1],[wall+3,arch?tunnel-4:bottom+1],[toe-13,arch?tunnel:bottom+5],[toe,low],[arch?w:toe+6,edge],
    [w,flare?m(edge,top,.57):293],[x7,top],[wa+4,top+32],[wa,h],[wa-31,h+16]].map(([x,y])=>[x,y,u]);
   const radii=[1,.82,.56,.28,0];
   if(u<532||u>2757){
     const fore=u<532,deck=f(u,fore?taHood175:taRear175),edgeX=f(u,fore?[[-666,634],[-267,653],[494,671]]:[[2757,668],[3393,642]]);
     const x=wa-30;
     pts[10]=[x,h+12,u];
     pts.push(pts[10],[edgeX+25,deck-12,u],[edgeX+9,deck-9,u]);
     for(const r of radii)pts.push([edgeX*r,deck-10*r*r,u]);
     if(u===-666||u===3393)for(const q of new Set(pts)){
       q[2]+=(fore?1:-1)*Math.max(q[0]-664,0)*.24;
       if(q[1]<486)q[2]+=(fore?1:-1)*(486-q[1])*(fore?.39:.32);
     }
   }else{
     // The belt, drip rail and centreline use distinct stations. This
     // keeps the quarter glass and the rear screen on separate planes.
     const base=f(u,[[532,883],[1676,886],[2361,899],[2757,919]]);
     const top=f(u,[[532,891],[578,1275],[837,1288],[1352,1296],[1758,1294],[2361,1281],[2490,1245],[2757,925]]);
     const xu=749-(top-base)*.299-(u>2361?(u-2361)*.072:0);
     const ut=f(u,[[532,531],[578,1021],[837,1055],[1102,1228],[1568,1592],[1613,1635],[1676,1695],[2064,1941],[2361,2093],[2490,2213],[2757,2754]]);
     const tt=f(u,[[532,515],[578,954],[837,1012],[1102,1196],[1352,1405],[1758,1756],[2064,1960],[2361,2146],[2490,2242],[2757,2708]]);
     const cr=f(u,[[532,902],[578,1311],[837,1342],[1102,1354],[1352,1360],[1758,1356],[2064,1351],[2361,1338],[2490,1289],[2757,938]]);
     const x=f(u,[[532,702],[578,586],[837,579],[1676,578],[2361,586],[2490,594],[2757,672]]);
     const bow=f(u,[[532,-42],[578,-21],[837,0],[2361,0],[2490,20],[2757,41]]);
     const slope=f(u,[[532,9],[578,19],[837,24],[2361,24],[2490,17],[2757,10]]);
     pts[10]=[u>2361?749-(u-2361)*.072:749,base,u];
     pts.push([xu,top,ut],[xu-4,top+13,ut-4],[x+11,cr-slope-1,tt]);
     for(const r of radii)pts.push([x*r,cr-slope*r*r,tt+bow*(1-r*r)]);
   }
   return {u,pts,arch};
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
    if(u<532||u>2757){r[11]=r[10];r[15]=r[14];r[17]=r[18]}
    return r;
   });
   const door=doors.find(d=>d.sd===sd).n;
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    for(let j=0;j<x.length-1;j++){
     const v=sd>0?[x[j],y[j],y[j+1],x[j+1]]:[x[j],x[j+1],y[j+1],y[j]];
     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>=449&&u<1613&&j>=6&&j<=9||u>578&&u<1613&&j===10)n=door;
     if(j>=14&&u>=-626&&u<411)n=H.n;
     if(j>=14&&u>=2869&&u<3356)n=R.n;
     const wind=u>532&&u<578||u>2490&&u<2757;
     if(j===10&&(u>578&&u<1568||u>1676&&u<2361)||j>=14&&wind){s=G;k=C.white;}
     if(j===13&&wind||j===10&&u>1568&&u<1676||j===11&&u>578&&u<2361)k=xeInk165;
     if(j===5&&u>411&&u<1676)k=xeRub165;
     if(j>=4&&j<10&&u>1613&&u<3274)k=j>=8?C.pin:C.band;
     if(j>=12&&u>=837&&u<=2361)k=C.roof;
     face(s,v,k,n);
    }
   }
   for(const end of [0,1]){
    const r=end?rings.at(-1):rings[0],o=p(0,end?626:588,end?3393:-666);
    for(let j=0;j<r.length-1;j++)face(B,(end?sd<0:sd>0)?[o,r[j],r[j+1]]:[o,r[j+1],r[j]],C.base,0);
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}

function taParts175(c,panels,num){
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
 const rows=D.taRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==='boot').n;
 const body=C.base,sky=C.pin,chrome=[.69,.727,.73],shadow=[.004,.005,.007],grille=[.044,.053,.061],mix=xeMix165,f=xeLine165;
 const rect=(x,y,u,w,h,k,ref=front)=>plate([[x-w/2,y-h/2,u],[x+w/2,y-h/2,u],[x+w/2,y+h/2,u],[x-w/2,y+h/2,u]],k,ref);
 const ring=(x,y,u,r,sections,n,ref)=>{
   const v=(i,[dr,du])=>[x+(r+dr)*Math.cos(2*Math.PI*i/n),y+(r+dr)*Math.sin(2*Math.PI*i/n),u+du];
   for(let j=1;j<sections.length;j++)strip(Array.from({length:n+1},(_,i)=>[v(i,sections[j-1]),v(i,sections[j])]),sections[j][2],ref,'bezel');
 };
 // Four unequal reflectors within the full-width radiator frame.
 mount('headlamps',0,'',()=>{
   box(0,650,-665,1354,248,30,dark);
   rect(0,650,-681,1322,218,shadow);
   for(const y of [534,765])box(0,y,-684,1342,6,11,iron);
   for(let x=-280;x<=280;x+=40)rect(x,650,-682,4,211,grille);
   for(let j=0;j<12;j++){
    const y=547+j*18.6;
    box(0,y,-684,1316,7,5,j===6?iron:grille);
    rect(0,y+3,-687.4,1314,1.9,j===6?alloy:iron);
   }
   for(const s of sides){
    for(const [x,y,r] of [[391,649,88],[573,649,70]]){
     cyl([s*x,y,-671],[s*x,y,-693],r+9,shadow,18);
     ring(s*x,y,-699,r,[[0,0],[3,-2,chrome],[6,-1,iron],[9,3,dark],[12,12,ink]],20,front);
     lamp('head',[x*s,y,-699],1,r,0,0,{face:r>80?'drive':'hround'});
    }
    box(s*663,651,-685,8,221,10,iron);
    box(s*683,650,-658,24,255,48,body);
    cyl([s*751,717,-540],[s*778,717,-540],21,iron,10);
    cyl([s*778,717,-540],[s*784,717,-540],17,amber,10);
   }
   box(0,653,-690,137,39,14,alloy);
   for(let i=0;i<4;i++){
    const x=-65+32*i;
    plate([[x,638,-698],[x+25,638,-698],[x+34,668,-698],[x+9,668,-698]],blue,front);
   }
 });
 // A folded valance with a flared return into each wing. The two
 // brake ducts have their own throat walls behind the leading edge.
 mount('bumperF',0,'bumperF',()=>{
  const bands=[[526,-689,715],[500,-696,722],[453,-690,734],[350,-663,766],[318,-666,783],[293,-708,798],[241,-751,809],[220,-755,805],[209,-705,786],[224,-530,755]];
  for(const s of sides){
    const g=([y,u,w],x)=>[s*x,y,u+Math.max(0,x-530)*.079];
    const end=([y,u,w],i)=>[s*(w+27),y+Math.min(10,i*2),u+66];
    const side=([y,u,w],i)=>[s*(i>3?824:835),Math.max(y,255),-493];
    const wing=([y,u,w],i)=>[s*(i>3?846:844),Math.max(y,267),-426];
    for(let i=1;i<bands.length;i++){
      const a=bands[i-1],b=bands[i],k=i>7?dark:i>5?blue:i>4?sky:body;
      const A=x=>g(a,x),F=x=>g(b,x);
      const v=[0,300,520,a[2]],w=[0,300,520,b[2]];
      for(let j=0;j<3;j++){
       if(i===6&&j===1||i===3&&j===0)continue;
       plate([A(v[j]),A(v[j+1]),F(w[j+1]),F(w[j])],k,[0,.4,1.25],'bumper');
      }
      strip([[A(a[2]),F(b[2])],[end(a,i-1),end(b,i)],[side(a,i-1),side(b,i)],[wing(a,i-1),wing(b,i)]],k,P(0,400,-265),'bumper');
    }
    strip([[g(bands[0],0),[0,536,-663]],[g(bands[0],715),[s*715,538,-646]],[end(bands[0],0),[s*772,548,-577]]],body,up,'bumper');
    const wall=(x0,x1,y0,y1,u0,u1,depth)=>{
      const rim=[[x0,y0,u0],[x1,y0,u0],[x1,y1,u1],[x0,y1,u1]].map(([x,y,u])=>[x*s,y,u]);
      const inner=rim.map(([x,y,u])=>[x*.986,mix(y,(y0+y1)*.5,.22),u+depth]);
      for(let j=0;j<4;j++){
       if(j===3&&!x0)continue;
       const n=(j+1)%4;
       plate([rim[j],inner[j],inner[n],rim[n]],j===0?iron:dark,P(s*(j===1?1900:j===3?-500:(x0+x1)*.5),j===0?-450:j===2?1400:(y0+y1)*.5,(u0+u1)*.5),'duct');
      }
      plate(inner,shadow,front,'duct');
    };
    wall(300,520,241,293,-751,-708,34);
    wall(0,300,350,453,-663,-690,19);
    for(let j=0;j<5;j++)rect(s*145,360+j*18,-652-j*4.7,290,4,iron);
    box(s*532,404,-687,229,94,33,dark);
    box(s*532,404,-704,215,81,6,alloy);
    rect(s*532,404,-708,209,73,ink);
    for(const [x,w,k] of [[483,91,[.76,.758,.641]],[580,101,amber]]){
      rect(s*x,404,-709,w,64,k);
      for(let j=-3;j<=3;j++)rect(s*(x+j*11),406,-710,2,53,j%2?alloy:chrome);
    }
    cyl([s*270,311,-677],[s*270,325,-752],14,iron);
    cyl([s*270,366,-674],[s*270,366,-753],96,dark,16);
    ring(s*270,366,-760,85,[[0,0],[7,-3,chrome],[11,1,iron],[13,9,dark]],18,front);
    lamp('fog',[s*270,366,-760],1,85);
  }
  box(0,490,-697,308,64,7,ink);
 });
 // The optional night pair sits inboard of the standard lights.
 if(night)mount('lightPod',0,'lightPod',()=>{
   for(const s of sides){
    const x=s*131;
    cyl([x,330,-682],[x,329,-761],85,ink,14);
    cyl([x,329,-760],[x,329,-780],83,alloy,14);
    lamp('aux',[x,329,-783],1,77);
   }
 });
 mount('bumperR',0,'bumperR',()=>{
  const b=[[595,3391,710],[578,3420,724],[555,3426,729],[472,3416,731],[372,3361,723],[328,3302,703],[328,3193,670]];
  for(const s of sides){
   const row=([y,u,w])=>[[0,y,u],[s*549,y,u],[s*w,y,u-21],[s*(w+17),y+4,u-61],[s*752,y+8,3245]];
   for(let i=1;i<b.length;i++){
    const v=row(b[i-1]),w=row(b[i]);
    strip(v.map((pt,j)=>[pt,w[j]]),i===6?dark:body,P(0,620,2800),'bumper');
   }
  }
  rect(0,468,3421,478,68,blue,rear);
  rect(0,488,3423,478,14,sky,rear);
 });
 mount('rearLights',0,'',()=>{
   for(const s of sides){
    const x=541*s;
    box(x,713,3399,358,213,31,dark);
    box(x,713,3413,345,201,11,iron);
    rect(x,713,3420,339,197,ink,rear);
    lamp('tail',[x,713,3422],-1,0,331,186,{cells:[
      ['tred','tail',0,.51,.58,1],['tred','stop',.525,1,.58,1],
      ['rev','rev',0,.331,0,.398],['tred','tail',.346,.66,0,.398],['tamb','none',.675,1,0,.398]]});
    rect(x,712,3423,330,6,iron,rear);
    box(s*316,701,3412,56,98,49,dark);
    rect(s*316,706,3438,52,18,iron,rear);
    box(s*246,789,3408,24,84,18,dark);
    for(const y of [750,823])cyl([s*246,y,3412],[s*246,y,3421],13,alloy);
   }
   box(0,716,3396,435,159,14,alloy);
   box(0,716,3405,425,147,10,ink);
 });
 const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
 const tag=(digitsText,x,y,u,dir,sz)=>{
   for(let j=0;j<digitsText.length;j++)for(let t=0;t<15;t++)if(digitsText[j]!==' '&&digits[+digitsText[j]]?.[t]==='1'){
    const xx=x+dir*((j-(digitsText.length-1)*.5)*4.5+t%3-1)*sz,yy=y+(2-Math.floor(t/3))*sz,d=.51*sz;
    plate([[xx-d,yy-d,u],[xx+d,yy-d,u],[xx+d,yy+d,u],[xx-d,yy+d,u]],white,dir>0?front:rear);
   }
 };
 mount('bumperF',0,'bumperF',()=>tag('80 641',0,490,-702,1,10));
 mount('plate',0,'',()=>tag('80 1641',0,716,3413,-1,13));
 mount('exhaust',0,'exhaust',()=>{
  for(const x of [-464,-400]){
   cyl([-432,249,3382],[x,249,3478],31,iron,10);
   cyl([x,249,3474],[x,249,3485],31,alloy,12);
   cyl([x,249,3485],[x,249,3487],26,ink,12);
  }
 });
 // Body seams, bonded glass surrounds, and the blade over the rear window.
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
 // The intake is offset to the car's right. Follow the bonnet's
 // transverse crease instead of placing the grille on a flat pad.
 const top=(x,u,h=0)=>{
  const w=f(u,[[-666,634],[-267,653],[494,671]]);
  return [x,f(u,taHood175)-f(Math.abs(x)/w,[[0,0],[.56,3.136],[1,10]])+h,u];
 };
 mount('bonnet',H,'',()=>{
  cover(-626,411,iron);
  const U=[-575,-490,-213,37,204,262,301,314],W=[144,152,161,166,168,166,170,176],heights=[5,27,42,58,68,66,59,6];
  const Q=(i,u)=>{const x=-205+u*W[i],d=Math.abs(u);
    return top(x,U[i],3+heights[i]*f(d,[[0,1],[.87,.96],[.94,.89],[1.06,0]]))};
  for(const s of sides){
    for(const [l,r] of [[0,.87],[.87,.94],[.94,1.06]]){
     strip(U.map((u,i)=>[Q(i,s*l),Q(i,s*r)]),body,up,'scoop');
    }
    const w=-554*s;
    strip([-34,0,93,140,153].map((u,i)=>[top(w-51,u,[4,16,27,22,2][i]),top(w+51,u,[4,16,27,22,2][i])]),body,up,'scoop');
    for(let i=0;i<6;i++)strip([0,9].map(d=>[top(w-44,d+i*20,19+i*2.3),top(w+44,d+i*20,19+i*2.3)]),dark,up);
    for(const x of [-46,46]){
      strip([0,90,143].map((u,i)=>[top(w+x,u,1),top(w+x,u,[16,27,21][i])]),body,[.001*w,0,1.15]);
    }
    for(let j=0;j<11;j++){
     const x=s*(33+j*37);
     strip([335,389].map(u=>[top(x-9,u,4),top(x+9,u,4)]),grille,up,'vent');
    }
    for(const z of [-525,311]){
     const [x,y]=top(s*555,z,5);
     cyl([x,y-6,z],[x,y+2,z],26,iron,10);
     cyl([x,y+2,z],[x,y+5,z],19,chrome,10);
     box(x,y+8,z,13,7,51,dark);
    }
  }
  const grid=(x,u,h)=>top(x,u,f(u,[[37,58],[204,68],[262,66]])+h);
  strip([86,196,212].map(u=>[grid(-342,u,5),grid(-68,u,5)]),ink,up,'vent');
  for(let i=0;i<8;i++)strip([85+i*16,91+i*16].map(u=>[grid(-339,u,7),grid(-71,u,7)]),iron,up,'vent');
 });
 // Cross sections through the two swept spoilers including end caps.
 const spoiler=(prof,xs,curve,colours)=>{
  const q=(x,j)=>{const [u,h]=prof[j],r=(Math.abs(x)/xs.at(-1))**2;return [x,h-r*curve,u-r*5]};
  const v=(x,j)=>P(...q(x,j));
  B.begin('deflector',null,true,true);
  for(let j=0;j<prof.length;j++){
    const n=(j+1)%prof.length;
    for(let d=1;d<xs.length;d++){
     const l=xs[d-1],r=xs[d];
     B.quad(v(l,j),v(r,j),v(r,n),v(l,n),colours[j]);
    }
  }
  for(const s of sides){
    const x=s*xs.at(-1);
    for(let j=1;j<prof.length-1;j++)B.tri(v(x,0),v(x,s>0?j+1:j),v(x,s>0?j:j+1),colours[0]);
  }
  B.end();
 };
 mount('deck',R,'',()=>{
  cover(2869,3356,iron);
  spoiler([[3204,901],[3274,920],[3408,999],[3423,992],[3362,894],[3314,883]],[-676,-379,0,379,676],11,[body,body,sky,body,body,iron]);
  cyl([427,889,2994],[427,927,2994],94,dark,16);
  cyl([427,926,2994],[427,936,2994],84,alloy,16);
  cyl([427,935,2994],[427,945,2994],44,iron,12);
  box(427,949,2994,94,12,18,chrome);
  for(let j=0;j<8;j++){
    const t=.785398*j;
    cyl([427+71*Math.cos(t),936,2994+71*Math.sin(t)],[427+71*Math.cos(t),940,2994+71*Math.sin(t)],4,chrome,5);
  }
  for(const s of sides){
    box(s*247,883,3334,32,12,71,dark);
    cyl([s*247,890,3354],[s*247,849,3409],9,dark);
  }
 });
 mount('roof',0,'',()=>{
  spoiler([[1988,1343],[2070,1358],[2234,1360],[2256,1354],[2251,1325],[2151,1323]],[-628,-426,0,426,628],25,[sky,sky,blue,blue,dark,body]);
  cyl([0,1351,1399],[0,1373,1401],18,ink);
  cyl([0,1365,1400],[0,1562,1468],3,dark,5);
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
     for(let i=5;i<10;i++){
       cross(a[i],b[i],b[i+1]);cross(a[i],b[i+1],a[i+1]);
     }
   }
   return [s*(w+g),h,u];
  };
  const skin=[s,0,0],sideN=[s,.32,0];
  mount('windscreen',0,'',()=>{
   for(const [lo,hi,n] of [[532,578,[0,.77,-.84]],[2490,2757,[0,.85,.69]]]){
     const g=(points,width=20)=>track(points,width,ink,outside,n,10,'seal');
     for(const u of [lo,hi])g([14,15,16,17,18].map(j=>point(at(u)[j])));
     g(range(lo,hi).map(r=>point(r.pts[14])),22);
     if(lo===532){
       const v=(i,t)=>at(lo)[i].map((a,j)=>mix(a,at(hi)[i][j],t)+n[j]*10);
       strip([14,15,16,17,18].map(i=>[point(v(i,.842)),point(v(i,.97))]),blue,front);
       strip([14,15,16,17,18].map(i=>[point(v(i,.816)),point(v(i,.842))]),sky,front);
     }
   }
   track(range(578,2361).map(r=>point(r.pts[12])),13,dark,outside,sideN,7);
   track(range(578,2361).map(r=>point(r.pts[12])),5,alloy,outside,sideN,9);
  });
  const frame=(lo,hi)=>{
   const q=range(lo,hi);
   for(const j of [10,11])track(q.map(r=>point(r.pts[j])),18,ink,outside,sideN,10,'seal');
   for(const u of [lo,hi])track([10,11].map(j=>point(at(u)[j])),23,ink,outside,sideN,7,'seal');
  };
  mount('door',door,'',()=>{
   frame(578,1568);
   track([10,11].map(j=>point(at(837)[j])),18,ink,outside,sideN,8);
   for(const u of [449,1613])track(at(u).slice(6,11).map(v=>point(v)),6,iron,outside,skin,4);
   track(range(449,1613).map(r=>point(r.pts[6])),7,dark,outside,skin,4);
   track(range(449,1613).map(r=>point(r.pts[7])),5,iron,outside,skin,3);
   track(range(449,1613).map(r=>point(r.pts[9])),13,ink,outside,skin,6);
   // Two diagonal colour bands meet the blister at the door shut.
   const decal=(u,v,y,z,k,d)=>strip([y,...[644,676].filter(h=>h>y&&h<z),z].map(h=>[side(u,h,d),side(v,h,d)]),k,outside);
   strip([374,644,676,848].map(y=>[side(1540-(y-374)*1.67,y,5),side(1608,y,5)]),blue,outside);
   strip([426,644,676,848].map(y=>[side(1610-(y-426)*1.58,y,7),side(1610,y,7)]),sky,outside);
   for(const [a,h,k] of [[0,9,ink],[7,11,white]])decal(925+a,1366-a,366+a,856-a,k,h);
   decal(938,1353,765,842,blue,14);
   for(let i=0;i<6;i++)decal(983+i*56,1022+i*56,795,823,i<3?white:sky,17);
   const stroke=(a,b,y,z)=>decal(1145+s*a,1145+s*b,y,z,ink,16);
   stroke(-65,-21,414,723);stroke(-165,0,495,536);
   strip([[-145,535],[-81,723]].map(([x,y])=>[side(1145+s*(x-20),y,17),side(1145+s*(x+18),y,17)]),ink,outside);
   stroke(77,126,414,723);
   strip([[15,652],[81,723]].map(([x,y])=>[side(1145+s*x,y,17),side(1145+s*(x+39),y,17)]),ink,outside);
   for(let i=0;i<3;i++)decal(572+i*42,612+i*42,338,418,[[.029,.38,.211],white,[.77,.019,.02]][i],5);
   box(s*783,764,1477,17,52,163,dark);
   box(s*798,774,1477,21,19,144,iron);
   cyl([s*782,704,1530],[s*797,704,1530],14,chrome);
   cyl([s*797,704,1530],[s*799,704,1530],6,ink,6);
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
   const foot=[[s*758,890,617],[s*751,890,773],[s*726,967,789],[s*735,968,738]];
   plate(foot,dark,outside);
   cyl([s*742,907,708],[s*838,941,718],17,dark);
   const edge=[[-72,-22],[-51,-47],[46,-48],[74,-29],[81,22],[61,45],[-46,45],[-77,28]];
   const pt=([x,y],d,k)=>[s*(865+k*x),955+y*k,738+d-x*.18];
   const ring=(d,h,g,b,k)=>strip([...edge,edge[0]].map(q=>[pt(q,d,h),pt(q,g,b)]),k,P(865*s,955,718),'mirror');
   ring(-73,.35,-39,.98,ink);ring(-39,.98,4,1,dark);ring(4,1,7,.86,iron);
   for(const [d,k,h,ref] of [[-73,.35,dark,front],[5,.865,[.316,.386,.442],rear]]){
    B.begin('mirror',ref,false);
    for(let i=1;i<edge.length-1;i++)B.tri(...[0,i,i+1].map(j=>P(...pt(edge[j],d,k))),h);
    B.end();
   }
  });
  mount('quarter',0,'',()=>{
   frame(1676,2361);
   track(range(1676,2361).map(r=>point(r.pts[9])),12,ink,outside,skin,5);
   // A shallow ramp feeds an inset vertical intake on each rear wing.
   const outline=[[1696,350],[1757,604],[1983,604],[1961,349]];
   const lip=outline.map(([u,y],i)=>side(u,y,i<2?7:17));
   const base=outline.map(([u,y])=>side(u,y,2));
   for(const i of [0,1,2,3]){const j=(i+1)%4;plate([base[i],lip[i],lip[j],base[j]],blue,P(804*s,472,1835),'scoop')}
   plate(lip,grille,outside,'scoop');
   const ramp=[[1704,359],[1763,595],[1880,595],[1846,359]].map(([u,y],i)=>side(u,y,i<2?12:17));
   plate(ramp,blue,outside,'scoop');
   track([ramp[2],ramp[3]],7,sky,outside,skin,2);
   for(let j=0;j<7;j++){
    const y=368+32*j;
    plate([side(1860+j*4,y,21),side(1955+j*2,y,21),side(1955+j*2,y+5,21),side(1860+j*4,y+5,21)],iron,outside);
   }
   for(const u of [1693,1742])cyl(side(u,773,-5),side(u,773,8),5,chrome,6);
   // Reinforced mud guards attached behind the arch, away from the lids.
   for(const [u,w] of [[383,196],[2879,231]]){
     const q=(x,y)=>[s*x,y,u+(241-y)*.18];
     plate([q(854-w,261),q(850,261),q(862,82),q(852-w,82)],dark,rear,'flap');
     plate([q(854-w,261),q(850,261),q(862,82),q(852-w,82)].map(v=>[v[0],v[1],v[2]-2]),ink,front,'flap');
   }
  });
 }
}
// Six black-faced dials, the twin switch rows and the padded dash lip
// use the existing live instrument atlas and interior material.
function taGauges175(){
 return [[193,-70,26,9,7],[115,-70,27,3,8],[11,-77,60,1,2],[-105,-72,40,12,3],[-193,-68,27,10,9],[-267,-68,26,11,10]]
   .map(([x,y,r,dial,bone])=>({x:x*.001,y:y*.001,r:r*.001,dial,bone,z:.018}));
}
function taDash175(b,gs,xd,top,z){
 const ink=[.01,.012,.015],frame=[.055,.056,.062],rim=[.177,.181,.19],alloy=[.47,.49,.5];
 const block=(x,y,d,w,h,t,k)=>ckBox(b,[x,top+y,z-d],[w,h,t],k);
 block(xd-.035,-.087,.008,.558,.173,.014,ink);
 block(xd-.035,-.005,.021,.568,.016,.048,frame);
 for(const g of gs){
    const x=xd+g.x,y=top+g.y,rad=g.r;
    ckCyl(b,[x,y,z-.012],[x,y,z-.021],rad+.007,frame,16,true);
    ckCyl(b,[x,y,z-.021],[x,y,z-.023],rad+.002,rim,16,true);
 }
 for(let j=0;j<4;j++)block(xd-.268+j*.024,-.133,.02,.016,.013,.01,[[.91,.062,.02],[.84,.38,.03],[.054,.292,.177],[.89,.066,.018]][j]);
 block(-.079,-.091,.022,.252,.141,.039,rim);
 block(-.079,-.091,.043,.243,.134,.005,ink);
 for(const y of [-.068,-.124])for(let j=0;j<8;j++){
   const x=.019-j*.028;
   block(x,y+.021,.046,.019,.005,.003,alloy);
   block(x,y,.049,.018,.024,.008,frame);
   block(x,y+.004,.055,.011,.016,.007,j===0?[.64,.06,.022]:rim);
 }
}

function taRim175(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.044:.024),o=pt(-1,0,0),silver=[.58,.601,.614],grey=[.198,.218,.226],rim=[.79,.795,.81],b=xeRub165;
 B.end();B.begin("rim",o,false);
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.019,0,a),pt(back-.019,r-.009,a),pt(back-.019,r-.009,d),b,null,o);
   B.quad(pt(xf,r,a),pt(xf,r,d),pt(xf+.005,r-.009,d),pt(xf+.005,r-.009,a),rim,null,o);
   B.quad(pt(xf+.005,r-.009,a),pt(xf+.005,r-.009,d),pt(back,r-.023,d),pt(back,r-.023,a),grey,null,o);
   B.quad(pt(back,r-.023,a),pt(back,r-.023,d),pt(back+.005,r-.034,d),pt(back+.005,r-.034,a),silver,null,o);
 }
 for(let j=0;j<4;j++){
   const t=Math.PI*j/2,d=t+Math.PI/2;
   const q=(a,l,k)=>pt(back+k,l,t+a);
   B.quad(q(0,.063,.016),pt(back+.016,.063,d),pt(back+.023,.046,d),q(0,.046,.023),grey,null,o);
   B.tri(q(0,0,.023),q(0,.046,.023),pt(back+.023,.046,d),silver,null,o);
   B.tri(q(0,0,.026),q(0,.024,.027),pt(back+.027,.024,d),b,null,o);
   for(const sd of [1,-1]){
    B.quad(q(0,.054,.02),q(sd*.48,.052,.019),q(sd*.254,r-.031,.006),q(0,r-.027,.009),sd>0?rim:silver,null,o);
    B.quad(q(sd*.48,.052,.019),q(sd*.59,.055,-.006),q(sd*.306,r-.031,-.006),q(sd*.254,r-.031,.006),grey,null,o);
   }
   for(const s of [-1,1]){
    const a=.51*s; B.quad(q(a-.12,.036,.024),q(a-.09,.047,.022),q(a+.09,.047,.022),q(a+.12,.036,.024),b,null,o);
   }
   B.quad(q(-.16,.033,.026),q(-.13,.045,.026),q(.13,.045,.026),q(.16,.033,.026),b,null,o);
 }
}
