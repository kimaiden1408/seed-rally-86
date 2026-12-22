// Yawl 20T, 1978 three-door Turbo. X points to the driver's door, Z to the nose.
// FIA 652 C and S for the basic layout, Trollhättan museum car for rally equipment.
function yaCockpit208(){
  return {parts:'yawlCab',cluster:true,cage:'yawl',wheelDrop:.358,dashHeight:.237,
    speedo:200,trip:true,halda:false,flatFloor:true,lever:'H',
    leverAt:[[.033,.115,.511],[.044,.349,.461]],hbAt:[[.11,.107,.133],[.11,.222,.368]],
    inner:{dash:'#303134',shell:'#28292c',floor:'#393b3e',cage:'#252629',skin:'#17181b',needle:'#ff981e'}};
}

// Degrees clockwise from vertical. The two small needles have separate pivots.
// The game reports 1.4 bar at full spool. Convert bar to kp/cm² on the 0–3 pod.
function yaAngle208(id,u){
  const [start,end]=({1:[149,395],2:[-142,142],20:[138,42],21:[-138,-42],
    22:[-110,110],23:[-107,107],24:[-107,107]})[id];
  return (start+clamp(u,0,1)*(end-start))*Math.PI/180;
}
function yaValue208(id,s){
  // No fuel consumption model. Park the fuel pointer at three quarters.
  const v=id===20?.75:id===21?((s.water??s.Tc??85)-40)/80:
    id===22?(s.bar??(s.boost??0)*1.4)/(.980665*3):id===23?(s.oilP??0)/8:((s.oilT??90)-50)/100;
  return -yaAngle208(id,v);
}
const YA_PRINT208={
  combined:[0,0,320,320],tach:[320,0,320,320],speed:[640,0,320,320],
  turbo:[965,0,180,180],pressure:[1154,0,180,180],oil:[1343,0,180,180],
  heater:[1534,0,500,256],wood:[0,330,1116,164],switches:[964,191,558,122],
  computer:[1536,270,500,222],fuse:[1148,327,362,118]
};
function yaPrint208(){
  if(yaPrint208.tex)return yaPrint208.tex;
  if(typeof document==='undefined'||!document.createElement)return null;
  const c=document.createElement('canvas');
  c.width=2048;c.height=512;
  const g=c.getContext('2d');
  if(!g)return null;
  const white='#faefd6',black='#111315',amber='#eea141',red='#f14d38',blue='#77b7ed';
  const rect=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
  const line=(x,y,u,v,w,k)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=k;g.stroke()};
  const text=(t,x,y,h,k=white,b=true)=>{
    g.fillStyle=k;g.font=(b?'bold ':'')+h+'px Arial, sans-serif';g.fillText(t,x,y);
  };
  g.textAlign='center';g.textBaseline='middle';
  rect(0,0,2048,512,black);
  function tile(key,f){
    const [x,y,w,h]=YA_PRINT208[key];
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();f(w,h);g.restore();
  }
  tile('combined',()=>{
    rect(0,0,320,320,'#1e2226');
    for(const s of [-1,1]){
      const x=160+17*s;
      for(const [r,h] of [[0,70],[1,230]])line(x,h,x+29*s,h+21*(r?-1:1),4,white);
      line(x,70,x,230,4,white);line(x+29*s,91,x+29*s,209,4,white);
      line(x+7*s,150,x+29*s,150,4,white);
      rect(x+(s<0?-25:5),s<0?184:93,20,19,s<0?amber:red);
      text(s<0?'TANK':'TEMP',160+s*93,120,15);
      for(let j=0;j<3;j++)text((s<0?['1','½','0']:['H','N','C'])[j],160+s*56,88+62*j,14);
    }
    text('↔',160,43,32);text('✳',75,74,25);text('D',244,74,18);
    text('OIL',78,232,13);text('BATT',232,232,13);
    rect(149,248,22,27,white);rect(153,252,14,10,black);line(170,257,180,265,3,white);
  });
  function scale(key,id,n,major,labels,caption){
    tile(key,(w,h)=>{
      g.translate(w/2,h/2);
      const r=w/2;
      const mark=(a,d,e,b,k)=>line(r*d*Math.sin(a),-r*d*Math.cos(a),r*e*Math.sin(a),-r*e*Math.cos(a),b,k);
      const label=(t,a,d,h,k)=>text(t,r*d*Math.sin(a),-r*d*Math.cos(a),h,k);
      for(let i=0;i<=n;i++){
        const u=id===2?i*2*1.609344/200:i/n,a=yaAngle208(id,u),big=i%major===0;
        const hot=(id===1&&u>=.85)||(id===22&&u>.78)||(id===24&&u>.8);
        if(id===2)mark(a,big?.705:.75,.79,big?3.6:1.6,white);
        else mark(a,big?.74:.83,.90,big?4.1:2,hot?red:white);
        if(big)label(labels(i/major),a,id===2?.59:.625,id===2?19:id===1?21:13,hot?red:white);
      }
      if(id===2){
        // White numbers read mph. The amber scale around them reads km/h.
        for(let j=0;j<=10;j++)label(j*20,yaAngle208(2,j/10),.882,14,amber);
        text('MPH',0,91,18);text('km/h',0,112,14,amber);
        for(const y of [-37,37])rect(-53,y-11,106,22,'#030505');
      }else if(id===1){
        text('r/min',42,9,15);text('×1000',43,28,13);
        for(let j=0;j<26;j++)mark(yaAngle208(1,.85+j*.006),.76,.93,4,red);
      }else{
        text(caption,0,33,13);text(id===22?'TURBO':'OIL',0,48,10,amber);
      }
    });
  }
  // The tach runs from five o'clock round to one o'clock.
  scale('tach',1,40,5,j=>j,'');
  scale('speed',2,60,5,j=>j*10,'');
  scale('turbo',22,30,10,j=>j,'kp/cm²');
  scale('pressure',23,16,4,j=>2*j,'bar');
  scale('oil',24,20,5,j=>50+25*j,'°C');
  tile('heater',(w,h)=>{
    rect(0,0,w,h,'#1c1c20');
    for(let j=0;j<3;j++){
      const x=88+j*162;
      rect(x-53,16,106,27,['#343d48','#67211e','#2e4a6b'][j]);
      text(['DISTR','TEMP','VENT'][j],x,30,17);
      for(let i=0;i<15;i++){
        const a=(i-7)*.305;
        const k=j===1?(i>6?red:blue):white;
        line(x+56*Math.sin(a),120-56*Math.cos(a),x+62*Math.sin(a),120-62*Math.cos(a),3,k);
      }
    }
    for(let i=0;i<5;i++)rect(15,192+i*12,w-30,5,'#06080b');
    text('◀',215,221,19,blue);text('▶',285,221,19,blue);
  });
  tile('wood',(w,h)=>{
    rect(0,0,w,h,'#85472b');
    for(let i=0;i<170;i++){
      g.beginPath();g.moveTo(0,i);
      for(let u=0;u<=w;u+=10)g.lineTo(u,i+2*Math.sin(i*2+u*.028)+4*Math.sin(i*.18+u*.009));
      g.strokeStyle=i%3?'rgba(255,200,125,.21)':'rgba(42,15,4,.48)';g.lineWidth=1+i%3;g.stroke();
    }
  });
  tile('switches',(w,h)=>{
    rect(0,0,w,h,'#222327');
    ['LIGHT','FOG','FAN','HEAT','◁','WASH','HAZ'].forEach((t,i)=>{
      const x=39+80*i;
      text(t,x,19,14,i===6?red:white);rect(x-23,39,46,63,'#0c0c0d');
      line(x-15,108,x+15,108,3,i===6?red:white);
    });
  });
  tile('computer',(w,h)=>{
    rect(0,0,w,h,'#52352b');
    for(const y of [20,84]){rect(19,y,217,57,'#1f1613');rect(28,y+7,199,43,'#3f1315')}
    text('TRIP',275,43,16);text('TOTAL',275,112,15);text('RALLY COMPUTER',126,156,14,amber);
    for(let j=0;j<4;j++)for(let i=0;i<3;i++)text(['C','+','−','7','8','9','4','5','6','1','2','3'][j*3+i],328+i*43,35+j*49,20);
  });
  tile('fuse',()=>{for(let i=0;i<6;i++){text(i+1,32+59*i,23,16);text(i%2?'8 A':'16 A',32+59*i,95,16)}});
  for(let j=0;j<10;j++)text(j,1170+36*j,484,42);
  const texture=new THREE.CanvasTexture(c);
  texture.anisotropy=4;
  return yaPrint208.tex=texture;
}
function yaWheel208(g,W,w,L,wl,wd,lo){
  const metal=[.53,.54,.55],dark=[.016,.018,.023],z=W.dish;
  const X=wd([1,0,0]),Y=wd([0,1,0]);
  const disc=(x,y,steps,k,n,rh=.32)=>g.loft(steps.map(([d,r])=>({
    c:wl(x,y,z+d),X,Y,rx:r,ry:r,w,k,rh
  })),n,false,true);
  // Pressed, shallow-dish three-spoke centre and the leather wraps at the rim.
  for(const a of [.127,Math.PI-.127,-Math.PI/2]){
    const x=Math.cos(a),y=Math.sin(a),across=wd([-y,x,0]),normal=wd([0,0,1]);
    const spoke=(path,k,sq)=>g.loft(path.map(([r,h,b,d])=>({
      c:wl(r*x,r*y,z*(W.R-r)/(W.R-.045)+d),X:across,Y:normal,rx:h,ry:b,w,k,sq,rh:.43
    })),lo?6:12,false,true);
    spoke([[.036,.029,.003,0],[.061,.025,.003,0],[.139,.016,.0024,0],[W.R,.016,.003,0]],L.spoke,.23);
    if(!lo)spoke([[.138,.017,.004,0],[.15,.017,.007,0],[.167,.021,.011,0],[W.R,.025,.012,0]],L.rim,.6);
  }
  const n=lo?14:40;
  disc(0,0,[[.059,.032],[.011,.043],[.007,.055],[-.004,.055],[-.006,.053]],L.spoke,n);
  disc(0,0,[[-.006,.044],[-.009,.042],[-.013,.038]],dark,n,.69);
  disc(0,0,[[-.013,.021],[-.015,.019]],metal,n);
  disc(0,0,[[-.015,.018],[-.016,.017]],[.018,.04,.105],n);
  if(lo)return;
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4+.19,x=.049*Math.cos(a),y=.049*Math.sin(a);
    disc(x,y,[[-.006,.0037],[-.008,.0033]],metal,8);
    disc(x,y,[[-.008,.0019],[-.0086,.0016]],dark,6);
  }
  // Small enamel emblem and the visible red cross-stitch on the inner rim.
  const v=(x,y)=>g.v(wl(x,y,z-.0166),[.94,.94,.86],.32,w);
  g.tri(v(-.011,-.004),v(.009,-.004),v(.011,-.0015));
  g.tri(v(.001,0),v(-.008,0),v(.001,.009));
  g.tri(v(.003,0),v(.011,0),v(.003,.006));
  for(let i=0;i<152;i++){
    const a=i*Math.PI/76;
    const stitch=(t,r)=>g.v(wl(r*Math.cos(a+t),r*Math.sin(a+t),-.011),[.53,.04,.021],.72,w);
    const r=W.R-W.t*.7;
    g.quad(stitch(0,r-.0014),stitch(.024,r),stitch(.024,r+.0016),stitch(0,r));
  }
}
function yaLever208(g,lb,lt,d,X,Y,lo,L,bi){
  const moving=[[bi.Lever,1]],fixed=[[bi.Fix,1]];
  const turn=(o,steps,k,rh)=>g.loft(steps.map(([h,r])=>({
    c:cv3.madd(o,d,h),X,Y,rx:r,ry:r,k,rh,w:o===lb&&h<.023?fixed:moving
  })),lo?8:18,false,true);
  turn(lb,[[0,.068],[.015,.068],[.026,.052],[.03,.056],[.044,.043],[.05,.046],[.067,.029],[.095,.02],[.113,.014]],L.gaiter,.8);
  turn(lb,[[.086,.014],[.114,.015],[.183,.012],[.195,.013]],L.grip,.53);
  turn(lt,[[-.059,.012],[-.044,.018],[-.038,.017],[-.033,.013],[-.019,.012]],L.shaft,.24);
  turn(lt,[[-.022,.012],[-.015,.023],[0,.029],[.012,.028],[.022,.02],[.025,.009],[.0253,.001]],L.knob,.29);
}
function yaHoop208(N,F,onLeg,y){
  N.foot=[.672,y+.014,-.727];N.top=[.531,1.312,-.761];
  N.stay=[.532,.78,-1.472];N.aFoot=[.675,y+.014,.308];
  N.diag=onLeg(N.foot,N.top,y+.077);
  N.doorR=onLeg(N.foot,N.top,y+.172);
  for(const s of [-1,1]){
    const f=F[s];
    f.aLow=[.686,.633,.309];f.aBase=[.686,.91,.304];
    f.leg=[[.651,1.044,.229],[.59,1.217,.071]];
    f.aTop=[.532,1.288,-.004];f.aRail=[.536,1.33,-.324];
    f.doorF=onLeg(N.aFoot,f.aLow,y+.078);
  }
  F.hdr=[[.33,1.305,.055],[0,1.314,.111],[-.33,1.305,.055]];
}
function yaCage208({cab,IN,N,F,at,mir,tube,cs,CR,onLeg,detail}){
  const bridge=onLeg(N.foot,N.top,N.foot[1]+.616);
  tube(at(bridge,1),at(bridge,-1),.019,IN.cage,cs);
  for(const j of [CR.J.D,CR.J.C])for(const s of [-1,1]){
    const a=cv3.at(j.H,j.X,j.U,j.F,s*.075*j.k,.6*j.k,-.24*j.k);
    const b=[a[0],bridge[1]+.019,bridge[2]];
    const belt=CR.look.belt,r=Math.atan2(b[1]-a[1],a[2]-b[2]);
    ckBox(cab,cv3.lerp(a,b,.5),[.065*j.k,.003,cv3.len(cv3.sub(b,a))],belt,[r,0,0]);
    ckCyl(cab,[b[0]-.032,bridge[1],b[2]],[b[0]+.032,bridge[1],b[2]],.022,belt,cs,false);
    if(detail)ckBox(cab,cv3.lerp(a,b,.71),[.071*j.k,.008,.021],CR.look.metal,[r,0,0]);
  }
  mir(sd=>{
    const f=F[sd],metal=CR.look.bracket;
    for(const foot of [N.foot,N.aFoot,N.stay]){
      const [x,y,z]=at(foot,sd);
      ckBox(cab,[x,y-.006,z],[.094,.015,.101],metal);
      if(detail)for(const s of [-1,1])for(const t of [-1,1]){
        const a=x+s*.032,b=z+t*.034;
        ckCyl(cab,[a,y,b],[a,y+.008,b],.006,CR.look.metal,6,true);
      }
    }
    for(const [a,b,t,h] of [[f.aLow,f.aBase,.08,.86],[N.foot,N.top,.055,.132],
        [f.doorF,N.doorR,.03,.09],[f.doorF,N.doorR,.918,.977],[N.top,N.stay,.06,.15]]){
      const pt=u=>at(cv3.lerp(a,b,u),sd);
      ckCyl(cab,pt(t),pt(h),a===f.aLow?.03:.024,IN.skin,cs,true);
      if(detail)for(const v of [t+.012,h-.014])ckCyl(cab,pt(v),pt(v+.008),a===f.aLow?.031:.025,metal,cs,false);
    }
  });
}
function yaSeat208(g, back, rows, o, sd, limit, outMax, steps, w, slot) {
  if (g.lod) return;
  const cord = [.099,.103,.113], fabric = [.034,.037,.046], binding = [.008,.008,.009];
  const seam = (a,b,r,k) => {
    const axis = cv3.norm(cv3.sub(b,a)), X = cv3.norm(cv3.cross(axis,Math.abs(axis[0])>.95?[0,1,0]:[1,0,0]));
    g.loft([a,b].map(c=>({c,X,Y:cv3.cross(axis,X),rx:r,ry:r,k,w,rh:.82})),5,false,false);
  };
  const cushion = (a,t,h) => [o.x+sd*a,o.cushion+h,o.back+.02+t*(o.front-o.back-.02)];
  const rib = (point,start,end) => {
    let previous;
    for(const [u,h] of [[0,.004],[.1,.012],[.5,.016],[.89,.012],[1,.004]]) {
      const row=[-1,-.8,0,.8,1].map(t=>g.v(point(.126*t,ckLerp(start,end,u),h+.007*t*t),fabric,.96,w));
      if(previous)for(let j=1;j<row.length;j++)g.quad(previous[j-1],previous[j],row[j],row[j-1]);
      previous=row;
    }
  };
  for(let i=0;i<5;i++){
    rib(back,.045+i*(slot-.098)/5,.042+(i+1)*(slot-.098)/5);
    rib(cushion,.16+i*.156,.313+i*.156);
  }
  // A shallow separate head cushion sits above the shoulder cut-outs.
  const pad=[[o.Lb-.18,.09,.009],[o.Lb-.153,.107,.018],[o.Lb-.066,.106,.023],[o.Lb-.038,.087,.012]];
  g.loft(pad.map(([v,rx,ry])=>({c:back(0,v,.01),X:[1,0,0],Y:[0,Math.sin(o.a),Math.cos(o.a)],rx,ry,w,k:fabric,rh:.94,sq:.38})),12,false,true);
  for(const s of [-1,1]){
    let last;
    for(const [v,r,d] of rows){
      const tip=back(s*(Math.min(r,s>0?outMax-.028:r)+.003),v,d+.006);
      if(last)seam(last,tip,.0028,cord);
      last=tip;
    }
    last=null;
    for(const [t,h,d] of steps){
      const tip=cushion(s*((s>0?limit:.225)-.025),t,h-d+.001);
      if(last)seam(last,tip,.0028,cord);
      last=tip;
    }
    const edge=[[-.039,-.026],[.039,-.026],[.047,-.017],[.047,.017],[.039,.026],[-.039,.026],[-.047,.017],[-.047,-.017]]
      .map(([a,v])=>back(s*.081+a,slot+v,.013));
    edge.forEach((a,i)=>seam(a,edge[(i+1)%8],.004,binding));
  }
}
CK_CABIN.yawlCab = o => {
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
  if (dash?.ya208 && !dash.ya208.value) dash.ya208.value = yaPrint208();
  const uv = ([u, v, w, h], s, t, light) => [(u + w * s) / 2048, (512 - v - h * t) / 512, 53, light];
  // A printed rectangle in any plane, from its top left along its right and down vectors.
  const decal = (tile, origin, right, down, light = 0) => {
    const point = (s, t) => origin.map((v, i) => v + right[i] * s + down[i] * t);
    const coord = (a, b, n) => (0.5 + (n - 1) * ckDot(a, b) / ckDot(b, b)) / n;
    cab.begin('panel', null, false, true);
    const rect = YA_PRINT208[tile];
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
  const edge=.648,shadow=col('#090a0b'),bead=col('#48494b');
  const pad=(profile,a,b,k)=>ckPrism(cab,profile.map(([d,y])=>[z-d,top-y]),a,b,k);
  // Flat padded dash with a rolled lip, three deep driver-side wells,
  // a transverse woodgrain switch rail and a full-width lower return.
  pad([[-.275,.018],[-.016,.017],[.005,.035],[.005,.207],[-.04,.232],[-.208,.24]],-edge,edge,black);
  pad([[-.274,.014],[-.245,-.001],[-.037,-.006],[.012,-.003],[.024,.006],[.027,.02],[.022,.031],[-.235,.043]],-edge,edge,IN.dash);
  pad([[-.067,.015],[.021,.015],[.024,.158],[.012,.164],[-.038,.169]],.115,.568,IN.dash);
  pad([[-.044,.218],[.032,.217],[.043,.23],[.041,.242],[.029,.249],[-.082,.254]],-edge,edge,IN.dash);
  block(0,.194,1.292,.061,.02,black,.005);
  print('wood',0,.194,1.286,.053,.026);
  block(0,.164,1.285,.004,.008,trim,.019);
  // Glove box, lock and the shadow under its lid.
  block(-.335,.095,.441,.142,.016,shadow,.005);
  block(-.335,.094,.429,.131,.019,IN.dash,.005);
  stud(-.335,.067,.018,.024,.031,black,16);stud(-.335,.067,.011,.031,.036,alloy,14);
  block(-.335,.067,.012,.002,.003,black,.036);
  for(const s of [-1,1]){
    const x=s*.603;
    block(x,.093,.076,.134,.014,bead,.005);
    block(x,.093,.067,.124,.015,shadow,.007);
    if(s>0)continue;
    if(detail)for(let i=0;i<10;i++)block(x,.044+i*.011,.058,.003,.007,IN.dash,.021);
    block(x,.092,.004,.118,.008,trim,.024);
    block(x,.09,.026,.009,.008,black,.028);
  }
  for(const x of [-.338,.37]){
    const y=top+.005;
    ckBox(cab,[x,y,z+.114],[.11,.004,.047],black);
    if(detail)for(let i=-4;i<=4;i++)ckBox(cab,[x+.011*i,y+.003,z+.114],[.004,.004,.044],bead);
  }
  ckBox(cab,[0,top+.005,z+.109],[.189,.004,.109],black);
  for(const s of [-1,1]){
    ckBox(cab,[.094*s,top+.008,z+.109],[.005,.01,.113],IN.dash);
    ckBox(cab,[0,top+.008,z+.109+.054*s],[.187,.01,.005],IN.dash);
  }
  // Separate rotary heater controls and thin horizontal outlet slats.
  block(0,.095,.226,.143,.022,black,.006);
  print('heater',0,.096,.22,.128,.029,.67);
  for(const [i,x] of [.071,0,-.071].entries()){
    stud(x,.092,.024,.029,.037,bead,20);
    stud(x,.092,.021,.037,.055,black,20);
    const r=[-.62,.86,-1.25][i];
    ckBox(cab,p(x,.092,.056),[.011,.04,.006],IN.dash,[0,0,r]);
    ckBox(cab,p(x-.012*Math.sin(r),.092-.012*Math.cos(r),.059),[.003,.011,.002],IN.paper,[0,0,r]);
  }
  block(0,.14,.009,.021,.011,bead,.03);
  // Rocker switches and individual tell-tales on the driver's rail.
  print('switches',.457,.194,.266,.05,.028,.68);
  for(let j=0;j<7;j++){
    const x=.57-.038*j;
    ckBox(cab,p(x,.197,.036),[.021,.029,.013],j===6?red:IN.dash,[j%3?.22:-.22,0,0]);
    block(x,.195,.012,.002,.002,IN.paper,.044);
  }
  for(const [x,k,id] of [[.296,'#3c9241',2],[.274,'#296fda',3],[.252,'#c31c14',5]]){
    stud(x,.19,.008,.026,.032,black);
    cab.glow=[...col(k).map(v=>v*3),id];stud(x,.19,.0055,.032,.034,col(k));cab.glow=null;
  }
  for(const x of [.199,.16,.12,-.565,-.599]){
    stud(x,.192,.013,.026,.031,alloy);
    ckCyl(cab,p(x,.192,.031),p(x,.184,.055),.005,black,8,true);
  }
  ckCyl(cab,xfS([0,0,.056]),xfS([0,0,.208]),.037,black,18,true);
  for(const s of [-1,1]){
    ckCyl(cab,xfS([s*.023,0,.112]),xfS([s*.169,.017,.092]),.006,black,8,false);
    ckCyl(cab,xfS([s*.13,.012,.098]),xfS([s*.181,.018,.09]),.011,IN.dash,10,true);
  }
  cab.tag='';
const aux=[];
  // 'front' is the depth of the dial itself measured toward the seats.
  function clock(key,x,y,r,front,lip,bright=false){
    const n=detail?40:14,center=p(x,y,front);
    const at=(j,t,d)=>p(x-r*t*Math.cos(j*2*Math.PI/n),y-r*t*Math.sin(j*2*Math.PI/n),d);
    const wall=[[1.11,.019],[1.1,lip-.003],[1.066,lip+.001],[1,lip],[.973,lip-.004],[.955,front-.001]];
    cab.begin('gauge',null,false,true);
    for(let j=0;j<n;j++)for(let i=1;i<wall.length;i++){
      const a=wall[i-1],b=wall[i];
      cab.quad(at(j,...a),at(j+1,...a),at(j+1,...b),at(j,...b),i===3?(bright?alloy:bead):i===2?IN.dash:black);
    }
    cab.end();
    cab.begin('gauge',null,false,true);
    cab.dial=q=>uv(YA_PRINT208[key],.5-(q[0]-x)/(2*r),.5-(q[1]-center[1])/(2*r),1.18);
    for(let j=0;j<n;j++)cab.tri(center,at(j,.98,front),at(j+1,.98,front),IN.face);
    cab.dial=null;cab.end();
  }
  function hand(x,y,r,dial,depth,bone=0,k=IN.needle){
    const axis={pos:p(x,y,depth),rot:[0,Math.PI,0],dial};
    if(!bone){bone=7+aux.length;aux.push(axis)}
    cab.bone=bone;cab.glow=[1,.32,.025,1];
    const v=(a,h)=>p(x+a*r,y-h*r,depth);
    cab.begin('needle',p(x,y,depth-.001),false);
    cab.quad(v(-.054,-.13),v(-.022,1),v(.022,1),v(.054,-.13),k);
    cab.end();cab.glow=null;cab.bone=0;
    stud(x,y,.005,depth+.0001,depth+.002,alloy,12);
    stud(x,y,.0038,depth+.002,depth+.0027,black);
    return axis;
  }
  const left=xd+.127,right=xd-.127;
  clock('combined',left,.09,.055,.026,.053);
  hand(left+.031,.092,.029,20,.029);
  hand(left-.031,.092,.029,21,.029);
  // The small projecting tach sits inside a full-size instrument well.
  stud(xd,.09,.062,.024,.028,black,32);
  stud(xd,.09,.057,.028,.035,shadow,32);
  stud(xd,.09,.044,.035,.068,IN.dash,32);
  clock('tach',xd,.09,.039,.069,.076,true);
  const tach=hand(xd,.09,.033,1,.071,2);
  clock('speed',right,.09,.056,.026,.053);
  const boost=hand(right,.09,.046,2,.029,3);
  digits(right,.077,.036,.0066,.027,2);
  digits(right,.103,.034,.0065,.027,3);
  for(const [i,key] of ['pressure','oil'].entries()){
    const y=.061+.061*i;
    clock(key,.604,y,.026,.038,.044,true);
    hand(.604,y,.02,23+i,.04,0,i?red:IN.needle);
  }
  // A separate pressure pod stands above the fascia at the left edge.
  const x=.546,y=-.053;
  block(x,-.009,.079,.012,.068,black,-.04);
  block(x,-.024,.022,.026,.024,trim,-.01);
  stud(x,y,.037,-.041,.023,IN.dash,32);
  clock('turbo',x,y,.034,.027,.036,true);
  hand(x,y,.026,22,.03,0,IN.paper);
  // Brown cased rally computer. The two windows use the stage and split counters.
  const nav=-.397;
  block(nav,.23,.207,.101,.071,col('#492f25'),.023);
  block(nav,.23,.201,.095,.004,col('#38241c'),.094);
  print('computer',nav,.23,.196,.09,.099,.33);
  for(const [h,channel] of [[.205,1],[.231,3]])digits(nav+.048,h,.072,.015,.1,channel);
  const keys=[col('#317ed3'),col('#169269'),red];
  for(let j=0;j<4;j++){
    const y=.199+j*.0197;
    stud(nav-.081,y,.007,.1,.106,keys[j<2?0:1],10);
    for(let k=0;k<3;k++){
      const x=nav-.031-.017*k;
      if(!j)stud(x,y,.0065,.1,.105,red,10);
      else block(x,y+.005,.012,.0015,.003,trim,.1);
    }
    stud(nav+.082-.019*j,.263,.0067,.1,.106,keys[0],10);
  }
  const wire=(path,r,k)=>{for(let i=1;i<path.length;i++)ckCyl(cab,path[i-1],path[i],r,k,6,false)};
  // Open fuse clips, relay cans, spade connectors and coloured wire loops.
  block(nav,.351,.195,.164,.018,IN.floor,-.006);
  print('fuse',nav+.024,.319,.128,.049,.013);
  const colours=['#bd4432','#d9b33a','#24795a','#476aac','#999694','#241e21'].map(v=>col(v));
  for(let i=0;i<6;i++){
    const x=nav+.077-.021*i;
    block(x,.319,.014,.021,.017,i%2?IN.paper:red,.014);
    for(const y of [.306,.332])block(x,y,.015,.006,.018,alloy,.014);
  }
  for(const [i,[x,y]] of [[-.327,.379],[-.385,.379],[-.444,.379],[-.469,.31]].entries()){
    block(x,y-.027,.021,.018,.005,trim,.012);
    stud(x,y-.032,.004,.017,.019,black);
    block(x,y,.038,.041,.032,alloy,.016);
    block(x,y+.025,.035,.013,.029,black,.016);
    if(detail)for(let j=-1;j<=1;j++){
      const a=x+.01*j,h=y+.05+.004*j;
      block(a,y+.036,.007,.012,.008,IN.paper,.022);
      wire([p(a,y+.04,.025),p(a,h,.025),p(a-.015,h+.016,.019),p(a-.038,h+.011,.011),p(x-.041,.278,.006)],.0025,colours[(i+j+6)%6]);
    }
  }
  if(detail){
    wire([p(.195,.217,.017),p(.206,.266,.025),p(.185,.349,.036),p(.132,.376,.037),p(.11,.27,.012)],.005,black);
    wire([p(nav,.264,.054),p(nav-.134,.304,.051),p(-.574,.412,.019),p(-.58,.51,-.028)],.006,black);
  }
  yaTrim208(o);
  return {tach,boost,aux};
};
function yaTrim208({cab,col,IN,seatZ,floorY,cabF,CR,detail,leverBase}){
  const black=IN.skin,metal=col('#9ca2a2'),red=col('#c12714'),vinyl=col('#702f2b');
  const box=(x,h,z,w,t,l,k,rx=0)=>ckBox(cab,[x,floorY+h,z],[w,t,l],k,[rx,0,0]);
  const tube=(a,b,r,k,n=8)=>ckCyl(cab,a,b,r,k,n,true);
  box(0,.222,cabF+.018,1.298,.474,.024,IN.floor);
  box(0,.001,-.075,1.387,.017,1.389,IN.floor);
  box(0,.062,-.037,.169,.101,1.171,IN.shell);
  box(leverBase[0],.112,leverBase[2],.167,.013,.157,black);
  // Ignition cylinder between the seats, behind the four-speed lever.
  box(.022,.115,-.133,.138,.027,.195,IN.dash);
  const lock=(a,b,r,k)=>tube([0,floorY+a,-.125],[0,floorY+b,-.125],r,k,14);
  lock(.125,.135,.025,black);lock(.134,.144,.017,metal);lock(.14,.145,.009,IN.skin);
  box(0,.154,-.125,.018,.024,.004,metal);
  box(0,.171,-.126,.035,.017,.009,black);
  // The extinguisher lies lengthwise under the passenger's knees.
  const tank=(a,b,r,k)=>tube([-.168,floorY+.092,a],[-.168,floorY+.092,b],r,k,18);
  tank(.068,.4,.062,red);tank(.056,.07,.057,red);tank(.046,.057,.044,red);
  tank(.393,.42,.049,red);tank(.419,.469,.017,metal);
  tank(.18,.3,.063,col('#e8b424'));
  box(-.168,.153,.242,.032,.006,.083,black);
  box(-.168,.126,.425,.017,.013,.095,red);
  for(const z of [.128,.34]){
    tank(z-.01,z+.01,.065,metal);
    box(-.168,.028,z,.142,.031,.023,black);
  }
  // Pressed steel footwells, seat runners and uncarpeted rear load floor.
  box(0,.053,-.84,1.205,.1,.314,IN.floor);
  box(0,.193,-1.167,1.182,.036,.473,IN.floor,.48);
  box(0,.313,-1.576,1.06,.032,.465,IN.shell);
  for(const s of [-1,1]){
    box(s*.584,.217,-1.43,.115,.291,.46,IN.shell);
    // Reinforced tops of the wheel housings under the rear stay feet.
    box(s*.558,.409,-1.472,.153,.163,.275,IN.shell);
    box(s*.672,.238,.496,.107,.461,.202,IN.floor);
    box(s*.728,.072,-.139,.097,.117,1.158,IN.shell);
    box(s*.654,.246,-.953,.145,.453,.595,IN.shell);
    box(s*.404,.019,.317,.451,.014,.44,IN.floor);
    for(const t of [-1,1]){
      const x=s*.364+t*.207;
      box(x,.052,seatZ+.249,.041,.043,.47,black);
      if(detail)for(const z of [seatZ+.115,seatZ+.429]){
        box(x,.093,z,.009,.09,.07,metal);
        tube([x-.011,floorY+.111,z],[x+.011,floorY+.111,z],.009,black,6);
      }
    }
    if(detail)for(let i=-2;i<=2;i++){
      box(s*.419+.061*i,.027,.321,.013,.005,.279,black);
      box(s*.292+.06*i,.33,-1.582,.022,.009,.393,IN.floor);
    }
    // Oxblood door cards with pressed ribs, bright handles and manual winders.
    cab.tag='hold';
    const card=(x,h,z,w,l,t,k,a=0)=>box(s*x,h,z,w,t,l,k,a);
    const boss=(h,z,r,x,k)=>tube([s*.745,floorY+h,z],[s*x,floorY+h,z],r,k,14);
    card(.753,.333,-.116,.022,1.058,.531,vinyl);
    card(.751,.603,-.116,.037,1.06,.039,black);
    card(.739,.522,-.116,.009,1.036,.005,metal);
    for(const h of [.106,.142,.313,.347])card(.74,h,-.117,.008,1.021,.011,col('#522221'));
    card(.732,.458,.114,.023,.165,.049,black);
    card(.715,.462,.119,.014,.116,.015,metal);
    card(.715,.365,-.159,.062,.347,.045,black);
    card(.706,.401,-.046,.05,.14,.035,black,-.65);
    boss(.397,.254,.026,.71,black);
    card(.706,.353,.218,.012,.119,.015,metal,-.9);
    boss(.308,.181,.015,.684,black);
    if(detail)for(const h of [.099,.49])for(const z of [-.603,.376])boss(h,z,.006,.735,metal);
    cab.tag='';
  }
}
