// Build 178. Pinnace 20 • Mk II Group 4 two-door.
// Body coordinates in mm, positive X on the left, U aft of the front axle.
function piStyle178(L){
 return {name:'Pinnace 20',pi178:true,layout:'Two-door saloon, front-mounted twin-cam four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.32,.294],len:.44,park:-.049,t:.121},frame:'black',flare:'box',rim:['spokes',8,'#b9bfc4'],rimIn:13,
   livery:{base:'#f5f5ef',band:'#132f74',pin:'#388ace',roof:'#f5f5ef',hood:'#f5f5ef'},
   cockpit:{...G4_COCKPIT(),cage:'full',flatFloor:true},aero:[],mudflaps:false,
   exhaust:{x:-.391,y:.251,r:.031,tip:.109}};
}
const piArc178=[[-380,257],[-360,392],[-334,496],[-299,572],[-252,630],[-192,671],[-118,696],[0,705],[118,696],[192,671],[252,630],[299,572],[334,496],[360,392],[380,257]];
const piStations178=[[-596,0],[-576,0],[-560,0],[-515,0],[-431,0],...piArc178,
 [437,0],[486,0],[526,0],[612,0],[673,0],[917,0],[1216,0],[1460,0],[1590,0],[1722,0],[1776,0],[1828,0],[1955,0],
 ...piArc178.map(([u,y])=>[u+2407,y]),[2834,0],[2884,0],[3014,0],[3145,0],[3194,0],[3204,0],[3233,0]];
