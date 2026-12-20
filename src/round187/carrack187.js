// Carrack 24 | Ascona 400 Group 4 | LHD. Fascia coordinates are millimetres
// left of centre, below the pad and aft of the panel reference plane.
function caEra187(e){
 return {...e,tilt:.318,hub:.448,wheel:{...e.wheel,r:.164,t:.016,dish:.033,style:'dish',mark:false}};
}
function caLook187(k,col){
 return {...k,ca187:true,seatM:col('#222327'),seatB:col('#18191b'),seatS:col('#111215'),seat:1,
  pad:col('#242629'),belt:col('#d21d23'),suit:col('#1d2025'),rim:col('#161619')};
}
function caGauges187(){
 return [[-267,111,36,2,3,0],[0,106,54,1,2,1],[95,74,21,9,7,2],[95,142,21,10,8,3],
        [-95,74,21,12,0,4],[-95,142,21,3,9,5]].map(([x,y,r,dial,bone,i])=>({x,y,r,dial,bone,i}));
}
const caTiles187=[[0,0,320],[320,0,320],[640,0,192],[832,0,192],[640,192,192],[832,192,192]];
// The shared rig sends oil pressure as a fraction of 8 bar and water as
// a fraction of the 40–130 range. Convert to the scales printed below.
function caAngle187(d,v){
 const t=d===3?v*.8:d===9?v*1.125:v;
 return (d===1?2.215:d===2?2.29:d===12?.925:1.14)*(1-2*Math.max(0,Math.min(1,t)));
}
const caLabels187=['WASSER','ÖL','ÖL','AUS','LUFT','HE 1/2','F S','F S','O.K.','O.K.','MOTOR','TWINMASTER','halda','NULL','0','+','−','1','2','3'];
function caPrint187(){
 if(caPrint187.tex)return caPrint187.tex;
 if(typeof document==='undefined'||!document.createElement)return null;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const c=cv.getContext('2d');if(!c)return null;
 const white='#eff0df',black='#101112',red='#ed3217';
 c.fillStyle=black;c.fillRect(0,0,1024,512);c.textAlign='center';c.textBaseline='middle';
 const text=(s,x,y,h,w,k=white)=>{c.fillStyle=k;c.font='bold '+h+'px Arial,sans-serif';c.fillText(s,x,y,w)};
 for(const [i,[x,y,w]] of caTiles187.entries()){
  c.save();c.translate(x+w/2,y+w/2);c.scale(w/320,w/320);
  const d=caGauges187()[i].dial,N=[40,40,8,10,4,10][i],step=[4,5,2,2,2,2][i];
  const angle=t=>caAngle187(d,t*(d===3?1.25:d===9?8/9:1));
  const dot=(r,t)=>[-Math.sin(angle(t))*r,-Math.cos(angle(t))*r];
  if(i===1){
   c.fillStyle=red;c.beginPath();
   for(const t of [dot(139,.738),dot(89,.742),dot(91,.806)])c.lineTo(...t);
   c.closePath();c.fill();c.strokeStyle='#ce2317';c.lineWidth=17;c.beginPath();
   c.arc(0,0,110,-Math.PI/2-angle(.936),-Math.PI/2-angle(.982));c.stroke();
  }
  for(let j=0;j<=N;j++){
   const major=j%step===0,t=j/N;
   c.beginPath();c.moveTo(...dot(major?126:134,t));c.lineTo(...dot(151,t));
   c.lineWidth=major?6:3.1;c.strokeStyle=white;c.stroke();
   if(major){
    const val=[5*j,j/5,40+j*10,50+j*10,['R','½','F'][j/2],j][i];
    if(!(i===1&&j===0))text(val,...dot(i===1?104:i===0?103:99,t),i===1?25:21,i===1?24:39);
   }
  }
  if(i===1){
   text('SPORT',0,-49,17,93);text('min⁻¹',0,66,15,55);text('× 1000',0,85,14,59);
  }else if(!i){
   text('km/h',0,-48,18,57);c.fillStyle='#3e403d';c.fillRect(-64,20,128,33);
  }else text(['°C','°C','TANK','bar'][i-2],0,40,26,98);
  text('VDO',0,120,i<2?12:18,52);
  c.restore();
 }
 caLabels187.forEach((s,i)=>{
   const x=i%5*128,y=320+Math.floor(i/5)*48;
   c.fillStyle=i<11?'#303236':'#101112';c.fillRect(x+1,y+1,126,46);
   text(s,x+64,y+24,32,114);
 });
 const a=new THREE.CanvasTexture(cv);a.anisotropy=4;return caPrint187.tex=a;
}
function caClock187(b,g,xd,top,z){
 const x=xd+g.x*.001,y=top-g.y*.001,r=g.r*.001,d=z-(g.i===0?.022:.031),n=r>.03?44:24;
 const P=(u,v,h)=>[x-u,y+v,d-h],ring=(j,s,h)=>P(s*Math.cos(j*2*Math.PI/n),s*Math.sin(j*2*Math.PI/n),h);
 const pos=P(0,0,0),back=P(0,0,-.04),edge=[.078,.081,.084],dark=[.008,.009,.01],ivory=[.82,.813,.73],needle=[.89,.052,.011];
 const trimClock=[.024,.026,.028];
 const [u,v,w]=caTiles187[g.i];
 b.begin('gauge',back,false);
 b.dial=p=>[(u+w*.5+(x-p[0])*(w-3)/2/r)/1024,1-(v+w*.5+(y-p[1])*(w-3)/2/r)/512,45,1];
 for(let j=0;j<n;j++)b.tri(pos,ring(j,r,0),ring(j+1,r,0),[1,1,1]);
 b.end();b.dial=null;
 b.begin('bezel',null,false,true);
 for(const [a,h,c,l,k] of [[0,0,.001,.003,dark],[.001,.003,.002,.004,edge],[.002,.004,.003,.004,trimClock],[.003,.004,.005,.002,dark],[.005,.002,.005,-.009,dark]])
   for(let j=0;j<n;j++)b.quad(ring(j,r+a,h),ring(j,r+c,l),ring(j+1,r+c,l),ring(j+1,r+a,h),k);
 b.end();
 if(g.i===0){
   // Mechanical stage odometer. Reuse the five rolling drums from the Group 4 material.
   const w=.0137,h=.00325,y0=-.0082;
   b.begin('trip',back,false);b.dial=p=>[.5+(x-p[0])/(2*w),.5+(p[1]-y-y0)/(2*h),41,0];
   b.quad(P(-w,y0+h,.0006),P(w,y0+h,.0006),P(w,y0-h,.0006),P(-w,y0-h,.0006),ivory);b.end();b.dial=null;
 }
 const a=g.bone?0:caAngle187(g.dial,.69),t=r>.03?.029:.052;
 const p=(u,v)=>P(r*(u*Math.cos(a)-v*Math.sin(a)),r*(v*Math.cos(a)+u*Math.sin(a)),.0026);
 b.bone=g.bone;b.glow=[...needle,1];b.begin('pointer',back,false);
 b.quad(p(-t,-.19),p(t,-.19),p(t*.48,.92),p(-t*.48,.92),needle);
 b.end();b.glow=null;b.bone=0;
 ckCyl(b,P(0,0,.0027),P(0,0,.0041),r*(g.i===1?.128:.091),g.i===1?[.392,.431,.472]:dark,10,true);
 return {pos,rot:[0,Math.PI,0]};
}

