// (round 102) cross profiles of the road the car starts on, once its pieces are built: every 0.5 m from -14 to +14 m
// across at stations along it - the surface (road or land), its kind, the land alone and the finest node's zoom
const c = G.car, h = c.psi, f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)];
EARTH.noRebase = true;
const settleAt = async (x, z, ms) => { const t0 = performance.now(); let quiet = 0; while (performance.now() - t0 < ms) { const y = EARTH.top(x, z) + 30; EARTH.pump({ x, y, z, cx: x, cz: z }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 15)); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 40) break; } else quiet = 0; } };
await settleAt(c.x, c.z, 60000);
const ST = window._st || [-30, -10, 0, 10, 30], out = [];
for (const d of ST) { const row = []; for (let l = -14; l <= 14; l += 0.5) { const x = c.x + f[0] * d + s[0] * l, z = c.z + f[1] * d + s[1] * l, y = EARTH.surf(x, z, c.y + 3), g = EARTH.ground(x, z); row.push([l, +y.toFixed(2), EARTH.sk, +g.toFixed(2), EARTH.gz]); } out.push([d, row]); }
return JSON.stringify(out);
