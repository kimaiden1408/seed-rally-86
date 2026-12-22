// Yawl 20T. Saab 99 Turbo Combi Coupé, FIA 652. All stations in mm
// aft of the front axle. The two wheel centres retain the physics rig.
const yaLegacy206={land:G4_LANDMARKS.yawl_20t,shape:G4_SHAPE.yawl_20t};
// hw.nose and hw.tail measure the flats at the two extreme stations
// of the untrimmed skin. Both ends recede ahead of the wing corners.
const yaLand206={...yaLegacy206.land,L:4.53,fo:.946,ro:1.111,nose:.775,
 cowl:[.344,.98],wsTop:[.756,1.382],peak:[1.441,1.44],roofEnd:[2.227,1.395],
 hatch:53.76,belt:.913,sill:.246,gc:.175,hw:{nose:.333,fa:.825,b:.838,ra:.845,tail:.291},
 roofHW:.629,beltHW:.817,blister:{out:-.013,profile:'round'}};
const yaShape206={...yaLegacy206.shape,doorF:.566,visor:.6,xB:1.622,xC:2.13,xC2:2.381,glassBase:.953,tailTop:.794,
 nose:{...yaLegacy206.shape.nose,db:.105,ds:.011},tail:{...yaLegacy206.shape.tail,db:.085}};
