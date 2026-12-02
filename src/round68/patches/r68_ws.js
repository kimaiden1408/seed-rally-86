// ==== ROUND 68: THE CLASSES' OWN BODIES IN THE WORKSHOP ====
// A build's body shape (fmShape: the first car's, or one of FM68's four), chosen with a class or by itself on the Body
// tab; the classes' own sizes and parts brought to their real cars' (see the write-up for each figure's source); what a
// shape does to the car the physics drives (its body's drag, its frame's weight, its length and the box it strikes
// things with); and a build made before the shapes that is still a class as that class was then, read as the class is
// now.
FM63_W.fmShape = [['gp', 'Grand Prix'], ['f3000', 'F3000'], ['f3', 'F3'], ['ff', 'Ford'], ['vee', 'Vee']];
const FM68_NOTE = { gp: 'The first car’s: a carbon tub with a raised nose and high cockpit sides, built to the 1996 Grand Prix rules', f3000: 'A 1990 Formula 3000 car’s: a low pointed nose, an open cockpit, long sidepods',
  f3: 'A late-1990s Formula 3 car’s: slim, a lightly raised nose, low sidepods', ff: 'A 1990 Formula Ford’s: slab-sided over a tube frame, a long flat nose, the gearbox in the open', vee: 'A Formula Vee’s: short and narrow, a round nose over the beam axle' };
// the classes as they were (round 63 to 67), for reading a build made then: what marked each, and its tyres
const FM68_OLD = { f3000: { fmWb: 280, fmTrF: 1708, fmTrR: 1594, fmSusp: 'pushrod', fmFW: 'f3000', fmRW: 'f3000' }, f3: { fmWb: 260, fmTrF: 1500, fmTrR: 1430, fmSusp: 'pushrod', fmFW: 'f3', fmRW: 'f3', fmCover: 'low' },
  ff: { fmWb: 255, fmTrF: 1450, fmTrR: 1430, fmSusp: 'outboard', fmFW: 'none', fmFrame: 'steel', fmPods: 'none', fmCover: 'none' }, vee: { fmWb: 255, fmTrF: 1384, fmTrR: 1308, fmSusp: 'beam', fmPods: 'none', fmCover: 'none' } };
const FM68_OLDTYD = {};
{ const set = (k, note, o) => { const C = FM63_CLS.find(c => c[0] === k); FM68_OLDTYD[k] = C[3].tyd; C[2] = note; Object.assign(C[3], o); };
  // Formula 3000, 1990: 2.628 m between the axles, tracks 1.700 and 1.560 m, 540 kg (the year's champion chassis, its
  // maker's own figures); a five-speed gearbox shifted through a gate; dials
  set('f3000', 'A 1990 car: a 3-litre V8 held to 9,000 rpm, a low nose with the wing on its sides, long sidepods, the air intake over the driver’s head, a five-speed gate, iron brakes.',
    { fmShape: 'f3000', fmWb: 263, fmTrF: 1700, fmTrR: 1560, fmRWh: 900, box: 'H', gears: 5, fmDash: 'dials' });
  // Formula 3, 1997-99: 2.611 m, front track 1.500 m, 3.90 m long, 1.75 m wide over the tyres (published); the rear
  // track est. (1.430 m); a six-speed sequential gearbox
  set('f3', 'A late-1990s car: a 2-litre four breathing through an air restrictor, a slim tub with a raised nose, low sidepods, the air box on the engine cover’s side, a six-speed sequential lever.',
    { fmShape: 'f3', fmWb: 261, fmTrF: 1500, fmTrR: 1430, fmFWs: 130, fmRWs: 90, fmRWh: 900, box: 'seq', gears: 6 });
  // Formula Ford 1600, 1990: no sizes published for the year's cars; 2.50 m and tracks of 1.52 and 1.46 m est. (from
  // photographs and a later car of the kind); push-rods; radiators in short pods; the class's own tyres on 5.5-inch
  // steel wheels at both ends
  set('ff', 'A 1990 car: a 1.6-litre pushrod four on a carburettor in a frame of steel tubes under a slab-sided body with a long flat nose: no wings, treaded tyres, a four-speed gate, an open differential.',
    { fmShape: 'ff', fmWb: 250, fmTrF: 1520, fmTrR: 1460, fmSusp: 'pushrod', fmPods: 'full', fmCover: 'low', tyd: '1|xply,160,72,13,5.5,ff,5,ffc,steel|xply,205,62,13,5.5,ff,5,ffc,steel' });
  // Formula Vee: the rules' longest wheelbase (83.5 in), the class's slicks on the saloon car's narrow 15-inch wheels
  // (21.0 x 5.0-15 on a 4-inch rim in front: its maker's figures; the rear's size est.)
  set('vee', 'A 1.2-litre air-cooled flat four behind the driver, a saloon car’s beam axle in the open under a round nose, swing axles, drum brakes and narrow 15-inch steel wheels on a 2.12 m wheelbase.',
    { fmShape: 'vee', fmWb: 212, fmCover: 'low', tyd: '1|xply,140,56,15,4,slick,4,ffc,steel|xply,165,59,15,4.5,slick,4,ffc,steel' }); }
// a build made before the shapes (it names none) that is one of the classes as they were: the class's own shape, sizes
// and running gear as they are now, and its tyres if it still had the class's; its engine, gearbox, colours and the rest kept
function fm68Old(B, B0) {
  if (B0.fmShape != null) return;
  for (const k in FM68_OLD) { const O = FM68_OLD[k]; if (!Object.keys(O).every(q => B[q] === O[q])) continue; const N = FM63_CLS.find(c => c[0] === k)[3];
    for (const q of ['fmShape', 'fmWb', 'fmTrF', 'fmTrR', 'fmSusp', 'fmPods', 'fmCover', 'fmRWh']) if (N[q] != null) B[q] = N[q];
    if (B.tyd === ty61Clean(FM68_OLDTYD[k])) B.tyd = ty61Clean(N.tyd); return; }
}
// the box a shape strikes things with (from the wheelbase's middle), and its wheels as its own car shows them
function fm68Hull(D, S, B) {
  const K = FM68[B.fmShape]; if (!K) return; const wb = S.wb, M = fm68M(wb, K), back = FM63_RW[B.fmRW] ? Math.max(K.back, fm68RwBack(K)) : K.back;
  Object.assign(D.hullBox, { zf: fm68Front(K, B) - 0.015 + wb / 2, zr: -wb / 2 - back, hw: S.width / 2, floor: K.floor.y - 0.01, belt: fm68Row(K, K.eye[2] + 0.2)[5], roof: B.fmCover === 'airbox' ? K.cover[1][1] : K.hoop.top, rzf: K.scr.u + wb / 2, rzr: M(K.eng.uB) + wb / 2 });
  if (D.rim) D.rim = [D.rim[0], K.spokes || 8, D.rim[2]];
}
