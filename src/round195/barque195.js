// Barque 21T. Cockpit based on RM Sotheby's 1981 quattro Group 4, LF20 lot 176, photos 8–19.
// https://rmsothebys.com/auctions/lf20/lots/r0068-1981-audi-quattro-group-4/
// A 1024 x 256 sheet holds all cockpit printing. The bezels,
// telltales, needle pivots, switch levers and fuse covers stand proud of these faces in the mesh.
const BARQUE_FACES = {
  // left, top, diameter in pixels, first and last reading, numbered intervals, divisions, legend
  1: [0, 0, 224, 0, 10, 10, 5, '1/min × 1000'],
  12: [224, 0, 192, 0, 260, 13, 4, 'km/h'],
  2: [416, 0, 112, -1, 2, 6, 5, 'BOOST bar'],
  3: [528, 0, 112, 0, 8, 4, 4, 'ÖL  bar'],
  9: [640, 0, 112, 40, 130, 3, 6, 'WASSER °C'],
  10: [416, 112, 112, 50, 150, 4, 5, 'ÖL  °C'],
  11: [528, 112, 112, 8, 16, 4, 4, 'V']
};
const BARQUE_PRINT = { trip: [756, 4, 162, 112], fuse: [756, 124, 126, 40], relay: [756, 170, 252, 46],
  labels: [924, 4, 96, 138], heater: [4, 228, 148, 24], clock: [227, 196, 56, 56], meter: [287, 196, 56, 56], plate: [646, 118, 96, 96], net: [156, 228, 64, 24] };