const piHood178=[[-596,769],[-576,786],[-515,809],[-299,835],[0,857],[252,873],[486,890],[526,894]];
const piDeck178=[[2787,922],[2884,913],[3014,904],[3145,893],[3204,886],[3233,872]];
function piHull178({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,888,486),a:[-1,0,0]},latch:p(0,780,-572),stay:1.14,max:1.4,z0:a-.486,zEnd:a+.576});
 Object.assign(R,{id:'boot',kind:'boot',hatch:false,hinge:{p:p(0,914,2834),a:[1,0,0]},latch:p(0,886,3204),stay:1.28,max:1.53,z0:a-2.834,zEnd:a-3.204});
 for(const d of doors)Object.assign(d,{zF:a-.486,zR:a-1.776,hinge:{p:p(770*d.sd,563,488),a:[0,-d.sd,0]},latch:p(788*d.sd,740,1759)});
 const rows=D.piRows=piStations178.map(([u,arch])=>{
   const fore=u<486,t=fore?u:u-2407,v=Math.abs(t),wheel=!!arch;
   const floor=f(u,[[-596,326],[-515,232],[-334,190],[2407,190],[2787,242],[3145,308],[3233,372]]);
   const wall=f(u,[[-596,367],[380,367],[486,558],[1955,558],[2027,503],[2787,503],[3233,553]]);
   const crown=r=>v<r?Math.ceil(422+Math.sqrt(r*r-v*v)):0;
   const tunnel=arch?Math.max(arch+9,crown(fore?342:326)):0;
   const bottom=f(u,[[-596,373],[-515,304],[-380,257],[437,225],[1955,225],[2027,257],[2787,273],[3145,340],[3233,398]]);
   const low=Math.max(arch?Math.max(arch,crown(fore?316:309)):0,bottom);
   // The rolled return inside the arch is separate from the flat flange
   // on the wing. The outer shoulder follows the round opening.
   const end=f(u,[[-596,735],[-515,759],[-252,777],[486,788],[1776,788],[2407,786],[2787,778],[3145,760],[3233,732]]);
   const wa=end-8,belt=f(u,[[-596,730],[-515,769],[0,822],[526,850],[1776,858],[2407,867],[3014,871],[3233,835]]);
   const w=wheel?f(v,[[0,850],[252,849],[334,841],[380,817]]):end;
   const lip=wheel?low+17:Math.max(bottom+18,275),peak=wheel?Math.max(tunnel+22,lip+23,420+Math.sqrt(Math.max(0,372**2-v**2))):f(u,[[-596,504],[-515,509],[-431,445],[437,386],[486,353],[1955,353],[2834,403],[3014,493],[3233,548]]);
   const land=wheel?Math.min(belt-7,peak+19):f(u,[[-596,617],[437,716],[1955,728],[2834,761],[3233,705]]);
   const toe=wheel?w:end-33;
   const pts=[[0,floor],[wall,floor+1],[wall+2,wheel?tunnel-2:bottom+1],[toe-13,wheel?tunnel:bottom+5],[toe,low],[wheel?w:toe+7,lip],
    [wheel?w-3:end,wheel?m(lip,peak,.55):Math.max(292,bottom+26)],[wheel?w-20:end,peak],[end-2,land],[wa,belt],[wa-24,belt+16]].map(([x,y])=>[x,y,u]);
   const radii=[1,.81,.54,.27,0];
   if(u<612||u>2741){
     const nose=u<612,deck=f(u,nose?piHood178:piDeck178),edgeX=f(u,nose?[[-596,601],[-252,621],[526,644]]:[[2787,649],[3233,618]]);
     pts.push(pts[10],[edgeX+48,deck-14,u],[edgeX+12,deck-10,u]);
     for(const r of radii)pts.push([edgeX*r,deck-9*r*r,u]);
     if(u===-596||u===3233)for(const q of new Set(pts)){
       const d=nose?1:-1;
       q[2]+=d*(Math.max(q[0]-588,0)*.095+Math.max(505-q[1],0)*.068);
     }
   }else{
     // A bowed screen, almost straight cant rail and a broad sail panel.
     const base=f(u,[[612,881],[1776,888],[2289,895],[2741,901]]);
     const top=f(u,[[612,888],[673,1260],[917,1277],[1460,1294],[1828,1291],[2215,1262],[2289,1230],[2407,1194],[2741,910]]);
     const xu=751-(top-base)*.305-Math.max(0,u-2215)*.068;
     const ut=f(u,[[612,610],[673,1102],[917,1168],[1460,1507],[1722,1716],[1776,1774],[1828,1834],[2027,2004],[2215,2135],[2289,2176],[2407,2261],[2741,2739]]);
     const tt=f(u,[[612,590],[673,1019],[917,1119],[1460,1441],[1590,1590],[1828,1832],[2215,2110],[2289,2166],[2407,2241],[2741,2739]]);
     const cr=f(u,[[612,907],[673,1300],[917,1329],[1460,1350],[1590,1352],[1776,1350],[2027,1343],[2289,1321],[2407,1294],[2741,917]]);
     const x=f(u,[[612,689],[673,587],[917,574],[1828,574],[2289,580],[2407,584],[2741,654]]);
     const bow=f(u,[[612,-42],[673,-30],[917,-5],[1460,0],[2215,0],[2407,29],[2741,19]]);
     const slope=f(u,[[612,11],[673,19],[917,25],[2215,26],[2407,18],[2741,11]]);
     pts[10]=[751-Math.max(0,u-2215)*.068,base,u];
     pts.push([xu,top,ut],[xu-5,top+15,ut-3],[x+11,cr-slope-2,tt]);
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
    if(u<612||u>2741){r[11]=r[10];r[15]=r[14];r[17]=r[18]}
    return r;
   });
   const door=doors.find(d=>d.sd===sd).n;
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    for(let j=0;j<x.length-1;j++){
     const v=sd>0?[x[j],y[j],y[j+1],x[j+1]]:[x[j],x[j+1],y[j+1],y[j]];
     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>486&&u<1776&&j>=6&&j<=9||u>673&&u<1776&&j===10)n=door;
     if(j>=14&&u>-576&&u<486)n=H.n;
     if(j>=14&&u>2834&&u<3204)n=R.n;
     const wind=u>612&&u<673||u>2407&&u<2741;
     if(j===10&&(u>673&&u<1722||u>1828&&u<2289)||j>=14&&wind){s=G;k=C.white}
     if(j===13&&wind||j===10&&u>1722&&u<1828||j===11&&u>673&&u<2289)k=xeInk165;
     if(j===5&&u>437&&u<1955)k=xeRub165;
     if(j>=12&&u>=917&&u<=2289)k=C.roof;
     if(n===H.n&&j>=14)k=C.hood;
     if(j>=4&&j<=6&&(u<437||u>1955))k=C.band;
     if(j===7&&(u>-380&&u<380||u>2027&&u<2787))k=C.pin;
     face(s,v,k,n);
    }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?638:582,end?3233:-596);
     for(let j=0;j<r.length-1;j++)face(B,(end?sd<0:sd>0)?[o,r[j],r[j+1]]:[o,r[j+1],r[j]],C.base,0);
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}

