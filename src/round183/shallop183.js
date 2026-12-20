// Shallop 22, Build 183. LHD rally fascia, Artcurial 3359 / 112.
// Distances on the dash are mm. The driver sits on the car's +X side.
function shEra183(e){
 return {...e,tilt:.368,hub:.455,wheel:{...e.wheel,r:.165,t:.0155,dish:.039,style:'dish',mark:false}};
}
function shLook183(k,col){
 return {...k,seatM:col('#222227'),seatB:col('#191a1c'),seatS:col('#121314'),seat:1,
   pad:col('#24252a'),belt:col('#26272a'),suit:col('#1c4782'),rim:col('#17181a')};
}
function shGauges183(){
 // Driver's left to right. The fuel needle is fixed because the game has no fuel sender.
 return [[58,73,48,2,3,0],[-58,73,48,1,2,1],[145,46,21,3,7,2],[145,99,21,9,8,3],
         [-145,46,21,12,0,4],[-145,99,21,11,9,5]].map(([x,y,r,dial,bone,i])=>({x,y,r,dial,bone,i}));
}
const shTiles183=[[0,0,320],[320,0,320],[640,0,192],[832,0,192],[640,192,192],[832,192,192]];
const shSweep183=d=>d===1||d===2?2*Math.PI/3:.91;
const shAngle183=(d,v)=>shSweep183(d)*(1-2*Math.max(0,Math.min(1,v)));
function shPrint183(){
 if(shPrint183.tex)return shPrint183.tex;
 if(typeof document==='undefined'||!document.createElement)return null;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const c=cv.getContext('2d');if(!c)return null;
 const ivory='#e8e7d7',black='#0e1011',orange='#ff5a14';
 c.fillStyle=black;c.fillRect(0,0,1024,512);c.textAlign='center';c.textBaseline='middle';
 const text=(s,x,y,h,w,k=ivory)=>{c.fillStyle=k;c.font='bold '+h+'px sans-serif';c.fillText(s,x,y,w)};
 for(const [i,[x,y,w]] of shTiles183.entries()){
  c.save();c.translate(x+w/2,y+w/2);c.scale(w/320,w/320);
  const dial=shGauges183()[i].dial,small=i>1,N=[44,40,8,8,8,8][i],f=[4,5,4,4,4,4][i];
  const dot=(r,t)=>{const a=shAngle183(dial,t);return [-Math.sin(a)*r,-Math.cos(a)*r]};
  if(i===1){
    for(const [a,b,k] of [[.82,.89,'#ec7e47'],[.89,1,orange]]){
     c.beginPath();c.arc(0,0,112,-Math.PI/2-shAngle183(1,a),-Math.PI/2-shAngle183(1,b));
     c.lineWidth=29;c.strokeStyle=k;c.stroke();
    }
  }
  for(let j=0;j<=N;j++){
   const major=j%f===0,t=j/N;
   c.beginPath();c.moveTo(...dot(major?128:140,t));c.lineTo(...dot(151,t));
   c.lineWidth=major?5:2.6;c.strokeStyle=ivory;c.stroke();
   if(major){
    const val=small?[[0,4,8],['C','','H'],['E','','F'],[8,12,16]][i-2][j/4]:i?j/5:j*5;
    text(val,...dot(108,t),small?31:i?26:23,small?52:38);
   }
  }
  if(small){
   text(['OIL','TEMP','FUEL','V'][i-2],0,54,32,110);
   if(i===2)text('bar',0,88,24,70);
  }else{
   text(i?'R.P.M.':'km/h',i?-51:0,i?-18:67,17,60);
   if(i)text('× 1000',52,14,14,55);
   text('SMITHS',0,124,13,63);
   c.strokeStyle='#616564';c.lineWidth=1.8;
   c.beginPath();c.moveTo(-86,0);c.lineTo(86,0);c.moveTo(0,-85);c.lineTo(0,102);c.stroke();
  }
  c.restore();
 }
 const a=new THREE.CanvasTexture(cv);a.anisotropy=4;return shPrint183.tex=a;
}
function shClock183(b,g,xd,top,z){
 const x=xd+g.x*.001,y=top-g.y*.001,r=g.r*.001,d=z-.024,n=r>.03?32:18;
 const P=(u,v,h)=>[x-u,y+v,d-h],ring=(j,s,h)=>P(s*Math.cos(j*2*Math.PI/n),s*Math.sin(j*2*Math.PI/n),h);
 const pos=P(0,0,0),back=P(0,0,-.04),edge=[.045,.048,.052],dark=[.008,.009,.01],ivory=[.82,.813,.73];
 const [u,v,w]=shTiles183[g.i];
 b.begin('gauge',back,false);
 b.dial=p=>[(u+w*.5+(x-p[0])*(w-3)/2/r)/1024,1-(v+w*.5+(y-p[1])*(w-3)/2/r)/512,44,1];
 for(let j=0;j<n;j++)b.tri(pos,ring(j,r,0),ring(j+1,r,0),[1,1,1]);
 b.end();b.dial=null;
 b.begin('bezel',null,false,true);
 for(const [a,h,c,l,k] of [[0,0,.001,.003,dark],[.001,.003,.003,.004,edge],[.003,.004,.005,.002,dark],[.005,.002,.005,-.009,dark]])
   for(let j=0;j<n;j++)b.quad(ring(j,r+a,h),ring(j,r+c,l),ring(j+1,r+c,l),ring(j+1,r+a,h),k);
 b.end();
 if(g.i===0){
   // Mechanical stage odometer. Reuse the five rolling drums from the Group 4 material.
   const w=.018,h=.005,y0=.012;
   b.begin('trip',back,false);b.dial=p=>[.5+(x-p[0])/(2*w),.5+(p[1]-y-y0)/(2*h),41,0];
   b.quad(P(-w,y0+h,.0006),P(w,y0+h,.0006),P(w,y0-h,.0006),P(-w,y0-h,.0006),ivory);b.end();b.dial=null;
 }
 const a=g.bone?0:shAngle183(g.dial,.69),t=r>.03?.029:.052;
 const p=(u,v)=>P(r*(u*Math.cos(a)-v*Math.sin(a)),r*(v*Math.cos(a)+u*Math.sin(a)),.0026);
 b.bone=g.bone;b.glow=[...ivory,1];b.begin('pointer',back,false);
 b.quad(p(-t,-.19),p(t,-.19),p(t*.48,.92),p(-t*.48,.92),ivory);
 b.end();b.glow=null;b.bone=0;
 ckCyl(b,P(0,0,.0027),P(0,0,.0041),r*.079,dark,10,true);
 return {pos,rot:[0,Math.PI,0]};
}

