// Browsers can withhold animation callbacks while a GPU is busy. Let the
// same fixed-step loop read controls and advance the run in the meantime.
// No second accumulator and no GPU draw. On a smooth device the timeout only
// checks a timestamp. One outstanding timeout at most, including on restart.
const DriveWake = {
  timer: null, count: 0,
  live() {
    return !document.hidden && !G.paused && !!G.car && (G.state === 'run' || G.state === 'countdown');
  },
  start() {
    this.count = 0;
    this.arm();
  },
  arm() {
    if (this.timer == null && this.live()) {
      this.timer = setTimeout(() => this.wake(), DriveClock.pending >= 1 ? 16 : 72);
    }
  },
  wake() {
    this.timer = null;
    if (!this.live()) return;
    const now = performance.now(), age = now - DriveClock.stamp;
    if (age >= 70 || DriveClock.pending >= 1) {
      // Never feed the visual filters a tab's worth of elapsed time.
      G.frameNow = now;
      const dt = this.delta(now);
      pollInput(dt); MP.tick(dt);
      if (this.live()) {
        updateRun(dt);
        this.count++;
        Atmos.update(dt, this.live());
      }
    }
    this.arm();
  },
  delta(now) {
    const cap = MP.racing() || MP.phase === 'done' ? 0.25 : 0.05;
    return Math.min(cap, Math.max(0, now - DriveClock.stamp) / 1000);
  }
};
