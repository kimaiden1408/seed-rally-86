// Build 199 • Ketch 30, 911 SC Group 4 interior.
// Body axes in metres, +X driver's side, +Z forward. All printing is drawn here.
function keCockpit199() {
  return { parts: 'ketchCab', cluster: true, speedo: 250, trip: true, halda: false, wheelDrop: .268,
    cage: 'ketch', dashHeight: .216,
    inner: { dash: '#26272a', shell: '#dddcd5', floor: '#b8b8b4', tunnel: '#d6d6ce', cage: '#202124', needle: '#f95636' },
    leverAt: [[.035,.178,.487],[.045,.402,.409]], hbAt: [[.106,.179,.155],[.106,.274,.36]] };
}

// Clockwise face angles measured from twelve o'clock. The combination gauges
// put their zeroes at the bottom and sweep in opposite directions.
function keAngle199(type, fraction) {
  const u = clamp(fraction, 0, 1);
  return Math.PI / 180 * (type === 1 ? -137 + 240*u : type === 2 ? -130 + 260*u : (type % 2 ? 1 : -1) * (125 - 70*u));
}
function keValue199(dial, s, time) {
  // The simulation has no tank quantity. Set the fuel pointer at three quarters.
  if (dial === 24 || dial === 25) return -2*Math.PI*Math.max(0,time) / (dial === 24 ? 3600 : 43200);
  const value = dial === 20 ? .75 : dial === 21 ? s.oil ?? 1 : dial === 22 ? ((s.oilT ?? 90)-60)/90 : (s.oilP ?? 0)/5;
  return -keAngle199(dial, value);
}
const KE_PRINT199 = {
  heat:[0,332,426,156], toggles:[440,332,488,156], trip:[944,332,192,164],
  plate:[1152,332,124,124], net:[1284,332,224,116], fuses:[1520,332,512,168],
  glove:[1616,10,406,132], legend:[1616,158,404,76], vents:[1616,248,404,68]
};
function kePrint199() {
  if (kePrint199.tex) return kePrint199.tex;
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
  for (let i=0;i<5;i++) {
    x.save(); x.translate(160+320*i,160);
    disk(0,0,151,'#1d1f22'); disk(0,0,144,'#15171a');
    const mark=(a,inner,outer,w,k=ivory)=>line(Math.sin(a)*inner,-Math.cos(a)*inner,Math.sin(a)*outer,-Math.cos(a)*outer,w,k);
    const num=(v,a,r,h)=>text(v,Math.sin(a)*r,-Math.cos(a)*r,h);
    if (i<2) {
      for (const side of [-1,1]) {
        const d=20+2*i+(side>0?1:0), n=d===23?5:4;
        for (let j=0;j<=n;j++) mark(keAngle199(d,j/n),109,135,j%n===0?7:4);
        for(let j=0;j<12;j++) mark(keAngle199(d,(d===22?1:0)+(d===22?-1:1)*j/100),126,136,3,red);
        if (d===23) for(let j=0;j<=5;j++) num(j,keAngle199(d,j/5),91,17);
        else for (const j of [0,.5,1]) num((d===20?['0','½','1']:d===21?['0','','1']:['60','105','150'])[2*j],keAngle199(d,j),85,17);
        text(['TANK','OEL','°C','bar'][d-20],side*59,-97,17);
      }
      disk(0,0,31,'#08090a'); disk(0,0,27,'#303339');
      for (const y of [-12,12]) disk(0,y,8,y>0?'#742d21':'#893427');
      text(i?'OEL':'LITER',0,85,17);
    } else if (i<4) {
      const tach=i===2,N=tach?40:50,major=tach?5:4;
      for (let j=0;j<=N;j++) {
        const a=keAngle199(i-1,j/N), m=j%major===0;
        mark(a,m?111:122,137,m?5:2.8);
        if(m) num(tach?j/5:j*5,a,tach?93:98,tach?25:18);
      }
      if(tach){
        for(let j=0;j<10;j++) mark(keAngle199(1,.95+j*.005),108,139,5,red);
        text('UPM / RPM',0,55,16); text('x 1000',0,74,16);
        disk(-27,-42,7,'#143d2d'); disk(27,-42,7,'#143d2d'); disk(0,98,7,'#0c4275');
      } else {
        rect(-56,-61,112,26,'#08090b');
        text('km/h',0,35,16); rect(-62,51,124,34,'#08090b');
      }
    } else {
      for(let j=0;j<60;j++){
        const a=j*Math.PI/30;
        mark(a,j%5?127:109,137,j%5?2.5:6);
        if(j%15===0) num(j/5||12,a,87,22);
      }
      text('QUARZ',0,56,15);
    }
    text('KETCH',0,122,11,'#aaa99f');
    x.restore();
  }
  const tile=(name,draw)=>{
    const [u,v,w,h]=KE_PRINT199[name]; x.save(); x.translate(u,v); x.beginPath(); x.rect(0,0,w,h); x.clip(); draw(w,h); x.restore();
  };
  tile('heat',()=>{
    for (const j of [0,1,2]) {
      const y=32+46*j;
      line(18,y,405,y,10,'#020304');line(21,y+7,402,y+7,2,'#858782');
      line(28,y-12,393,y-12,4,j===2?red:j===0?blue:ivory);
    }
    text('0     I     II    III',327,8,15); text('DEF',357,95,13);
  });
  tile('toggles',()=>{
    ['PUMP  I','PUMP  II','LIGHTS','FAN','IGN'].forEach((a,i)=>{
      rect(8+96*i,11,86,27,'#cccbc0'); text(a,51+96*i,26,17,coal);
      text('ON',51+96*i,58,15); text('OFF',51+96*i,139,14);
    });
  });
  tile('trip',()=>{
    rect(0,0,192,164,'#34363a'); text('T W I N',82,19,15);
    for(const y of [49,110]){rect(9,y-20,145,40,'#08090a'); text('km',174,y,14)}
    text('TOTAL',82,78,12); text('INTERVAL',82,144,12);
  });
  tile('glove',(w,h)=>{
    rect(0,0,w,h,'#292a2d');
    for(let j=0;j<w;j+=4)line(j,0,j,h,1,'#343536');
  });
  tile('legend',()=>['SIDE','MAIN','FOG','REAR'].forEach((s,i)=>text(s,51+101*i,37,31)));
  tile('vents',(w,h)=>{for(let i=0;i<45;i++)rect(5+9*i,6,4,h-12,'#4c4d50')});
  tile('fuses',()=>{
    for(const i of [0,1]) for(let j=0;j<12;j++) {
      const u=24+42*j,v=50+i*81;
      text(1+j+i*12,u,v-35,15);rect(u-9,v-24,18,48,'#958061');
      rect(u-7,v-17,14,34,[ivory,ivory,'#b5241b',blue][j%4]);rect(u-2,v-18,4,36,'#ccc5a0');
    }
  });
  tile('plate',(w,h)=>{
    rect(0,0,w,h,'#a7a9ac');
    for(const u of [31,93])for(const v of [31,93]){disk(u,v+3,17,'#d0d1d4');disk(u,v,16,'#373a3d');disk(u,v,11,coal)}
  });
  tile('net',(w,h)=>{
    rect(0,0,w,h,'#dddcd5');
    for(let j=-1;j<3;j++)for(const s of [-1,1])line(112*j,0,112*(j+s),116,8,coal);
  });
  for(let j=0;j<10;j++) text(j,1170+36*j,484,42);
  const tex=new THREE.CanvasTexture(cv); tex.anisotropy=4;
  return kePrint199.tex=tex;
}

