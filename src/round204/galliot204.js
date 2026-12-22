// Build 204 · Galliot V8. C107 dashboard and works rally equipment.
// Metres in body space. +X to the left of the car, +Z to the nose.
function glCockpit204() {
  return { parts:'galliotCab', cluster:true, speedo:260, trip:true, halda:false,
    wheelDrop:.32, cage:'galliot', dashHeight:.236, lever:'auto',
    inner:{dash:'#282a2e',shell:'#303239',floor:'#363942',tunnel:'#242529',cage:'#aaaeb0',needle:'#ff9023'},
    leverAt:[[-.01,.216,.485],[-.01,.379,.477]],hbAt:[[.112,.154,.192],[.112,.238,.383]] };
}

// Pointer angles are clockwise from twelve. The works tach is rotated so the
// 60 mark is at nine o'clock. Keep the sweep continuous through six o'clock.
function glAngle204(type,u) {
  const v=clamp(u,0,1);
  return Math.PI/180*(type===1?42+266*v:type===2?-141+282*v:
    type===20?319+82*v:type===21?205+59*v:type===22?155-59*v:
    type===26?-141+282*v:type===27?360*v:-67+134*v);
}
function glValue204(d,s,time) {
  // Fuel load, gearbox temperature and final-drive temperature are not simulated.
  // For those indicators use a fixed display, without inventing telemetry.
  const u=d===20?.73:d===21?((s.Tc??85)-40)/80:d===22?(s.oilP??0)/3:
    d===23?((s.oilT??90)-50)/100:d===24?.26:d===25?.31:
    d===26?((s.speed??0)-40)/110:Math.max(0,time)/43200%1;
  return -glAngle204(d,u);
}
const GL_PRINT204={
  panel:[0,328,416,184],fuse:[426,332,336,78],lamps:[426,420,336,56],
  gate:[776,326,152,182],nav:[942,326,203,170],strip:[1154,326,438,54],
  lights:[1154,390,130,56],bias:[1290,390,290,56],tag0:[1300,15,260,48],tag1:[1300,68,260,48],tag2:[1300,121,260,48],pocket:[1612,270,429,138],vent:[1612,415,429,94]
};
function glPrint204() {
  if (glPrint204.tex) return glPrint204.tex;
  if (typeof document === 'undefined' || !document.createElement) return null;
  const cv = document.createElement('canvas');
  cv.width = 2048; cv.height = 512;
  const x = cv.getContext('2d');
  if (!x) return null;
  const ivory='#f2f1dd', red='#f84c31', coal='#101113', blue='#68aade';
  const rect=(a,b,w,h,k)=>{x.fillStyle=k; x.fillRect(a,b,w,h)};
  const disk=(a,b,r,k)=>{x.beginPath(); x.arc(a,b,r,0,Math.PI*2); x.fillStyle=k; x.fill()};
  const text=(s,a,b,h,k=ivory)=>{x.fillStyle=k; x.font='bold '+h+'px Arial,sans-serif'; x.fillText(s,a,b)};
  const line=(a,b,c,d,w,k)=>{x.beginPath(); x.moveTo(a,b); x.lineTo(c,d); x.lineWidth=w; x.strokeStyle=k; x.stroke()};
  x.textAlign='center'; x.textBaseline='middle';
  rect(0,0,2048,512,coal);
  for (let i=0;i<4;i++) {
    x.save(); x.translate(160+320*i,160);
    const shade=x.createRadialGradient(-24,-42,20,0,0,153);
    shade.addColorStop(0,'#25272a');shade.addColorStop(.88,'#17181a');shade.addColorStop(1,'#070809');
    disk(0,0,155,shade);
    const mark=(a,inner,outer,w,k=ivory)=>line(Math.sin(a)*inner,-Math.cos(a)*inner,Math.sin(a)*outer,-Math.cos(a)*outer,w,k);
    const num=(v,a,r,h)=>text(v,Math.sin(a)*r,-Math.cos(a)*r,h);
    if(i===0){
      for(const d of [20,21,22]){
        x.save(); x.translate(...(d===20?[0,17]:d===21?[-20,17]:[20,17]));
        for(let j=0;j<=4;j++){
          const a=glAngle204(d,j/4);
          mark(a,85,101,j%2?3:6);
          if(!(j%2))num([['0','½','1'],['40','80','120'],['0','1.5','3']][d-20][j/2],a,69,16);
        }
        disk(0,0,16,'#404142');x.restore();
      }
      rect(-106,-42,212,23,'#333439');text('E A U',-65,-29,15);text('H U I L E',62,-29,14);
      disk(0,16,13,'#888b8d');
      text('°C',-17,108,14);text('bar',18,108,14);
    }else if(i===1 || i===2){
      const speed=i===1,n=speed?52:14;
      for(let j=0;j<=n;j++){
        const a=glAngle204(speed?2:1,j/n),big=j%(speed?4:2)===0;
        if(!speed&&j>=12)mark(a,118,139,12,red);
        mark(a,big?115:127,139,big?4:2);
        if(big && (j||!speed))num(5*j,a,96,speed?18:24);
      }
      if(speed){
        text('km/h',0,94,16);text('VDO',0,115,12);
        for(const y of [-42,56])rect(-57,y-12,114,24,'#070808');
      }else{text('1/min',0,-64,18);text('×100',0,-43,16)}
    }else{
      for(let j=0;j<=10;j++){
        const a=glAngle204(23,.1*j);mark(a,j%2?111:100,135,5);
        if(!(j%2))num(50+10*j,a,80,19);
      }
      text('°C',0,20,19);text('VDO',0,101,16);
    }
    x.restore();
  }
  const tile=(name,draw)=>{
    const [u,v,w,h]=GL_PRINT204[name];
    x.save();x.translate(u,v);x.beginPath();x.rect(0,0,w,h);x.clip();
    rect(0,0,w,h,'#202226');draw(w,h);x.restore();
  };
  const tag=(s,u,v,w)=>{rect(u-w/2,v-11,w,22,'#424346');text(s,u,v,16)};
  tile('panel',()=>{
    text('ON   ON',54,16,14); text('1   OFF',56,165,14);text('OFF',350,16,14);
    tag('ANTI  BROU',258,13,118);tag('BLOWER',139,105,92);tag('PUMPS',281,105,86);
    text('1',323,121,15);text('2  ON',338,163,14);
  });
  tile('fuse',()=>{
    for(let i=0;i<12;i++){
      const a=14+i*28;rect(a-13,7,26,66,'#dfdacb');rect(a-8,13,16,17,'#64302c');
      disk(a,42,7,coal);text(i%3?'8A':'16A',a,65,11,'#6d3531');
    }
  });
  tile('lamps',()=>{text('⇦     ▣     ≡D    ( ! )             ▣     ▰     ⇨',168,28,22)});
  tile('strip',()=>{
    for(let j=0;j<54;j++){
      const c=47+6*Math.sin(j*.81);
      line(0,j,438,j+4,2,'rgb('+c+',28,19)');
    }
    text('△',192,28,28);text('P',263,28,22);
  });
  tile('lights',()=>text('P H A R E S',64,27,18));
  tile('bias',()=>text('REGLAGE    FREINS',145,27,21));
  for(const [i,s] of ['M O T E U R','P O N T','B O I T E'].entries())tile('tag'+i,()=>{
    rect(0,0,260,48,'#504d43');text(s,130,25,36);
  });
  tile('gate',(w,h)=>{
    rect(4,0,w-8,h,'#57595a');rect(15,0,w-30,h,'#353638');rect(22,7,26,h-14,ivory);
    for(let i=0;i<6;i++){
      const a=89+(i%2?0:15);
      text('PRNDSL'[i],35,21+27*i,19,coal);
      rect(a-13,9+27*i,26,30,coal);if(i)rect(76,27*i,40,16,coal);
    }
  });
  tile('nav',()=>{
    text('SPEEDPILOT',98,12,11);
    for(const s of [0,1]){
      x.save();x.translate(55+s*92,80);
      disk(0,0,47,ivory);disk(0,0,45,'#181a1e');
      const n=s?60:55;
      for(let j=0;j<(s?n:n+1);j++){
        const a=glAngle204(26+s,j/n);
        line(39*Math.sin(a),-39*Math.cos(a),44*Math.sin(a),-44*Math.cos(a),1,ivory);
        if(!(j%5))text(s?j/5||12:40+j*2,33*Math.sin(a),-33*Math.cos(a),8);
      }
      text(s?'HALDA':'SPORTS',0,-13,7);x.restore();
    }
    text('HALMSTAD',124,157,8);
  });
  tile('pocket',(w,h)=>{
    for(let i=0;i<w;i++){
      const c=28+10*Math.sin(i*.21)+5*Math.sin(i*.11);line(i,0,i-16,h,3,'rgb('+c+','+(c+2)+','+(c+5)+')');
    }
    for(let i=0;i<w;i+=9)rect(i,11,6,2,'#97928c');
  });
  tile('vent',(w,h)=>{for(let y=6;y<h;y+=13)rect(0,y,w,7,'#080808')});
  for(let j=0;j<10;j++)text(j,1170+36*j,484,42);
  const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
  return glPrint204.tex=tex;
}

