// Round 58: as round 57's pitsum57.js, with a side bounded by a pit stop area's measured far side named (why 7).
// Round 57: each real circuit's pits as laid: its pit lanes (the map's ways, length, width, how each side is bounded,
// on a bridge), the pit buildings (garages set back, floors), the barriers opened for a lane, the game's own guard rails
// left out beside a lane, a course bridge's parapets left out. node harness/pitsum57.js pack...   env PAGE
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site57/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function', { timeout: 120000 });
  for (const name of process.argv.slice(2)) { const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
    const r = await H.page.evaluate((txt) => { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); buildGround(T); const WHY = ['open', 'track edge', 'course barrier', 'map wall', 'garages', 'other lane', 'building', 'stop area edge'];
      const lanes = (T.pitL || []).map(J => { const Q = J.pts, why = {}; for (const q of Q) for (const k of [q.wL, q.wR]) why[WHY[k]] = (why[WHY[k]] || 0) + 1; const tot = Q.length * 2;
        for (const k in why) why[k] = Math.round(why[k] / tot * 100) + '%';
        return { ids: J.ids, m: (Q.length - 1) * STEP, w: [+Math.min(...Q.map(q => q.w)).toFixed(1), +(Q.reduce((a, q) => a + q.w, 0) / Q.length).toFixed(1), +Math.max(...Q.map(q => q.w)).toFixed(1)], bridge: Q.filter(q => q.nb).length * STEP, merge: Q.filter(q => q.mg).length * STEP, sides: why }; });
      const bl = T.pitB ? T.pitB.bl.concat(T.pitB.tmp).map(b => ({ name: b.name || (b.tmp ? 'temporary garages' : ''), pit: b.pit, set: +(b._pf.sb || 0).toFixed(1), faces: b._pf.faces.length, floors: b.pit === 2 ? (b.lv || 4) : rwPitUp(b), h: +rwPitH(b).toFixed(1) })) : [];
      const St = T.real._mbSt || {}, P = T.pts; let par = 0, railOff = 0; for (let i = 0; i < (T.cN || P.length); i++) { if (P[i].parOff) par++; }
      if (T._pitRail) for (let i = 0; i < T._pitRail.length; i++) if (T._pitRail[i]) railOff++;
      return { lanes, buildings: bl, barrierGapPts: St.pitGap || 0, mapLinesCut: St.pitCut || 0, parapetOffPts: par, gameRailOffPts: railOff, pads: (T.pitPad || []).length }; }, txt);
    console.log(name, JSON.stringify(r)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