function keWheel199(g, W, weights, L, wl, wd, lo) {
  const z = W.dish, n = lo ? 10 : 24, ring = [.085,.089,.096];
  const boss = (x, y, steps, count, k, rough) => g.loft(steps.map(([d, r]) => ({
    c: wl(x, y, z + d), X: wd([1, 0, 0]), Y: wd([0, 1, 0]), rx: r, ry: r, rh: rough, w: weights, k
  })), count, false, true);
  boss(0, 0, [[0.009, 0.039], [-0.013, 0.046], [-0.016, 0.043]], n, L.spoke, 0.5);
  boss(0, 0, [[-0.016, 0.025], [-0.022, 0.024], [-0.022, 0.014], [-0.018, 0.011]], n, ring, 0.27);
  boss(0, 0, [[-0.018, 0.014], [-0.023, 0.013]], n, L.hub, 0.8);
  if (!lo) for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * Math.PI / 3;
    boss(0.032 * Math.cos(a), 0.032 * Math.sin(a), [[-0.015, 0.0036], [-0.018, 0.0031]], 6, L.metal, 0.28);
  }
  const pt = (r, t) => new THREE.Vector2(r, t);
  const outline = [pt(0.03, -0.025), pt(0.094, -0.014), pt(0.125, -0.015), pt(W.R, -0.019), pt(W.R, 0.019), pt(0.125, 0.015), pt(0.094, 0.014), pt(0.03, 0.025)];
  const sides = lo ? 6 : 12;
  const holes = [0.064, 0.091].map((r, j) => Array.from({ length: sides }, (_, i) => {
    const a = i * 2 * Math.PI / sides, rad = 0.0085 - j * 0.001;
    return pt(r + rad * Math.cos(a), rad * Math.sin(a));
  }));
  const tris = THREE.ShapeUtils.triangulateShape(outline, holes);
  for (const a of [0.033, Math.PI - 0.033, -Math.PI / 2]) {
    const c = Math.cos(a), s = Math.sin(a);
    const pos = (r, t, h) => wl(c * r - s * t, s * r + c * t, (z - 0.011) * (W.R - r) / (W.R - 0.03) + h);
    const layer = h => [outline, ...holes].flat().map(p => g.v(pos(p.x, p.y, h), L.spoke, 0.45, weights));
    const front = layer(-0.002), back = layer(0.002);
    for (const [i, j, k] of tris) { g.tri(front[k], front[j], front[i]); g.tri(back[i], back[j], back[k]); }
    for (const path of [outline, ...holes]) {
      for (let i = 0; i < path.length; i++) {
        const p = path[i], q = path[(i + 1) % path.length];
        const edge = (v, d) => g.v(pos(v.x, v.y, d), L.hub, 0.5, weights);
        g.quad(edge(p, -0.002), edge(q, -0.002), edge(q, 0.002), edge(p, 0.002));
      }
    }
    g.loft([[0.106, 0.016, 0.005], [0.119, 0.018, 0.009], [0.151, 0.022, 0.013], [W.R, 0.023, 0.014]].map(([r, rx, ry]) => ({
      c: pos(r, 0, 0), X: wd([-s, c, 0]), Y: wd([0, 0, 1]), rx, ry, sq: 0.7, rh: 0.9, k: L.rim, w: weights
    })), lo ? 5 : 8, true, false);
  }
}