function glWheel204(g,W,weights,L,wl,wd,lo) {
  const z=W.dish, n=lo?14:36, silver=[.65,.66,.64];
  const boss=(steps,k,rh)=>g.loft(steps.map(([d,r])=>({
    c:wl(0,0,z+d),X:wd([1,0,0]),Y:wd([0,1,0]),rx:r,ry:r,w:weights,k,rh
  })),n,false,true);
  // One-piece upholstered spokes with a raised edge. Both sides rotate with the rim.
  for(const a of [.22,Math.PI-.22,-Math.PI/2]){
    const c=Math.cos(a),s=Math.sin(a);
    const point=(r,t,h)=>wl(c*r-s*t,s*r+c*t,z*(W.R-r)/(W.R-.032)+h);
    const sections=[[.03,.037,.014],[.068,.032,.013],[.125,.022,.011],[.156,.02,.012],[W.R,.026,.014]];
    const loft=(f,k,rh)=>g.loft(sections.map(([r,b,h])=>({
      c:point(r,f*b,f?-.009:0),X:wd([-s,c,0]),Y:wd([0,0,1]),rx:f?.002:b,ry:f?.002:h,
      k,w:weights,rh,sq:f?1:.45
    })),f?5:lo?6:12,false,false);
    loft(0,L.spoke,.83);
    if(!lo)for(const f of [-.91,.91])loft(f,L.rim,.61);
  }
  boss([[.027,.041],[.012,.056],[-.017,.06],[-.023,.058],[-.026,.052]],L.rim,.76);
  boss([[-.026,.051],[-.031,.048],[-.034,.031]],L.spoke,.78);
  boss([[-.034,.03],[-.036,.029],[-.036,.027]],silver,.23);
  boss([[-.0361,.027],[-.0366,.026]],L.hub,.55);
  for(const a of [0,2.094395,-2.094395]){
    const v=(r,t,d,k)=>g.v(wl(r*Math.sin(a)+t*Math.cos(a),r*Math.cos(a)-t*Math.sin(a),z-d),k,.25,weights);
    const tail=v(-.003,0,.04,silver),tip=v(.028,0,.0374,silver);
    g.tri(tail,tip,v(.004,.0037,.0375,silver));
    g.tri(tail,v(.004,-.0037,.0375,[.2,.23,.24]),tip);
  }
}
function glLever204(g,lb,lt,d,X,Y,lo,L,w){
  const len=cv3.len(cv3.sub(lt,lb));
  const lathe=(profile,k,rh)=>g.loft(profile.map(([t,r])=>({
    c:cv3.madd(lt,d,t),X,Y,rx:r,ry:r,k,w,rh
  })),lo?8:18,false,true);
  lathe([[-len,.006],[-.041,.006]],L.shaft,.28);
  lathe([[-.086,.009],[-.052,.012],[-.027,.018],[-.01,.028],[.003,.03],[.014,.026],[.021,.015],[.023,.002]],L.grip,.66);
}

