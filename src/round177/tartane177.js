// Build 177 – Tartane 16V. Group 4, late two-door works shell.
// u is measured aft of the front axle in mm. Registration 647 fixes
// the envelope and axle spacing. Intermediate sections follow photos.
function taStyle175(L){
 return {name:'Tartane 16V',ta175:true,ta176:true,ta177:true,layout:'Two-door saloon, front-mounted twin-cam four, rear-wheel drive',
  noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
  wipers:{x:[-.321,.304],len:.466,park:-.061,t:.117},frame:'black',flare:'box',rim:['spokes',4,'#d1d1c9'],rimIn:15,
  livery:{base:'#f4f3ee',band:'#154a96',pin:'#67afe2',hood:'#f4f3ee',roof:'#f4f3ee'},
  cockpit:{...G4_COCKPIT(),gauges:taGauges176(),halda:false,flatFloor:true,
    leverAt:[[.022,.151,.481],[.022,.402,.431]],hbAt:[[.123,.145,.276],[.123,.223,.069]]},aero:[],mudflaps:false,exhaust:{x:-.432,y:.249,r:.032,tip:.12}};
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
 Object.assign(H,{hinge:{p:p(0,794,-635),a:[1,0,0]},latch:p(0,887,394),stay:1.29,max:1.46,z0:a-.411,zEnd:a+.626});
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
     if(sd<0&&j===15&&u===3055){
       taPort177(B,v,R.n,k);
     }else face(s,v,k,n);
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
  for(const s of sides){
    box(s*247,883,3334,32,12,71,dark);
    cyl([s*247,890,3354],[s*247,849,3409],9,dark);
  }
 });
 // All underside mouldings use their own lid's panel number. Coordinates
 // use the same distance aft of the front axle as the exterior sections.
 for(const hood of [true,false])mount(hood?'bonnet inner':'deck inner',hood?H:R,'',()=>{
   const height=(x,u)=>f(u,hood?taHood175:taRear175)-10*(x/645)**2;
   const k=hood?[.046,.055,.07]:[.08,.095,.117],edge=[.14,.153,.174],back=[0,5,0];
   const v=(x,u,d)=>[x,height(x,u)-d,u];
   const skin=(x,y,l,h,d,col)=>plate([v(x,l,d),v(y,l,d),v(y,h,d),v(x,h,d)],col,back,'lining');
   const rib=(x,l,y,h,w)=>{
     const d=Math.hypot(x-y,l-h),a=(h-l)/d,b=(x-y)/d;
     const pairs=[[-w,5],[-w*.64,15],[w*.64,15],[w,5]].map(([t,e])=>[v(x+a*t,l+b*t,e),v(y+a*t,h+b*t,e)]);
     strip(pairs,edge,back,'reinforcement');
   };
   if(hood){
     const runs=[-611,-515,-267,129,397];
     for(let j=1;j<runs.length;j++)for(const side of sides)
       skin(0,side*617,runs[j-1],runs[j],5,k);
     for(const side of sides){
       for(let j=1;j<runs.length;j++)rib(side*604,runs[j-1],side*604,runs[j],17);
       rib(side*410,-526,side*310,-244,19);rib(side*310,-244,side*382,331,19);
       rib(side*382,331,side*582,253,18);
       rib(side*598,-462,side*409,-532,19);
       const x=side*354;box(x,779,-594,43,21,39,iron);
       cyl([x-27,775,-597],[x+27,775,-597],9,alloy,8);
     }
     for(const u of [-568,347])for(const s of sides)rib(0,u,s*606,u,u<0?37:19);
     for(let i=-5;i<=5;i++){
       const x=i*67,p=v(x,-569,14),t=v(x,-569,17);
       cyl(p,t,23,dark,12);cyl(t,v(x,-569,18),19,ink,12);
     }
     skin(-297,-69,96,193,8,ink);
     for(let i=0;i<12;i++)skin(-293+18*i,-291+18*i,98,192,10,iron);
     for(let i=0;i<6;i++)skin(-295,-71,99+15*i,101+15*i,11,iron);
     box(0,863,384,59,17,23,iron);
   }else{
     // Leave the service port and the fixed filler unobstructed.
     skin(-613,613,2883,2985,5,k);skin(-613,613,3125,3339,6,k);
     skin(-613,-533,2985,3125,6,k);skin(-359,613,2985,3125,6,k);
     for(const s of sides){
       rib(s*591,2898,s*591,3321,17);rib(s*16,2897,s*18,3320,19);
       rib(s*17,2933,s*563,2911,18);rib(s*18,3308,s*575,3307,18);
       rib(s*576,3303,s*449,3218,14);
       const x=516*s;box(x,904,2901,35,15,47,iron);
       cyl([x-24,902,2893],[x+24,902,2893],8,alloy);
     }
     for(let j=0;j<24;j++){
       const r=t=>[-446+81*Math.cos(t),3055+81*Math.sin(t)];
       const a=r(j*Math.PI/12),b=r((j+1)*Math.PI/12);rib(...a,...b,8);
     }
     box(0,866,3321,76,15,29,iron);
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
   taCard176(B,s);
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
// Driver's panel in millimetres relative to the upper edge. The two
// unpowered gauges are drawn with fixed pointers, with no animation bone.
function taGauges176(){
 return [[0,-75,51,1,2],[95,-47,26,3,3],[110,-120,26,10,7],
         [-95,-47,26,9,8],[-110,-120,26,0,0],[204,-52,25,0,0]]
 .map(([x,y,r,dial,bone],tile)=>({x:x/1000,y:y/1000,r:r/1000,dial,bone,tile,z:.021}));
}
const taScales176=[
 [0,100,10,2,139,-139,'GIRI × 100'],
 [0,8,2,1,147,33,'OLIO'],[50,150,25,5,147,33,'OLIO'],
 [40,130,30,10,147,33,'ACQUA'],[-50,50,25,5,62,-62,'AMP'],
 [0,4,1,.5,66,-66,'BENZINA']
];
function taAngle176(i,q){
 const a=taScales176[i];
 return (a[4]+(a[5]-a[4])*Math.max(0,Math.min(1,q)))*Math.PI/180;
}
const taTiles176=[[0,0,360],[360,0,200],[560,0,200],[760,0,200],[360,200,200],[560,200,200]];
const taLabels176=['LUCI','FARI','FARI SUPP.','POMPA 1','POMPA 2','VENTOLA','TERGI','ACQUA','START','ARIA','CALDO','LUCE NOTE','TWINMASTER','HALDA','BATTERIA','PONTE RADIO'];
function taPrint176(){
 if(taPrint176.tex)return taPrint176.tex;
 if(typeof document==='undefined'||!document.createElement)return null;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const g=cv.getContext('2d');if(!g)return null;
 const box=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
 const txt=(v,x,y,h,w,k='#ff7825')=>{
  g.font='bold '+h+'px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=k;g.fillText(v,x,y,w);
 };
 const arc=(a,b,r,t,k)=>{g.strokeStyle=k;g.lineWidth=t;g.beginPath();g.arc(0,0,r,a,b);g.stroke()};
 box(0,0,1024,512,'#06070a');
 taScales176.forEach(([lo,hi,step,small,,,title],i)=>{
   const [x,y,w]=taTiles176[i],ink='#ff7021',side=i>0&&i<4;
   g.save();g.translate(x+w/2,y+w/2);g.scale(w/300,w/300);
   const ang=v=>-Math.PI/2-taAngle176(i,(v-lo)/(hi-lo));
   arc(0,2*Math.PI,141,8,'#29282a');
   arc(ang(lo),ang(hi),131,2,ink);
   if(!i)arc(ang(carById('tartane_16v').redline/100),ang(100),131,9,'#f53613');
   if(i===1)arc(ang(0),ang(1.25),128,9,'#ec3411');
   if(i===3)arc(ang(110),ang(130),128,9,'#ec3411');
   for(let j=0;j<=Math.round((hi-lo)/small);j++){
     const v=lo+small*j,a=ang(v),major=j%Math.round(step/small)===0;
     const r=i?85:92;
     g.save();g.rotate(a);box(major?109:122,-1.6,major?23:10,major?4:2,ink);g.restore();
     if(major)txt(i===5?['0','¼','½','¾','4/4'][j/2]:v,r*Math.cos(a),r*Math.sin(a),i?26:22,i?51:39);
   }
   if(!i){
     txt(title,0,51,15,92);txt('VEGLIA',0,78,12,55);txt('BORLETTI',0,89,8,52);
     box(-19,-46,38,1,ink);
   }else{
     txt(title,side?61:0,side?-19:42,22,side?94:113,'#ddd7c9');
     if(side)txt(i===1?'kg/cm²':'°C',64,12,20,75);
     txt('VEGLIA',side?65:0,side?42:79,12,55);
   }
   g.restore();
 });
 taLabels176.forEach((v,i)=>{
   const x=i%8*128,y=400+56*(i>>3);
   box(x+2,y+2,124,52,i===12||i===13?'#18181c':'#af251b');
   txt(v,x+64,y+29,28,115,'#fff8e8');
 });
 for(let i=0;i<10;i++){
   const x=i*32;
   box(x+4,363,24,34,'#27292b');txt(i,x+16,381,25,20,'#f7f3e2');
 }
 const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;taPrint176.tex=tex;return tex;
}
// The upper register shares the stage odometer. The lower register starts
// again on crossing a split. All bookkeeping stays on the local display.
function taTrip176(m,G){
 const odo=Math.max(0,G.odo||0);
 let st=m.section176;
 if(!st||st.stage!==G.T||odo===0&&st.last>0)st=m.section176={stage:G.T,starts:[]};
 st.last=odo;
 let i=0;
 while(G.splits&&G.splits[i]>0)i++;
 if(st.starts.length>i)st.starts.length=i;
 while(st.starts.length<i)st.starts.push(odo);
 if(i&&st.starts[i-1]>odo)st.starts[i-1]=odo;
 m.leg176.value=(odo-(i?st.starts[i-1]:0))/1000;
}
function taClock176(b,g,xd,top,z){
 const x=xd+g.x,y=top+g.y,d=z-g.z,r=g.r,i=g.tile,n=i===0?40:24;
 const P=(a,h,t)=>[x-a,y+h,d-t],ring=(j,w,t)=>P(w*Math.cos(2*Math.PI*j/n),w*Math.sin(2*Math.PI*j/n),t);
 const [u,v,w]=taTiles176[i],pos=P(0,0,0),back=P(0,0,-.076);
 b.begin('gauge',back,false);
 b.dial=p=>[(u+w*.5+(x-p[0])*(w-3)/2/r)/1024,1-(v+w*.5+(y-p[1])*(w-3)/2/r)/512,40,1];
 for(let j=0;j<n;j++)b.tri(pos,ring(j,r,0),ring(j+1,r,0),[1,1,1]);
 b.end();b.dial=null;
 const metal=[.087,.09,.095],dark=[.016,.017,.019];
 b.begin('bezel',null,false,true);
 for(let j=0;j<n;j++){
   for(const [a,h,c,l,k] of [[0,0,.001,.005,dark],[.001,.005,.004,.006,metal],[.004,.006,.006,.002,[.052,.056,.063]],[.006,.002,.006,-.021,xeRub165]]){
     b.quad(ring(j,r+a,h),ring(j,r+c,l),ring(j+1,r+c,l),ring(j+1,r+a,h),k);
   }
 }
 b.end();
 const t=g.bone?0:taAngle176(i,i===4?.5:0),co=Math.cos(t),sn=Math.sin(t);
 const q=(a,h)=>P((a*co-h*sn)*r,(a*sn+h*co)*r,.0027),col=[1,.158,.009];
 b.bone=g.bone;b.glow=[...col,1];b.begin('pointer',back,false);
 b.quad(q(-.031,-.23),q(.031,-.23),q(.015,.89),q(-.015,.89),col);b.end();b.glow=null;b.bone=0;
 ckCyl(b,P(0,0,.0018),P(0,0,.005),.0044,dark,9,true);
 return {pos,rot:[0,Math.PI,0]};
}
// Folded competition fascia. Coordinates are mm across, down from the
// scuttle, and towards the occupants. One atlas covers all six instruments
// and the embossed tapes. The two registers use the car's existing shader.
function taDash176(b,xd,top,z,R,xf,y0,rows,a){
 const ink=[.006,.007,.008],blk=[.014,.015,.018],grain=[.022,.023,.027],steel=[.143,.151,.16],silver=[.49,.48,.45],ivory=[.73,.729,.668],rub=[.034,.036,.04],red=[.72,.018,.008],green=[.017,.255,.095],brass=[.335,.19,.072];
 const P=(x,y,d)=>[x*.001,top-y*.001,z-d*.001];
 const box=(x,y,d,w,h,t,k)=>ckBox(b,P(x,y,d),[w*.001,h*.001,t*.001],k);
 const rod=(p,q,r,k,n=6,cap=false)=>ckCyl(b,P(...p),P(...q),r*.001,k,n,cap);
 const stud=(x,y,d,l,r,k,n=8)=>rod([x,y,d],[x,y,d+l],r,k,n,true);
 const tile=(x,y,d,w,h,code,i=0)=>{
   b.begin(code===40?'tape':'register',P(x,y,-80),false);
   b.dial=p=>{
     const u=.5+(x-p[0]*1000)/w,v=.5+((p[1]-top)*1000+y)/h;
     return code===40?[(i%8*128+4+120*u)/1024,1-(400+56*(i>>3)+52-48*v)/512,40,0]:[u,v,code,1];
   };
   b.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,l])=>P(x+t*w/2,y+l*h/2,d)),ivory);
   b.end();b.dial=null;
 };
 const label=(x,y,i,w=38,d=2,h=9)=>tile(x,y,d,w,h,40,i);
 b.tag='hold';
 box(0,102,-55,1228,202,110,grain);
 box(0,4,-72,1232,11,201,blk);
 box(0,199,2,1225,8,11,ink);
 rod([-614,5,25],[614,5,25],6,rub,10,true);
 for(const s of [-1,1]){
   box(607*s,103,2,10,191,7,blk);
   box(239*s,-2,-128,324,4,31,ink);
   for(const h of [0,10])box(239*s,-5,-132+h,314,3,3,rub);
   for(const x of [100,374])box(s*x,-6,-126,5,3,30,steel);
   for(const y of [20,108,187])stud(607*s,y,5,4,4,silver,6);
   for(const x of [336,187])for(const y of [18,187])stud(s*x,y,0,3,3.3,steel,6);
 }
 // Charging light, master socket and radio isolator.
 for(const [x,y,k] of [[361,155,red],[421,146,blk],[560,128,blk],[-299,69,rub]]){
   stud(x,y,0,6,12,steel,12);stud(x,y,6,5,9,ink,12);stud(x,y,11,7,6,k,10);
 }
 label(361,176,14,45);label(560,152,15,55);label(-299,89,11,54);
 // Black toggle boots, plated nuts, levers and coloured end caps.
 for(const [i,x,y,k] of [[0,156,48,red],[1,108,48,ink],[2,60,48,green],[3,12,48,blk],[4,-36,48,blk],[5,-84,48,blk],[6,156,103,blk],[7,156,156,blk],[8,85,100,red]]){
   stud(x,y,0,7,11,steel,6);stud(x,y,7,6,8,ink);
   const t=i===0||i===3?-12:9;
   rod([x,y,12],[x,y+t,32],3,silver);rod([x,y+t*.59,23],[x,y+t,34],6.4,k,8,true);
   label(x,y+23,i,i===2?44:37);
 }
 // Heater slides, cable-driven knobs and lower air outlets.
 box(1,149,6,219,55,12,ink);
 for(const h of [126,172])box(1,h,14,216,4,7,steel);
 for(const x of [-103,105])box(x,150,14,5,45,7,steel);
 for(const [i,y,x] of [[9,141,68],[10,158,-56]]){
   box(1,y,15,186,4,4,rub);box(x,y,27,6,4,24,steel);box(x,y,39,14,10,12,rub);
   label(x,185,i,36);
 }
 box(0,250,-48,268,90,139,blk);
 for(const s of [-1,1]){
   const x=64*s;
   box(x,250,24,117,68,10,rub);box(x,250,30,107,58,4,ink);
   for(let j=-3;j<=3;j++)box(x+13*j,250,34,2,56,9,grain);
   for(let j=-2;j<=2;j++)box(x,250+j*11,39,102,2,10,rub);
   box(x+19*s,250,45,22,6,8,steel);
 }
 // Three banks of white relays and an open fuse rack with individual
 // ceramic inserts, brass spring clips and a short wiring loom.
 for(let j=0;j<3;j++){
   let y=43+58*j;
   box(-189,y,6,111,36,11,ink);
   for(const x of [-245,-133])stud(x,y,1,8,5,silver,6);
   for(let i=0;i<3;i++){
     let x=-157-32*i;
     box(x,y,20,28,28,28,ivory);box(x,y,35,24,24,3,[.58,.598,.566]);
   }
 }
 box(-252,222,0,240,42,29,blk);
 box(-252,222,15,238,37,5,steel);
 box(-252,222,19,212,35,5,ink);
 for(let j=0;j<16;j++){
   const x=-156-12.8*j;
   for(const y of [210,234])box(x,y,24,7,6,9,brass);
   rod([x,212,27],[x,232,29],3.9,j===3||j===9?ivory:green,6,true);
   const t=[brass,green,[.028,.052,.175],[.65,.32,.021],ink][j%5];
   const q=[.62*x-92,261+6*(j%3),-29];
   rod([x,239,4],q,1.5,t,4);rod(q,[-235,279,-92],1.5,t,4);
 }
 for(const x of [-363,-141])stud(x,222,17,8,7,silver,6);
 // Halda Twinmaster. Large upper and lower windows, paired right-hand
 // resets and two lateral shafts.
 box(-460,102,39,151,168,84,blk);
 box(-460,102,82,148,164,4,steel);box(-460,102,85,144,160,4,grain);
 label(-447,36,12,86,88,13);label(-421,170,13,43,88,12);
 for(const [y,i] of [[64,41],[127,42]]){
   box(-444,y,87,97,39,5,ink);box(-444,y,90,92,32,3,rub);
   tile(-444,y,92,86,24,i);
   stud(-452.6,y+11,92,1,1.3,ivory,7);
   stud(-511,y+10,86,8,12,silver,12);stud(-511,y+10,94,7,9,blk,12);stud(-511,y+10,101,3,4,steel,8);
   rod([-534,y,43],[-556,y,43],6,rub,6,true);
 }
 for(const x of [-455,-502]){stud(x,167,87,6,9,ink);stud(x,167,93,7,6,steel)}
 for(const x of [-394,-526])for(const h of [29,176])stud(x,h,87,2,2.8,silver,6);
 // Turn signal stalk, light dip and ignition barrel on the fixed column.
 const bar=(p,q,r,k,n=10)=>ckCyl(b,xf(p),xf(q),r,k,n,true);
 bar([0,0,.077],[0,0,.151],.046,ink,16);
 for(const h of [.084,.099,.135,.15])bar([0,0,h],[0,0,h+.006],.0475,h===.15?steel:rub,16);
 for(const s of [-1,1]){
   bar([s*.033,0,.121],[s*.129,.026,.103],.004,steel);
   bar([s*.123,.025,.104],[s*.169,.032,.093],.009,blk);
 }
 bar([-.028,-.017,.119],[-.066,-.026,.119],.017,steel);
 bar([-.066,-.026,.119],[-.069,-.027,.119],.012,ink);
 const joint=xf([0,-.154,.442]);
 bar([0,0,.221],[0,-.154,.442],.013,steel);
 ckCyl(b,joint,[xd,.476,.781],.015,steel,9,true);
 ckCyl(b,[xd,.476,.758],[xd,.476,.782],.028,ink,10,true);
 for(let i=0;i<4;i++){
   let x=xd*1000-61-i*6,k=[red,ink,brass,green][i];
   rod([x,187,44],[x-15,243,15],2,k,4);rod([x-15,243,15],[x-9,264,-110],2,k,4);
 }
 b.tag='footwell';
 taShell176(b,rows,a,R,xf);
 // Folded central tunnel. The gear pivot and boots share the top surface.
 const tunnel=[[-141,0],[-132,109],[-107,135],[-87,146],[87,146],[107,135],[132,109],[141,0]];
 {
  const z0=-.578,z1=.435;
  b.begin('tunnel',[0,y0+.03,0],false);
  const v=(j,d)=>[tunnel[j][0]*.001,y0+tunnel[j][1]*.001,d];
  for(let j=1;j<tunnel.length;j++)b.quad(v(j-1,z0),v(j,z0),v(j,z1),v(j-1,z1),j===3||j===5?grain:blk);
  b.end();
 }
 for(const v of [-.45,-.009,.193])ckBox(b,[0,y0+.146,v],[.176,.005,.013],rub);
 for(const s of [-1,1]){
  ckBox(b,[s*.397,y0+.007,.118],[.504,.013,1.23],blk);
  for(let i=0;i<5;i++)ckBox(b,[s*(.234+i*.077),y0+.015,.412],[.018,.006,.445],grain);
 }
 const foot=(x,y,t)=>[-.392+x,.396+y*.924+t*.382,.68+y*.382-t*.924];
 ckBox(b,[0,0,0],[.354,.315,.013],steel,null,p=>foot(...p));
 for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)
   ckCyl(b,foot(i*.047,j*.054,.006),foot(i*.047,j*.054,.008),.006,ink,7,true);
 for(const x of [-.15,.15])for(const y of [-.14,.14])ckCyl(b,foot(x,y,.006),foot(x,y,.014),.007,silver,6,true);
 b.tag='';
}
// The liners, pulls, latches and winders belong to the removable front doors.
function taCard176(B,s){
 const blk=[.012,.013,.016],felt=[.021,.022,.025],iron=[.14,.152,.157];
 const P=(x,y,z)=>[s*x*.001,y*.001,z*.001];
 const box=(x,y,z,w,h,d,k)=>ckBox(B,P(x,y,z),[w*.001,h*.001,d*.001],k);
 const pin=(x,y,z,w,r,k)=>ckCyl(B,P(x,y,z),P(x-w,y,z),r*.001,k,9,true);
 box(736,572,209,26,532,1098,blk);B.parts[B.parts.length-1].kind='innerCard';
 box(721,793,209,9,58,1097,felt);
 box(731,842,209,52,15,1097,blk);
 for(const y of [365,749,821])box(720,y,209,8,6,1092,blk);
 for(const z of [-295,169,716])for(const y of [345,764])pin(717,y,z,5,5,iron);
 pin(724,534,441,15,20,blk);
 ckCyl(B,P(707,534,441),P(701,486,385),.007,iron,7,true);
 pin(707,486,385,23,13,blk);
 box(720,662,474,13,36,105,blk);box(706,664,474,15,10,79,iron);
 for(const z of [19,157])box(704,591,z,44,33,29,blk);
 box(686,591,88,15,30,146,felt);
}
// Pressed two-arm wheel. The asymmetric windows are open all the way
// through the metal and the returns on their edges follow the dish.
function taWheel176(g,W,wl,wd,bone,lo){
 const face=[.033,.034,.039],edge=[.012,.013,.015],steel=[.23,.233,.239],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.41})),n,false,true);
 for(const s of [-1,1]){
   const end=s>0?97:139;
   const vertex=(x,y,d)=>g.v(wl(s*x/1000,y/1000,z-.013-.00014*(x-33)+.005*d),d?edge:face,.47,bone);
   const rows=[[29,46,0],[51,41,0],[58,39,11],[62,38,15],[end-5,30,9],[end,29,6],[end+3,28,0],[163,28,0],[173,31,0]];
   const a=rows.map(([x,w,h])=>[0,1].map(d=>[-w,-h,h,w].map(y=>vertex(x,y,d))));
   for(let j=1;j<a.length;j++){
     const p=a[j-1],q=a[j],hole=rows[j-1][2]||rows[j][2];
     for(const d of [0,1]){
       const f=(l,h)=>d?g.quad(p[d][l],q[d][l],q[d][h],p[d][h]):g.quad(p[d][h],q[d][h],q[d][l],p[d][l]);
       if(hole){f(0,1);f(2,3)}else f(0,3);
     }
     for(const k of hole?[0,1,2,3]:[0,3])g.quad(p[0][k],q[0][k],q[1][k],p[1][k]);
   }
 }
 const n=lo?14:30;
 boss(0,0,[[-.008,.054],[-.016,.054],[-.018,.051]],n,face);
 boss(0,0,[[-.018,.033],[-.025,.031]],n,edge);
 boss(0,0,[[-.025,.027],[-.027,.024]],n,steel);
 boss(0,0,[[-.027,.023],[-.029,.02]],n,[.58,.012,.006]);
 for(let j=0;j<6;j++){
   const a=j*Math.PI/3,x=.041*Math.cos(a),y=.041*Math.sin(a);
   boss(x,y,[[-.018,.005],[-.02,.0045]],8,edge);
   boss(x,y,[[-.02,.003],[-.021,.0027]],6,steel);
 }
 // The game car retains its own four-bar horn badge.
 for(const x of [-.009,-.003,.003,.009]){
   const p=(a,h)=>g.v(wl(x+a-h*.13,h,z-.0295),[.84,.773,.62],.38,bone);
   g.quad(p(-.0018,-.01),p(.0018,-.01),p(.0018,.01),p(-.0018,.01));
 }
}
function taShift176(g,o,bi,L,lo){
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],fix=[[bi.Fix,1]],silver=[.45,.455,.46],black=[.014,.015,.018];
 const shaft=(p,q,d,bone,n=9)=>{
   const a=cv3.sub(q,p),t=cv3.norm(a),u=cv3.norm(cv3.cross(t,X)),v=cv3.cross(t,u);
   g.loft(d.map(([l,r,k])=>({c:cv3.madd(p,t,l),X:u,Y:v,rx:r,ry:r,k,w:[[bone,1]],rh:.41})),lo?6:n,true,true);
 };
 const R=o.leverBase,T=o.leverTop,l=cv3.len(cv3.sub(T,R));
 shaft(R,T,[[0,.012,black],[.04,.009,black],[.048,.008,silver],[l-.021,.007,silver]],bi.Lever);
 shaft(R,T,[[l-.034,.012,black],[l-.021,.02,black],[l-.01,.028,black],[l+.004,.03,black],[l+.02,.023,black],[l+.028,.011,black]],bi.Lever,16);
 const count=lo?10:24;
 let last;
 for(const [h,r,f,c] of [[-.007,.084,0,silver],[.001,.085,0,black],[.01,.078,0,black],[.036,.064,.16,[.032,.032,.038]],[.025,.051,.21,black],[.046,.043,.42,[.027,.028,.031]],[.035,.031,.55,black],[.053,.012,1,black]]){
   const ring=[];
   for(let j=0;j<count;j++){
     const t=2*Math.PI*j/count,p=r*(1+Math.sin(5*t)*.096*(f>0&&f<1?1:0));
     ring.push(g.v([R[0]+p*Math.cos(t),R[1]+h+p*.17*Math.sin(4*t)*(f>0?1:0),R[2]+p*.87*Math.sin(t)-h*.2],c,.65,[[bi.Fix,1-f],[bi.Lever,f]]));
   }
   if(last)for(let j=0;j<count;j++){const i=(j+1)%count;g.quad(last[j],ring[j],ring[i],last[i])}
   last=ring;
 }
 const hb=o.hb,ln=cv3.len(cv3.sub(hb.top,hb.base));
 g.box(hb.base,X,Y,Z,[.012,.022,.045],L.bracket,.45,fix);
 shaft(hb.base,hb.top,[[0,.011,black],[ln-.119,.009,black],[ln-.111,.016,black],[ln-.01,.016,black],[ln,.014,black],[ln+.002,.006,silver],[ln+.012,.005,silver]],bi.HB);
 for(let i=0;i<3;i++){
   const p=o.pedals[i],k=bi['Pedal'+i],w=[[k,1]],h=i===2?.057:.036,r=i===2?.023:.035;
   shaft(p.hinge,p.pad,[[0,.009,L.bracket],[cv3.len(cv3.sub(p.pad,p.hinge)),.006,L.bracket]],k,6);
   g.box(p.pad,X,p.Y,p.N,[r,h,.006],i===2?silver:black,.53,w);
   for(let j=-2;j<=2;j++)g.box(cv3.at(p.pad,X,p.Y,p.N,j*r*.33,0,.007),X,p.Y,p.N,[.002,h-.004,.0017],i===2?L.bracket:[.066,.067,.07],.7,w);
 }
 for(const p of o.rests.slice(0,1))g.box(p.c,X,p.Y,p.N,[p.w,.08,.005],L.bracket,.6,fix);
}
function taBucket176(h,t){
 return [[0,.165,.077],[.076,.159,.134],[.135,.152,.154],[.215,.156,.145],
 [h-.13,.173,.108],[h-.071,.199,.116],[h-.012,.207,.13],[h+.028,.201,.11],
 [h+.067,.172,.075],[h+.089,.118,.047],[t-.075,.107,.043],[t-.03,.098,.042],[t-.009,.082,.031],[t,.058,.025]];
}
function taSeat176(g,O,rows,o,sd,limit,outMax,steps,w,vSlot){
 const welt=[.047,.049,.057],pad=[.021,.023,.029];
 const seam=(A,B,r)=>{
   const t=cv3.norm(cv3.sub(B,A)),X=cv3.norm(cv3.cross(t,[1,0,0])),Y=cv3.cross(t,X);
   g.loft([A,B].map(c=>({c,X,Y,rx:r,ry:r,k:welt,w,rh:.72})),4,false,false);
 };
 if(!g.lod){
  // Three separate foam sections with a gap below the harness slots.
  for(const [v,d] of [[.06,.095],[.158,.118],[.279,Math.max(.065,vSlot-.337)],[.7,.26]]){
   let row;
   for(const [u,h] of [[0,.001],[.13,.015],[.48,.022],[.88,.014],[1,.001]]){
     const q=[-1,-.82,0,.82,1].map(t=>{
       const p=v===.7?[o.x+t*.12,o.cushion+.003+t*t*.006+h,o.front-(1-u)*d-.018]:O(t*.122,v+u*d,.007+t*t*.006+h);
       return g.v(p,pad,.92,w);
     });
     if(row)for(let j=1;j<q.length;j++)g.quad(row[j-1],row[j],q[j],q[j-1]);
     row=q;
   }
  }
  for(const s of [-1,1]){
    let last;
    for(const [v,r,d] of rows){
      const p=O(s*(Math.min(r,s>0?outMax-.028:r)+.003),v,d+.005);
      if(last)seam(last,p,.0029);last=p;
    }
    last=null;
    for(const [t,h,d] of steps){
      const p=[o.x+sd*s*((s>0?limit:.225)-.025),o.cushion+h-d,o.back+.02+t*(o.front-o.back-.02)];
      if(last)seam(last,p,.003);last=p;
    }
  }
 }
}
function taRear176(b){
 const black=[.014,.015,.019],steel=[.027,.029,.032];
 ckBox(b,[0,.539,-.59],[1.25,.615,.017],black);
 ckBox(b,[0,.86,-1.017],[1.19,.014,.843],steel);
 for(const s of [-1,1]){
   ckBox(b,[s*.698,.578,-.578],[.034,.54,.462],black);
   ckBox(b,[s*.689,.816,-.588],[.044,.029,.466],steel);
   for(let j=0;j<4;j++)ckBox(b,[s*(.09+.147*j),.533,-.581],[.026,.474,.016],steel);
 }
}
function taCage176(b,I,N,F,at,tube,n,R){
 const dark=[.01,.011,.012],alloy=[.167,.169,.177],yellow=[.95,.553,.004];
 for(const s of [1,-1]){
   for(const p of [N.foot,N.aFoot]){
     const [x,y,z]=at(p,s);
     ckBox(b,[x,.241,z],[.084,.022,.095],alloy);
     for(const v of [-1,1])ckCyl(b,[x+.029*v,.244,z+.029],[x+.029*v,.253,z+.029],.007,dark,6,true);
     ckCyl(b,[x,.246,z],[x,.298,z],.026,I.cage,10,true);
   }
   const A=at(F[s].doorF,s),B=at(N.doorR,s);
   const sleeve=(l,h,r,k)=>ckCyl(b,cv3.lerp(A,B,l),cv3.lerp(A,B,h),r,k,10,true);
   sleeve(.035,.96,.025,dark);sleeve(.115,.329,.026,yellow);
   for(const t of [.132,.154,.291,.313])sleeve(t,t+.006,.0268,dark);
   for(const v of [.06,.49,.935])sleeve(v,v+.016,.0264,I.cage);
   tube(at(N.aFoot,s),at(N.foot,s),.017,I.cage,n);
   const stay=at(N.stay,s);
   ckBox(b,stay,[.09,.031,.071],alloy);
 }
 const bar=cv3.lerp(N.foot,N.top,.65);
 tube(at(bar,1),at(bar,-1),.017,I.cage,n);
}
function taShell176(b,rows,a,R,xf){
 const black=[.009,.01,.013],cloth=[.025,.026,.029],iron=[.089,.093,.097];
 const roof=rows.filter(v=>v.u>=578&&v.u<=2490);
 const p=(r,j,s)=>{const [x,y,z]=r.pts[j];return [s*x*.000995,(y-17)*.001,a-z*.001]};
 // Follow the car's transverse bows and retain the radiused cant rail.
 for(const s of [-1,1]){
   b.begin('lining',v=>[v[0],v[1]+1,v[2]],false);
   for(let i=1;i<roof.length;i++)for(let j=13;j<18;j++){
     const A=roof[i-1],B=roof[i];
     b.quad(p(A,j,s),p(B,j,s),p(B,j+1,s),p(A,j+1,s),j===13?black:cloth);
   }
   b.end();
   for(const i of [3,7,10])for(let j=14;j<18;j++)ckCyl(b,p(roof[i],j,s),p(roof[i],j+1,s),.004,black,5,false);
   for(const d of [-1,1]){
     const J=s>0?R.J.D:R.J.C;
     const end=cv3.at(J.H,J.X,J.U,J.F,.075*d*J.k,.6*J.k,-.24*J.k);
     const start=[end[0],.911,-.571];
     const v=(P,t)=>[P[0]+.03*t,P[1],P[2]];
     b.begin('webbing',null,false,true);
     b.quad(v(start,-1),v(start,1),v(end,1),v(end,-1),R.look.belt);
     b.end();
     ckCyl(b,v(start,-1),v(start,1),.021,black,10,true);
   }
   ckBox(b,[s*.408,.455,.778],[.474,.458,.013],black);
   for(let j=0;j<4;j++)ckBox(b,[s*(.237+j*.112),.444,.763],[.024,.357,.026],cloth);
   ckBox(b,[s*.385,.595,.737],[.424,.029,.034],black);
   ckBox(b,[s*.68,.478,.692],[.016,.471,.164],black);
 }
 // The flared nose of the tunnel closes around the transmission case,
 // including its underfloor sheet metal. Separate skins for the folds.
 const stations=[[.419,.138,.366],[.493,.178,.491],[.531,.178,.492],[.762,.178,.492]];
 const profile=([z,x,y])=>[[-x,.217],[-x,y-.01],[-x+.005,y],[x-.005,y],[x,y-.01],[x,.217]].map(([u,h])=>[u,h,z]);
 b.begin('gearboxCover',[0,.277,.6],false);
 for(let j=1;j<stations.length;j++){
   const A=profile(stations[j-1]),B=profile(stations[j]);
   for(let k=1;k<A.length;k++)b.quad(A[k-1],A[k],B[k],B[k-1],k===3?cloth:black);
 }
 b.end();
 ckBox(b,[0,.536,.711],[.337,.091,.062],black);
 for(const z of [.511,.618,.726]){
   ckBox(b,[0,.493,z],[.337,.006,.012],black);
   for(const x of [-.142,.142])ckCyl(b,[x,.494,z],[x,.5,z],.006,iron,6,true);
 }
 for(const s of [-1,1]){
   const A=xf([s*.027,0,.195]);
   ckCyl(b,A,[A[0],.655,.606],.009,iron,8,true);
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

// Split the planar deck quad into a removable ring and a fixed recessed
// filler. The outer perimeter is unchanged, with one shared inner loop.
function taPort177(B,v,n,k){
 const centre=[-.446,.909,-1.81],rim=[],rub=[.009,.011,.014];
 const tri=(p,q,r,c,id)=>{const i=B.pn.length;B.tri(p,q,r,c);B.pn.fill(id,i)};
 const angle=p=>Math.atan2(p[2]-centre[2],p[0]-centre[0]);
 const normal=ckCross(ckSub(v[1],v[0]),ckSub(v[2],v[0]));
 const y=(x,z)=>v[0][1]-((x-v[0][0])*normal[0]+(z-v[0][2])*normal[2])/normal[1];
 const radial=(a)=>{const x=centre[0]+.06*Math.cos(a),z=centre[2]+.06*Math.sin(a);return [x,y(x,z),z]};
 // Fan from the four corners to the adjoining quadrants. Each outer
 // deck edge remains a single edge shared by its neighbouring section.
 const angles=v.map((p,j)=>{
   const q=v[(j+1)%4],a=angle(p),b=angle(q);
   return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*.5;
 });
 for(let j=0;j<4;j++){
   const q=v[(j+1)%4],a=angles[j],b=angles[(j+1)%4],d=Math.atan2(Math.sin(b-a),Math.cos(b-a));
   tri(v[j],q,radial(a),k,n);
   for(let h=0;h<6;h++){
     const r=radial(a+d*h/6),s=radial(h===5?b:a+d*(h+1)/6);
     tri(q,s,r,k,n);rim.push(r);
   }
 }
 for(let i=0;i<rim.length;i++){
   const r=rim[i],s=rim[(i+1)%rim.length];
   const u=r=>[r[0],.882,r[2]],L=u(r),H=u(s);
   tri(r,s,H,rub,n);tri(r,H,L,rub,n);
   tri(L,H,[centre[0],.882,centre[2]],rub,0);
 }
}
// Tartane 16V • longitudinal twin-cam installation, body coordinates in mm.
// X is positive on the left, +Z forward. Axles at Z = ±1245 mm.
// Touring assemblies stay in the main batch. Build fine hardware on opening
// either lid or inspecting the underbody, using the deformable detail mesh.
function taBay177(B,service,out){
 const prev=[B.tag,B.unit],part=k=>{B.tag=k;B.unit='ta177.'+k};
 const black=[.007,.009,.012],rub=[.018,.021,.026],wall=[.033,.039,.044],steel=[.115,.134,.149],
 zinc=[.248,.263,.282],alloy=[.412,.455,.465],bright=[.694,.7,.68],brass=[.575,.322,.083],
 blue=[.009,.129,.478],edge=[.015,.212,.654],navy=[.006,.031,.112],green=[.043,.211,.139],
 red=[.64,.024,.009],orange=[.86,.068,.015],ivory=[.69,.632,.454],ceramic=[.592,.588,.55];
 const {add,sub,norm,madd,lerp,cross}=cv3, X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 const M=p=>p.map(t=>t*.001), box=(p,d,k,r)=>ckBox(B,M(p),M(d),k,r);
 const rod=(p,q,r,k,n=8,closed=true)=>ckCyl(B,M(p),M(q),r*.001,k,n,closed);
 const cap=(p,r,h,k,n,axis=Y)=>rod(p,madd(p,axis,h),r,k,n);
 const stud=(p,r=5,k=bright)=>{cap(p,r*1.36,1.6,steel,8);cap(add(p,[0,1.6,0]),r,4,k,6)};
 // Shared section rings on hose bends, casting shoulders and pressed lips.
 const sweep=(sections,N,close=true)=>{
   let u;
   const rings=sections.map(([p,r,k,v])=>{
     if(!u)u=norm(cross(v,Math.abs(v[1])>.91?X:Y));
     const w=norm(cross(v,u));u=cross(w,v);
     return Array.from({length:N},(_,i)=>{
       const a=i*2*Math.PI/N;return M(madd(madd(p,u,r*Math.cos(a)),w,r*Math.sin(a)));
     })
   });
   B.begin('turned',null,close,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<N;j++){
     const a=rings[i-1],b=rings[i],h=(j+1)%N;
     B.quad(a[j],a[h],b[h],b[j],sections[i][2]);
   }
   if(close)for(let i=1;i<N-1;i++){
     const a=rings[0],b=rings.at(-1);
     B.tri(a[0],a[i+1],a[i],sections[0][2]);B.tri(b[0],b[i],b[i+1],sections.at(-1)[2]);
   }
   B.end()
 };
 const lathe=(p,v,rs,n=12)=>sweep(rs.map(([d,r,k])=>[madd(p,v,d),r,k,v]),n);
 const line=(ps,r,k,n=6)=>sweep(ps.map((p,i)=>[p,r,k,norm(sub(ps[Math.min(ps.length-1,i+1)],ps[Math.max(0,i-1)]))]),n,false);
 const band=(a,b,t,w,r,k=alloy,n=8)=>{
   const p=lerp(a,b,t),v=norm(sub(b,a));rod(madd(p,v,-w*.5),madd(p,v,w*.5),r,k,n,false)
 };
 const hose=(ps,r,k=black,n=8)=>{
   line(ps,r,k,n);
   for(const a of [ps,ps.slice().reverse()])band(a[0],a[1],.45,Math.min(11,r*.81),r+1.6,bright,n);
 };
 // Horizontal, chamfered castings. Steps change width, length and finish.
 const casting=(x,z,rows)=>{
   const rings=rows.map(([y,w,l,r])=>[[-w+r,l],[w-r,l],[w,l-r],[w,-l+r],[w-r,-l],[-w+r,-l],[-w,-l+r],[-w,l-r]].map(([a,b])=>M([a+x,y,z+b])));
   B.begin('casting',null,true,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<8;j++){const a=rings[i-1],b=rings[i],h=(j+1)%8;B.quad(a[j],a[h],b[h],b[j],rows[i][4])}
   for(let i=1;i<7;i++){const a=rings[0],b=rings.at(-1);B.tri(a[0],a[i+1],a[i],rows[0][4]);B.tri(b[0],b[i],b[i+1],rows.at(-1)[4])}
   B.end()
 };

 const sides=[-1,1],pots=[1042,1137,1232,1327],fire=[-234,383,941];
 const honey=[.984,.538,.015],coral=[.314,.059,.023],forest=[.006,.131,.079],crank=[-21,425,1447];
 const plate=(ps,ref,k)=>{B.begin('plate',M(ref),false);B.quad(...ps.map(M),k);B.end()};
 const loop=(p,v,u,w,r,d,k,n=16)=>{
   line(Array.from({length:n+1},(_,i)=>madd(madd(p,u,r*Math.cos(2*i*Math.PI/n)),w,r*Math.sin(2*i*Math.PI/n))),d,k,5);
 };
 const studs=(x0,z,y,w,d)=>{for(const s of sides)for(const t of sides)stud([x0+s*w,y,z+t*d])};
 const crown=(i,s)=>[s*(i?466:389),i?801:783,i?-1245:1207];
 const endCap=(p,r,axis=Y)=>{
   lathe(p,axis,[[0,r,steel],[6,r,zinc],[9,r*.9,bright],[14,r*.83,alloy],[16,r*.68,bright]],16);
   box(add(p,[0,18,0]),[r*1.65,7,11],alloy);
 };
 const brace=s=>[s*340,798,1207];
 const bleed=(x,y,z)=>[[x,y,z],[x,y+16,z+17],[x-88,y+15,z+27],[x-108,y-19,z+28]];
 if(!service){
   part('inner wings');
   box([0,578,819],[755,498,17],rub);
   box([0,813,838],[1190,23,21],black);
   for(const s of sides){
     box([s*369,485,1232],[13,505,780],rub);
     box([s*507,757,1241],[287,4,803],wall);
     box([s*631,786,1244],[26,49,783],rub);
     box([s*500,718,1679],[277,18,108],rub);
     box([s*491,606,884],[247,270,21],wall);
     box([s*376,498,1688],[24,399,136],black);
     box([s*259,292,1221],[186,22,642],black);
     const x=s*389;
     casting(x,1207,[[755,109,130,46,rub],[763,101,118,43,wall],[776,83,97,39,rub],[781,59,65,29,rub]]);
     cap([x,775,1207],55,8,black,12);
     cap([x,783,1207],38,7,honey,12);
     const q=crown(1,s);
     rod([q[0],529,q[2]],q,45,wall,10);
     cap(q,48,11,rub,10);
   }
   part('laminated radiator');
   box([0,516,1719],[674,391,47],black);
   box([0,511,1692],[632,344,12],steel);
   box([0,721,1718],[693,28,53],wall);
   for(const s of sides)box([s*333,513,1713],[29,395,68],rub);
   box([0,738,1778],[1229,18,54],black);
   part('twin cam block');
   casting(-21,1170,[[231,127,268,29,wall],[273,132,268,23,steel],[298,131,264,24,zinc],[306,118,257,25,steel],[522,112,250,16,wall],[549,125,248,14,zinc]]);
   casting(-21,1181,[[544,133,236,13,zinc],[559,141,237,13,alloy],[649,138,232,14,zinc],[664,137,232,9,alloy]]);
   for(const s of sides){
     const x=-21+s*78;
     casting(x,1181,[[657,59,233,17,black],[668,62,234,12,alloy],[703,54,224,14,zinc],[725,45,213,17,steel],[728,39,209,14,alloy]]);
     rod([x,663,1416],[x,663,1461],66,steel,16);
   }
   part('timing drive');
   cap(crank,73,42,steel,14,Z);
   for(const [x,y] of [[-182,486],[159,451]])cap([x,y,1425],55,61,steel,12,Z);
   part('slide throttles');
   for(const z of pots)rod([104,601,z],[303,705,z],34,zinc,10,false);
   box([182,642,1185],[33,83,382],steel,[0,0,.48]);
   part('headers');
   for(let i=0;i<4;i++){
     const z=pots[i],t=i-1.5;
     line([[-149,597,z],[-198,590,z-3],[-242-11*i,556,z-13],[-258-13*i,505,z-48],[-247-14*i,460,985+36*i],[-232-19*t,406,950],fire],20,i%2?steel:zinc,7);
   }
   part('triangular brace');
   rod(brace(-1),brace(1),16,black,10);
   for(const s of sides)rod(brace(s),[s*116,750,1769],12,rub,8);
   part('expansion vessels');
   for(const s of sides){
     const x=s*477;
     casting(x,1479,[[754,76,104,14,steel],[764,85,115,16,wall],[781,83,112,16,[.337,.287,.169]],[790,79,108,18,ivory],[794,71,99,18,[.49,.432,.246]]]);
   }
 }
 // A shaped cell wraps around the separate cylindrical dry-sump vessel.
 // The filler is offset to the right. Its catch tray stays below the deck.
 const oil=[23,440,-1816],filler=[-446,774,-1810];
 if(!service){
   part('boot pan');
   box([0,384,-1824],[1149,20,393],black);
   box([0,607,-1514],[975,431,28],wall);
   box([0,621,-2028],[1128,457,18],rub);
   for(const s of sides){
     box([s*585,595,-1837],[28,424,392],rub);
     box([s*543,785,-1612],[176,45,97],wall);
     box([s*618,819,-1850],[73,25,477],rub);
     box([s*567,417,-1819],[44,46,328],wall);
   }
   part('fuel cell');
   casting(-416,-1783,[[399,105,110,19,steel],[423,114,133,19,zinc],[747,114,134,13,alloy],[764,109,130,13,zinc],[774,92,113,14,alloy]]);
   // Sections along X define the concave front wall, including the
   // narrow transition between the centre vessel and filler tower.
   const back=[[249,-1654],[133,-1654],[68,-1641],[-24,-1646],[-97,-1667],[-167,-1715],[-216,-1783],[-256,-1896],[-318,-1914],[-347,-1914]];
   B.begin('fuelCell',null,true,true);
   const q=(i,k)=>M([back[i][0],[482,482,769,769][k],k===0||k===3?-1533:back[i][1]]);
   for(let i=1;i<back.length;i++)for(let k=0;k<4;k++){
     let h=(k+1)%4;B.quad(q(i-1,k),q(i,k),q(i,h),q(i-1,h),[steel,alloy,bright,zinc][k]);
   }
   B.quad(q(0,0),q(0,1),q(0,2),q(0,3),steel);
   const n=back.length-1;B.quad(q(n,3),q(n,2),q(n,1),q(n,0),steel);B.end();
   lathe(filler,Y,[[0,63,steel],[31,61,black],[50,80,steel],[66,80,black],[69,74,zinc]],14);
   // The neck fits below the return in the boot lid. The quick release
   // handle and cap stay fixed to the tank when the lid opens.
   lathe([-446,883,-1810],Y,[[0,46,steel],[4,47,alloy],[8,43,bright],[11,34,alloy]],18);
   box([-446,897,-1810],[74,7,14],bright);
   for(const s of sides)stud([-446+36*s,890,-1810],4.5,steel);
   part('oil tank');
   lathe(oil,Y,[[0,57,wall],[70,61,steel],[102,124,zinc],[303,125,zinc],[309,123,alloy],[312,119,steel]],20);
   part('pump rack');
   box([391,419,-1774],[249,45,349],rub);
   box([375,549,-1558],[234,282,41],black);
 }
 if(service){
   part('cam boxes');
   const bolt=(p,r,d,k)=>{cap(p,r,5,k,6,d)};
   for(const s of sides){
     const x=-21+s*78;
     for(const u of sides){
       box([x+u*37,729,1186],[3,3,399],zinc);
       box([x+u*42,727,1186],[4,4,396],bright);
       for(const z of [980,1080,1196,1294,1385]){
         cap([x+u*54,665,z],10,23,alloy,8);
         cap([x+u*54,688,z],8,4,steel,10);cap([x+u*54,692,z],6,6,bright,6);
       }
     }
     for(const z of [982,1381])stud([x,728,z],6);
     for(const z of pots){
       box([-21+s*139,605,z],[9,94,12],alloy);
       box([-21+s*113,432,z],[21,223,13],steel);
     }
     line([[-21+s*98,393,1172],[s*200,323,1180],[s*287,231,1184]],26,steel);
     cap([s*281,202,1184],41,42,black);
   }
   // Small cast numerals on the cam covers, built into the 3D geometry.
   const digits=['1111110','0110000','1101101','1111001','0110011','1011011','1011111'];
   for(const s of sides){
     const x=-21+s*78;
     for(const [d,z] of [[1,1145],[6,1171]]){
       for(let j=0;j<7;j++)if(digits[d][j]==='1'){
         const [u,v,w,l]=[[-16,0,4,17],[-8,9,16,4],[8,9,16,4],[16,0,4,17],[8,-9,16,4],[-8,-9,16,4],[0,0,4,17]][j];
         box([x+u,730,z+v],[w,5,l],zinc);
       }
     }
     for(const i of sides)rod([x-17,730,1202+i*12],[x+17,730,1202],2.6,zinc,5);
   }
   lathe([-99,726,1339],Y,[[0,32,zinc],[5,34,wall],[10,31,alloy],[16,27,bright],[18,14,zinc]],12);
   for(let h=0;h<6;h++){
     let a=h*Math.PI/3;cap([-99+30*Math.cos(a),732,1339+30*Math.sin(a)],6,10,alloy,7);
   }
   part('distributor');
   lathe([-178,540,936],Y,[[0,29,zinc],[68,26,steel],[76,46,zinc],[112,47,wall],[123,52,coral],[166,48,coral],[175,39,coral]],16);
   const cable=[.006,.061,.044];
   for(const [i,z] of pots.entries()){
     const a=(i+.5)*1.57,x=-178+29*Math.cos(a),v=936+29*Math.sin(a);
     cap([x,706,v],11,23,coral);cap([x,727,v],9,14,brass);
     cap([-21,658,z],16,18,black,10);cap([-21,676,z],11,14,steel,10);
     line([[x,739,v],[x,755,v+21],[-95+9*i,763,1001+i*10],[-35+8*i,753,1024+7*i],[-34+8*i,744,z-15],[-21,729,z],[-21,685,z]],4.2,cable,6);
     box([-33+i*8,746,1081],[5,9,10],rub);
   }
   cap([-178,714,936],9,19,brass);
   hose([[-178,730,936],[-207,748,921],[-271,734,922],[-296,661,893]],5,cable,6);
   rod([-296,560,892],[-296,672,892],26,wall,10);
   part('Kugelfischer');
   // Four injector hard lines leave the metering pump in four separate runs.
   casting(219,1360,[[399,47,83,12,steel],[456,52,90,13,alloy],[516,43,76,12,steel],[528,43,75,9,zinc]]);
   cap([219,464,1436],40,41,wall,12,Z);
   rod([173,550,984],[173,550,1380],9,brass);
   for(let i=0;i<4;i++){
     const z=pots[i],p=1307+[0,3,1,2][i]*29;
     const normX=norm([1,.519,0]),rise=norm([-.519,1,0]);
     cap([233,524,p],9,23,brass,6);
     cap([164,671,z],8,23,zinc,6);
     line([[233,546,p],[258+5*i,559,p],[261+5*i,572,z+19],[216,602,z+17],[197,678,z+18],[180,697,z+9],[164,693,z]],3,brass,6);
     part('trumpets');
     const base=[113,605,z],end=madd(base,normX,220);
     lathe(base,normX,[[0,37,steel],[17,39,alloy],[21,41,zinc],[47,35,alloy],[74,35,steel],[78,39,steel],[103,40,alloy],[109,37,steel],[127,35,zinc],[139,34,alloy],[192,40,ceramic],[206,44,zinc],[215,46,brass],[222,45,alloy],[222.4,40,black]],18);
     // Crossed guard wires stand proud of a dark throat on each bell.
     for(let k=-4;k<=4;k++){
       const o=k*8,t=Math.sqrt(40*40-o*o);
       for(const [U,V] of [[rise,Z],[Z,rise]]){
         const q=madd(madd(end,U,o),normX,4);
         line([madd(q,V,-t),madd(q,normX,8*(1-Math.abs(k)/6)),madd(q,V,t)],.89,k%2?zinc:steel,3);
       }
     }
     band(base,end,.65,6,38,brass,12);band(base,end,.54,7,38,steel,12);
     const b0=[199,699,z];rod([175,672,z],b0,6,wall);
     part('Kugelfischer');
   }
   rod([199,699,995],[199,699,1386],4,steel,8);
   for(const z of [1037,1150,1265,1331]){
     cap([199,699,z],9,13,brass,8,Z);
     rod([-149,596,z],[-174,591,z],27,wall,10);
     for(const s of sides)bolt([-163,596+s*28,z],5,[-1,0,0],bright);
   }
   hose([[199,699,995],[231,704,971],[265,689,901],[297,657,835]],4,rub,6);
   part('toothed pulleys');
   for(const x of [-99,57]){
     lathe([x,663,1455],Z,[[0,65,steel],[8,68,black],[12,63,zinc],[14,53,wall],[15,25,steel],[20,16,bright]],20);
     for(let k=0;k<6;k++){
       const t=k*Math.PI/3;
       rod([x,663,1471],[x+57*Math.cos(t),663+57*Math.sin(t),1471],7,zinc,6,true);
     }
     bolt([x,663,1475],11,Z,steel);
   }
   for(const [x,y,r] of [[-21,425,71],[-182,486,54],[159,451,54]]){
     lathe([x,y,1485],Z,[[0,r,wall],[7,r,steel],[12,r-4,rub],[17,r,zinc],[20,r-6,black],[22,19,zinc]],16);
     bolt([x,y,1506],12,Z,alloy);
   }
   // Timing belt and separate accessory belt with their own contact runs.
   for(const s of sides)rod([-21+s*139,654,1452],[-21+s*69,409,1452],6,rub,6);
   rod([-99,728,1452],[57,728,1452],6,black);
   for(const [u,v] of [[[-183,538], [158,502]], [[-224,455],[-43,358]], [[206,423],[12,361]]])rod([...u,1498],[...v,1498],5,black);
   part('radiator');
   for(let j=0;j<19;j++)box([0,363+16*j,1684],[622,4,5],wall);
   rod([0,524,1688],[0,524,1607],45,wall,14);
   for(let i=0;i<6;i++){
     const a=i*Math.PI/3;
     const pt=(r,t,v)=>[Math.cos(a+t)*r,524+Math.sin(a+t)*r,1627+v];
     plate([pt(37,0,0),pt(137,.11,-3),pt(151,.52,8),pt(38,.78,9)],[0,524,1710],honey);
   }
   cap([0,524,1597],37,19,honey,16,Z);bolt([0,524,1594],12,[0,0,-1],steel);
   loop([0,524,1645],Z,X,Y,158,7,rub,30);
   for(const s of sides){
     box([s*317,562,1676],[19,302,26],wall);
     hose([[s*341,646,1662],[s*310,652,1617],[s*280,595,1566],[s*181,552,1517],[s*65,552,1449]],19,rub,10);
     const w=s*455;
     box([w,675,1690],[139,80,53],steel);
     for(let i=-5;i<=5;i++)box([w+11*i,680,1659],[4,61,28],alloy);
   }
   cap([-203,731,1712],25,13,steel);endCap([-203,743,1712],26);
   hose([[-93,691,1418],[-95,699,1527],[-133,701,1586],[-218,702,1637],[-223,705,1691]],21,rub,11);
   hose([[233,373,1686],[227,340,1567],[115,325,1519],[62,346,1425]],18,rub);
   part('brace mounts');
   for(const s of sides){
     const [x,y,z]=crown(0,s);
     cap([x,y+3,z],30,9,honey,14);cap([x,y+11,z],18,9,steel,12);cap([x,y+20,z],10,8,bright,6);
     for(let j=0;j<4;j++){
       const a=(j+.5)*Math.PI/2;
       stud([x+43*Math.cos(a),y,z+43*Math.sin(a)],5,steel);
     }
     box([s*342,782,1207],[46,9,78],steel);
     cap([s*340,787,1207],21,17,wall,10);stud([s*340,804,1207],7);
     const rear=brace(s),front=[s*116,750,1769];
     for(const t of [.12,.842])band(front,rear,t,21,14,steel);
     box([s*116,749,1768],[79,11,33],steel);stud([s*116,755,1768],6);
     for(const z of [923,1040,1394,1598])stud([s*629,811,z],5,zinc);
   }
   rod([-108,798,1207],[108,798,1207],19,forest,12,true);
   for(const x of [-108,108]){rod([x-6,798,1207],[x+6,798,1207],21,steel,12,true);cap([x,817,1207],6,6,bright,6)}
   part('inner wing fittings');
   for(const s of sides){
     const q=(x,y,z)=>[s*x,y,z];
     // Pressed turret shoulders, bolted flange, pinch seam and cable clips.
     for(const x of [548,584])rod(q(x,759,1016),q(x,759,1345),4,black);
     line([q(613,768,866),q(608,766,1115),q(609,766,1403),q(591,765,1629)],5,black,8);
     for(const z of [1026,1118,1282,1380,1530]){
       box(q(609,768,z),[19,6,11],steel);stud(q(602,771,z),3,zinc);
     }
     line([q(362,762,906),q(364,763,1052),q(309,766,1104),q(291,763,1152),q(293,763,1262),q(337,763,1317),q(363,762,1353),q(366,762,1625)],4,rub,7);
     for(let i=-2;i<=2;i++){
       const a=i*.74;
       stud(q(392+76*Math.cos(a),770,1207+98*Math.sin(a)),4,steel);
     }
     for(const z of [1068,1351]){
       cap(q(469,758,z),14,5,black,10);cap(q(469,763,z),8,4,steel,6)
     }
     const x=477*s;
     for(const z of [1389,1551])for(const u of sides){
       box([x+u*83,767,z],[10,17,22],steel);stud([x+u*83,775,z],4,zinc);
     }
     for(let j=0;j<3;j++)box([x+55*s,782,1444+j*22],[6,5,11],brass);
     // Twin horn bells and the heat sink behind the front valance.
     for(let h=0;h<2;h++){
       const x=s*(407+h*114);
       lathe([x,666,1774],[0,0,-1],[[0,38,wall],[22,46,steel],[26,43,brass],[39,38,[.169,.091,.041]],[53,24,black],[69,18,steel]],12);
     }
     hose([q(540,668,1713),q(586,706,1662),q(589,768,1544),q(591,769,1333),q(586,772,1154),q(571,777,921)],4.5,rub);
   }
   part('vessels');
   for(const s of sides){
     const x=s*477;
     cap([x,793,1467],29,6,wall);cap([x,799,1467],26,12,ivory,12);
     cap([x,811,1467],13,4,s>0?steel:honey,10);
     hose([[x,788,1585],[s*392,800,1611],[s*288,762,1624],[s*268,720,1657],[s*271,710,1696]],6,forest,7);
     for(const v of sides)stud([x+v*62,770,1591],4,zinc);
   }
   for(let j=0;j<2;j++){
     const x=476+j*64;
     casting(x,938,[[755,27,46,8,steel],[772,31,51,9,ivory],[819,29,45,12,ivory],[825,22,38,7,ceramic]]);
     cap([x,822,942],18,13,black,10);
     hose([[x,780,909],[x-18,791,887],[x-61,786,866],[305+j*15,700,848]],5,black,6);
   }
   part('electrics');
   box([-471,779,968],[171,40,103],rub);
   for(let i=0;i<4;i++){
     const x=-532+38*i;
     box([x,804,971],[25,21,36],steel);box([x,816,974],[22,4,27],black);
     line([[x,801,953],[x+7,801,927],[-384,814,898],[-243,814,882],[-178,740,939]],2.4,[red,rub,forest,brass][i]);
   }
   for(const x of [-327,326])for(const z of [933,1493])stud([x,292,z],6);
 }
 if(service){
   part('filler tray');
   lathe(filler,Y,[[65,71,black],[69,81,zinc],[72,84,alloy],[76,83,wall],[76,66,black],[84,50,rub],[99,47,zinc],[106,44,steel]],20);
   hose([[-503,838,-1810],[-541,826,-1771],[-551,775,-1651],[-388,764,-1578],[-331,757,-1582]],8,black);
   hose([[-445,832,-1739],[-439,850,-1719],[-392,863,-1718],[-359,850,-1734],[-364,833,-1769]],8,rub,8);
   for(const x of [-519,-366])stud([x,845,-1833],4,alloy);
   part('oil fittings');
   const O=(x,y,z)=>add(oil,[x,y,z]);
   for(const [y,r] of [[105,124],[127,126],[295,126],[308,124]])cap(O(0,y,0),r,4,y===127?steel:bright,22);
   cap(O(0,311,-47),39,12,wall,12);endCap(O(0,322,-47),39);
   cap(O(0,311,54),32,6,steel,14);cap(O(0,317,54),28,5,zinc,14);
   for(const s of sides){
     const x=s*65;
     rod(O(x,306,43),[s*151,838,-1590],5,wall);
     cap(O(x,312,43),8,8,brass,6);
     rod(O(x,62,0),O(124*s,-34,0),11,steel);
     box(O(124*s,-37,0),[57,12,39],zinc);
     stud(O(135*s,-31,0),6);
   }
   for(let i=0;i<10;i++){
     const a=i*Math.PI/5;
     cap(O(108*Math.cos(a),312,108*Math.sin(a)),3.7,4,bright,6);
   }
   // Pressure and scavenge lines return to the forward bulkhead. Sleeve
   // bands follow the actual direction changes on each length of hose.
   const pipes=[ [O(115,244,5),[204,716,-1780],[284,759,-1660],[316,786,-1573],[329,775,-1514]],
    [O(116,132,-3),[195,511,-1815],[216,442,-1750],[219,421,-1531]],
    [O(-120,260,0),[-129,715,-1802],[-156,636,-1795],[-165,485,-1742],[-154,434,-1516]] ];
   pipes.forEach((ps,i)=>{
     hose(ps,i?10:13,i?black:steel,9);
     for(let j=1;j<ps.length;j++)for(let n=0;n<4;n++)band(ps[j-1],ps[j],.15+n*.219,5,i?11:14,i?wall:n%2?coral:zinc,8);
     const v=norm(sub(ps[1],ps[0]));
     lathe(ps[0],v,[[0,18,steel],[18,18,bright],[24,17,brass],[39,17,zinc],[46,14,wall]],6);
   });
   part('cell straps');
   const points=[[249,-1654],[133,-1654],[68,-1641],[-24,-1646],[-97,-1667],[-167,-1715],[-216,-1783],[-256,-1896],[-318,-1914],[-492,-1914]];
   for(let j=1;j<points.length;j++){
     const v=(i,y)=>[points[i][0],y,points[i][1]-3];
     rod(v(j-1,756),v(j,756),4.5,steel,6,false);
     for(const h of [0,.5])rod(lerp(v(j-1,740),v(j,740),h),lerp(v(j-1,740),v(j,740),h).map((a,i)=>a-(i===2?7:0)),4,zinc,6);
   }
   for(const x of [-487,-334]){
     box([x,594,-1918],[12,317,8],steel);box([x,435,-1929],[54,14,43],zinc);
     stud([x,443,-1941],6);
   }
   for(const x of [-487,-341])for(let i=0;i<5;i++){
     cap([x,481+64*i,-1923],4,5,zinc,6,[0,0,-1]);
   }
   for(const i of [-1,1]){
     cap([-417+i*68,772,-1896],10,8,steel,8);
     stud([-417+i*68,780,-1896],5,alloy);
   }
   hose([[-504,717,-1823],[-544,742,-1798],[-551,737,-1638],[-466,662,-1526]],7,rub);
   part('fuel lines');
   // Low, horizontal pump, clamped upper filter and return on the left.
   lathe([471,561,-1652],Y,[[0,12,zinc],[17,13,wall],[25,32,black],[91,34,rub],[98,31,wall],[107,8,steel]],12);
   cap([471,623,-1652],35,15,steel,14);
   box([463,633,-1613],[65,13,78],rub);
   rod([330,681,-1588],[484,690,-1665],9,steel);
   for(let i=0;i<9;i++)stud([336+i*17,687+i,-1591-i*8.5],3,wall);
   hose([[472,665,-1652],[483,706,-1653],[437,721,-1595],[292,706,-1595],[225,701,-1618]],6,black);
   hose([[471,571,-1652],[465,541,-1697],[415,546,-1738],[385,548,-1814],[390,518,-1840]],8,steel);
   line([[340,516,-1839],[319,482,-1770],[325,528,-1662],[354,605,-1602],[368,615,-1575]],3,rub,6);
   box([369,604,-1591],[38,58,27],rub);
   for(let i=0;i<2;i++)stud([362+i*15,632,-1598],4,zinc);
   lathe([302,516,-1839],X,[[0,11,brass],[25,13,steel],[36,28,wall],[46,30,alloy],[134,29,zinc],[144,30,steel],[156,9,brass]],14);
   for(const x of [359,423]){
     rod([x,516,-1846],[x+8,516,-1846],30,steel);
     box([x,467,-1839],[18,61,42],wall);stud([x,442,-1814],5);
   }
   hose([[301,516,-1839],[266,520,-1851],[249,537,-1793],[254,638,-1640],[233,665,-1629]],7,black);
   hose([[454,516,-1839],[514,529,-1838],[521,548,-1758],[476,587,-1707],[458,599,-1656]],6,rub);
   part('boot ribs');
   for(const s of sides){
     for(let i=0;i<4;i++)box([s*(172+i*104),394,-1791],[24,12,366],wall);
     box([s*554,599,-1949],[38,404,25],wall);
     for(const z of [-2010,-1960,-1910,-1870,-1669])stud([s*561,806,z],5,steel);
     rod([s*526,801,-1641],[s*515,879,-1620],11,steel,8);
   }
   box([0,853,-1629],[1155,24,26],rub);
   box([0,835,-2017],[1094,26,38],wall);
   for(let j=0;j<11;j++)stud([-480+96*j,848,-2010],5,zinc);
   box([0,850,-2013],[90,10,42],steel);
   // Flanges and reinforcing ribs on the existing five-speed case,
   // the propeller shaft, differential and its mounting crossmember.
   part('gearcase');
   for(let j=0;j<5;j++){
     const z=631+j*43;
     const y=250+(z-627)*.19,r=j===4?147:109;
     const p=(i,d)=>M([Math.sin(i*Math.PI/8)*r,y+d*.14+Math.max(186-y,Math.cos(i*Math.PI/8)*r),z+d]);
     // The lower flange sits flat above the transmission skid.
     B.begin('flange',null,false,true);
     for(let i=0;i<16;i++)B.quad(p(i,0),p(i,7),p(i+1,7),p(i+1,0),alloy);
     B.end();
   }
   for(const s of sides){
     for(const h of [-36,0,36])rod([s*94,251+h,623],[s*99,281+h,774],5,zinc,6);
     rod([s*110,293,812],[s*146,305,873],9,steel);
   }
   part('differential carrier');
   for(const s of sides){
     const d=[s,0,0];
     lathe([s*74,280,-1245],d,[[0,82,steel],[13,86,zinc],[16,80,steel],[43,72,alloy],[67,66,wall],[73,70,zinc],[92,57,steel]],14);
     for(let j=0;j<8;j++){
       const a=Math.PI*j/4;
       cap([s*116,280+66*Math.sin(a),-1245+66*Math.cos(a)],6,11,bright,6,d);
     }
     rod([s*76,318,-1257],[s*297,267,-1100],19,steel);
     rod([s*297,267,-1100],[s*298,202,-1102],28,wall,10);
     rod([s*168,228,-1450],[s*302,225,-1426],15,steel);
     rod([s*299,225,-1417],[s*397,205,-847],15,wall);
     rod([s*299,202,1392],[s*357,226,1610],16,wall);
     cap([s*357,216,1610],21,24,zinc);
   }
   for(const y of [222,246,270,294,318,342])box([0,y,-1356],[127,5,23],steel);
 }

 B.tag=prev[0];B.unit=prev[1];
 if(!service)return {x0:-.171,x1:.129,z0:1.437,z1:.855,y0:.24,top:.741,axis169:'z',gb:null,ex:[M(fire)]};
}
// The 647 competition arms use separate metal eyes. The rear lower
// triangle and toe link follow the same upright as the rear drive joint.
function taStrut177({i,q,qn,qb,z,ht,tube,pa,pb,seat,sc,top,LBJ,C,front,along,mix}){
 const part=(name,a,b,r,k,n=8)=>tube(a,b,r,k,{n,cap:true,ta177:name,wheel:i});
 const segment=(name,a,b,u,v,r,k,n)=>part(name,mix(a,b,u),mix(a,b,v),r,k,n);
 const sleeve=(a,b,l,r,k)=>part('joint sleeve',a,along(a,b,l),r,k);
 const pivot=(a,b)=>{sleeve(a,b,.042,.026,C.hat);segment('rose joint',a,b,.12,.19,.018,C.disc,6)};
 const hub=q(.052,0,0);
 part('stub carrier',hub,mix(LBJ,sc,.52),.039,C.up,10);
 part('lower clamp',along(sc,top,-.062),along(sc,top,.025),.034,C.up,10);
 for(const d of [.013,.027])part('locking ring',along(seat,sc,d),along(seat,sc,d+.008),.041,C.hat,12);
 part('top flange',along(top,sc,.01),along(top,sc,.023),.055,C.hat,12);
 if(front){
   const joint=qb(.294,.19,z-.032),lug=mix(LBJ,joint,.29),forward=qb(.357,.226,z+.365);
   part('track control arm',LBJ,joint,.021,C.arm);
   segment('lower rib',LBJ,joint,.21,.79,.026,C.up,7);
   part('compression strut',lug,forward,.013,C.arm);
   segment('adjuster',lug,forward,.58,.73,.016,C.disc,6);
   pivot(joint,LBJ);pivot(forward,lug);
   return lug;
 }
 const f=qb(.397,.205,z+.398),r=qb(.172,.228,z-.205);
 part('front leg',LBJ,f,.018,C.arm);
 part('rear leg',LBJ,r,.018,C.arm);
 const a=mix(LBJ,f,.56),b=mix(LBJ,r,.62);
 part('bridge',a,b,.013,C.arm);
 part('web',mix(LBJ,f,.31),mix(a,b,.53),.011,C.arm);
 pivot(f,LBJ);pivot(r,LBJ);
 const offset=qn(.154,-.065,-.095),inner=qb(.148,.241,z-.213);
 part('steering ear',hub,offset,.022,C.up);
 part('toe link',offset,inner,.011,C.bar);
 segment('adjuster',offset,inner,.37,.62,.014,C.hat,6);
 pivot(offset,inner);pivot(inner,offset);
 return mix(LBJ,r,.32);
}