function caDash187(b,xd,top,z,R,xf,floor){
 const black=[.008,.009,.011],trim=[.011,.012,.014],pad=[.014,.016,.018],edge=[.052,.058,.066],steel=[.17,.176,.192],al=[.47,.506,.532],white=[.72,.744,.72],red=[.7,.012,.006],blue=[.007,.11,.55],yellow=[.9,.56,.012];
 const P=(x,y,d)=>[x*.001,top-y*.001,z-d*.001],back=P(0,0,-430);
 const box=(x,y,d,w,h,l,k=trim)=>ckBox(b,P(x,y,d),[w*.001,h*.001,l*.001],k);
 // Mounted on solid panels or the preceding bezel. Omit the buried back cap.
 const disc=(x,y,d,r,t,k,n=12)=>{
   const ring=(j,h)=>P(x+r*Math.cos(j*2*Math.PI/n),y+r*Math.sin(j*2*Math.PI/n),h);
   b.begin('fitting',P(x,y,d+t/2),false);
   for(let j=0;j<n;j++)b.quad(ring(j,d),ring(j+1,d),ring(j+1,d+t),ring(j,d+t),k);
   for(let j=1;j<n-1;j++)b.tri(ring(0,d+t),ring(j,d+t),ring(j+1,d+t),k);
   b.end();
 };
 const line=(a,c,r,k,n=6)=>ckCyl(b,P(...a),P(...c),r*.001,k,n,true);
 const fix=(x,y,d,r=3.2)=>{disc(x,y,d,r,2,al,6);disc(x,y,d+2,r*.47,.3,black,6)};
 const old=b.tag;b.tag='hold';
 // Rounded crash pad, the deep instrument surround and the lower seam.
 const loft=(rows,section,k)=>{
   b.begin('dash',null,false,true);
   let last;
   for(const [x,y,d,s] of rows){
     const q=section.map(([v,f])=>P(x,y+s*v,d+s*f));
     if(last)for(let j=1;j<q.length;j++)b.quad(last[j-1],q[j-1],q[j],last[j],k);
     last=q;
   }
   b.end();
 };
 const X=xd*1000,brass=[.54,.36,.13];
 // The top pad rolls over the otherwise flat black fascia. Shorter
 // outboard ends leave the cage legs free at the screen corners.
 loft([[-626,9,-39,.79],[-617,3,-22,.97],[-582,0,-9,1],[-491,0,1,1],[-295,0,9,1],[0,0,12,1],[295,0,9,1],[491,0,1,1],[582,0,-9,1],[617,3,-22,.97],[633,9,-39,.79]],
   [[154,-207],[22,-207],[4,-151],[-6,-79],[-7,-10],[-4,21],[0,31],[5,36],[12,40],[20,41],[28,40],[35,36],[39,31],[41,25],[42,-35]],pad);
 box(0,108,-73,1242,145,157,trim);
 box(0,104,-174,1138,139,120,black);
 box(0,181,-35,1222,9,88,black);
 for(const s of [-1,1]){
  for(const y of [-134,-144,-154])box(336*s,3,y,315,9,5,black);
  const x=577*s;
  disc(x,101,6,38,7,black,24);disc(x,101,13,35,2,steel,24);disc(x,101,15,34,5,trim,24);disc(x,101,20,31,2,black,24);
  line([x+13*s,75,22],[x-13*s,127,22],3,edge);
  box(616*s,110,-41,21,138,97,trim);
 }
 const print=(x,y,d,w,h,i,mode=45)=>{
   b.begin('legend',back,false);
   b.dial=p=>{
    const u=.5+(x*.001-p[0])*1000/w,v=.5+(top-y*.001-p[1])*1000/h;
    return mode===45?[(i%5*128+3+122*u)/1024,1-(322+Math.floor(i/5)*48+v*44)/512,mode,.34]:[u,1-v,mode,1];
   };
   const Q=(a,t)=>P(x+a*w/2,y+t*h/2,d);
   b.quad(Q(1,-1),Q(1,1),Q(-1,1),Q(-1,-1),white);b.end();b.dial=null;
 };
 // Removable trapezoidal cluster with quarter-turn locks.
 const plate=[[X+148,37],[X-148,37],[X-195,153],[X-186,178],[X+186,178],[X+195,153]];
 b.begin('cluster',null,false,true);
 for(let j=0;j<plate.length;j++){
   const A=plate[j],B=plate[(j+1)%plate.length];
   b.tri(P(X,108,26),P(...A,26),P(...B,26),[.007,.008,.009]);
   b.quad(P(...B,26),P(...A,26),P(...A,5),P(...B,5),trim);
 }
 b.end();
 for(const s of [-1,1]){
   for(const [u,y] of [[135,53],[174,154]]){
     const x=X+s*u;
     disc(x,y,26,11,2,al,8);disc(x,y,28,7,3,steel,12);
     line([x-4,y-4,31],[x+4,y+4,31],1,black);
     for(const j of [-1,1]){disc(x,y+j*11,26,4,2,al,7);disc(x,y+j*11,28,1.8,.8,steel,6)}
   }
   const x=X+s*128,k=s===1?red:[.94,.225,.006];
   disc(x,105,26,10,3,steel);
   b.glow=[...k,s===1?6:7];disc(x,105,29,8,4,k.map(t=>t*.27));disc(x,105,33,6,2,k.map(t=>t*.38));b.glow=null;
   disc(x+2,103,35,1.4,1,al,6);
 }
 print(X+95,106,26.5,31,7,0);print(X+95,173,26.5,13,7,1);print(X-95,173,26.5,13,7,2);
 print(X-154,140,26.5,18,7,3);print(X-163,175,26.5,23,7,4);
 for(const [x,y,d,r] of [[X-131,156,26,11],[X-153,153,26,7],[579,155,6,16],[145,117,12,11],[155,193,1,11],[9,113,12,12]]){
   disc(x,y,d,r+2,3,steel);disc(x,y,d+3,r*.71,14,black);
   disc(x,y,d+17,r,7,trim);disc(x,y,d+24,r*.89,2,black);
   if(r>10)line([x-4,y+3,d+26],[x+3,y-4,d+26],1,white);
 }
 for(const y of [136,164])fix(X+129,y,26);
 box(X+141,150,28,4,26,6,black);
 // An exposed bank of ceramic fuses, auxiliary speedometer and key switches.
 box(81,110,9,144,137,6,black);
 box(75,54,15,158,29,9,trim);
 for(let j=0;j<13;j++){
   const x=147-j*12;
   line([x,44,21],[x,64,21],3.5,[0,1,6,10,12].includes(j)?yellow:white,8);
   line([x+1,45,24],[x+1,63,24],.72,brass,4);
   for(const y of [43,65])box(x,y,21,8,4,9,brass);
 }
 print(151,136,15,22,7,5);
 for(let j=0;j<6;j++){
   const x=136-j*27,t=j===2?-8:11;
   print(x,149,15,19,7,[6,7,3,8,9,10][j]);
   disc(x,163,12,7,4,steel,6);disc(x,163,16,5,3,black);
   line([x,163,18],[x,163+t,42],2.35,al);
   line([x,163+t*.4,28],[x,163+t,44],3,trim);
 }
 // Six recessed sockets on the navigator's plate. The adjacent Halda
 // has two counters, each with its own reset spindle.
 box(-97,108,20,102,137,38,black);box(-97,107,40,95,130,4,trim);
 for(const x of [-75,-119])for(const y of [66,107,148]){
   disc(x,y,42,14,2,black,16);disc(x,y,44,12,2,steel,16);
   if(y===107){disc(x,y,46,7,3,al,6);line([x,107,49],[x+12,108,73],3,steel);disc(x+12,108,71,5,8,black)}
   else {box(x,66===y?68:150,47,2,12,2,black);box(x,y-4,47,10,2,2,black)}
 }
 box(-246,109,32,125,144,55,trim);box(-246,110,63,119,137,9,black);
 for(const x of [-191,-301])for(const y of [50,167])fix(x,y,67);
 print(-229,53,68,45,10,12);print(-229,99,68,69,9,11);
 for(const y of [76,122]){
   box(-229,y,68,77,26,3,edge);box(-229,y,70,73,22,2,black);
   print(-229,y,71.5,63,15,0,y===76?41:42);
   const d=y===76?99:138;
   line([-282,y,67],[-282,y,d],3,al);
   disc(-282,y,d,8,12,trim);print(-282,y,d+12.4,8,8,14);
 }
 for(let j=0;j<3;j++){
   const x=-211-31*j;
   disc(x,156,67,6,5,steel);disc(x,156,72,5,12,black);print(x,156,84.5,6,6,14+j);
 }
 box(-453,115,8,204,126,6,trim);fix(-412,59,12);fix(-505,59,12);
 // Heater plenum with two moulded elbows.
 box(-98,207,-97,339,55,122,black);
 for(const [x,j] of [[-248,1],[50,-1]]){
   box(x,191,-41,74,28,95,trim);
   let a=[x,200,-36];
   for(let i=1;i<=9;i++){
     const u=Math.min(Math.PI/2,Math.max(0,(i-2)*Math.PI/12));
     const p=[x+j*(i===9?129:63*(1-Math.cos(u))),Math.min(2,i)*20+200+63*Math.sin(u),-36];
     line(a,p,33,trim,16);a=p;
   }
   for(let i=0;i<6;i++)line([x,200+i*6,-36],[x,203+i*6,-36],34,edge,16);
 }
 box(-98,296,-58,63,73,68,trim);
 line([-106,308,-29],[-106,347,2],5,black);line([-106,347,2],[-108,355,2],11,edge);
 for(const [j,k] of [red,black,yellow].entries()){
   line([-342,182,-51],[-381,215+j*4,-62],2,k);
   line([-381,215+j*4,-62],[-471,221+j*3,-105],2,k);
   line([-471,221+j*3,-105],[-495,186,-126],2,k);
 }
 const S=(x,y,d)=>xf([x*.001,y*.001,d*.001]);
 for(const [a,h,r,k] of [[79,128,32,black],[129,142,35,edge],[142,172,36,trim],[172,261,24,black]])
   ckCyl(b,S(0,0,a),S(0,0,h),r*.001,k,16,true);
 ckCyl(b,S(0,0,260),[xd+.047,.565,.607],.014,steel,9,true);
 for(const s of [-1,1]){
   ckCyl(b,S(25*s,0,152),S(136*s,41,121),.004,black,8,true);
   ckCyl(b,S(135*s,41,121),S(181*s,54,114),.008,trim,9,true);
 }
 ckBox(b,S(-38,0,151),[.04,.046,.054],trim);
 ckBox(b,S(-36,13,120),[.013,.011,.01],red);
 for(const [j,k] of [yellow,red,blue].entries())ckCyl(b,S(-33+j*7,-15,150),S(-35+j*7,-23,213),.003,k,6,true);
 caFloor187(b,floor,R);
 b.tag=old;
}