function shDash183(b,xd,top,z,R,xf,floor){
 const black=[.008,.009,.011],trim=[.018,.021,.026],pad=[.027,.03,.035],edge=[.052,.058,.066],steel=[.17,.176,.192],al=[.47,.506,.532],white=[.72,.744,.72],red=[.7,.012,.006],blue=[.007,.11,.55],yellow=[.9,.56,.012];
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
 // Padded one-piece top. The radio shelf hangs under the centre section.
 const X=xd*1000;
 const xs=[[-619,7,-35,.9],[-603,3,-16,.97],[-561,0,-4,1],[-454,-2,1,1],[-249,-3,2,1],[0,-3,3,1],[258,-3,3,1],[460,-2,0,1],[561,0,-4,1],[603,3,-16,.97],[619,7,-35,.9]];
 loft(xs,[[33,-187],[4,-160],[-5,-95],[-5,-36],[-1,-9],[6,5],[15,11],[29,13],[114,13],[129,10],[137,3],[145,-19],[157,-156]],pad);
 box(0,91,-88,1232,120,109,trim);
 box(-351,112,12,387,4,7,trim);
 box(0,145,0,1234,8,15,black);
 for(const x of [-106,108])for(const y of [193,218,243,268]){
   disc(x,y,-58,5,3,steel,8);
 }
 box(X,174,-88,427,66,152,trim);
 for(const s of [-1,1]){
  box(605*s,97,-83,26,154,105,trim);
  box(339*s,136,8,537,6,10,black);
  for(let j=0;j<3;j++)box(344*s,-3,-142+j*7,284,4,4,black);
  const x=s*568,y=66;
  disc(x,y,-10,37,12,black,24);disc(x,y,2,34,5,edge,24);disc(x,y,7,31,5,trim,24);
  for(let i=-2;i<=2;i++)box(x,y+i*10,13,Math.sqrt(31*31-i*i*100)*2,3,4,black);
 }
 // Speaker slots, inset above the heater.
 for(let j=-11;j<=11;j++)box(j*6,-8.7,-75,2.6,1.5,56,black);
 const brow=[[-202,137,-2,.89],[-198,94,4,.96],[-192,34,14,1],[-184,6,25,1],[-172,-6,30,1],[-151,-11,33,1],[-83,-13,34,1],[83,-13,34,1],[151,-11,33,1],[172,-6,30,1],[184,6,25,1],[192,34,14,1],[198,94,4,.96],[202,137,-2,.89]];
 loft(brow.map(([x,...p])=>[X+x,...p]),[[-3,-109],[-11,-45],[-11,8],[-8,22],[0,26],[7,23],[12,15],[13,-65]],trim);
 box(X,64,17,370,133,10,black);
 box(X,134,28,382,13,47,trim);box(X,129,48,373,3,8,edge);
 for(const s of [-1,1]){
   box(X+s*182,71,24,10,122,37,trim);
   box(X+s*127,154,10,105,36,26,black);
   for(let j=0;j<3;j++){
     const x=X+s*(94+j*33);
     box(x,154,27,28,26,10,edge);box(x,154,33,25,24,6,trim);disc(x,154,36,6,1,steel,8);
     box(x,154,38,6,1.5,1,black);box(x+s*2,154,38,1.5,7,1,black);
   }
 }
 for(const [j,k,u] of [[-3,red,6],[-2,[.03,.51,.064],2],[-1,blue,3],[0,[.72,.14,.02],4],[1,red,7],[2,[.03,.35,.04],5],[3,yellow,0]]){
   const x=X+j*31;
   box(x,7,23,27,12,3,edge);
   if(u)b.glow=[...k,u];
   box(x,7,25,24,9,2,k.map(c=>c*.19));b.glow=null;
   box(x,7,26.4,7,3,1,steel);
 }
 disc(X,94,22,5,7,black);disc(X,94,29,5,3,steel);
 // Rectangular console with the heater slider and a separate red isolator panel.
 box(2,108,1,281,170,46,trim);box(2,109,25,268,154,7,black);
 box(2,68,32,256,56,7,edge);box(2,68,36,249,51,4,trim);
 box(104,68,40,22,43,5,steel);box(104,68,43,16,36,3,black);
 box(78,68,44,18,36,13,black);box(78,78,51,7,6,1,white);
 box(1,68,39,112,13,4,black);box(1,68,42,105,3,2,al);
 for(let j=-4;j<=4;j++)box(1+j*13,55,40,3,4,1,j>2?blue:j<-2?red:al);
 box(22,67,53,10,5,22,steel);box(22,67,66,26,14,12,black);box(22,73,72,21,2,2,al);
 disc(-95,68,38,19,4,steel,18);disc(-95,68,42,17,7,black,18);disc(-95,68,49,13,3,edge);
 box(-95,68,53,12,2,1,al);box(-91,64,53,2,4,1,al);
 for(const s of [-1,1])for(let j=0;j<4;j++)box(78+6*s,59+j*6,51,2,2,1,steel);
 box(34,136,31,181,68,6,edge);
 for(const x of [119,-51])for(const y of [109,163])fix(x,y,35);
 for(const x of [76,-7]){disc(x,135,35,12,5,al,14);disc(x,135,40,8,8,black);disc(x,135,48,6,2,steel)}
 box(-94,136,32,65,70,8,[.45,.006,.004]);disc(-94,135,37,17,8,black);
 box(-94,143,53,23,42,17,red);box(-94,143,63,4,23,3,white);
 for(const x of [-119,-69])for(const y of [110,163])fix(x,y,36);
 // Lower switch plinth and cable-operated cut-off.
 box(0,298,-21,146,241,52,black);box(0,412,-11,168,14,78,trim);box(0,229,8,119,69,9,steel);
 for(const x of [-51,51])for(const y of [201,257])fix(x,y,13);
 for(const x of [-23,25]){disc(x,227,12,17,10,al);disc(x,227,22,13,17,black)}
 box(25,227,49,18,45,21,red);box(25,204,35,21,8,41,red);
 disc(-23,227,39,12,7,trim);disc(0,305,6,23,10,al);disc(0,305,16,16,20,red);
 for(const x of [-67,67])for(const y of [192,274,387])fix(x,y,5);
 box(0,319,41,12,54,11,red);line([0,346,47],[40,341,51],1.2,al);
 line([40,341,51],[62,276,50],1.2,al);
 line([61,276,6],[61,276,122],6,steel);
 disc(61,276,120,19,19,black,16);
 for(let j=0;j<7;j++)disc(61+16*Math.cos(j*6.283/7),276+16*Math.sin(j*6.283/7),120,7,18,trim,7);
 // Bare alloy navigator panel with three fuses and three toggle switches.
 box(-355,175,-5,421,78,26,trim);box(-355,175,11,415,75,7,[.32,.34,.36]);
 box(-195,173,29,88,58,31,black);box(-195,173,46,84,51,5,edge);
 for(let j=0;j<3;j++){
   const x=-170-j*25,a=-267-j*33;
   box(x,173,51,13,31,7,yellow);box(x,173,55,3,20,2,steel);
   for(const y of [155,191])box(x,y,52,12,8,7,al);
   const k=[yellow,red,[.006,.39,.059]][j];
   disc(a,158,15,6,4,black);disc(a,158,19,4.6,4,k);
   disc(a,188,15,9,5,al,6);disc(a,188,20,6,4,black);line([a,188,22],[a,197,43],3,steel);
   const t=[x,204,22];
   line(t,[x+23,238,30],3,black);line([x+23,238,30],[-119,301,21+j*9],3,black);
   line([-119,301,21+j*9],[-114,436,80+j*10],3,black);
   box(-117,342,39+j*9,8,6,9,yellow);line([-114,436,80+j*10],[-114,534,126+j*8],3,black);
 }
 box(-367,174,20,24,42,9,black);box(-367,174,28,18,36,12,[.004,.131,.09]);
 for(const x of [-401,-508]){
   disc(x,174,15,14,5,edge);disc(x,174,20,10,8,al);box(x,174,31,15,3,5,black);
   for(const y of [149,200])fix(x,y,15);
 }
 for(let j=0;j<3;j++){
   line([-307+j*21,210,-8],[-281+j*18,245,-40],3,black);
   line([-281+j*18,245,-40],[-278+j*21,287,-157],3,black);
 }
 const S=(x,y,d)=>xf([x*.001,y*.001,d*.001]);
 for(const [a,h,r,k] of [[79,128,32,black],[129,142,35,edge],[142,172,36,trim],[172,261,24,black]])
   ckCyl(b,S(0,0,a),S(0,0,h),r*.001,k,16,true);
 ckCyl(b,S(0,0,260),[xd,.537,.595],.014,steel,9,true);
 for(const s of [-1,1]){
   ckCyl(b,S(25*s,0,152),S(136*s,41,121),.004,black,8,true);
   ckCyl(b,S(135*s,41,121),S(181*s,54,114),.008,trim,9,true);
 }
 ckBox(b,S(-38,0,151),[.04,.046,.054],trim);
 for(const [j,k] of [yellow,red,blue].entries())ckCyl(b,S(-33+j*7,-15,150),S(-35+j*7,-23,213),.003,k,6,true);
 shFloor183(b,floor,R);
 b.tag=old;
}