G4_LANDMARKS.yawl_20t=yaLand206;
G4_SHAPE.yawl_20t=yaShape206;
function yaStyle206(){
 return {name:'Yawl 20T',ya206:true,layout:'Three-door turbo Combi Coupé, front-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'tailgate',
   wipers:{x:[-.261,.316],len:.418,park:-.024,t:.11},frame:'black',flare:'round',
   rim:['multi',8,'#d1d4d2'],rimIn:15,livery:{base:'#19212e',hood:'#19212e',roof:'#19212e',band:'#ffce22',pin:'#2074c4'},
   aero:[],mudflaps:false,exhaust:{x:.579,y:.236,r:.035,tip:.074}};
}
const yaBonnet206=[[-841,751],[-830,775],[-801,795],[-759,816],[-677,843],[-542,874],[-386,901],[-191,924],[0,943],[191,955],[299,966],[344,972],[390,982]];
const yaHatch206=[[2130,1412],[2227,1395],[2460,1210],[2755,1008],[2859,972],[2998,932],[3121,899],[3285,858],[3410,823],[3475,798],[3499,768]];
const yaArch206=[-386,-379,-363,-337,-299,-249,-191,-101,0,101,191,249,299,337,363,379,386];
const yaArc206=[[0,696],[101,683],[191,646],[249,607],[299,556],[337,498],[363,434],[379,363],[386,264]];
const yaSpan206=[1,.974,.942,.86,.74,.59,.41,.21,0];
const yaRise206=[0,.072,.245,.5,.756,.927,1];
// Longitudinal station, base of the side window, top of window (u,y),
// edge of roof (u), crown height, roof half width. Independent stations
// give the front post its rake and the quarter light its rounded heel.
const yaCab206=[
 [390,479],[419,504],[462,548],[498,574],[542,598],[580,622],[603,644],[627,664],
 [660,691,982,1304,961,1418,598],
 [721,725,1012,1326,999,1423,606],[824,824,1067,1332,1060,1428,614],
 [981,981,1143,1336,1145,1434,622],[1200,1200,1288,1338,1294,1439,627],
 [1393,1393,1441,1339,1441,1440,629],[1567,1567,1608,1338,1608,1439,629],
 [1618,1618,1656,1337,1656,1438,628],[1661,1661,1696,1336,1696,1437,627],
 [1813,1813,1817,1333,1817,1435,623],[1979,1979,1942,1329,1942,1431,618],
 [2087,2087,2010,1326,2012,1428,616],[2094,2094,2016,1325,2018,1427,615],
 [2110,2110,2031,1324,2032,1426,614],[2136,2136,2051,1322,2052,1425,613],
 [2174,2174,2072,1320,2072,1424,612],[2224,2224,2092,1317,2093,1422,610],
 [2282,2282,2110,1311,2114,1420,608],[2331,2331,2127,1299,2129,1418,606],
 [2372,2372,2141,1282,2146,1415,603],
 [2422,2422],[2473,2473],[2524,2524],[2574,2574],[2664,2664],[2762,2762],[2820,2820],[2859,2859]
];
const yaU206=[-841,-830,-801,-759,-677,-542,-427,...yaArch206,...yaCab206.map(r=>r[0]),2922,2998,3121,3285,3410,3475,3499];
function yaScreen206(back,t,r){
 const m=xeMix165,v=t*(1-t),d=r*r,e=Math.max(0,(r-.942)/.058)**2*Math.max(0,1-9*Math.min(t,1-t))**2;
 // The windscreen sweeps around the scuttle. Its outer edge moves much
 // farther aft at the cowl than at the gutter.
 if(!back)return [(m(722,596,t)+21*v)*r-5*e,m(980,1382,t)-m(16,28,t)*d+20*v+(t<.5?9:-9)*e,
   m(344,756,t)+m(247,128,t)*d+m(25,9,t)*d*d-27*v+(t<.5?11:-9)*e];
 return [(m(622,568,t)+18*v)*r-7*e,m(1008,1395,t)-m(8,25,t)*d+14*v+(t<.5?13:-9)*e,
   m(2755,2227,t)-m(124,21,t)*d+15*v+(t<.5?-15:9)*e];
}
function yaPane206(pts,t){
 if(t===0||t===1)return pts[11+t];
 const p=pts[11].map((n,j)=>xeMix165(n,pts[12][j],t));
 p[0]+=25*t*(1-t);
 // Quarter light turns gently into the C-pillar above the rear axle.
 if(pts[11][2]>2050)p[2]+=Math.max(0,(pts[11][2]-2050)/322)*Math.sin(Math.PI*t)*35;
 return p;
}
function yaSection206(u){
 const f=xeLine165,m=xeMix165,front=u<1250,v=Math.abs(front?u:u-2473),arch=v<=386;
 const bottom=f(u,[[-841,307],[-386,208],[-191,175],[2700,175],[2860,210],[3240,285],[3499,373]]);
 const wall=f(u,[[-841,414],[386,418],[542,497],[1979,497],[2087,461],[2859,461],[3499,502]]);
 const sill=f(u,[[-841,335],[-542,262],[-386,246],[2087,246],[2859,255],[3285,344],[3499,410]]);
 const edge=f(u,[[-841,716],[-830,754],[-801,769],[-677,793],[-386,808],[0,813],[386,822],[824,834],[1618,838],[2087,837],[2473,833],[2859,828],[3121,816],[3410,803],[3475,783],[3499,752]]);
 const low=arch?Math.max(sill,f(v,yaArc206)-(front?0:10)):sill;
 const waist=f(u,[[-841,713],[-542,741],[0,755],[627,763],[1618,760],[2473,756],[3285,750],[3499,743]]);
 const upper=f(u,[[-841,729],[-759,767],[-542,814],[0,857],[627,882],[1618,887],[2473,889],[2859,872],[3121,833],[3410,788],[3499,754]]);
 const x=arch?edge+12:edge-24,shoulder=Math.max(low+51,waist);
 const pts=[[0,bottom],[wall,bottom+1],[wall+3,low+9],[x-22,low+9],[x,low],[x,low+11],
  [arch?x-2:edge-19,arch?low+25:low+47],[arch?edge-2:edge-13,arch?low+45:low+138],
  [edge,shoulder],[edge-3,shoulder+7],[edge-21,upper]].map(([x,y])=>[x,y,u]);
 if(arch)for(const j of [5,6,7]){
   const t=(front?u:u-2473)/386,w=[11,25,45][j-5];
   pts[j][2]+=w*t*.56;pts[j][1]-=w*t*t*.8;
 }
 const cab=yaCab206.find(row=>row[0]===u);
 if(cab){
   const [,b,t,h,e,y,w]=cab;
   const belt=f(b,[[479,915],[691,950],[981,944],[1567,943],[1661,949],[1979,954],[2224,965],[2282,974],[2331,987],[2372,1022],[2422,1005],[2473,986],[2574,973],[2762,956],[2859,935]]);
   const foot=f(b,[[479,773],[691,762],[981,766],[1618,766],[2224,757],[2372,726],[2524,730],[2762,740],[2859,747]]);
   pts.push([foot,belt,b]);
   if(w){
     const x=f(t,[[982,633],[1200,642],[1610,644],[1950,634],[2141,617]]);
     const drift=u===660?3:u===2372?-4:0;
     pts.push([x,h,t],[x-4,h+14,t+drift],[m(x,w,.46),m(h,y-30,.63),m(t,e,.34)+drift]);
     const crown=(u<1393?-32:19)*Math.min(1,Math.abs(u-1393)/430);
     for(const r of yaSpan206)pts.push([w*r,y-22*r*r-11*r**8,e+crown*(1-r*r)]);
   }else if(u===627||u===2422){
     const back=u===2422;
     pts.length=15;
     for(const r of yaSpan206)pts.push([(back?589:594)*r,(back?1408:1400)-22*r*r-8*r**8,(back?2203:840)+(back?-28:76)*r*r]);
   }else{
     const idx=yaCab206.indexOf(cab),back=u>=2473;
     const rise=yaRise206[back?yaCab206.length-1-idx:idx];
     if(u===390)pts.push([757,933,515],[743,945,557],[733,953,596]);
     if(u===2859)pts.push([725,954,2795],[694,973,2735],[657,988,2675]);
     pts.length=15;
     for(const r of yaSpan206)pts.push(yaScreen206(back,rise,r));
   }
 }else{
   const h=f(u,front?yaBonnet206:yaHatch206),r=front?f(u,[[-841,605],[-677,654],[0,702],[386,716]]):f(u,[[2859,674],[3285,704],[3499,710]]);
   const dy=front?Math.min(49,(h-upper)*.63):Math.min(41,(h-upper)*.56);
   for(const t of [.21,.49,.76,1])pts.push([m(edge-21,r+7,t),m(upper,h-dy,t),u]);
   for(const t of yaSpan206)pts.push([r*t,h-dy*(.57*t*t+.43*t**6),u]);
 }
 if(u<-542||u>3285)for(const p of pts){
   const t=u<0?(-542-u)/299:(u-3285)/214;
   p[2]+=(u<0?1:-1)*t*Math.max(0,p[0]-330)**2*(u<0?.00049:.000397);
 }
 // The lower scuttle turns into the corners of the curved screen.
 if(u>=101&&u<390)for(const p of pts.slice(11)){
   const r=Math.min(1,p[0]/718),t=(u-101)/285;
   p[2]+=t*(r*r*186-65)*Math.min(1,(803-p[0])/87);
   p[1]+=t*17*(1-r)*r;
 }
 // The shoulder and the hatch seal develop separately below the glass.
 // The edge of the deck meets a shallow ridge on the fixed rear wing.
 if(u===2922||u===2998){
   const near=u===2922;
   pts.splice(11,4,...(near?
     [[755,918,2922],[731,929,2891],[701,941,2856],[669,950,2829]]:
     [[765,888,2998],[739,898,2984],[713,910,2966],[687,917,2950]]));
   for(const [i,r] of yaSpan206.entries())
     pts[15+i]=near?[652*r,976-21*r*r,2878-65*r*r]:[674*r,943-22*r*r,2972-29*r*r];
 }
 // The rear shut line of the door leans back from the sill and
 // continues up the forward edge of the narrow door post.
 if(u===1618||u===1567){
   for(let j=0;j<=10;j++)pts[j][2]-=(u===1618?51:64)*Math.max(0,Math.min(1,(946-pts[j][1])/689));
 }
 return {u,arch,pts};
}
function yaPost206(at,back){
 const win=at(back?2372:660),base=at(back?2859:390);
 const roof=at(back?2422:627),top=at(back?2473:603);
 const edge=back?[2859,2820,2762,2664,2574,2524,2473]:[390,419,462,498,542,580,603];
 const foot=back?[win[11],at(2422)[11],[707,1011,2466],[676,1014,2521],[645,1009,2578],base[15]]:
   [win[11],at(627)[11],at(603)[11],[751,957,637],[738,966,633],base[15]];
 const head=[...win.slice(12,16),roof[15],top[15]];
 const shape=back?[[5,5,2],[8,8,4],[10,9,5],[8,8,3]]:
   [[3,2,-3],[7,5,-6],[8,6,-6],[6,5,-5]];
 const courses=yaRise206.map((t,i)=>{
   if(!i)return foot;
   if(t===1)return head;
   const a=yaPane206(win,t),b=at(edge[i])[15],v=4*t*(1-t);
   return head.map((p,j)=>{
     if(!j)return a;
     if(j===5)return b;
     const f=j/5;
     return p.map((n,k)=>{
       const delta=n-xeMix165(head[0][k],head[5][k],f);
       const low=foot[j][k]-xeMix165(foot[0][k],foot[5][k],f);
       const roll=shape[j-1][k];
       return xeMix165(a[k],b[k],f)+delta*t**5+low*(1-t)**5+v*roll;
     });
   });
 });
 // The end caps close the small triangular field between the post
 // and the deck or scuttle. Both boundaries use the original vertices.
 const outer=(back?[2422,2473,2524,2574,2664,2762,2820,2859]:[603,580,542,498,462,419,390]).map(u=>at(u)[11]);
 const inner=[...foot.slice(back?1:2),...base.slice(11,15).reverse()];
 // At the turn the inside curve has one extra segment.
 const fan=[];
 let j=0;
 for(let i=1;i<outer.length;i++){
   if(i>1)fan.push([outer[i-1],inner[j],outer[i]]);
   if(i===outer.length-1)break;
   const count=i===(back?4:3)?2:1;
   for(let k=0;k<count;k++){
     fan.push([outer[i],inner[j],inner[j+1]]);
     j++;
   }
 }
 return {courses,fan};
}

