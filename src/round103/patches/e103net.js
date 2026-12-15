// ======== round 103: one country kit for every mode (claude/shared-world-2026-12.md) ========
// ---- the Earth's trees, told to the page as its plant kit needs them ----
// (the Earth drew its trees with five shapes of its own; the stages and the real courses grow theirs from the country's
// kit - each species' trunk, branches, crowns and needles, their colours, the leaves' clumps and their sway - and the
// Earth now does too: here, what the map says of each tree, for the page to grow it as a course in that country would.
// Five numbers a tree: where it stands (1 a lone tree, 2 in a row, 3 a wood, 4 scrub, 5 a street) with its leaves
// (+8 needles, +16 broad, +24 mixed) and their cycle (+32 evergreen, +64 deciduous); its genus or species (1 + its place
// in the list sent with them; 0 none); its height and its crown's breadth as the map gives them (dm; 0 none); and how
// far it stands from the nearest road (m, to 250) - the page grows those by the roads in full, those deeper in as the
// stages' far woods are drawn)
const N103CX = { tree: 1, row: 2, forest: 3, scrub: 4, street: 5 };
function n103Meta(M) { return { b: new FBuf(8192, Int16Array), gen: [], gi: new Map(), rd: n103RoadField(M) }; }
function n103Put(MT, st, cx, x, z) {
  const lt = st ? String(st.leaf_type || '').toLowerCase() : '', cy = st ? String(st.leaf_cycle || '').toLowerCase() : '';
  const l = /^needle/.test(lt) ? 1 : /^broad/.test(lt) ? 2 : lt === 'mixed' ? 3 : 0, c = /evergreen/.test(cy) ? 1 : /deciduous/.test(cy) ? 2 : 0;
  let g = 0; if (st) { const s = String(st.species || st.genus || st.taxon || st['species:en'] || st['genus:en'] || '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
    if (s) { let k = MT.gi.get(s); if (k === undefined) { k = MT.gen.length; MT.gen.push(s); MT.gi.set(s, k); } g = k + 1; } }
  const H = st ? parseFloat(st.height) : 0, cd = st ? parseFloat(st.diameter_crown) : 0;
  MT.b.grow(5); const a = MT.b.a; a[MT.b.n++] = (N103CX[cx] || 1) | (l << 3) | (c << 5); a[MT.b.n++] = g; a[MT.b.n++] = H > 1 && H < 120 ? Math.round(H * 10) : 0; a[MT.b.n++] = cd > 0.5 && cd < 60 ? Math.round(cd * 10) : 0; a[MT.b.n++] = n103RoadDist(MT.rd, x, z); }
// (the trees the streets' own planting added - r90StreetTrees - told as street trees)
function n103Fill(MT, n) { while (MT.b.n / 5 < n) { MT.b.grow(5); const a = MT.b.a; a[MT.b.n++] = 5 | (2 << 3); a[MT.b.n++] = 0; a[MT.b.n++] = 0; a[MT.b.n++] = 0; a[MT.b.n++] = 0; } }
// (how far each place is from the nearest road's line, in 8 m cells over the square and its margin: every road's points
// marked, then spread by a chamfer pass each way; m, to 250)
function n103RoadField(M) { const F = M.F, m = F.m, W = F.W, CS = 8 * m, off = 64 * m, NC = Math.ceil((W + 2 * off) / CS), D = new Float32Array(NC * NC).fill(1e9);
  for (const R of M.roads) for (let k = 0; k + 1 < R.np; k++) { const ax = R.x[k], az = R.z[k], bx = R.x[k + 1], bz = R.z[k + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / (4 * m)));
    for (let j = 0; j <= n; j++) { const x = ax + (bx - ax) * j / n, z = az + (bz - az) * j / n, a = Math.floor((x + off) / CS), b = Math.floor((z + off) / CS); if (a >= 0 && b >= 0 && a < NC && b < NC) D[b * NC + a] = 0; } }
  const d1 = CS, d2 = CS * Math.SQRT2;
  for (let b = 0; b < NC; b++) for (let a = 0; a < NC; a++) { const i = b * NC + a; let v = D[i]; if (a > 0) v = Math.min(v, D[i - 1] + d1); if (b > 0) { v = Math.min(v, D[i - NC] + d1); if (a > 0) v = Math.min(v, D[i - NC - 1] + d2); if (a + 1 < NC) v = Math.min(v, D[i - NC + 1] + d2); } D[i] = v; }
  for (let b = NC - 1; b >= 0; b--) for (let a = NC - 1; a >= 0; a--) { const i = b * NC + a; let v = D[i]; if (a + 1 < NC) v = Math.min(v, D[i + 1] + d1); if (b + 1 < NC) { v = Math.min(v, D[i + NC] + d1); if (a + 1 < NC) v = Math.min(v, D[i + NC + 1] + d2); if (a > 0) v = Math.min(v, D[i + NC - 1] + d2); } D[i] = v; }
  return { D, CS, off, NC, m }; }
function n103RoadDist(RF, x, z) { if (!RF) return 250; const a = Math.floor((x + RF.off) / RF.CS), b = Math.floor((z + RF.off) / RF.CS); if (a < 0 || b < 0 || a >= RF.NC || b >= RF.NC) return 250; return Math.min(250, Math.round(RF.D[b * RF.NC + a] / RF.m)); }
