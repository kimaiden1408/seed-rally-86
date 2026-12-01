// ==== ROUND 66: the air round each car, part by part, and round the cars near it ====
// Each car's aerodynamics as the sum of its parts, each where it sits on the car and each answering the air it meets
// there: the body (its drag, its lift at each axle, its side force in yaw), its wheels, the air through its radiator,
// and every fitting that works the air - lips, splitters and air dams in their ground effect, skirts and diffusers under
// it, spoilers on it, wings with their angle of attack and their stall. The parts' sizes and places come from the car's
// own drawing (its cross-sections and its fittings) or, for a single-seater, from its build; their sum, the car level at
// its ride height in still air, is the car's researched figures (S.aero: drag area, downforce area, front share), so a
// car alone and straight is as fast as before. What the parts add is how each answers the air it really meets: yaw,
// pitch and the turn of the body, the ride height under it, the wind, and the air other cars leave behind them (their
// wakes: drafting, or slipstreaming) or push ahead of them and beside them.
const AE66 = {
  on: true,
  // a car's wake (ae66Near), in two parts. Its body's: its spread across and up as shares of the car's width and height,
  // growing downstream with the square root of the distance from a virtual origin xb car heights behind the tail (a wake
  // mixing into the turbulent air near the road), its deficit by its momentum (the car's drag area over the wake's area),
  // deeper in the near wake (nb more, fading over xn car heights), never deeper than max, its middle at hc of the car's
  // height. And a car making downforce, its wings' trailing vortices: weaker (kV of its downforce area) but kept longer
  // (spreading with the cube root of the distance, from xbB car heights), the dirty air that costs a follower's wings and
  // floor most (devB below); its middle thrown up by the downforce (up per unit of downforce area for frontal area)
  wk: { cy: 0.3, cz: 0.4, xb: 1.5, nb: 0.9, xn: 4.0, hc: 0.55, max: 0.8, kV: 0.1, cyB: 0.3, czB: 0.7, xbB: 2, up: 0 },
  // each car's path as another car sees it, for its wake: a point every ds m (or dt s), n points, none older than age s,
  // none kept for a car further than far m
  tr: { ds: 2, dt: 0.25, n: 96, age: 6, far: 220 },
  // a nose close behind a car's tail: the share of the car's base drag that its stagnation pressure takes away (kb, nose
  // to tail), and of its rear devices' downforce (kr: aero loose), falling off over la * length + lb metres
  ps: { kb: 1.3, kr: 0.5, la: 0.45, lb: 0.3 },
  // cars side by side: the pull between them (k: a share of the dynamic pressure on the overlap's side, falling off over
  // gl m of gap) and the drag each gains (kd of its own, over gd m)
  sb: { k: 0.08, gl: 0.5, kd: 0.05, gd: 0.6 },
  // a downforce device's loss in a wake beyond its dynamic pressure's (the turbulence and the flow's angles there): in a
  // body's wake (dev), in a downforce car's vortices (devB)
  dev: 1.2, devB: 8,
  // the body in yaw: its slender-body side force (kY of pi h^2 for its height with its mirror image under the road) and
  // its cross-flow drag (cf of its side area), its lift rising (kL of frontal area per sin^2 of yaw); in pitch, its
  // front lift (kaF of frontal area per radian nose up) and rear (kaR); with height, each axle's downforce falling as
  // it rises (kh of frontal area per metre); flat into the air from above or below (kv, of its plan area)
  kY: 1.1, cf: 0.85, kL: 1.6, kaF: 0.9, kaR: 0.2, kh: 0.3, kv: 0.9, kw: 0.7
};
const AE66_SH = new WeakMap();
const AE66_K = { BD: 1, BL: 2, DR: 3, WH: 4, CO: 5, DV: 6, SP: 7, WG: 8 };
// (scratch for a step: each part's place in the world, its height over the road, and the air the cars ahead left there)
const AE66_X = { px: new Float64Array(64), py: new Float64Array(64), pz: new Float64Array(64), h: new Float64Array(64), dx: new Float64Array(64), dz: new Float64Array(64), ds: new Float64Array(64), db: new Float64Array(64) };
function ae66Sheet(S) {
  const key = S && S.aero ? S.id + ':' + S.aero.join(',') : '';
  let sh = AE66_SH.get(S); if (sh && sh.key === key) return sh;
  try { sh = ae66Build(S); } catch (e) { sh = ae66Plain(S, String(e && e.message || e)); }
  sh.key = key; AE66_SH.set(S, sh); return sh;
}
// ---- the body's shape: its cross-sections (physics frame: z forward from the centre of gravity, heights over the road) ----
function ae66Prof(S, K, H, D) {
  const zOff = S.wb * (1 - S.wf) - S.wb / 2, W = 2 * H.hw; let st = [];
  if (D && D.ribs && D.ribs.length >= 3 && !S.formula) for (const r of D.ribs) st.push({ z: r.z + zOff, f: r.f, b: r.b, w: Math.max(r.wb || 0, r.ws || 0) || W * 0.9, r: r.r != null ? r.r : null, wr: r.wr || 0 });
  else st = [{ z: H.zf, f: H.floor, b: H.belt * 0.8, w: W * 0.85, r: null, wr: 0 }, { z: H.rzf, f: H.floor, b: H.belt, w: W * 0.95, r: H.roof, wr: 2 * H.rw }, { z: H.rzr, f: H.floor, b: H.belt, w: W * 0.95, r: H.roof, wr: 2 * H.rw }, { z: H.zr, f: H.floor, b: H.belt * 0.92, w: W * 0.9, r: null, wr: 0 }];
  st.sort((p, q) => q.z - p.z);
  // (a body whose drawn sections stop short of its plan - a lorry's cab drawn, its load bed a part of its own - carried on
  // to its tail at the plan's waist and roof)
  { const l = st[st.length - 1]; if (H.zr < l.z - 0.5) { const r = Math.max(H.roof, l.r || 0) || null; st.push({ z: l.z - 0.05, f: H.floor, b: H.belt, w: W * 0.95, r, wr: 2 * H.rw }, { z: H.zr, f: H.floor, b: H.belt, w: W * 0.95, r, wr: 2 * H.rw }); } }
  const top = s => s.r != null ? s.r : s.b, n = st.length, zf = Math.max(H.zf, st[0].z), zr = Math.min(H.zr, st[n - 1].z), L = zf - zr;
  // the frontal area: the largest section (the lower body to the arches' width, the cabin to the roof's), the tyres
  // under the sills, the mirrors
  let A = 0, Ht = 0; for (const s of st) { const lo = (s.b - s.f) * Math.max(s.w, W * 0.94) * 0.93, hi = s.r != null ? (s.r - s.b) * (s.w * 0.85 + s.wr) / 2 * 0.92 : 0; A = Math.max(A, lo + hi); Ht = Math.max(Ht, top(s)); }
  const WH = wheelOf(S), tw = ((S.tyres && S.tyres[0]) || 205) / 1000; A += 2 * tw * Math.min(st[0].f, 2 * WH.R) * 0.8 + 0.03;
  // the side: its area and middle (with what shows of the wheels under the sills), and its plan
  let As = 0, Az = 0, Ap = 0; for (let i = 0; i < n - 1; i++) { const p = st[i], q = st[i + 1], dz = p.z - q.z, h = (top(p) - p.f + top(q) - q.f) / 2, a = h * dz; As += a; Az += a * (p.z + q.z) / 2; Ap += dz * (Math.max(p.w, W * 0.9) + Math.max(q.w, W * 0.9)) / 2; }
  As += 2 * 2 * WH.R * Math.min(st[0].f, WH.R) * 0.6; const zs = As > 0 ? Az / As : 0;
  // the rear: the roof's last section to the glass's foot (the slant) and on to the tail (a boot behind it, or a tailgate)
  let kR = -1; for (let i = 0; i < n; i++) if (st[i].r != null) kR = i;
  let phi = Math.PI / 2, notch = 0, base = 0.5;
  if (kR >= 0 && kR < n - 1) { const R = st[kR], G = st[kR + 1], T = st[n - 1]; phi = Math.atan2(top(R) - top(G), Math.max(0.05, R.z - G.z));
    if (G.z - T.z > 0.3 && top(G) - top(T) < 0.15) notch = G.z - T.z;
    base = clamp((top(T) - T.f) / Math.max(0.2, Ht - T.f), 0.2, 1); }
  else if (kR === n - 1) { phi = Math.PI / 2; base = 1; } // (a van's or truck's roof to its tail: a square back)
  // the windscreen's rake and the nose's height
  let kF = -1; for (let i = 0; i < n; i++) if (st[i].r != null) { kF = i; break; }
  let ws = 0.6, nose = top(st[0]); if (kF > 0) { const R = st[kF], B = st[kF - 1]; ws = Math.atan2(top(R) - top(B), Math.max(0.05, B.z - R.z)); }
  // the slender body's side force builds where the section grows from the nose to its tallest: its middle there
  let wy = 0, wz = 0, hp = 0; for (let i = 0; i < n; i++) { const h = top(st[i]), h2 = h * h, d = h2 - hp; if (d > 0) { wy += d; wz += d * (i ? (st[i].z + st[i - 1].z) / 2 : st[i].z); } hp = Math.max(hp, h2); if (h >= Ht - 1e-6) break; }
  const zY = wy > 0 ? wz / wy : zf - 0.25 * L;
  // the side's front and rear halves' middles (for the cross-flow's two stations)
  let a1 = 0, z1 = 0, a2 = 0, z2 = 0; const zm = zs; for (let i = 0; i < n - 1; i++) { const p = st[i], q = st[i + 1], h = (top(p) - p.f + top(q) - q.f) / 2, zc = (p.z + q.z) / 2, a = h * (p.z - q.z); if (zc >= zm) { a1 += a; z1 += a * zc; } else { a2 += a; z2 += a * zc; } }
  return { st, top, zf, zr, L, W, Ht, A, As, zs, Ap, phi, notch, base, ws, nose, zY, cfz: [a1 > 0 ? z1 / a1 : zs + L / 4, a2 > 0 ? z2 / a2 : zs - L / 4], cfa: [a1, a2], zOff,
    topAt: z => { if (z >= st[0].z) return top(st[0]); for (let i = 0; i < n - 1; i++) { const p = st[i], q = st[i + 1]; if (z <= p.z && z >= q.z) { const t = (p.z - z) / Math.max(1e-6, p.z - q.z); return top(p) + (top(q) - top(p)) * t; } } return top(st[n - 1]); },
    roofRear: kR >= 0 ? st[kR] : null, roofFront: kF >= 0 ? st[kF] : null, floorAt: z => { let best = st[0]; for (const s of st) if (Math.abs(s.z - z) < Math.abs(best.z - z)) best = s; return best.f; } };
}
// a part of the car's air (raw: before the sum is matched to the car's figures)
function ae66C(o) { return Object.assign({ k: 3, x: 0, y: 0, z: 0, cd: 0, cdi: 0, cl: 0, gl: 0, gn: 0, gx: 0.3, h0: 0.2, ep: 0, as: 0.15, aw: 3.5, rear: 0, yl: 0, src: '', dmgK: 0, nm: '' }, o); }
// ---- the fittings: each part's kind, place and size from the car's drawing (D.aero: the kit's own parts and a build's) ----
function ae66Parts(S, P, D, K, add, cool) {
  const hcg = K.sp.hcg, a = K.a, b = K.b, W = P.W, zOff = P.zOff, yb = h => h - hcg, topAt = P.topAt, RR = P.roofRear, roofY = RR ? RR.r : P.Ht, roofZ = RR ? RR.z : P.zr + 0.8;
  let A35 = null; try { A35 = CU35_AERO; } catch (e) { A35 = null; }
  const dev = (nm, z, h, cl, cd, o) => add(ae66C(Object.assign({ k: AE66_K.DV, nm, z, y: yb(h), h0: h, cl, cd, gl: 1, gn: 0.35, gx: 0.3, src: nm }, o || {})));
  const spoil = (nm, z, h, cl, cd, o) => add(ae66C(Object.assign({ k: AE66_K.SP, nm, z, y: yb(h), h0: h, cl, cd, rear: 1, yl: 1, src: nm }, o || {})));
  const drag = (nm, z, h, cd, cl, o) => add(ae66C(Object.assign({ k: AE66_K.DR, nm, z, y: yb(h), h0: h, cd, cl: cl || 0, src: nm }, o || {})));
  // a wing: its lift (a cambered plane at its angle, with end plates if it has them), its profile and induced drag, its
  // margin to the stall; ep: its end plates' area (the fin they make in yaw)
  const wing = (nm, z, h, span, chord, ang, ep, o) => { span = Math.max(0.3, span || W * 0.8); chord = Math.max(0.08, chord || 0.28); const Sw = span * chord, AR = span / chord * (ep > 0 ? 1.35 : 1.05), Cl = clamp(0.3 + 2.2 * (ang || 0.08), 0.35, 1.6);
    const aw = 2 * Math.PI * AR / (AR + 2), cdp = Sw * (0.035 + 0.012 * (ep > 0 ? 1 : 0)), cdi = Sw * Cl * Cl / (Math.PI * 0.85 * AR);
    add(ae66C(Object.assign({ k: AE66_K.WG, nm, z, y: yb(h), h0: h, cl: Cl * Sw, cd: cdp + cdi, cdi, ep: ep || 0, aw: aw / Math.max(0.3, Cl), as: clamp(0.26 - 0.18 * Math.max(0, (ang || 0.08) - 0.1), 0.06, 0.24), rear: z < 0 ? 1 : 0, src: nm }, o || {}))); };
  const W35 = (k, v, fz, fh, rz, rh, nm) => { if (!v) return; if (v[1]) dev(nm || k, fz, fh, v[1], v[0] * (v[2] ? 0.5 : 1), { gl: 0 }); if (v[2]) spoil(nm || k, rz, rh, v[2], v[0] * (v[1] ? 0.5 : 1)); if (!v[1] && !v[2]) drag(nm || k, fz, fh, v[0]); };
  for (const [kind, o0] of (D && D.aero) || []) { const o = o0 || {};
    switch (kind) {
      // under the nose: a lip or splitter plate sticking out (depth), an air dam hanging below the bumper, canards
      case 'chinLip': dev(kind, P.zf - 0.02 + (o.depth || 0.1) / 2, o.y || 0.26, 0.8 * (o.depth || 0.1) * W * 0.9, 0.05 * (o.depth || 0.1) * W, { gn: 0.4 }); break;
      case 'f2Splitter': dev(kind, P.zf - 0.05, Math.max(0.06, P.floorAt(P.zf) - 0.01), 0.8 * ((o.out || 0.05) + 0.12) * W * 0.85, 0.012, { gn: 0.45, src: 'bumperF' }); break;
      case 'g4AirDam': dev(kind, P.zf - 0.1, Math.max(0.06, P.floorAt(P.zf) - (o.depth || 0.12) / 2), 1.2 * (o.depth || 0.12) * W * 0.85, 0.2 * (o.depth || 0.12) * W, { gn: 0.3, src: 'bumperF' }); break;
      case 'x35Lip': case 'x35Splitter': if (A35) { const v = A35.lipF[o.kind] || [0.01, 0.1, 0]; dev(kind, P.zf - 0.02, 0.18, v[1], v[0], { gn: kind === 'x35Splitter' ? 0.45 : 0.35, src: 'bumperF' }); if (v[2]) spoil(kind, P.zr + 0.3, 0.3, v[2], 0); } break;
      case 'x35Canards': if (A35) { const v = A35.canard; dev(kind, P.zf - 0.05, 0.32, v[1], v[0], { gl: 0 }); } break;
      case 'x35Offroad': case 'x35Bull': if (A35) { const v = A35.bumpK[kind === 'x35Bull' ? 'bull' : 'offroad']; drag(kind, P.zf + 0.05, 0.42, v[0], v[1]); } break;
      case 'g4BullBar': drag(kind, P.zf + (o.out || 0.07), ((o.h || 0.76) + 0.2) / 2, 0.08 * ((o.w || 1) + (o.h || 0.76)) * 0.6, -0.01); break;
      // under the body: skirts sealing its sides, a diffuser under the tail, a valance
      case 'sideSkirts': dev(kind, (a - b) / 2, P.floorAt(0), 0.04, 0, { gn: 0.5, gx: 0.25, rear: 0 }); dev(kind, -b * 0.6, P.floorAt(-b), 0.04, 0, { gn: 0.5, gx: 0.25, rear: 1 }); break;
      case 'x35Skirts': if (A35) { const v = A35.skirt[o.kind] || [0, 0.04, 0.04]; if (v[1] || v[2]) { dev(kind, (a - b) / 2, 0.2, v[1], v[0] / 2, { gn: 0.5, gx: 0.25 }); dev(kind, -b * 0.6, 0.2, v[2], v[0] / 2, { gn: 0.5, gx: 0.25, rear: 1 }); } else drag(kind, 0, 0.2, v[0]); } break;
      case 'x35Diffuser': if (A35) { const v = A35.diffu[o.kind] || [0.004, 0.02, 0.08]; dev(kind, P.zr + 0.35, 0.2, v[2], v[0], { gn: 0.55, gx: 0.3, rear: 1, src: 'bumperR' }); if (v[1]) dev(kind, a * 0.5, 0.2, v[1], 0, { gn: 0.4 }); } break;
      case 'valance': dev(kind, P.zr + 0.25, P.floorAt(P.zr), 0.04, 0.004, { gn: 0.4, rear: 1, src: 'bumperR' }); break;
      // on the tail: spoilers and lips (a ducktail, a lip, a Gurney), and wings
      case 'tailLip': spoil(kind, P.zr + 0.1, topAt(P.zr + 0.15) + Math.min(0.1, o.rise || 0.045), 3.5 * Math.min(0.1, o.rise || 0.045) * (o.span || W * 0.8), 0.25 * Math.min(0.1, o.rise || 0.045) * (o.span || W * 0.8)); break;
      case 'x35TailLip': if (A35) { const v = A35.tailL[o.kind] || [0.006, 0, 0.08]; spoil(kind, P.zr + 0.12, topAt(P.zr + 0.12), v[2], v[0]); } break;
      case 'x35Vortex': if (A35) { const v = A35.vortex; spoil(kind, roofZ, roofY, v[2], v[0]); } break;
      case 'x35Quarter': if (A35) { const v = A35.qext; spoil(kind, -b - 0.3, 0.5, v[2], v[0], { yl: 0 }); } break;
      case 'x35Wing': if (A35) { const f = A35.wingR[o.kind]; if (!f) break; const v = f(o.ang != null ? o.ang : 6), roof = o.kind === 'roof', z = roof ? roofZ - 0.1 : P.zr + 0.25, h = roof ? roofY + 0.04 : Math.max(1.15, topAt(P.zr + 0.3) + 0.3);
        const span = roof ? (RR ? RR.wr : W * 0.7) : W * 0.9, chord = Math.max(0.15, v[2] / (span * 0.9)); add(ae66C({ k: AE66_K.WG, nm: kind, z, y: yb(h), h0: h, cl: v[2], cd: v[0], cdi: v[0] * 0.45, ep: roof ? 0 : 2 * 0.15 * chord, aw: 3.2 / 0.9, as: clamp(0.24 - 0.012 * (o.ang != null ? o.ang : 6), 0.05, 0.24), rear: 1, src: 'x35Wing' })); } break;
      case 'postWing': wing(kind, o.z + zOff, o.y || 1.2, o.span, o.chord, 0.12, 2 * 0.22 * ((o.chord || 0.3) + 0.06)); break;
      case 'hatchWing': wing(kind, o.z + zOff, o.y || 1.4, o.span, 0.3, 0.1, 0); break;
      case 'whaleTail': { const zM = o.z + zOff; if (o.upper !== false) wing(kind, zM - (o.back != null ? o.back : 0.04), o.y || 1.2, o.span, o.chord || 0.3, o.ang != null ? o.ang : 0.1, 2 * (o.plate || 0.07) * (o.chord || 0.3));
        if (o.tiers === 2 && o.lower) { const L2 = o.lower, z2 = L2.z + zOff; wing(kind, z2, topAt(z2) + (L2.lift || 0.02) + 0.02, o.span, L2.chord || 0.3, L2.ang || 0.06, 0); } break; }
      case 'archWing': { const z = o.z + zOff, hy = Math.max(0.05, (o.y || 1.1) - topAt(z)); wing(kind, z, o.y || 1.1, (o.span || 1.5) * 0.85, o.chord || 0.26, o.ang != null ? o.ang : 0.06, 2 * hy * (o.chord || 0.26) * 0.6); break; }
      case 'deckSpoiler': { const ch = o.chord || 0.22, zF = o.z + zOff + ch, lift = o.lift != null ? o.lift : 0.05; wing(kind, zF - ch / 2, topAt(zF) + lift, o.span, ch, (o.ang != null ? o.ang : 0.03) + 3 * (o.gurney || 0.04), 0); break; }
      case 'roofLip': { const over = o.over != null ? o.over : 0.1, z = o.z + zOff + over, lift = o.lift || 0, h = o.y || (P.topAt(z) + lift), span = o.span || (RR ? RR.wr - 0.06 : W * 0.7), ch = o.chord || 0.28, ang = o.ang != null ? o.ang : 0.1;
        if (lift >= 0.04 || o.y) wing(kind, z - ch / 2, h, span, ch, ang, 0); else spoil(kind, z - ch / 2, h, 2.0 * ch * Math.max(0.05, Math.sin(ang)) * span, 0.2 * ch * Math.max(0.05, Math.sin(ang)) * span); break; }
      case 'f2Spoiler': { const t = o.type;
        if (t === 'roofEdge') { const z = roofZ + (o.over != null ? o.over : 0.12), ch = o.chord || 0.26, lift = o.lift || 0, ang = o.ang != null ? o.ang : 0.2, span = o.span || (RR ? RR.wr - 0.04 : W * 0.7); if (lift >= 0.03) wing(kind, z - ch / 2, roofY + lift, span, ch, ang, o.plates ? 2 * o.plates * ch : 0); else wing(kind, z - ch / 2, roofY + Math.max(0, lift) + 0.01, span, ch, ang * 0.8, o.plates ? 2 * o.plates * ch : 0); }
        else if (t === 'pedestal') { const ch = o.chord || 0.24, z = P.zr + ch / 2 + 0.12 + (o.fwd || 0); wing(kind, z, o.y || topAt(z) + 0.15, o.span, ch, o.ang != null ? o.ang : 0.1, 2 * 0.1 * ch); }
        else { const hgt = Math.min(0.1, o.rise || (o.len || 0.16) * Math.sin(o.ang != null ? o.ang : 0.3)), at = o.at || 'deck', z = at === 'roof' ? roofZ : at === 'hatch' ? (roofZ + P.zr) / 2 : P.zr + 0.08, span = at === 'roof' && RR ? RR.wr : W * 0.85;
          spoil(kind, z, (at === 'roof' ? roofY : topAt(z)) + hgt, 4.0 * hgt * span, 0.25 * hgt * span); } break; }
      case 'lmWing': { const ch = o.chord || 0.28, ang = o.ang != null ? o.ang : 0.12, zF = o.rel === 'roof' ? roofZ + (o.over != null ? o.over : 0.05) : a - (o.x || 2.8), h = o.y != null ? o.y : (o.rel === 'roof' ? roofY + 0.015 : topAt(zF)) + (o.lift || 0);
        const pl = o.plates ? 2 * Math.max(0.06, o.plates.h || 0.1) * ch * (o.plates.d || 0.9) : 0; wing(kind, zF - ch / 2, h, o.span || 1.4, ch, ang, pl); break; }
      case 'tray': { const ch = o.chord || 0.4, z = o.z + zOff; wing(kind, z, o.y || topAt(z + ch / 2) + 0.05, o.span || W * 0.8, ch, 0.05, 2 * 0.12 * ch); break; }
      // on the bonnet: vents and louvres letting the air out from under it (the nose's lift relieved)
      case 'hoodVents': dev(kind, o.z + zOff, topAt(o.z + zOff), 0.05, 0.004, { gl: 0 }); break;
      case 'x35BonVent': if (A35) { const v = A35.bonV[o.kind]; if (v) dev(kind, P.zf - 0.5, 0.82, v[1], v[0], { gl: 0 }); } break;
      case 'louvres': { const L = o.panels || [{ z: o.z, w: o.w || 0.3, len: o.len || 0.2 }], z = (L[0].z != null ? L[0].z : o.z || 0) + zOff, A2 = L.reduce((s, q) => s + (q.w || 0.3) * (q.len || 0.2), 0);
        if (z > 0.2) dev(kind, z, topAt(z), 0.5 * A2, 0.03 * A2, { gl: 0 }); else drag(kind, z, topAt(z), 0.03 * A2, 0.1 * A2); break; }
      case 'louvresLong': case 'glassLouvres': drag(kind, roofZ - 0.3, roofY - 0.15, 0.004); break;
      // scoops and ducts standing in the air, lamp pods, bars, wide arches
      case 'roofScoopAir': drag(kind, (P.roofFront ? P.roofFront.z : 0) - (o.at || 0) - (o.len || 0.3) / 2, roofY + (o.h || 0.05) / 2, 0.6 * (o.w || 0.3) * (o.h || 0.05)); break;
      case 'hoodScoop': drag(kind, ((o.z0 || 1.2) + (o.z1 || 1.4)) / 2 + zOff, topAt(((o.z0 || 1.2) + (o.z1 || 1.4)) / 2 + zOff) + (o.h || 0.05) / 2, 0.6 * (o.w || 0.5) * (o.h || 0.05)); break;
      case 'quarterScoops': drag(kind, o.z + zOff, 0.8, 0.01); break;
      case 'nacaDucts': case 'lmNaca': drag(kind, (o.z || o.x || 0) + zOff, 1.0, 0.002); break;
      case 'sideVents': case 'roofVent': drag(kind, (o.z || 0) + zOff, kind === 'roofVent' ? roofY : 0.8, 0.004); break;
      case 'hoodBulge': drag(kind, ((o.z0 || 1) + (o.z1 || 1.5)) / 2 + zOff, topAt(1.2 + zOff), 0.3 * (o.w || 0.5) * (o.h || 0.04)); break;
      case 'hoodPods': drag(kind, o.z + zOff, topAt(o.z + zOff) + 0.12, 0.035, -0.01); break;
      case 'rallyBumperPods': drag(kind, P.zf, o.y || 0.45, 0.015); break;
      case 'lmLampPod': drag(kind, P.zf - 0.35, topAt(P.zf - 0.35) + 0.1, 0.03, -0.008, { src: 'lmLampPod' }); break;
      case 'x35Aux': if (A35) { const v = A35.aux[o.kind]; if (v) { const bar = o.kind === 'bar'; drag(kind, bar ? roofZ + 0.9 : P.zf - 0.15, bar ? roofY + 0.12 : 0.9, v[0], v[1] + v[2]); } } break;
      case 'wideFenderBlisters': drag(kind, a, 0.55, 0.008); drag(kind, -b, 0.55, 0.008); break;
      case 'x35Bolt': if (A35) { const v = A35.flare.bolt; drag(kind, a, 0.55, v[0] / 2); drag(kind, -b, 0.55, v[0] / 2); } break;
      // what feeds the radiator and coolers (the openings' area: its air's drag)
      case 'grilleDucts': cool.A += 0.08; break;
      case 'bumperMaw': cool.A += (o.w || 0.6) * (o.h || 0.1) + (o.ducts ? 2 * o.ducts.w * o.ducts.h : 0); break;
      case 'grille': case 'f2Grille': cool.A += (o.w || 0.4) * (o.h || 0.08) * (kind === 'grille' ? 1 : 1.5); break;
      case 'f2Openings': if (o.front !== false) for (const q of o.items || []) cool.A += (q.w || 0.3) * (q.h || 0.1) * (q.x ? 2 : 1); break;
      default: break;
    }
  }
}
// ---- a single-seater: its parts as its build makes them (fm63Aero, part by part) ----
function ae66Formula(S, K, P, add) {
  const hcg = K.sp.hcg, a = K.a, b = K.b, wb = a + b, yb = h => h - hcg, R = wheelOf(S).R;
  let B = S.cu || null; if (!B || B.fmFW == null) try { B = cuBare(S).B; } catch (e) { B = null; }
  if (!B || B.fmFW == null || typeof fm63Tyd !== 'function') { // (no build to read: the usual layout)
    add(ae66C({ k: AE66_K.BD, nm: 'tub', z: 0, y: yb(0.42), h0: 0.42, cd: 0.4, cl: 0 }));
    add(ae66C({ k: AE66_K.WH, nm: 'wheelsF', z: a, y: yb(R), h0: R, cd: 0.25, cl: -0.03 })); add(ae66C({ k: AE66_K.WH, nm: 'wheelsR', z: -b, y: yb(R), h0: R, cd: 0.3, cl: -0.03 }));
    add(ae66C({ k: AE66_K.WG, nm: 'frontWing', z: a + 0.69, y: yb(0.08), h0: 0.08, cl: 0.9, cd: 0.1, cdi: 0.06, gl: 1, gn: 0.3, gx: 0.25, ep: 0.08, aw: 3.4, as: 0.18, src: 'frontWing' }));
    add(ae66C({ k: AE66_K.WG, nm: 'rearWing', z: -b - 0.32, y: yb(0.85), h0: 0.85, cl: 1.4, cd: 0.24, cdi: 0.15, ep: 0.3, aw: 2.6, as: 0.16, rear: 1, src: 'rearWing' }));
    add(ae66C({ k: AE66_K.DV, nm: 'floor', z: 0.4 * wb - b, y: yb(0.03), h0: 0.03, cl: 1.0, cd: 0.03, gl: 3, gn: 0, gx: 0, src: 'floor' })); return true; }
  const D = fm63Tyd(B), tF = fm63Dim(D[0]), tR = fm63Dim(D[1]), aF = tF.W * tF.D, aR = tR.W * tR.D, cw = 0.48 * 2 * (aF + aR) / 0.8757;
  const cdT = 0.195 + (B.fmPods === 'full' ? 0.06 : 0.02) + ({ airbox: 0.01, low: 0.02, none: 0.05 }[B.fmCover] || 0.02) + ({ pushrod: 0, outboard: 0.02, beam: 0.03 }[B.fmSusp] || 0);
  // (the tub, the driver and the pods: their drag at the cockpit's middle; their lift, a little, at each end)
  add(ae66C({ k: AE66_K.BD, nm: 'tub', z: 0.15, y: yb(0.45), h0: 0.45, cd: cdT }));
  add(ae66C({ k: AE66_K.BL, nm: 'bodyF', z: a, y: yb(0.25), h0: 0.25, cl: -0.05 })); add(ae66C({ k: AE66_K.BL, nm: 'bodyR', z: -b, y: yb(0.25), h0: 0.25, cl: -0.05 }));
  // (the open wheels: their drag at their middles, and a rotating wheel's lift)
  add(ae66C({ k: AE66_K.WH, nm: 'wheelsF', z: a, y: yb(tF.D / 2), h0: tF.D / 2, cd: cw * aF / (aF + aR), cl: -0.02 })); add(ae66C({ k: AE66_K.WH, nm: 'wheelsR', z: -b, y: yb(tR.D / 2), h0: tR.D / 2, cd: cw * aR / (aF + aR), cl: -0.02 }));
  // (the floor: its downforce by its ride height as its build's own law has it - see fm63Aero - its middle where its
  // front share puts it; a tunnel floor's law twice as steep)
  const FL = { step: [0.03, 1.05, 0.348], flat: [0.03, 1.25, 0.37], plain: [0.015, 0.25, 0.45], tunnel: [0.045, 2.5, 0.42] }[B.fmFloor] || [0.03, 1.05, 0.348], rh = (B.fmRhF + B.fmRhR) / 2;
  const kf = wb / 2.95 * (B.fmFloor === 'tunnel' ? clamp(1 - (rh - 30) / 60, 0.15, 1) : clamp(1 - (rh - 30) / 100, 0.2, 1));
  add(ae66C({ k: AE66_K.DV, nm: 'floor', z: FL[2] * wb - b, y: yb(rh / 1000), h0: rh / 1000, cl: FL[1] * kf, cd: FL[0], gl: B.fmFloor === 'tunnel' ? 2 : 3, gn: 0, gx: 0, yl: B.fmFloor === 'tunnel' ? 6 : 3, src: 'floor' }));
  if (B.fmBarge && B.fmFloor !== 'plain') add(ae66C({ k: AE66_K.DV, nm: 'barge', z: 0.6 * wb - b, y: yb(0.25), h0: 0.25, cl: 0.05, cd: 0.005, gl: 0 }));
  // (the wings: as fm63Aero has them, their angle setting nearer the stall the more it is turned up)
  const wingF = (T, ang, u, sz, hgt, nm, ge) => { if (!T) return; const k = Math.max(0.2, 1 + 0.07 * ang), cl = T[0] * k * sz, cd = T[1] * sz * (0.35 + 0.65 * k * k);
    add(ae66C({ k: AE66_K.WG, nm, z: a + u, y: yb(hgt), h0: hgt, cl, cd, cdi: T[1] * sz * 0.65 * k * k, ep: 0.15 * sz, aw: 3.0 / Math.max(0.4, k), as: clamp(0.2 - 0.011 * ang, 0.04, 0.3), rear: u < 0 ? 1 : 0, gl: ge ? 1 : 0, gn: 0.3, gx: 0.25, src: nm })); };
  wingF({ gp: [0.95, 0.10], f3000: [0.78, 0.085], f3: [0.55, 0.055] }[B.fmFW], B.fmFWa || 0, 0.69, B.fmFWs / 140, 0.07, 'frontWing', false);
  wingF({ gp: [1.45, 0.24], f3000: [1.15, 0.185], f3: [0.75, 0.125] }[B.fmRW], B.fmRWa || 0, -wb - 0.32, B.fmRWs / 100 * clamp(1 + 0.25 * (B.fmRWh - 845) / 1000, 0.85, 1.15), (B.fmRWh || 845) / 1000, 'rearWing', false);
  P.fmB = B; return true;
}
// ---- the sheet: the parts, matched to the car's figures ----
function ae66Build(S) {
  const K = carSetup(S), H = carShape(S), hcg = K.sp.hcg, a = K.a, b = K.b, wb = a + b, A0 = S.aero && S.aero.length >= 2 ? S.aero : [0.85, 0, 0.5];
  let D = null; if (!S.formula) try { D = factoryFor(S.id).fittedDesign(S.id); } catch (e) { D = null; }
  const P = ae66Prof(S, K, H, D), C = [], add = o => C.push(o), yb = h => h - hcg, R = wheelOf(S).R, E = (() => { try { return engLayout(S); } catch (e) { return null; } })();
  const sh = { C, P, warn: [], cd0: A0[0], cl0: A0[1], f0: A0[2] != null ? A0[2] : 0.5, a, b, wb, hcg };
  if (S.formula) ae66Formula(S, K, P, add);
  else {
    // the body: its drag by its shape (a slant near 30 degrees the worst, a square back's base, an upright screen and a
    // bluff nose), its lift at each end (a fastback's tail lifts most), at its frontal area's middle and over each axle
    const d = Math.PI / 180, phi = P.phi, t = smooth(15 * d, 50 * d, phi), nb = P.notch > 0.3 ? 1 : 0;
    const Cd = 0.25 + 0.07 * Math.exp(-Math.pow((phi - 28 * d) / (9 * d), 2)) * (1 - 0.5 * nb) + 0.05 * t * t + 0.03 * nb + 0.03 * smooth(25 * d, 60 * d, P.ws) + 0.04 * smooth(0.65, 1.0, P.nose);
    const Clr = nb ? 0.12 : 0.05 + 0.27 * (1 - t), Clf = 0.1;
    sh.kb = nb ? 2.6 : 3.0 + 2.0 * t; sh.baseF = clamp(0.3 + 0.2 * t + 0.05 * nb, 0.25, 0.55);
    const hD = clamp(0.48 * P.Ht + 0.15 * P.st[0].f, 0.3, 2.5);
    add(ae66C({ k: AE66_K.BD, nm: 'body', z: (P.zf + P.zr) / 2 * 0.3, y: yb(hD), h0: hD, cd: Cd * P.A, src: '' }));
    add(ae66C({ k: AE66_K.BL, nm: 'bodyF', z: a, y: yb(P.floorAt(a)), h0: P.floorAt(a), cl: -Clf * P.A }));
    add(ae66C({ k: AE66_K.BL, nm: 'bodyR', z: -b, y: yb(P.floorAt(-b)), h0: P.floorAt(-b), cl: -Clr * P.A }));
    // the wheels in their arches, the mirrors
    add(ae66C({ k: AE66_K.WH, nm: 'wheelsF', z: a, y: yb(R), h0: R, cd: 0.034 * P.A })); add(ae66C({ k: AE66_K.WH, nm: 'wheelsR', z: -b, y: yb(R), h0: R, cd: 0.022 * P.A }));
    { const zM = D && D.mirrorZ != null ? D.mirrorZ + P.zOff : (P.roofFront ? P.roofFront.z + 0.45 : a * 0.4); if (!(D && D.noMirrors)) for (const sd of [1, -1]) add(ae66C({ k: AE66_K.DR, nm: sd > 0 ? 'mirrorL' : 'mirrorR', x: sd * (P.W / 2 + 0.04), z: zM, y: yb(P.topAt(zM) + 0.08), h0: P.topAt(zM) + 0.08, cd: 0.011, src: sd > 0 ? 'mirrorL' : 'mirrorR' })); }
    // the radiator's air (its openings', and the coolers'), where it sits; an air-cooled engine's fan's
    const cool = { A: 0 }; ae66Parts(S, P, D, K, add, cool);
    if (E && E.rad) { const air = E.cool === 'air', hz = (E.rad[1] + E.rad[2]) / 2, cdC = air ? 0.012 : clamp(0.012 + 0.03 * (cool.A || 0.15) + 0.05 * (E.rad[2] - E.rad[1]) * 0.6, 0.015, 0.06);
      add(ae66C({ k: AE66_K.CO, nm: 'cooling', z: air ? -b - 0.25 : E.rad[0], y: yb(air ? P.topAt(-b - 0.25) : hz), h0: air ? P.topAt(-b - 0.25) : hz, cd: cdC, cl: air ? 0 : -0.15 * cdC / 0.03 * 0.1 })); }
    // the body in yaw: its slender-body side force (its height with its mirror image under the road), its middle where
    // the sections grow; its cross-flow on each half of its side; its lift rising; flat to the air from above
    const he = clamp((P.As + 0.5 * P.L * P.st[0].f) / Math.max(1, P.L), 0.4, 3.5);
    sh.bY = AE66.kY * Math.PI * he * he; sh.zY = P.zY; sh.yY = yb(0.55 * P.Ht); sh.cfA = [AE66.cf * P.cfa[0], AE66.cf * P.cfa[1]]; sh.cfz = P.cfz; sh.ycf = yb(0.5 * (P.Ht + P.st[0].f));
    sh.kyl = AE66.kL * P.A; sh.kaF = AE66.kaF * P.A; sh.kaR = AE66.kaR * P.A; sh.khF = AE66.kh * P.A / 2; sh.khR = AE66.kh * P.A / 2; sh.top = AE66.kv * P.Ap;
  }
  if (S.formula) { // (an open-wheeler in yaw: its slender tub and its wheels' sides; its plan small)
    sh.kb = 3.0; sh.baseF = 0.15; const he = 0.6; sh.bY = AE66.kY * Math.PI * he * he * 0.7; sh.zY = a * 0.6; sh.yY = yb(0.4); sh.cfA = [0.6 * 1.3, 0.6 * 1.6]; sh.cfz = [a * 0.4, -b * 0.6]; sh.ycf = yb(0.35);
    sh.kyl = 0.5 * 1.4; sh.kaF = 0.8 * 1.4; sh.kaR = 0.2; sh.khF = 0; sh.khR = 0; sh.top = AE66.kv * 3.5; }
  ae66Match(S, sh, A0);
  // the wake it leaves: its size, its strength, its heat
  const Af = S.formula ? 1.35 : P.A;
  sh.W = P.W; sh.H = S.formula ? 0.95 : P.Ht; sh.L = P.L; sh.zf = P.zf; sh.zr = P.zr; sh.Af = Af; sh.cdW = A0[0]; sh.clA = A0[1];
  sh.Q = E && E.Pmax ? 0.7 * E.Pmax : 1.2e5; sh.ymid = yb(0.5 * (P.st[0].f + (S.formula ? 0.6 : P.Ht * 0.8)));
  return sh;
}
// (no shape to read: the car's figures at its axles and its middle, as before this round)
function ae66Plain(S, why) {
  const K = carSetup(S), A0 = S.aero && S.aero.length >= 2 ? S.aero : [0.85, 0, 0.5], hcg = K.sp.hcg, H = carShape(S), C = [];
  C.push(ae66C({ k: AE66_K.BD, nm: 'body', z: 0, y: 0, h0: hcg, cd: A0[0] }), ae66C({ k: AE66_K.BL, nm: 'bodyF', z: K.a, y: 0, h0: hcg, cl: A0[1] * (A0[2] != null ? A0[2] : 0.5) }), ae66C({ k: AE66_K.BL, nm: 'bodyR', z: -K.b, y: 0, h0: hcg, cl: A0[1] * (1 - (A0[2] != null ? A0[2] : 0.5)) }));
  return { C, P: null, warn: ['plain: ' + why], cd0: A0[0], cl0: A0[1], f0: A0[2], a: K.a, b: K.b, wb: K.a + K.b, hcg, kb: 3, baseF: 0.3, bY: (S.sideA || 3) * 0.8, zY: S.sideZ || 0.25, yY: 0, cfA: [(S.sideA || 3) * 0.5, (S.sideA || 3) * 0.5], cfz: [1, -1], ycf: 0,
    kyl: 1.6 * 2, kaF: 1.4 * 2, kaR: 0.6, khF: 0.6, khR: 0.6, top: 6, W: 2 * H.hw, H: H.roof, L: H.zf - H.zr, zf: H.zf, zr: H.zr, Af: 2, cdW: A0[0], clA: A0[1], Q: 1.2e5, ymid: 0, mF: 1, mL: 1 };
}
// The parts' sum matched to the car's figures: every drag scaled alike to the car's drag area; the fittings' downforce
// scaled alike (kept as near their own estimates as the figures allow) and the body's lift at each axle what is left, so
// the downforce and its front share - the downforce's own centre of pressure between the axles, as the game's figures
// have it (a single-seater's build sums its parts' lift by where each sits: fm63Aero) - are the car's. The drag acts at
// its own height on top of that (it was put through the centre of gravity before this round). Then the parts that
// answer the air alike, in the same place, are gathered into one.
function ae66Match(S, sh, A0) {
  const C = sh.C, a = sh.a, b = sh.b, wb = sh.wb; let cdR = 0; for (const c of C) cdR += c.cd;
  const kD = cdR > 0 ? A0[0] / cdR : 1; for (const c of C) { c.cd *= kD; c.cdi *= kD; }
  let Dm = 0; for (const c of C) Dm += c.cd * c.h0 / wb;
  const isB = c => c.k === AE66_K.BL, L = A0[1], f = A0[2] != null ? A0[2] : 0.5, Lf = L * f;
  let Pd = 0, Pf = 0, Pa = 0, bF = null, bR = null; for (const c of C) { if (isB(c)) { if (c.z > 0) bF = c; else bR = c; continue; } Pd += c.cl; Pf += c.cl * (c.z + b) / wb; Pa += Math.abs(c.cl); }
  if (!bF) { bF = ae66C({ k: AE66_K.BL, nm: 'bodyF', z: a, y: -sh.hcg + 0.25, h0: 0.25, cl: 0 }); C.push(bF); } if (!bR) { bR = ae66C({ k: AE66_K.BL, nm: 'bodyR', z: -b, y: -sh.hcg + 0.25, h0: 0.25, cl: 0 }); C.push(bR); }
  const Pr = Pd - Pf, A1 = Lf - bF.cl, A2 = L - Lf - bR.cl, w = 1, P2 = Pa * Pa;
  let kL = 1; if (Pa > 1e-6) kL = clamp((A1 * Pf + A2 * Pr + w * P2) / (Pf * Pf + Pr * Pr + w * P2), 0.3, 3);
  for (const c of C) if (!isB(c)) { c.cl *= kL; if (c.k === AE66_K.WG) c.cdi = c.cdi; }
  // (the body's lift at each axle: what the figures leave once the fittings are counted; held at the axles, each acts on
  // its own axle only)
  bF.cl = Lf - kL * Pf; bF.z = a; bR.cl = L - kL * Pd - bF.cl; bR.z = -b;
  sh.kD = kD; sh.kL = kL; sh.Dm = Dm;
  if (kL <= 0.31 || kL >= 2.99) sh.warn.push('fittings scaled ' + kL.toFixed(2));
  // (gather: the drags at the nose and at the tail, the ground-effect devices of one law at each end, the spoilers)
  let DT = null; try { DT = DETACH; } catch (e) { DT = null; }
  const keep = [], grp = new Map();
  for (const c of C) { const g = (c.k === AE66_K.DR || c.k === AE66_K.SP || (c.k === AE66_K.DV && c.gl === 0)) && !(c.src && (/^(mirrorL|mirrorR|bumperF|bumperR)$/.test(c.src) || (DT && DT[c.src]))) ? c.k + ':' + (c.z > 0 ? 'f' : 'r') + ':' + c.gl : null;
    if (!g) { keep.push(c); continue; } const o = grp.get(g); if (!o) { const n = Object.assign({}, c, { nm: c.nm, wsum: Math.abs(c.cl) + c.cd + 1e-9 }); n.x *= n.wsum; n.y *= n.wsum; n.z *= n.wsum; n.h0 *= n.wsum; grp.set(g, n); keep.push(n); continue; }
    const wv = Math.abs(c.cl) + c.cd + 1e-9; o.cd += c.cd; o.cl += c.cl; o.cdi += c.cdi; o.x += c.x * wv; o.y += c.y * wv; o.z += c.z * wv; o.h0 += c.h0 * wv; o.wsum += wv; o.nm += '+' + c.nm; o.src = ''; }
  for (const o of grp.values()) { o.x /= o.wsum; o.y /= o.wsum; o.z /= o.wsum; o.h0 /= o.wsum; delete o.wsum; }
  sh.C = keep;
  // (the sums at rest, for the checks)
  let cd = 0, cl = 0, cf = 0; for (const c of keep) { cd += c.cd; cl += c.cl; cf += c.cl * (c.z + b) / wb; }
  sh.sum = [cd, cl, Math.abs(cl) > 1e-6 ? cf / cl : 0.5];
}
// The ground-effect laws (each a factor, 1 at the part's own height h0): 1, a lip, splitter, skirt or diffuser - its
// downforce rising as the gap under it closes (as the gap's power -n) until the flow under it chokes and it stalls (below
// about x of its own height); 2 and 3, a single-seater's floor as its build's own law (fm63Aero) has it - at its best at
// 30 mm and below (its plank on the road keeps the floor itself off it)
function ae66Ge(c, h) {
  if (c.gl === 1) { const x = Math.max(0.02, h / Math.max(0.01, c.h0)), s = c.gx, n0 = 1 - Math.exp(-1 / (s * s)); return Math.min(4, Math.pow(x, -c.gn) * (1 - Math.exp(-(x * x) / (s * s))) / n0); }
  if (c.gl === 2 || c.gl === 3) { const mm = h * 1000, m0 = c.h0 * 1000, f = v => c.gl === 2 ? clamp(1 - (v - 30) / 60, 0.15, 1) : clamp(1 - (v - 30) / 100, 0.2, 1); return f(mm) / f(m0); }
  return 1;
}
// ---- each step: the air on each part, and the parts' forces where they act ----
// c: the car (its place, attitude, motion; its wheels' ground heights), S its spec, M its axes, V and Wv its velocity and
// spin (world), T the stage (its wind and air), DR its damage (real), push: a force at a place on the body
function ae66Step(c, S, K, M, V, Wv, T, info, DR, dt, push) {
  const sh = ae66Sheet(S), C = sh.C, n = Math.min(C.length, 64), X = AE66_X, st = c.ae66 || (c.ae66 = { t: 0, tr: new Map(), kb: 0, sd: 1, vc: 0, dT: 0, dr: 1, dl: 1, cd: 0, cl: 0, wk: 0, near: 0 });
  st.t += dt;
  const rho = rhoAt(T, c.y), Lx = M[0], Ly = M[1], Lz = M[2], Ex = M[3], Ey = M[4], Ez = M[5], Fx = M[6], Fy = M[7], Fz = M[8];
  // the wind: the day's, as open as the road is to it there, in gusts (as before this round)
  let wx = 0, wz = 0; if (T.windV) { c.wt = (c.wt || 0) + dt; const ex = windExposure(T)[clamp(info.i, 0, T.pts.length - 1)] * (0.75 + 0.35 * Math.sin(c.wt * 0.6) * Math.sin(c.wt * 0.23 + 2) * (T.windG || 1)); wx = T.windV[0] * ex; wz = T.windV[1] * ex; }
  const Vx = V[0] - wx, Vy = V[1], Vz = V[2] - wz, ua = Vx * Fx + Vy * Fy + Vz * Fz, va = Vx * Lx + Vy * Ly + Vz * Lz, wa = Vx * Ex + Vy * Ey + Vz * Ez;
  const oL = Wv[0] * Lx + Wv[1] * Ly + Wv[2] * Lz, oE = Wv[0] * Ex + Wv[1] * Ey + Wv[2] * Ez, oF = Wv[0] * Fx + Wv[1] * Fy + Wv[2] * Fz;
  // the road under the car: the wheels' ground, front and rear
  const W = c.w, KW = K.W; let gF = 0, nF = 0, gR = 0, nR = 0; for (let i = 0; i < 4; i++) { const wh = W[i]; if (!wh || wh.g === undefined || !isFinite(wh.g)) continue; if (KW[i].lz > 0) { gF += wh.g; nF++; } else { gR += wh.g; nR++; } }
  const hasG = nF > 0 && nR > 0; if (hasG) { gF /= nF; gR /= nR; }
  const a = sh.a, b = sh.b, wb = sh.wb;
  for (let i = 0; i < n; i++) { const p = C[i]; X.px[i] = c.x + Lx * p.x + Ex * p.y + Fx * p.z; X.py[i] = c.yb + Ly * p.x + Ey * p.y + Fy * p.z; X.pz[i] = c.z + Lz * p.x + Ez * p.y + Fz * p.z;
    X.h[i] = hasG ? Math.max(0.002, X.py[i] - (gR + (gF - gR) * (p.z + b) / wb)) : p.h0; X.dx[i] = 0; X.dz[i] = 0; X.ds[i] = 0; X.db[i] = 0; }
  // the cars near: the air their wakes leave on each part, the push of one close behind, the pull of one alongside
  st.kb = 0; st.sd = 1; st.dT = 0; st.wk = 0; st.near = 0;
  if (c.rivals && c.rivals.length && AE66.on !== 'solo') ae66Near(c, sh, st, M, wx, wz, rho, push, n);
  else if (st.tr.size) st.tr.clear();
  // damage: the body crushed (more drag everywhere), panels standing open (their drag), fittings torn off (gone)
  const kDm = DR ? 1 + (DR.aero || 0) : 1, gone = DR && DR.gone66 ? DR.gone66 : null, dmgF = DR && DR.dents && DR.dents.length ? ae66Dents(sh, DR) : null;
  const rearCut = 1 - AE66.ps.kr * st.kb, baseCut = 1 - AE66.ps.kb * st.kb * sh.baseF, sd = st.sd;
  const sp2 = ua * ua + va * va + wa * wa, U0 = Math.sqrt(sp2), s2 = U0 > 0.5 ? (va * va) / Math.max(0.25, ua * ua + va * va) : 0;
  let FF = 0, FE = 0, mT = 0, vc = null, vb = null; const q0 = 0.5 * rho;
  for (let i = 0; i < n; i++) { const p = C[i];
    if (gone && p.src && gone[p.src]) continue;
    // the air this part meets: the car's own motion less the wind, its turn about the centre of gravity, the wakes
    let u = ua + oL * p.y - oE * p.x, v = va + oE * p.z - oF * p.y, w = wa + oF * p.x - oL * p.z;
    const ddx = X.dx[i], ddz = X.dz[i]; if (ddx !== 0 || ddz !== 0) { u -= ddx * Fx + ddz * Fz; v -= ddx * Lx + ddz * Lz; w -= ddx * Ex + ddz * Ez; }
    const U = Math.sqrt(u * u + v * v + w * w), fw = u > 0 ? 1 : 0.2, tur = X.ds[i] > 0 || X.db[i] > 0 ? Math.pow(Math.max(0.05, 1 - Math.min(0.9, X.ds[i])), AE66.dev) * Math.pow(Math.max(0.05, 1 - Math.min(0.9, X.db[i])), AE66.devB) : 1, dk = dmgF ? dmgF[i] : 1;
    let fL = 0, fE = 0, fF = 0, Ld = 0;
    switch (p.k) {
      case 1: { // the body's drag: more in yaw (along the body), less with a nose close behind, more alongside another
        const cd = p.cd * kDm * (1 + sh.kb * s2) * baseCut * sd + (DR && DR.paero ? DR.paero * sh.cd0 : 0); fF = -q0 * cd * U * u; fE = -q0 * cd * U * w; break; }
      case 2: { // the body's lift over an axle: with yaw, the body's incidence (nose up lifts the nose), its height there
        const front = p.z > 0, al = clamp(-Math.atan2(w, Math.max(1, Math.abs(u))), -0.35, 0.35), dh = clamp(X.h[i] - p.h0, -0.1, 0.15);
        const cl = p.cl - sh.kyl * s2 * (front ? 0.45 : 0.55) - (front ? sh.kaF : sh.kaR) * al - (front ? sh.khF : sh.khR) * dh; Ld = q0 * u * u * cl * fw; break; }
      case 3: { // a fitting standing in the air (a scoop, a pod, a bar, a mirror): its drag along the air it meets
        const k = q0 * p.cd * kDm * U; fF = -k * u; fL = -k * v * 0.6; fE = -k * w * 0.6; Ld = q0 * u * u * p.cl * fw; break; }
      case 4: { // a pair of wheels: their drag (with the air they meet low down), an open wheel's lift
        const k = q0 * p.cd * kDm * U; fF = -k * u; fL = -k * v * 0.4; fE = -k * w * 0.4; Ld = q0 * u * u * p.cl * fw; vb = (vb || 0) + Math.max(0, u) * 0.5; break; }
      case 5: { // the radiator's air: its drag, and the speed of the air through it (for the engine's cooling)
        const k = q0 * p.cd * kDm * U; fF = -k * u; Ld = q0 * u * u * p.cl * fw; vc = u; break; }
      case 6: { // a device working the air under or over the body: in its ground effect, less in yaw (the air leaking in
        // under the sides), less in a wake; a rear one less with a nose close behind it
        const g = ae66Ge(p, X.h[i]), yl = p.yl ? Math.max(0, 1 - p.yl * s2) : 1, rc = p.rear ? rearCut : 1;
        Ld = q0 * u * u * p.cl * g * yl * tur * fw * rc * dk; fF = -q0 * p.cd * kDm * U * u * (0.6 + 0.4 * Math.min(2, g)); break; }
      case 7: { // a spoiler or lip on the tail: as the air over the deck reaches it (less in yaw, in a wake, close behind)
        const yl = Math.max(0, 1 - 2 * s2); Ld = q0 * u * u * p.cl * yl * tur * fw * rearCut * dk; fF = -q0 * p.cd * kDm * U * u; break; }
      case 8: { // a wing: its angle of attack (the body's pitch, its turn, the air's own angle there), its stall, its
        // induced drag with its lift; its end plates a fin in yaw; in ground effect if it is low (a front wing)
        const da = AE66.kw * Math.atan2(w, Math.max(1, Math.abs(u))), as = p.as; let kA = 1 + p.aw * da;
        if (da > as) { const pk = 1 + p.aw * as; kA = Math.max(0.55 * pk, pk - 0.8 * p.aw * (da - as)); } kA = Math.max(-0.6, kA);
        const g = p.gl ? ae66Ge(p, X.h[i]) : 1, kw = kA * g * tur * fw * (p.rear ? rearCut : 1) * dk;
        Ld = q0 * u * u * p.cl * kw; const cdw = p.cd - p.cdi + p.cdi * kw * kw + (da > as ? 0.4 * p.cl * (da - as) : 0); fF = -q0 * U * u * kDm * cdw; fE = -q0 * U * w * kDm * cdw; fL = -q0 * p.ep * 1.5 * Math.abs(u) * v; break; }
    }
    // (a part's lift or downforce stands square to the air it meets, its drag along it: in the body's axes the downforce
    // leans forward as the air comes down onto the part - the body pitched nose down, the part rising - and back as it
    // comes up from under it)
    if (Ld !== 0) { const Uv = Math.sqrt(u * u + w * w) || 1; fF += Ld * w * Math.sign(u || 1) / Uv; fE -= Ld * Math.abs(u) / Uv; }
    const fx = Lx * fL + Ex * fE + Fx * fF, fy = Ly * fL + Ey * fE + Fy * fF, fz = Lz * fL + Ez * fE + Fz * fF;
    push(fx, fy, fz, X.px[i] - c.x, X.py[i] - c.yb, X.pz[i] - c.z);
    FF += fF; FE += fE; mT += -fE * (p.z + b) / wb + fF * X.h[i] / wb; }
  // the body across the air: its slender-body side force (where the sections grow), its cross-flow on each half of its
  // side (each half's own air: its turn damps the car's yaw), and flat to the air from above or below at each end
  if (sh.bY) { const vY = va + oE * sh.zY - oF * sh.yY, fy0 = -q0 * sh.bY * Math.abs(ua) * vY;
    ae66Push(push, M, c, fy0, 0, 0, 0, sh.yY, sh.zY);
    for (let k = 0; k < 2; k++) { const zk = sh.cfz[k], vk = va + oE * zk - oF * sh.ycf, f = -q0 * sh.cfA[k] * Math.abs(vk) * vk; ae66Push(push, M, c, f, 0, 0, 0, sh.ycf, zk); }
    for (const zk of [sh.zf * 0.5, sh.zr * 0.5]) { const wk = wa + oF * 0 - oL * zk, f = -q0 * sh.top * 0.5 * Math.abs(wk) * wk; ae66Push(push, M, c, 0, f, 0, 0, 0, zk); } }
  // (what the car's own readouts and the engine take from it: the air through the radiator, its drag and downforce
  // now as areas, against its figures)
  const qq = q0 * Math.max(1, sp2); st.cd = -FF / qq; st.cl = -FE / qq; st.clF = mT / qq; st.dr = sh.cd0 > 0 ? st.cd / sh.cd0 : 1; st.dl = Math.abs(sh.cl0) > 0.05 ? st.cl / sh.cl0 : 1;
  st.vc = vc; st.vb = vb; st.U = U0;
}
// (a force given in the body's axes at a place in them)
function ae66Push(push, M, c, fL, fE, fF, x, y, z) { push(M[0] * fL + M[3] * fE + M[6] * fF, M[1] * fL + M[4] * fE + M[7] * fF, M[2] * fL + M[5] * fE + M[8] * fF, M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z); }
// a dent near a fitting takes from what it does (a crushed nose, its splitter; a smashed tail, its wing): each part's
// share left (cached by the damage's version)
function ae66Dents(sh, DR) {
  if (sh._dv === DR.ver && sh._dd === DR) return sh._df; const C = sh.C, out = new Float64Array(C.length).fill(1);
  for (let i = 0; i < C.length; i++) { const p = C[i]; if (p.k !== AE66_K.DV && p.k !== AE66_K.SP && p.k !== AE66_K.WG) continue; let k = 1;
    for (const d of DR.dents) { const dd = Math.hypot((d.x || 0) - p.x, (d.y || 0) - p.y, (d.z || 0) - p.z), r = (d.r || 0.3) + 0.25; if (dd < r) k *= 1 - Math.min(0.8, 3 * (d.d || 0) * (1 - dd / r)); }
    out[i] = Math.max(0.2, k); }
  sh._dv = DR.ver; sh._dd = DR; sh._df = out; return out;
}
// ---- the cars near: their wakes, the push of a nose close behind, the pull alongside ----
// Each car near keeps, as this car sees it, its path through the air (a point every few metres: where it was, its own
// air speed then, when): the wake it leaves lies along that path, drifting with the wind since. At each of this car's
// parts the wake's deficit (as the far wake's law has it - its momentum, the car's drag, spread over a growing area -
// deeper in the near wake, with its mirror image under the road) moves the air there along with the car ahead: so each
// part meets slower air (less drag, less downforce, less air through a radiator) and warmer air (the heat the car ahead
// leaves in it).
function ae66Near(c, sh, st, M, wx, wz, rho, push, n) {
  const R = c.rivals, X = AE66_X, C = sh.C, TR = AE66.tr, WK = AE66.wk, Lx = M[0], Lz = M[2], Fx = M[6], Fz = M[8], Ex = M[3], Ey = M[4], Ez = M[5];
  for (const r of R) {
    if (!r || r === c || r.ev || !r.S || !r.S.aero || !r.V || !r.M) continue;
    const ddx = r.x - c.x, ddz = r.z - c.z, d2 = ddx * ddx + ddz * ddz; let tr = st.tr.get(r);
    if (d2 > TR.far * TR.far) { if (tr) st.tr.delete(r); continue; }
    if (!tr) { tr = { b: new Float64Array(TR.n * 7), h: -1, k: 0, s: 0, seen: 0 }; st.tr.set(r, tr); }
    const rs = ae66Sheet(r.S), rvx = r.V[0] - wx, rvz = r.V[2] - wz, rU = Math.hypot(rvx, rvz);
    ae66Crumb(tr, r, rvx, rvz, st.t); tr.seen = st.t; st.near++;
    // its nose close behind this car's tail: its stagnation pressure on this car's base (less drag; less downforce on
    // the rear devices - the car ahead goes loose)
    const rM = r.M, nx = r.x + rM[6] * rs.zf - c.x, ny = r.yb + rM[7] * rs.zf - c.yb, nz = r.z + rM[8] * rs.zf - c.z;
    const zp = nx * Fx + ny * M[7] + nz * Fz, xp = nx * Lx + ny * M[1] + nz * Lz, lam = AE66.ps.la * sh.L + AE66.ps.lb, gap = sh.zr - zp;
    if (gap > -0.4 && gap < 5 * lam) { const kb = Math.exp(-Math.max(0, gap) / lam) * Math.exp(-Math.pow(xp / (0.5 * sh.W), 2)); st.kb = 1 - (1 - st.kb) * (1 - kb); }
    // alongside: the air between the two cars speeds up and pulls them together; each has more drag
    { const cx = ddx * Fx + (r.yb - c.yb) * M[7] + ddz * Fz, cy = ddx * Lx + (r.yb - c.yb) * M[1] + ddz * Lz, ol = Math.min(sh.zf, cx + rs.zf) - Math.max(sh.zr, cx + rs.zr), gl = Math.abs(cy) - 0.5 * (sh.W + rs.W);
      if (ol > 0 && gl < 2.5 && gl > -0.6) { const U = Math.max(0, Math.abs(c.V[0] * Fx + c.V[2] * Fz)), ka = Math.exp(-Math.max(0, gl) / AE66.sb.gl), f = 0.5 * rho * U * U * AE66.sb.k * ol * 0.75 * Math.min(sh.H, rs.H) * ka * Math.sign(cy);
        const zc = (Math.min(sh.zf, cx + rs.zf) + Math.max(sh.zr, cx + rs.zr)) / 2; ae66Push(push, M, c, f, 0, 0, Math.sign(cy) * sh.W / 2, sh.ymid, zc); st.sd *= 1 + AE66.sb.kd * (ol / sh.L) * Math.exp(-Math.max(0, gl) / AE66.sb.gd); } }
    // its wake: where this car is along that car's path (the nearest stretch, each point drifted with the wind)
    if (tr.k < 2 || rU < 2) continue;
    const B = tr.b, N = TR.n, k0 = tr.h, t = st.t; let best = -1, bd = 1e18;
    for (let j = 0; j < tr.k; j += 3) { const o = ((k0 - j + N) % N) * 7, age = t - B[o + 5], x = B[o] + wx * age - c.x, z = B[o + 2] + wz * age - c.z, dd = x * x + z * z; if (dd < bd) { bd = dd; best = j; } }
    for (let j = Math.max(0, best - 3); j <= Math.min(tr.k - 1, best + 3); j++) { const o = ((k0 - j + N) % N) * 7, age = t - B[o + 5], x = B[o] + wx * age - c.x, z = B[o + 2] + wz * age - c.z, dd = x * x + z * z; if (dd < bd) { bd = dd; best = j; } }
    if (bd > 400) continue;
    // (the stretch between that point and its neighbour towards the car: this car's place along it)
    let j1 = best, j0 = Math.max(0, best - 1); if (j0 === j1) j1 = Math.min(tr.k - 1, 1);
    const o0 = ((k0 - j0 + N) % N) * 7, o1 = ((k0 - j1 + N) % N) * 7, a0 = t - B[o0 + 5], a1 = t - B[o1 + 5];
    const x0 = B[o0] + wx * a0, z0 = B[o0 + 2] + wz * a0, x1 = B[o1] + wx * a1, z1 = B[o1 + 2] + wz * a1;
    let tx = x0 - x1, tz = z0 - z1; const sl = Math.hypot(tx, tz); if (sl < 1e-3) continue; tx /= sl; tz /= sl;
    const pr = clamp(((c.x - x1) * tx + (c.z - z1) * tz) / sl, -1, 2), Px = x1 + tx * sl * pr, Pz = z1 + tz * sl * pr, Py = B[o1 + 1] + (B[o0 + 1] - B[o1 + 1]) * clamp(pr, 0, 1);
    const sP = B[o1 + 6] + sl * pr, sNow = tr.s + Math.hypot(r.x - B[k0 * 7], r.z - B[k0 * 7 + 2]), age = a1 + (a0 - a1) * clamp(pr, 0, 1);
    const vkx = B[o1 + 3] + (B[o0 + 3] - B[o1 + 3]) * clamp(pr, 0, 1), vkz = B[o1 + 4] + (B[o0 + 4] - B[o1 + 4]) * clamp(pr, 0, 1), Uk = Math.hypot(vkx, vkz);
    if (age > TR.age || Uk < 2) continue;
    const tail = -rs.zr, xg = sNow - sP - tail, xa = Uk * age - tail, xc = Math.max(xg, xa);
    if (xc < -0.5 - 0.6 * sh.L) continue;
    const yG = Py - rs.hcg, hc0 = WK.hc * rs.H, nxv = tz, nzv = -tx, vB = rs.clA > 0 ? WK.kV * rs.clA : 0, upB = clamp(WK.up * rs.clA / Math.max(0.5, rs.Af), -0.01, 0.05);
    const heat = 2 * rs.Q / (rho * 1005 * Math.max(5, Uk) * Math.max(0.2, rs.cdW));
    for (let i = 0; i < n; i++) {
      const ex = X.px[i] - Px, ez = X.pz[i] - Pz, al = ex * tx + ez * tz, lat = ex * nxv + ez * nzv, x = xc - al;
      if (x < -0.1) continue;
      const hh = X.py[i] - yG, xp = Math.max(0, x);
      // (the body's wake: its deficit here, with its mirror image under the road)
      const gA = Math.sqrt(1 + xp / (WK.xb * rs.H)), sy = WK.cy * rs.W * gA, sz = WK.cz * rs.H * gA, ly = lat * lat / (2 * sy * sy);
      let dA = 0; if (ly < 9) { const dc = Math.min(WK.max, rs.cdW / (4 * Math.PI * sy * sz) * (1 + WK.nb * Math.exp(-xp / (WK.xn * rs.H))));
        dA = dc * Math.exp(-ly) * (Math.exp(-(hh - hc0) * (hh - hc0) / (2 * sz * sz)) + Math.exp(-(hh + hc0) * (hh + hc0) / (2 * sz * sz))); }
      // (a downforce car's vortices)
      let dB = 0; if (vB > 0) { const gB = Math.cbrt(1 + xp / (WK.xbB * rs.H)), sy2 = WK.cyB * rs.W * gB, sz2 = WK.czB * rs.H * gB, hb = Math.min(3, hc0 + upB * xp), ly2 = lat * lat / (2 * sy2 * sy2);
        if (ly2 < 9) dB = vB / (4 * Math.PI * sy2 * sz2) * Math.exp(-ly2) * (Math.exp(-(hh - hb) * (hh - hb) / (2 * sz2 * sz2)) + Math.exp(-(hh + hb) * (hh + hb) / (2 * sz2 * sz2))); }
      const d = dA + dB; if (d < 1e-4) continue;
      X.dx[i] += d * vkx; X.dz[i] += d * vkz; X.ds[i] += dA; X.db[i] += dB;
      if (C[i].k === AE66_K.CO) st.dT += d * heat; if (C[i].k === AE66_K.BD) st.wk = Math.max(st.wk, d); }
  }
  // (forget the paths of cars not seen for a while)
  if (st.tr.size > R.length) for (const [k, v] of st.tr) if (st.t - v.seen > 5) st.tr.delete(k);
}
// (a point on a car's path, as this car keeps it: every few metres, or a quarter second; a jump - a car put back on the
// road, a flashback - starts the path again)
function ae66Crumb(tr, r, vx, vz, t) {
  const TR = AE66.tr, N = TR.n, B = tr.b;
  if (tr.k > 0) { const o = tr.h * 7, d = Math.hypot(r.x - B[o], r.z - B[o + 2]); if (d > 30) { tr.k = 0; tr.h = -1; tr.s = 0; }
    else if (d < TR.ds && t - B[o + 5] < TR.dt) return; else tr.s += d; }
  tr.h = (tr.h + 1) % N; const o = tr.h * 7; B[o] = r.x; B[o + 1] = r.yb; B[o + 2] = r.z; B[o + 3] = vx; B[o + 4] = vz; B[o + 5] = t; B[o + 6] = tr.s; tr.k = Math.min(N, tr.k + 1);
}
