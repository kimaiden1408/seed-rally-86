// Polacca V4. Fulvia Rallye 1.6 HF coupé. All sections in millimetres
// from the front spindle, increasing aft. FIA 3006, extension on p.29.
const poLegacy211={land:G4_LANDMARKS.polacca_v4,shape:G4_SHAPE.polacca_v4};
G4_LANDMARKS.polacca_v4={...poLegacy211.land,fo:.805,ro:.8,W:1.685,nose:.714,
 cowl:[.45,.859],wsTop:[.977,1.254],peak:[1.391,1.3],roofEnd:[1.947,1.244],
 hatch:50.2,belt:.826,sill:.23,gc:.17,roofHW:.578,beltHW:.727,
 hw:{nose:.32,fa:.8425,b:.774,ra:.835,tail:.33},blister:{out:.0685,profile:'round'}};
G4_SHAPE.polacca_v4={...poLegacy211.shape,doorF:.645,visor:.688,xB:1.777,xC:2.198,xC2:2.315,
 glassBase:.843,deckEnd:[3.13,.738],tailTop:.721,
 nose:{...poLegacy211.shape.nose,db:0,ds:.023},tail:{...poLegacy211.shape.tail,db:0}};
function poStyle211(){
 return {name:'Polacca V4',po210:true,layout:'Two-door rally coupé, narrow V4, front-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.185,.333],len:.39,park:-.018,t:.096},frame:'black',flare:'round',
   rim:['multi',4,'#be9346'],rimIn:13,livery:{base:'#cb211d',hood:'#202226',roof:'#cb211d',band:'#f4f0e6',pin:'#c1af76'},
   aero:[],mudflaps:false,exhaust:{x:-.445,y:.255,r:.032,tip:.058}};
}
const poHood211=[[-805,685],[-782,714],[-735,741],[-638,779],[-510,802],[-382,817],[-190,835],[0,846],[222,851],[355,854],[450,859],[690,868]];
const poDeck211=[[2040,854],[2315,847],[2435,843],[2600,832],[2760,819],[2930,799],[3060,768],[3114,750],[3130,738]];
const poArch211=[[-398,230],[-387,251],[-376,287],[-353,377],[-329,458],[-310,497],[-288,532],[-261,562],[-228,588],[-193,610],[-158,628],[-119,642],[-80,652],[-40,658],[0,660],
 [40,658],[80,652],[119,642],[158,628],[193,610],[228,588],[261,562],[288,532],[310,497],[329,458],[353,377],[376,287],[387,251],[398,230]];
// Lower and upper station pairs. The rear edge of the vent pane leans
// just slightly while the door post is nearly upright.
const poCab211=[[690,1032],[741,1074],[764,1090],[800,1101],[927,1114],[948,1132],[1000,1164],[1130,1250],[1350,1402],
 [1510,1540],[1650,1654],[1710,1708],[1759,1751],[1777,1769],[1793,1785],[1840,1805],[1900,1816],[1932,1825],
 [2042,1843],[2160,1873],[2215,1898],[2260,1927],[2315,1959]];
const poU211=[...new Set([-805,-799,-782,-761,-735,-697,-638,-510,-422,...poArch211.map(p=>p[0]),465,542,583,644,...poCab211.map(p=>p[0]),
 ...poArch211.map(p=>2330+p[0]),2770,2840,2930,3010,3060,3093,3114,3125,3130])].sort((a,b)=>a-b);
