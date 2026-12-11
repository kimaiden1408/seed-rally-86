# Round 89: the Earth - free roam over the whole Earth at 1:1, streamed (notes/r89-analysis.md; claude/earth-2026-12.md).
#  - The Earth's worker (e89w.js, in the page as the text of <script id="sr86earthw">): Overture Maps' PMTiles read by
#    HTTP ranges (roads, buildings, water, land cover), Mapterhorn's and AWS's terrain tiles decoded to heights, the
#    roads' heights (smoothed land, junctions eased into it, bridges and tunnels solved as structures), their meshes, the
#    buildings', the water's, the trees', the land's quadtree nodes graded to the roads; the physics' data for each square.
#  - The page's side (e89earth.js: EARTH, E89UI): the anchor frame set again under the car as it goes, the land's
#    quadtree to the horizon with its picture from space (Sentinel-2 cloudless 2016, EOX), the squares of roads round the
#    car, built a few milliseconds a frame; the physics' surfaces, walls and water; the HUD's map; the place picker.
#  - The engine's hooks: a stage with T.earth drives on the Earth's surfaces, walls and water, has no stage edge, no
#    course of its own to locate on (always far off it), no countdown and no timing; its camera keeps above the Earth's
#    ground (not in a tunnel); the fog and the far plane open out to the horizon, the sky's dome beyond it.
# Applied after patches/r86.py (stamp D88A -> D89A). Each replacement must match exactly once.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'
EARTH = rd('e89earth.js')
WORKER = rd('e89w.js')

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def modules(st, rep):
    if '</script>' in WORKER or '</script>' in EARTH: raise SystemExit('a closing script tag inside the Earth code')
    rep('<script id="sr86core">', '<script type="text/plain" id="sr86earthw">\n' + WORKER + '</script>\n<script id="sr86core">')
    rep("// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====", EARTH + "\n// ==== ROUND 84: A HIGHWAY'S OWN THINGS ====")

def physics(st, rep):
    rep("function surfaceY(T, info, x, z, y, sc) {\n  if (W86.on && W86.T === T) {",
        "function surfaceY(T, info, x, z, y, sc) {\n  if (T.earth) return EARTH.surf(x, z, y); // (round 89: on the Earth, its surfaces)\n  if (W86.on && W86.T === T) {")
    rep("function groundY(T, x, z) { let kb = -1e9;", "function groundY(T, x, z) { if (T.earth) return EARTH.top(x, z); /* (round 89) */ let kb = -1e9;")
    rep("function groundAt(T, x, z) {\n  const g = T.terrain; if (!g) return null;", "function groundAt(T, x, z) {\n  if (T.earth) return EARTH.ground(x, z); // (round 89)\n  const g = T.terrain; if (!g) return null;")
    rep("function locate(T, x, z, hint) {\n", "function locate(T, x, z, hint) {\n  if (T.earth) return EARTH.info(x, z); // (round 89: no course on the Earth - always far off one)\n")
    rep("function stripAt(T, x, z, sc) {", "function stripAt(T, x, z, sc) {\n  if (T.earth) return null; // (round 89)")
    rep("function barrierAt(T, info, x, z, y, rad, cx, cz) { const a = barrierAt0(",
        "function barrierAt(T, info, x, z, y, rad, cx, cz) { if (T.earth) return EARTH.wall(x, z, y, rad, cx, cz); /* (round 89: the Earth's buildings, parapets, tunnels' walls, piers, trees) */ const a = barrierAt0(")
    rep("function edgeAt(T, info, x, z, hwc) {\n", "function edgeAt(T, info, x, z, hwc) {\n  if (T.earth) return null; // (round 89: the Earth has no edge)\n")
    rep("if (!on && W86.on && W86.T === T && W86.surf(c.x, c.z, (c.yb || 0) + 0.6)) { on = true; sname = 'tarmac'; } // (round 86: on the Shuto network)",
        "if (!on && W86.on && W86.T === T && W86.surf(c.x, c.z, (c.yb || 0) + 0.6)) { on = true; sname = 'tarmac'; } // (round 86: on the Shuto network)\n"
        "  if (T.earth) { const q = EARTH.under(c.x, c.z, (c.yb || 0) + 0.6); on = q.on; sname = q.sf; } // (round 89: on the Earth's roads, or off them)")
    rep("  if (T.land.sea || T.feats.some(f => f.type === 'bridge')) {",
        "  if (T.earth) { for (const wh of W) { if (wh.g === undefined) continue; const lv = EARTH.water(wh.x, wh.z); if (lv === null) continue; const depth = lv - Math.max(wh.g, wh.yw - R0); if (depth > 0) water = Math.max(water, clamp(depth / 0.45, 0, 1)); }\n"
        "    const lv = EARTH.water(c.x, c.z); c.deep = lv === null ? 0 : lv - c.y; } // (round 89: the Earth's sea, lakes and rivers)\n"
        "  if (T.land.sea || T.feats.some(f => f.type === 'bridge')) {")
    rep("    wh.surf = W86.on && W86.hitW ? 'tarmac' : onR ? wp.surf :", "    wh.surf = T.earth ? EARTH.wsurf(q0x, q0z, Cy) : W86.on && W86.hitW ? 'tarmac' : onR ? wp.surf :")

