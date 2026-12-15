// (round 97: a sheet of four views round the car's start - the road ahead and behind at a driver's eye, a look to the
// side, and the place from 40 m up - for a look at what the Earth makes of a place)
const c = G.car, h = c.psi, f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)];
window._views = [
  [c.x - f[0] * 2, c.z - f[1] * 2, 1.4, c.x + f[0] * 60, c.z + f[1] * 60, 1.2, 'ahead, at a driver\'s eye'],
  [c.x + f[0] * 2, c.z + f[1] * 2, 1.4, c.x - f[0] * 60, c.z - f[1] * 60, 1.2, 'behind'],
  [c.x, c.z, 1.6, c.x + s[0] * 40 + f[0] * 25, c.z + s[1] * 40 + f[1] * 25, 4, 'to the side'],
  [c.x - f[0] * 70, c.z - f[1] * 70, 45, c.x + f[0] * 60, c.z + f[1] * 60, 0, 'from 45 m up']];
window._w = window._w || 760; window._h = window._h || 430;