function shFloor183(b,floor,R){
 const white=[.53,.558,.566],rib=[.323,.348,.355],metal=[.308,.327,.341],ink=[.009,.01,.012],red=[.723,.01,.004];
 const box=(x,y,z,w,h,d,k)=>ckBox(b,[x,y,z],[w,h,d],k);
 const rod=(a,c,r,k,n=8)=>ckCyl(b,a,c,r,k,n,true);
 // Longitudinal ribs, tunnel, seat runners and sill returns.
 for(const s of [-1,1]){
   box(.37*s,floor+.006,.025,.567,.012,1.36,white);
   box(.68*s,.278,-.016,.085,.075,1.331,white);
   box(.68*s,.318,-.016,.08,.007,1.331,ink);
   box(.387*s,.478,.593,.55,.465,.017,white);
   for(const x of [.211,.524,.594])box(s*x,.424,.581,.017,.332,.01,rib);
   box(s*.622,.445,.494,.033,.317,.177,white);
   for(const j of [0,1,2])rod([s*.602,.338+.083*j,.494],[s*.603,.338+.083*j,.494],.017,metal,12);
   box(s*.382,.556,.58,.469,.028,.015,rib);
   for(const x of [.161,.213,.271,.432,.508,.568])box(s*x,.257,.044,.016,.012,1.262,rib);
   for(const x of [.139,.555]){
     box(s*x,.293,-.13,.048,.043,.533,metal);
     box(s*x,.337,-.102,.009,.086,.457,rib);
     for(let i=0;i<6;i++)rod([s*(x-.007),.343,.099-i*.077],[s*(x+.007),.343,.099-i*.077],.012,ink,10);
   }
   box(s*.14,.398,.56,.02,.299,.296,rib);
 }
 box(0,.307,.019,.24,.14,1.344,white);box(0,.371,.019,.215,.024,1.345,white);
 box(0,.389,.551,.265,.228,.328,white);
 box(0,.422,.52,.23,.174,.312,rib);
 for(const s of [-1,1]){
   rod([s*.115,.36,-.421],[s*.115,.36,.347],.004,metal);
   for(let i=0;i<5;i++)box(s*.115,.362,.282-i*.152,.014,.01,.012,[.68,.45,.01]);
 }
 // Drilled, folded aluminium foot plate.
 const step=(x,y,z)=>[x,.405+.86*y-.51*z,.501+.51*y+.86*z];
 ckBox(b,step(-.367,0,0),[.373,.324,.012],metal,[.536,0,0]);
 for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){
   const x=-.367+i*.031,y=j*.032;
   rod(step(x,y,-.006),step(x,y,-.007),.007,ink,7);
 }
 for(const s of [-1,1])rod(step(-.367+s*.181,-.16,-.008),step(-.367+s*.181,.16,-.008),.008,rib);
 const rest=(x,y,z)=>[.546+x,.42+y*.91-z*.41,.523+y*.41+z*.91];
 ckBox(b,rest(0,0,0),[.076,.252,.016],metal,[.418,0,0]);
 for(let i=-3;i<=3;i++)for(const x of [-.017,.017])rod(rest(x,.031*i,-.008),rest(x,.031*i,-.009),.008,ink,8);
 box(.35,.633,.551,.317,.043,.062,ink);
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
 // Fire extinguisher mounted lengthwise on the navigator side.
 const bottle=(z,t,r,k)=>rod([-.228,.327,z],[-.228,.327,t],r,k,16);
 box(-.228,.267,.24,.151,.014,.25,metal);
 bottle(.107,.393,.061,red);bottle(.194,.309,.0616,white);
 for(const z of [.153,.338]){bottle(z,z+.017,.064,metal);box(-.223,.393,z+.008,.036,.012,.012,ink)}
 bottle(.101,.108,.049,red);bottle(.393,.401,.049,red);bottle(.401,.425,.013,metal);
 box(-.223,.356,.419,.026,.011,.049,red);
 rod([-.223,.326,.418],[-.277,.29,.442],.006,ink);
}
function shCard183(b,s){
 const vinyl=[.018,.019,.022],dark=[.006,.008,.01],edge=[.037,.04,.047],chrome=[.49,.537,.56];
 const p=(x,y,z)=>[s*x*.001,y*.001,z*.001],box=(x,y,z,w,h,d,k)=>ckBox(b,p(x,y,z),[w/1000,h/1000,d/1000],k);
 const pin=(x,y,z,r,d,k)=>ckCyl(b,p(x,y,z),p(x-d,y,z),r*.001,k,12,true);
 box(730,620,24,16,554,1134,vinyl);box(720,865,24,22,65,1134,dark);
 box(718,868,24,17,39,1123,vinyl);
 for(const y of [391,406,821])box(720,y,24,7,5,1111,edge);
 for(const [z,w] of [[-219,543],[331,475]]){
   box(720,581,z,8,303,w,dark);box(716,581,z,9,288,w-16,edge);box(711,581,z,6,275,w-25,vinyl);
 }
 box(716,759,389,16,53,127,dark);box(706,759,389,8,37,106,edge);box(700,758,387,8,13,92,dark);
 box(700,594,-37,38,47,364,dark);box(683,619,-44,48,24,297,vinyl);
 pin(710,661,310,32,15,dark);pin(695,661,310,24,12,chrome);
 ckCyl(b,p(681,661,310),p(674,589,262),.01,chrome,9,true);
 pin(686,589,262,13,31,dark);pin(655,589,262,8,2,edge);
 box(714,440,-258,32,139,431,dark);box(697,440,-258,12,119,407,vinyl);
 for(const z of [-508,546])for(const y of [385,620,792])pin(721,y,z,4,5,chrome);
}
function shRear183(b){
 const grey=[.46,.48,.506],white=[.626,.652,.66],dark=[.016,.019,.022],blue=[.012,.088,.4];
 const box=(x,y,z,w,h,d,k)=>ckBox(b,[x,y,z],[w,h,d],k);
 box(0,.353,-1.24,.96,.018,1.286,white);
 box(0,.3,-.608,.939,.121,.025,white);
 for(const s of [-1,1]){
   box(s*.663,.581,-.73,.033,.519,.28,white);
   box(s*.635,.843,-1.101,.119,.03,.972,white);
   box(s*.615,.613,-1.272,.231,.401,.655,white);
   for(const x of [.178,.312,.441])box(s*x,.365,-1.158,.017,.011,.854,grey);
 }
 // Alloy tank enclosure behind the upright competition spare.
 box(0,.55,-1.666,.897,.376,.365,grey);
 box(0,.737,-1.667,.909,.012,.378,white);
 for(const x of [-.438,.438])for(let i=0;i<5;i++)ckCyl(b,[x,.742,-1.51-i*.076],[x,.747,-1.51-i*.076],.004,grey,6,true);
 const Z=-1.29,Y=.672;
 const pt=(a,r,z)=>[Math.sin(a)*r,Y+Math.cos(a)*r,Z+z];
 const rows=[[-.095,.143,grey],[-.096,.17,grey],[-.094,.273,dark],[-.077,.303,dark],[.076,.303,dark],[.094,.273,dark],[.096,.167,dark],[.098,.164,grey],[.079,.145,grey],[.049,.135,grey]];
 b.begin('spare',null,false,true);
 for(let i=0;i<28;i++){
   const a=i*Math.PI/14,c=(i+1)*Math.PI/14;
   for(let j=1;j<rows.length;j++){
     const [z,r]=rows[j-1],[d,w,k]=rows[j];
     b.quad(pt(a,r,z),pt(a,w,d),pt(c,w,d),pt(c,r,z),k);
   }
 }
 b.end();
 ckCyl(b,[0,Y,Z-.093],[0,Y,Z+.045],.141,dark,24,true);
 ckCyl(b,[0,Y,Z+.045],[0,Y,Z+.078],.052,grey,12,true);
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   ckCyl(b,pt(a,.04,.066),pt(a,.147,.065),.015,grey,8,true);
 }
 const belt=(a,c,w,k)=>{const t=cv3.norm(cv3.sub(c,a)),x=cv3.norm(cv3.cross([0,0,1],t)),v=cv3.mul(x,w);
   b.begin('webbing',null,false,true);b.quad(cv3.add(a,v),cv3.sub(a,v),cv3.sub(c,v),cv3.add(c,v),k);b.end()};
 for(const s of [-1,1])belt([0,.963,-1.186],[s*.293,.371,-1.18],.019,blue);
 box(0,.979,-1.28,.043,.008,.193,blue);
 box(0,.97,-1.281,.06,.029,.044,grey);
 ckBox(b,[0,.86,-1.436],[.042,.268,.007],blue,[.47,0,0]);
 box(0,.748,-1.553,.042,.008,.144,blue);
}
function shCage183(b,I,N,F,at,tube,n,R){
 const black=[.008,.01,.013],steel=[.185,.204,.218],al=[.42,.454,.47];
 const join=(a,c,u,v,r,k)=>ckCyl(b,cv3.lerp(a,c,u),cv3.lerp(a,c,v),r,k,10,true);
 const rail=cv3.lerp(N.foot,N.top,.645);
 tube(at(rail,-1),at(rail,1),.019,I.cage,n);
 tube(at(N.stay,1),at(N.top,-1),.018,I.cage,n);
 for(const s of [-1,1]){
   for(const p of [N.foot,N.aFoot]){
     const [x,y,z]=at(p,s);
     ckBox(b,[x,y+.006,z],[.09,.018,.097],steel);
     for(const v of [-1,1])ckCyl(b,[x+.032*v,y+.015,z+.028],[x+.032*v,y+.022,z+.028],.006,al,6,true);
     ckCyl(b,[x,y+.013,z],[x,y+.068,z],.026,I.cage,10,true);
   }
   const A=at(F[s].doorF,s),B=at(N.doorR,s);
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
     ckBox(b,[x,rail[1]+.017,rail[2]+.105],[.056,.005,.214],black,[.026,0,0]);
     ckBox(b,[x,rail[1]+.023,rail[2]+.066],[.062,.009,.024],steel,[.026,0,0]);
   }
 }
}

