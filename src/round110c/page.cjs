'use strict';
// The checked-in page is also used by the standalone static distribution of round 110.
// Node can serve this candidate without writing to the checkout. The normal pack
// command materialises the same bytes for static hosts, gzip and Brotli.
const fs = require('node:fs');
const path = require('node:path');

module.exports = function drivingPage(source) {
  let html = source.toString('utf8');
  function replaceOnce(from, to) {
    const at = html.indexOf(from);
    if (at < 0 || html.lastIndexOf(from) !== at) {
      throw Error('Cannot apply 110C to this page. Check the source near ' + from);
    }
    html = html.slice(0, at) + to + html.slice(at + from.length);
  }
  const timer = fs.readFileSync(path.join(__dirname, 'drive-wake.js'), 'utf8');
  if (html.includes("const SR86_BUILD = '110C';")) {
    // Rebuilding after a timer edit must update its existing definition in place.
    const start = html.indexOf('// Browsers can withhold animation callbacks');
    const end = html.indexOf('function frame(now) {', start);
    if (start < 0 || end < 0) throw Error('Missing 110C frame loop');
    if (html.slice(start, end) === timer) return source;
    return Buffer.from(html.slice(0, start) + timer + html.slice(end));
  }
  replaceOnce("const SR86_BUILD = '106';", "const SR86_BUILD = '110C';");
  replaceOnce('lost: DriveClock.lost, pending:', 'lost: DriveClock.lost, wakes: DriveWake.count, pending:');
  replaceOnce('courseMetres: r2(b.metres - a.metres)', 'timerUpdates: b.wakes - a.wakes, courseMetres: r2(b.metres - a.metres)');
  replaceOnce('ms pending · ${s.courseMetres}', 'ms pending · ${s.timerUpdates} timer updates · ${s.courseMetres}');
  replaceOnce('Flash.reset(); DriveClock.reset(performance.now());', 'Flash.reset(); DriveClock.reset(performance.now()); DriveWake.start();');
  replaceOnce('function frame(now) {', timer + 'function frame(now) {');
  replaceOnce('dt = Math.min(MP.racing() || MP.phase', 'dt = DriveWake.live() ? DriveWake.delta(w0) : Math.min(MP.racing() || MP.phase');
  replaceOnce('else if (!G.paused && G.car) updateRun(dt);', 'else if (!G.paused && G.car) { updateRun(dt); DriveWake.arm(); }');
  return Buffer.from(html);
};
