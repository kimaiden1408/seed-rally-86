// ======== round 98: the Earth on modest devices (claude/earth-more-real-2026-12.md) ========
// (on the lowest setting - a phone's oldest chip, or drawing in software - the page tells its workers so (CFG.lo); a
// software renderer's frame was some 260 ms on two cores, most of it the triangles it shades: 0.2-0.25 ms for every
// thousand, 0.16 ms a draw. What a square is drawn with is cut where it shows least, the physics left as on every other
// setting (a race between two settings meets the same walls and surfaces):
// - every road's surface three points across (its edges and its middle - the same crowned surface) instead of five
// - a sidewalk's curb and walk one face each, no back slope (the land is graded to its edge)
// - a building as its whole outline (not its parts); none drawn under 30 square metres on the ground unless 8 m tall or
//   more (its walls kept for the car); within 350 m; walls and roof in one mesh with one plain material (no windows on
//   this setting)
// - a junction's outline simplified within 0.3 m (was 0.13)
// - the land beyond the car's own nodes a grid of 16 cells (was 32), its nodes a step coarser, out to 6 km (was 9)
function n98Lo() { return !!(CFG && CFG.lo); }
// (a building's walls for the car alone, as buildingsOf has them: each ring's edges from under its ground to its top)
function n98Walls(rings, wall, M, H, H0) { let gmin = 1e9, gs = 0, gn = 0; const r0 = rings[0]; for (let i = 0; i < r0.length; i += 2) { const g = M.Raw(r0[i], r0[i + 1]); gmin = Math.min(gmin, g); gs += g; gn++; }
  const gm = gs / gn, top = gm + H, bot = H0 > 0 ? gm + H0 : gmin - 1.5; for (const r of rings) { const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; wall(r[i * 2], r[i * 2 + 1], r[j * 2], r[j * 2 + 1], bot, top, 1); } } }
// ---- a road's own surface as the map gives it (Overture's road_surface) ----
// (every road and junction was drawn as asphalt - a gravel track, an earth lane, a cobbled square, a concrete road
// alike - though the physics knew them apart. Now each is drawn as it is: asphalt; concrete (look 4, its slabs and
// joints - driven as asphalt); gravel (1); earth (2); setts, cobbles and paving stones (3). A junction whose arms all
// share a surface takes it; else asphalt)
function n98Look(surf, sj) { const v = (sj && sj.length) ? String((sj.find(r => !r.between) || sj[0]).value || '') : ''; return surf === 0 && /concrete/.test(v) ? 4 : surf; }
function n98JSurf(C) { const A = C.arms; if (!A || !A.length) return 0; const s0 = A[0].e.R.surf; return s0 && A.every(a => a.e.R.surf === s0) ? s0 : 0; }
// (the mesh a road triangle goes into: its road's look (or, for a junction's area, its surface), else the asphalt's -
// the junctions' own where it is a junction at grade)
function n98Cm(kind, surf, ri, M, jmb, road, rdx, W) { const R = ri < 4095 ? M.roads[ri] : null, lk = R ? (R.look || 0) : surf; if (!lk) return kind === 3 ? jmb : road; return rdx[lk] || (rdx[lk] = new CM({ uv: true }, W, 2)); }
