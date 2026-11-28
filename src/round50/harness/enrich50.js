// Round 50: the game's real courses brought up to date - each course way's parts' tags from the map (RW_TAGS50, by way
// id), the map's outlines of road surfaces near the course (area:highway), and every road of the course and its network
// read against its country's survey (rwSurveyPack, the game's own code). Writes work/r50/packs/<name>.json and prints
// what was read. NAMES env: the packs (default: all in work/r49/packs)
const L = require('./lib50'), fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '../work/r49/packs'), OUT = path.join(__dirname, '../work/r50/packs');
const NAMES = (process.env.NAMES || fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => f.replace('.json', '')).join(' ')).split(/\s+/).filter(Boolean);
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(path.join(__dirname, '../work/site50/index.html'), { w: 640, h: 360, net: true });
  await H.page.waitForFunction(() => typeof rwSurveyPack === 'function' && typeof RWNet === 'object', { timeout: 120000 });
  for (const name of NAMES) {
    const txt = fs.readFileSync(path.join(SRC, name + '.json'), 'utf8'), t0 = Date.now();
    const r = await H.page.evaluate(async (txt) => {
      const K = JSON.parse(txt), F = rwFrame(K.o[0], K.o[1]), out = {};
      // (the course ways' parts' tags)
      const ids = [...new Set(K.ways.map(w => w.id).filter(i => i > 0))]; const tags = {};
      for (let i = 0; i < ids.length; i += 400) { const J = await RWNet.overpass(`[out:json][timeout:90];way(id:${ids.slice(i, i + 400).join(',')});out tags;`, 120000); for (const e of J.elements || []) tags[e.id] = e.tags || {}; }
      out.tagged = rwEnrich50(K, tags);
      // (the map's outlines of road surfaces near the course)
      const boxes = rwSvBoxes(K.r.x, K.r.z, F, RW_SVM + 30, 2500), AH = [], seen = new Set();
      for (const b of boxes) { const J = await RWNet.overpass(`[out:json][timeout:90];way["area:highway"](${b.map(v => v.toFixed(5)).join(',')});out tags geom;`, 120000);
        for (const e of J.elements || []) { const t = e.tags || {}; if (seen.has(e.id) || !e.geometry || e.geometry.length < 4 || !RW_SVCARS.test(t['area:highway'] || '')) continue; seen.add(e.id); AH.push([e.geometry.map(p => [p.lat, p.lon])]); } }
      const S = await rwSurveyPack(K, F, null, AH); out.S = S;
      K.sv = { s: S.src, km: S.km, kmW: S.kmW, ah: S.ah };
      K.src = String(K.src || '').replace(/; widths: .*$/, '') + (S.kmW > 0 && RW_SVCRED[S.src] ? '; ' + RW_SVCRED[S.src] : '');
      // (the course's own ways: how much of their length the survey reads)
      let cw = 0, cl = 0, net = 0; const ws = [];
      for (const W of K.ways) { if (!RW_SVCARS.test(String(W.t.highway || ''))) continue; let L = 0; for (let k = 1; k < W.x.length; k++) L += Math.hypot(W.x[k] - W.x[k - 1], W.z[k] - W.z[k - 1]); cl += L;
        if (W.sv) { const A = rwSvDec(W.sv.W, W.sv.N); let c = 0; for (const v of A) if (v > 0) { c++; ws.push(v); } cw += c * W.sv.d; } }
      for (const N of K.net || []) if (N.sv) net++;
      ws.sort((a, b) => a - b); out.course = { km: +(cl / 1000).toFixed(1), kmRead: +(cw / 1000).toFixed(1), w10: ws[Math.floor(ws.length * 0.1)], w50: ws[ws.length >> 1], w90: ws[Math.floor(ws.length * 0.9)] }; out.netRead = net;
      out.lanes = K.ways.filter(W => W.t['sv:lanes']).length;
      return { out, json: JSON.stringify(K) };
    }, txt);
    fs.writeFileSync(path.join(OUT, name + '.json'), r.json);
    console.log(name.padEnd(13), JSON.stringify(r.out), ((Date.now() - t0) / 1000).toFixed(0) + ' s', (r.json.length / 1e6).toFixed(2) + ' MB (was ' + (txt.length / 1e6).toFixed(2) + ')');
  }
  console.log('net', JSON.stringify(L.stats), 'errors', H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4));
  await H.close();
})();