function glCage204({ cab, IN, N, F, at, mir, tube, cs, CR, onLeg, detail }) {
  const bar = onLeg(N.foot, N.top, N.foot[1] + 0.63);
  tube(at(bar, 1), at(bar, -1), 0.019, IN.cage, cs);
  // From the fixed ends of crewHarness, through the seat slots and around the transverse tube.
  for (const J of [CR.J.D, CR.J.C]) for (const s of [-1, 1]) {
    const a = cv3.at(J.H, J.X, J.U, J.F, s * 0.075 * J.k, 0.6 * J.k, -0.24 * J.k);
    const b = [a[0], bar[1] + 0.019, bar[2]];
    const len = Math.hypot(b[1] - a[1], b[2] - a[2]);
    ckBox(cab, cv3.lerp(a, b, 0.5), [0.065 * J.k, 0.003, len], CR.look.belt, [Math.atan2(b[1] - a[1], a[2] - b[2]), 0, 0]);
    ckCyl(cab, [b[0] - 0.032, bar[1], bar[2]], [b[0] + 0.032, bar[1], bar[2]], 0.021, CR.look.belt, cs, false);
  }
  mir(sd => {
    const f=F[sd];
    // Clamp joints at the foot of the front leg and the ends of the sill tube.
    if(detail)for(const [a,b,t] of [[f.doorF,N.doorR,.023],[f.doorF,N.doorR,.932],
        [N.foot,N.top,.14],[N.top,N.stay,.15],[N.top,N.stay,.79],[f.aBase,f.leg[0],.33]]){
      const v=u=>at(cv3.lerp(a,b,u),sd);
      ckCyl(cab,v(t),v(t+.045),.0235,CR.look.bracket,cs,true);
      const [x,y,z]=v(t+.022);
      ckCyl(cab,[x-.026,y,z],[x+.026,y,z],.005,CR.look.metal,6,true);
    }
    for (const foot of [N.foot, N.aFoot]) {
      const [x, y, z] = at(foot, sd);
      ckBox(cab, [x, y + 0.01, z], [0.092, 0.016, 0.094], CR.look.bracket);
      if (detail) for (const s of [-1, 1]) ckCyl(cab, [x, y + 0.018, z + 0.034 * s], [x, y + 0.023, z + 0.034 * s], 0.006, CR.look.metal, 6, true);
    }
  });
}


