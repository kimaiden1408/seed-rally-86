// (round 92: a grid round a point - window._g [x, z, y, half, step]: where the surface at y is missing (land found, more
// than 3 m below y) - '#' a deck, '.' none)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
let quiet = 0; const t0 = performance.now(); for (let k = 0; k < 9000 && performance.now() - t0 < 150000; k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await new Promise(r => setTimeout(r, 10)); }
const [X, Z, Y, H, st] = window._g, rows = [];
for (let z = Z - H; z <= Z + H + 1e-6; z += st) { let r = ''; for (let x = X - H; x <= X + H + 1e-6; x += st) { const y = EARTH.surf(x, z, Y), sk = EARTH.sk; r += sk === 0 || y < Y - 3 ? '.' : sk === 4 ? 'J' : sk === 2 ? 'B' : sk === 3 ? 'T' : '#'; } rows.push(r); }
return JSON.stringify(rows);
