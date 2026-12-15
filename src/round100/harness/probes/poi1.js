// (round 100) one look at a place window._ll [lat, lon]: the eye window._off [dx, dz] from it at window._eh m up, looking
// at it window._lh m up; window._lab its label
const [la, lo] = window._ll, MX = lo * D2R * E89.RE, MY = Math.log(Math.tan(Math.PI / 4 + la * D2R / 2)) * E89.RE, [px, pz] = EARTH.m2w(MX, MY), [dx, dz] = window._off;
window._views = [[px + dx, pz + dz, window._eh, px, pz, window._lh, window._lab || '']]; window._cols = 1;
window._w = 960; window._h = 540; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