// Retain the shell-fitted hoops and rear stays. Guard the single low door bars and
// lower front legs, and seat the uprights on spreader plates on the painted floor.
function keCage199({ cab, IN, N, F, at, mir, legs, tube, cs, CR, onLeg, detail }) {
  const pad = CR.look.pad, bar = onLeg(N.foot, N.top, N.foot[1] + 0.63);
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
    const f = F[sd], guard = (a, b, lo, hi) => {
      const p = t => at(a.map((v, k) => ckLerp(v, b[k], t)), sd);
      ckCyl(cab, p(lo), p(hi), 0.026, pad, cs, true);
      if (detail) for (const t of [lo, hi - 0.012]) ckCyl(cab, p(t), p(t + 0.012), 0.027, CR.look.bracket, cs, true);
    };
    guard(f.doorF, N.doorR, 0.02, 0.978);
    guard(...legs(f)[0], 0.33, 0.88);
    guard(f.aBase, f.leg[0], 0.05, 0.86);
    guard(N.foot, N.top, 0.28, 0.55);
    if (detail) {
      for (const t of [.12,.86]) {
        const rear = u => at(cv3.lerp(N.top, N.stay, u),sd);
        ckCyl(cab, rear(t), rear(t+.052), .021, CR.look.bracket, cs, false);
      }
    }
    for (const foot of [N.foot, N.aFoot]) {
      const [x, y, z] = at(foot, sd);
      ckBox(cab, [x, y + 0.01, z], [0.092, 0.016, 0.094], CR.look.bracket);
      if (detail) for (const s of [-1, 1]) ckCyl(cab, [x, y + 0.018, z + 0.034 * s], [x, y + 0.023, z + 0.034 * s], 0.006, CR.look.metal, 6, true);
    }
  });
}