const poSpan211=[1,.963,.897,.785,.667,.5,.333,.167,0],poRise211=[0,.05,.153,.348,.602,.804,.891,.938,1];
// Plan curvature at each end. The leading stainless strip and the
// trailing chamfer follow the same sections as the lamp apertures.
function poEnd211(x,y,rear){
 const d=Math.abs(x);
 if(rear)return 3130-.000189*Math.max(0,d-330)**2-.00089*Math.max(0,545-y)**2;
 return -805+.000389*Math.max(0,d-320)**2+.0012*Math.max(0,508-y)**2;
}
function poSection211(u){
 const f=xeLine165,m=xeMix165,F=u<1250,v=F?u:u-2330,arch=Math.abs(v)<=398;
 const floor=f(u,[[-805,252],[-638,220],[-382,170],[2558,170],[2770,201],[3010,279],[3130,283]]);
 const sill=f(u,[[-805,399],[-735,314],[-638,258],[-510,248],[-398,230],[2728,230],[2840,265],[3010,342],[3130,435]]);
 const base=f(u,[[-805,688],[-799,705],[-782,722],[-761,734],[-735,747],[-697,755],[-510,763],[0,773],[690,766],[1370,768],[2330,773],[2770,760],[3010,739],[3060,726],[3093,712],[3114,694],[3125,678],[3130,657]]);
 const line=f(u,[[-805,672],[-735,693],[0,705],[690,702],[1777,697],[2330,691],[2930,674],[3130,665]]);
 const belt=f(u,[[-805,692],[-782,716],[-735,742],[-638,773],[-510,802],[-228,823],[0,835],[465,839],[690,844],[1777,843],
  [2315,837],[2600,819],[2770,810],[2930,792],[3060,765],[3114,751],[3130,743]]);
 const ramp=f(Math.abs(v),[[0,1],[228,.99],[288,.96],[329,.92],[353,.81],[376,.55],[387,.27],[398,0]]),t=Math.max(0,1-Math.abs(v)/398);
 const foot=Math.max(sill,arch?f(v,poArch211)-(F?0:6):0);
 const flare=arch?m(base-16,F?842.5:835,ramp)-7*t*(1-t):base-16;
 const lip=arch?ramp:0,wall=arch?492:520,h=foot+Math.min(f(lip,[[0,126],[1,45]]),Math.max(25,line-foot-12));
 const pts=[[0,floor],[wall,floor+13],[wall+4,foot+7],[flare-16,foot+9],[flare-3,foot],[flare,foot+10],
  [flare-4,foot+21],[m(base-5,base-11,lip),h],[base-1,m(h,line,.76)],[base+2,line-7],[base+3,line],
  [base-4,m(line,belt,.19)],[base-40,belt-4],[base-87,belt]].map(([x,y])=>[x,y,u]);
 // Round the crown back into the wing. Keep each successive fold
 // above the last even where the arch nearly touches the belt crease.
 if(arch){
   const roll=Math.min(1,(line-10-foot)/69),span=flare-base;
   pts[5]=[flare,foot+10*roll,u];
   pts[6]=[flare-5*lip,foot+20*roll,u];
   pts[7]=[m(base-5,base+.67*span,lip),m(h,foot+37*roll,lip),u];
   pts[8]=[m(base-1,base+.22*span,lip),m(m(h,line,.76),foot+55*roll+Math.max(0,line-foot-85)*.38,lip),u];
 }
 // The trailing edge of the door returns towards the front as it
 // approaches the rocker. Carry the adjacent folds through the same bend.
 if(u>=542&&u<=1932){
   const d=f(u,[[542,0],[644,1],[1777,1],[1932,0]]);
   const rear=f(u,[[542,0],[1130,0],[1777,1],[1932,0]]);
   for(const [j,y,dx,bow] of [[6,313,4,178],[7,402,2,103],[8,566,1,35],[9,688,0,0]]){
     pts[j][1]=m(pts[j][1],y,d);
     pts[j][0]=m(pts[j][0],base-f(y,[[313,14],[402,8],[566,1],[688,-2]]),d);
     pts[j][2]+=dx*d-bow*rear;
   }
 }
 // Pressed lips on each end return into a rounded valance.
 const loss=F?Math.max(0,(-u-510)/295):Math.max(0,(u-2840)/290);
 for(const p of pts)p[2]+=loss*((F?805:-3130)+poEnd211(p[0],p[1],!F));
 // At the end stations the lower return sweeps up and out of the pan.
 // It meets the face without exposing a wheel-well corner to the front.
 if(loss>0){
   const roll=F?[[374,14],[473,26],[534,38],[576,59],[609,94],[638,147],[662,208]]:
     [[398,15],[477,25],[528,24],[570,47],[604,81],[629,125],[647,184]];
   for(let i=0;i<roll.length;i++){
     const q=pts[i+1],[x,y]=roll[i],r=loss**2;
     q[0]=m(q[0],x,r);q[1]=m(q[1],floor+y,r);
     q[2]=u+loss*((F?805:-3130)+poEnd211(q[0],q[1],!F))
   }
 }
 const row={u,arch,pts};
 if(u<690||u>2315){
   const slope=F?Math.max(0,(u-398)/292):Math.max(0,(2600-u)/285);
   const w=pts[13][0];
   row.lid=[pts[13],...poSpan211.slice(1).map((r,j)=>{
     const x=j===4&&loss===1?(F?320:330):r*w,z=u+slope*(F?-240:120)*(1-r*r);
     const y=m(f(z,F?poHood211:poDeck211),belt,r*r);
     return [x,y,z+loss*((F?805:-3130)+poEnd211(x,y,!F))];
   })];
   return row;
 }
 const top=f(u,poCab211),front=u<1370;
 const crown=f(top,[[1032,1254],[1074,1274],[1150,1289],[1250,1297],[1402,1300],[1540,1297],[1654,1290],[1785,1277],[1843,1268],[1898,1257],[1959,1244]]);
 const fall=f(top,[[1032,33],[1074,14],[1090,9],[1114,5],[1164,2],[1250,0],[1654,7],[1751,12],[1785,13],[1805,15],[1825,17],[1843,19],[1873,22],[1898,30],[1927,42],[1959,58]]);
 const width=f(top,[[1032,560],[1074,567],[1150,574],[1692,572],[1843,567],[1898,564],[1959,557]]);
 row.side=poRise211.map(t=>{
   const bend=t*(1-t),arc=front?-6:13;
   const corner=f(u,[[690,0],[741,4],[764,3],[800,2],[927,0],[1793,0],[1840,1],[1900,3],[1932,4],[2042,8],[2160,15],[2215,22],[2315,0]]);
   const drop=corner*f(t,[[0,0],[.602,.18],[.804,.51],[.891,.78],[.938,1],[1,0]]);
   const vent=f(u,[[690,0],[800,.45],[927,1],[948,.7],[1130,0]])*bend;

   return [m(base-87,width,t)+24*bend,m(belt,crown-40-fall,t)+8*bend-drop,m(u,top,t)+arc*bend-60*vent];
 });
 row.roof=poSpan211.map(r=>[width*r,crown-(40+fall)*(.54*r**7+.46*r*r),top+f(u,[[690,-55],[1130,-21],[1350,-11],[1793,5],[2315,-12]])*(1-r*r)]);
 row.roof[0]=row.side.at(-1);
 return row;
}
// The two screens share their outer vertices with the posts. The glass
// curves more at the scuttle than at the upper rail.
function poGlass211(row,back){
 return poRise211.map((t,i)=>poSpan211.map((r,j)=>{
   if(!j)return row.side[i];
   const k=t*(1-t),top=row.roof[j],bot=[row.pts[13][0]*r,xeMix165(back?843:859,row.pts[13][1],r*r),row.u+(back?120:-240)*(1-r*r)];
   return [xeMix165(bot[0],top[0],t)+14*k*r,xeMix165(bot[1],top[1],t)+8*k,
     xeMix165(bot[2],top[2],t)+k*(back?13:-6)+k*(back?20:-24)*(1-r*r)];
 }));
}
function poHull211({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001];
 Object.assign(H,{hinge:{p:p(0,844,393),a:[-1,0,0]},latch:p(0,702,-781),stay:1.14,max:1.42,z0:a-.393,zEnd:a+.805});
 Object.assign(R,{kind:'boot',id:'boot',hatch:false,hinge:{p:p(0,836,2479),a:[1,0,0]},latch:p(0,738,3130),stay:1.18,max:1.51,z0:a-2.479,zEnd:a-3.13});
 for(const d of doors)Object.assign(d,{zF:a-.644,zR:a-1.777,hinge:{p:p(743*d.sd,578,644),a:[0,-d.sd,0]},latch:p(765*d.sd,789,1777)});
 const rows=D.poRows=poU211.map(poSection211),at=u=>rows.find(v=>u===v.u);
 for(const back of [false,true]){
   const r=at(back?2315:690);r.screen=poGlass211(r,back);r.lid=r.screen[0]
 }
 B.begin('shell',null,true,true);G.begin('glass',null,false,true);
 for(const sd of [-1,1]){
   const door=doors.find(d=>d.sd===sd).n,pt=([x,y,u])=>p(sd*x,y,u);
   const join=(prev,next,style)=>{
     for(let j=0;j<prev.length-1;j++){
       const [k,n=0,glass=false]=style(j),S=glass?G:B;
       const s=S.pn.length,face=[prev[j],next[j],next[j+1],prev[j+1]].map(pt);
       S.quad(...(sd>0?face:face.reverse()),k);S.pn.fill(n,s)
     }
   };
   for(let i=1;i<rows.length;i++){
     const l=rows[i-1],r=rows[i],u=(l.u+r.u)*.5,dr=u>644&&u<1777;
     join(l.pts,r.pts,j=>[(j<4&&(u>-520&&u<2800)||j<2)?xeRub165:u<644&&j>=12?C.hood:C.base,dr&&j>=6?door:0]);
     if(l.lid&&r.lid)join(l.lid,r.lid,j=>[u<690?C.hood:C.base,j>=3?(u<398?H.n:u>2488?R.n:0):0]);
     if(l.side&&r.side){
       join(l.side,r.side,j=>{
         const pane=(u>741&&u<1759||u>1793&&u<2215)&&j<7;
         return [pane?C.white:u>1759&&u<1793?xeInk165:C.base,dr&&u>741&&j<7?door:0,pane]
       });
       join(l.roof,r.roof,()=>[C.roof]);
     }
   }
   for(const back of [false,true]){
     const screen=at(back?2315:690).screen;
     for(let i=1;i<screen.length;i++){
       const a=screen[i-1],b=screen[i];
       join(back?b:a,back?a:b,j=>[j===0?C.base:C.white,0,j!==0]);
     }
     const edge=back?rows.at(-1):rows[0],loop=[...edge.pts,...edge.lid.slice(1)];
     // Bridge both half-caps at the centre with identical perimeter samples.
     const centre=back?575:527,to=(x,y)=>pt([x,y,poEnd211(x,y,back)]);
     const ring=t=>loop.map(([x,y])=>to(x*t,xeMix165(centre,y,t)));
     let last=loop.map(pt);
     for(const t of [.86,.69,.45,.22,0]){
       const inner=ring(t);
       for(let j=1;j<last.length;j++){
         const f=[inner[j-1],last[j-1],last[j],inner[j]];
         B.quad(...((back?sd<0:sd>0)?f:f.reverse()),C.base);
       }
       last=inner;
     }
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
// Gold four-spoke competition casting with paired webs and a dropped lip.
function poRim211(B,pt,xf,r,th,N){
 const o=pt(-1,0,0),back=xf-.045,gold=[.716,.478,.119],lit=[.916,.718,.286],
   deep=[.229,.117,.032],shadow=[.017,.014,.012],nut=[.48,.473,.432];
 B.end();B.begin('rim',o,false,true);
 function rings(list){
   for(let i=0;i<N;i++)for(let j=1;j<list.length;j++){
     const [x,w]=list[j-1],[y,v,k]=list[j];
     B.quad(pt(x,w,th(i)),pt(x,w,th(i+1)),pt(y,v,th(i+1)),pt(y,v,th(i)),k,null,o)
   }
 }
 for(let i=0;i<N;i++)B.tri(pt(back,0,0),pt(back,r-.008,th(i)),pt(back,r-.008,th(i+1)),shadow,null,o);
 rings([[xf,r+.006],[xf+.01,r,lit],[xf+.011,r-.012,gold],[back+.024,r-.024,deep],[back+.02,r-.047,gold]]);
 const q=[[.037,.77,.043],[.064,.49,.052],[.102,.248,.039],[.123,.227,.031],[.136,.312,.022]];
 for(let i=0;i<4;i++)for(let j=1;j<q.length;j++){
   const v=(h,t)=>pt(back+q[h][2]+Math.abs(t)*.004,q[h][0],i*Math.PI/2+.274+q[h][1]*t);
   for(const [a,b,k] of [[-1,-.78,lit],[-.78,-.5,gold],[-.5,-.36,deep],[-.36,.36,gold],[.36,.5,deep],[.5,1,lit]]){
     const face=[v(j-1,a),v(j,a),v(j,b),v(j-1,b)];
     B.quad(...face,k,null,o)
   }
 }
 B.end();B.begin('rimDetail',o,false);
 rings([[back+.03,.078],[back+.047,.075,gold],[back+.054,.067,lit],[back+.056,.06,gold],[back+.057,.043,lit],[back+.057,.034,gold],[back+.045,.031,deep]]);
 rings([[xf+.01,r-.007],[xf+.012,r-.009,lit],[xf+.012,r-.011,gold]]);
 for(let i=0;i<N;i++)B.tri(pt(back+.045,0,0),pt(back+.045,.031,th(i)),pt(back+.045,.031,th(i+1)),shadow,null,o);
 rings([[xf-.029,r-.039],[xf-.023,r-.033,lit],[xf-.023,r-.029,gold]]);
 for(let i=0;i<4;i++)for(const [d,k,x] of [[.018,deep,.058],[.015,shadow,.059],[.01,nut,.061],[.006,deep,.062]]){
   const v=j=>{const y=.057+d*Math.cos(j*Math.PI/3),z=d*Math.sin(j*Math.PI/3);return pt(back+x,Math.hypot(y,z),.274+Math.PI/4+i*Math.PI/2+Math.atan2(z,y))};
   for(let j=1;j<5;j++)B.tri(v(0),v(j),v(j+1),k,null,o);
 }
}
function poParts211(c,panels,num){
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
 const rows=D.poRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),at=u=>rows.find(r=>r.u===u).pts;
 const H=panels.find(p=>p.id==='hood').n,R=panels.find(p=>p.id==="boot").n;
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
 const circle=(n,point)=>Array.from({length:n},(_,i)=>point(Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)));
 const zinc=[.319,.355,.39],bright=[.86,.88,.885],paper=[.824,.816,.78],scarlet=[.63,.019,.013];
 const font={
   P:['1110','1001','1110','1000','1000'],C:['0111','1000','1000','1000','0111'],
   '5':['1111','1000','1110','0001','1110'],F:['1111','1000','1110','1000','1000'],
   Y:['10001','01010','00100','00100','00100'],W:['10001','10001','10101','10101','01010'],
   R:['1110','1001','1110','1010','1001'],U:['1001','1001','1001','1001','0110'],
   B:['1110','1001','1110','1001','1110'],'9':['0110','1001','0111','0001','1110'],
   '7':['1111','0001','0010','0100','0100'],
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
 // The small flat across the nose turns back just ahead of each lamp.
 const F=(x,y,d=0)=>[x,y,poEnd211(x,y,false)-d],E=(x,y,d=0)=>[x,y,poEnd211(x,y,true)+d];
 const oval=(w,h,t)=>circle(28,(a,b)=>t((w-h)*Math.sign(a)+h*a,h*b));
 const field=(edge,k,ref,kind)=>{
   B.begin(kind,ref,false);
   const mid=edge.reduce((a,b)=>a.map((v,i)=>v+b[i]/edge.length),[0,0,0]);
   for(let i=0;i<edge.length;i++)B.tri(P(...mid),P(...edge[i]),P(...edge[(i+1)%edge.length]),k);
   B.end();
 };
 const badge=(x,y,w,h,n,d,face=F)=>{
   const path=[[-1,.38],[-.9,.48],[0,.59],[.9,.48],[1,.38],[.83,-.01],[.56,-.28],[0,-.57],[-.56,-.28],[-.83,-.01]];
   const edge=(r,z)=>path.map(([a,b])=>face(x+r*w*a,y+r*h*b,d+z));
   field(edge(1,0),[.01,.034,.08],n,'shield');
   border(edge,[[.78,1],[.88,3,zinc],[.95,5,bright],[1,2,chrome],[1.02,-8,iron]],n);
   word('P',(a,b)=>face(x+(face===E?-32:32)*a,y+7+46*b,d+7),paper,n);
 };
 mount('front fascia',0,'',()=>{
   // Black radiator opening. Taper the slats, leaving the two triangular
   // brake openings beside the bottom corners of the shield grille.
   const width=y=>249+(y-437)*.37;
   strip([437,485,543,600,681].map(y=>[F(-width(y),y,6),F(width(y),y,6)]),black,front,'radiator');
   for(let x=-215;x<=215;x+=14)rect(x,561,-813,2,220,grille);
   for(const x of [-157,0,157])rect(x,562,-818,9,221,iron);
   for(let j=0;j<12;j++){
     const y=446+20.5*j,w=width(y)-4;
     strip([-w,-w*.52,0,w*.52,w].map(x=>[[x,y-3+6*(x/w)**2,-825+7*(x/w)**2],[x,y+2+6*(x/w)**2,-825+7*(x/w)**2]]),j===11?chrome:zinc,front,'slat');
     rect(0,y+1,-826,2*w*.62,1.5,silver);
   }
   for(const s of sides){
     const bays=[[251,438,467],[304,440,592],[342,442,675],[414,445,678],[510,450,679],[588,456,680],[634,463,680],[673,474,678],[694,488,669],[710,510,647],[718,534,625],[720,565,599]];
     const course=(h,d=0)=>bays.map(([x,l,r])=>F(s*x,mix(l,r,h),d));
     for(const [a,b] of [[0,.5],[.5,1]])strip(course(a,7).map((q,i)=>[q,course(b,7)[i]]),body,front,'pressed lamp carrier');
     // Pressed reveal around the bowls and the curved bottom of the grille.
     const ledge=[0,80,162,216].map(x=>F(x*s,429+8*(x/216)**2,13)).concat(course(0,13));
     track(ledge,13,[.19,.009,.005],front,[0,0,-1],2);
     track(ledge,5,silver,front,[0,0,-1],5);
     track([[297,672],[394,677],[496,678],[593,677],[646,676],[673,666],[699,643],[716,613],[720,580]].map(([x,y])=>F(x*s,y,12)),9,iron,front,[0,0,-1],4);

     track([F(s*249,439,14),F(s*336,682,14)],9,chrome,front,[0,0,-1],2);
     const cut=[[264,453],[284,502],[319,455]].map(([x,y])=>F(s*x,y,17));
     poly(cut,ink,front,'inlet');track([...cut,cut[0]],4,zinc,front,[0,0,-1],1);
     // The inboard Fanalone bowls project farther and are larger.
     for(const [v,y,r,til,d] of [[418,561,98,.075,43],[616,564,79,.182,31]]){
       const x=v*s,u=F(x,y,d)[2];
       const ring=(w,k)=>circle(40,(a,b)=>[x+w*a,y+w*b,u-k+til*s*w*a]);
       border(ring,[[r-2,0],[r,5,silver],[r+3,8,bright],[r+7,8,chrome],[r+10,5,zinc],[r+11,2,iron],[r+11,-16,silver],[r+13,-22,zinc],[r+15,-29,seal],[r+15,-56,dark]],P(x,y,u+69),'headlamp bucket');
       for(const angle of [.24,2.34,4.43]){
         const a=Math.cos(angle)*(r+5),b=Math.sin(angle)*(r+5);
         cyl([x+a,y+b,u-7+til*s*a],[x+a,y+b,u-10+til*s*a],2.7,iron,6);
       }
       lamp('head',[x,y,u-5],1,r,0,0,{tint:[1.65,1.61,1.46],reflectorDepth:.082,
         bend:{us:[-r/1000,r/1000],vs:[-r/1000,r/1000],d:[0,1].map(()=>[1,-1].map(a=>a*s*r*.001*til))}});
     }
     // Short wrap-around turn signal on the top corner.
     const turn=(a,b,d)=>[s*(725+18*a+.89*d),648+23*b,-729+48*a-.46*d];
     const pearl=(t,d)=>circle(28,(a,b)=>turn(t*Math.sign(a)*Math.abs(a)**.74,t*Math.sign(b)*Math.abs(b)**.78,d));
     field(pearl(1,17),[.91,.703,.397],front,'indicator');
     border(pearl,[[.63,20],[1,17,amber],[1.07,18,chrome],[1.13,15,bright],[1.23,9,zinc],[1.26,1,seal],[1.24,-21,iron]],front);
     for(const t of [-.67,-.36,0,.36,.67])cyl(turn(t,-.63,20),turn(t,.63,20),1.6,t>0?amber:paper,5);
     const edge=range(-805,-510).map(r=>mirror(r.pts[10],s));
     track(edge,5,silver,up,[s*.6,.8,0],2);
   }
   badge(0,560,62,111,front,31);
   const upper=[-691,-655,-593,-498,-403,-320,0,320,403,498,593,655,691].map(x=>F(x,682+2*Math.cos(x/208),17));
   track(upper,10,ink,front,[0,0,-1],0);track(upper,5,bright,front,[0,0,-1],3);
 });
 // No road bumper on chassis 2263. The four rolled cooling slots and
 // the exposed mounting holes are in the painted apron.
 mount('bumperF',0,'bumperF',()=>{
   for(const s of sides){
     for(const [x,y] of [[99,365],[299,373]]){
       const slot=(w,d)=>oval(69+w,14+w,(a,b)=>F(s*(x+a),y+b,d));
       field(slot(0,12),black,front,'duct');
       border(slot,[[0,12],[1,16,grille],[3,19,silver],[6,18,chrome],[10,13,body],[13,-7,body]],front,'rolled edge');
     }
     const socket=(r,d)=>oval(20+r,6+r,(a,b)=>F(s*(490+b),410+a,d));
     field(socket(0,9),black,front,'bumper mount');border(socket,[[0,10],[2,11,iron],[5,-6,body]],front);
   }
   // Rolled lower valance, interrupted at the number plate mounts.
   const under=[-525,-460,-375,-288,-168,0,168,288,375,460,525].map(x=>F(x,263+33*(x/525)**2,7));
   track(under,11,body,front,[0,0,-1],3);
   box(0,307,-788,293,64,12,iron);rect(0,307,-795,287,59,black);
   word('PO 71 V4',(x,y)=>[257*x,307+40*y,-797],paper,front);
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   box(0,337,-905,988,22,31,iron);
   for(const s of sides){
     cyl([s*355,343,-782],[s*355,338,-910],13,zinc);
     for(const [x,r] of [[121,97],[334,87]]){
       const g=(w,d)=>circle(24,(a,b)=>[s*x+a*w,448+b*w,-972-d]);
       border(g,[[r,1],[r+5,6,bright],[r+10,2,chrome],[r+13,-3,zinc],[r+11,-24,seal],[r-14,-60,ink],[28,-83,iron]],P(s*x,448,-900),'driving light');
       poly(g(28,-83),seal,rear);cyl([s*x,332,-908],[s*x,394,-916],18,iron);
       lamp('aux',[s*x,448,-975],1,r,0,0,{tint:[1.42,1.36,1.17],reflectorDepth:.071});
     }
   }
 });
// Recessed Kamm tail. A narrow bright lip joins both upper wing peaks.
 const stern=[[0,714],[220,714],[449,714],[519,718],[555,727],[582,738],[601,735],[634,716],[665,688],[689,661],[698,638],[697,612],[683,543],[669,493],[651,460],[628,441],[594,432],[509,429],[276,424],[0,423]];
 mount('rear fascia',0,'',()=>{
   for(const s of sides){
     const rim=(w,d)=>stern.map(([x,y])=>E(s*x*(1+w/690),y+w*(y-583)/144,d));
     for(const [l,h,d,k] of [[-13,-8,5,[.191,.008,.005]],[-8,-2,9,seal],[-2,2,11,chrome],[2,5,13,bright],[5,8,11,zinc],[8,15,7,body],[15,20,2,body]]){
       strip(rim(l,d).map((p,i)=>[p,rim(h,d+1)[i]]),k,rear,'tail outline');
     }
     const xx=s*196;
     box(xx,568,3141,39,121,16,iron);
     box(xx,568,3150,32,109,6,chrome);
     box(xx-s*16,568,3149,6,91,11,paper);
     cyl([xx,527,3154],[xx,609,3154],9,silver,10);
     for(const y of [524,612])cyl([xx,y,3154],[xx,y,3157],4,grille);
     // Raised amber over clear bar, with a circular stop/tail light
     // recessed into its inner end. Mirror the lens cells with the corner.
     const outline=[[443,548],[617,549],[637,553],[650,560],[662,575],[669,599],[671,617],[668,632],[659,643],[643,651],[609,654],[443,654]];
     const bezel=(w,d)=>outline.map(([x,y])=>E(s*(x+(x-554)*w/112),y+(y-601)*w/53,d));
     field(bezel(0,9),ink,rear,'rear light carrier');
     border(bezel,[[0,11],[2,18,iron],[4,21,bright],[7,21,silver],[9,17,zinc],[11,9,seal]],rear);
     const lampEdge=outline.map(([x,y])=>[s*(x-556)*.001,(y-601)*.001]);
     const bend={us:[-.113,-.05,0,.05,.114],vs:[-.054,.053]};
     bend.d=bend.vs.map(()=>bend.us.map(t=>(poEnd211(556+t*s*1000,601,true)-3130)*.001));
     lamp('rev',[556*s,601,3148],-1,0,227,106,{poly:lampEdge,bend,reflectorDepth:.036,
       cells:[['tamb','none',0,1,.51,1],['rev','rev',0,1,0,.51]],cellTints:{tamb:[1.71,.73,.21],rev:[1.47,1.37,1.28]}});
     track([455,522,573,619,667].map(x=>E(s*x,601,24)),5,chrome,rear,[0,0,1],1);
     for(const x of [524,629]){
       cyl(E(x*s,601,25),E(x*s,601,29),4,bright);
       cyl(E(x*s,601,29),E(x*s,601,30),2.2,iron);
     }
     const round=(r,d)=>circle(36,(a,b)=>E(s*(451+a*r),601+b*r,d));
     border(round,[[42,39],[45,41,[.36,.002,.002]],[48,40,scarlet],[51,38,[.25,.004,.001]],[53,36,chrome],[55,33,bright],[57,23,zinc],[59,19,seal],[60,2,body]],P(s*451,601,3110),'stop lamp ring');
     lamp('tail',E(451*s,601,42),-1,45,0,0,{tint:[1.47,.12,.07],reflectorDepth:.035});
     const reflex=(w,d)=>circle(24,(a,b)=>E(s*(545+(42+w)*Math.sign(a)*Math.abs(a)**.41),499+(24+w)*Math.sign(b)*Math.abs(b)**.41,d));
     field(reflex(0,12),[.48,.005,.002],rear,'reflector');
     for(let h=-14;h<=14;h+=7)track([507,531,560,582].map(x=>E(s*x,499+h,14)),2,[.71,.026,.01],rear,[0,0,1],1);
     border(reflex,[[0,12],[2,14,seal],[6,13,chrome],[8,10,iron]],rear);
   }
   box(0,562,3138,315,219,13,chrome);rect(0,562,3146,306,210,black,rear);
   for(const [t,y] of [['PO V4',612],['1971',511]])word(t,(a,b)=>[-251*a,y+68*b,3149],paper,rear);
   for(const [r,z,k] of [[16,3133,chrome],[9,3140,iron]])cyl([0,690,z],[0,690,z+9],r,k,14);
   // Local competition marks follow the metal on either side of the plate.
   const panel=(x,y,w,h,d,k)=>strip([-1,0,1].map(a=>[-1,1].map(b=>E(x+a*w/2,y+b*h/2,d))),k,rear,'race plaque');
   panel(295,626,174,93,5,ink);
   word('V4',(x,y)=>E(295-156*x,626+79*y,9),paper,rear);
   panel(278,542,117,61,7,paper);
   for(const s of sides)panel(278+37*s,542,36,53,10,s>0?[.018,.342,.11]:scarlet);
   const medallion=circle(28,(a,b)=>E(-302+82*a,599+56*b,7));
   field(medallion,[.68,.386,.101],rear,'rally plaque');
   badge(-302,602,32,65,rear,12,E);
   word('POLACCA',(x,y)=>E(-317-174*x-11*y,485+22*y,9),silver,rear);
   word('RALLY',(x,y)=>E(319-146*x-10*y,485+20*y,9),silver,rear);
 });
 mount('bumperR',0,'bumperR',()=>{
   const hoop=(r,d)=>circle(18,(a,b)=>E(-505+a*r,373+b*r*.47,d+Math.sin(a)*r*.35));
   border(hoop,[[18,38],[26,39,[.86,.42,.01]],[27,32,iron],[18,32,zinc],[18,38,iron]],rear);
   for(const s of sides){
     const v=E(505*s,374,1);
     cyl(v,[v[0],374,v[2]+31],s===1?28:14,dark);
     cyl([v[0],374,v[2]+31],[v[0],374,v[2]+35],s===1?19:8,chrome);
   }
   const edge=[-584,-494,-330,0,330,494,584];
   strip(edge.map(x=>[E(x,401,6),E(x,407,9)]),body,rear,'rear lip');
 });
const row=u=>rows.find(q=>q.u===u);
 const sample=(u,y)=>{
   const i=rows.findIndex(r=>r.u>=u),a=rows[i-1],b=rows[i];
   const level=({pts})=>{
     for(let j=5;j<pts.length;j++){
       const h=pts[j],l=pts[j-1];
       if(y<=h[1])return mix(l[0],h[0],Math.max(0,(y-l[1])/(h[1]-l[1])));
     }
     return pts[13][0];
   };
   return mix(level(a),level(b),(u-a.u)/(b.u-a.u));
 };
 // The seals use the same vertices as the glass, including the sweep of
 // the scuttle and the taper at the back of the roof.
 for(const s of sides){
   const N=[s,0,0],door=panels.find(p=>p.kind==='door'&&p.sd===s).n;
   const side=(u,y,d=0)=>[s*(sample(u,y)+d),y,u];
   const edge=(v,d=0)=>[s*(v[0]+d),v[1],v[2]];
   const along=(lo,hi,get)=>range(lo,hi).map(r=>edge(get(r)));
   for(const back of [false,true])mount(back?'backlight':'windscreen',0,'',()=>{
     const mat=row(back?2315:690).screen;
     const path=[...mat[0].slice(1).reverse(),...mat.slice(1).map(w=>w[1]),...mat.at(-1).slice(2)];
     const ref=[0,-6,back?6:-5];
     const bead=path.map((q,i)=>{
       const n=[.42*(q[0]/655)**2,.763,back?.64:-.65];
       const d=ckCross(n,ckSub(path[Math.min(i+1,path.length-1)],path[Math.max(0,i-1)]));
       return (w,h)=>edge(q.map((t,j)=>t+n[j]*h+w*d[j]/Math.hypot(...d)));
     });
     for(const [w,h,k] of [[13,4,seal],[7,7,chrome],[3,8,bright]])
       strip(bead.map(fn=>[fn(-w,h),fn(w,h)]),k,ref,'screen trim');
   });
   for(const [lo,hi,pn] of [[741,1759,door],[1793,2215,0]])mount('window frame',pn,'',()=>{
     const ends=[lo,hi].map(u=>row(u).side.slice(0,8).map(q=>edge(q)));
     for(const path of [...ends,along(lo,hi,r=>r.side[0]),along(lo,hi,r=>r.side[7])]){
       for(const [w,d,k] of [[18,5,seal],[10,8,chrome],[4,9,bright]])track(path,w,k,outside,N,d,'glass surround');
     }
     if(pn){
       const vent=row(927).side.slice(0,8).map(q=>edge(q));
       track(vent,16,seal,outside,N,5);track(vent,10,chrome,outside,N,9);
       const p=vent[2];box(p[0]+s*7,p[1],p[2],12,14,52,chrome);
     }
   });
   mount('drip rail',0,'',()=>{
     const rail=along(690,2315,r=>r.side[8]);
     track(rail,16,iron,outside,N,5);track(rail,8,chrome,outside,N,9);
     const post=row(1777).side.map(q=>edge(q));
     track(post,18,chrome,outside,N,8);track(post,9,bright,outside,N,11);
     for(const u of [690,2315]){
       const path=row(u).side.map(q=>edge(q));
       track(path,10,zinc,outside,N,4);track(path,5,bright,outside,N,7);
     }
   });
   for(const [lo,hi,pn] of [[-735,644,0],[644,1777,door],[1777,3060,0]])mount('wing crease',pn,'',()=>{
     const rule=along(lo,hi,r=>r.pts[10]);
     track(rule,3.2,[.296,.016,.012],outside,N,2);
     if(pn)track(along(690,1777,r=>r.pts[13]),9,chrome,outside,N,7);
   });
   mount('rocker',0,'',()=>{
     track([[s*742,236,398],[s*752,236,644],[s*757,236,1777],[s*749,236,1932]],12,iron,outside,N,5);
     for(const u of [0,2330]){
       const opening=range(u-398,u+398);
       // Keep the well dark behind the flared lip even at full droop.
       strip(opening.map(({pts})=>[[s*509,pts[4][1]-6,pts[4][2]],[s*509,686,pts[4][2]]]),seal,outside,'liner');
       track(opening.map(({pts})=>edge(pts[5])),5,[.332,.013,.009],outside,N,1,'arch edge');
       for(const offset of [-288,-158,0,158,288]){
         const [x,y,z]=at(u+offset)[6];
         cyl([s*x,y,z],[s*(x+5),y,z],4,zinc);
       }
     }
   });
   mount('mudflap',0,'',()=>{
     const path=[[2728,318,812],[2749,244,815],[2774,137,823],[2809,75,818]];
     strip(path.map(([u,y,x])=>[[s*555,y,u],[s*x,y,u]]),dark,rear,'mudflap');
     strip(path.map(([u,y,x])=>[[s*555,y,u-7],[s*x,y,u-7]]),seal,front,'mudflap');
     strip(path.map(([u,y,x])=>[[s*x,y,u-7],[s*x,y,u]]),iron,outside,'flap edge');
     for(const v of [606,700,789])cyl([v*s,259,2744],[v*s,259,2751],7,zinc);
     cyl([s*811,92,2804],[s*695,365,3021],2.6,iron,5);
   });
   mount('door',door,'',()=>{
     // Follow the moving perimeter also with the door unlatched.
     const path=[...at(644).slice(6).reverse(),...range(690,1759).map(r=>r.pts[6]),...at(1777).slice(6)].map(q=>edge(q,4));
     track(path,6,seal,outside,N,0);
     const handle=(r,d)=>circle(22,(a,b)=>side(1650+86*r*a,771+16*r*b,d));
     field(handle(1,14),seal,outside,'recess');
     for(const d of [1,-1])cyl(side(1650+d*75,771,7),side(1650+d*75,771,26),10,chrome);
     cyl(side(1575,774,26),side(1727,774,26),8,bright,9);
     cyl(side(1713,750,8),side(1713,750,22),15,chrome,14);
     cyl(side(1713,750,22),side(1713,750,24),7,iron,10);
     // Number roundel broken into horizontal courses so that neither
     // the door crease nor the upper tumblehome cuts through the paint.
     const mark=(x,y,d=10)=>side(1229+s*x,564+y,d);
     const levels=Array.from({length:43},(_,i)=>-252*Math.cos(i*Math.PI/42));
     levels.push(124,130,138,146,159,178);levels.sort((a,b)=>a-b);
     strip(levels.map(y=>[-1,1].map(t=>mark(t*Math.sqrt(Math.max(0,252**2-y*y)),y))),paper,outside,'roundel');
     const digit=String(num||50);
     if(digit==='50'){
       const bar=(points,w)=>track(points.map(([x,y])=>mark(x,y,19)),w,black,outside,N,0,'competition number');
       bar([[-13,126],[-137,126],[-145,14],[-102,27],[-63,24],[-35,7],[-23,-22],[-23,-73],[-37,-108],[-68,-129],[-109,-129],[-141,-112],[-155,-79]],44);
       const loop=Array.from({length:37},(_,i)=>{
         const t=i*Math.PI/18,a=Math.cos(t),b=Math.sin(t);
         return [[52,106],[96,151]].map(([w,h])=>mark(93+w*a,Math.sign(b)*h*Math.abs(b)**.73,19));
       });
       strip(loop,black,outside,'competition number');
     }else if(/^\d+$/.test(digit))word(digit,(x,y)=>mark(x*346,y*245,22),black,outside);
   });
   const fit=s>0?'mirrorL':'mirrorR';
   mount(fit,0,fit,()=>{
     // Wing-mounted mirror, clear of the forward door seam.
     const x=739*s;
     cyl([s*705,815,293],[x,882,309],12,iron,9);
     const ring=(r,u)=>circle(20,(a,b)=>[x+a*r,891+.79*r*b,304+u+s*12*a]);
     border(ring,[[57,22],[60,24,silver],[64,25,iron],[70,19,body],[68,-8,body],[44,-39,body],[11,-51,body]],P(x,891,304),'mirror');
     poly(ring(57,22),silver,rear,'mirror glass');poly(ring(11,-51),body,front);
   });
   mount('wing badge',0,'',()=>{
     // Competition lettering on the raised wing. Keep the lettering
     // upright and readable on both sides.
     const mark=(x,y,d=10)=>side(422+s*x,770+y,d);
     const tab=(x,y,w,h,k,d)=>strip([-1,0,1].map(a=>[-1,1].map(b=>mark(x+a*w/2,y+b*h/2,d))),k,outside,'tricolour');
     tab(-165,9,90,63,paper,9);
     for(const [i,k] of [[-1,[.012,.341,.106]],[0,paper],[1,scarlet]])tab(-165+i*28,9,27,55,k,12);
     const strokes=[[[-102,41],[-67,-40],[-54,-40],[-22,41]],[[67,-42],[67,41],[51,41],[5,-10],[105,-10]]];
     for(const [d,w,k] of [[10,29,ink],[13,22,paper]])for(const a of strokes)
       track(a.map(([x,y])=>mark(x,y,d)),w,k,outside,N,0,'wing script');
     for(const x of [-55,-12,31])tab(x,4,24,9,scarlet,17);
     word('RALLY',(a,b)=>side(-110+s*198*a,753+28*b,10),paper,outside);
     word('POLACCA',(a,b)=>side(-111+s*209*a,790+28*b,11),paper,outside);
   });
 }
 for(const [lo,hi,panel] of [[-805,398,H],[2488,3130,R]])mount('lid',panel,'',()=>{
   for(const s of sides){
     const path=range(lo,hi).map(r=>mirror(r.lid[3],s));
     track(path,6,seal,up);
     const shut=row(panel===H?hi:lo).lid.slice(3).map(q=>mirror(q,s));
     track(shut,5,seal,up);
     const u=panel===H?-555:3003,x=s*(panel===H?298:416),y=f(u,panel===H?poHood211:poDeck211)-1;
     cyl([x,y-16,u],[x,y+6,u],21,zinc,14);
     cyl([x,y+5,u],[x,y+19,u],6,bright,9);
     const loop=circle(16,(a,b)=>[x+16*a,y+17,u+24*b]);
     track([...loop,loop[0]],4,silver,up);
     cyl([x,y+15,u-20],[x+15*s,y+5,u-59],2.4,iron,6);
   }
 });
 mount('bonnet',H,'',()=>{
   // A pressed scoop with a rolled lip, a hollow mouth and two vanes.
   const vent=(x,u,h)=>[x,f(u,poHood211)+h-(x/450)**2*5,u];
   const sections=[[-262,1],[-233,23],[-192,35],[-106,40],[0,41],[106,40],[192,35],[233,23],[262,1]];
   strip(sections.map(([x,h])=>[vent(x,174,2),vent(x,174,h)]),black,front,'scuttle air intake');
   for(const [a,b] of [[174,222],[222,313],[313,365]]){
     strip(sections.map(([x,h])=>[a,b].map(u=>vent(x,u,2+h*Math.min(1,(365-u)/161)))),C.hood,up,'scoop');
   }
   for(const [r,w] of [[.33,3],[.68,3],[1,5]])track(sections.map(([x,h])=>vent(x,171,h*r)),w,r===1?chrome:iron,front,[0,0,-1],1);
   for(const x of [-107,0,107])cyl(vent(x,170,2),vent(x,170,39),3,chrome,6);
   // Stencil along the nose, projected onto the sloping bonnet.
   const glyphs={
     P:[[[0,0],[0,1],[.56,1],[.72,.85],[.72,.64],[.56,.5],[0,.5]]],
     O:[[[.13,0],[0,.15],[0,.85],[.13,1],[.61,1],[.74,.85],[.74,.15],[.61,0],[.13,0]]],
     L:[[[0,1],[0,0],[.65,0]]],
     A:[[[0,0],[.345,1],[.455,1],[.8,0]],[[.163,.32],[.637,.32]]],
     C:[[[.7,.78],[.7,.86],[.57,1],[.14,1],[0,.86],[0,.14],[.14,0],[.57,0],[.7,.14],[.7,.22]]],
     V:[[[0,1],[.323,0],[.448,0],[.77,1]]],
     4:[[[.56,0],[.56,1],[.49,1],[0,.332],[.77,.332]]]
   };
   for(const [i,ch] of [...'POLACCA V4'].entries())for(const path of glyphs[ch]||[]){
     // Project both edges of each stroke onto the sloping centre panel.
     // A flat strip would disappear when viewed from headlamp height.
     const onLid=(x,u)=>[x,f(u,poHood211)+7-3*(x/450)**2,u];
     const line=path.map(([a,b])=>[96*(a+i-4.87+.085*b),-738+107*b]);
     for(let j=1;j<line.length;j++){
       const [x,u]=line[j-1],[a,b]=line[j],L=Math.hypot(a-x,b-u);
       const edge=(X,U)=>[-11.7,11.7].map(d=>onLid(X+d*(b-u)/L,U-d*(a-x)/L));
       strip([edge(x,u),edge(a,b)],paper,up,'lettering');
     }
     for(const [x,u] of line)poly(circle(10,(a,b)=>onLid(x+11.8*a,u+11.8*b)),paper,up,'letter join');
   }
 });
 mount('filler neck',0,'',()=>{
   const c=[-609,818,2471];
   for(const [dy,d,r,k] of [[-20,9,76,seal],[8,30,69,zinc],[29,37,72,chrome],[36,43,60,bright],[42,47,42,silver]])
     cyl([c[0],c[1]+dy,c[2]],[c[0],c[1]+d,c[2]],r,k,24);
   box(-609,864,2538,53,34,17,iron);
   cyl([-638,887,2533],[-580,887,2533],7,silver);
   cyl([-609,885,2532],[-609,862,2499],7,chrome);
 });
}