function shWheel183(g,W,wl,wd,bone,lo){
 const face=[.031,.032,.035],edge=[.012,.013,.015],steel=[.351,.367,.39],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k,cap=true)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.38})),n,cap,cap);
 for(const angle of [.19,Math.PI-.19,-Math.PI/2]){
   const co=Math.cos(angle),si=Math.sin(angle);
   const v=(x,y,d)=>g.v(wl((x*co-y*si)*.001,(x*si+y*co)*.001,z-.005-.00029*Math.max(0,x-36)+.004*d),d?edge:face,.47,bone);
   // One elongated through-slot per spoke. Both faces and the bore wall
   // use the existing wheel bone so the slot stays open while turning.
   const rows=[[36,29,0],[56,23,0],[66,22,0],[68,22,5],[73,21,7.5],[120,16,6],[125,16,4],[127,16,0],[140,15,0],[158,20,0]];
   const q=rows.map(([x,w,h])=>[0,1].map(d=>[-w,-h,h,w].map(y=>v(x,y,d))));
   for(let j=1;j<q.length;j++){
     const a=q[j-1],c=q[j],hole=rows[j-1][2]||rows[j][2];
     for(const d of [0,1]){
       const f=(l,h)=>d?g.quad(a[d][l],c[d][l],c[d][h],a[d][h]):g.quad(a[d][h],c[d][h],c[d][l],a[d][l]);
       if(hole){f(0,1);f(2,3)}else f(0,3);
     }
     for(const k of hole?[0,1,2,3]:[0,3])g.quad(a[0][k],c[0][k],c[1][k],a[1][k]);
   }
 }
 const n=lo?16:36;
 boss(0,0,[[.056,.029],[.017,.032],[.012,.04],[.001,.041]],n,edge);
 boss(0,0,[[.001,.045],[-.006,.046],[-.008,.044],[-.008,.019],[-.006,.017],[.001,.017]],n,face,false);
 boss(0,0,[[.001,.031],[-.009,.029],[-.011,.025]],n,edge);
 boss(0,0,[[-.011,.014],[-.012,.013]],16,steel);
 boss(0,0,[[-.012,.012],[-.013,.011]],16,edge);
 boss(0,0,[[-.013,.0065],[-.014,.0065]],6,[.72,.059,.008]);
 for(let j=0;j<6;j++){
   const a=j*Math.PI/3+Math.PI/6,x=.033*Math.cos(a),y=.033*Math.sin(a);
   boss(x,y,[[-.008,.005],[-.009,.0044]],8,steel);
   boss(x,y,[[-.009,.0026],[-.01,.0023]],6,edge);
 }
}
function shShift183(g,o,bi,L,lo){
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],fix=[[bi.Fix,1]],silver=[.45,.455,.46],black=[.014,.015,.018];
 const shaft=(p,q,d,bone,n=9)=>{
   const a=cv3.sub(q,p),t=cv3.norm(a),u=cv3.norm(cv3.cross(t,X)),v=cv3.cross(t,u);
   g.loft(d.map(([l,r,k])=>({c:cv3.madd(p,t,l),X:u,Y:v,rx:r,ry:r,k,w:[[bone,1]],rh:.41})),lo?6:n,true,true);
 };
 const R=o.leverBase,T=o.leverTop,l=cv3.len(cv3.sub(T,R));
 shaft(R,T,[[.05,.011,black],[l-.027,.01,black],[l-.023,.011,silver]],bi.Lever);
 shaft(R,T,[[l-.027,.012,silver],[l-.019,.021,silver],[l-.008,.025,silver],[l+.004,.026,silver],[l+.016,.021,silver],[l+.024,.012,silver],[l+.026,.007,silver],[l+.027,.002,silver]],bi.Lever,16);
 // Square rubber bellows narrowing towards the lever.
 let last;
 for(const [h,r,f] of [[-.009,.096,0],[.003,.096,0],[.009,.087,0],[.036,.071,.04],[.039,.068,.08],[.039,.054,.09],[.067,.047,.21],[.071,.043,.22],[.071,.027,.24],[.087,.019,.28],[.095,.012,.39]]){
   const ring=[];
   for(let j=0;j<16;j++){
     const t=Math.PI*j/8,soft=v=>r*Math.sign(v)*Math.pow(Math.abs(v),.32);
     ring.push(g.v([R[0]+soft(Math.cos(t))*.88,R[1]+h,R[2]+soft(Math.sin(t))-h*.31],h===.003?L.bracket:black,.63,[[bi.Fix,1-f],[bi.Lever,f]]));
   }
   if(last)for(let j=0;j<16;j++){const i=(j+1)%16;g.quad(last[j],ring[j],ring[i],last[i])}
   last=ring;
 }
 const hb=o.hb,ln=cv3.len(cv3.sub(hb.top,hb.base));
 g.box(hb.base,X,Y,Z,[.012,.022,.045],L.bracket,.45,fix);
 shaft(hb.base,hb.top,[[0,.011,black],[ln-.119,.009,black],[ln-.111,.016,black],[ln-.01,.016,black],[ln,.014,black],[ln+.002,.006,silver],[ln+.012,.005,silver]],bi.HB);
 for(let i=0;i<3;i++){
   const p=o.pedals[i],k=bi['Pedal'+i],w=[[k,1]],h=i===2?.057:.036,r=i===2?.023:.035;
   const heel=cv3.madd(p.pad,p.N,-.014);
   shaft(p.hinge,heel,[[0,.009,L.bracket],[cv3.len(cv3.sub(heel,p.hinge)),.007,L.bracket]],k,6);
   g.box(heel,X,p.Y,p.N,[.014,.019,.011],L.bracket,.43,w);
   g.box(p.pad,X,p.Y,p.N,[r,h+.008,.006],silver,.53,w);
   if(!lo)for(const a of [-1,0,1])for(let j=-2;j<=2;j++){
     const c=cv3.at(p.pad,X,p.Y,p.N,a*r*.61,j*h*.439,.0065);
     g.loft([0,.0006].map(d=>({c:cv3.madd(c,p.N,d),X,Y:p.Y,rx:.0047,ry:.0047,k:black,w,rh:.5})),6,false,true);
   }
 }
}
function shBucket183(h,t){
 return [[0,.159,.096],[.07,.151,.148],[.139,.142,.16],[.243,.148,.133],
  [h-.137,.156,.11],[h-.079,.188,.123],[h-.035,.213,.137],[h+.012,.213,.128],
  [h+.054,.184,.099],[h+.107,.131,.06],[t-.119,.118,.054],[t-.062,.117,.055],
  [t-.029,.106,.048],[t-.01,.091,.04],[t,.075,.037]];
}
function shSeat183(g,O,rows,o,sd,limit,outMax,steps,w,vSlot){
 if(g.lod)return;
 const welt=[.74,.732,.687],pad=[.022,.023,.031],dark=[.007,.008,.009];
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
     if(last)seam(last,p,.0054);last=p;
   }
   last=null;
   for(const [t,h,d] of steps){
     const p=[o.x+sd*s*((s>0?limit:.225)-.025),o.cushion+h-d+.001,o.back+.02+t*(o.front-o.back-.02)];
     if(last)seam(last,p,.0048);last=p;
   }
   const slot=(a,h)=>O(s*.081+a,vSlot+h,.015);
   const vs=[[-.039,-.027],[.039,-.027],[.047,-.017],[.047,.017],[.039,.027],[-.039,.027],[-.047,.017],[-.047,-.017]];
   for(let i=0;i<8;i++)seam(slot(...vs[i]),slot(...vs[(i+1)%8]),.004,welt);
 }
}