// Shallow rear deck and pressed bulkhead above the rear-mounted power unit.
// The rear stays land on reinforced plates at the ends of the shelf.
function keRear199(cab,IN,N){
  const [x,y,z]=N.stay;
  const panel=[[-.438,.22],[-.43,.31],[-.528,.55],[-.696,y-.006]];
  const sheet=(P,half,k)=>{
    cab.begin('pressing',null,false,true);
    for(let i=1;i<P.length;i++){
      const p=(j,s)=>[s*half,P[j][1],P[j][0]];
      cab.quad(p(i-1,-1),p(i-1,1),p(i,1),p(i,-1),k);
    }
    cab.end();
  };
  sheet(panel,.529,IN.shell);
  ckBox(cab,[0,y-.021,(z-.774)*.5],[1.046,.026,.384],IN.shell);
  for(const s of [-1,1]){
    ckBox(cab,[s*x,y-.004,z],[.126,.014,.112],IN.cage);
    for(const u of [-1,1])for(const v of [-1,1]){
      const p=[s*x+u*.044,y+.002,z+v*.038];
      ckCyl(cab,p,[p[0],y+.009,p[2]],.006,IN.floor,6,true);
    }
    for(let j=0;j<3;j++) {
      const a=s*(.087+j*.16);
      ckCyl(cab,[a,.333,-.44],[a,.554,-.528],.009,IN.floor,6,false);
      ckCyl(cab,[a,.554,-.528],[a,.815,-.694],.009,IN.floor,6,false);
    }
    ckBox(cab,[s*.546,.56,-.412],[.079,.456,.049],IN.shell);
    ckBox(cab,[s*.595,.262,-.312],[.106,.055,.177],IN.floor);
  }
  for(let j=-2;j<=2;j++)ckBox(cab,[j*.132,y-.007,z+.107],[.05,.01,.283],IN.floor);
}

// Ribbed black cloth centre pads, piping around the outer roll of the bucket
// and stitched surrounds for the two belt apertures cut by the crew shader.
function keSeat199(g, back, rows, o, sd, limit, outMax, steps, w, slot) {
  if (g.lod) return;
  const cord = [.47,.45,.41], fabric = [.031,.032,.036], binding = [.008,.008,.009];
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
  for(let i=0;i<4;i++){
    rib(back,.045+i*(slot-.098)/4,.042+(i+1)*(slot-.098)/4);
    rib(cushion,.23+i*.182,.406+i*.182);
  }
  for(const s of [-1,1]){
    let last;
    for(const [v,r,d] of rows){
      const tip=back(s*(Math.min(r,s>0?outMax-.028:r)+.003),v,d+.006);
      if(last)seam(last,tip,.0023,cord);
      last=tip;
    }
    last=null;
    for(const [t,h,d] of steps){
      const tip=cushion(s*((s>0?limit:.225)-.025),t,h-d+.001);
      if(last)seam(last,tip,.0023,cord);
      last=tip;
    }
    const edge=[[-.039,-.026],[.039,-.026],[.047,-.017],[.047,.017],[.039,.026],[-.039,.026],[-.047,.017],[-.047,-.017]]
      .map(([a,v])=>back(s*.081+a,slot+v,.013));
    edge.forEach((a,i)=>seam(a,edge[(i+1)%8],.004,binding));
  }
}

// Three rubber folds bend progressively with the lever while the foot stays fixed.
function keBoot199(g,lb,lt,d,X,Y,lo,L,bi) {
  const rings=[[0,.056],[.017,.057],[.028,.042],[.034,.052],[.041,.052],[.051,.034],
    [.058,.044],[.064,.043],[.075,.025],[.082,.034],[.088,.032],[.099,.013],[.112,.012]];
  g.loft(rings.map(([t,r])=>{
    const u=clamp((t-.02)/.078,0,1);
    return {c:cv3.madd(lb,d,t),X,Y,rx:r,ry:r,rh:.84,w:[[bi.Fix,1-u],[bi.Lever,u]],k:L.gaiter};
  }),lo?8:16,false,false);
  g.loft([[.103,.009],[cv3.len(cv3.sub(lt,lb))-.01,.009]].map(([t,r])=>({
    c:cv3.madd(lb,d,t),X,Y,rx:r,ry:r,rh:.45,w:[[bi.Lever,1]],k:L.shaft
  })),8,false,false);
}