function yaHull206({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001];
 // On the 99 the bonnet lifts from the scuttle, pivoting at the nose.
 Object.assign(H,{hinge:{p:p(0,748,-825),a:[1,0,0]},latch:p(0,951,300),stay:1.12,max:1.37,z0:a-.31,zEnd:a+.841});
 Object.assign(R,{kind:'tailgate',id:'tail',hatch:true,hinge:{p:p(0,1397,2197),a:[1,0,0]},latch:p(0,756,3499),stay:1.42,max:1.68,z0:a-2.197,zEnd:a-3.499});
 for(const d of doors)Object.assign(d,{zF:a-.56,zR:a-1.618,hinge:{p:p(815*d.sd,602,555),a:[0,-d.sd,0]},latch:p(825*d.sd,850,1618)});
 const rows=D.yaRows=yaU206.map(yaSection206),lip=[.009,.01,.012];
 B.begin('shell',null,true,true);G.begin('glass',null,false,true);
 for(const sd of [-1,1]){
   const rings=rows.map(row=>row.pts.map(([x,y,z])=>p(sd*x,y,z))),door=doors.find(d=>d.sd===sd).n;
   const at=u=>rows.find(row=>row.u===u).pts,map=([x,y,u])=>p(sd*x,y,u);
   for(const back of [false,true]){
     const {courses,fan}=yaPost206(at,back);
     const rev=back===(sd>0);
     for(let i=1;i<courses.length;i++){
       const lo=courses[i-1].map(map),hi=courses[i].map(map);
       for(let j=1;j<lo.length;j++){
         const q=[lo[j-1],hi[j-1],hi[j],lo[j]];
         B.quad(...(rev?q.reverse():q),C.base);
       }
     }
     for(const f of fan)B.tri(...(rev?f.reverse():f).map(map),C.base);
   }
   for(let i=1;i<rings.length;i++){
     const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)*.5;
     const screen=u>390&&u<603||u>2473&&u<2859;
     for(let j=0;j<x.length-1;j++){
       if(u>390&&u<2859&&j>=11&&j<15&&(u<660||u>2372))continue;
       const side=j===11&&(u>660&&u<1618||u>1661&&u<2372);
       const glass=side||screen&&j>=15,s=glass?G:B;
       let k=glass?C.white:j<4?xeRub165:C.base,n=0;
       if(j>=4&&j<=6&&rows[i-1].arch&&rows[i].arch)k=lip;
       if(j>=10&&u<299)n=H.n;
       if(j>=15&&u>2422)n=R.n;
       if(j>=5&&j<=10&&u>542&&u<1618||j===11&&u>660&&u<1618)n=door;
       if(j===11&&u>1618&&u<1661)k=lip;
       const start=s.pn.length;
       if(j===11&&u>660&&u<2372){
         const edge=r=>yaRise206.map(t=>map(yaPane206(r.pts,t)));
         const left=edge(rows[i-1]),right=edge(rows[i]);
         for(let h=1;h<left.length;h++){
           const q=[left[h-1],right[h-1],right[h],left[h]];
           s.quad(...(sd>0?q:q.reverse()),k);
         }
       }else if(sd>0)s.quad(x[j],y[j],y[j+1],x[j+1],k);else s.quad(x[j],x[j+1],y[j+1],y[j],k);
       s.pn.fill(n,start);
     }
   }
   for(const end of [0,1]){
     const r=end?rings.at(-1):rings[0],o=p(0,end?578:535,end?3499:-841);
     const crown=(v,t)=>{
       const x=v[0]*t,y=xeMix165(o[1],v[1],t);
       return [x,y,o[2]+(end?1:-1)*Math.max(0,Math.abs(x)-.33)**2*(end?.397:.49)];
     };
     let prev=r;
     for(const t of [.82,.55,0]){
       const inner=t?r.map(v=>crown(v,t)):r.map(()=>o);
       for(let j=1;j<r.length;j++){
         const face=[inner[j-1],prev[j-1],prev[j],inner[j]];
         B.quad(...((end?sd<0:sd>0)?face:face.reverse()),C.base);
       }
       prev=inner;
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
function yaParts206(c,panels,num){
 const {body:B,trim:T,C,lamps,D,night}=c,A=c.axles[0][0],ink=xeInk165,dark=xeRub165,iron=xeDull165,amber=[.98,.192,.008];
 const P=(x,y,u)=>[x*.001,y*.001,A-u*.001],box=(x,y,u,w,h,d,k,s=B)=>ckBox(s,P(x,y,u),[w/1e3,h/1e3,d/1e3],k);
 const cyl=(p,q,r,k,n=8,s=B)=>ckCyl(s,P(...p),P(...q),r*.001,k,n,true);
 const front=[0,0,-3],rear=[0,0,4],up=[0,-3,0],outside=[0,.5,0],sides=[-1,1];
 // A strip that curves around a corner needs one consistent winding
 // even where the local surface points past the centre of its fitting.
 function sheet(faces,k,ref,kind,S=B){
   let facing=0;
   for(const [a,b,c,d] of faces){
     const n=ckCross(ckSub(c,a),ckSub(d,b));
     facing+=ckDot(n,ckSub(a,ref));
   }
   S.begin(kind,null,false,true);
   for(const face of faces)S.quad(...(facing<0?face.reverse():face),k);
   S.end();
 }
 const quad=(a,b,d,e,k,ref=up,kind='moulding',s=B)=>sheet([[a,b,d,e]],k,ref,kind,s);
 const plate=(w,k,ref=up,kind='moulding',s=B)=>quad(...w.map(t=>P(...t)),k,ref,kind,s);
 const strip=(w,k,ref=up,kind='moulding')=>{
   const faces=[];
   for(let i=1;i<w.length;i++)faces.push([...w[i-1],w[i][1],w[i][0]].map(q=>P(...q)));
   sheet(faces,k,ref,kind);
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
 const rows=D.yaRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==='tail').n;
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
   const cap=section.slice(0,-1).map(q=>pt(path.at(-1),q));
   const centre=cap.reduce((a,b)=>a.map((v,i)=>v+b[i]/cap.length),[0,0,0]);
   for(let i=0;i<cap.length;i++)poly([centre,cap[i],cap[(i+1)%cap.length]],seal,outside,kind);
 }
 const circle=(n,point)=>Array.from({length:n},(_,i)=>point(Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)));
 const zinc=[.319,.355,.39],bright=[.86,.88,.885],paper=[.824,.816,.78],scarlet=[.63,.019,.013];
 const font={
   Y:['10001','01010','00100','00100','00100'],W:['10001','10001','10101','10101','01010'],
   R:['1110','1001','1110','1010','1001'],U:['1001','1001','1001','1001','0110'],
   B:['1110','1001','1110','1001','1110'],'9':['0110','1001','0111','0001','1110'],
   '6':['0111','1000','1110','1001','0110'],
   G:['0111','1000','1011','1001','0111'],A:['0110','1001','1111','1001','1001'],
   L:['1000','1000','1000','1000','1111'],I:['111','010','010','010','111'],
   O:['0110','1001','1001','1001','0110'],T:['11111','00100','00100','00100','00100'],
   V:['10001','10001','10001','01010','00100'],'8':['0110','1001','0110','1001','0110'],
   '4':['0010','0110','1010','1111','0010'],'2':['1110','0001','0110','1000','1111'],
   '3':['1110','0001','0110','0001','1110'],
   '0':['0110','1001','1001','1001','0110'],'1':['010','110','010','010','111'],
   ' ':['0','0','0','0','0']};
 function word(str,map,k,ref){
   const length=[...str].reduce((n,t)=>n+font[t][0].length+1,-1);
   let a=-length/2;
   for(const t of str){
     font[t].forEach((row,j)=>{
       for(const m of row.matchAll(/1+/g)){
         const x=(a+m.index)/length,b=x+m[0].length/length,y=.5-j*.2;
         plate([map(x,y),map(b,y),map(b,y-.2),map(x,y-.2)],k,ref,'lettering');
       }
     });
     a+=font[t][0].length+1;
   }
 }
 const yellow=C.band,blue=C.pin;
 // Heavy energy-absorbing bumpers. Both the top ledge and the narrow
 // inlaid strip follow the return right round the ends of the wings.
 mount('bumperF',0,'bumperF',()=>{
  for(const s of sides){
   const path=[[0,-946,0,-1],[326,-944,.02,-1],[579,-933,.09,-1],[698,-911,.23,-.98],[758,-893,.47,-.88],[804,-859,.79,-.61],[824,-817,.98,-.2],[828,-741,1,0],[827,-518,1,0]];
   sweep(s,path,[[514,-291],[514,-36,seal],[504,-8,rib],[493,0,seal],[454,0,dark],[451,-5,black],[442,-5,silver],[439,-2,black],[400,0,seal],[386,-6,dark],[373,-45,ink],[373,-302,black],[514,-291,black]],[0,.45,1.82]);
   const chin=[[0,-878,0,-1],[325,-875,0,-1],[565,-855,.08,-.99],[695,-820,.35,-.94],[746,-792,.65,-.76],[776,-742,.97,-.25],[783,-648,1,0],[794,-456,1,0]];
   sweep(s,chin,[[386,-80],[386,0,ink],[338,-15,dark],[220,26,seal],[200,43,ink],[191,30,black],[197,-52,iron],[386,-80,black]],[0,.33,1.68]);
   for(const x of [331,627])cyl([s*x,405,-895],[s*x,406,x>500?-933:-946],10,ink);
  }
  for(const y of [252,274,296,318])rect(0,y,-904,686,18,black);
  for(const x of [-338,-224,-112,0,112,224,338])box(x,286,-903,8,88,9,rib);
 });
 mount('bumperR',0,'bumperR',()=>{
  for(const s of sides){
   const path=[[0,3584,0,1],[365,3581,.02,1],[641,3564,.16,.99],[747,3540,.37,.93],[796,3511,.67,.74],[823,3470,.91,.41],[835,3410,.99,.09],[836,3325,1,0],[836,3165,1,0]];
   sweep(s,path,[[490,-333],[489,-40,dark],[477,-7,rib],[461,0,seal],[422,0,dark],[419,-6,black],[410,-6,silver],[406,0,black],[359,0,seal],[342,-28,ink],[342,-340,dark],[490,-333,dark]],[0,.443,-2.466]);
  }
 });
 // The four individual reflectors sit in a pair of tapered aluminium
 // carriers. The outside pair are set back with the curvature of the nose.
 const nose=x=>-870+.00049*Math.max(0,x-330)**2;
 mount('front fascia',0,'',()=>{
  rect(0,630,-868,752,215,black);
  for(const s of sides){
   const apron=[[0,-859],[357,-858],[583,-830],[708,-785]];
   strip(apron.map(([x,u])=>[[s*x,490,u],[s*x,539,u]]),ink,front,'radiator intake');
   const carrier=[[341,532],[686,532],[715,553],[731,724],[726,736],[371,736]];
   const frame=(w,d)=>carrier.map(([x,y])=>[s*(x+w*(x-538)/158),y+w*(y-633)/100,nose(x)-d]);
   for(const [l,h] of [[341,450],[450,553],[553,639],[639,731]]){
    const band=x=>[[s*x,533,nose(x)],[s*x,736,nose(x)]];
    strip([band(l),band(h)],silver,front,'headlamp bucket');
   }
   border(frame,[[0,1],[4,4,bright],[9,1,seal],[10,-41,black]],front,'headlamp bucket');
   for(const [x,y] of [[374,721],[360,548],[547,720],[708,720],[690,549]])cyl([s*x,y,nose(x)],[s*x,y,nose(x)-7],7,seal);
   for(const v of [454,633]){
    const u=nose(v)-16,x=v*s,y=634;
    const ring=(r,d)=>circle(24,(a,b)=>[x+a*r,y+b*r,u-d+.00098*(v-330)*s*a*r]);
    border(ring,[[72,0],[74,4,chrome],[78,5,bright],[81,3,zinc],[83,1,seal],[85,-25,iron]],front,'headlamp bucket');
    const til=.00098*(v-330);
    lamp('head',[x,y,u-3],1,73,0,0,{tint:v<500?[1.41,1.36,1.23]:[1.49,1.44,1.33],reflectorDepth:.078,
      bend:{us:[-.073,.073],vs:[-.073,.073],d:[[-1,1],[-1,1]].map(row=>row.map(a=>-s*a*.073*til))}});
   }
   for(let i=0;i<9;i++){
    const y=540+i*24;
    rect(s*177,y,-880,337+i*4,8,grille);
    rect(s*181,y+4,-881,340+i*4,2,i===4?chrome:zinc);
   }
   const outline=[[0,536],[129,536],[144,542],[169,588],[181,625],[187,718],[181,730],[0,730]];
   const surround=(r,d)=>outline.map(([x,y])=>[s*x*(1+r/170),y+r*(y-636)/94,-884-d]);
   for(const [a,b,d,k] of [[-7,3,0,silver],[-4,1,2,bright],[3,6,-1,iron]]){
    const t=surround(b,d);
    strip(surround(a,d).map((v,i)=>[v,t[i]]),k,front,'grille surround');
   }
   // Deep amber and clear corner unit, tapering into the front wing.
   const wrap=[[721,-808,562,727],[756,-788,550,731],[782,-746,547,733],[796,-672,548,737],[802,-567,585,742],[803,-543,635,743]];
   const band=(t,d)=>wrap.map(([x,u,l,h],i)=>[s*(x+d*(i<2?.54:1)),mix(l,h,t),u-d*(i<2?1:.12)]);
   let prev=band(0,0);
   for(const [t,d,k] of [[.05,4,seal],[.12,7,zinc],[.45,9,paper],[.48,10,iron],[.52,10,seal],[.91,8,amber],[.94,6,[.61,.082,.002]],[1,1,ink]]){
    const next=band(t,d);
    strip(prev.map((v,j)=>[v,next[j]]),k,outside,'indicator');prev=next;
   }
   for(let i=0;i<6;i++){
    const t=i<3?.17+.1*i:.57+.102*(i-3),b=band(t+.012,11);
    strip(band(t,11).map((v,j)=>[v,b[j]]),i<3?silver:[1,.44,.037],outside,'indicator ribs');
   }
  }
  rect(0,636,-886,122,36,ink);
  word('YAWL',(x,y)=>[x*106,636+y*21,-889],yellow,front);
  for(const y of [530,738])rect(0,y,-881,714,6,chrome);
 });
 mount('lightPod',0,'lightPod',()=>{
  for(const s of sides){
   for(const [v,y,u] of (night?[[285,435,-1058],[353,676,-1023]]:[[285,435,-1058]])){
    const x=s*v;
    cyl([x,445,-919],[x,y,-986],14,iron);
    const ring=(r,d)=>circle(22,(a,b)=>[x+a*r,y+b*r,u-d]);
    border(ring,[[91,1],[95,4,chrome],[99,2,zinc],[104,0,dark],[104,-21,seal],[97,-33,iron],[72,-70,ink],[43,-91,seal],[20,-98,iron]],P(x,y,u+60),'rally light');
    poly(ring(20,-98),seal,rear,'back');
    lamp('aux',[x,y,u-3],1,91,0,0,{tint:[1.52,1.44,1.24],reflectorDepth:.072});
   }
  }
 });
 const aft=x=>3525-.000397*Math.max(0,x-330)**2;
 mount('rearLamps',0,'',()=>{
  for(const s of sides){
   const loop=[[590,506],[600,499],[770,499],[785,510],[795,538],[785,675],[765,717],[753,726],[611,726],[601,719]];
   const sag=(x,y)=>aft(x)-3525-.025*(y-506);
   const lens=optical(s,'tail',692,612,3525,loop,[590,610,658,704,747,770,795],[499,532,580,605,646,681,726],sag,
    [['tred','tail',0,.52,0,.44],['tred','stop',.52,1,0,.44],['rev','rev',0,1,.44,.68],['tamb','none',0,1,.68,1]],.052);
   lamps.at(-1).cellTints={tred:[1.59,.16,.104],rev:[1.33,1.34,1.3],tamb:[1.52,.72,.27]};
   poly(lens(0,-14),seal,rear,'lamp bucket');
   border(lens,[[0,0],[2,2,zinc],[5,0,seal],[7,-55,ink]],rear,'lamp seal');
   for(const [y,w,k] of [[550,2,scarlet],[598,6,seal],[600,1,zinc],[653,6,seal],[655,1,zinc],[697,2,amber]]){
    strip([607,658,704,747,770,783].map(x=>[y-w/2,y+w/2].map(h=>[x*s,h,3529+sag(x,h)])),k,rear,'lens divider');
   }
   const corner=[[784,3442],[796,3427],[804,3397],[807,3347],[807,3328]];
   for(const [l,h,k] of [[0,.08,seal],[.08,.43,scarlet],[.43,.47,ink],[.47,.67,paper],[.67,.7,ink],[.7,.94,amber],[.94,1,ink]]){
    strip(corner.map(([x,u],i)=>[l,h].map(t=>[s*(x+5-8*t*t),mix(498+Math.max(0,i-1)*46,733,t),u-9*t])),k,outside,'lamp return');
   }
  }
  rect(0,608,3504,463,138,seal,rear);
  rect(0,608,3506,444,118,paper,rear);
  word('Y  49  206',(x,y)=>[-x*392,609+y*73,3509],ink,rear);
  box(0,716,3517,300,39,35,ink);
  box(0,733,3534,265,9,12,silver);
  cyl([0,715,3531],[0,715,3544],13,zinc);
  for(const s of sides)strip([0,300,378,426,481,518,566,596].map(x=>[[s*x,736,aft(x)-9],[s*x,746,aft(x)-10]]),rib,rear,'shut line');
 });
 mount('hatch',R,'',()=>{
  // Black upturned lip across the foot of the heated backlight.
  for(const s of sides){
   const path=[[0,2859,0,1],[288,2843,.10,1],[508,2813,.19,.98],[588,2789,.34,.94],[641,2762,.63,.77],[672,2724,.91,.41]];
   sweep(s,path,[[966,-190],[982,-286,ink],[1042,-24,seal],[1048,6,rib],[1044,21,ink],[1029,22,dark],[981,0,black],[966,-190,dark]],[0,.99,-1.809],'spoiler');
   const seam=range(2859,3499).map(r=>mirror(r.pts[15],s));
   track(seam,8,ink,up);
   track(seam.map(([x,y,u])=>[x-6*s,y+1,u]),3,zinc,up);
  }
  const label=(str,x,w)=>word(str,(a,b)=>{
   const X=x-w*a,u=3389-89*b;
   return [X,835+24*b-29*(.57*(X/706)**2+.43*(X/706)**6),u-.000195*Math.max(0,Math.abs(X)-330)**2];
  },chrome,up);
  label('YAWL',499,168);label('20T  TURBO',-478,239);
 });
 // Follow the actual loft and its piecewise interpolation for graphics,
 // opening lines and trim. Offsets below are in millimetres.
 const across=(q,y)=>{
   for(let j=4;j<11;j++){
     const a=q[j],b=q[j+1];
     if(y<=b[1])return mix(a[0],b[0],Math.max(0,(y-a[1])/(b[1]-a[1])));
   }
   return q[11][0];
 };
 const surface=(u,y)=>{
   const i=rows.findIndex(r=>r.u>=u),a=rows[i-1],b=rows[i];
   return mix(across(a.pts,y),across(b.pts,y),(u-a.u)/(b.u-a.u));
 };
 for(const s of sides){
   const N=[s,0,0],pt=(q,d=0)=>[s*(q[0]+d),q[1],q[2]],side=(u,y,d)=>[s*(surface(u,y)+d),y,u];
   const door=panels.find(t=>t.sd===s&&t.kind==='door').n;
   const paint=(l,h,y,z,k,d,tag='paint')=>{
     const list=[l,...range(l+1,h-1).map(r=>r.u),h];
     const levels=[y,...[384,748,760,772,845,881].filter(v=>v>y&&v<z),z];
     for(let i=1;i<levels.length;i++)
       strip(list.map(u=>[side(u,levels[i-1],d),side(u,levels[i],d)]),k,outside,tag);
   };
   const rail=(a,b,j,k,w,d)=>track(range(a,b).map(r=>pt(r.pts[j],d)),w,k,outside,N,0,'rail');
   const edge=(u,d)=>yaRise206.map(t=>pt(yaPane206(at(u),t),d));
   const vert=(u,w,k,d)=>track(edge(u,d),w,k,outside,N,0,'upright');
   for(const [l,h,panel] of [[660,1618,door],[1661,2372,0]])mount('side glazing',panel,'',()=>{
    for(const [k,w,d] of [[ink,25,6],[zinc,6,9],[silver,2,10]]){
     for(const j of [11,12])rail(l,h,j,k,w,d);
     for(const u of [l,h])vert(u,w,k,d);
    }
   });
   mount('roof surround',0,'',()=>{
    rail(627,2422,15,seal,16,6);
    rail(627,2422,15,zinc,6,10);
    for(const [u,w,k,d] of [[1618,7,black,5],[1661,5,iron,7]])vert(u,w,k,d);
    const c=yaPost206(at,true).courses;
    const flame=(t,q)=>{
     const j=Math.min(4,Math.floor(t));
     return pt(q[j].map((v,i)=>mix(v,q[j+1][i],t-j)),5);
    };
    for(const [a,b,k] of [[.13,1.66,yellow],[1.66,2.17,blue]]){
     const edge=(q,i,t)=>flame(.22+(t-.22)*[1,1.16,1.21,1.18,.94,.62,.31][i],q);
     const heel=(u,y)=>side(u,y,11);
     const joins=k===blue?
       [[heel(2331,880),heel(2331,905)],[heel(2417,907),heel(2390,920)],[heel(2470,957),heel(2435,961)],[heel(2476,986),heel(2435,987)]]:
       [[heel(2331,905),heel(2331,981)],[heel(2390,920),heel(2363,995)],[heel(2435,961),heel(2375,1011)],[heel(2435,987),heel(2377,1019)]];
     // The innermost line at the glass runs on the high side of the
     // horizontal stripe, then turns up the leading edge of the pillar.
     const start=joins.map(([p,q])=>[q,p]);
     const profiles=c.map((q,i)=>[edge(q,i,a),edge(q,i,b)]);
     profiles[0]=k===blue?[heel(2435,996),heel(2474,999)]:[heel(2379,1023),heel(2435,996)];
     strip([...start,...profiles],k,outside,'pillar stripe');
    }
   });
   // Long rising stripe follows the curved waist and turns around the
   // trailing edge of the quarter window. Split at the two door cuts.
   const belt=u=>f(u,[[-677,744],[-386,774],[0,793],[542,811],[1200,825],[1813,835],[2224,858],[2282,869],[2331,880],[2372,914],[2422,930],[2473,970]]);
   for(const [l,h,panel] of [[-677,542,0],[542,1618,door],[1618,2331,0]])mount('coachline',panel,'',()=>{
    for(const [a,b,k] of [[0,26,blue],[26,106,yellow]]){
     const stations=range(l,h);
     const point=(u,v)=>{
      const top=at(u)[10][1]-3+Math.max(0,u-386)*.23;
      const height=Math.min(belt(u)+106*f(u,[[-677,.53],[0,.9],[542,1],[2224,1],[2372,.88]]),top);
      return side(u,mix(belt(u),height,v/106),9);
     };
     for(let j=a;j<b;j+=20)strip(stations.map(({u})=>[point(u,j),point(u,Math.min(j+20,b))]),k,outside,'paint');
    }
   });
   for(const [l,h,panel] of [[-677,542,0],[542,1618,door],[1618,3410,0]])mount('waist',panel,'',()=>{
    rail(l,h,8,seal,7,3);rail(l,h,9,iron,3,4);
   });
   for(const [l,h,panel] of [[-592,-398,0],[405,542,0],[542,1578,door],[1578,2065,0],[2878,3187,0]])mount('side trim',panel,'',()=>{
    paint(l,h,390,427,seal,10,'rub strip');paint(l,h,417,424,zinc,12,'insert');
   });
   mount('wheel wells',0,'',()=>{
    // A dark return closes the bright strip above the tyre at ride height.
    for(const a of [0,2473]){
     const arc=range(a-386,a+386);
     strip(arc.map(r=>{
      const [,y,u]=r.pts[4];
      return [[s*564,y-8,u],[s*564,Math.max(y+12,718),u]];
     }),ink,outside,'wheel liner');
    }
   });
   mount('quarter',0,'',()=>{
    const duct=(h,t,d)=>side(2358+t*281+62*h,829+96*h,d);
    const part=(l,h,a,b,k,d)=>plate([duct(l,a,d),duct(l,b,d),duct(h,b,d),duct(h,a,d)],k,outside,'quarter vent');
    part(0,1,0,1,ink,10);
    for(let i=0;i<12;i++)part(.12,.88,i/12+.018,i/12+.041,rib,14);
    for(const j of [0,.93])part(j,j+.07,-.02,1.02,iron,14);
    if(s<0){
     const fill=(r,d)=>circle(20,(x,y)=>side(2920+x*r,687+y*r,d));
     poly(fill(61,5),ink,outside,'fuel recess');
     border(fill,[[48,11],[52,14,zinc],[55,14,bright],[59,6,seal]],outside);
     poly(fill(48,12),seal,outside,'fuel cap');
     cyl(side(2920,687,11),side(2920,687,17),12,zinc);
    }
    for(const [u,x] of [[396,699],[2874,714]]){
     plate([[s*(x-117),355,u],[s*(x+109),354,u],[s*(x+113),92,u+76],[s*(x-117),92,u+76]],dark,rear,'mud flap');
     for(const t of [-85,0,84])cyl([s*(x+t),318,u+10],[s*(x+t),318,u+19],7,iron);
    }
   });
   mount('door',door,'',()=>{
    for(const u of [542,1618]){
     const q=at(u).slice(5,12);
     track(q.map(v=>pt(v,12)),7,ink,outside,N,0);
     if(u===542)track(range(542,660).map(r=>pt(r.pts[11],7)),6,ink,outside,N,0);
    }
    paint(1378,1568,849,897,dark,10,'handle recess');
    for(const [l,h,k] of [[867,877,zinc],[877,894,silver],[894,899,bright]])paint(1386,1560,l,h,k,23,'handle');
    for(const u of [1394,1551])cyl(side(u,879,5),side(u,879,23),11,iron);
    cyl(side(1535,833,10),side(1535,833,19),17,chrome);
    cyl(side(1535,833,19),side(1535,833,21),6,ink);
    paint(907,1360,446,920,paper,11,'number board');
    paint(907,1360,827,920,blue,13,'rally header');
    word('YAWL',(x,y)=>side(1134+355*x*s,876+56*y,16),paper,outside);
    // Draw the race number as painted strokes on the curved door skin.
    const number=(x,y)=>side(1134+s*x,639+y,19);
    const stroke=(a,b,w)=>track([number(...a),number(...b)],w,black,outside,N,0,'race number');
    stroke([-71,-132],[-71,136],39);
    stroke([-177,-35],[-21,-35],37);
    stroke([-162,-40],[-68,126],35);
    const bowl=(r,a)=>number(93+r*Math.cos(a),53+r*1.14*Math.sin(a));
    const loop=Array.from({length:21},(_,i)=>[bowl(44,i*Math.PI/10),bowl(81,i*Math.PI/10)]);
    strip(loop,black,outside,'race number');
    track([[156,57],[153,-31],[131,-84],[100,-111],[65,-113],[31,-94]].map(v=>number(...v)),38,black,outside,N,0,'race number');
   });
   const fit=s>0?'mirrorL':'mirrorR';
   mount(fit,door,fit,()=>{
    cyl([s*764,926,742],[s*865,984,773],21,iron);
    cyl([s*792,923,742],[s*826,948,753],30,ink);
    const shell=(r,d)=>circle(12,(a,b)=>[s*(885+r*Math.sign(a)*Math.sqrt(Math.abs(a))),1039+r*.69*Math.sign(b)*Math.sqrt(Math.abs(b)),784+d+25*a]);
    const ref=P(885*s,1038,773);
    border(shell,[[66,22],[72,24,rib],[80,20,ink],[82,-7,dark],[72,-26,seal],[46,-34,iron]],ref,'mirror');
    poly(shell(66,22),silver,rear,'mirror glass');poly(shell(46,-34),seal,front,'mirror back');
   });
 }
 for(const [l,h,back] of [[390,603,false],[2473,2859,true]])mount("glass trim",back?R:0,"",()=>{
     // Trace every vertex of the opening. A continuous cross-section
     // keeps the bead on the seal, including the four curved corners.
     const path=[...at(l).slice(15).reverse(),...range(l+1,h-1).map(r=>r.pts[15]),...at(h).slice(15)];
     for(const s of sides){
       const ref=[0,-5,back?6:-5];
       const profile=path.map((q,i)=>{
         const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
         const normal=[(back?.72:.33)*(q[0]/710)**3,.84,back?.54:-.56];
         const across=ckCross(normal,ckSub(b,a)),L=Math.hypot(...across);
         return (w,rise)=>mirror(q.map((v,k)=>v+normal[k]*rise+w*across[k]/L),s);
       });
       for(const [w,d,k] of [[11,3,seal],[5,5,chrome],[2,6,zinc]])
         strip(profile.map(p=>[p(-w,d),p(w,d)]),k,ref,'screen bead');
     }

 });
 mount('bonnet',H,'',()=>{
  const line=range(-841,299);
  for(const s of sides){
   const crown=(r,x,d)=>{
    const a=r.pts.slice(15).reverse();
    let j=1;
    while(j<a.length-1&&a[j][0]<x)j++;
    const t=(x-a[j-1][0])/(a[j][0]-a[j-1][0]);
    return [s*x,mix(a[j-1][1],a[j][1],t)+d,mix(a[j-1][2],a[j][2],t)];
   };
   track(line.map(r=>mirror(r.pts[10],s)),5,ink,outside,[s,0,0],3);
   for(const [a,b,k] of [[0,.54,blue],[.54,.68,yellow],[.68,1,blue]]){
    const fan=(r,t)=>crown(r,t*(50+(r.u+841)*.298),5);
    strip(line.map(r=>[fan(r,a),fan(r,b)]),k,up,'bonnet flash');
   }
   const point=(x,u,d)=>[s*x,f(u,yaBonnet206)-10*(x/425)**2+d,u];
   const pin=(r,d)=>circle(12,(x,y)=>point(477+r*x,186+r*y,d));
   border(pin,[[4,9],[15,9,chrome],[20,7,zinc],[23,3,dark]],up);
   cyl(point(477,186,6),point(477,186,20),6,zinc);
   cyl(point(477,186,21),point(439,173,15),3,silver);
  }
  // Lozenge with the game marque on the bonnet, facing approaching traffic.
  const mark=(x,u,d)=>[x,f(u,yaBonnet206)+d-23*(x/670)**2,u];
  for(const [r,d,k] of [[159,10,ink],[151,12,yellow],[137,14,blue]]){
   const path=[-386-r*.71,-427,-386,-337,-299,-386+r*.71];
   strip(path.map(u=>{
    const w=r*(1-.54*Math.abs(u+386)/(.71*r));
    return [mark(-w,u,d),mark(w,u,d)];
   }),k,up,'bonnet badge');
  }
  word('YAWL',(x,y)=>mark(x*226,-373+66*y,19),paper,up);
  word('20T',(x,y)=>mark(x*108,-440+33*y,20),yellow,up);
  const half=at(299).slice(10);
  track([...half,...half.slice(0,-1).reverse().map(q=>mirror(q,-1))],6,seal,up);
 });
 mount('scuttle',0,'',()=>{
  box(0,984,288,548,33,64,dark);
  for(let i=-16;i<=16;i++)box(i*16,983,254,5,27,5,iron);
  box(0,1003,287,554,7,76,body);
  cyl([0,1433,1640],[0,1456,1640],15,ink);
  cyl([0,1456,1640],[0,1773,1762],3,iron,6);
 });
}
function yaRim206(B,pt,xf,r,th,N){
 const back=xf-.048,o=pt(-1,0,0),silver=[.531,.544,.55],lip=[.84,.853,.86],dark=[.013,.015,.018],alloy=[.213,.229,.24];
 B.end();B.begin('rim',o,false,true);
 const profile=[[xf,r+.007],[xf+.009,r-.003,lip],[xf+.006,r-.013,silver],[back+.014,r-.034,alloy],[back+.013,r-.047,silver]];
 const rings=levels=>{
   for(let j=0;j<N;j++)for(let i=1;i<levels.length;i++){
     const a=th(j),b=th(j+1),[x,w]=levels[i-1],[y,v,k]=levels[i];
     B.quad(pt(x,w,a),pt(x,w,b),pt(y,v,b),pt(y,v,a),k,null,o)
   }
 };
 for(let i=0;i<N;i++)B.tri(pt(back,0,0),pt(back,r-.008,th(i)),pt(back,r-.008,th(i+1)),dark,null,o);
 rings(profile);
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4+.18;
   const q=[[.062,.222,.039],[.091,.16,.043],[.13,.106,.038],[r-.039,.136,.02]];
   for(let j=1;j<q.length;j++){
     const v=(h,s,w=0)=>pt(back+q[h][2]+w,q[h][0],a+s*q[h][1]);
     for(const s of [-1,1]){
       B.quad(v(j-1,0,.005),v(j-1,s),v(j,s),v(j,0,.005),s>0?silver:lip,null,o);
       B.quad(v(j-1,s),v(j-1,s,-.018),v(j,s,-.018),v(j,s),alloy,null,pt(back+.019,(q[j-1][0]+q[j][0])/2,a))
     }
   }
 }
 B.end();B.begin('rimDetail',o,false);
 rings([[back+.024,.081],[back+.042,.067,silver],[back+.045,.032,silver],[back+.049,.028,alloy]]);
 for(let j=0;j<N;j++)B.tri(pt(back+.049,0,0),pt(back+.049,.028,th(j)),pt(back+.049,.028,th(j+1)),dark,null,o);
 for(const [d,k,x] of [[.014,dark,.046],[.008,lip,.047]])for(let i=0;i<4;i++){
   const a=i*Math.PI/2+.577;
   const v=j=>{const y=.05715+d*Math.cos(j*Math.PI/3),z=d*Math.sin(j*Math.PI/3);return pt(back+x,Math.hypot(y,z),a+Math.atan2(z,y))};
   for(let j=1;j<5;j++)B.tri(v(0),v(j),v(j+1),k,null,o);
 }
}