function caFloor187(b,floor,R){
 const white=[.012,.013,.014],rib=[.02,.021,.022],metal=[.061,.069,.075],ink=[.009,.01,.012],red=[.723,.01,.004];
 const box=(x,y,z,w,h,d,k)=>ckBox(b,[x,y,z],[w,h,d],k);
 const rod=(a,c,r,k,n=8)=>ckCyl(b,a,c,r,k,n,true);
 // Longitudinal ribs, tunnel, seat runners and sill returns.
 for(const s of [-1,1]){
   box(.37*s,floor+.006,.025,.567,.012,1.36,white);
   box(.694*s,.277,-.016,.11,.075,1.331,white);
   box(.68*s,.318,-.016,.08,.007,1.331,ink);
   box(.387*s,.478,.616,.55,.465,.017,white);
   for(const x of [.211,.524,.594])box(s*x,.424,.603,.017,.332,.01,rib);
   box(s*.622,.445,.494,.033,.317,.177,white);
   for(const j of [0,1,2])rod([s*.602,.338+.083*j,.494],[s*.603,.338+.083*j,.494],.017,metal,12);
   box(s*.382,.556,.604,.469,.028,.015,rib);
   for(const x of [.176,.265,.468,.557])box(s*x,floor+.013,.041,.011,.005,1.242,rib);
   for(const x of [.139,.555]){
     box(s*x,.293,-.13,.048,.043,.533,metal);
     box(s*x,.337,-.102,.009,.086,.457,rib);
     for(let i=0;i<6;i++)rod([s*(x-.007),.343,.099-i*.077],[s*(x+.007),.343,.099-i*.077],.012,ink,10);
   }
   box(s*.663,.446,.58,.069,.431,.086,ink);
   box(s*.702,.328,.004,.106,.026,1.265,ink);
 }
 // Formed tunnel with a broader toe-board transition at the gearbox.
 b.begin('transmission tunnel',null,false,true);
 let last;
 for(const [z,w,y] of [[-.732,.121,.393],[-.286,.121,.393],[-.21,.121,.382],[.235,.121,.382],[.325,.145,.427],[.42,.178,.496],[.608,.179,.551]]){
   const q=[[-1,.231],[-.98,y-.058],[-.96,y-.034],[-.91,y-.015],[-.78,y-.004],[-.63,y],[.63,y],[.78,y-.004],[.91,y-.015],[.96,y-.034],[.98,y-.058],[1,.231]].map(([x,h])=>[x*w,h,z]);
   if(last)for(let i=1;i<q.length;i++)b.quad(last[i-1],q[i-1],q[i],last[i],i===6?rib:white);
   last=q;
 }
 b.end();
 box(0,.508,.611,.33,.388,.014,ink);
 box(.056,.39,-.217,.049,.038,.104,ink);
 box(.006,.385,.132,.181,.009,.181,ink);
 for(const s of [-1,1]){
   rod([s*.12,.345,-.421],[s*.12,.345,.292],.004,metal);
   for(let i=0;i<5;i++)box(s*.12,.345,.282-i*.152,.014,.01,.012,[.68,.45,.01]);
 }
 // Drilled, folded aluminium foot plate.
 const step=(x,y,z)=>[x,.405+.86*y-.51*z,.501+.51*y+.86*z];
 ckBox(b,step(-.367,0,0),[.373,.324,.012],metal,[.536,0,0]);
 for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++){
   const x=-.367+i*.049,y=j*.056;
   rod(step(x,y,-.006),step(x,y,-.009),.017,ink,12);
 }
 for(const s of [-1,1])rod(step(-.367+s*.181,-.16,-.008),step(-.367+s*.181,.16,-.008),.008,rib);
 const rest=(x,y,z)=>[.546+x,.42+y*.91-z*.41,.523+y*.41+z*.91];
 ckBox(b,rest(0,0,0),[.076,.252,.016],ink,[.418,0,0]);
 for(let i=-3;i<=3;i++)for(const x of [-.017,.017])rod(rest(x,.031*i,-.008),rest(x,.031*i,-.009),.008,metal,8);
 box(.35,.633,.593,.317,.043,.062,ink);
 for(const t of [0,1,2,3]){
   const x=.45+t*.009;
   rod([x,.633,.522],[x+.015,.58,.497],.003,ink);
   rod([x+.015,.58,.497],[.564,.521+t*.006,.55],.003,t===1?red:ink);
 }
 for(const p of R.pedals){
   const [x,y,z]=p.hinge;
   rod([x-.018,y,z],[x+.018,y,z],.019,metal,9);
   box(x,y+.021,z,.043,.047,.048,metal);
 }
 // Exposed flanges at the gear lever and the wiring across the footwell.
 for(const a of [-1,1])for(const c of [-1,1]){
   const [x,y,z]=R.leverBase;
   rod([x+a*.068,y+.01,z+c*.068],[x+a*.068,y+.016,z+c*.068],.005,[.39,.415,.412],6);
 }
 for(let j=0;j<4;j++)rod([-.581,.564+j*.006,.56],[-.164,.567+j*.006,.563],.0028,j===2?red:ink);
}
function caCard187(b,s){
 const vinyl=[.018,.019,.022],dark=[.006,.008,.01],edge=[.037,.04,.047],chrome=[.49,.537,.56];
 const p=(x,y,z)=>[s*x*.001,y*.001,z*.001],box=(x,y,z,w,h,d,k)=>ckBox(b,p(x,y,z),[w/1000,h/1000,d/1000],k);
 const pin=(x,y,z,r,d,k)=>ckCyl(b,p(x,y,z),p(x-d,y,z),r*.001,k,12,true);
 // Vinyl panel, satin upper band and shallow pull strap.
 box(755,608,8,16,536,1146,vinyl);box(748,850,8,25,62,1149,dark);
 for(const y of [385,405,422,551,732,819])box(747,y,8,5,4,1129,edge);
 box(744,776,8,8,69,1132,[.084,.086,.082]);
 box(739,811,8,3,3,1133,chrome);
 for(const z of [-162,176])pin(735,848,z,11,11,chrome);
 for(const [a,c] of [[-162,-116],[-116,122],[122,176]]){
    const q=z=>p(Math.abs(z)>135?725:708,Math.abs(z)>135?848:834,z);
    ckCyl(b,q(a),q(c),.012,dark,8,true);
 }
 box(739,777,305,10,43,126,dark);box(732,777,305,8,28,102,chrome);box(727,777,305,9,18,86,dark);
 box(719,777,319,9,10,65,chrome);
 pin(747,649,332,29,14,dark);pin(733,649,332,23,12,chrome);
 ckCyl(b,p(720,649,332),p(709,706,265),.008,chrome,9,true);
 pin(720,706,265,13,35,dark);pin(685,706,265,8,2,edge);
 for(const z of [-542,550])for(const y of [383,587,806])pin(747,y,z,4,5,chrome);
}
function caRear187(b){
 const dark=[.016,.018,.021],body=[.036,.039,.042],edge=[.081,.088,.094];
 const box=(x,y,z,w,h,d,k)=>ckBox(b,[x,y,z],[w,h,d],k);
 box(0,.317,-.988,1.095,.027,.734,body);
 box(0,.366,-.907,.211,.064,.39,body);
 box(0,.267,-.634,1.075,.119,.023,dark);
 box(0,.58,-1.325,1.074,.466,.023,body);
 box(0,.818,-1.511,1.256,.026,.433,dark);
 for(const s of [-1,1]){
   box(s*.704,.598,-.807,.027,.52,.32,dark);
   box(s*.661,.838,-1.136,.081,.052,.975,body);
   box(s*.616,.577,-1.246,.222,.44,.638,dark);
   for(const x of [.167,.304,.414]){
     box(s*x,.334,-1.005,.026,.015,.613,edge);
     box(s*x,.561,-1.312,.025,.336,.012,dark);
   }
   for(const y of [.419,.581,.719])for(const x of [.09,.247,.399])
     ckCyl(b,[s*x,y,-1.314],[s*x,y,-1.31],.048,dark,14,true);
 }
}
function caCage187(b,I,N,F,at,tube,n,R){
 const black=[.008,.01,.013],steel=[.185,.204,.218],al=[.42,.454,.47];
 const join=(a,c,u,v,r,k)=>ckCyl(b,cv3.lerp(a,c,u),cv3.lerp(a,c,v),r,k,10,true);
 const rail=cv3.lerp(N.foot,N.top,.678);
 tube(at(rail,-1),at(rail,1),.019,I.cage,n);

 for(const s of [-1,1]){
   for(const p of [N.foot,N.aFoot]){
     const [x,y,z]=at(p,s);
     ckBox(b,[x,y+.006,z],[.09,.018,.097],steel);
     for(const v of [-1,1])ckCyl(b,[x+.032*v,y+.015,z+.028],[x+.032*v,y+.022,z+.028],.006,al,6,true);
     ckCyl(b,[x,y+.013,z],[x,y+.068,z],.026,I.cage,10,true);
   }
   const A=at(F[s].doorF,s),B=at(N.doorR,s);
   join(A,B,.034,.978,.026,[.025,.026,.028]);
   join(A,B,.577,.634,.027,[.75,.05,.006]);
   for(let i=0;i<6;i++)join(A,B,.085+i*.063,.091+i*.063,.027,black);
   for(const t of [.022,.897]){
     join(A,B,t,t+.079,.023,black);
     for(const u of [t+.015,t+.064])join(A,B,u,u+.006,.024,steel);
   }
   const stay=at(N.stay,s);
   ckBox(b,stay,[.099,.021,.081],steel);
   join(stay,at(N.top,s),.68,.76,.022,black);
   for(const v of [-1,1]){
     const x=R.xd*s+.08*v;
     ckCyl(b,[x-.035,rail[1],rail[2]],[x+.035,rail[1],rail[2]],.022,black,10,true);
     ckBox(b,[x,rail[1]+.017,rail[2]+.105],[.056,.005,.214],[.54,.008,.015],[.026,0,0]);
     ckBox(b,[x,rail[1]+.023,rail[2]+.066],[.062,.009,.024],steel,[.026,0,0]);
   }
 }
}