CK_CABIN.ketchCab = o => {
  const { cab, IN, col, xd, dTop: top, dashRear: z, hw, dash, xfS, detail, floorY, CR } = o;
  const black = IN.skin, panel = col('#3e4045'), trim = col('#5c6062'), alloy = col('#a3a5a4'), red = col('#cf2823');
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
  if (dash?.ke199 && !dash.ke199.value) dash.ke199.value = kePrint199();
  const uv = ([u, v, w, h], s, t, light) => [(u + w * s) / 2048, (512 - v - h * t) / 512, 49, light];
  // A printed rectangle in any plane, from its top left along its right and down vectors.
  const decal = (tile, origin, right, down, light = 0) => {
    const point = (s, t) => origin.map((v, i) => v + right[i] * s + down[i] * t);
    const coord = (a, b, n) => (0.5 + (n - 1) * ckDot(a, b) / ckDot(b, b)) / n;
    cab.begin('panel', null, false, true);
    const rect = KE_PRINT199[tile];
    cab.dial = v => { const q = ckSub(v, origin); return uv(rect, coord(q, right, rect[2]), coord(q, down, rect[3]), light); };
    cab.quad(origin, point(0, 1), point(1, 1), point(1, 0), IN.face);
    cab.dial = null; cab.end();
  };
  const print = (tile, x, down, w, h, d, light) => decal(tile, p(x + w / 2, down - h / 2, d), [-w, 0, 0], [0, -h, 0], light);

  const digits = (x, y, w, h, d, channel) => {
    cab.begin('screen', p(x, y, 0), false);
    cab.dial = q => [0.5 - (q[0] - x) / w, 0.5 + (q[1] - top + y) / h, 50, channel];
    const pt = (i, j) => p(x + i * w / 2, y + j * h / 2, d);
    cab.quad(pt(1, -1), pt(1, 1), pt(-1, 1), pt(-1, -1), IN.face);
    cab.dial = null; cab.end();
  };

  const edge = Math.min(hw+.043,.601), charcoal=col('#303135');
  cab.tag='hold';
  const pad = (poly,a,b,k) => ckPrism(cab,poly.map(([d,y])=>[z-d,top-y]),a,b,k);
  // Padded scuttle, lower dash rail and the thin shelf below the glove box.
  pad([[-.208,.037],[-.186,.003],[-.01,.003],[.001,.012],[.001,.193],[-.055,.204]],-edge,edge,black);
  pad([[-.19,.011],[-.165,-.005],[-.028,-.013],[.017,-.012],[.029,-.005],[.035,.006],
    [.036,.041],[.031,.067],[.018,.078],[-.012,.079]],-edge,.147,IN.dash);
  pad([[-.04,.179],[.018,.182],[.041,.188],[.045,.196],[.041,.209],[.03,.213],[-.033,.21]],-edge,edge,IN.dash);
  block(-.407,.134,.366,.091,.012,charcoal);
  block(-.407,.134,.352,.081,.004,IN.dash,.012);
  if(detail)print('glove',-.407,.134,.346,.077,.0165);
  stud(-.405,.111,.012,.016,.022,black,14);
  if(detail)block(-.405,.111,.014,.002,.002,alloy,.022);
  // Vary both height and projection across the curved instrument hood. The
  // arch rolls down abruptly into the rectangular centre air outlet.
  const profile = [[.111,.042,.032],[.125,-.011,.043],[.145,-.031,.059],[.186,-.046,.068],
    [.244,-.058,.076],[.306,-.065,.08],[xd,-.068,.082],[.438,-.064,.079],
    [.511,-.056,.072],[.564,-.043,.065],[.59,-.027,.056],[edge,.01,.045]];
  const section = ([x,h,d]) => [[.099,.01],[.08,.019],[h+.021,.019],[h+.018,d-.005],
      [h+.013,d],[h+.006,d+.001],[h,d-.007],[h-.003,d-.024],[h+.002,-.019],[.003,-.157],[.044,-.16],[.099,-.026]]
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
  block(.349,.129,.477,.095,.011,IN.dash);
  cab.tag='';
  if(detail)for(const s of [-1,1])ckBox(cab,[s*.323,top-.001,z+.147],[.278,.003,.014],black);

  const aux=[];
  // Recessed printed face behind a rolled rim and a rubber mounting sleeve.
  function face(x,y,r,i) {
    const n=detail?36:16, center=p(x,y,.032);
    const at=(j,t,d)=>p(x-r*t*Math.cos(j*2*Math.PI/n),y-r*t*Math.sin(j*2*Math.PI/n),d);
    const lip=detail?[[1.09,.018],[1.08,.033],[1.04,.038],[1,.039],[.967,.037],[.954,.031]]:[[1.08,.018],[1.04,.038],[.955,.037]];
    cab.begin('gauge',null,false,true);
    for(let j=0;j<n;j++) for(let k=1;k<lip.length;k++){
      const a=lip[k-1], b=lip[k];
      cab.quad(at(j,...a),at(j+1,...a),at(j+1,...b),at(j,...b),k===3?trim:k===2?charcoal:black);
    }
    cab.end();
    cab.begin('gauge',null,false,true);
    cab.dial=q=>uv([320*i,0,320,320],.5-(q[0]-x)/(2*r),.5-(q[1]-center[1])/(2*r),1.2);
    for(let j=0;j<n;j++)cab.tri(center,at(j,.974,.032),at(j+1,.974,.032),IN.face);
    cab.dial=null; cab.end();
    return (dial,bone=0,length=.87,offset=0)=>{
      const axis={pos:center,rot:[0,Math.PI,0],dial};
      if(!bone){bone=7+aux.length;aux.push(axis)}
      cab.bone=bone;
      const clock=dial>=24, width=clock?.045:.038;
      cab.glow=clock?[.8,.56,.28,1]:[1,.094,.013,1];
      const b=(u,v)=>p(x+u*r,y-v*r,.034+offset);
      cab.begin('needle',center,false);
      cab.quad(b(-width,-.14),b(width,-.14),b(.014,length),b(-.014,length),clock?IN.paper:IN.needle);
      cab.end();cab.glow=null;cab.bone=0;
      if(!offset){
        stud(x,y,r*(i<2?.19:.108),.033,.0365,black,14);
        if(detail)stud(x,y,r*.067,.0365,.037,trim,12);
      }
      return axis;
    };
  }
  const level=face(xd+.185,.015,.0325,0),oil=face(xd+.103,.009,.042,1);
  level(20);level(21,0,.85,.0007);oil(22);oil(23,0,.85,.0007);
  const tach=face(xd,.006,.0525,2)(1,2),boost=face(xd-.105,.009,.0435,3)(2,3);
  const clock=face(xd-.191,.015,.0335,4);
  clock(24);clock(25,0,.51,.0007);
  digits(xd-.105,.009-.0129,.029,.0062,.0326,2);
  digits(xd-.105,.009+.0184,.029,.007,.0326,3);
  const lamp=(x,y,k,channel,d,r)=>{
    stud(x,y,r*1.32,d,d+.004,black,12);
    cab.glow=[...k.map(v=>v*4),channel];stud(x,y,r,d+.004,d+.006,k,10);cab.glow=null;
  };
  lamp(xd,.038,col('#2462aa'),3,.0321,.0026);
  lamp(.424,-.018,col('#9d261c'),5,.019,.006);
  lamp(.311,-.018,col('#117c44'),2,.019,.006);
  // Two front stalks project from the column shroud.
  ckCyl(cab,xfS([0,0,.092]),xfS([0,0,.211]),.042,IN.dash,16,true);
  for(const s of [-1,1]){
    ckCyl(cab,xfS([s*.026,.006,.149]),xfS([s*.127,.019,.108]),.005,black,8,false);
    ckBox(cab,[s*.137,.022,.108],[.042,.015,.018],black,[0,s*.18,s*.14],xfS);
  }
  // Recessed split grille with louvres and two small directional tabs.
  block(.008,.031,.199,.061,.01,black,.035);
  if(detail)print('vents',.008,.031,.187,.049,.0455);
  for(const h of [.009,.017,.025,.033,.041,.049,.057])block(.008,h,.19,.003,.005,charcoal,.045);
  block(.008,.031,.007,.056,.009,IN.dash,.046);
  for(const x of [-.047,.061])block(x,.034,.018,.007,.012,trim,.045);
  for(const x of [.559,.512,.24,.194]){
    stud(x,.129,.018,.011,.02,black,12);
    stud(x,.129,.01,.02,.032,trim);
    stud(x,.129,.016,.032,.045,IN.dash,12);
    if(detail)block(x,.126,.002,.011,.001,IN.paper,.045);
  }
  // Key barrel and a hanging key tab, to the left of the wheel.
  stud(.466,.142,.02,.011,.023,alloy,16);
  stud(.466,.142,.014,.023,.03,black,14);
  block(.466,.145,.007,.011,.017,alloy,.03);
  block(.466,.169,.021,.046,.006,black,.047);
  // Heater sliders and auxiliary switch bank under the vent.
  block(.085,.142,.158,.066,.015,black);
  print('heat',.085,.142,.15,.057,.0155);
  for(const [i,x] of [.131,.062,.104].entries())block(x,.125+.017*i,.021,.008,.018,i===2?red:IN.dash,.016);
  if(!o.centreGauges){
    block(-.091,.141,.188,.071,.019,trim);
    print('toggles',-.091,.141,.18,.062,.0196);
    for(let i=0;i<5;i++){
      const x=-.02-.0355*i;
      stud(x,.146,.01,.02,.025,alloy,6);
      ckCyl(cab,p(x,.146,.025),p(x,.146+(i===3?.01:-.01),.044),.0036,alloy,6,true);
    }
    // Battery cut-out key.
    stud(-.203,.144,.021,.001,.022,black,12);
    stud(-.203,.144,.013,.022,.036,red,10);
    ckBox(cab,p(-.21,.166,.043),[.016,.062,.014],red,[0,0,-.39]);
  }
  for(const [i,c] of ['#2c8137','#234a92','#bb751c','#9e2620'].entries())lamp(.076-.042*i,.088,col(c),2+i,.001,.008);
  if(detail)print('legend',.013,.104,.168,.012,.002);
  // Mechanical twin counter on a stand proud of the glove box.
  const tx=-.303;
  block(tx,.111,.142,.148,.054,black,.016);
  block(tx,.111,.133,.138,.008,panel,.07);
  print('trip',tx,.111,.13,.132,.0785,.4);
  for(const [i,h] of [.084,.134].entries()){
    digits(tx+.01,h,.091,.025,.0795,i);
    stud(tx-.059,h+.014,.008,.078,.098,black);
    if(detail)stud(tx-.059,h+.014,.004,.098,.099,alloy);
  }
  for(const x of [tx-.035,tx+.035])stud(x,.177,.009,.07,.091,trim);
  block(-.481,.138,.194,.082,.017,black,.017);
  print('fuses',-.481,.138,.183,.066,.0346);
  for(const h of [.122,.156])block(-.481,h,.181,.006,.004,trim,.035);
  if(detail){
    const wire=(path,r,k)=>path.slice(1).forEach((v,j)=>ckCyl(cab,path[j],v,r,k,7,false));
    const lampPath=[[.526,.018],[.521,-.022],[.485,-.04],[.418,-.018],[.396,.024]];
    wire(lampPath.map(([a,b],i)=>p(-a,b,.037+.021*i)),.005,black);
    stud(-.526,.018,.016,.033,.048,black,12);
    ckCyl(cab,p(-.407,.003,.109),p(-.387,.04,.126),.017,IN.dash,12,true);
    cab.glow=[1,.76,.44,1];
    ckCyl(cab,p(-.387,.04,.126),p(-.385,.044,.128),.013,IN.paper,12,true);
    cab.glow=null;
    wire([p(tx,.177,.05),p(tx,.203,.079),p(-.267,.24,.081),p(-.246,.241,.056),p(-.229,.218,-.01)],.005,black);
    // Cable loom and retaining clips along the transmission tunnel.
    for(const [i,c] of [black,red,col('#293854')].entries()){
      const x=-.125-i*.006;
      wire([p(-.168,.205,-.026),[x,.52,.663],[x,.26,.606],[x,.251,.022]],i?.0025:.005,c);
    }
    for(const dz of [.12,.39,.56])ckBox(cab,[-.131,.25,dz],[.025,.016,.008],black);
  }
  const base=o.leverBase;
  ckBox(cab,[base[0],floorY+.174,base[2]],[.133,.016,.151],black);
  ckBox(cab,[CR.hb.base[0],floorY+.168,CR.hb.base[2]],[.044,.036,.14],trim);
  keTrim199(o,decal);
  return {tach,boost,aux};
};

