// Service geometry uses the same engine coordinates, mounting faces,
// driven axles and accessories as the closed car. All distances in metres.
function casting169(m,S,B){
 const b=m.bay||{},id=S.id,Q=bay36Parts(m.design||{},S)||{},D=b.works110;
 const F=m.wheels[0].piv.position.z,R=m.wheels[2].piv.position.z;
 const gp=id==='ballista_v10',xe=id==='xebec_24v',truck=id==='caisson_6x6',tac=id==='limber_4x4';
 const E=b.engF||b.engR||(gp?{x0:-.242,x1:.242,y0:.125,top:.677,z0:R+.88,z1:R+.234}:null);
 if(!E)return;
 const e=E.e36||{},n=S.cyl,flat=Q.layout==='flat',vee=Q.layout==='vee',diesel=S.cls==='SP'&&!gp;
 const cross=D?D.cross:xe||E.axis169==='x',xc=D?D.xc:(E.x0+E.x1)/2,zc=(E.z0+E.z1)/2;
 const L=D?D.length:cross?E.x1-E.x0:E.z0-E.z1,H=E.top-E.y0,h=E.top;
 const ink=[.006,.008,.011],rub=[.018,.021,.027],carbon=[.034,.037,.043],iron=[.087,.097,.112],zinc=[.219,.242,.256],
  cast=[.317,.335,.34],alu=[.48,.5,.48],brass=[.448,.245,.054],hot=[.261,.13,.07],gold=[.652,.42,.105],
  blue=[.008,.062,.243],red=[.516,.026,.009],amber=[.85,.325,.004],titan=[.33,.255,.178],cream=[.67,.645,.498];
 const sides=[-1,1],Y=[0,1,0],X=[1,0,0],Z=[0,0,1],{add,sub,norm,madd,lerp}=cv3;
 const unit=k=>{B.unit='service169.'+k;B.tag=k};
 const box=(p,w,d,r)=>ckBox(B,p,w,d,r);
 const rod=(p,q,r,c,n=8,cap=true)=>{if(Math.hypot(...sub(q,p))>.00005)ckCyl(B,p,q,r,c,n,cap)};
 const cap=(p,r,l,k=alu,g=6,axis=Y)=>rod(p,madd(p,axis,l),r,k,g);
 const pipe=(pts,r,c,N=7)=>{for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i],v=norm(sub(b,a));rod(madd(a,v,-r*.32),madd(b,v,r*.32),r,c,N,false)}};
 const hose=(pts,r,k=rub,clamp=alu)=>{
   pipe(pts,r,k,9);
   for(let s of [pts,[...pts].reverse()]){
     const len=Math.hypot(...sub(s[1],s[0])),v=norm(sub(s[1],s[0]));
     if(len>r*.8)rod(madd(s[0],v,len*.31),madd(s[0],v,len*.31+Math.min(r*.63,.011)),r*1.14,clamp,10);
   }
 };
 // Continuous profile for rolled intake lips, hoses, gear flanges and
 // machined hubs. Each row gives station, radius and surface finish.
 function lathe(p,axis,row,N=12){
   const x=norm(cv3.cross(axis,Math.abs(axis[1])>.95?Z:Y)),y=cv3.cross(axis,x);
   const A=row.map(([d,r])=>Array.from({length:N},(_,i)=>cv3.at(p,x,y,axis,r*Math.cos(i*2*Math.PI/N),r*Math.sin(i*2*Math.PI/N),d)));
   B.begin('casting',null,true,true);
   for(let i=1;i<A.length;i++)for(let j=0;j<N;j++){const k=(j+1)%N;B.quad(A[i-1][j],A[i-1][k],A[i][k],A[i][j],row[i][2])}
   for(let i=1;i<N-1;i++){const a=A[A.length-1];B.tri(A[0][0],A[0][i+1],A[0][i],row[0][2]);B.tri(a[0],a[i],a[i+1],row[row.length-1][2])}
   B.end()
 }
 function throat(pt,axis,r,len){
   lathe(pt,axis,[[0,r*.79,iron],[.14*len,r*.81,zinc],[.19*len,r*.87,brass],[.29*len,r*.85,cast],[len*.72,r*.81,alu],[.94*len,r,cast],[len,r,alu],[len,r*.89,alu],[len*.85,r*.79,iron],[len*.47,r*.62,ink]],14);
 }
 function fan(x,y,z,r){
   const axis=[0,0,-1],p=[x,y,z];
   lathe(p,axis,[[-.005,r,iron],[.006,r,iron],[.009,r*.941,zinc],[.008,r*.903,rub],[.007,.01,ink]],24);
   for(let i=0;i<9;i++){const a=i*2*Math.PI/9;
     box([x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,z-.017],[r*.71,r*.147,.011],iron,[.32,0,a-.32]);}
   lathe(p,axis,[[.005,r*.29,iron],[.023,r*.28,zinc],[.026,r*.22,carbon],[.03,r*.095,alu]]);
   for(let a of [0,2.095,4.19])rod([x,y,z-.031],[x+Math.sin(a)*r,y+Math.cos(a)*r,z-.011],.005,carbon,5);
 }
 function turbo(at,axis,r){
   const u=norm(cv3.cross(axis,Y));
   lathe(at,axis,[[-.09,r*.62,hot],[-.068,r*.68,titan],[-.059,r*.98,hot],[-.034,r*1.04,hot],[-.016,r*.9,hot],[-.012,r*.64,iron],[.014,r*.63,iron],[.019,r*.93,alu],[.032,r*1.053,cast],[.055,r*1.04,cast],[.067,r*.79,alu],[.072,r*.56,zinc],[.086,r*.56,zinc],[.086,r*.44,ink]],16);
   for(let i=0;i<6;i++){let p=cv3.at(at,u,Y,axis,.88*r*Math.sin(i*1.0472),.88*r*Math.cos(i*1.0472),.055);cap(p,.005,.011,iron,6,axis)}
   hose([madd(at,Y,.023),madd(at,Y,r+.006),cv3.at(at,u,Y,axis,-.048,r+.021,-.033),cv3.at(at,u,Y,axis,-.091,.03,-.076)],.0047,iron,brass);
 }
 const at=(u,v,y)=>[xc+(cross?u:v),y,zc+(cross?v:u)],axis=cross?X:Z;
 const shape=(u,v,y,l,w,t,k)=>box(at(u,v,y),cross?[l,t,w]:[w,t,l],k);
 const fast=(p,r=.007,k=alu)=>{cap(p,r*1.39,.0029,iron,9);cap(madd(p,Y,.002),r,.006,k)};
 const c=E.mount169;
 // Port, carburettor and direct injection use separate rail, hook-up
 // and throttle geometry. Centres follow the actual bay36 valve positions.
 if(c&&!flat&&!vee&&!diesel&&Q.layout!=='rotary'){
   const {p0,du,dw,hw,a,f,t,port,yp}=c;
   const P=(u,w,y)=>cv3.at(p0,du,dw,Y,u,w,y),uu=j=>a+(j+.5)*port;
   const bx=(u,w,y,l,v,b,k)=>box(P(u,w,y),cross?[l,b,v]:[v,b,l],k);
   const hi=h-p0[1],hh=hi*.76/.9,len=L-.05,mid=(f+t)*.5,sg=Math.sign(t-f),feed=Q.feed;
   const cam=Q.cams==='twin',carb=feed==='carb',mech=feed==='mech',direct=feed==='direct',period=S.cls==='G4',itb=Q.itb&&Q.asp==='na';
   const colors={
    esker_kr:[blue,iron],corvid_f2:[iron,gold],quintel_20:[red,iron],sorrel_ve:[carbon,red],pavane_2s:[zinc,blue],torvo_20:[blue,alu],linnet_20v:[red,carbon],rhodon_kx:[red,alu],
    vireo_4t:[zinc,red],quintel_4t:[red,carbon],brenik_4t:[blue,zinc],katana_4t:[red,zinc],halvik_4t:[[.024,.183,.034],carbon],caspen_4t:[iron,red],pellam_4t:[blue,iron],
    avocet_16t:[carbon,[.036,.309,.052]],siskin_16t:[carbon,red],dunlin_16t:[zinc,red],jacana_16t:[carbon,blue],pipit_16t:[red,iron],ouzel_16t:[zinc,blue],
    lugger_18:[cast,blue],pinnace_20:[red,alu],tartane_16v:[carbon,zinc],shallop_22:[alu,red],carrack_24:[zinc,iron],felucca_14t:[carbon,red],barque_21t:[zinc,alu],yawl_20t:[red,carbon]};
   const [coat,trim]=colors[id]||[carbon,zinc];
   unit('cam housing');
   for(let k of cam?sides:[0]){
     const w=cam?k*.058:Q.cams==='single'?-.015:0,r=cam?.041:.063;
     bx(mid,w,hi-.012,len-.034,r*1.69,.03,coat);
     for(let j of [-1,1]){bx(mid,w+j*r*.82,hi-.011,len-.038,.005,.023,coat);
       rod(P(mid-(len-.041)/2,w+j*r*.6,hi-.003),P(mid+(len-.041)/2,w+j*r*.6,hi-.003),.008,coat,9)}
     if(!direct){
       for(let j=-1;j<=1;j++)bx(mid,w+j*.011,hi+.004,len*.62,.004,.0045,trim);
     }else{
       bx(mid,w,hi+.005,len*.68,.017,.004,trim);
       for(let j=-2;j<=2;j++)bx(mid+j*.022,w,hi+.007,.012,.021,.003,coat);
     }
     for(let j=0;j<=n;j++)fast(P(mid+(len-.069)*(j/n-.5),w+(k||1)*r*.63,hi+.003),.0051);
   }
   const fill=P(uu(0)-sg*.02,cam?-.058:-.015,hi);
   lathe(fill,Y,[[.001,.025,iron],[.01,.026,rub],[.016,.024,carbon],[.017,.015,iron]],12);
   box(madd(fill,Y,.017),[.025,.005,.007],period?alu:amber);
   for(let k of sides){
     bx(mid,k*(hw-.003),hh-.006,len-.016,.012,.011,iron);
     for(let i=0;i<n+1;i++){const u=mid+(len-.041)*(i/n-.5);bx(u,k*(hw+.001),hh-.046,.011,.009,.082,cast)}
   }
   unit('loom');
   const railY=hi-(period?.04:.01),ww=cam?0:.063,plugY=period?hh+.044:hh+.061;
   if(!period)rod(P(uu(0)-.027,ww,plugY),P(uu(n-1)+.025,ww,plugY),.008,carbon);
   for(let j=0;j<n;j++){
     const u=uu(j);
     if(!period){
       bx(u,ww,plugY,.037,.033,.016,rub);bx(u,ww-.012,plugY+.006,.025,.009,.01,iron);
       bx(u,ww+.006,plugY+.009,.013,.011,.004,direct?amber:alu);
       pipe([P(u-.012,ww,plugY),P(u-.024,ww+.003,plugY+.008),P(u-.035,ww,plugY)],.0038,direct?rub:red);
     }else{
       rod(P(u,ww,hh+.015),P(u,ww,plugY),.011,carbon,8);
       pipe([P(u,ww,plugY),P(u,.045,hi+.011),P(f+sg*.035,.053+.009*j,hi-.004),P(f-sg*.028,.054,hh+.01)],.0038,trim,6);
     }
   }
   unit(carb?'float bowls':direct?'high pressure injection':'injection');
   const wR=-hw-.031,yr=Math.min(hi-.024,hh+.043), yI=hh-.045;
   rod(P(uu(0)-.035,wR,yr),P(uu(n-1)+.035,wR,yr),carb?.005:.012,carb?brass:direct?alu:zinc,10);
   for(let j=0;j<n;j++){
     const u=uu(j),v=carb?uu(j-j%2)+port*.5:u;
     if(!carb||j%2===0){
       cap(P(v,wR,yI+.022),carb?.017:.009,yr-yI-.021,carb?cast:carbon,8);
       cap(P(v,wR,yr-.012),.011,.018,brass,6);
       if(direct||mech)pipe([P(v,wR,yr+.004),P(v-.015,-hw-.03,yr+.024),P(v-.024,-hw+.003,yr+.02),P(v-.024,-hw+.015,hh)],.0035,alu);
       else if(!carb)bx(v,wR-.012,yr-.014,.018,.024,.015,trim);
     }
     if(itb&&Q.filter!=='box'){
       const pos=carb?v+(j%2?.03:-.03):u;
       const P1=P(pos,-hw-Math.min(.07,c.inS*.59),yI+(carb?.012:.023));
       throat(P1,dw.map(x=>-x),.034,Math.min(.066,c.inS*.51+.013));
     }
   }
   const u=f+sg*.066;
   if(direct){const a=P(u,-hw-.077,hh-.009);
     lathe(a,Y,[[-.046,.032,iron],[.006,.034,cast],[.013,.024,alu],[.037,.022,iron],[.044,.018,rub]]);
     pipe([madd(a,Y,.032),P(u,wR-.034,yr),P(u,wR,yr)],.006,alu)
   }
   hose([P(f+sg*.024,wR,yr),P(f-sg*.035,wR-.011,yr-.022),P(f-sg*.047,wR,hh-.051),P(f-sg*.024,-.095,hh-.108)],.007,rub,red);
   unit('inlet hardware');
   // Side-entry plenum, injector sockets and the flying end's hose.
   if(!itb&&Q.asp!=='sc'&&Q.asp!=='twin'){
     const w=-hw-Math.min(c.inS-.05,.09),r=Math.min(.048,(c.inS-.02)*.5+.01),y=hh-.015;
     rod(P(mid-len*.453,w,y),P(mid+len*.453,w,y),r+.003,iron,14);
     for(let j=0;j<n;j++){
       let u=uu(j);
       rod(P(u-.008,w,y),P(u+.008,w,y),r+.006,zinc,12);
       pipe([P(u,-hw,hh-.085),P(u,w+.018,hh-.083),P(u,w,hh-.031)],.019,zinc,9);
       cap(P(u,w,y+r-.004),.005,.012,brass);
     }
     for(let k of sides)rod(P(mid+k*len*.44,w,y),P(mid+k*len*.47,w,y),r+.008,alu,14);
     bx(mid,w-r-.005,y,len*.62,.008,.029,carbon);
     for(let j of [-1,1])bx(mid,w-r-.009,y+j*.007,len*.52,.003,.002,alu);
   }
   // Lugs, water gallery, filter canister and cast-in ribs below the rail.
   const yf=hi*.45;
   for(let j=0;j<=n;j++){
     const u=mid+len*.87*(j/n-.5);
     bx(u,-.132,yf,.011,.01,hi*.3,zinc);
     rod(P(u,-.127,yf+.054),P(u,-.143,yf+.054),.008,iron,6)
   }
   bx(mid,-.136,yf-.044,len*.93,.014,.015,zinc);
   const foot=P(t-sg*.138,-.128,yf-.027),outward=dw.map(x=>-x);
   lathe(foot,outward,[[0,.038,iron],[.016,.047,zinc],[.021,.045,alu],[.027,.044,carbon],[.078,.044,carbon],[.084,.039,iron]],12);
   hose([P(f+sg*.048,-.124,yf),P(f+sg*.048,-.151,yf),P(mid,-.168,yf-.009),P(t-sg*.138,-.166,yf)],.011,iron);
   unit('timing case');
   const end=du.map(x=>x*sg);
   for(const w of cam?sides:[0]){
     const a=P(t+sg*.034,w*.054,hh-.027);
     lathe(a,end,[[-.007,.054,carbon],[.004,.055,carbon],[.009,.049,iron],[.009,.041,zinc],[.007,.023,rub],[.013,.015,cast]],16);
     for(let i=0;i<6;i++)cap(add(a,add(dw.map(x=>x*.032*Math.sin(i*1.0472)),[0,.032*Math.cos(i*1.0472),0])),.005,.012,carbon,7,end);
   }
   const crY=hi*.13/.9+.07,aw=-(.13+Math.min(.065,c.inS-.02)),ay=hi*.33/.9;
   for(const [w,y,r] of [[0,crY,.062],[aw,ay,.029]]){
     const start=P(t+sg*(w?.014:.046),w,y);
     lathe(start,end,[[-.009,r,iron],[.011,r+.001,iron],[.016,r*.82,zinc],[.017,r*.57,carbon],[.021,r*.27,alu]],14);
     cap(madd(start,end,.019),.009,.006,iron,6,end);
   }
   for(let j=-2;j<=2;j++){
     const u=t-sg*(.05+.017*j);rod(P(u,aw,ay),P(u+.006,aw,ay),.053,zinc,12);
   }
   if(c.turbos)for(let t of c.turbos){
     unit('turbocharger');turbo(t.p,t.axis,t.r);
     hose([madd(t.p,Y,.033),madd(t.p,Y,t.r+.017),P(mid,hw+.035,hh+.034),P(mid,hw,hh)],.005,iron,brass)
   }
   unit('breather');
   hose([P(t-sg*.072,.056,hi-.013),P(t-sg*.072,.098,hi+.006),P(t-sg*.079,.138,hi-.023),P(t-sg*.134,.151,hh-.067)],.011,rub,alu);
 }
 // Works cars keep the earlier induction, charge coolers and exhaust
 // paths. Reference their actual cam, throttle and compressor axes.
 if(D&&!flat&&!vee){
   const ga=D.ga113,audi=D.name==='s1',maxi=D.name==='maxi',water=ga&&['water','top'].includes(D.ic);
   const top=ga?h-(water?.114:.012):E.y0+H*.842;
   const u=j=>(j-.5*(n-1))*L*(ga?.205:.86/n),k=D.name==='s4'?-1:1;
   unit('cam fasteners');
   for(let s of maxi?[0]:sides){
     const v=(s*(ga?.071:.058)-(audi?.079:0))*k,hi=top+(audi?.057*H*s:0);
     const edge=v+(s||1)*.034*k;
     for(let i=0;i<=n;i++)fast(at((i/n-.5)*L*.86,edge,hi+(audi?.014*s:0)-.001),.0059);
     if(ga)for(let l of sides)shape(0,v+l*.049,hi-.018,L*.988,.007,.019,iron);
     shape(0,v,hi-.064,L*.98,.111,.006,rub);
   }
   unit('injection');
   const v=ga?-D.side*.156:.15*k,ty=ga?top-.046:E.y0+H*.721;
   for(let i=0;i<n;i++){
     const z=u(i);
     cap(at(z,v,ty-.039),.013,.052,iron,8);cap(at(z,v,ty+.01),.009,.012,brass);
     pipe([at(z,v,ty+.019),at(z-.013,v*.88,ty+.033),at(z-.027,v*.66,ty+.028),at(z-.032,v*.61,ty-.028)],.004,ga?rub:alu);
     if(!ga)cap(at(z,audi?-.079:0,top-.042),.012,.043,iron);
   }
   rod(at(u(0)-.015,v,ty+.006),at(u(n-1)+.024,v,ty+.006),.009,ga?zinc:brass);
   hose([at(u(0)-.015,v,ty+.006),at(-L*.54,v,ty-.014),at(-L*.55,v*.89,ty-.118),at(-L*.48,v*.61,ty-.14)],.007,rub,red);
   if(D.charge==='turbo'||D.charge==='twin'){
     unit('compressor');
     if(ga)turbo(at(D.name==='yb'?.061:.023,D.side*(cross?.31:.316),top-.171),X,.086);
     else{
       const T=snail111(D,(u,v,t)=>at(u,v*k,E.y0+t*H));
       for(let i=0;i<7;i++)rod(T(.069,.073*Math.cos(i*.8976),.073*Math.sin(i*.8976)),T(.086,.073*Math.cos(i*.8976),.073*Math.sin(i*.8976)),.005,iron,6);
       hose([T(.006,0,.025),T(0,0,.114),T(.072,.069,.14),T(.079,.168,.097)],.006,iron,brass);
     }
   }
   if(ga&&water){
     unit('cooler end tank');
     for(let s of sides){shape(s*.144,-.036,top+.106,.031,.202,.007,cast);
       for(let v of [-.126,.054])fast(at(s*.144,v,top+.108),.005)}
   }
 }
 if(flat||id==='bantam_6x'){
   const air=id==='tasman_6r'||id==='ketch_30',mid=id==='bantam_6x';
   unit('bank injection');
   for(let s of sides){
     const y=mid?E.y0+H*.756:air?h-.111:E.y0+(D?.185:.17),v=s*(mid?.151:air?.218:.233),rail=v-s*.046;
     rod(at(-L*.39,rail,y),at(L*.39,rail,y),.009,brass,10);
     for(let j=0;j<n/2;j++){
       const u=(j-(n/2-1)/2)*L*(n===6?.264:.38);
       if(!D&&air)throat(at(u,v,y-.083),Y,.042,.164);
       cap(at(u,rail,y-.018),.009,.037,zinc);
       pipe([at(u,rail,y+.014),at(u+.021,v,y+.03),at(u+.03,v+.053*s,y+.009),at(u+.018,v+.063*s,y-.079)],.0048,mid?red:rub);
       const a=at(u,(mid?.259:.318)*s,mid?h-.145:air?E.y0+.143:E.y0+.113);
       hose([a,add(a,[s*.037,0,0]),add(a,[s*.044,.046,.022]),at(-L*.3,.236*s,y-.006)],.006,air?red:carbon,iron)
     }
     for(let j=-2;j<=2;j++)shape(j*L*.157,s*(mid?.249:.334),mid?h-.149:E.y0+.126,.008,.045,mid?.128:.152,zinc);
     if(!D&&!air){
       unit('inlet runners');
       for(let j of [-1,1])hose([at(j*.094,s*.218,E.y0+.136),at(j*.094,s*.166,h-.024),at(j*.077,s*.087,h+.014),at(j*.069,0,h-.019)],.024,id==='acrobat_4t'?red:cast,iron)
     }
   }
   if(!D&&air){unit('cooling fan');fan(0,h-.073,E.z1-.003,.117);
     hose([[0,h-.073,E.z1-.029],[.061,h-.128,E.z1-.03],[.038,E.y0+.102,E.z1-.034],[0,E.y0+.089,E.z1]],.008,carbon)}
   if(D?.ga113||!air&&!mid){
     unit('boost control');
     if(D)turbo([-.36,.51,F-.061],X,.087);
     else if(e.cOut)turbo(add(e.cOut[0][0],[0,-.06,0]),X,.06);
   }
 }
 if(xe){
   unit('auxiliary drive');
   for(let [x,y,z,r] of [[-.395,.457,R-.001,.039],[-.29,.369,R+.134,.033]]){
     cap([x,y,z],r*.79,.008,iron,12,[-1,0,0]);cap([x-.008,y,z],.012,.009,brass,6,[-1,0,0]);
     for(let j=0;j<6;j++)cap([x-.009,y+.02*Math.cos(j*1.047),z+.02*Math.sin(j*1.047)],.004,.003,rub,6,[-1,0,0]);
   }
   unit('carburettor balance');
   for(let s of sides)for(let j=-1;j<=1;j++){
     const x=-.038+j*.124,z=R+.134+s*.086;
     for(let u of [-.042,.042])fast([x+u,.696,z],.004);
     cap([x,.693,z],.007,.015,brass);cap([x,.706,z],.005,.004,zinc);
   }
 }
 if((vee||tac||gp)&&!xe&&id!=='bantam_6x'){
   unit('bank covers');
   if(gp){box([0,.268,zc],[.271,.259,.625],iron);box([0,.152,zc],[.228,.076,.624],zinc);
     for(let j=-4;j<5;j++)box([0,.179,zc+j*.065],[.253,.095,.012],iron)}
   const narrow=id==='polacca_v4';
   for(let s of sides){
     const x=s*(gp?.144:tac?.184:.23),y=gp?.448:tac?h-.076:h-.031,ang=s*(gp?-.628:-.5),l=L-.066;
     const A=(u,w,v)=>[x+w*Math.cos(ang)-v*Math.sin(ang),y+v*Math.cos(ang)+w*Math.sin(ang),zc+u];
     if(gp)box(A(0,0,-.09),[.155,.211,l+.02],zinc,[0,0,ang]);
     box(A(0,0,0),[gp?.157:.129,.058,l],gp?carbon:tac?iron:zinc,[0,0,ang]);
     for(let k of sides)for(let r of [-1,0,1])box(A(0,k*.044+r*.009,.031),[.004,.006,l*.84],gp?alu:iron,[0,0,ang]);
     const cnt=n/2,span=(l-.043)/cnt;
     rod(A(-l*.46,-s*.067,.019),A(l*.46,-s*.067,.019),.009,brass);
     for(let j=0;j<cnt;j++){
       const u=(j-.5*(cnt-1))*span;
       cap(A(u,0,.024),.013,.02,carbon,8,[-Math.sin(ang),Math.cos(ang),0]);
       pipe([A(u,0,.041),A(u-.019,-s*.035,.049),A(u,-s*.069,.033),A(u,-s*.068,-.004)],.0043,tac?alu:rub);
       if(gp){
         const u0=zc+u;
         const a=[s*.049,.478,u0];rod([s*.12,.403,u0],a,.027,zinc);throat(a,Y,.046,.129);
         pipe([A(u,.05*s,-.058),[s*.261,.343,u0],[s*(.288+.018*j),.231+.019*j,u0-.057],[s*.295,.248,zc-.321],[s*.218,.348,R+.145]],.018,titan,10);
       }
       if(narrow){
         const z=zc+(j-.5)*.126+s*.025;
         pipe([[s*.115,h-.131,z],[.072,h-.049,z],[.14,h+.005,z],[.19,h+.004,z]],.019,cast);
       }
     }
     if(gp){
       unit('sidepod');const a=[s*.398,.317,zc+.142];
       box(a,[.043,.3,.399],iron,[0,0,-s*.24]);
       for(let j=-8;j<=8;j++)box(add(a,[s*.021,0,j*.022]),[.011,.293,.006],zinc,[0,0,-s*.24]);
       for(let t of sides)hose([add(a,[0,.092*t,.17]),[s*.305,.32+.098*t,zc+.347],[s*.132,.261+.085*t,zc+.293]],.018,rub);
       rod([s*.218,.348,R+.146],[s*.203,.387,R-.177],.042,iron,12);
       cap([s*.203,.387,R-.18],.035,.006,ink,12,[0,0,-1]);unit('bank covers');
     }
   }
   if(tac)turbo([0,h-.126,zc-.13],Z,.074);
   if(id==='galliot_v8'){
     unit('air cleaner');
     lathe([0,h-.118,zc],Y,[[0,.114,rub],[.037,.169,iron],[.054,.17,carbon],[.065,.161,zinc],[.068,.117,iron],[.083,.109,zinc]],20);
     fast([0,h-.036,zc],.008,brass)
   }
   if(narrow)for(let i=-1;i<=1;i++)shape(i*.107,0,h-.026,.009,.266,.011,cast);
 }
 if(diesel&&!tac){
   unit('diesel injection');
   const w=truck?-.183:-.167,y=h-.109,span=(L-.152)/n;
   if(truck)box([w,y-.065,zc],[.098,.129,.366],zinc);
   rod([w,y,zc-L*.39],[w,y,zc+L*.39],.014,iron,10);
   for(let j=0;j<n;j++){
     const z=zc+(j-(n-1)/2)*span,zp=zc+(j-(n-1)/2)*(truck?.053:span);
     cap([w,y-.01,zp],.012,.052,brass);
     pipe([[w,y+.041,zp],[w+.031,h+.006,zp],[w+.084,h+.012,z],[w+.115,h-.006,z],[w+.122,h-.058,z]],.005,alu);
     fast([.053,h,z],.006);box([.112,h-.19,z],[.023,.144,.016],zinc)
   }
   if(!truck)turbo([-.245,E.y0+.45*H,zc+L*.25],Z,.079);
   else{lathe([.247,y-.24,zc-.211],Y,[[0,.075,iron],[.019,.101,zinc],[.164,.096,carbon],[.181,.106,iron],[.193,.086,zinc]]);
     hose([[.247,y-.056,zc-.211],[.247,y+.012,zc-.177],[.161,y+.012,zc-.129],[.147,y-.024,zc-.115]],.031)}
 }
 // Gearcase and final drives. A live axle carries its own diff (see
 // corners169). The RS200 transmission is on the opposite axle.
 let g=E.gb;
 unit('transmission');
 if(!g&&(gp||truck||tac||b.epos==='rear')){
   const fore=b.epos==='rear',end=fore?R+.356:gp?R-.229:E.z1-.35,face=fore?E.z0:E.z1;
   const y=truck?1.14:tac?.67:gp?.311:.28;
   g={x0:-.12,x1:.12,top:y+.118,y0:y-.118,z0:Math.max(end,face),z1:Math.min(end,face),along:true};
   const a=[truck?.02:0,y,face],v=[0,0,fore?1:-1],l=Math.abs(end-face);
   lathe(a,v,[[0,.148,zinc],[.021,.148,cast],[.09,.119,zinc],[l*.66,.11,iron],[l-.037,.091,iron],[l,.067,cast]],12);
   if(gp){box([0,.319,R],[.288,.191,.263],iron);rod([-.143,.31,R],[.143,.31,R],.102,zinc,12)}
   if(truck||tac){rod([0,y,face],[0,E.y0+.116,face+.077],.13,iron,12)}
 }
 if(g){
   const sideways=xe||(!g.along&&cross),axis=sideways?X:Z;
   const y=xe?.344:D?D.y:(g.top+g.y0)*.5,cz=xe?R+.147:D&&sideways?D.zc:(g.z0+g.z1)*.5,cx=xe?.276:(g.x0+g.x1)*.5;
   const l=xe?.18:sideways?g.x1-g.x0:g.z0-g.z1,r=xe?.127:D?.102:(g.top-g.y0)*.5;
   const A=(u,v,t)=>[cx+(sideways?u:v),y+t,cz+(sideways?v:u)];
   const block=(u,v,t,len,w,H,k)=>box(A(u,v,t),sideways?[len,H,w]:[w,H,len],k);
   const castCase=!D&&!xe&&E.gb;
   if(castCase){
     for(let i=-2;i<=2;i++){
       const u=l*.166*i;block(u,0,r+.002,.011,.298,.014,cast);
       for(let s of sides)block(u,.151*s,0,.011,.014,r*1.93,zinc);
     }
     block(0,0,r+.004,l*.97,.072,.017,iron);
     for(let i of sides)block(0,i*.105,r+.004,l*.945,.013,.014,alu);
   }else if(!xe)for(let j=-2;j<=2;j++)rod(A(j*l*.155-.005,0,0),A(j*l*.155+.005,0,0),r+.009,zinc,12);
   // Clutch slave, bleeder and selector base on the upper face.
   if(!xe){
     rod(A(-l*.3,.028,r+.014),A(l*.26,.028,r+.014),.023,cast,10);
     rod(A(-l*.35,.028,r+.014),A(-l*.19,.028,r+.014),.019,carbon,9);
     fast(A(.16*l,.028,r+.033),.008,brass);
     hose([A(-.29*l,.028,r+.024),A(-.4*l,.059,r+.037),A(-.39*l,.124,r+.016),A(-.26*l,.129,r-.059)],.005);
   }
   const dir=sideways||b.epos==='rear'||D?.name==='rs200'?1:-1,tip=A(l*.5*dir,0,0),v=axis.map(q=>q*dir);
   const rr=Math.min(.103,r*.94);
   lathe(tip,v,[[-.013,rr,zinc],[.006,rr,cast],[.01,rr*.78,iron],[.015,rr*.53,zinc],[.02,rr*.47,iron]],14);
   for(let i=0;i<8;i++)cap(A(l*.5*dir,rr*.855*Math.cos(i*.7854),rr*.855*Math.sin(i*.7854)),.007,.014,alu,6,v)
 }
 unit('final drive');
 const drive=b.drive||(tac?{f:{x:.2,y:.44,z:F},r:{x:.2,y:.44,z:R}}:{});
 for(let [k,j]of Object.entries(drive)){
   if(tac)rod([-j.x,j.y,j.z],[j.x,j.y,j.z],.108,iron,12);
   for(const s of sides){
     const v=[s,0,0],a=[s*j.x,j.y,j.z];
     lathe(a,v,[[-.032,.085,zinc],[-.014,.096,cast],[-.008,.097,iron],[.001,.077,zinc],[.008,.064,iron],[.016,.056,cast]],12);
     for(let i=0;i<6;i++)cap(add(a,[0,.069*Math.sin(i*1.0472),.069*Math.cos(i*1.0472)]),.006,.008,alu,6,v)
   }
   if(j.nose){let v=[0,0,Math.sign(j.z-j.nose[2])||1];
     lathe(j.nose,v,[[0,.054,zinc],[.016,.064,alu],[.029,.064,iron],[.052,.071,cast],[.074,.071,iron]],12)}
 }
 if(tac){
   const a=[0,.44,F],c=[0,.55,F-.971],r=[0,.44,R];
   box(c,[.236,.244,.302],iron);rod(a,c,.036,zinc);rod(c,r,.038,zinc);
   rod([0,.67,E.z1-.35],c,.072,cast)
 }
 if(xe)return;
 unit('turret');
 for(const {xt,yT,z0}of b.tops169||[])for(let s of sides){
   const a=[s*xt,yT,z0];
   lathe(a,Y,[[-.021,.073,iron],[-.004,.074,iron],[.004,.067,cast],[.008,.046,zinc],[.012,.033,rub],[.017,.017,alu]]);
   for(let j=0;j<3;j++)fast(add(a,[.052*Math.cos(j*2.094),.006,.052*Math.sin(j*2.094)]),.007);
   cap(madd(a,Y,.015),.011,.006,brass)
 }
 if(b.rad169||D?.ga113){
   unit('radiator');
   const {xr,yb,yt,z1}=b.rad169||{xr:.332,yb:.31,yt:.566,z1:D.nose-.145};
   const y=(yb+yt)*.5;
   for(let j=0;j<19;j++){
     const x=(j/18-.5)*(xr*2-.115);
     box([x,y,z1-.002],[.005,Math.max(.04,yt-yb-.097),.006],iron);
   }
   for(let k of [-1,1])for(let j=0;j<3;j++)fast([k*(xr-.036-.038*j),yt-.003,z1+.023],.005);
   fan(0,y,z1-(b.rad169?.065:0),Math.min(.15,(yt-yb)*.5-.02));
   for(let s of sides){
     const x=(xr-.028)*s;
     for(let i=0;i<5;i++)box([x,y+(i-2)*(yt-yb)*.163,z1-.003],[.049,.008,.008],zinc);
     if(b.engF){
       const yy=s===1?yt-.068:yb+.067,X0=Math.min(xr-.023,.302)*s,Z0=Math.min(E.z0-.053,z1-.22);
       const Y0=Math.min(h-.094,yy+.046);
       hose([[x,yy,z1],[x,yy,z1-.06],[X0,Y0,z1-.113],[X0,Y0,Z0],[xc+s*(vee?.187:.122),Y0,Z0-.056]],.0155)
     }
   }
 }
 if(id==='ardent_5t'){
   unit('rear cooling');for(let s of sides){fan(s*.181,.625,R-.444,.154);
     hose([[s*.348,.668,R-.379],[s*.387,.653,R-.305],[s*.381,.377,R-.203],[s*.309,.221,R+.177]],.022)}
 }
 if(e.bat169){
   unit('battery');const {x0,x1,z0,z1,yb,lt}=e.bat169,y=yb+(lt?.11:.19),x=(x0+x1)/2;
   box([x,y+.004,(z0+z1)/2],[.022,.01,z0-z1+.012],iron);
   for(let s of sides){
     const X=x+s*(lt?.042:.078);fast([x,y+.007,(z0+z1)/2+s*(z0-z1)*.39],.005);
     box([X,y+.01,z0-.027],[.024,.018,.031],s>0?red:carbon);
     pipe([[X,y+.012,z0-.023],[X+s*.021,y+.013,z0-.013],[X+s*.031,y-.016,z0+.005],[X+s*.028,yb+.025,z0+.008],[x,yb+.014,z0]],.006,s>0?red:carbon);
   }
 }
 if(e.br169){
   unit('master cylinder');let [x,y,z]=e.br169;
   for(let s of sides){const z0=z+.055+s*.027;
     cap([x,y-.027,z0],.008,.014,brass);
     pipe([[x,y-.027,z0],[x+s*.013,y-.074,z0],[x+s*.035,y-.123,z0],[x+s*.056,y-.207,z]],.0038,titan)}
   fast([x,y+.086,z+.055],.009,carbon)
 }
 if(e.tank169){
   unit('expansion bottle');let [x,y,z]=e.tank169;
   cap([x,y+.084,z],.052,.007,zinc,12);
   hose([[x,y+.093,z],[x,y+.093,z-.063],[x,y+.062,z-.068],[x,y-.027,z-.064],[x,y-.04,z]],.007)
 }
 if(e.filter169){
   unit('air filter');let [x,y,z]=e.filter169;
   for(let i=-3;i<=3;i++)box([x+.021*i,y+.071,z],[.007,.009,.151],rub);
   for(let s of sides)for(let t of sides)fast([x+s*.083,y+.068,z+t*.079],.005)
 }
 if(e.runs169){
   unit('pressure pipes');
   for(let [pts,r]of e.runs169)for(let i=1;i<pts.length;i++){
     let a=pts[i-1],t=pts[i];if(Math.hypot(...sub(a,t))<.069)continue;
     rod(lerp(a,t,.09),lerp(a,t,.9),r*1.025,cast,10);
     for(let u of [.07,.81]){
       rod(lerp(a,t,u),lerp(a,t,u+.115),r*1.093,S.cls==='WRC'?blue:rub,10);
       rod(lerp(a,t,u+.026),lerp(a,t,u+.059),r*1.123,alu,10)
     }
   }
 }
}