def run(st, rep):
    rep("  W86.tick(dt); // (round 86: the Shuto network drawn round the car)", "  W86.tick(dt); // (round 86: the Shuto network drawn round the car)\n  EARTH.tick(dt); // (round 89: the Earth built round the car)")
    rep("  snapCamera(); Rec.start(); Flash.reset();", "  snapCamera(); Rec.start(); Flash.reset(); if (G.T && G.T.earth && EARTH.on) EARTH.atStart(); /* (round 89: on the Earth's road, untimed) */")
    rep("function buildStage(T) {\n  if (W86.on && W86.T !== T) W86.drop();", "function buildStage(T) {\n  if (T.earth) return EARTH.buildStage(T); if (EARTH.on) EARTH.drop(); // (round 89: the Earth's stage built its own way; another stage: the Earth let go)\n  if (W86.on && W86.T !== T) W86.drop();")
    rep("  if (live && G.void86 && W86.on && W86.T === G.T) return W86.drawMap(cv);", "  if (live && G.T && G.T.earth && EARTH.on) return EARTH.drawMap(cv); // (round 89: the roads round the car)\n  if (live && G.void86 && W86.on && W86.T === G.T) return W86.drawMap(cv);")
    rep("  if (W86.on && G.void86 && W86.T === T) { const sp = W86.spot(G.car.x, G.car.z, G.car.yb);",
        "  if (T.earth && EARTH.on) { const sp = EARTH.spotNear(G.car.x, G.car.z); if (sp) { const c = G.car; Object.assign(c, { x: sp.x, z: sp.z, psi: sp.h, u: 0, v: 0, r: 0, gear: 1, boost: 0, spin: 0, rpm: 1000, flooded: false, floodT: 0, deep: 0 }); settleCar(c, G.phys, T);\n"
        "    if (G.steerSt) G.steerSt = steerState(); engineRecover(c); G.cut = null; Rec.mark('reset'); flash('Back on the road'); G.camYaw = c.psi; snapCamera(); return; } } // (round 89: back on the Earth's nearest road)\n"
        "  if (W86.on && G.void86 && W86.T === T) { const sp = W86.spot(G.car.x, G.car.z, G.car.yb);")
    rep("let need = 0; const w88 = W86.on && W86.T === T; if (!(w88 && W86.inTun(c))) for (const t of [0.3, 0.45, 0.6, 0.75, 0.9, 1]) { const qx = Cam.rx + (px - Cam.rx) * t, qz = Cam.rz + (pz - Cam.rz) * t, g = (w88 ? W86.camGround(qx, qz, ay, groundY(T, qx, qz)) : groundY(T, qx, qz))",
        "let need = 0; const w88 = W86.on && W86.T === T, e89 = !!T.earth; if (!(w88 && W86.inTun(c)) && !(e89 && EARTH.inTun(c))) for (const t of [0.3, 0.45, 0.6, 0.75, 0.9, 1]) { const qx = Cam.rx + (px - Cam.rx) * t, qz = Cam.rz + (pz - Cam.rz) * t, g = (e89 ? EARTH.camGround(qx, qz, ay) : w88 ? W86.camGround(qx, qz, ay, groundY(T, qx, qz)) : groundY(T, qx, qz))")

def sky(st, rep):
    # (the fog to the horizon: real air's visibility, some tens of km on a clear day; the far plane with it; the sky's
    # dome beyond the land)
    rep("    this.fogNear = Math.min(E.fog[0], this.fogFar * (0.12 + 0.28 * smooth(250, 350, W.vis))); if (W.haze > 0 && !W.grit) this.fogNear += (Math.min(this.fogNear, 40) - this.fogNear) * clamp(W.haze * 4, 0, 1);",
        "    this.fogNear = Math.min(E.fog[0], this.fogFar * (0.12 + 0.28 * smooth(250, 350, W.vis))); if (W.haze > 0 && !W.grit) this.fogNear += (Math.min(this.fogNear, 40) - this.fogNear) * clamp(W.haze * 4, 0, 1);\n"
        "    if (this.T && this.T.earth) { this.fogFar = Math.min(E89.far[Gfx.level] || 20000, Math.max(1500, W.vis * 30 * vk)); this.fogNear = this.fogFar * (W.vis > 500 ? 0.05 : 0.02); } // (round 89: on the Earth, the land to the horizon)")
    rep("{ const f = clamp((scene.fog ? scene.fog.far : 1400) * 1.06 + 40, 260, 1400);", "{ const f = clamp((scene.fog ? scene.fog.far : 1400) * 1.06 + 40, 260, G.T && G.T.earth && EARTH.on ? 45000 : 1400);")
    rep("      this.ring.visible = u.uBkOn.value > 0.002 && u.uBkTop.value > u.uBkBot.value;", "      this.ring.visible = !(this.T && this.T.earth) && u.uBkOn.value > 0.002 && u.uBkTop.value > u.uBkBot.value; // (round 89: the Earth's own land to the horizon, no painted one)")
    rep("    this.dome.position.copy(camera.position);", "    this.dome.position.copy(camera.position); { const sc = this.T && this.T.earth ? Math.max(1, camera.far * 0.9 / 1000) : 1; if (this.dome.scale.x !== sc) this.dome.scale.setScalar(sc); if (sc > 1 && this.ring) this.ring.visible = false; } /* (round 89: the sky beyond the Earth's horizon) */")