function keTrim199({ cab, col, IN, CR, cardX, CARD, floorY, seatZ, cabF, detail }, decal) {
  const plate = col('#adafb3'), red = col('#b92129'), black = IN.skin, xi = cardX - 0.01;
  const dark=col('#48494b');
  ckBox(cab,[0,floorY+.221,cabF+.058],[.26,.44,.008],IN.shell);
  ckBox(cab,[0,floorY+.092,cabF-.035],[.24,.157,.185],IN.tunnel);
  for(const [i,pd] of CR.pedals.entries()){
    const [x,y,z]=pd.hinge;
    ckBox(cab,[x,y-.005,z],[.051,.025,.05],dark);
    ckCyl(cab,[x-.033,y,z],[x+.033,y,z],.009,plate,8,true);
    if(detail)for(const u of [-1,1])ckBox(cab,[x+u*.024,y+.002,z],[.005,.026,.037],dark);
  }
  for (const s of [1, -1]) {
    const x = s * 0.37, front = cabF + .058, rear = seatZ + 0.36;
    ckBox(cab, [x, floorY + 0.026, (rear + front) / 2], [0.465, 0.022, front - rear], plate);
    ckBox(cab, [x, floorY + 0.039, seatZ + 0.586], [0.406, 0.004, 0.344], s === 1 ? IN.dash : IN.floor);
    ckBox(cab, [x, floorY + 0.226, front], [0.484, 0.441, 0.008], IN.shell);
    ckBox(cab,[s*.609,floorY+.218,cabF-.085],[.014,.426,.286],IN.floor);
    ckBox(cab,[s*.663,floorY+.044,seatZ+.26],[.145,.066,.964],IN.shell);
    // Swaged floor ribs and angled footwell returns.
    for(let j=-2;j<=2;j++)ckBox(cab,[x+j*.066,floorY+.042,seatZ+.577],[.021,.006,.288],dark);
    for(const j of [-1,1])ckBox(cab,[x+j*.191,floorY+.167,front-.01],[.025,.305,.018],IN.floor);
    for(const rest of CR.rests)if(Math.sign(rest.c[0])===s){
      for(const d of [-1,1]){
        const v=rest.c[0]+d*(rest.w-.019);
        ckCyl(cab,[v,rest.c[1]-.021,rest.c[2]+.021],[v,floorY+.043,front-.034],.011,dark,7,false);
      }
    }
    const z = seatZ + 0.47, top = CARD.yT;
    const card = (y, dz, w, h, t, k, tilt = 0) => ckBox(cab, [s * (xi - t / 2), top - y, z + dz], [t, h, w], k, [tilt, 0, 0]);
    cab.tag = 'hold';
    card(.015,-.123,.992,.029,.026,IN.dash);
    const pin = (y,dz,r,t,k) => ckCyl(cab,[s*xi,top-y,z+dz],[s*(xi-t),top-y,z+dz],r,k,10,true);
    // Door pressing, latch, short loop pull and exposed winder.
    card(.074,-.18,.754,.012,.009,IN.floor);
    card(.142,-.119,.102,.04,.01,black);
    card(.14,-.115,.079,.016,.021,plate);
    pin(.135,.081,.025,.031,black);
    card(.164,.115,.105,.013,.035,IN.dash,.68);
    pin(.195,.154,.014,.058,black);
    for (const d of [-1,1]) {
      card(.192,-.288+.03*d,.026,.137,.039,red,.35*d);
      pin(.129,-.288+.05*d,.009,.041,plate);
    }
    card(.256,-.288,.029,.013,.039,red);
    if(detail){
      for(const dz of [-.554,-.388,-.222,-.056,.11,.276])pin(.073,dz,.005,.012,plate);
      for(let row=0;row<4;row++)for(let j=0;j<7;j++)
        decal('net',[s*(xi-.004),top-.276-row*.046,z-.137-s*(.322-j*.092)],[0,0,s*.092],[0,-.046,0]);
      for(const y of [.276,.46])card(y,-.137,.65,.011,.01,black);
      for(const dz of [-.459,.185])card(.368,dz,.01,.19,.01,black);
    }
    cab.tag='';
  }
  for (const [i, rest] of CR.rests.entries()) {
    const w = i ? .046 : .044, count = i ? 7 : 2;
    const down = rest.Y.map(v => -w * v);
    for (let row = 0; row < 3; row++) for (let j = 0; j < count; j++) {
      const origin = rest.c.map((v, k) => v + rest.Y[k] * (1.5 - row) * w + rest.N[k] * 0.006);
      origin[0] += (count / 2 - j) * w;
      decal('plate', origin, [-w, 0, 0], down);
    }
  }
}
