// (round 100) four looks at a place given by window._ll [lat, lon]: from 45 m off at 25 m up each way round, and one
// from 120 m off at 60 m up
const [la, lo] = window._ll, MX = lo * D2R * E89.RE, MY = Math.log(Math.tan(Math.PI / 4 + la * D2R / 2)) * E89.RE, [px, pz] = EARTH.m2w(MX, MY), R = window._r || 45, Hh = window._hh || 25;
window._views = [[px - R, pz - R * 0.3, Hh, px, pz, 8, 'from the west'], [px + R * 0.3, pz - R, Hh, px, pz, 8, 'from the north'], [px + R, pz + R * 0.2, Hh, px, pz, 8, 'from the east'], [px - R * 0.5, pz + R, Hh, px, pz, 8, 'from the south']];
window._w = 760; window._h = 430; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
