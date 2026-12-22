// Polacca V4 · cockpit from the restored 1971 works coupé, chassis 2263.
// Positive X is the driver's side. Heights and depths are in metres.
function poCockpit212(){
  return {parts:'polaccaCab',cluster:true,cage:'polacca',wheelDrop:.367,dashHeight:.218,
    trip:false,halda:false,flatFloor:true,lever:'H',
    leverAt:[[.014,.155,.541],[.031,.438,.445]],hbAt:[[.105,.098,.152],[.108,.269,.347]],
    inner:{dash:'#2e2f33',shell:'#29272a',floor:'#242427',cage:'#16171b',skin:'#18191c',needle:'#f48539'}};
}
// Clockwise from twelve. The face and the moving arm share each sweep.
function poAngle212(id,u){
  const [start,end]=({1:[-163,151],2:[-52,52],20:[-54,54],21:[-56,56],22:[-134,134]})[id];
  return (start+clamp(u,0,1)*(end-start))*Math.PI/180;
}
function poValue212(id,s){
  // No fuel-use or charging-current simulation. The stand reads 3/4 and zero.
  const v=id===20?(s.fuelFraction??.75):id===21?.5+(s.amps??0)/100:((s.water??s.Tc??80)-40)/80;
  return -poAngle212(id,v);
}
const PO_PRINT212={
  tach:[0,0,504,504],fuel:[512,0,246,246],amps:[764,0,246,246],
  temp:[1016,0,246,246],bar:[1268,0,246,246],card:[1530,0,502,246],
  luci:[512,253,152,54],extra:[672,253,417,54],wipers:[1099,253,209,54],heat:[1317,253,473,102],
  dip:[512,319,348,54],dash:[873,319,326,54],fob:[1810,255,224,249],
  plate:[512,384,580,122],hom:[1110,388,608,107]
};
function poPrint212(){
  if(poPrint212.tex)return poPrint212.tex;
  if(typeof document==='undefined'||!document.createElement)return null;
  const c=document.createElement('canvas');c.width=2048;c.height=512;
  const g=c.getContext('2d');if(!g)return null;
  const white='#f4efda',black='#141519',red='#bd3426';
  const rect=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
  const line=(x,y,u,v,w,k)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=k;g.stroke()};
  const text=(s,x,y,h,k=white,font='Arial')=>{
    g.fillStyle=k;g.font=h+'px '+font+',sans-serif';g.fillText(s,x,y);
  };
  g.textAlign='center';g.textBaseline='middle';
  rect(0,0,c.width,c.height,black);
  function tile(key,f){
    const [x,y,w,h]=PO_PRINT212[key];
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();f(w,h);g.restore();
  }
  function dial(key,id,divs,stride,read,caption,rise=0){
    tile(key,(w,h)=>{
      const R=w/2,main=id===1,arc=rise>0;
      const shade=g.createRadialGradient(.7*R,1.13*R,.1*R,R,R,R);
      shade.addColorStop(0,main?'#343539':'#363639');shade.addColorStop(.82,main?'#212226':'#252529');shade.addColorStop(1,'#0e0e10');
      rect(0,0,w,h,shade);
      g.translate(R,R+rise);
      const mark=(a,d,e,b,k)=>line(d*Math.sin(a),-d*Math.cos(a),e*Math.sin(a),-e*Math.cos(a),b,k);
      for(let j=0;j<=divs;j++){
        const a=poAngle212(id,j/divs),big=j%stride===0;
        const outer=R*(arc?1.075:main?.884:.846);
        mark(a,outer-(big?(main?36:18):(main?21:11)),outer,big?main?4.5:3.4:2.2,white);
        if(big){
          const radius=outer-(main?61:33),t=read(j/stride);
          if(t!==null)text(t,radius*Math.sin(a),-radius*Math.cos(a),main?31:17,white,'Georgia');
        }
      }
      if(id===1){
        text('G I R I',0,-66,17);text('× 100',0,204,22);
        for(const x of [-1,1])mark(poAngle212(1,x>0?1:0),178,231,6,white);
      }else if(id===20){
        rect(-17,-69,29,37,white);rect(-12,-64,19,13,black);rect(-21,-33,37,5,white);
        line(12,-56,21,-56,4,white);line(21,-56,26,-32,4,white);
      }else{
        text(caption,0,arc?-149:62,arc?17:19);
        text('V D O',0,arc?39:84,9,'#d6d1c5');
      }
      if(id===21){text('−',-79,-45,19);text('+',79,-45,19)}
    });
  }
  dial('tach',1,100,10,i=>i*10,'');
  dial('fuel',20,2,1,i=>['0',null,'4/4'][i],'',54);
  dial('amps',21,10,5,i=>i===1?'0':'50','Amps',54);
  dial('temp',22,8,2,i=>40+20*i,'°Cels');
  dial('bar',2,10,2,i=>i*2,'bar',54);
  for(const [key,label] of Object.entries({luci:'LUCI',extra:'SUPPLEMENTARI',wipers:'TERGI',heat:'RISCALDAMENTO',dip:'PROFONDITÀ',dash:'CRUSCOTTO'})){
    tile(key,(w,h)=>{
      rect(0,0,w,h,red);rect(0,0,w,3,'#e4674f');
      if(key==='heat')text('MEMORIA',w/2,27,38,'#ffeade','monospace');
      const gap=(w-19)/label.length;
      [...label].forEach((ch,i)=>text(ch,9+(i+.5)*gap,h-24,35,'#ffeade','monospace'));
    });
  }
  tile('card',(w,h)=>{
    rect(0,0,w,h,'#e8d8b8');rect(0,24,w,48,'#194477');text('SQUADRA  CORSE',w/2,50,32);
    text('POLACCA   1.6   V4',w/2,113,38,black);
    for(const y of [155,189,222])line(22,y,w-22,y,3,'#786658');
    text('2263      /      1971',w/2,180,27,'#223875','monospace');
  });
  tile('plate',(w,h)=>{rect(0,0,w,h,'#242326');text('Y68003  TO',w/2,67,89,white,'monospace')});
  tile('hom',(w,h)=>{rect(0,0,w,h,'#f17729');text('CORSE   •   1.6   V4',w/2,54,46,black,'monospace')});
  tile('fob',(w,h)=>{
    rect(0,0,w,h,'#173468');text('P',w/2,60,87);text('V4',w/2,197,70);
    ['#17784a',white,'#b83927'].forEach((k,i)=>rect(75*i,104,76,42,k));
  });
  const texture=new THREE.CanvasTexture(c);texture.anisotropy=4;return poPrint212.tex=texture;
}
function poWheel212(g,W,w,L,wl,wd,lo){
  const X=wd([1,0,0]),Y=wd([0,1,0]),z=W.dish;
  const dark=[.017,.018,.023],steel=[.45,.49,.51],metal=[.63,.63,.59],polished=[.82,.83,.84];
  const disc=(x,y,steps,k,n,rh=.29)=>g.loft(steps.map(([d,r])=>({
    c:wl(x,y,z+d),X,Y,rx:r,ry:r,w,k,rh
  })),n,false,true);
  // A single pressed two-arm spider. Sweep each side around a real hole,
  // carrying its curved inner wall back to the rear of the plate.
  for(const s of [-1,1]){
    const n=lo?12:28,side=wd([0,1,0]),normal=wd([0,0,1]);
    const vertex=(r,y,d,k)=>g.v(wl(s*r,y-.075*(r-.04),z*(W.R-r)/(W.R-.04)+d),k,.35,w);
    const ring=(i,inner,d,k)=>{
      const t=i*Math.PI*2/n,a=Math.cos(t),b=Math.sin(t),q=Math.max(Math.abs(a),Math.abs(b));
      const r=inner?.075+.0119*a:.075+.042*a/q;
      const hh=.022+.014*(1-clamp((r-.033)/.084,0,1))**2;
      return vertex(r,inner?.0119*b:hh*b/q,d,k);
    };
    for(let i=0;i<n;i++){
      for(const [d,k] of [[-.002,metal],[.002,steel]]){
        const q=[ring(i,true,d,k),ring(i,false,d,k),ring(i+1,false,d,k),ring(i+1,true,d,k)];
        g.quad(...(s*d<0?q.reverse():q));
      }
      for(const inner of [true,false]){
        const v=(j,h)=>ring(j,inner,h,inner?dark:steel);
        g.quad(v(i,-.002),v(i+1,-.002),v(i+1,.002),v(i,.002));
      }
    }
    g.loft([[.099,.023,.004],[.112,.023,.009],[.153,.024,.01],[.165,.029,.013],[W.R,.033,.012]].map(([r,h,d])=>({
      c:wl(s*r,-.075*(r-.04),z*(W.R-r)/(W.R-.04)),X:side,Y:normal,rx:h,ry:d,w,k:L.rim,sq:.25,rh:.67
    })),lo?6:14,true,true);
  }
  const n=lo?14:40;
  disc(0,0,[[.075,.032],[.044,.047],[.008,.051],[.005,.051]],steel,n);
  disc(0,0,[[.006,.045],[-.001,.045],[-.004,.042]],metal,n);
  disc(0,0,[[-.004,.031],[-.009,.03],[-.013,.027]],dark,n,.53);
  disc(0,0,[[-.013,.024],[-.014,.022]],polished,n);
  disc(0,0,[[-.014,.021],[-.015,.02]],[.019,.044,.088],n);
  if(lo)return;
  for(let j=0;j<6;j++){
    const t=j*Math.PI/3,x=.036*Math.cos(t),y=.036*Math.sin(t);
    disc(x,y,[[-.004,.0038],[-.006,.0036]],dark,10);
    disc(x,y,[[-.006,.0028],[-.0068,.0025]],steel,6);
    disc(x,y,[[-.0068,.0019],[-.007,.0016]],dark,6);
  }
  const badge=(x,y)=>g.v(wl(x,y,z-.0154),polished,.31,w);
  g.quad(badge(-.012,.011),badge(-.008,-.006),badge(.008,-.006),badge(.012,.011));
  g.tri(badge(-.008,-.006),badge(.008,-.006),badge(0,-.014));
  disc(0,.003,[[-.0155,.0062],[-.016,.006]],[.043,.087,.16],12);
  for(let j=0;j<110;j++){
    const v=(t,h)=>g.v(wl((W.R-h)*Math.cos(t),(W.R-h)*Math.sin(t),-.009),[.098,.088,.084],.88,w);
    const t=j*2*Math.PI/110;
    g.quad(v(t,.009),v(t+.029,.0103),v(t+.031,.0092),v(t+.001,.008));
  }
}
function poLever212(g,lb,lt,d,X,Y,lo,L,bi){
  const moving=[[bi.Lever,1]],fixed=[[bi.Fix,1]];
  const turn=(o,steps,k,rh)=>g.loft(steps.map(([h,r])=>({
    c:cv3.madd(o,d,h),X,Y,rx:r,ry:r,k,rh,w:o===lb&&h<.014?fixed:moving
  })),lo?10:24,false,true);
  turn(lb,[[-.013,.081],[.005,.083],[.011,.079],[.019,.056],[.024,.056],[.03,.069],[.035,.068],
    [.044,.041],[.049,.041],[.055,.055],[.061,.054],[.068,.031],[.074,.032],[.08,.04],[.086,.039],
    [.094,.024],[.133,.019],[.14,.015]],L.gaiter,.83);
  turn(lb,[[.135,.009],[cv3.len(cv3.sub(lt,lb))-.02,.008]],L.shaft,.18);
  turn(lt,[[-.031,.01],[-.023,.022],[-.012,.029],[0,.032],[.009,.031],[.019,.026],[.025,.017]],L.knob,.22);
  turn(lt,[[.025,.018],[.026,.016]],[.022,.049,.144],.29);
  if(lo)return;
  const v=(a,b)=>g.v(cv3.at(lt,X,Y,d,a,b,.0263),[.79,.81,.78],.31,moving);
  const line=(x,y,h,k)=>g.quad(v(x-h,y-k),v(x+h,y-k),v(x+h,y+k),v(x-h,y+k));
  for(const x of [-.009,0,.009])line(x,0,.0009,.01);
  line(0,0,.009,.0009);
}
function poHoop212(N,F,onLeg,y){
  N.foot=[.656,y+.024,-.934];N.top=[.505,1.188,-.948];
  N.stay=[.486,.758,-1.415];N.aFoot=[.66,y+.025,.163];
  N.diag=onLeg(N.foot,N.top,y+.077);N.doorR=onLeg(N.foot,N.top,y+.351);
  for(const s of [-1,1]){
    const f=F[s];
    f.aLow=[.66,.603,.159];f.aBase=[.637,.816,.144];
    f.leg=[[.605,.934,.045],[.553,1.11,-.121]];
    f.aTop=[.507,1.176,-.207];f.aRail=[.528,1.218,-.529];
    f.doorF=onLeg(N.aFoot,f.aLow,y+.162);
  }
  F.hdr=[[.279,1.2,-.174],[0,1.212,-.156],[-.279,1.2,-.174]];
}
function poCage212({cab,IN,N,F,at,mir,cs,CR,detail}){
  const steel=CR.look.bracket;
  mir(sd=>{
    const f=F[sd];
    for(const foot of [N.foot,N.aFoot,N.stay]){
      const [x,y,z]=at(foot,sd);
      ckBox(cab,[x,y-.007,z],[.091,.017,.11],steel);
      if(detail)for(const s of [-1,1])for(const t of [-1,1]){
        const a=x+s*.03,b=z+t*.034;
        ckCyl(cab,[a,y,b],[a,y+.008,b],.006,CR.look.metal,6,true);
      }
    }
    for(const [a,b,i,j] of [[f.aLow,f.aBase,.57,.83],[N.foot,N.top,.04,.14],[f.doorF,N.doorR,.024,.082],
      [f.doorF,N.doorR,.91,.967],[N.top,N.stay,.71,.819]]){
      const pt=u=>at(cv3.lerp(a,b,u),sd);
      ckCyl(cab,pt(i),pt(j),.023,IN.skin,cs,true);
      if(detail)for(const t of [i+.005,j-.011])ckCyl(cab,pt(t),pt(t+.006),.024,steel,cs,false);
    }
    if(sd<0)ckCyl(cab,at(f.aLow,sd),at(cv3.lerp(f.aLow,f.aBase,.41),sd),.021,[.93,.153,.011],cs,true);
  });
}
// Rubber faces move with the three pedal arms. Grooves run lengthwise on the throttle.
function poTreads212(g,pad,pd,i,w,L){
  const at=(x,y,z)=>cv3.at(pad,[1,0,0],pd.Y,pd.N,x,y,z);
  const plate=(x,y,u,v,h,k)=>g.box(at(x,y,h),[1,0,0],pd.Y,pd.N,[u,v,.001],k,.74,w);
  plate(0,0,i===2?.022:.033,i===2?.085:.035,.0058,L.grip);
  if(i===2){
    for(let j=-3;j<=3;j++)plate(j*.006,0,.0015,.08,.007,L.pedal);
  }else{
    for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
      const point=(x,y)=>g.v(at(a*.0087+x,b*.009+y,.007),L.pedal,.78,w);
      g.quad(point(-.0039,0),point(0,.004),point(.0039,0),point(0,-.004));
    }
  }
}
function poSeat212(g,back,rows,o,sd,limit,outMax,steps,w,vSh,bd,fd){
  const cloth=[.158,.089,.052],end=[.014,.013,.017],thread=[.072,.06,.048],X=[1,0,0];
  const top=rows.at(-1)[0],base=top+.084;
  // Paired posts and a freestanding radiused, cloth-faced head restraint.
  for(const s of [-1,1])g.loft([[top-.017,.01],[top+.017,.01],[top+.021,.006],[base+.046,.007]].map(([v,r])=>({
    c:back(s*.093,v,v>top+.03?-.057:-.016),X,Y:fd,rx:r,ry:r,w,k:end,rh:.35
  })),g.lod?6:10,true,true);
  const pad=(a,b,y,z,k)=>g.loft([[0,.8],[.012,.966],[.025,1],[.119,1],[.137,.95],[.148,.77]].map(([v,r])=>({
    c:back((a+b)/2,base+v,z),X,Y:fd,rx:(b-a)*r/2,ry:r*y,w,k,sq:.4,rh:.79
  })),g.lod?8:16,true,true);
  pad(-.136,.136,.046,-.061,end);pad(-.122,.122,.041,-.051,cloth);
  if(g.lod)return;
  const seam=(a,b,r,k)=>{
    const dir=cv3.norm(cv3.sub(b,a)),u=cv3.norm(cv3.cross(dir,Math.abs(dir[0])>.95?[0,1,0]:X));
    g.loft([a,b].map(c=>({c,X:u,Y:cv3.cross(dir,u),rx:r,ry:r,k,w,rh:.79})),5,false,false);
  };
  const cushion=(a,t,h)=>[o.x+sd*a,o.cushion+h,o.back+.02+t*(o.front-o.back-.02)];
  // Fine transverse cord on the brown centre cloth, smooth black outer shell.
  function cords(point,lo,hi,num,hw,taper){
    let prev;
    for(let i=0;i<=num;i++) {
      const t=i/num,q=lo+(hi-lo)*t;
      const edge=hw*(1-.11*taper*t**8);
      const k=i%2?cloth:[.116,.067,.042];
      const line=[-1,-.91,-.53,0,.53,.91,1].map(h=>g.v(point(h*edge,q,.009+.014*h*h+.0009*(i%2)-.008*(2*t-1)**10),k,.97,w));
      if(prev)for(let j=1;j<line.length;j++)g.quad(prev[j-1],prev[j],line[j],line[j-1]);
      prev=line;
    }
  }
  cords(back,.054,top+.002,110,.133,1);cords(cushion,.053,.997,76,.137,0);
  for(const s of [-1,1]){
    let last;
    for(const [v,r,d] of rows){
      const tip=back(s*(Math.min(r,s>0?outMax-.028:r)+.003),v,d+.006);
      if(last)seam(last,tip,.0022,end);
      last=tip;
    }
    last=null;
    for(const [t,h,d] of steps){
      const tip=cushion(s*((s>0?limit:.225)-.021),t,h-d+.001);
      if(last)seam(last,tip,.0026,thread);
      last=tip;
    }
    seam(back(.126*s,base+.022,-.03),back(.126*s,base+.119,-.03),.0027,end);
  }
  for(let j=0;j<19;j++){
    const v=base+.022+.0056*j;
    seam(back(-.099,v,-.01),back(.099,v,-.01),.0008,thread);
  }
}
// Contrasting woven tabs follow the animated four-point belts.
function poWebbing212(g,sh,w){
  const a=Math.floor((sh.length-1)*.58);
  for(let j=Math.max(1,a-6);j<a-1;j++){
    const point=(t,u,d,k)=>{
      const p=sh[j],q=sh[j+1],v=cv3.lerp(p.p,q.p,t);
      return g.v(cv3.madd(cv3.madd(v,cv3.lerp(p.side,q.side,t),u),cv3.lerp(p.out,q.out,t),d),k,.86,w);
    };
    const tab=(x,y,r,c,d)=>g.quad(point(x,-r,d,c),point(x,r,d,c),point(y,r,d,c),point(y,-r,d,c));
    const blue=[.008,.022,.085],brass=[.982,.572,.012],yellow=j<a-3;
    tab(0,1,.019,yellow?brass:blue,.003);
    tab(.34,.57,.008,yellow?blue:[.9,.87,.81],.004);
  }
}
CK_CABIN.polaccaCab = o => {
  const { cab, IN, col, xd, dTop: top, dashRear: z, dash, xfS, detail, floorY, CR } = o;
  const black = IN.skin, trim = col('#5c6062'), alloy = col('#a3a5a4'), red = col('#cf2823');
  const p = (x, down, depth) => [x, top - down, z - depth];
  const block = (x, down, w, h, depth, k, start = 0) => ckBox(cab, p(x, down, start + depth / 2), [w, h, depth], k);
  // Fasteners only need their front faces and exposed sides. Their bases sit inside the fascia.
  const stud = (x, down, r, a, b, k, n = 8) => {
    if (!detail) n = Math.min(n, r < 0.012 ? 5 : 8);
    const rim = (i, d) => p(x - Math.cos(i * 2 * Math.PI / n) * r, down - Math.sin(i * 2 * Math.PI / n) * r, d);
    cab.begin('stud', p(x, down, a), false);
    for (let i = 0; i < n; i++) {
      if (b - a > (detail ? 0.002 : 0.006)) cab.quad(rim(i, a), rim(i + 1, a), rim(i + 1, b), rim(i, b), k);
      if (i > 0 && i < n - 1) cab.tri(rim(0, b), rim(i, b), rim(i + 1, b), k);
    }
    cab.end();
  };
  if (dash?.po212 && !dash.po212.value) dash.po212.value = poPrint212();
  const uv = ([u, v, w, h], s, t, light) => [(u + w * s) / 2048, (512 - v - h * t) / 512, 55, light];
  // A printed rectangle in any plane, from its top left along its right and down vectors.
  const decal = (tile, origin, right, down, light = 0) => {
    const point = (s, t) => origin.map((v, i) => v + right[i] * s + down[i] * t);
    const coord = (a, b, n) => (0.5 + (n - 1) * ckDot(a, b) / ckDot(b, b)) / n;
    cab.begin('panel', null, false, true);
    const rect = PO_PRINT212[tile];
    cab.dial = v => { const q = ckSub(v, origin); return uv(rect, coord(q, right, rect[2]), coord(q, down, rect[3]), light); };
    cab.quad(origin, point(0, 1), point(1, 1), point(1, 0), IN.face);
    cab.dial = null; cab.end();
  };
  const print = (tile, x, down, w, h, d, light) => decal(tile, p(x + w / 2, down - h / 2, d), [-w, 0, 0], [0, -h, 0], light);

  const digits = (x, y, w, h, d, channel) => {
    cab.begin('screen', p(x, y, 0), false);
    cab.dial = q => [0.5 - (q[0] - x) / w, 0.5 + (q[1] - top + y) / h, 54, channel];
    const pt = (i, j) => p(x + i * w / 2, y + j * h / 2, d);
    cab.quad(pt(1, -1), pt(1, 1), pt(-1, 1), pt(-1, -1), IN.face);
    cab.dial = null; cab.end();
  };
cab.tag='hold';
  const shadow=col('#090a0b'),bead=col('#454549'),bright=col('#d4d4cc'),face=col('#414045');
  const pad=(profile,a,b,k)=>ckPrism(cab,profile.map(([d,y])=>[z-d,top-y]),a,b,k);
  // The thin instrument plate is deeper below the driver. A continuous
  // roll across the scuttle casts a shadow along its upper edge.
  pad([[-.335,.011],[-.248,-.005],[-.104,-.01],[.019,-.012],[.045,-.009],[.056,.001],[.059,.012],[.054,.022],[.033,.027],[-.259,.03]],-.603,.603,IN.dash);
  pad([[-.348,-.029],[-.275,-.003],[-.27,.017],[-.348,.013]],-.59,.59,IN.dash);
  block(0,.084,1.204,.134,.036,face,-.026);
  block(.43,.162,.344,.061,.036,face,-.026);
  block(.43,.17,.343,.043,.021,face,-.012);
  block(.23,.156,.079,.049,.035,face,-.025);
  const edge=[[.27,.192],[.239,.191],[.216,.183],[.182,.162],[.161,.154],[.139,.151]];
  cab.begin('dash edge',null,false,true);
  for(let i=1;i<edge.length;i++){
    const [x,y]=edge[i-1],[v,u]=edge[i];
    cab.quad(p(x,.147,.01),p(x,y,.01),p(v,u,.01),p(v,.147,.01),face);
    cab.quad(p(x,y,.01),p(x,y,-.022),p(v,u,-.022),p(v,u,.01),black);
  }
  cab.end();
  block(-.043,.192,.364,.074,.023,IN.dash,-.013);
  block(-.043,.156,.357,.003,.022,shadow,-.011);
  // The scuttle and backing plate support the body. Small fittings move with the panel.
  cab.tag='';
  for(const s of [-1,1]){
    block(s*.344,-.009,.176,.005,.039,black,-.255);
    if(detail)for(let i=-6;i<=6;i++)block(.344*s+.012*i,-.012,.002,.003,.036,bead,-.254);
  }
  // The labels are red embossed tape on the upper dash, separate from the switches.
  function toggle(x,y,d,dx,dy,r=.006){
    stud(x,y,.012,.01,.015,black,12);stud(x,y,.01,.015,.019,alloy,6);
    ckCyl(cab,p(x,y,.018),p(x+dx,y+dy,d),.0032,bright,8,true);
    ckCyl(cab,p(x+dx*.74,y+dy*.74,d-.009),p(x+dx,y+dy,d),r,black,9,true);
  }
  const push=(x,y,r,k)=>{
    stud(x,y,r,.011,.018,alloy,14);stud(x,y,r*.73,.018,.026,k,12);
    stud(x,y,r*.61,.026,.029,k,12);
  };
  push(.145,.048,.015,col('#135841'));stud(.145,.048,.01,.028,.043,black,14);
  print('luci',.175,.047,.029,.011,.0115);
  for(const [i,x] of [.108,.077,.046].entries())toggle(x,.046,.049,(i-1)*.004,i===0?-.011:.007);
  print('extra',.091,.072,.081,.011,.0115);
  toggle(-.008,.049,.078,-.008,-.022,.009);
  print('wipers',-.007,.075,.043,.011,.0115);
  push(-.084,.047,.015,black);push(-.084,.109,.011,alloy);
  print('heat',-.086,.077,.075,.018,.0115);
  toggle(.023,.106,.044,0,.008);
  print('dip',.022,.132,.069,.011,.0115);
  push(.556,.142,.011,alloy);
  print('dash',.549,.119,.063,.011,.0115);
  for(const [i,k] of ['#242637','#2155c9','#1c7659','#c22927'].entries()){
    const x=.483-i*.032;
    stud(x,.114,.011,.01,.015,alloy,16);
    stud(x,.114,.008,.015,.017,black,14);
    cab.glow=[...col(k).map(v=>v*3),[1,3,2,5][i]];stud(x,.114,.0057,.017,.019,col(k),12);cab.glow=null;
  }
  for(const x of [.071,-.004]){
    stud(x,.194,.026,.011,.019,alloy,24);stud(x,.194,.022,.019,.028,trim,24);
    stud(x,.194,.013,.028,.032,black,16);stud(x,.194,.007,.032,.036,x<0?red:col('#35669e'),14);
  }
  push(-.093,.192,.016,alloy);
  block(-.093,.192,.018,.011,.016,bead,.028);
  stud(-.187,.19,.019,.012,.028,alloy,20);stud(-.187,.19,.016,.028,.055,red,16);
  ckBox(cab,p(-.187,.178,.061),[.013,.071,.016],red,[0,0,.13]);
  for(const x of [-.155,-.216])stud(x,.193,.004,.011,.015,bright);
  // Ignition barrel with a hanging ring and small blue tricolour fob.
  stud(.168,.102,.019,.011,.02,alloy,24);stud(.168,.102,.014,.02,.025,bead,20);
  block(.168,.103,.007,.034,.022,col('#b6945b'),.025);
  const loop=(x,y,r,d,k)=>{
    const at=a=>p(x+r*Math.cos(a),y+r*Math.sin(a),d+.002*Math.cos(a));
    for(let j=0;j<14;j++)ckCyl(cab,at(j*Math.PI/7),at((j+1)*Math.PI/7),.0014,k,5,false);
  };
  if(detail){
    loop(.183,.128,.021,.044,bright);loop(.19,.154,.008,.048,alloy);
    ckBox(cab,p(.175,.167,.049),[.009,.061,.003],alloy,[0,0,.42]);
    stud(.19,.18,.021,.048,.052,col('#bd8845'),20);print('fob',.19,.18,.029,.03,.053);
  }
  for(const x of [-.247,-.363])for(const y of [.051,.122])stud(x,y,.0038,.01,.0115,shadow);
  print('card',-.443,.061,.107,.054,.0115);
  for(const x of [-.408,-.479])stud(x,.036,.004,.012,.017,alloy);
  stud(-.548,.09,.044,.01,.028,black,28);stud(-.548,.09,.037,.028,.03,col('#a7b3b8'),28);
  block(-.558,.09,.004,.068,.002,bead,.03);
  // Ribbed warm-air hose, exposed wire bundle and plug under the right end.
  const wire=(path,r,k,n=6)=>{for(let i=1;i<path.length;i++)ckCyl(cab,path[i-1],path[i],r,k,n,false)};
  const hose=[p(-.197,.192,-.064),p(-.35,.178,-.056),p(-.427,.182,-.059),p(-.462,.226,-.082),p(-.464,.274,-.12)];
  wire(hose,.026,col('#ad4b29'),14);
  if(detail)for(let i=1;i<hose.length;i++){
    const a=hose[i-1],b=hose[i],n=Math.ceil(cv3.len(cv3.sub(a,b))/.009);
    for(let j=0;j<n;j++)ckCyl(cab,cv3.lerp(a,b,j/n),cv3.lerp(a,b,(j+.23)/n),.027,alloy,12,false);
  }
  wire([p(.153,.228,-.04),p(.104,.298,-.099),p(-.144,.248,-.068),p(-.318,.185,-.027),p(-.541,.169,-.071)],.006,black);
  wire([p(-.523,.138,-.057),p(-.533,.229,-.015),p(-.517,.298,-.014)],.004,red);
  block(-.517,.299,.026,.036,.021,red,-.024);
  ckCyl(cab,xfS([0,0,.063]),xfS([0,0,.21]),.036,black,20,true);
  ckCyl(cab,xfS([.019,0,.099]),xfS([.154,.012,.062]),.0036,alloy,9,false);
  ckCyl(cab,xfS([.151,.012,.062]),xfS([.175,.012,.057]),.009,col('#432923'),10,true);
  cab.tag='';
const aux=[];
  // 'front' is the depth of the dial itself measured toward the seats.
  function clock(key,x,y,r,front,lip,bright=false){
    const n=detail?40:14,center=p(x,y,front);
    const at=(j,t,d)=>p(x-r*t*Math.cos(j*2*Math.PI/n),y-r*t*Math.sin(j*2*Math.PI/n),d);
    const wall=[[1.105,.009],[1.1,lip-.003],[1.066,lip+.001],[1,lip],[.973,lip-.004],[.955,front-.001]];
    cab.begin('gauge',null,false,true);
    for(let j=0;j<n;j++)for(let i=1;i<wall.length;i++){
      const a=wall[i-1],b=wall[i];
      cab.quad(at(j,...a),at(j+1,...a),at(j+1,...b),at(j,...b),i===3?(bright?alloy:bead):i===2?IN.dash:black);
    }
    cab.end();
    cab.begin('gauge',null,false,true);
    cab.dial=q=>uv(PO_PRINT212[key],.5-(q[0]-x)/(2*r),.5-(q[1]-center[1])/(2*r),1.02);
    for(let j=0;j<n;j++)cab.tri(center,at(j,.98,front),at(j+1,.98,front),IN.face);
    cab.dial=null;cab.end();
  }
  function hand(x,y,r,dial,depth,bone=0,k=IN.needle){
    const axis={pos:p(x,y,depth),rot:[0,Math.PI,0],dial};
    if(!bone){bone=7+aux.length;aux.push(axis)}
    cab.bone=bone;cab.glow=[.92,.5,.16,1];
    const v=(a,h)=>p(x+a*r,y-h*r,depth);
    cab.begin('needle',p(x,y,depth-.001),false);
    cab.quad(v(-.054,-.13),v(-.022,1),v(.022,1),v(.054,-.13),k);
    if(dial===1)cab.quad(v(-.057,-.35),v(-.054,-.13),v(.054,-.13),v(.057,-.35),col('#df5b32'));
    cab.end();cab.glow=null;cab.bone=0;
    stud(x,y,.005,depth+.0001,depth+.002,alloy,12);
    stud(x,y,.0038,depth+.002,depth+.0027,black);
    return axis;
  }
  const tachX=xd-.041;
  const keys=['fuel','amps','temp','bar'];
  let boost;
  for(const [i,key] of keys.entries()){
    const x=tachX+.283-i*.061,y=.071,r=.025;
    clock(key,x,y,r,.015,.022);
    const a=hand(x,y+(i===2?0:.011),i===2?.019:.024,i===3?2:20+i,.017,i===3?3:0);
    if(i===3)boost=a;
  }
  // Large black centre instrument with asymmetric rim and retaining ears.
  for(const q of [[-.011,-.067],[.042,.053]]){
    const x=tachX+q[0],y=.104-q[1];
    stud(x,y,.007,.011,.027,black,12);stud(x,y,.004,.027,.03,trim,8);
  }
  clock('tach',tachX,.104,.06,.021,.031);
  const tach=hand(tachX,.104,.051,1,.023,2,bright);
  stud(tachX,.104,.007,.025,.029,alloy,16);stud(tachX,.104,.005,.029,.031,bright,18);
  stud(tachX,.104,.0039,.031,.0318,bead,16);stud(tachX,.104,.0031,.0318,.0324,alloy,16);
  poTrim212(o,decal);
  return {tach,boost,aux};
};
function poTrim212({cab,col,IN,seatZ,floorY,cabF,CR,detail,leverBase},decal){
  const black=IN.skin,steel=col('#b4b5b7'),red=col('#a5241e'),vinyl=col('#2b2629'),cord=col('#19171a');
  const box=(x,h,z,w,t,l,k,rx=0)=>ckBox(cab,[x,floorY+h,z],[w,t,l],k,[rx,0,0]);
  const tube=(a,b,r,k,n=8)=>ckCyl(cab,a,b,r,k,n,true);
  box(0,.302,cabF+.005,1.285,.63,.032,IN.floor);
  box(0,.004,-.198,1.343,.016,1.271,IN.floor);
  // Carpeted central tunnel with raised gearbox plinth under the gaiter.
  const tunnel=[[-.132,0],[-.111,.108],[-.09,.142],[-.067,.155],[.067,.155],[.09,.142],[.111,.108],[.132,0]];
  cab.begin('carpet',null,false,true);
  let prev;
  for(const [z,r] of [[-.888,.4],[-.408,.54],[-.258,.78],[-.165,1],[.07,1],[.292,1.15],[.441,1.48]]){
    const row=tunnel.map(([x,h])=>[x*r,floorY+h*r,z]);
    if(prev)for(let j=1;j<row.length;j++)cab.quad(prev[j-1],row[j-1],row[j],prev[j],IN.floor);
    prev=row;
  }
  cab.end();
  box(leverBase[0],.152,leverBase[2],.153,.012,.159,black);
  box(0,.079,-.955,1.206,.129,.351,IN.floor);
  box(0,.321,-1.19,1.18,.038,.604,vinyl,.929);
  box(0,.557,-1.417,1.128,.039,.253,IN.shell);
  for(const [side,j] of [[1,CR.J.D],[-1,CR.J.C]]){
    // Shoulder straps meet the rear shelf at separate reinforcement plates.
    for(const t of [-1,1]){
      const a=cv3.at(j.H,j.X,j.U,j.F,t*.054*j.k,.486*j.k,-.18*j.k);
      const b=[a[0]+t*.012,.792,-1.411];
      const ang=Math.atan2(b[1]-a[1],a[2]-b[2]);
      ckBox(cab,cv3.lerp(a,b,.5),[.052,.004,cv3.len(cv3.sub(b,a))],CR.look.belt,[ang,0,0]);
      ckBox(cab,b,[.069,.008,.094],black);
      ckBox(cab,cv3.lerp(a,b,.86),[.057,.008,.022],CR.look.bracket,[ang,0,0]);
      tube([b[0],.79,b[2]],[b[0],.803,b[2]],.007,steel,6);
    }
    box(side*.485,.438,-1.395,.168,.215,.278,IN.shell);
    box(side*.657,.295,.299,.071,.578,.256,IN.floor);
    box(side*.683,.069,-.253,.071,.096,1.006,IN.floor);
    box(side*.621,.251,-1.129,.076,.459,.469,vinyl);
    box(side*.387,.013,.181,.398,.011,.458,black);
    if(detail)for(let t=-8;t<=8;t++)box(side*.387+.019*t,.021,.193,.005,.005,.361,IN.floor);
    for(const t of [-1,1]){
      const x=side*.335+t*.189;
      box(x,.044,seatZ+.194,.031,.029,.442,red);
      box(x,.064,seatZ+.194,.026,.018,.407,black);
      for(const z of [seatZ+.032,seatZ+.356])tube([x,floorY+.06,z],[x,floorY+.079,z],.008,steel,6);
    }
    cab.tag='hold';
    const card=(x,h,z,w,t,l,k,a=0)=>box(side*x,h,z,w,t,l,k,a);
    const stud=(h,z,x,d,r,k)=>tube([side*x,floorY+h,z],[side*d,floorY+h,z],r,k,14);
    // Padded top rail, vertical flutes, elasticated pocket, window winder.
    card(.708,.333,-.31,.03,.526,1.027,vinyl);
    card(.693,.557,-.31,.03,.093,1.018,black);
    // The card supports the door skin. Upholstery ribs and hardware need no extra contacts.
    cab.tag='';
    card(.676,.547,-.31,.005,.005,1.011,steel);
    card(.702,.441,-.307,.034,.142,1.017,vinyl);
    for(let t=0;t<16;t++){
      card(.69,.256,-.777+t*.062,.014,.213,.058,vinyl);
      card(.69,.255,-.807+t*.062,.012,.207,.0025,cord);
    }
    card(.675,.199,-.526,.029,.226,.452,black);
    card(.656,.292,-.526,.018,.034,.457,vinyl);
    card(.644,.311,-.526,.006,.006,.453,cord);
    if(detail)for(let t=0;t<28;t++)card(.647,.292,-.739+t*.0158,.005,.028,.0035,black,.13);
    if(side>0){
      card(.669,.326,-.513,.007,.083,.302,cord,.046);
      decal('plate',[.664,floorY+.365,-.657],[0,0,.287],[0,-.063,0]);
    }
    card(.678,.427,.098,.018,.06,.107,black);
    card(.663,.423,.098,.012,.012,.085,steel);
    card(.661,.439,.128,.008,.037,.015,steel);
    const path=[[.681,.418,.003],[.631,.371,-.031],[.626,.311,-.087],[.673,.263,-.132]];
    for(let j=1;j<path.length;j++){
      const point=([x,h,z])=>[side*x,h+floorY,z];
      tube(point(path[j-1]),point(path[j]),.012,black,9);
    }
    for(const [h,z] of [[.418,.003],[.263,-.132]])stud(h,z,.694,.668,.012,steel);
    stud(.306,.052,.695,.663,.029,steel);stud(.306,.052,.662,.65,.016,vinyl);
    card(.646,.325,.098,.012,.013,.108,steel,-.399);
    stud(.347,.147,.651,.618,.013,black);
    cab.tag='';
  }
}