function piParts178(c,panels,num){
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
 const rows=D.piRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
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
 const cover=(lo,hi,k)=>{
  for(const s of sides){
   track(range(lo,hi).map(r=>mirror(r.pts[14],s)),6,k,up);
   for(const u of [lo,hi])track([14,16,18].map(j=>mirror(at(u)[j],s)),6,k,up);
  }
 };

 // Black recessed grille with round end buckets. The entire light panel
 // is attached to the radiator support, independent of either bumper.
 const oval=(x,y,u,w,h,k,n=16)=>{
   B.begin('medallion',front,false);
   const v=i=>P(x+w*Math.cos(i*2*Math.PI/n),y+h*Math.sin(i*2*Math.PI/n),u);
   for(let i=0;i<n;i++)B.tri(P(x,y,u),v(i),v(i+1),k);
   B.end();
 };
 mount('headlamps',0,'',()=>{
   box(0,634,-599,1356,235,22,ink);
   rect(0,635,-611,1340,216,shadow);
   for(const s of sides){
     const v=(x,y,d=0)=>[s*x,y,-614+d+Math.max(0,x-582)*.155];
     for(const y of [522,742]){
       strip([0,582,667,683].map(x=>[v(x,y-6),v(x,y+6)]),dark,front);
       strip([0,582,667,683].map(x=>[v(x,y+3,-1),v(x,y+5,-1)]),iron,front);
     }
     strip([686,713,735].map(x=>[v(x,512,2+(x-686)*.84),v(x,737,2+(x-686)*.84)]),body,front);
     box(s*674,630,-604,13,216,18,dark);
     const x=s*543;
     cyl([x,635,-551],[x,635,-611],104,ink,20);
     ring(x,635,-615,86,[[0,0],[3,-4,alloy],[6,-2,iron],[10,4,shadow],[16,-2,dark],[22,4,ink]],24,front);
     lamp('head',[x,635,-617],1,86,0,0,{face:'hround',reflectorDepth:.094});
     for(let j=0;j<9;j++){
       const y=542+j*23,w=543-Math.sqrt(111**2-(y-635)**2);
       rect(s*w/2,y,-615,w,8,grille);
       rect(s*w/2,y+3,-616,w,2,iron);
       const x0=1086-w;
       if(x0<664)rect(s*(x0+664)*.5,y,-611,664-x0,7,grille);
     }
     for(const tx of [87,249,392])rect(s*tx,633,-612,5,204,grille);
   }
   oval(0,632,-618,74,32,alloy);oval(0,632,-619,69,28,[.009,.035,.16]);
   strip([[-41,627],[-27,641],[-8,632],[12,644],[22,630],[43,639]].map(([x,y])=>[[x,y-3,-620],[x,y+3,-620]]),white,front);
 });
 // Two short pressed blades leave the centre free for the oil cooler.
 // Sweep the section around each corner before turning back into the wing.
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
 mount('bumperF',0,'bumperF',()=>{
   for(const s of sides){
     bumper(s,[[337,-621,0,-1],[506,-619,0,-1],[678,-608,.14,-.99],[724,-598,.44,-.9],[752,-568,.91,-.4],[764,-530,1,0],[767,-457,1,0]],
       [[508,0],[516,40,dark],[510,54,iron],[441,54,ink],[432,43,dark],[440,0,shadow],[508,0,dark]],[0,.47,1.13]);
     box(s*466,470,-660,157,69,32,shadow);
     rect(s*466,470,-677,139,53,iron);
     rect(s*466,470,-678,131,48,amber);
     for(let i=-5;i<=5;i++)rect(s*466+10*i,469,-679,2,43,[.93,.34,.024]);
     for(const x of [580,673])cyl([s*x,472,-651],[s*x,472,-671],7,alloy,8);
     box(s*521,475,-606,54,44,87,dark);
   }
   // Rolled leading lip, a separate lower opening and two boxed ducts.
   const bands=[[510,-599,733],[423,-611,756],[377,-630,768],[296,-657,790],[254,-667,803],[238,-675,805],[230,-673,805],[229,-644,801]];
   for(const s of sides){
     const V=([h,u],x)=>[s*x,h,u+Math.max(0,x-302)*.085+Math.max(0,x-654)*.09];
     for(let i=1;i<bands.length;i++){
       const a=bands[i-1],b=bands[i],v=[0,271,396,528,a[2]],w=[0,271,396,528,b[2]];
       const col=i<3?body:i===3?sky:i<6?blue:dark;
       for(let j=0;j<4;j++)if(!(i===3&&(j===0||j===2)))
         plate([V(a,v[j]),V(a,v[j+1]),V(b,w[j+1]),V(b,w[j])],col,front,'bumper');
       const tip=(r,d)=>[s*(r[2]+11),r[0],-499+d],ret=r=>[s*819,Math.max(252,r[0]),-379];
       strip([[V(a,a[2]),V(b,b[2])],[tip(a,0),tip(b,0)],[ret(a),ret(b)]],col,[0,.41,1.2],'bumper');
     }
     for(const [x,w] of [[0,271],[396,528]]){
       const Q=[V(bands[2],x),V(bands[2],w),V(bands[3],w),V(bands[3],x)];
       const U=Q.map(([a,b,c])=>[a*.976,b+(b<320?7:-7),c+34]);
       plate(U,shadow,front,'duct');
       for(let i=0;i<4;i++)if(x||i!==3)plate([Q[i],Q[(i+1)%4],U[(i+1)%4],U[i]],i===2?iron:dark,[s*(x+w)/2000,.335,1.969],'duct');
     }
     for(let j=0;j<6;j++)rect(s*132,309+j*10,-627+j*3.35,258,3,grille);
     box(s*592,427,-590,12,65,35,dark);
   }
   box(0,461,-613,474,97,16,white);tag('79  420',0,459,-622,1,13,ink);
   cyl([-316,323,-608],[-315,305,-684],11,iron);
   ring(-315,306,-685,22,[[0,0],[9,0,[.88,.046,.006]]],12,front);
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   for(const s of sides)for(const i of [0,1]){
     const x=s*(i?305:104),y=i?523:592,u=i?-758:-772;
     cyl([s*(i?345:189),481,-623],[x,y-53,u+68],14,iron);
     cyl([x,y,u+112],[x,y,u+59],66,ink,14);
     cyl([x,y,u+66],[x,y,u+6],96,dark,18);
     ring(x,y,u,87,[[0,0],[4,-2,alloy],[9,0,iron],[12,11,ink]],20,front);
     lamp(i?'fog':'aux',[x,y,u],1,87,0,0,{face:'drive'});
   }
 });

 mount('bumperR',0,'bumperR',()=>{
   for(const s of sides){
     bumper(s,[[0,3243,0,1],[446,3240,.02,1],[666,3232,.13,.99],[727,3210,.46,.89],[752,3186,.88,.47],[764,3155,1,0],[775,3044,1,0]],
      [[526,0],[534,47,dark],[523,60,iron],[456,60,ink],[444,46,dark],[453,0,shadow],[526,0,dark]],[0,.47,-1.6]);
     box(s*482,488,3224,55,52,80,ink);
     for(const x of [188,603])cyl([s*x,490,3281],[s*x,490,3301],9,iron,8);
     plate([[0,431,3244],[s*682,431,3231],[s*656,342,3185],[0,314,3188]],blue,rear,'bumper');
     plate([[0,319,3194],[s*656,347,3191],[s*643,336,3177],[0,304,3170]],ink,rear,'bumper');
   }
 });
 mount('rearLights',0,'',()=>{
   rect(0,696,3235,1270,238,dark,rear);
   box(0,700,3243,471,126,14,shadow);
   rect(0,700,3251,451,111,[.91,.523,.03],rear);
   tag('79  420',0,700,3253,-1,14,shadow);
   for(const s of sides){
     const x=530*s;
     strip([603,682,727].map(x=>[[s*x,579,3237-(x-603)*.186],[s*x,814,3237-(x-603)*.186]]),dark,rear);
     box(x,700,3232,350,144,36,shadow);
     box(x,700,3250,337,133,11,iron);
     rect(x,700,3257,330,126,ink,rear);
     lamp('tail',[x,700,3259],-1,0,319,112,{cells:[
       ['rev','rev',0,.219,0,1],['tred','tail',.229,.47,0,1],['tred','stop',.47,.734,0,1],['tamb','none',.745,1,0,1]]});
     for(const [dx,r] of [[-92,4],[76,4]])box(s*(530+dx),700,3260,r,115,4,dark);
     for(const dx of [-154,154])cyl([s*(530+dx),699,3258],[s*(530+dx),699,3263],4,alloy,6);
     box(s*265,693,3248,32,65,33,ink);
     rect(s*265,676,3265,22,15,alloy,rear);
     box(s*314,758,3247,21,124,13,shadow);
     for(const y of [710,803])cyl([s*314,y,3253],[s*314,y,3261],9,iron);
     rect(s*310,605,3240,92,19,[.43,.006,.003],rear);
   }
   cyl([0,798,3234],[0,798,3244],12,chrome,10);
   rect(0,798,3245,4,15,shadow,rear);
 });
 // The standard pipe and rolled tip are included in the exhaust fitting.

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
   cover(2834,3204,iron);
   // Low wraparound rubber spoiler, tapered as it approaches the corners.
   spoiler([[3042,902],[3104,918],[3204,969],[3232,969],[3243,951],[3202,887],[3136,891]],[-674,-620,-422,0,422,620,674],16,[dark,ink,dark,iron,ink,dark,shadow]);
   for(const s of sides){
     box(534*s,902,3083,31,7,52,ink);
     cyl([s*534,902,3081],[s*534,910,3081],8,alloy);
     cyl([s*543,877,2874],[s*543,866,3178],9,iron);
   }
 });
 const bonnet=(x,u,d=0)=>[x,f(u,piHood178)-9*(x/f(u,[[-596,601],[-252,621],[526,644]]))**2+d,u];
 mount('bonnet',H,'',()=>{
   cover(-576,486,dark);
   for(const s of sides){
     const line=(x,u,d)=>bonnet(x*s,u,d);
     const runs=range(-560,437).map(r=>r.u);
     strip(runs.map(u=>[line(270+.09*u,u,1),line(290+.09*u,u,6)]),body,up,'swage');
     strip(runs.map(u=>[line(290+.09*u,u,6),line(302+.09*u,u,1)]),[.69,.706,.692],up,'swage');
     const x=s*512,z=-465,h=bonnet(x,z)[1];
     cyl([x,h-4,z],[x,h+6,z],25,iron,12);
     cyl([x,h+5,z],[x,h+17,z],6,chrome);
     cyl([x-25,h+13,z-5],[x+24,h+13,z+4],2.3,alloy,5);
     const rib=(x,y,u,v)=>cyl(line(x,u,-19),line(y,v,-19),10,iron,6);
     rib(550,579,-492,401);rib(541,118,-431,62);rib(118,567,62,399);
     for(const t of [-515,437])cyl(line(0,t,-19),line(571,t,-19),12,iron,6);
   }
 });
 mount('scuttle',0,'',()=>{
   for(const s of sides){
     const q=(x,u,d=0)=>[s*x,894+(u-526)*.144-9*(x/665)**2+d,u];
     strip([64,235,445,572].map(x=>[q(x,531,2),q(x,593,2)]),dark,up,'scuttle');
     for(let j=0;j<24;j++){
       const x=74+j*21;
       plate([q(x,533,4),q(x+7,533,4),q(x+7,592,5),q(x,592,5)],body,up,'vent');
     }
   }
 });
 mount('aerial',0,'',()=>{
   cyl([0,1342,1334],[0,1364,1334],16,dark);
   cyl([0,1364,1334],[0,1558,1420],2.8,ink,6);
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
   for(const [lo,hi,n] of [[612,673,[0,.77,-.84]],[2407,2741,[0,.85,.69]]]){
     const g=(points,width=20)=>track(points,width,ink,outside,n,10,'seal');
     for(const u of [lo,hi])g([14,15,16,17,18].map(j=>point(at(u)[j])));
     g(range(lo,hi).map(r=>point(r.pts[14])),22);
     if(lo===612){
       const v=(i,t)=>at(lo)[i].map((a,j)=>mix(a,at(hi)[i][j],t)+n[j]*10);
       strip([14,15,16,17,18].map(i=>[point(v(i,.842)),point(v(i,.97))]),blue,front);
       strip([14,15,16,17,18].map(i=>[point(v(i,.816)),point(v(i,.842))]),sky,front);
     }
   }
   track(range(673,2289).map(r=>point(r.pts[12])),13,dark,outside,sideN,7);
   track(range(673,2289).map(r=>point(r.pts[12])),5,alloy,outside,sideN,9);
  });
  const frame=(lo,hi)=>{
   const q=range(lo,hi);
   for(const j of [10,11])track(q.map(r=>point(r.pts[j])),18,ink,outside,sideN,10,'seal');
   for(const u of [lo,hi])track([10,11].map(j=>point(at(u)[j])),23,ink,outside,sideN,7,'seal');
  };
   // Broad rising waist stripe, split at the two door shuts.
   const stripe=(u0,u1)=>{
     const path=range(u0,u1),h=(u)=>f(u,[[437,503],[917,538],[1460,564],[1776,616],[1955,649]]);
     const lane=(y0,y1,k,d)=>strip(path.map(({u})=>[side(u,h(u)+y0,d),side(u,h(u)+y1,d)]),k,outside,'paint');
     lane(-110,-31,blue,4);lane(-29,8,sky,4);lane(15,24,blue,4);
   };
   mount('door',door,'',()=>{
     frame(673,1722);
     track([10,11].map(j=>point(at(917)[j])),12,dark,outside,sideN,7);
     for(const u of [486,1776])track(at(u).slice(6,11).map(v=>point(v)),5,dark,outside,skin,3);
     track(range(486,1776).map(r=>point(r.pts[6])),6,dark,outside,skin,5);
     track(range(486,1776).map(r=>point(r.pts[9])),10,ink,outside,skin,5);
     stripe(486,1776);
     const decal=(u,v,y,z,k,d)=>strip([y,...[353,723].filter(h=>h>y&&h<z),z].map(h=>[side(u,h,d),side(v,h,d)]),k,outside,'door paint');
     for(const [d,k] of [[0,ink],[6,white]])decal(848+d,1340-d,346+d,828-d,k,8+d*.5);
     decal(856,1332,744,820,blue,13);
     for(let i=0;i<7;i++)decal(880+i*41,910+i*41,766,800,i<4?white:sky,15);
     const stroke=(a,b,y,z)=>decal(1094+s*a,1094+s*b,y,z,ink,16);
     stroke(-79,-32,393,704);stroke(-189,-8,473,516);
     strip([[-168,515],[-84,704]].map(([x,y])=>[side(1094+s*(x-22),y,17),side(1094+s*(x+22),y,17)]),ink,outside);
     stroke(34,180,663,704);stroke(136,180,534,664);stroke(34,180,526,564);
     stroke(34,77,410,531);stroke(34,180,393,436);
     box(s*785,767,1611,14,46,154,ink);
     box(s*797,775,1611,15,17,129,iron);
     cyl([s*781,733,1684],[s*795,733,1684],11,alloy);
     cyl([s*795,733,1684],[s*797,733,1684],5,ink,6);
   });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
   const foot=[[s*758,893,698],[s*751,895,846],[s*726,960,865],[s*735,964,807]];
   plate(foot,dark,outside);
   cyl([s*742,911,789],[s*838,938,799],17,dark);
   const edge=[[-72,-22],[-51,-47],[46,-48],[74,-29],[81,22],[61,45],[-46,45],[-77,28]];
   const pt=([x,y],d,k)=>[s*(859+k*x),950+y*k,819+d-x*.18];
   const ring=(d,h,g,b,k)=>strip([...edge,edge[0]].map(q=>[pt(q,d,h),pt(q,g,b)]),k,P(859*s,950,799),'mirror');
   ring(-73,.35,-39,.98,ink);ring(-39,.98,4,1,dark);ring(4,1,7,.86,iron);
   for(const [d,k,h,ref] of [[-73,.35,dark,front],[5,.865,[.316,.386,.442],rear]]){
    B.begin('mirror',ref,false);
    for(let i=1;i<edge.length-1;i++)B.tri(...[0,i,i+1].map(j=>P(...pt(edge[j],d,k))),h);
    B.end();
   }
  });
   mount('quarter',0,'',()=>{
     frame(1828,2289);
     track(range(1828,2289).map(r=>point(r.pts[9])),10,ink,outside,skin,5);
     stripe(437,486);stripe(1776,1955);
     for(const u of [2170,2258]){
       const p=point(at(2215)[10],9,21);p[2]=u;
       cyl(p,[p[0]+s*4,p[1],p[2]],6,alloy,6);
     }
     if(s===-1){
       cyl([s*739,764,2946],[s*775,764,2946],52,ink,16);
       cyl([s*774,764,2946],[s*783,764,2946],45,iron,16);
       box(s*784,764,2946,6,16,74,alloy);
     }
     // Wheel opening rolled lip, fixing strip and individual button heads.
     for(const ax of [0,2407]){
       const arc=range(ax-380,ax+380);
       track(arc.map(r=>point(r.pts[5])),6,body,outside,skin,3);
       track(arc.map(r=>point(r.pts[7])),4,dark,outside,skin,3);
       for(let j=1;j<arc.length;j+=2){
         const v=arc[j].pts[7],b=arc[j].pts[8];
         const p=point(v.map((x,i)=>mix(x,b[i],.27)),2);
         cyl(p,[p[0]+s*5,p[1]+1,p[2]],5.2,alloy,6,T);
       }
     }
     for(const [u,w] of [[396,198],[2810,213]]){
       const q=(x,y)=>[s*x,y,u+(240-y)*.12];
       const flap=[q(838-w,272),q(837,272),q(846,97),q(841-w,97)];
       plate(flap,dark,rear,'flap');
       plate(flap.map(v=>[v[0],v[1],v[2]-3]),ink,front,'flap');
       plate([q(857-w,248),q(821,248),q(821,240),q(857-w,240)].map(v=>[v[0],v[1],v[2]+2]),iron,rear,'flap');
     }
   });
 }

}

function piRim178(B,pt,xf,r,th,N,half,C,rear){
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
     B.quad(edge(.324,.05,.016),edge(.347,.052,-.006),edge(.18,.089,-.006),edge(.161,.089,.011),grey,null,o);
     B.quad(edge(.161,.089,.011),edge(.18,.089,-.006),edge(.143,r-.031,-.006),edge(.128,r-.029,.005),grey,null,o);
   }
   if(!(j%2))B.quad(q(.24,.041,.025),q(.27,.056,.024),q(.51,.056,.024),q(.54,.041,.025),b,null,o);
 }
}