function caWheel187(g,W,wl,wd,bone,lo){
 const face=[.016,.017,.019],edge=[.012,.013,.015],steel=[.351,.367,.39],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k,cap=true)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.38})),n,cap,cap);
 for(const angle of [.126,Math.PI-.126,-Math.PI/2]){
   const co=Math.cos(angle),si=Math.sin(angle);
   const v=(x,y,d)=>g.v(wl((x*co-y*si)*.001,(x*si+y*co)*.001,z-.005-.00024*Math.max(0,x-36)+.004*d),d?edge:face,.47,bone);
   // Drilled spokes. Sample the two through-bores at their tangencies.
   const rows=[[35,30,0],[46,25,0],[60,21,0]];
   for(const [cx,r] of [[77,7.6],[101,6.2]]){
     for(let j=0;j<=10;j++){
       const x=cx-r*Math.cos(j*Math.PI/10);
       rows.push([x,21-(x-60)*.088,j===10?0:r*Math.sin(j*Math.PI/10)]);
     }
   }
   rows.push([121,16,0],[132,18,0],[157,23,0]);
   const q=rows.map(([x,w,h])=>[0,1].map(d=>[-w,-h,h,w].map(y=>v(x,y,d))));
   for(let j=1;j<q.length;j++){
     const a=q[j-1],c=q[j],hole=rows[j-1][2]||rows[j][2];
     for(const d of [0,1]){
       const f=(l,h)=>d?g.quad(a[d][l],c[d][l],c[d][h],a[d][h]):g.quad(a[d][h],c[d][h],c[d][l],a[d][l]);
       if(hole){f(0,1);f(2,3)}else f(0,3);
     }
     for(const k of hole?[0,1,2,3]:[0,3])g.quad(a[0][k],c[0][k],c[1][k],a[1][k]);
     if(hole&&!lo)for(const s of [-1,1]){
       const lip=([x,w,h],d)=>g.v(wl((x*co-s*(h+d)*si)*.001,(x*si+s*(h+d)*co)*.001,z-.0053-.00024*(x-36)),[.124,.127,.129],.45,bone);
       g.quad(lip(rows[j-1],0),lip(rows[j],0),lip(rows[j],.55),lip(rows[j-1],.55));
     }
   }
 }
 // A line of stitching just inside the leather rim.
 if(!lo)for(let i=0;i<104;i++){
   const a=2*Math.PI*i/104,c=Math.cos(a),s=Math.sin(a),r=W.R-.0112;
   const p=(a,t)=>g.v(wl(c*(r+t)-s*a,s*(r+t)+c*a,-.0129-t),[.14,.12,.104],.87,bone);
   g.quad(p(-.0034,-.00068),p(-.0034,.00068),p(.0034,.00068),p(.0034,-.00068));
 }
 const n=lo?20:40;
 boss(0,0,[[.056,.029],[.017,.032],[.012,.04],[.001,.041]],n,edge);
 boss(0,0,[[.001,.045],[-.006,.046],[-.008,.044],[-.008,.019],[-.006,.017],[.001,.017]],n,face,false);
 boss(0,0,[[.001,.031],[-.009,.029],[-.011,.025]],n,edge);
 const alloy=[.68,.694,.685];
 for(const [r,d,k] of [[.022,-.012,steel],[.02,-.013,edge],[.016,-.014,steel],[.015,-.015,edge],[.010,-.016,alloy],[.0085,-.017,edge]])
   boss(0,0,[[d+.001,r],[d,r]],26,k);
 // The narrow lightning flash and annulus are integral to the rotating horn push.
 const v=(x,y)=>g.v(wl(x*.001,y*.001,z-.0175),alloy,.3,bone);
 g.quad(v(14,-1.2),v(-3,-1.2),v(0,.8),v(11,.8));
 g.quad(v(-14,1.2),v(3,1.2),v(0,-.8),v(-11,-.8));
 for(const a of [.126,Math.PI-.126,-Math.PI/2]){
   const co=Math.cos(a),si=Math.sin(a);
   const cut=(x,y)=>g.v(wl((x*co-y*si)*.001,(x*si+y*co)*.001,z-.006-.00024*(x-36)),edge,.87,bone);
   g.quad(cut(114,17),cut(114,-17),cut(155,-22),cut(155,22));
 }
 for(let j=0;j<6;j++){
   const a=j*Math.PI/3,x=.033*Math.cos(a),y=.033*Math.sin(a);
   boss(x,y,[[-.008,.005],[-.009,.0044]],8,steel);
   boss(x,y,[[-.009,.0026],[-.01,.0023]],6,edge);
 }
}
function caShift187(g,o,bi,L,lo){
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],fix=[[bi.Fix,1]],silver=[.45,.455,.46],black=[.014,.015,.018];
 const shaft=(p,q,d,bone,n=9)=>{
   const a=cv3.sub(q,p),t=cv3.norm(a),u=cv3.norm(cv3.cross(t,X)),v=cv3.cross(t,u);
   g.loft(d.map(([l,r,k])=>({c:cv3.madd(p,t,l),X:u,Y:v,rx:r,ry:r,k,w:[[bone,1]],rh:.41})),lo?6:n,true,true);
 };
 const R=o.leverBase,T=o.leverTop,l=cv3.len(cv3.sub(T,R));
 shaft(R,T,[[.05,.011,black],[l-.027,.01,black],[l-.023,.011,silver]],bi.Lever);
 shaft(R,T,[[l-.027,.012,black],[l-.021,.018,black],[l-.011,.024,black],[l+.001,.026,black],[l+.013,.023,black],[l+.021,.016,black],[l+.024,.012,black]],bi.Lever,20);
 const up=cv3.norm(cv3.sub(T,R)),forward=cv3.cross(X,up),cap=cv3.madd(T,up,.0244);
 for(const a of [-1,0,1])g.box(cv3.madd(cap,X,a*.006),X,up,forward,[.00055,.0003,.0069],silver,.55,[[bi.Lever,1]]);
 g.box(cap,X,up,forward,[.006,.0004,.00055],silver,.55,[[bi.Lever,1]]);
 // Rectangular mounting flange, with circular folds above the fasteners.
 let last;
 for(const [h,r,f,n] of [[-.008,.09,0,.34],[.008,.089,0,.34],[.012,.079,0,.37],[.017,.069,.06,1],[.026,.06,.11,1],[.03,.051,.13,1],[.035,.057,.16,1],[.049,.047,.19,1],[.053,.036,.23,1],[.058,.041,.28,1],[.075,.028,.38,1],[.081,.014,.45,1]]){
   const ring=[];
   for(let j=0;j<20;j++){
     const t=Math.PI*j/10,soft=v=>r*Math.sign(v)*Math.pow(Math.abs(v),n);
     ring.push(g.v([R[0]+soft(Math.cos(t)),R[1]+h,R[2]+soft(Math.sin(t))-h*.34],h===.008?L.bracket:[.032,.03,.031],.73,[[bi.Fix,1-f],[bi.Lever,f]]));
   }
   if(last)for(let j=0;j<20;j++){const i=(j+1)%20;g.quad(last[j],ring[j],ring[i],last[i])}
   last=ring;
 }
 const hb=o.hb,ln=cv3.len(cv3.sub(hb.top,hb.base));
 g.box(hb.base,X,Y,Z,[.012,.022,.045],L.bracket,.45,fix);
 shaft(hb.base,hb.top,[[0,.011,black],[ln-.119,.009,black],[ln-.111,.016,black],[ln-.01,.016,black],[ln,.014,black],[ln+.002,.006,silver],[ln+.012,.005,silver]],bi.HB);
 for(let i=0;i<3;i++){
   const p=o.pedals[i],k=bi['Pedal'+i],w=[[k,1]],h=i===2?.057:.036,r=i===2?.032:.027;
   const heel=cv3.madd(p.pad,p.N,-.027);
   const bend=[heel[0],heel[1]+.119,heel[2]-.006];
   for(const [from,to] of [[p.hinge,bend],[bend,heel]])shaft(from,to,[[0,.008,L.bracket],[cv3.len(cv3.sub(to,from)),.006,L.bracket]],k,7);
   g.box(cv3.madd(heel,p.N,.008),X,p.Y,p.N,[.014,.019,.014],L.bracket,.43,w);
   g.box(p.pad,X,p.Y,p.N,[r,h+.008,.006],i===2?silver:[.042,.044,.043],.53,w);
   if(i<2){for(let j=-3;j<=3;j++)g.box(cv3.at(p.pad,X,p.Y,p.N,0,j*.01,.007),X,p.Y,p.N,[r-.002,.0015,.0015],black,.81,w)}
   else if(!lo)for(const a of [-1,0,1])for(let j=-2;j<=2;j++){
     const c=cv3.at(p.pad,X,p.Y,p.N,a*r*.61,j*h*.439,.0065);
     g.loft([0,.0006].map(d=>({c:cv3.madd(c,p.N,d),X,Y:p.Y,rx:.0047,ry:.0047,k:black,w,rh:.5})),6,false,true);
   }
 }
}
function caBucket187(h,t){
 return [[0,.161,.087],[.07,.151,.148],[.139,.148,.164],[.243,.148,.133],
  [h-.137,.156,.11],[h-.079,.184,.115],[h-.035,.209,.107],[h+.012,.214,.107],
  [h+.054,.184,.099],[h+.107,.141,.063],[t-.119,.127,.066],[t-.062,.122,.06],
  [t-.029,.113,.054],[t-.01,.102,.051],[t,.075,.037]];
}
function caSeat187(g,O,rows,o,sd,limit,outMax,steps,w,vSlot){
 if(g.lod)return;
 const welt=[.042,.043,.046],pad=[.019,.02,.022],dark=[.007,.008,.009];
 const seam=(A,B,r,k=welt)=>{
   const t=cv3.norm(cv3.sub(B,A)),X=cv3.norm(cv3.cross(t,[1,0,0])),Y=cv3.cross(t,X);
   g.loft([A,B].map(c=>({c,X,Y,rx:r,ry:r,k,w,rh:.77})),5,false,false);
 };
 for(const [v,d] of [[.055,.109],[.167,.126],[.298,Math.max(.04,vSlot-.357)],[.8,.166],[.98,.154]]){
   let row;
   for(const [u,h] of [[0,.003],[.13,.018],[.53,.023],[.88,.017],[1,.003]]){
     const q=[-1,-.78,0,.78,1].map(t=>{
       const p=v>=.8?[o.x+t*.12,o.cushion+.003+t*t*.008+h,o.front-(1-u)*d-(v===.8?.183:.02)]:O(t*.121,v+u*d,.007+t*t*.009+h);
       return g.v(p,pad,.96,w);
     });
     if(row)for(let j=1;j<q.length;j++)g.quad(row[j-1],row[j],q[j],q[j-1]);
     row=q;
   }
 }
 for(const s of [-1,1]){
   let last;
   for(const [v,r,d] of rows){
     const p=O(s*(Math.min(r,s>0?outMax-.028:r)+.006),v,d+.009);
     if(last)seam(last,p,.0042);last=p;
   }
   last=null;
   for(const [t,h,d] of steps){
     const p=[o.x+sd*s*((s>0?limit:.225)-.025),o.cushion+h-d+.001,o.back+.02+t*(o.front-o.back-.02)];
     if(last)seam(last,p,.0048);last=p;
   }
   const slot=(a,h)=>O(s*.081+a,vSlot+h,.015);
   const vs=[[-.039,-.027],[.039,-.027],[.047,-.017],[.047,.017],[.039,.027],[-.039,.027],[-.047,.017],[-.047,-.017]];
   for(let i=0;i<8;i++)seam(slot(...vs[i]),slot(...vs[(i+1)%8]),.005,dark);
 }
}