function barquePrint() {
  if (barquePrint.tex) return barquePrint.tex;
  if (typeof document === 'undefined' || !document.createElement) return null;
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 256;
  const x = cv.getContext('2d');
  if (!x) return null;
  x.save();
  const box = (u, v, w, h, c) => { x.fillStyle = c; x.fillRect(u, v, w, h); };
  const dot = (u, v, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(u, v, r, 0, Math.PI * 2); x.fill(); };
  const text = (s, u, v, size, c = '#eeeae0', face = 'Arial, sans-serif') => {
    x.font = 'bold ' + size + 'px ' + face; x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, u, v);
  };
  box(0, 0, 1024, 256, '#191a1c');
  for (const [id, [u, v, d, min, max, n, div, legend]] of Object.entries(BARQUE_FACES)) {
    const r = d / 2, tach = id === '1', speed = id === '12';
    x.save(); x.translate(u + r, v + r); x.scale(r / 100, r / 100);
    const glass = x.createLinearGradient(0, -90, 10, 90);
    glass.addColorStop(0, '#33343a'); glass.addColorStop(0.45, '#18191e'); glass.addColorStop(1, '#232429');
    dot(0, 0, 98, glass);
    for (let j = 0; j <= n * div; j++) {
      const fraction = j / (n * div), a = (1.5 * fraction - 0.75) * Math.PI, major = j % div === 0;
      const red = tach && fraction >= 0.7, ink = red ? '#ff5635' : '#f6f5ec';
      x.save(); x.rotate(a);
      box(major ? -1.9 : -0.9, -92, major ? 3.8 : 1.8, major ? 17 : 9, ink);
      if (red) box(-4.7, -96, 9.4, 5, '#de392f');
      x.restore();
      if (major) text(String(+(min + fraction * (max - min)).toFixed(1)), 61 * Math.sin(a), -61 * Math.cos(a), speed ? 11.5 : tach ? 18 : id === '2' ? 17 : 21, ink);
    }
    text(legend, 0, -25, speed || tach ? 10 : 13, '#dddcd4');
    if (speed) box(-35, 43, 70, 20, '#56161e');
    else { box(-18, 29, 36, 12, '#ac2824'); text('21 T', 0, 36, 10); }
    for (const dx of [-25, 25]) dot(dx, 0, 2.7, '#7a7c7e');
    x.restore();
  }
  const tile = (key, fn) => {
    const [u, v, w, h] = BARQUE_PRINT[key]; x.save(); x.translate(u, v); x.beginPath(); x.rect(0, 0, w, h); x.clip(); fn(w, h); x.restore();
  };
  tile('trip', (w, h) => {
    box(0, 0, w, h, '#adb0ae'); box(3, 3, w - 6, h - 6, '#292a30');
    for (const y of [17, 73]) {
      box(9, y, 93, 24, '#4a1118');
      text(y === 17 ? 'TOTAL' : 'INTERVALL', 55, y === 17 ? 10 : 103, 8);
    }
    text('TRIPMASTER  2', 55, 57, 13); text('RESET', 130, 38, 8); text('2 4 5', 130, 86, 12, '#eceadf', 'monospace');
    for (const u of [119, 143]) { dot(u, 19, 8, '#aaa9a3'); dot(u, 19, 4, '#222'); dot(u, 56, 10, '#a5a6a3'); dot(u, 56, 8, '#e1261d'); }
  });
  tile('fuse', (w, h) => {
    box(0, 0, w, h, '#aaa9a2'); box(3, 3, w - 6, h - 6, '#353839');
    ['#247cba', '#ecc13e', '#436a5a', '#d24738', '#b3aa94', '#d8a038'].forEach((c, i) => {
      const u = 8 + i * 19; box(u, 7, 15, 26, c); box(u + 4, 11, 7, 14, '#212022'); box(u + 6, 13, 3, 8, '#d7a875');
    });
    box(3, 4, w - 6, 13, '#ffffff3c');
  });
  tile('relay', (w, h) => {
    for (let i = 0; i < 6; i++) {
      const u = 42 * i; box(u + 2, 2, 38, 42, '#525457'); box(u + 4, 6, 34, 36, '#2c2e32'); box(u + 5, 6, 32, 9, '#cecfcb');
      text(['FAN', 'POMPE', 'LP 1', 'LP 2', 'AB 1', 'AB 2'][i], u + 21, 11, 7, '#17191c');
      text(['53', '12', '53', '15', '52', '53'][i], u + 21, 25, 15); text('12 V', u + 21, 37, 8);
    }
  });
  tile('labels', (w, h) => {
    box(0, 0, w, h, '#292a2e');
    ['ON/OFF', 'ON/ON', 'LP 1', 'LP 2', 'AB 1', 'AB 2', 'FAN', 'POMPE'].forEach((s, i) => {
      const u = 3 + 48 * (i % 2), v = 2 + 34 * Math.floor(i / 2);
      box(u, v, 42, 12, i < 2 ? '#bf3427' : '#e4dfd2'); text(s, u + 21, v + 7, 10, i < 2 ? '#fff' : '#24242a');
    });
  });
  tile('heater', (w, h) => {
    box(0, 0, w, h, '#1a1b1e'); box(8, 5, 64, 3, '#5195be'); box(72, 5, 68, 3, '#d3523c');
    for (let i = 0; i < 18; i++) box(9 + 7.5 * i, 14, 2, 5, '#d4d1bd');
  });
  // Two small service instruments below the navigator's computer.
  tile('clock', (w, h) => {
    dot(28, 28, 27, '#19191d');
    for (let i = 0; i < 24; i++) {
      x.save(); x.translate(28, 28); x.rotate(i * Math.PI / 12); box(-1, -24, 2, i % 2 ? 4 : 7, '#d9dad9'); x.restore();
    }
    text('QUARTZ', 28, 38, 6); box(27, 13, 2, 16, '#ede5d6'); box(27, 27, 13, 2, '#ef6956');
  });
  tile('meter', (w, h) => {
    dot(28, 28, 27, '#2f3034'); box(10, 19, 36, 17, '#62101b'); text('12 V', 28, 28, 12, '#fb7772'); text('DC', 28, 42, 8);
  });
  tile('plate', (w, h) => {
    box(0, 0, w, h, '#abadb1'); dot(48, 50, 35, '#e0e1de'); dot(48, 46, 34, '#808287'); dot(48, 48, 28, '#292b30');
  });
  tile('net', (w, h) => {
    box(0, 0, w, h, '#d7d7d4'); x.strokeStyle = '#1b1c1e'; x.lineWidth = 3; x.beginPath();
    for (let i = -1; i <= 3; i++) for (const s of [-1, 1]) { x.moveTo(i * 32, 0); x.lineTo(i * 32 + 32 * s, 24); }
    x.stroke();
  });
  x.restore();
  return barquePrint.tex = new THREE.CanvasTexture(cv);
}

