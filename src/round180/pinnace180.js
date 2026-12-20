// Build 180. Pinnace 20, left-hand drive tarmac car. The fascia follows FNO 33T.
// Dial ranges and legends are functional reconstructions for the simulation.
function piEra180(e){
 return {...e,tilt:.394,hub:.427,wheel:{...e.wheel,r:.164,t:.016,dish:.052,style:'dish',mark:true}};
}
function piLook180(k,col){
 return {...k,seatM:col('#222329'),seatB:col('#19191d'),seatS:col('#121316'),seat:1,
   pad:col('#242528'),belt:col('#292936'),suit:col('#21477e'),rim:col('#242427'),mark:col('#ffcc18')};
}
function piGauges180(){
 // centres in mm from the steering axis or centreline, then down and out
 return [[-104,63,41,1,2,31,0],[-29,82,21,3,3,30,2],[29,82,21,9,7,30,3],
   [-170,225,22,10,8,11,4],[-230,225,22,11,9,11,5],
   [104,63,41,15,10,31,1],[104,63,41,16,11,31,1]].map(([x,y,r,dial,bone,z,i])=>({x,y,r,dial,bone,z,i}));
}
const piTiles180=[[0,0,320],[320,0,320],[640,0,192],[832,0,192],[640,192,192],[832,192,192]];
const piLabels180=['IGN','FUEL','FAN','PUMP','SPOT','WASH','WIPE','HORN','START','PWR','E','MAP','LIGHT','TRIP km','INTERCOM','RESET','OIL','BEAM','SIDE','CHG','HEAT','VENT','MIC','AUX'];
function piPrint180(){
 if(piPrint180.tex)return piPrint180.tex;
 if(typeof document==='undefined'||!document.createElement)return null;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const c=cv.getContext('2d');if(!c)return null;const ivory='#fbf9ee',black='#0c0e10',red='#ef2913';
 c.fillStyle=black;c.fillRect(0,0,1024,512);
 c.textAlign='center';c.textBaseline='middle';
 const txt=(s,x,y,h,w,k=ivory)=>{c.fillStyle=k;c.font='bold '+h+'px sans-serif';c.fillText(s,x,y,w)};
 for(const [i,[x,y,w]] of piTiles180.entries()){
   c.save();c.translate(x+w/2,y+w/2);c.scale(w/320,w/320);
   const time=i===1,small=i>1,N=[50,60,32,18,20,16][i],f=[5,5,8,6,5,4][i];
   for(let j=0;j<=(time?N-1:N);j++){
     const t=j/N,a=(time?2*t-.5:1.5*t-1.25)*Math.PI,main=j%f===0;
     const dot=(r)=>[r*Math.cos(a),r*Math.sin(a)],k=i===0&&j>=47?red:ivory;
     c.beginPath();c.moveTo(...dot(main?121:136));c.lineTo(...dot(150));c.lineWidth=main?5:2.4;c.strokeStyle=k;c.stroke();
     if(main){
       const v=[t*10,j?j/5:12,t*8,40+90*t,50+100*t,8+8*t][i];
       txt(Math.round(v),...dot(small?100:103),27,small?52:37,k);
     }
   }
   if(!i){c.lineWidth=6;c.beginPath();c.strokeStyle=red;c.arc(0,0,154,.145*Math.PI,.25*Math.PI);c.stroke()}
   txt(['RPM','TIME','OIL','WATER','OIL','VOLTS'][i],0,55,19,73);
   txt(['× 1000','h   min','bar','°C','°C','V'][i],0,86,small?21:16,65);
   if(!small)txt('PINNACE',0,-43,14,85);
   c.restore();
 }
 piLabels180.forEach((v,i)=>{
   const x=i%8*128,y=386+42*(i>>3),warn=i===10,dark=i>=13&&i!==15;
   c.fillStyle=warn?'#d4110a':dark?'#191b20':'#f6c52a';c.fillRect(x+1,y,126,41);
   txt(v,x+64,y+22,32,113,warn||dark?ivory:black);
 });
 const a=new THREE.CanvasTexture(cv);a.anisotropy=4;return piPrint180.tex=a;
}
function piClock180(b,g,xd,top,z){
 const x=(g.i>=4?0:xd)+g.x*.001,y=top-g.y*.001,r=g.r*.001,d=z-g.z*.001,n=r>.03?36:24;
 const P=(u,v,h)=>[x-u,y+v,d-h],ring=(j,s,h)=>P(s*Math.cos(j*2*Math.PI/n),s*Math.sin(j*2*Math.PI/n),h);
 const pos=P(0,0,0),back=P(0,0,-.04),edge=[.05,.055,.062],dark=[.009,.011,.012],alloy=[.275,.294,.304];
 if(g.dial!==16){
   const [u,v,w]=piTiles180[g.i];
   b.begin('gauge',back,false);
   b.dial=p=>[(u+w*.5+(x-p[0])*(w-3)/2/r)/1024,1-(v+w*.5+(y-p[1])*(w-3)/2/r)/512,43,1];
   for(let j=0;j<n;j++)b.tri(pos,ring(j,r,0),ring(j+1,r,0),[1,1,1]);
   b.end();b.dial=null;
   b.begin('bezel',null,false,true);
   for(const [a,h,c,l,k] of [[0,0,.001,.006,dark],[.001,.006,.002,.007,alloy],[.002,.007,.005,.006,edge],[.005,.006,.006,.003,dark],[.006,.003,.006,-.017,edge]]){
     for(let j=0;j<n;j++)b.quad(ring(j,r+a,h),ring(j,r+c,l),ring(j+1,r+c,l),ring(j+1,r+a,h),k);
   }
   b.end();
   ckCyl(b,P(0,0,.001),P(0,0,.0055),r*.122,dark,12,true);
   ckCyl(b,P(0,0,.0055),P(0,0,.0062),r*.064,alloy,10,true);
 }
 const h=g.dial===16?.0039:.0025,l=g.dial===16?.57:.89,t=g.dial===16?.05:.033,k=g.i===0?[1,.082,.016]:[.89,.867,.79];
 const p=(a,v)=>P(a*r,v*r,h);
 b.bone=g.bone;b.glow=[...k,1];b.begin('pointer',back,false);
 b.quad(p(-t,-.19),p(t,-.19),p(t*.43,l),p(-t*.43,l),k);b.end();b.glow=null;b.bone=0;
 return {pos,rot:[0,Math.PI,0]};
}
// Main dash, padded eyebrow, ball vents and navigator board. Local dimensions in mm.
function piDash180(b,xd,top,z,R,xf,floor){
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
 const label=(x,y,d,w,h,i)=>{
   const u=i%8*128+64,v=406+(i>>3)*42;
   b.begin('legend',back,false);
   b.dial=p=>[(u+(x-p[0]*1000)*120/w)/1024,1-(v+((top-p[1])*1000-y)*36/h)/512,43,0];
   b.quad(P(x+w/2,y-h/2,d),P(x-w/2,y-h/2,d),P(x-w/2,y+h/2,d),P(x+w/2,y+h/2,d),white);
   b.dial=null;b.end();
 };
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
 const xs=[[-620,5,-42,.92],[-606,1,-19,.98],[-568,0,-8,1],[-470,0,0,1],[-260,-1,2,1],[0,0,0,1],[260,-1,2,1],[470,0,0,1],[568,0,-8,1],[606,1,-19,.98],[620,5,-42,.92]];
 loft(xs,[[22,-179],[-2,-115],[-10,-36],[-9,-6],[-5,5],[3,12],[15,15],[119,13],[129,10],[139,0],[145,-36],[164,-159]],pad);
 box(0,87,-96,1238,139,133,black);
 for(const s of [-1,1])box(s*610,175,-101,33,186,49,trim);
 for(const s of [-1,1]){
   box(s*601,78,-31,37,125,23,trim);
   box(s*295,138,0,546,9,18,black);
   box(s*302,144,-4,550,3,15,edge);
   box(s*343,1,-98,286,4,25,black);
   for(const d of [-105,-97,-90])box(s*343,-2,d,275,3,3,edge);
   const x=553*s,y=77;
   for(const [d,r,t,k] of [[-2,48,14,black],[12,44,4,steel],[16,42,2,al],[18,39,3,trim],[21,34,2,black]])disc(x,y,d,r,t,k,28);
   for(let j=-2;j<=2;j++)box(x+12*j,y,26,3,Math.sqrt(32**2-(j*12)**2)*2,7,edge);
   box(x,y,30,60,4,4,steel);box(x,y,33,12,18,5,trim);
 }
 const X=xd*1000;
 const brow=[[-178,122,5,.75],[-177,68,9,.96],[-159,20,14,1],[-147,3,19,1],[-122,-5,22,1],[-83,-7,24,1],[75,-7,24,1],[124,-4,21,1],[146,4,18,1],[159,18,14,1],[175,68,9,.96],[178,122,5,.75]];
 loft(brow.map(([x,...p])=>[X+x,...p]),[[-4,-75],[-11,-23],[-9,9],[-4,24],[2,29],[9,28],[13,18],[14,1]],trim);
 box(X,65,18,324,115,13,black);
 box(X,120,26,352,8,23,trim);box(X,124,27,339,2,22,edge);
 for(const s of [-1,1]){fix(X+152*s,107,26);fix(X+140*s,22,26)}
 for(const [j,k,u] of [[-1.5,red,0],[-.5,[.007,.47,.065],2],[.5,blue,3],[1.5,[.8,.21,.004],4]]){
   const x=X+23*j;disc(x,37,24,9,5,steel);disc(x,37,29,7.7,2,black);
   b.glow=[...k,u||6];disc(x,37,31,6.5,3,k.map(c=>c*.28));b.glow=null;
   label(x,50,25,21,7,[19,18,17,16][j+1.5]);
 }
 disc(X,14,24,11,6,steel);b.glow=[1,.024,.008,7];disc(X,14,30,9,4,[.202,.002,.001]);b.glow=null;
 // Rectangular heater controls and passenger crash pad with moulded seam.
 box(32,73,18,217,69,13,black);box(32,73,26,208,59,7,edge);box(32,73,31,192,53,6,trim);
 for(const s of [-1,1]){
   const y=73+s*13;
   box(32,y,35,144,7,3,black);
   for(let i=-5;i<=5;i++)box(32+i*13,y-7,35,1.4,3,2,i>1?red:i<-1?blue:al);
   box(32+s*43,y,43,6,4,21,al);box(32+s*43,y,55,24,12,14,black);box(32+s*43,y,63,21,2,3,al);
   label(s<0?116:-53,y,34.5,20,9,s<0?20:21);
 }
 box(-291,78,15,392,95,6,trim);box(-291,79,19,383,87,5,pad);
 disc(-458,70,22,12,3,edge);disc(-458,70,25,8,3,steel);box(-458,70,29,2,9,1,black);
 // Two rows of toggle switches. Guarded master, horn, cut-off and two auxiliary clocks.
 box(-195,211,-23,790,119,40,trim);box(-195,211,-4,782,107,9,black);
 const sw=(x,y,i)=>{
   disc(x,y,1,9,5,steel,6);disc(x,y,6,6,5,black);
   const up=i===3||i===5?1:-1;
   line([x,y,11],[x,y+up*9,29],2.6,al);
   line([x,y+up*7,26],[x,y+up*10,33],3.6,steel);
   label(x,y+17,1,34,9,i);
 };
 for(let i=0;i<7;i++)sw(99-34*i,177,i);
 for(const [x,i] of [[119,9],[29,7],[-12,11]])sw(x,226,i);
 disc(154,179,1,18,6,steel);disc(154,179,7,15,7,red);disc(154,179,14,12,6,red);
 label(154,203,1,41,10,8);
 disc(72,227,1,14,8,steel);box(72,227,18,21,33,23,red);
 disc(-82,228,1,22,6,red,24);disc(-82,228,7,17,2,white,24);label(-82,228,10,21,23,10);
 disc(-117,231,1,11,9,steel);line([-117,231,10],[-117,231,30],5,red);
 box(-117,231,32,41,9,9,red);
 for(const x of [186,-133,-266,-578])for(const y of [164,257])fix(x,y,1);
 // Intercom, trip meter, fuse carriers and breakers underneath.
 box(-343,200,7,142,75,18,pad);box(-343,200,17,134,66,6,trim);
 label(-327,183,21,85,14,14);
 for(const x of [-300,-335]){disc(x,212,20,12,9,black);box(x,205,30,2,8,2,al)}
 for(const x of [-370,-390]){disc(x,213,20,7,7,steel);disc(x,213,27,5,2,black);label(x,195,21,18,8,22)}
 box(-492,198,10,135,78,28,edge);box(-492,198,26,127,70,6,trim);
 box(-480,195,30,94,42,6,black);
 b.begin('trip',back,false);
 b.dial=p=>[.5+(-480-p[0]*1000)/84,.5+((p[1]-top)*1000+195)/30,15,0];
 b.quad(P(-438,180,34),P(-522,180,34),P(-522,210,34),P(-438,210,34),white);b.end();b.dial=null;
 label(-480,222,30,59,10,13);
 for(const y of [178,198,218])box(-541,y,33,15,13,9,al);
 for(const x of [-353,-491]){
   box(x,253,9,125,31,16,steel);
   for(let j=0;j<8;j++){
     const u=x+51-j*14.5;
     box(u,253,21,12,26,11,x===-491?red:[red,yellow,blue,white][j%4]);
     for(const y of [245,261])box(u,y,28,6,3,3,al);
   }
 }
 box(-493,293,-16,145,48,33,trim);
 for(let j=0;j<6;j++){const x=-441-j*21;disc(x,291,1,8,9,steel);disc(x,291,10,6,6,black)}
 for(const x of [-496,-540]){disc(x,311,2,11,6,al);disc(x,311,8,9,5,black)}
 // Exposed quick-release column and stalk.
 const S=(x,y,d)=>xf([x*.001,y*.001,d*.001]);
 for(const [a,h,r,k] of [[95,102,30,steel],[102,174,29,[.015,.06,.147]],[174,182,31,blue],[182,206,22,al],[206,219,28,steel],[219,265,24,trim],[265,283,26,steel]])
   ckCyl(b,S(0,0,a),S(0,0,h),r*.001,k,18,true);
 ckCyl(b,S(0,0,280),[xd,.447,.767],.014,steel,9,true);
 ckBox(b,S(0,0,234),[.071,.046,.053],steel,[.394,0,0]);
 ckCyl(b,S(28,1,235),S(151,23,194),.005,black,8,true);
 ckBox(b,S(164,26,189),[.045,.023,.023],trim,[.394,.32,0]);
 for(const f of [-6,0,6])ckBox(b,S(164+f,26,176),[.002,.009,.002],al,[.394,.32,0]);
 const enamel=[.346,.382,.388],shade=[.186,.218,.227];
 // Returned sheet metal over the front gearbox cover and the toe boards.
 const sections=[[.408,.12,.366],[.498,.147,.397],[.555,.175,.49],[.581,.177,.504],[.741,.177,.504]];
 let row;
 b.begin('tunnel',null,false,true);
 for(const [Z,w,h] of sections){
   const q=[[-w,.244],[-w,h-.027],[-w+.014,h-.007],[-w+.029,h],[w-.029,h],[w-.014,h-.007],[w,h-.027],[w,.244]].map(([x,y])=>[x,y,Z]);
   if(row)for(let i=1;i<q.length;i++)b.quad(row[i-1],q[i-1],q[i],row[i],i===1||i===7?shade:enamel);
   row=q;
 }
 b.end();
 // Drilled left foot support and the gussets between A-posts and the front cage legs.
 for(const s of [-1,1]){
   ckBox(b,[s*.61,.432,.674],[.086,.325,.018],steel);
   for(let j=0;j<4;j++){
     const at=d=>[s*.606,.318+j*.079,d];
     ckCyl(b,at(.666),at(.661),.025,al,14,true);
     ckCyl(b,at(.661),at(.659),.021,black,14,true);
   }
   ckBox(b,[s*.35,floor+.005,.056],[.654,.008,1.12],enamel);
   ckBox(b,[s*.35,.467,.747],[.664,.472,.018],shade);
   for(const v of [.216,.34,.463,.587])ckBox(b,[s*v,.242,.08],[.023,.008,1.02],shade);
   ckBox(b,[s*.384,.249,.516],[.383,.01,.338],pad);
   ckBox(b,[s*.35,.293,-.052],[.446,.105,.038],al);
 }
 ckBox(b,[-.399,.351,.598],[.353,.017,.275],trim,[-.53,0,0]);
 for(let j=0;j<7;j++)ckBox(b,[-.4+j*.043-.129,.36,.598],[.008,.007,.26],edge,[-.53,0,0]);
 // The pedal housing stands off the firewall. The column ends on its upper face.
 ckBox(b,[.362,.611,.728],[.379,.064,.074],trim);
 for(const p of R.pedals)ckCyl(b,[p.hinge[0]-.018,.63,.717],[p.hinge[0]+.018,.63,.717],.021,steel,9,true);
 for(const s of [-1,1])ckBox(b,[s*.17,.44,.664],[.014,.11,.187],shade);
 const M=R.leverBase;
 ckBox(b,[0,.294,.14],[.249,.127,1.112],enamel);
 ckBox(b,[0,.349,.14],[.21,.04,1.111],enamel);
 ckBox(b,[M[0],.389,M[2]],[.186,.052,.195],trim);
 for(const s of [-1,1])for(const t of [-1,1]){
   const p=[M[0]+s*.081,.414,M[2]+t*.084];
   ckCyl(b,p,[p[0],.419,p[2]],.006,al,6,true);
 }
 for(let j=0;j<5;j++){
   const x=-.107+j*.009;
   for(const [a,c] of [[[-.17,.375],[.405,.374]],[[.405,.374],[.498,.412]],[[.498,.412],[.555,.507]],[[.555,.507],[.632,.564]]])ckCyl(b,[x,a[1],a[0]],[x,c[1],c[0]],.004,black,6,true);
 }
 ckCyl(b,[-.062,.411,.46],[.068,.411,.46],.011,blue,10,true);
 for(const x of [-.062,.068])ckCyl(b,[x,.38,.46],[x,.421,.46],.023,blue,12,true);
 // Floor-mounted extinguisher with separate bands, handle and hose.
 const bottle=(x,u,r,k)=>ckCyl(b,[x,.301,.355],[u,.301,.355],r,k,16,true);
 ckBox(b,[-.34,.248,.355],[.311,.018,.114],steel);
 bottle(-.499,-.18,.055,red);bottle(-.435,-.249,.0558,[.45,.456,.451]);
 for(let j=0;j<11;j++){
   const x=-.412+j*.014;
   ckBox(b,[x,.3563,.355],[j===1?.007:.003,.0016,j%3===0?.019:.027],j===1?red:trim);
 }
 for(const x of [-.46,-.227])bottle(x,x+.018,.057,steel);
 bottle(-.505,-.499,.045,red);bottle(-.18,-.163,.039,red);bottle(-.163,-.141,.013,al);
 ckBox(b,[-.163,.33,.355],[.044,.013,.014],red,[0,0,-.45]);
 ckCyl(b,[-.15,.299,.355],[-.152,.248,.453],.005,black,7,true);
 for(const x of [-.587,-.511,-.434]){
   ckCyl(b,[x,.574,.565],[x,.519,.6],.004,black,6,true);
   ckCyl(b,[x,.519,.6],[x,.489,.733],.004,black,6,true);
 }
 b.tag=old;
}
function piCard180(b,s){
 const vinyl=[.019,.021,.026],dark=[.009,.011,.013],alloy=[.259,.287,.29],edge=[.043,.047,.056];
 const p=(x,y,z)=>[s*x*.001,y*.001,z*.001],box=(x,y,z,w,h,d,k)=>ckBox(b,p(x,y,z),[w/1000,h/1000,d/1000],k);
 const pin=(x,y,z,r,d,k)=>ckCyl(b,p(x,y,z),p(x-d,y,z),r*.001,k,10,true);
 box(719,585,124,12,479,996,vinyl);box(713,814,124,17,29,995,dark);
 box(711,724,121,6,119,953,dark);box(707,724,121,3,107,940,vinyl);
 for(const y of [394,439,483,527,571,615,658])box(711,y,124,6,4,970,edge);
 for(const z of [-288,-168,-48,72,192,312,432,552])box(704,724,z,4,101,3,edge);
 box(702,734,231,9,56,124,dark);box(694,727,231,10,15,86,alloy);
 for(const z of [-102,109]){pin(713,612,z,17,11,dark);pin(702,612,z,7,4,alloy)}
 const path=[[702,612,-102],[671,607,-69],[663,596,45],[683,604,84],[702,612,109]];
 for(let j=1;j<path.length;j++)ckCyl(b,p(...path[j-1]),p(...path[j]),.012,dark,8,true);
 pin(713,584,395,24,19,dark);pin(694,584,395,15,4,alloy);
 ckCyl(b,p(689,584,395),p(683,543,469),.009,alloy,7,true);pin(685,543,469,14,27,dark);
 for(const z of [-348,595])for(const y of [372,646,795])pin(713,y,z,4,4,alloy);
}
function piRear180(b){
 const grey=[.454,.466,.453],metal=[.615,.63,.615],dark=[.022,.025,.031];
 ckBox(b,[0,.536,-.635],[1.24,.595,.018],grey);
 ckBox(b,[0,.821,-1.018],[1.236,.017,.793],dark);
 for(const s of [-1,1]){
   ckBox(b,[s*.69,.568,-.515],[.027,.508,.23],dark);
   ckBox(b,[s*.682,.812,-.518],[.034,.034,.242],grey);
   for(const x of [.064,.24,.416,.579])ckBox(b,[s*x,.542,-.619],[.037,.479,.016],metal);
 }
}
function piCage180(b,I,N,F,at,tube,n,R){
 const dark=[.012,.014,.016],steel=[.167,.169,.177],al=[.423,.45,.477];
 const sleeve=(a,c,u,v,r,k)=>ckCyl(b,cv3.lerp(a,c,u),cv3.lerp(a,c,v),r,k,10,true);
 const bar=cv3.lerp(N.foot,N.top,.629);
 tube(at(bar,1),at(bar,-1),.019,I.cage,n);
 for(const s of [-1,1]){
   for(const p of [N.foot,N.aFoot]){
     const [x,y,z]=at(p,s);
     ckBox(b,[x,.242,z],[.087,.024,.091],steel);
     for(const v of [-1,1])ckCyl(b,[x+.032*v,.254,z+.027],[x+.032*v,.26,z+.027],.006,al,6,true);
     ckCyl(b,[x,.248,z],[x,.299,z],.027,I.cage,10,true);
   }
   const A=at(F[s].doorF,s),B=at(N.doorR,s);
   const near=at(F[s].aLow,s),far=at(cv3.lerp(N.foot,N.top,.047),s);
   const cross=cv3.lerp(A,B,.53);cross[0]+=.019*s;
   tube(near,cross,.02,I.cage,8);tube(cross,far,.02,I.cage,8);
   sleeve(near,cross,.063,.86,.024,dark);
   sleeve(A,B,.591,.941,.027,dark);
   for(const t of [.087,.127,.853,.894])sleeve(A,B,t,t+.01,t>.5?.028:.022,steel);
   tube(at(N.aFoot,s),at(N.foot,s),.017,I.cage,n);
   const stay=at(N.stay,s);
   ckBox(b,stay,[.091,.018,.083],steel);
   const upper=at(N.top,-s);
   tube(stay,upper,.016,I.cage,8);
   for(const t of [.09,.865])sleeve(stay,upper,t,t+.04,.02,steel);
   for(const v of [-1,1]){
     const x=(R.J.D.H[0]*s+.082*v);
     ckCyl(b,[x-.032,bar[1],bar[2]],[x+.032,bar[1],bar[2]],.022,dark,10,true);
     ckBox(b,[x,bar[1]+.013,bar[2]+.101],[.054,.005,.205],dark,[.063,0,0]);
     ckBox(b,[x,bar[1]+.013,bar[2]+.066],[.061,.009,.021],steel,[.07,0,0]);
   }
 }
}
// Three dished spokes. The edges and walls of the lightening holes rotate
// with the rim, as do the flush six fasteners and the open centre.
function piWheel180(g,W,wl,wd,bone,lo){
 const face=[.031,.032,.035],edge=[.012,.013,.015],steel=[.351,.367,.39],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k,cap=true)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.38})),n,cap,cap);
 for(const angle of [.094,Math.PI-.094,-Math.PI/2]){
   const co=Math.cos(angle),si=Math.sin(angle);
   const v=(x,y,d)=>g.v(wl((x*co-y*si)*.001,(x*si+y*co)*.001,z-.005-.00039*Math.max(0,x-36)+.004*d),d?edge:face,.47,bone);
   const rows=[[31,31,0],[48,24,0],[57,21,0]];
   for(const [x,r] of [[78,10.3],[116,7.8]]){
     const m=lo?4:8;
     for(let j=0;j<=m;j++){
       const a=j*Math.PI/m;
       rows.push([x-r*Math.cos(a),21-(x-57-r*Math.cos(a))*.072,j===0||j===m?0:r*Math.sin(a)]);
     }
   }
   rows.push([143,15,0],[160,19,0]);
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
 boss(0,0,[[0,.009],[-.003,.008]],6,steel);
 for(let j=0;j<6;j++){
   const a=j*Math.PI/3+Math.PI/6,x=.033*Math.cos(a),y=.033*Math.sin(a);
   boss(x,y,[[-.008,.005],[-.009,.0044]],8,steel);
   boss(x,y,[[-.009,.0026],[-.01,.0023]],6,edge);
 }
}
function piShift180(g,o,bi,L,lo){
 // The same three-pedal hardware and gaiter rig as the other H-pattern saloon.
 taShift176(g,o,bi,L,lo);
 const A=o.leverBase,B=o.leverTop,t=cv3.norm(cv3.sub(B,A)),X=cv3.norm(cv3.cross(t,[1,0,0])),Y=cv3.cross(t,X);
 g.loft([[-.039,.01],[-.032,.014],[-.027,.013]].map(([s,r])=>({c:cv3.madd(B,t,s),X,Y,rx:r,ry:r,k:[.268,.27,.285],rh:.4,w:[[bi.Lever,1]]})),12,false,false);
}
function piBucket180(h,t){
 return [[0,.164,.085],[.086,.154,.157],[.18,.145,.165],[.273,.151,.142],
 [h-.108,.158,.125],[h-.059,.187,.121],[h-.015,.212,.143],[h+.028,.21,.139],
 [h+.065,.181,.086],[h+.101,.12,.053],[t-.113,.11,.059],[t-.065,.106,.057],[t-.031,.096,.045],[t,.068,.04]];
}
function piSeat180(g,O,rows,o,sd,limit,outMax,steps,w,vSlot){
 if(g.lod)return;
 const welt=[.59,.595,.60],pad=[.022,.023,.031],dark=[.007,.008,.009];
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
     if(last)seam(last,p,.0024);last=p;
   }
   last=null;
   for(const [t,h,d] of steps){
     const p=[o.x+sd*s*((s>0?limit:.225)-.025),o.cushion+h-d+.001,o.back+.02+t*(o.front-o.back-.02)];
     if(last)seam(last,p,.0027);last=p;
   }
   const slot=(a,h)=>O(s*.081+a,vSlot+h,.015);
   const vs=[[-.039,-.027],[.039,-.027],[.047,-.017],[.047,.017],[.039,.027],[-.039,.027],[-.047,.017],[-.047,-.017]];
   for(let i=0;i<8;i++)seam(slot(...vs[i]),slot(...vs[(i+1)%8]),.004,dark);
 }
}
