// Round 54: the player's car driven by the game's own drivers, for the tests - on a stage or a real road by the stage
// AI (the rival crews' driver: its racing line, its pace through the bends, its recoveries), round a rallycross circuit
// by the rallycross AI. Each frame its controls are put where the player's would be (inp), so the car goes through the
// game as the player's does: the assists, the course checks, the timing, the race. pace: a share of the line's speed.
module.exports = {
  stage: (page, pace) => page.evaluate(p => {
    window.__ai = { pace: p == null ? 0.86 : p, a: null, T: null };
    const o = pollInput; window.pollInput = pollInput = function (dt) { o(dt); const W = window.__ai; if (!W || !G.car || G.state !== 'run' || G.finished) return;
      if (!W.a || W.T !== G.T || W.a.c !== G.car) { const a = StageAI.make(G.T, G.phys || G.spec, { pace: W.pace, aggr: 0.3, err: 0 }, 'off', mulberry32(7)); a.ev = []; a.pace = W.pace; a.c = G.car; a.li = 0; W.a = a; W.T = G.T; }
      const a = W.a; a.t += dt; const I = StageAI.drive(a, dt); inp.sp = null; inp.steer = clamp(I.steer, -1, 1); inp.throttle = I.throttle; inp.brake = I.brake; inp.handbrake = !!I.handbrake; inp.auto = true; };
  }, pace),
  rx: page => page.evaluate(() => {
    window.__rx = { a: null };
    const o = pollInput; window.pollInput = pollInput = function (dt) { o(dt); const W = window.__rx; if (!RX.on || !RX.me || G.state !== 'run' || G.finished) return; const me = RX.me;
      if (!W.a || W.a.rc !== me) { const a = RXAI.make(RX, { car: G.spec.id, name: 'You', skill: 0 }, me.slot); a.c = G.car; a.S = G.phys || G.spec; a.rc = me; a.react = 0; a.jump = 0; W.a = a; }
      const a = W.a; if (RX.phase !== 'green') { inp.throttle = 0; inp.brake = 1; return; }
      a.decT -= dt; if (a.decT <= 0) { a.decT = 1 / 30; RXAI.think(a, RX, 1 / 30); }
      const I = RXAI.drive(a, RX, dt); inp.sp = null; inp.steer = clamp(I.steer, -1, 1); inp.throttle = I.throttle; inp.brake = I.brake; inp.handbrake = !!I.handbrake; inp.auto = true; };
  })
};