// All the parts below turn on the same bone as the hand grips. The two bores through
// each tapered spoke are open, so the dials remain visible as the wheel turns.
function barqueWheel(g, W, weights, L, wl, wd, lo) {
  const z = W.dish, n = lo ? 10 : 24, brass = [0.4, 0.225, 0.08];
  const boss = (x, y, steps, count, k, rough) => g.loft(steps.map(([d, r]) => ({
    c: wl(x, y, z + d), X: wd([1, 0, 0]), Y: wd([0, 1, 0]), rx: r, ry: r, rh: rough, w: weights, k
  })), count, false, true);
  boss(0, 0, [[0.009, 0.039], [-0.013, 0.046], [-0.016, 0.043]], n, L.spoke, 0.5);
  boss(0, 0, [[-0.016, 0.025], [-0.022, 0.024], [-0.022, 0.014], [-0.018, 0.011]], n, brass, 0.27);
  boss(0, 0, [[-0.018, 0.011], [-0.019, 0.01]], n, L.hub, 0.8);
  if (!lo) for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * Math.PI / 3;
    boss(0.035 * Math.cos(a), 0.035 * Math.sin(a), [[-0.015, 0.0036], [-0.018, 0.0031]], 6, L.bracket, 0.28);
  }
  const pt = (r, t) => new THREE.Vector2(r, t);
  const outline = [pt(0.03, -0.025), pt(0.122, -0.015), pt(W.R, -0.019), pt(W.R, 0.019), pt(0.122, 0.015), pt(0.03, 0.025)];
  const sides = lo ? 6 : 12;
  const holes = [0.068, 0.1].map((r, j) => Array.from({ length: sides }, (_, i) => {
    const a = i * 2 * Math.PI / sides, rad = 0.0105 - j * 0.0015;
    return pt(r + rad * Math.cos(a), rad * Math.sin(a));
  }));
  const tris = THREE.ShapeUtils.triangulateShape(outline, holes);
  for (const a of [0.085, Math.PI - 0.085, -Math.PI / 2]) {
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
    g.loft([[0.115, 0.016, 0.005], [0.125, 0.017, 0.009], [W.R, 0.023, 0.014]].map(([r, rx, ry]) => ({
      c: pos(r, 0, 0), X: wd([-s, c, 0]), Y: wd([0, 0, 1]), rx, ry, sq: 0.7, rh: 0.9, k: L.rim, w: weights
    })), lo ? 5 : 8, true, false);
  }
  // A narrow, sewn-in centre band over the suede, independent of rim tessellation.
  g.loft([-0.005, 0.005].map(x => ({ c: wl(x, W.R, 0), X: wd([0, 1, 0]), Y: wd([0, 0, 1]),
    rx: W.t + 0.0006, ry: W.t * 1.1 + 0.0006, rh: 0.8, k: L.mark, w: weights })), lo ? 6 : 12, false, false);
}

// Retain the shell-fitted hoops and rear stays. Guard the single low door bars and
// lower front legs, and seat the uprights on spreader plates on the painted floor.
function barqueCage({ cab, IN, N, F, at, mir, legs, tube, cs, CR, onLeg, detail }) {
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
      ckCyl(cab, p(lo), p(hi), 0.0235, pad, cs, false);
      if (detail) for (const t of [lo, hi - 0.012]) ckCyl(cab, p(t), p(t + 0.012), 0.024, IN.dash, cs, false);
    };
    guard(f.doorF, N.doorR, 0.02, 0.978);
    guard(...legs(f)[0], 0.245, 0.68);
    for (const foot of [N.foot, N.aFoot]) {
      const [x, y, z] = at(foot, sd);
      ckBox(cab, [x, y + 0.01, z], [0.092, 0.016, 0.094], IN.cage);
      if (detail) for (const s of [-1, 1]) ckCyl(cab, [x, y + 0.018, z + 0.034 * s], [x, y + 0.023, z + 0.034 * s], 0.006, IN.skin, 6, true);
    }
  });
}

