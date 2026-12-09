// Round 83: every plant a stage grows, and those that stand on a road: the course's own (its road, its side roads' mouths,
// its pit lanes: the road field's nearest point) and, on a real course, the map's other roads, paths and railways as they
// are drawn (rwSurfaces: each way's ribbon max(1.2, width) wide; a railway's ballast 3.2 m). Counted by where each comes
// from: the woods by the road (plantStage: trees, and its shrubs and tall grasses), the map's own trees, rows and orchards
// (rw82MapPlants), the vineyards' rows, the props' own (buildProps), the map's hedges (rwLines), the far woods (farWoods:
// stands about 21 m across, lone trees, hedgerows).
// usage: node harness/onroad83.js PAGE OUT.json [names: real packs, or seed:N] (GFX=high|medium|low|vlow)
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const PAGE = process.argv[2], OUT = process.argv[3], DIR = path.join(path.dirname(PAGE), 'real'), GFX = process.env.GFX || 'high';
  const names = (process.argv[4] || fs.readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).join(',')).split(',').filter(Boolean);
  const H = await L.open(PAGE, { w: 960, h: 540, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1500);
  await page.evaluate(GFX => {
    Gfx.pref = GFX; Gfx.level = GFX;
    const W = window.__o83 = { rec: [], lines: [], far: [], stack: [] };
    const label = n => { const o = window[n]; if (typeof o !== 'function') return; window[n] = function (...a) { W.stack.push(n); try { return o.apply(this, a); } finally { W.stack.pop(); } }; };
    ['plantStage', 'rwLines', 'buildProps', 'landmarks', 'rwScenery59'].forEach(label);
    const top = () => W.stack[W.stack.length - 1] || '';
    // (the map's plants: their vines and hedges as lines drawn through H.lineAlong while they are made)
    for (const n of ['rw82MapPlants', 'rwLines']) { const o = window[n]; if (typeof o !== 'function') continue;
      window[n] = function (ctx, Hh, ...rest) { const la = Hh.lineAlong; Hh.lineAlong = function (run, kind, ...r2) { if (kind === 'vine' || kind === 'hedge') W.lines.push([n, kind, run.map(p => [p.x, p.z])]); return la.call(this, run, kind, ...r2); };
        W.stack.push(n); try { return o.call(this, ctx, Hh, ...rest); } finally { W.stack.pop(); Hh.lineAlong = la; } }; }
    const gt = window.growTree; window.growTree = function (sp, A, o) { W.rec.push([top(), sp, o.x, o.z, o.H]); return gt.apply(this, arguments); };
    // (the far woods' instances, each shape told apart by its footprint: a stand some 21 m across, a lone tree, a hedge)
    const fw = window.farWoods; window.farWoods = function (ctx, inst) {
      const wrap = (geo, mat, Lst, place, geo2) => { const p = geo.attributes.position.array; let rx = 0, rz = 0, rr = 0; for (let k = 0; k < p.length; k += 3) { rx = Math.max(rx, Math.abs(p[k])); rz = Math.max(rz, Math.abs(p[k + 2])); rr = Math.max(rr, Math.hypot(p[k], p[k + 2])); }
        const kind = rr > 8 ? 'stand' : rx > 3 * rz ? 'hedge' : 'lone'; for (const it of Lst) W.far.push([kind, it.x, it.z, rr * it.s]); return inst(geo, mat, Lst, place, geo2); };
      return fw.call(this, ctx, wrap); };
  }, GFX);
  const res = {};
  for (const name of names) {
    let txt = null; if (!name.startsWith('seed:')) { const raw = fs.readFileSync(path.join(DIR, name + '.json')); txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8'); }
    const n0 = H.errors.length, t0 = Date.now();
    try {
      const r = await page.evaluate((name, txt) => {
        const W = window.__o83; W.rec = []; W.lines = []; W.far = []; W.stack = [];
        if (G.state !== 'menu') toMenu(); COND.time = 'midday'; COND.wx = 'clear';
        if (txt) { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); } else { FIRST.stage = false; COND.reg = ''; COND.sss = false; setSeed(name.slice(5), { force: true }); }
        const T = G.T, C = T.real;
        // the map's other roads, paths and railways as drawn, in cells of 16 m
        const S = 16, cells = new Map(), segs = [];
        const addLine = (X, Z, hw, cat) => { for (let k = 0; k + 1 < X.length; k++) { const s = { ax: X[k], az: Z[k], bx: X[k + 1], bz: Z[k + 1], hw, cat }, id = segs.push(s) - 1;
          const a0 = Math.floor((Math.min(s.ax, s.bx) - hw) / S), a1 = Math.floor((Math.max(s.ax, s.bx) + hw) / S), b0 = Math.floor((Math.min(s.az, s.bz) - hw) / S), b1 = Math.floor((Math.max(s.az, s.bz) + hw) / S);
          for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const key = a * 100003 + b; let Lc = cells.get(key); if (!Lc) cells.set(key, Lc = []); Lc.push(id); } } };
        if (C) { for (const Lw of C.net || []) { if (Lw.tu || !Lw.x || Lw.x.length < 2) continue; addLine(Lw.x, Lw.z, Math.max(1.2, Lw.w || 0) / 2, Lw.br || Lw._up ? 'bridge' : Lw.foot ? 'path' : 'road'); }
          for (const Lw of C.rail || []) { if (Lw.tu || Lw.br || Lw._up || !Lw.x || Lw.x.length < 2) continue; addLine(Lw.x, Lw.z, 1.6, 'rail'); } }
        const netAt = (x, z, extra) => { const Lc = cells.get(Math.floor(x / S) * 100003 + Math.floor(z / S)); if (!Lc) return null; let best = null;
          for (const id of Lc) { const s = segs[id], dx = s.bx - s.ax, dz = s.bz - s.az, l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / l2)) : 0, d = Math.hypot(x - s.ax - dx * t, z - s.az - dz * t);
            if (d < s.hw + extra && (!best || d - s.hw < best.m)) best = { cat: s.cat, m: d - s.hw }; } return best; };
        const roadAt = (x, z, extra) => { const f = T.fieldAt(x, z); if (!f || !f.np) return null; const p = f.np; return f.nd < p.w / 2 + extra ? (p.pit || p.pa ? 'pit' : p.spur ? 'spur' : 'course') : null; };
        const out = { n: T.pts.length, real: !!C, net: segs.length, by: {}, bad: [] };
        const tally = (src, x, z, extra) => { const b = out.by[src] || (out.by[src] = { n: 0 }); b.n++; const r = roadAt(x, z, extra); if (r) { b[r] = (b[r] || 0) + 1; if (out.bad.length < 400) out.bad.push([src, r, Math.round(x), Math.round(z)]); return; }
          const q = C ? netAt(x, z, extra) : null; if (q) { b[q.cat] = (b[q.cat] || 0) + 1; if (out.bad.length < 400) out.bad.push([src, q.cat, Math.round(x), Math.round(z)]); } };
        for (const [src, sp, x, z, Ht] of W.rec) tally(src === 'plantStage' ? (Ht <= 1.01 ? 'shrubs' : 'woods') : src === 'rw82MapPlants' ? 'mapTrees' : src || 'other', x, z, 0);
        for (const [src, kind, run] of W.lines) for (const [x, z] of run) tally(kind === 'vine' ? 'vines' : 'hedges', x, z, 0);
        for (const [kind, x, z, rad] of W.far) tally('far_' + kind, x, z, kind === 'stand' ? 6 : 0.5);
        // (a fingerprint of every plant, to 1 cm: so a stage planted exactly as another build planted it shows the same)
        let h = 2166136261 >>> 0; const mix = v => { const s = String(v); for (let k = 0; k < s.length; k++) { h ^= s.charCodeAt(k); h = Math.imul(h, 16777619) >>> 0; } };
        for (const q of W.rec) mix(q[0] + q[1] + Math.round(q[2] * 100) + ',' + Math.round(q[3] * 100) + ',' + Math.round(q[4] * 100) + ';');
        for (const q of W.far) mix(q[0] + Math.round(q[1] * 100) + ',' + Math.round(q[2] * 100) + ';'); for (const q of W.lines) mix(q[1] + q[2].length + ';');
        out.sig = h.toString(16); out.counts = { rec: W.rec.length, far: W.far.length, lines: W.lines.length };
        return out;
      }, name, txt);
      r.ms = Date.now() - t0; r.errors = H.errors.slice(n0).filter(e => !/WebSocket/.test(e)).slice(0, 3); res[name] = r;
      const brief = Object.entries(r.by).map(([k, b]) => { const bad = Object.entries(b).filter(([c]) => c !== 'n').map(([c, v]) => c + ' ' + v).join(', '); return k + ' ' + b.n + (bad ? ' [' + bad + ']' : ''); }).join('; ');
      console.log(name.padEnd(26), (r.sig || '').padEnd(9), brief, r.errors.length ? 'ERR ' + r.errors[0] : '');
    } catch (e) { res[name] = { fail: String(e).slice(0, 300) }; console.log(name, 'FAIL', String(e).slice(0, 300)); }
  }
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