def menu(st, rep):
    rep('      <div class="row"><button id="realNew" class="ghostbtn" type="button">Make a course on the map</button>',
        '      <div class="row"><button id="realEarth" class="go" type="button">Drive the Earth: anywhere, at 1:1</button></div>\n'
        '      <div class="row"><button id="realNew" class="ghostbtn" type="button">Make a course on the map</button>')
    rep("    on('#realNew', () => RWMap.open(", "    on('#realEarth', () => E89UI.open()); // (round 89: the Earth)\n    on('#realNew', () => RWMap.open(")
    # (a link to the Earth: #earth)
    rep("    const m = /(?:^|[#&])real(?:=([0-9a-z_]+))?(?=$|&)/i.exec(location.hash || '');",
        "    if (/(?:^|[#&])earth(?=$|&)/i.test(location.hash || '')) { Rally.mode = 'real'; setTimeout(() => E89UI.open(), 400); } // (round 89: a link to the Earth's map)\n"
        "    const m = /(?:^|[#&])real(?:=([0-9a-z_]+))?(?=$|&)/i.exec(location.hash || '');")

def hud(st, rep):
    # (the zone line under the clock: the Earth's road's name and the way come)
    rep("function rw85ZoneHud(T) { if (W86.on && W86.T === T && G.void86 && W86.zoneHud()) return;", "function rw85ZoneHud(T) { if (T && T.earth && EARTH.on) { EARTH.zoneHud(); return; } /* (round 89) */ if (W86.on && W86.T === T && G.void86 && W86.zoneHud()) return;")

def timing(st, rep):
    # (the HUD's progress box on the Earth: how far the car has driven, no stage length)
    rep("    else { const span = Math.max(1, T.finishIdx - T.startIdx), f = clamp((G.prog - T.startIdx) / span, 0, 1), km = span * STEP / 1000;",
        "    else if (T && T.earth && EARTH.on) { setText(E.lapL, 'EARTH'); setText(E.lapV, ((EARTH.odo || 0) / 1000).toFixed(1)); setText(E.lapN, ' km'); E.prog.hidden = true; } // (round 89)\n"
        "    else { const span = Math.max(1, T.finishIdx - T.startIdx), f = clamp((G.prog - T.startIdx) / span, 0, 1), km = span * STEP / 1000;")

def leave(st, rep):
    # (leaving the real roads' menu with the Earth behind it: a stage of the game's again, as after a real course)
    rep("    $('#boardWrap').hidden = false; if (G.T && G.T.real) { G.T = null; setSeed($('#seed').value || '1', { force: true }); } },",
        "    $('#boardWrap').hidden = false; if (G.T && (G.T.real || G.T.earth)) { if (G.T.earth) EARTH.drop(); G.T = null; setSeed($('#seed').value || '1', { force: true }); } }, // (round 89: or the Earth)")

def credits(st, rep):
    rep("[Daten bearbeitet].</p>\n",
        "[Daten bearbeitet].</p>\n      <p class=\"small\">The Earth: roads, buildings, water and land cover from Overture Maps Foundation (ODbL; © OpenStreetMap contributors, Esri Community Maps contributors, Microsoft and others), the land's heights from Mapterhorn and AWS Terrain Tiles (Mapzen; SRTM, GMTED, ETOPO1, national surveys), the picture from space Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017), CC BY 4.0.</p>\n", 1)

def search(st, rep):
    # (the page's description for search, as artifacts ask: what it is, what one does in it, how it looks)
    rep("<title>Seed Rally 86</title>", "<title>Seed Rally 86</title>\n<meta name=\"claude:search\" content=\"Seed Rally 86 is a rally driving simulator in the browser: detailed car physics, engine sound made as it is driven, generated and real-world stages, full rallies, rallycross and races with friends. Players pick a car and drive timed special stages, or roam real places freely in its Earth mode, where roads, bridges, tunnels, buildings and land are built round the car. It looks like a 3D driving game with a dashboard, a map and pace notes. Also a racing game, rally game and open-world driving game.\">")

def patch(st, rep):
    modules(st, rep); physics(st, rep); run(st, rep); sky(st, rep); menu(st, rep); hud(st, rep); timing(st, rep); leave(st, rep); credits(st, rep); search(st, rep)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