CK_CABIN.barqueCab = o => {
  const { cab, IN, col, xd, dTop: top, dashRear: z, hw, dash, xfS, detail, floorY, CR, spec } = o;
  const black = IN.skin, panel = col('#3e4045'), trim = col('#5c6062'), alloy = col('#a3a5a4'), red = col('#cf2823'), gold = col('#c79641');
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
  if (dash?.ba195 && !dash.ba195.value) dash.ba195.value = barquePrint();
  const uv = ([u, v, w, h], s, t, light) => [(u + w * s) / 1024, (256 - v - h * t) / 256, 47, light];
  // A printed rectangle in any plane, from its top left along its right and down vectors.
  const decal = (tile, origin, right, down, light = 0) => {
    const point = (s, t) => origin.map((v, i) => v + right[i] * s + down[i] * t);
    const coord = (a, b, n) => (0.5 + (n - 1) * ckDot(a, b) / ckDot(b, b)) / n;
    cab.begin('panel', null, false, true);
    const rect = BARQUE_PRINT[tile];
    cab.dial = v => { const q = ckSub(v, origin); return uv(rect, coord(q, right, rect[2]), coord(q, down, rect[3]), light); };
    cab.quad(origin, point(0, 1), point(1, 1), point(1, 0), IN.face);
    cab.dial = null; cab.end();
  };
  const print = (tile, x, down, w, h, d, light) => decal(tile, p(x + w / 2, down - h / 2, d), [-w, 0, 0], [0, -h, 0], light);

  // A shallow, full-width metal fascia. Rolled crash pad above it, return lip below.
  const edge = Math.min(hw + 0.019, 0.598);
  cab.tag = 'hold';
  block(0, 0.107, edge * 2, 0.197, 0.009, panel);
  block(0, 0.211, edge * 2, 0.018, 0.016, black);
  ckPrism(cab, [[z + 0.018, top - 0.021], [z + 0.038, top + 0.005], [z, top + 0.016],
    [z - 0.026, top + 0.012], [z - 0.038, top + 0.002], [z - 0.036, top - 0.013], [z - 0.022, top - 0.023]], -edge, edge, IN.dash);
  cab.tag = '';
  if (detail) {
    for (const x of [0.189, -0.025, -0.269]) block(x, 0.113, 0.0025, 0.18, 0.001, black, 0.009);
    for (const x of [-edge + 0.01, -0.279, -0.036, 0.201, edge - 0.01]) for (const y of [0.036, 0.193]) stud(x, y, 0.004, 0.009, 0.012, trim, 6);
    for (const s of [-1, 1]) ckBox(cab, [s * 0.3, top + 0.001, z + 0.194], [0.326, 0.002, 0.021], black);
  }

  const digits = (x, y, w, h, d, channel) => {
    cab.begin('screen', p(x, y, 0), false);
    cab.dial = q => [0.5 - (q[0] - x) / w, 0.5 + (q[1] - top + y) / h, 48, channel];
    const pt = (i, j) => p(x + i * w / 2, y + j * h / 2, d);
    cab.quad(pt(1, -1), pt(1, 1), pt(-1, 1), pt(-1, -1), IN.face);
    cab.dial = null; cab.end();
  };
  // The central tach and smaller boost gauge use the stock pivots. The other instruments
  // share the auxiliary gauge animation, including the 260 km/h speedometer at far left.
  const aux = [];
  const gauge = (x, down, r, dial, bone) => {
    const n = r > 0.04 ? (detail ? 28 : 16) : (detail ? 18 : 12);
    const center = p(x, down, 0.016), [u, v, size] = BARQUE_FACES[dial];
    const at = (i, scale, d) => { const a = i * Math.PI * 2 / n; return p(x - Math.cos(a) * r * scale, down - Math.sin(a) * r * scale, d); };
    const outer = j => detail ? at(j, 1.055, 0.02) : at(j, 1.12, 0.009);
    cab.begin('gauge', p(x, down, 0), false);
    for (let i = 0; i < n; i++) {
      if (detail) cab.quad(at(i, 1.1, 0.009), at(i + 1, 1.1, 0.009), at(i + 1, 1.055, 0.02), at(i, 1.055, 0.02), black);
      cab.quad(outer(i), outer(i + 1), at(i + 1, 0.976, 0.019), at(i, 0.976, 0.019), trim);
    }
    cab.end();
    cab.begin('gauge', p(x, down, 0), false);
    cab.dial = q => uv([u, v, size, size], 0.5 - (q[0] - x) / (2 * r), 0.5 - (q[1] - center[1]) / (2 * r), 1.5);
    for (let i = 0; i < n; i++) cab.tri(center, at(i, 1.04, 0.016), at(i + 1, 1.04, 0.016), IN.face);
    cab.dial = null; cab.end();
    if (dial === 12) digits(x, down + 0.53 * r, 0.64 * r, 0.16 * r, 0.0165, 0);
    const axis = { pos: center, rot: [0, Math.PI, 0], dial };
    if (!bone) { bone = 7 + aux.length; aux.push(axis); }
    cab.bone = bone; cab.glow = [1, 0.73, 0.39, 1];
    const point = (a, b) => p(x + a * r, down - b * r, 0.018);
    cab.begin('needle', center, false);
    cab.quad(point(-0.045, -0.22), point(0.045, -0.22), point(0.014, 0.883), point(-0.014, 0.883), IN.needle);
    cab.end(); cab.glow = null; cab.bone = 0;
    stud(x, down, r * 0.095, 0.016, 0.02, black);
    return axis;
  };
  const tach = gauge(xd, 0.078, 0.05, 1, 2);
  const boost = gauge(xd + 0.085, 0.131, 0.0255, spec.boost === 'na' ? 3 : 2, 3);
  gauge(edge - 0.063, 0.139, 0.043, 12);
  gauge(edge - 0.03, 0.057, 0.023, 11);
  gauge(edge - 0.086, 0.057, 0.023, 10);
  gauge(xd + 0.082, 0.066, 0.0225, 3);
  gauge(xd - 0.084, 0.077, 0.026, 9);

  // Pilot lights below the rev counter follow sidelights, high beam and both fog switches.
  [0x0d723d, 0x1749ba, 0x0d753c, 0xb11c13].forEach((k, i) => {
    const x = xd + [0.051, 0.034, -0.051, -0.034][i], y = i % 2 ? 0.132 : 0.113;
    stud(x, y, 0.009, 0.009, 0.015, black);
    cab.glow = [...col(k).map(v => v * 6), i + 2];
    stud(x, y, 0.0068, 0.015, 0.019, col(k)); cab.glow = null;
  });
  // Ribbed column boot, cast switch housing and twin stalks tucked behind the rim.
  const at = d => xfS([0, 0, d]);
  ckCyl(cab, at(0.071), at(0.145), 0.036, IN.dash, 12, false);
  if (detail) for (let i = 0; i < 6; i++) ckCyl(cab, at(0.082 + i * 0.01), at(0.087 + i * 0.01), 0.039, black, 12, false);
  ckBox(cab, [0, -0.009, 0.176], [0.104, 0.056, 0.069], panel, null, xfS);
  for (const s of [-1, 1]) {
    ckCyl(cab, xfS([s * 0.048, -0.008, 0.16]), xfS([s * 0.135, -0.005, 0.12]), 0.006, black, 6, false);
    ckBox(cab, [s * 0.142, -0.004, 0.118], [0.043, 0.017, 0.02], IN.dash, [0, s * 0.24, s * 0.17], xfS);
  }

  // Red rectangular warning lens and tethered isolator to the driver's right.
  block(0.131, 0.055, 0.089, 0.048, 0.028, black, 0.009);
  block(0.131, 0.055, 0.081, 0.04, 0.006, col('#941829'), 0.037);
  if (detail) for (const x of [0.111, 0.131, 0.151]) stud(x, 0.055, 0.009, 0.043, 0.045, red);
  stud(0.14, 0.139, 0.024, 0.009, 0.017, black);
  stud(0.14, 0.139, 0.017, 0.017, 0.033, red);
  block(0.145, 0.139, 0.068, 0.009, 0.012, red, 0.033);
  if (detail) {
    ckCyl(cab, p(0.113, 0.139, 0.045), p(0.108, 0.179, 0.028), 0.0016, alloy, 4, false);
    ckCyl(cab, p(0.108, 0.179, 0.028), p(0.084, 0.16, 0.011), 0.0016, alloy, 4, false);
  }
  block(0.031, 0.113, 0.097, 0.177, 0.005, black, 0.009);
  print('labels', 0.031, 0.113, 0.092, 0.168, 0.0145, 0.22);
  for (let i = 0; i < 8; i++) {
    const x = 0.054 - (i % 2) * 0.046, y = 0.057 + Math.floor(i / 2) * 0.0414;
    stud(x, y, 0.009, 0.015, 0.02, alloy, 6);
    ckCyl(cab, p(x, y, 0.02), p(x, y + (i < 4 ? 0.009 : -0.009), 0.038), 0.0035, trim, detail ? 6 : 4, detail);
  }
  // Central electrical service panel, two rows of paired fuse boxes with relays between.
  block(-0.147, 0.113, 0.229, 0.174, 0.009, IN.dash, 0.009);
  for (const y of [0.061, 0.165]) for (const x of [-0.093, -0.201]) {
    block(x, y, 0.106, 0.043, 0.017, trim, 0.018);
    if (detail) stud(x, y, 0.006, 0.036, 0.042, black, 6);
    print('fuse', x, y, 0.102, 0.039, 0.036);
  }
  if (!o.centreGauges) {
    block(-0.147, 0.113, 0.208, 0.041, 0.028, black, 0.018);
    print('relay', -0.147, 0.113, 0.206, 0.038, 0.047);
  }
  // The navigator's twin-window trip meter and reset controls.
  block(-0.431, 0.085, 0.179, 0.12, 0.047, black, 0.009);
  print('trip', -0.431, 0.085, 0.17, 0.11, 0.057, 0.4);
  for (const channel of [0, 1]) digits(-0.404, 0.0585 + channel * 0.055, 0.088, 0.02, 0.058, channel);
  for (const x of [-0.471, -0.496]) stud(x, 0.085, 0.009, 0.057, 0.065, red);
  for (const y of [0.056, 0.106, 0.156]) {
    block(-0.3, y, 0.036, 0.039, 0.014, black, 0.009);
    ckBox(cab, p(-0.3, y, 0.025), [0.026, 0.03, 0.009], y === 0.106 ? trim : col('#741a22'), [0.37, 0, 0]);
  }
  for (const x of [-0.38, -0.46]) {
    stud(x, 0.177, 0.026, 0.009, 0.018, black, 12);
    print(x === -0.38 ? 'clock' : 'meter', x, 0.177, 0.041, 0.041, 0.0185, 0.4);
  }
  // Heater sliders and the large yellow rotary knob on the short centre stack.
  const low = floorY + 0.17, high = top - 0.216;
  ckPrism(cab, [[z + 0.105, low], [z + 0.105, high], [z - 0.039, high], [z - 0.076, low]], -0.098, 0.098, IN.dash);
  block(0, 0.264, 0.188, 0.079, 0.021, trim, 0.045);
  block(0, 0.264, 0.178, 0.069, 0.003, black, 0.066);
  print('heater', 0, 0.261, 0.159, 0.03, 0.07);
  for (const y of [0.242, 0.281]) {
    block(0, y, 0.15, 0.004, 0.002, alloy, 0.069);
    block(y === 0.242 ? 0.047 : -0.025, y, 0.019, 0.012, 0.018, panel, 0.07);
  }
  stud(-0.044, 0.37, 0.032, 0.049, 0.073, black);
  stud(-0.044, 0.37, 0.025, 0.073, 0.099, gold, 10);
  block(-0.044, 0.37, 0.007, 0.044, 0.005, gold, 0.099);
  stud(0.044, 0.37, 0.017, 0.049, 0.074, trim);
  stud(0.044, 0.37, 0.013, 0.074, 0.079, black);
  const base = o.leverBase;
  ckBox(cab, [base[0], floorY + 0.175, base[2]], [0.12, 0.014, 0.144], black);
  ckBox(cab, [CR.hb.base[0], floorY + 0.164, CR.hb.base[2]], [0.05, 0.041, 0.143], IN.shell);
  if (detail) {
    // Exposed wiring loom clipped to the passenger side of the tunnel.
    for (const [i, k] of [black, red, col('#244369')].entries()) {
      const x = -0.116 - i * 0.006;
      const path = [[-0.21, top - 0.218, z + 0.061], [x, top - 0.294, z + 0.033], [x, low + 0.011, z - 0.068], [x, low + 0.007, base[2] - 0.21]];
      for (let j = 1; j < path.length; j++) ckCyl(cab, path[j - 1], path[j], i ? 0.0027 : 0.005, k, 5, false);
    }
    for (const dz of [-0.17, -0.035, 0.087]) ckBox(cab, [-0.122, low + 0.008, base[2] + dz], [0.023, 0.014, 0.007], black);
  }
  barqueTrim(o, decal);
  return { tach, boost, aux };
};

