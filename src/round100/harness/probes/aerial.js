// (round 100) four looks over the start: from 70 m up at 45 degrees each way round, and one from a street's sidewalk
const c = G.car, h = c.psi, f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)], D = window._D || 90, E = window._E || 70;
window._views = [
  [c.x - f[0] * D, c.z - f[1] * D, E, c.x + f[0] * 10, c.z + f[1] * 10, 0, 'from ' + E + ' m up, ahead'],
  [c.x + f[0] * D, c.z + f[1] * D, E, c.x - f[0] * 10, c.z - f[1] * 10, 0, 'behind'],
  [c.x + s[0] * D, c.z + s[1] * D, E, c.x - s[0] * 10, c.z - s[1] * 10, 0, 'right'],
  [c.x - f[0] * 3 + s[0] * 7, c.z - f[1] * 3 + s[1] * 7, 1.7, c.x + f[0] * 50 + s[0] * 9, c.z + f[1] * 50 + s[1] * 9, 6, 'street, at eye height']];
window._w = 760; window._h = 430; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