function glSeat204(g, back, rows, o, sd, limit, outMax, steps, w, slot) {
  if (g.lod) return;
  const cord = [.026,.029,.034], fabric = [.016,.018,.022], binding = [.008,.008,.009];
  const seam = (a,b,r,k) => {
    const axis = cv3.norm(cv3.sub(b,a)), X = cv3.norm(cv3.cross(axis,Math.abs(axis[0])>.95?[0,1,0]:[1,0,0]));
    g.loft([a,b].map(c=>({c,X,Y:cv3.cross(axis,X),rx:r,ry:r,k,w,rh:.82})),5,false,false);
  };
  const cushion = (a,t,h) => [o.x+sd*a,o.cushion+h,o.back+.02+t*(o.front-o.back-.02)];
  const rib = (point,start,end) => {
    let previous;
    for(const [u,h] of [[0,.004],[.1,.012],[.5,.016],[.89,.012],[1,.004]]) {
      const row=[-1,-.8,0,.8,1].map(t=>g.v(point(.117*t,ckLerp(start,end,u),h+.007*t*t),fabric,.96,w));
      if(previous)for(let j=1;j<row.length;j++)g.quad(previous[j-1],previous[j],row[j],row[j-1]);
      previous=row;
    }
  };
  for(let i=0;i<3;i++){
    rib(back,.045+i*(slot-.098)/3,.042+(i+1)*(slot-.098)/3);
    rib(cushion,.218+i*.245,.46+i*.245);
  }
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

CK_CABIN.galliotCab = o => {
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
  if (dash?.gl204 && !dash.gl204.value) dash.gl204.value = glPrint204();
  const uv = ([u, v, w, h], s, t, light) => [(u + w * s) / 2048, (512 - v - h * t) / 512, 51, light];
  // A printed rectangle in any plane, from its top left along its right and down vectors.
  const decal = (tile, origin, right, down, light = 0) => {
    const point = (s, t) => origin.map((v, i) => v + right[i] * s + down[i] * t);
    const coord = (a, b, n) => (0.5 + (n - 1) * ckDot(a, b) / ckDot(b, b)) / n;
    cab.begin('panel', null, false, true);
    const rect = GL_PRINT204[tile];
    cab.dial = v => { const q = ckSub(v, origin); return uv(rect, coord(q, right, rect[2]), coord(q, down, rect[3]), light); };
    cab.quad(origin, point(0, 1), point(1, 1), point(1, 0), IN.face);
    cab.dial = null; cab.end();
  };
  const print = (tile, x, down, w, h, d, light) => decal(tile, p(x + w / 2, down - h / 2, d), [-w, 0, 0], [0, -h, 0], light);

  const digits = (x, y, w, h, d, channel) => {
    cab.begin('screen', p(x, y, 0), false);
    cab.dial = q => [0.5 - (q[0] - x) / w, 0.5 + (q[1] - top + y) / h, 52, channel];
    const pt = (i, j) => p(x + i * w / 2, y + j * h / 2, d);
    cab.quad(pt(1, -1), pt(1, 1), pt(-1, 1), pt(-1, -1), IN.face);
    cab.dial = null; cab.end();
  };

  const charcoal=col('#35373b'),edge=.654;
  cab.tag='hold';
  const pad=(poly,a,b,k)=>ckPrism(cab,poly.map(([d,y])=>[z-d,top-y]),a,b,k);
  pad([[-.259,.06],[-.211,.012],[-.023,.012],[.008,.038],[.009,.243],[-.111,.258]],-edge,edge,black);
  // The C107 has one long padded rail with a small droop towards the passenger door.
  pad([[-.232,.017],[-.201,.005],[-.066,-.002],[-.018,-.002],[.008,.003],[.019,.016],
       [.023,.037],[.023,.088],[.019,.108],[.011,.119],[-.043,.123]],-edge,.161,IN.dash);
  pad([[-.23,.025],[-.153,.002],[-.012,.002],[.016,.017],[.023,.038],[.02,.112],[-.039,.117]],.553,edge,IN.dash);
  const profile=[[.146,.065,.029],[.151,.004,.047],[.169,-.027,.057],[.198,-.048,.067],
    [.253,-.063,.075],[.309,-.07,.081],[xd,-.073,.083],[.445,-.068,.078],[.51,-.051,.068],
    [.547,-.028,.057],[.568,.001,.044],[.576,.064,.03]];
    const section = ([x,h,d]) => [[.137,.01],[.12,.019],[h+.021,.019],[h+.018,d-.005],
      [h+.013,d],[h+.006,d+.001],[h,d-.007],[h-.003,d-.024],[h+.002,-.019],[.003,-.157],[.044,-.16],[.137,-.026]]
    .map(([down,depth])=>p(x,down,depth));
  cab.begin('hood',null,true,true);
  for(let i=1;i<profile.length;i++){
    const a=section(profile[i-1]),b=section(profile[i]);
    for(let j=0;j<a.length;j++) {
      const k=(j+1)%a.length;
      cab.quad(a[j],a[k],b[k],b[j],j<3?black:IN.dash);
    }
  }
  for(const row of [profile[0],profile.at(-1)]) {
    const a=section(row);
    const cap=(j,k,l)=>cab.tri(a[j],a[row===profile[0]?l:k],a[row===profile[0]?k:l],IN.dash);
    for(let j=3;j<8;j++)cap(2,j,j+1);
    for(const [j,k] of [[1,2],[2,8],[8,9],[9,10],[10,11]])cap(0,j,k);
  }
  cab.end();

  block(.361,.108,.417,.059,.009,IN.dash,.011);
  if(detail){
    // Glove-box inset, latch, hinge line and lower return.
    block(-.37,.164,.368,.006,.014,charcoal,.01);
    block(-.37,.251,.364,.004,.011,black,.01);
    block(-.329,.235,.076,.009,.016,black,.02);
    block(-.329,.234,.062,.003,.003,trim,.036);
  }
  block(0,.138,1.295,.039,.008,trim,.01);
  block(0,.138,1.289,.034,.005,col('#4b291c'),.018);
  for(const s of [-1,1]){
    const a=s*.608;
    stud(a,.063,.044,.022,.031,black,28);
    stud(a,.063,.038,.031,.032,trim,24);
    stud(a,.063,.036,.032,.033,black,24);
    if(detail)for(let j=-3;j<=3;j++)block(a,.063+j*.009,.065-.003*j*j,.003,.004,charcoal,.033);
    if(detail){
      ckBox(cab,[s*.362,top-.001,z+.148],[.34,.005,.022],black);
      for(let j=-4;j<=4;j++)ckBox(cab,[s*.362+j*.037,top+.002,z+.148],[.003,.003,.019],charcoal);
      print('vent',a,.2,.083,.066,.011);
    }
  }
  block(-.37,.207,.361,.096,.006,IN.dash,.01);
  stud(-.518,.196,.012,.016,.027,black,12);
  print('strip',-.012,.138,.39,.032,.024);
  print('lamps',xd,.108,.32,.02,.0215,.6);
  cab.tag='';
    const aux=[];
  // Recessed printed face behind a rolled rim and a rubber mounting sleeve.
  function face(x,y,r,i) {
    const n=detail?40:14, center=p(x,y,.032);
    const at=(j,t,d)=>p(x-r*t*Math.cos(j*2*Math.PI/n),y-r*t*Math.sin(j*2*Math.PI/n),d);
    const lip=detail?[[1.09,.018],[1.08,.033],[1.04,.038],[1,.039],[.967,.037],[.954,.031]]:[[1.08,.018],[1.04,.038],[.955,.037]];
    cab.begin('gauge',null,false,true);
    for(let j=0;j<n;j++) for(let k=1;k<lip.length;k++){
      const a=lip[k-1], b=lip[k];
      cab.quad(at(j,...a),at(j+1,...a),at(j+1,...b),at(j,...b),k===3?alloy:k===2?charcoal:black);
    }
    cab.end();
    cab.begin('gauge',null,false,true);
    cab.dial=q=>uv([320*i,0,320,320],.5-(q[0]-x)/(2*r),.5-(q[1]-center[1])/(2*r),1.2);
    for(let j=0;j<n;j++)cab.tri(center,at(j,.974,.032),at(j+1,.974,.032),IN.face);
    cab.dial=null; cab.end();

  }
  function hand(x,y,r,dial,bone=0,depth=.034,length=.85){
    const center=p(x,y,depth),axis={pos:center,rot:[0,Math.PI,0],dial};
    if(!bone){bone=7+aux.length;aux.push(axis)}
    cab.bone=bone;cab.glow=[1,.24,.015,1];
    const b=(u,v)=>p(x+u*r,y-v*r,depth);
    cab.begin('needle',p(x,y,depth-.001),false);
    cab.quad(b(-.048,-.12),b(-.021,length),b(.021,length),b(.048,-.12),IN.needle);
    cab.end();cab.glow=null;cab.bone=0;
    stud(x,y,r*.108,depth+.0001,depth+.002,trim,10);
    return axis;
  }
  face(xd+.133,.039,.054,0);face(xd,.03,.063,1);face(xd-.133,.039,.054,2);
  const tach=hand(xd-.133,.039,.054,1,2),boost=hand(xd,.03,.063,2,3);
  digits(xd,.0135,.043,.008,.0326,2);
  digits(xd,.052,.04,.008,.0326,3);
  hand(xd+.133,.045,.039,20);
  hand(xd+.14,.045,.035,21);hand(xd+.126,.045,.035,22);
  // Three oil temperature dials occupy the central ventilation outlets.
  for(const [i,a] of [.091,0,-.091].entries()){
    // The auxiliary clocks sit inside the flared sockets of the old centre vents.
    if(detail){
      const pt=(j,r,d)=>p(a-r*Math.cos(j*Math.PI/18),.06-r*Math.sin(j*Math.PI/18),d);
      const lip=[[.045,.022],[.044,.028],[.042,.034],[.04,.036],[.038,.035]];
      cab.begin('socket',null,false,true); // Open trim seated against the fascia and gauge rim.
      for(let j=0;j<36;j++)for(let k=1;k<lip.length;k++){
        const u=lip[k-1],v=lip[k];
        cab.quad(pt(j,...u),pt(j+1,...u),pt(j+1,...v),pt(j,...v),k===3?charcoal:IN.dash);
      }
      cab.end();
    }
    face(a,.06,.037,3);hand(a,.06,.037,23+i);
    if(detail)print('tag'+i,a,.075,.046,.009,.0327,.7);
  }
  for(const [x,k,id] of [[.472,'#205633',2],[.403,'#184baf',3],[.272,'#a13424',5]]){
    cab.glow=[...col(k).map(v=>v*4),id];stud(x,.108,.004,.022,.024,col(k));cab.glow=null;
  }
  const wire=(path,r,k,n=8)=>{for(let j=1;j<path.length;j++)ckCyl(cab,path[j-1],path[j],r,k,n,false)};
  ckCyl(cab,xfS([0,0,.068]),xfS([0,0,.226]),.044,black,18,true);
  ckCyl(cab,xfS([.026,.004,.13]),xfS([.158,.035,.091]),.005,black,8,false);
  ckCyl(cab,xfS([.127,.027,.1]),xfS([.183,.041,.084]),.012,IN.dash,12,true);
  // Rotary lighting control, PHARES push switch, ignition and hazard pull.
  for(const [a,y,r,k] of [[.564,.134,.016,black],[.581,.183,.012,IN.paper],[.229,.195,.018,trim],[-.164,.139,.014,red]]){
    stud(a,y,r+.006,.018,.027,black,16);stud(a,y,r,.027,.045,k,16);
  }
  if(detail){
    print('lights',.582,.212,.061,.019,.02);
    block(.23,.195,.017,.004,.003,black,.045);
    block(.564,.134,.008,.029,.023,IN.dash,.044);
    block(-.086,.138,.096,.009,.004,black,.024);block(-.091,.138,.018,.013,.011,trim,.028);
  }
  // Under-dash console. Two rows of porcelain breakers bracket the relay plate.
  block(0,.309,.253,.316,.223,black,-.209);
  block(0,.301,.245,.288,.019,IN.dash,.014);
  block(0,.301,.23,.136,.012,trim,.033);
  print('panel',0,.301,.226,.133,.046);
  for(const y of [.197,.41]){
    block(0,y,.201,.054,.014,black,.033);
    print('fuse',0,y,.168,.04,.048);
    if(detail)for(let i=0;i<12;i++)stud(.077-.014*i,y+.002,.0032,.048,.057,charcoal,6);
  }
  for(const [a,y,r] of [[.038,.262,.009],[-.027,.262,.008],[.039,.336,.012],[0,.336,.009],[-.041,.336,.012]]){
    stud(a,y,r+.003,.046,.052,alloy,10);
    stud(a,y,r,.052,.054,black,12);
    ckCyl(cab,p(a,y,.054),p(a,y-.009,.078),r*.48,alloy,8,true);
    stud(a,y-.009,r*.68,.074,.08,black);
  }
  stud(0,.301,.005,.046,.05,col('#287e80'));
  if(detail){
    for(const u of [-.116,.116]){
      block(u,.306,.011,.252,.014,black,.034);
      block(u,.207,.014,.037,.008,trim,.048);
      block(u,.404,.014,.034,.008,trim,.048);
    }
    wire([p(-.118,.232,.031),p(-.143,.247,.044),p(-.14,.333,.038),
      p(-.127,.347,.042),p(-.115,.35,.037)],.004,black);
  }
  for(const s of [-1,1]){
    const a=s*.08;
    block(a,.301,.019,.085,.008,black,.046);
    block(a,.301-s*.036,.022,.008,.035,charcoal,.054);
    if(detail)for(const y of [.24,.361,.172,.432])stud(s*.105,y,.0035,.046,.048,alloy,6);
  }
  // Speedpilot, clock hand driven by stage time, distance from the trip counter.
  const nx=-.373;
  block(nx,.217,.179,.128,.039,IN.dash,.016);
  block(nx,.217,.167,.119,.007,trim,.055);
  print('nav',nx,.217,.164,.117,.063,.53);
  hand(nx+.0376,.2135,.035,26,0,.064,.88);
  hand(nx-.0368,.2135,.035,27,0,.064,.75);
  digits(nx+.038,.252,.048,.01,.064,1);
  for(const [a,y] of [[.069,.18],[-.067,.18],[.066,.265],[-.067,.265],[0,.264]]){
    stud(nx+a,y,.007,.063,.083,black,12);
    if(!a)stud(nx,y,.005,.083,.084,red);
  }
  const neck=[p(-.213,.136,.022),p(-.21,.135,.105),p(-.212,.136,.123),p(-.217,.139,.135),p(-.231,.148,.151),p(-.246,.16,.159),
    p(-.295,.202,.173),p(-.348,.232,.172),p(-.387,.246,.167),p(-.426,.256,.159)];
  wire(neck,.006,alloy,12);
  for(let j=1;j<neck.length-1;j++){
    const u=neck[j],v=cv3.norm(cv3.sub(neck[j+1],neck[j-1]));
    ckCyl(cab,cv3.madd(u,v,-.004),cv3.madd(u,v,.004),.0062,alloy,10,true);
  }
  ckCyl(cab,neck.at(-1),p(-.477,.271,.148),.017,black,12,true);
  cab.glow=[.92,.81,.56,1];ckCyl(cab,p(-.477,.271,.148),p(-.478,.2715,.148),.014,IN.paper,10,true);cab.glow=null;
  if(detail)wire([p(-.392,.276,.045),p(-.392,.298,.02),p(-.348,.302,-.031),p(-.326,.246,-.065)],.004,black);
  // Stepped automatic gate, with the lever in Drive. Rear sphere operates the brake bias.
  const [,y,b]=o.leverBase;
  const slab=(h,d,w,t,l,k)=>ckBox(cab,[0,y+h,b+d],[w,t,l],k);
  slab(-.088,.011,.226,.114,.392,black);slab(-.025,.016,.216,.017,.388,charcoal);
  slab(-.013,.012,.124,.01,.189,black);slab(-.005,.012,.104,.009,.177,trim);
  decal('gate',[.049,y+.0005,b+.107],[-.098,0,0],[0,0,-.18]);
  if(detail)for(const sign of [-1,1]){
    ckBox(cab,[sign*.092,y-.015,b+.007],[.003,.004,.35],trim);
    ckBox(cab,[sign*.055,y-.007,b+.014],[.003,.006,.148],IN.dash);
  }
  const control=(x,z,r,h,k)=>ckCyl(cab,[x,y-.017,z],[x,y+h,z],r,k,14,true);
  control(0,b-.123,.029,-.008,black);control(0,b-.123,.017,.006,alloy);control(0,b-.123,.007,.043,trim);
  control(.061,b-.126,.009,.004,alloy);
  const path=[[-.017,.009],[-.011,.017],[0,.02],[.011,.017],[.017,.009],[.019,.003]];
  for(let j=1;j<path.length;j++)ckCyl(cab,[0,y+.043+path[j-1][0],b-.123],[0,y+.043+path[j][0],b-.123],path[j][1],black,12,true);
  decal('bias',[.067,y-.0158,b-.15],[-.134,0,0],[0,0,-.021]);
  glTrim204(o,decal);
  return {tach,boost,aux};
};

function glTrim204({cab,col,IN,cardX,CARD,floorY,seatZ,cabF,detail,CR},decal){
  const metal=col('#aeafb0'), black=IN.skin;
  ckBox(cab,[0,floorY+.22,cabF+.046],[1.24,.445,.02],IN.floor);
  ckBox(cab,[0,floorY+.092,.21],[.226,.168,.835],IN.tunnel);
  for(const s of [-1,1]){
    const side=s*.37;
    ckBox(cab,[side,floorY+.021,cabF-.286],[.486,.02,.656],IN.floor);
    ckBox(cab,[side,floorY+.033,cabF-.313],[.409,.004,.365],IN.dash);
    ckBox(cab,[s*.628,floorY+.205,cabF-.09],[.024,.392,.308],IN.floor);
    ckBox(cab,[s*.69,floorY+.026,seatZ+.224],[.184,.049,1.142],IN.shell);
    // Side mounting brackets on the outer sliders.
    if(detail)for(const u of [-1,1]){
      const x=side+u*.211;
      ckBox(cab,[x,.275,seatZ+.259],[.029,.026,.422],black);
      for(const v of [.142,.391]){
        const a=seatZ+v;
        ckBox(cab,[x,.321,a],[.006,.077,.083],metal);
        ckCyl(cab,[x-.009,.338,a],[x+.009,.338,a],.009,IN.dash,6,true);
      }
    }
    // Carpeted kick panels close the gaps between the scuttle, posts and door trim.
    ckBox(cab,[s*.72,floorY+.257,cabF-.139],[.158,.495,.263],IN.floor);
    ckBox(cab,[s*.724,floorY+.549,cabF-.133],[.155,.09,.249],IN.dash);
    const x=cardX-.009,y=CARD.yT,z=seatZ+.374;
    const card=(v,d,w,h,t,k,angle=0)=>ckBox(cab,[s*(x-t/2),y-v,z+d],[t,h,w],k,[angle,0,0]);
    const pin=(v,d,r,t,k)=>ckCyl(cab,[s*x,y-v,z+d],[s*(x-t),y-v,z+d],r,k,10,true);
    cab.tag='hold';
    card(.227,-.009,1.086,.435,.011,black);
    card(.037,-.008,1.09,.064,.024,IN.dash);
    card(.076,-.006,1.08,.005,.022,metal);
    card(.337,-.025,.486,.047,.069,IN.dash);
    card(.362,-.028,.474,.004,.056,metal);
    card(.126,.264,.158,.043,.02,metal);
    card(.126,.264,.148,.034,.021,black);
    card(.13,.266,.102,.012,.033,metal);
    // Manual crank, padded pull and gathered map pocket.
    pin(.212,.282,.024,.034,black);
    card(.249,.238,.128,.014,.042,metal,-.695);
    pin(.29,.191,.016,.064,black);
    card(.182,-.053,.416,.153,.032,IN.dash);
    const a=[s*(x-.033),y-.112,z-.053-s*.206];
    decal('pocket',a,[0,0,s*.412],[0,-.142,0]);
    card(.106,-.053,.421,.013,.039,black);
    if(detail)for(let j=0;j<24;j++)card(.107,-.252+j*.017,.004,.016,.041,IN.dash);
    cab.tag='';
  }
  for(const rest of CR.rests)if(detail){
    const {c,w,Y,N}=rest;
    for(let j=-3;j<=3;j++){
      const center=cv3.madd(cv3.madd(c,Y,j*.018),N,.006);
      ckBox(cab,center,[w*1.87,.004,.003],IN.dash,[Math.atan2(Y[2],Y[1]),0,0]);
    }
  }
  // Covered rear seat pan and extinguisher retained by two straps.
  ckBox(cab,[0,.413,-.914],[1.194,.14,.592],IN.floor);
  ckBox(cab,[0,.625,-1.174],[1.213,.396,.067],IN.shell,[.22,0,0]);
  ckBox(cab,[0,.794,-1.324],[1.274,.035,.385],IN.shell);
  const tank=(a,b,r,k)=>ckCyl(cab,[a,.548,-.906],[b,.548,-.906],r,k,16,true);
  tank(-.213,.2,.062,col('#b92724'));tank(.198,.225,.039,col('#b92724'));
  tank(.225,.296,.015,metal);
  for(const x of [-.142,.119]){
    tank(x-.009,x+.009,.065,metal);
    ckBox(cab,[x,.492,-.906],[.022,.025,.149],black);
  }
}