// Bare footwells, pressed aluminium rests, red release handles and map pockets.
function barqueTrim({ cab, col, IN, CR, cardX, CARD, floorY, seatZ, cabF, detail }, decal) {
  const plate = col('#adafb3'), red = col('#b92129'), black = IN.skin, xi = cardX - 0.01;
  for (const s of [1, -1]) {
    const x = s * 0.37, front = cabF + 0.02, rear = seatZ + 0.36;
    ckBox(cab, [x, floorY + 0.026, (rear + front) / 2], [0.465, 0.022, front - rear], plate);
    ckBox(cab, [x, floorY + 0.039, seatZ + 0.586], [0.406, 0.004, 0.344], s === 1 ? IN.dash : IN.floor);
    ckBox(cab, [x, floorY + 0.226, front], [0.48, 0.42, 0.008], IN.shell);
    const z = seatZ + 0.47, top = CARD.yT;
    const card = (y, dz, w, h, t, k, tilt = 0) => ckBox(cab, [s * (xi - t / 2), top - y, z + dz], [t, h, w], k, [tilt, 0, 0]);
    cab.tag = 'hold';
    card(0.016, -0.09, 0.94, 0.027, 0.015, black);
    // Pinned red release lever above the webbing pull and the recessed latch.
    const pin = (y, dz, r, t, k) => ckCyl(cab, [s * xi, top - y, z + dz], [s * (xi - t), top - y, z + dz], r, k, 8, true);
    if (detail) pin(0.087, 0.026, 0.031, 0.022, black);
    pin(0.087, 0.026, 0.023, 0.034, red);
    card(0.085, -0.046, 0.148, 0.026, 0.033, red, 0.055);
    if (detail) {
      pin(0.081, -0.118, 0.018, 0.033, red);
      pin(0.087, 0.026, 0.004, 0.036, plate);
    }
    card(0.216, -0.037, 0.027, 0.165, 0.021, IN.dash, 0.045);
    if (detail) pin(0.136, -0.033, 0.009, 0.023, plate);
    card(0.239, -0.181, 0.085, 0.044, 0.015, black);
    card(0.239, -0.181, 0.065, 0.018, 0.02, plate);
    if (detail) {
      card(0.104, 0.134, 0.084, 0.09, 0.016, plate);
      card(0.101, 0.134, 0.074, 0.074, 0.017, IN.dash);
      card(0.149, 0.134, 0.085, 0.012, 0.044, black);
      for (let row = 0; row < 5; row++) for (let j = 0; j < 7; j++) {
        decal('net', [s * (xi - 0.003), top - 0.348 - row * 0.036, z - 0.13 - s * (0.315 - j * 0.09)], [0, 0, s * 0.09], [0, -0.036, 0]);
      }
      for (const y of [0.348, 0.528]) card(y, -0.13, 0.638, 0.009, 0.007, black);
    }
    cab.tag = '';
  }
  for (const [i, rest] of CR.rests.entries()) {
    const w = i ? 0.066 : 0.059, count = i ? 5 : 1;
    const down = rest.Y.map(v => -w * v);
    for (let row = 0; row < 3; row++) for (let j = 0; j < count; j++) {
      const origin = rest.c.map((v, k) => v + rest.Y[k] * (1.5 - row) * w + rest.N[k] * 0.006);
      origin[0] += (count / 2 - j) * w;
      decal('plate', origin, [-w, 0, 0], down);
    }
  }
}
