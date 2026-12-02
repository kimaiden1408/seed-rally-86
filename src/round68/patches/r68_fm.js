// ==== ROUND 68: THE CLASSES' OWN BODIES ====
// Until now a Formula 3000, Formula 3, Formula Ford or Formula Vee build was the Grand Prix car's tub, nose and
// cockpit with other parts hung on it. Each now has a body of its own (a build's fmShape), drawn to its class's real
// cars: their sizes from published figures and the rules where there are any, their layout read off photographs of the
// classes' cars (see the write-up; est. where neither says). None copies a maker's car: shapes, names and colours are
// ours.
//   f3000 - a 1990 Formula 3000 car: a low pointed nose with the front wing's planes on its sides, an open cockpit
//           whose sides stop under the driver's shoulders, long sidepods from the front suspension back, the air intake
//           over the driver's head, a two-tier rear wing well behind the axle.
//   f3    - a late-1990s Formula 3 car: a slim tub with a lightly raised nose, the wing hung under it on two plates, a
//           roll hoop faired into a low engine cover, the restrictor's air box on the cover's right flank, low sidepods.
//   ff    - a 1990 Formula Ford 1600: a slab-sided body over a tube frame, a long flat chisel nose, no wings, short
//           radiator pods beside the cockpit's back, a tube roll hoop with a low cover over the engine, the gearbox and
//           rear suspension in the open, the exhaust's silencer high on the right.
//   vee   - a Formula Vee: 2.12 m between the axles, a round nose over the saloon car's beam axle (its two tubes and
//           trailing arms in the open), a tube roll hoop, the flat four and its fan housing in the open ahead of the
//           swing axles, the gearbox behind them, one megaphone tailpipe.
// Each shape's table (K) is laid out as the first car's (FM62): u metres ahead of the front axle, the rear axle at
// -w0 (the shape's own wheelbase); what lies behind uB (the tub's back) moves with the build's wheelbase (fm68M).
const FM68 = {
  f3000: { id: 'f3000', w0: 2.63, uB: -1.76, pinU: 0.80, tip: 0.95, numU: 0.30,
    tub: [
      [0.950, 0.020, 0.012, 0.118, 0.150, 0.142, 0.012, null], [0.930, 0.042, 0.028, 0.108, 0.178, 0.162, 0.028, null], [0.880, 0.066, 0.046, 0.098, 0.212, 0.192, 0.042, null],
      [0.780, 0.092, 0.066, 0.090, 0.262, 0.238, 0.058, null], [0.600, 0.122, 0.090, 0.080, 0.335, 0.306, 0.078, null], [0.400, 0.148, 0.112, 0.072, 0.400, 0.368, 0.096, null],
      [0.150, 0.178, 0.138, 0.064, 0.470, 0.436, 0.116, null], [-0.100, 0.204, 0.158, 0.058, 0.525, 0.488, 0.134, null], [-0.350, 0.228, 0.176, 0.055, 0.568, 0.528, 0.158, null],
      [-0.570, 0.250, 0.194, 0.055, 0.600, 0.560, 0.186, null],
      [-0.575, 0.251, 0.195, 0.055, null, 0.561, 0.186, 0.070], [-0.700, 0.268, 0.205, 0.055, null, 0.566, 0.215, 0.070], [-0.900, 0.285, 0.215, 0.055, null, 0.572, 0.232, 0.070],
      [-1.080, 0.295, 0.220, 0.055, null, 0.585, 0.240, 0.070], [-1.240, 0.300, 0.222, 0.055, null, 0.606, 0.236, 0.070], [-1.360, 0.298, 0.222, 0.055, null, 0.636, 0.216, 0.070],
      [-1.405, 0.296, 0.222, 0.055, null, 0.648, 0.190, 0.070],
      [-1.410, 0.296, 0.222, 0.055, 0.690, 0.648, 0.190, null], [-1.580, 0.290, 0.220, 0.055, 0.690, 0.650, 0.185, null], [-1.760, 0.275, 0.215, 0.055, 0.670, 0.630, 0.175, null]],
    scr: { u: -0.585, y: 0.603, hw: 0.19 }, eye: [0, 0.775, -1.12], swheel: [0, 0.485, -0.775], seat: { floor: 0.075 }, feet: { pedX: [0.105, 0.025, -0.07], restX: 0.10, ankY: 0.24, zMax: 0.02, knee: 140 },
    crew: { wheel: { r: 0.135, t: 0.014, dish: 0.03, style: 'dish' }, tilt: 0.3 }, lever: { b: [-0.215, 0.30, -0.69], t: [-0.215, 0.44, -0.72] }, dash: { u: -0.612, y: 0.538, hw: 0.19 },
    pod: [[-0.620, 0.640, 0.300, 0.21], [-0.720, 0.698, 0.420, 0.21], [-0.950, 0.715, 0.455, 0.22], [-1.400, 0.715, 0.462, 0.22], [-1.800, 0.700, 0.440, 0.21], [-2.100, 0.650, 0.390, 0.19], [-2.300, 0.570, 0.340, 0.17], [-2.420, 0.480, 0.300, 0.15]],
    podY0: 0.045, rad: { x: 0.40, y: 0.30, u: -1.95 },
    cover: [[-1.410, 0.975, 0.085, 0.690, 0.150], [-1.440, 0.990, 0.092, 0.660, 0.185], [-1.580, 0.985, 0.100, 0.580, 0.240], [-1.760, 0.940, 0.108, 0.470, 0.285], [-2.000, 0.800, 0.112, 0.400, 0.290],
      [-2.250, 0.640, 0.108, 0.330, 0.250], [-2.480, 0.520, 0.095, 0.290, 0.190], [-2.640, 0.440, 0.080, 0.270, 0.130]],
    coverLow: [[-1.760, 0.670, 0.150, 0.470, 0.285], [-2.000, 0.640, 0.150, 0.400, 0.290], [-2.250, 0.570, 0.135, 0.330, 0.250], [-2.480, 0.490, 0.110, 0.290, 0.190], [-2.640, 0.430, 0.085, 0.270, 0.130]],
    mouth: { y: 0.888, hw: 0.060, hh: 0.066 }, hoop: { u: -1.47, top: 0.985, hw: 0.20, yb: 0.66, su: -1.72, sy: 0.60 },
    eng: { uF: -1.80, uB: -2.40 }, gbx: { u: -2.76, y: 0.26, h: [0.12, 0.125, 0.25] }, crash: { u: -3.07, y: 0.30, h: [0.07, 0.06, 0.07] }, lamp: { u: -3.145, y: 0.30 },
    floor: { y: 0.045, bare: 0.32, out: [[-0.35, 0.30], [-0.55, 0.50], [-0.72, 0.70], [-0.95, 0.715], [-1.90, 0.715], [-2.20, 0.64], [-2.40, 0.56], [-2.63, 0.52]] }, dif: { u1: -3.03, y1: 0.28, hw: 0.48 },
    fw: { u0: 0.93, y: 0.085, mount: 'nose', noseW: 0.075 }, rw: { d: 0.05, k: 1.3, beamY: 0.40, pilY: 0.37 }, bargeU: -0.42, bargeX: 0.40,
    mir: { u: -0.70, y: 0.625, x0: 0.265, x1: 0.345, hw: 0.05, hh: 0.03 },
    exh: { two: true, pipes: [[[0.22, 0.29, -2.40], [0.215, 0.30, -2.86], 0.036]] },
    mech: { fU: [[0.172, 0.405, 0.17], [0.190, 0.425, -0.17]], fL: [[0.132, 0.092, 0.21], [0.152, 0.082, -0.22]], fP: [0.105, 0.452, -0.02], fC: [0.17, 0.45, 0.0], rack: [0.15, 0.36, 0.12],
      rU: [[0.17, 0.40, 0.19], [0.155, 0.41, -0.12]], rL: [[0.18, 0.15, 0.21], [0.14, 0.16, -0.15]], rP: [0.105, 0.40, -0.03], rC: [0.17, 0.44, 0.02], toe: [0.16, 0.25, -0.17], ds: [0.13, 0.30, 0], swY: 0.30 },
    cam: { hood: [1.04, -1.56], tail: [0.47, -3.16] }, spokes: 6, nut: 'centre', under: 'carbon', back: 0.52, cd0: 0.185, kg: -37, bal: 13 },
  f3: { id: 'f3', w0: 2.61, uB: -1.62, pinU: 0.56, tip: 0.68, numU: 0.22,
    tub: [
      [0.680, 0.018, 0.012, 0.250, 0.285, 0.275, 0.012, null], [0.660, 0.040, 0.028, 0.236, 0.300, 0.285, 0.028, null], [0.600, 0.065, 0.045, 0.222, 0.325, 0.305, 0.042, null],
      [0.480, 0.090, 0.065, 0.205, 0.368, 0.345, 0.058, null], [0.300, 0.118, 0.088, 0.185, 0.425, 0.398, 0.078, null], [0.100, 0.142, 0.108, 0.160, 0.485, 0.455, 0.095, null],
      [-0.100, 0.162, 0.125, 0.125, 0.540, 0.508, 0.110, null], [-0.300, 0.182, 0.140, 0.090, 0.590, 0.555, 0.128, null], [-0.500, 0.205, 0.155, 0.062, 0.640, 0.602, 0.150, null],
      [-0.680, 0.228, 0.168, 0.050, 0.690, 0.650, 0.175, null],
      [-0.685, 0.229, 0.168, 0.050, null, 0.650, 0.175, 0.065], [-0.800, 0.245, 0.176, 0.050, null, 0.628, 0.205, 0.065], [-0.950, 0.258, 0.184, 0.050, null, 0.605, 0.222, 0.065],
      [-1.100, 0.265, 0.188, 0.050, null, 0.602, 0.226, 0.065], [-1.230, 0.266, 0.190, 0.050, null, 0.625, 0.215, 0.065], [-1.325, 0.264, 0.190, 0.050, null, 0.660, 0.185, 0.065],
      [-1.330, 0.264, 0.190, 0.050, 0.690, 0.660, 0.185, null], [-1.450, 0.258, 0.188, 0.050, 0.685, 0.655, 0.180, null], [-1.620, 0.245, 0.184, 0.050, 0.670, 0.640, 0.170, null]],
    scr: { u: -0.695, y: 0.692, hw: 0.17 }, eye: [0, 0.75, -1.14], swheel: [0, 0.555, -0.80], seat: { floor: 0.07 }, feet: { pedX: [0.085, 0.015, -0.06], restX: 0.085, ankY: 0.29, zMax: 0.06, knee: 140 },
    crew: { wheel: { r: 0.135, t: 0.014, dish: 0.03, style: 'dish' }, tilt: 0.3 }, lever: { b: [-0.185, 0.34, -0.74], t: [-0.185, 0.48, -0.77] }, dash: { u: -0.722, y: 0.620, hw: 0.165 },
    pod: [[-0.670, 0.575, 0.250, 0.19], [-0.760, 0.625, 0.325, 0.19], [-1.000, 0.640, 0.348, 0.20], [-1.500, 0.640, 0.350, 0.20], [-1.850, 0.620, 0.340, 0.19], [-2.050, 0.560, 0.320, 0.17], [-2.230, 0.450, 0.290, 0.15]],
    podY0: 0.045, rad: { x: 0.36, y: 0.28, u: -1.9 },
    cover: [[-1.330, 0.940, 0.080, 0.690, 0.150], [-1.360, 0.952, 0.086, 0.660, 0.170], [-1.500, 0.945, 0.094, 0.560, 0.215], [-1.620, 0.900, 0.100, 0.350, 0.250], [-1.850, 0.780, 0.105, 0.340, 0.262],
      [-2.100, 0.680, 0.105, 0.330, 0.258], [-2.350, 0.620, 0.100, 0.310, 0.230], [-2.550, 0.570, 0.090, 0.285, 0.180], [-2.780, 0.480, 0.070, 0.280, 0.105]],
    coverLow: [[-1.620, 0.670, 0.150, 0.350, 0.250], [-1.800, 0.670, 0.150, 0.340, 0.262], [-2.050, 0.665, 0.145, 0.330, 0.262], [-2.300, 0.650, 0.135, 0.310, 0.240], [-2.500, 0.610, 0.120, 0.290, 0.200],
      [-2.650, 0.570, 0.105, 0.280, 0.150], [-2.780, 0.500, 0.085, 0.280, 0.105]],
    mouth: { y: 0.850, hw: 0.055, hh: 0.060 }, hoop: { u: -1.385, top: 0.93, hw: 0.185, yb: 0.66, su: -1.62, sy: 0.66, fair: true },
    snorkel: { x: -0.225, y: 0.565, u0: -1.44, u1: -2.14, r: 0.07 },
    eng: { uF: -1.66, uB: -2.26 }, gbx: { u: -2.70, y: 0.25, h: [0.105, 0.115, 0.21] }, crash: { u: -2.95, y: 0.27, h: [0.06, 0.055, 0.06] }, lamp: { u: -3.015, y: 0.27 },
    floor: { y: 0.045, bare: 0.28, out: [[-0.40, 0.26], [-0.58, 0.46], [-0.76, 0.625], [-1.00, 0.64], [-1.85, 0.64], [-2.05, 0.57], [-2.25, 0.48], [-2.61, 0.44]] }, dif: { u1: -2.96, y1: 0.24, hw: 0.42 },
    fw: { u0: 0.80, y: 0.085, mount: 'pylon', pylX: 0.05, pyl: [[0.62, 0.115], [0.63, 0.226], [0.50, 0.232], [0.48, 0.115]], epBack: 0.36 }, rw: { d: -0.17, k: 1.2, beamY: 0.50, pilY: 0.36 }, bargeU: -0.42, bargeX: 0.36,
    mir: { u: -0.67, y: 0.632, x0: 0.215, x1: 0.31, hw: 0.045, hh: 0.028 },
    exh: { two: false, pipes: [[[0.15, 0.30, -2.26], [0.06, 0.37, -2.62], 0.03], [[0.06, 0.37, -2.62], [0.0, 0.385, -2.94], 0.032]] },
    mech: { fU: [[0.136, 0.445, 0.16], [0.152, 0.462, -0.17]], fL: [[0.106, 0.205, 0.20], [0.128, 0.138, -0.22]], fP: [0.06, 0.502, -0.02], fC: [0.13, 0.49, 0.0], rack: [0.12, 0.40, 0.12],
      rU: [[0.15, 0.37, 0.18], [0.135, 0.38, -0.11]], rL: [[0.16, 0.14, 0.20], [0.125, 0.15, -0.14]], rP: [0.09, 0.37, -0.03], rC: [0.15, 0.40, 0.02], toe: [0.14, 0.23, -0.16], ds: [0.115, 0.27, 0], swY: 0.27 },
    cam: { hood: [1.0, -1.45], tail: [0.44, -3.04] }, spokes: 5, nut: 'centre', under: 'carbon', back: 0.42, cd0: 0.165, kg: 0, bal: 12, rwBeam: true },
  ff: { id: 'ff', w0: 2.50, uB: -1.56, pinU: 0.66, tip: 0.78, numU: 0.34,
    tub: [
      [0.780, 0.150, 0.150, 0.150, 0.190, 0.186, 0.145, null], [0.740, 0.160, 0.156, 0.135, 0.215, 0.208, 0.150, null], [0.600, 0.175, 0.165, 0.112, 0.270, 0.255, 0.150, null],
      [0.400, 0.190, 0.175, 0.092, 0.340, 0.320, 0.150, null], [0.150, 0.205, 0.188, 0.078, 0.420, 0.395, 0.155, null], [-0.100, 0.222, 0.200, 0.070, 0.490, 0.462, 0.165, null],
      [-0.350, 0.245, 0.215, 0.070, 0.555, 0.525, 0.185, null], [-0.560, 0.268, 0.228, 0.070, 0.600, 0.570, 0.210, null],
      [-0.565, 0.269, 0.229, 0.070, null, 0.571, 0.212, 0.085], [-0.700, 0.282, 0.236, 0.070, null, 0.572, 0.235, 0.085], [-0.900, 0.295, 0.242, 0.070, null, 0.572, 0.252, 0.085],
      [-1.100, 0.300, 0.245, 0.070, null, 0.575, 0.258, 0.085], [-1.300, 0.300, 0.245, 0.070, null, 0.590, 0.255, 0.085], [-1.415, 0.298, 0.245, 0.070, null, 0.605, 0.240, 0.085],
      [-1.420, 0.298, 0.245, 0.070, 0.645, 0.605, 0.240, null], [-1.560, 0.290, 0.240, 0.070, 0.650, 0.610, 0.230, null]],
    scr: { u: -0.575, y: 0.602, hw: 0.20 }, eye: [0, 0.82, -1.10], swheel: [0, 0.50, -0.755], seat: { floor: 0.09 }, feet: { pedX: [0.105, 0.025, -0.07], restX: 0.10, ankY: 0.24, zMax: 0.05, knee: 136 },
    crew: { wheel: { r: 0.14, t: 0.014, dish: 0.035, style: 'dish' }, tilt: 0.34 }, lever: { b: [-0.225, 0.30, -0.70], t: [-0.225, 0.44, -0.73] }, dash: { u: -0.602, y: 0.538, hw: 0.20 },
    pod: [[-0.980, 0.490, 0.250, 0.25], [-1.060, 0.540, 0.340, 0.25], [-1.300, 0.555, 0.365, 0.26], [-1.700, 0.555, 0.365, 0.26], [-1.920, 0.520, 0.350, 0.24], [-2.050, 0.430, 0.320, 0.22]],
    podY0: 0.07, rad: { x: 0.36, y: 0.30, u: -1.75 },
    cover: [[-1.420, 0.960, 0.085, 0.640, 0.180], [-1.450, 0.975, 0.090, 0.620, 0.200], [-1.560, 0.965, 0.098, 0.360, 0.250], [-1.750, 0.880, 0.105, 0.150, 0.262], [-2.000, 0.760, 0.105, 0.150, 0.258],
      [-2.200, 0.670, 0.100, 0.160, 0.235], [-2.380, 0.590, 0.090, 0.180, 0.190]],
    coverLow: [[-1.560, 0.650, 0.170, 0.360, 0.250], [-1.620, 0.655, 0.168, 0.150, 0.262], [-1.800, 0.660, 0.165, 0.150, 0.268], [-2.000, 0.655, 0.150, 0.150, 0.262], [-2.200, 0.630, 0.130, 0.160, 0.235], [-2.380, 0.580, 0.110, 0.180, 0.190]],
    mouth: { y: 0.872, hw: 0.058, hh: 0.060 }, hoop: { u: -1.47, top: 1.02, hw: 0.215, yb: 0.60, su: -1.80, sy: 0.64 },
    eng: { uF: -1.62, uB: -2.28 }, gbx: { u: -2.60, y: 0.29, h: [0.10, 0.11, 0.26] }, lamp: { u: -2.875, y: 0.36 },
    floor: { y: 0.062, bare: 0.25, out: [[0.10, 0.18], [-0.30, 0.22], [-0.95, 0.25], [-1.06, 0.54], [-1.92, 0.54], [-2.05, 0.44], [-2.20, 0.24], [-2.38, 0.20]] }, dif: { u1: -2.80, y1: 0.22, hw: 0.36 },
    fw: { u0: 0.80, y: 0.07, mount: 'nose', noseW: 0.16 }, rw: { d: -0.05, k: 1.1, beamY: 0.46, pilY: 0.40 }, bargeU: -0.42, bargeX: 0.34,
    mir: { u: -0.62, y: 0.60, x0: 0.26, x1: 0.365, hw: 0.042, hh: 0.03, stalk: true },
    exh: { two: false, pipes: [[[-0.16, 0.36, -1.72], [-0.215, 0.33, -2.25], 0.022], [[-0.215, 0.33, -2.25], [-0.235, 0.50, -2.52], 0.024], [[-0.235, 0.50, -2.52], [-0.24, 0.535, -2.84], 0.05]], tipR: 0.022 },
    mech: { fU: [[0.200, 0.385, 0.17], [0.216, 0.410, -0.19]], fL: [[0.186, 0.110, 0.21], [0.202, 0.098, -0.24]], fP: [0.105, 0.372, -0.03], fC: [0.19, 0.44, 0.0], rack: [0.17, 0.33, 0.12],
      rU: [[0.20, 0.40, 0.25], [0.13, 0.40, -0.10]], rL: [[0.22, 0.13, 0.30], [0.12, 0.15, -0.14]], rP: [0.10, 0.43, -0.02], rC: [0.16, 0.50, 0.03], toe: [0.13, 0.26, -0.16], ds: [0.11, 0.29, 0], swY: 0.29 },
    frame: [[[0.16, 0.50, -2.47], [-0.16, 0.50, -2.47], 0.013], [[0.16, 0.50, -2.47], [0.16, 0.52, -1.60], 0.013], [[-0.16, 0.50, -2.47], [-0.16, 0.52, -1.60], 0.013], [[0.16, 0.50, -2.47], [0.10, 0.38, -2.56], 0.013], [[-0.16, 0.50, -2.47], [-0.10, 0.38, -2.56], 0.013]],
    cam: { hood: [1.08, -1.55], tail: [0.50, -2.92] }, spokes: 0, nut: 4, under: 'body', back: 0.36, cd0: 0.16, kg: -25, bal: 12 },
  vee: { id: 'vee', w0: 2.12, uB: -1.40, pinU: 0.48, tip: 0.62, numU: 0.26,
    tub: [
      [0.620, 0.030, 0.022, 0.265, 0.330, 0.315, 0.020, null], [0.590, 0.070, 0.052, 0.225, 0.375, 0.350, 0.048, null], [0.500, 0.110, 0.085, 0.180, 0.430, 0.398, 0.075, null],
      [0.350, 0.150, 0.118, 0.140, 0.480, 0.445, 0.100, null], [0.150, 0.185, 0.150, 0.110, 0.520, 0.482, 0.125, null], [-0.100, 0.215, 0.178, 0.095, 0.555, 0.515, 0.150, null],
      [-0.350, 0.240, 0.200, 0.090, 0.585, 0.545, 0.175, null], [-0.500, 0.252, 0.210, 0.090, 0.600, 0.560, 0.190, null],
      [-0.505, 0.253, 0.211, 0.090, null, 0.561, 0.192, 0.100], [-0.650, 0.265, 0.218, 0.090, null, 0.565, 0.215, 0.100], [-0.850, 0.275, 0.224, 0.090, null, 0.565, 0.230, 0.100],
      [-1.050, 0.278, 0.226, 0.090, null, 0.575, 0.235, 0.100], [-1.200, 0.276, 0.226, 0.090, null, 0.600, 0.228, 0.100], [-1.275, 0.274, 0.226, 0.090, null, 0.620, 0.210, 0.100],
      [-1.280, 0.274, 0.226, 0.090, 0.660, 0.620, 0.210, null], [-1.400, 0.262, 0.220, 0.090, 0.650, 0.610, 0.200, null]],
    scr: { u: -0.515, y: 0.60, hw: 0.18 }, eye: [0, 0.82, -1.00], swheel: [0, 0.50, -0.655], seat: { floor: 0.105 }, feet: { pedX: [0.105, 0.025, -0.07], restX: 0.10, ankY: 0.25, zMax: 0.0, knee: 130 },
    crew: { wheel: { r: 0.145, t: 0.014, dish: 0.04, style: 'dish' }, tilt: 0.36 }, lever: { b: [-0.205, 0.30, -0.60], t: [-0.205, 0.44, -0.63] }, dash: { u: -0.542, y: 0.538, hw: 0.18 },
    pod: [[-0.800, 0.440, 0.260, 0.23], [-0.880, 0.480, 0.330, 0.23], [-1.100, 0.490, 0.350, 0.24], [-1.450, 0.490, 0.350, 0.24], [-1.650, 0.450, 0.330, 0.22], [-1.760, 0.380, 0.300, 0.20]],
    podY0: 0.09, rad: { x: 0.33, y: 0.32, u: -1.62 },
    cover: [[-1.280, 0.960, 0.085, 0.660, 0.170], [-1.310, 0.975, 0.090, 0.630, 0.190], [-1.400, 0.965, 0.098, 0.300, 0.240], [-1.600, 0.860, 0.105, 0.180, 0.262], [-1.850, 0.700, 0.105, 0.180, 0.250], [-2.050, 0.580, 0.095, 0.200, 0.200]],
    coverLow: [[-1.400, 0.650, 0.200, 0.430, 0.245], [-1.460, 0.648, 0.196, 0.425, 0.240], [-1.600, 0.640, 0.190, 0.425, 0.228], [-1.850, 0.615, 0.172, 0.440, 0.200], [-2.060, 0.570, 0.140, 0.460, 0.160]], engShow: true,
    mouth: { y: 0.872, hw: 0.058, hh: 0.060 }, hoop: { u: -1.33, top: 1.02, hw: 0.20, yb: 0.62, su: -1.74, sy: 0.56 },
    eng: { uF: -1.45, uB: -2.02 }, gbx: { u: -2.33, y: 0.275, h: [0.085, 0.095, 0.26], round: true }, lamp: { u: -2.60, y: 0.40 },
    floor: { y: 0.082, bare: 0.23, out: [[0.05, 0.16], [-0.30, 0.20], [-0.80, 0.23], [-0.88, 0.48], [-1.65, 0.48], [-1.76, 0.38], [-1.90, 0.22], [-2.05, 0.18]] }, dif: { u1: -2.42, y1: 0.22, hw: 0.32 },
    fw: { u0: 0.74, y: 0.09, mount: 'pylon', pylX: 0.05, pyl: [[0.56, 0.12], [0.57, 0.20], [0.44, 0.17], [0.42, 0.12]] }, rw: { d: 0.20, k: 1.0, beamY: 0.50, pilY: 0.38 }, bargeU: -0.36, bargeX: 0.32,
    mir: { u: -0.56, y: 0.625, x0: 0.25, x1: 0.345, hw: 0.042, hh: 0.03, stalk: true },
    exh: { two: false, pipes: [[[0.0, 0.215, -1.95], [0.0, 0.30, -2.42], 0.022], [[0.0, 0.30, -2.42], [0.0, 0.47, -2.82], 0.034]], tipR: 0.03 },
    mech: { fU: [[0.185, 0.40, 0.17], [0.20, 0.42, -0.19]], fL: [[0.165, 0.14, 0.21], [0.18, 0.125, -0.24]], fP: [0.10, 0.50, -0.03], fC: [0.17, 0.47, 0.0], rack: [0.15, 0.36, 0.12], beamU: 0.16, damp: [0.13, 0.50, 0.10],
      rU: [[0.18, 0.40, 0.25], [0.11, 0.40, -0.10]], rL: [[0.20, 0.14, 0.30], [0.10, 0.16, -0.14]], rP: [0.09, 0.42, -0.02], rC: [0.15, 0.50, 0.03], toe: [0.11, 0.25, -0.16], ds: [0.095, 0.275, 0], swY: 0.275,
      arm: [0.235, 0.16, 0.70], swC: [0.19, 0.56, -0.05], swIn: 0.27 },
    frame: [[[0.19, 0.56, -2.17], [-0.19, 0.56, -2.17], 0.013], [[0.19, 0.56, -2.17], [0.20, 0.64, -1.36], 0.013], [[-0.19, 0.56, -2.17], [-0.20, 0.64, -1.36], 0.013], [[0.19, 0.56, -2.17], [0.08, 0.36, -2.24], 0.013], [[-0.19, 0.56, -2.17], [-0.08, 0.36, -2.24], 0.013]],
    cam: { hood: [1.08, -1.40], tail: [0.52, -2.66] }, spokes: 0, nut: 5, under: 'body', back: 0.70, cd0: 0.11, kg: -12, bal: 18 }
};
// the shape a spec is drawn as (none: the first car's, FM62's own builder)
const fm68K = P => (P && P.shape && FM68[P.shape]) || null;
const fm68Of = S => fm68K(fm63P(S));
// a place u of a shape on a build's wheelbase (as fm63M: what lies behind the tub's back moves, in proportion as far as
// the rear axle and with it behind)
const fm68M = (wb, K) => { const uB = K.uB, w0 = K.w0, k = (wb + uB) / (w0 + uB), d = w0 - wb; return u => u >= uB ? u : u >= -w0 ? uB + (u - uB) * k : u + d; };
// a shape's body drag and its frame's weight against the first car's (see fm63Aero, fm63Parts), and a build's overall
// length: the nose's tip to the rear wing's back, or to the gearbox's or the tailpipe's where there is no wing
const fm68Cd0 = B => (FM68[B.fmShape] || { cd0: 0.195 }).cd0;
const fm68Kg = B => (FM68[B.fmShape] || { kg: 0 }).kg;
// (a shape's cockpit, tank and engine sit further back along its shorter wheelbase than the parts' sum - made for the
// first car - has them: so much of its weight moved from the front axle to the rear, est.)
const fm68Bal = B => (FM68[B.fmShape] || { bal: 0 }).bal || 0;
const fm68RwBack = K => K.rw.d + 0.50 * K.rw.k;
const fm68Front = (K, B) => FM63_FW[B.fmFW] ? Math.max(K.tip, K.fw.u0 + 0.01) : K.tip;
const fm68Len = B => { const K = FM68[B.fmShape]; if (!K) return null; return cuR3(fm68Front(K, B) + B.fmWb / 100 + (FM63_RW[B.fmRW] ? Math.max(K.back, fm68RwBack(K)) : K.back)); };
// the top of a shape's tub or nose on the middle line at u
function fm68TopY(K, u) { const T = K.tub; for (let i = 0; i < T.length - 1; i++) if (T[i][0] >= u && T[i + 1][0] <= u && T[i][4] != null && T[i + 1][4] != null) { const f = (T[i][0] - u) / (T[i][0] - T[i + 1][0] || 1); return T[i][4] + (T[i + 1][4] - T[i][4]) * f; } return 0.5; }
// its tub's row at u (the eight figures, between the table's rows)
function fm68Row(K, u) { const T = K.tub; if (u >= T[0][0]) return T[0]; for (let i = 0; i < T.length - 1; i++) if (T[i][0] >= u && T[i + 1][0] <= u) { const A = T[i], B = T[i + 1], f = (A[0] - u) / (A[0] - B[0] || 1); return A.map((v, j) => v == null || B[j] == null ? (f < 0.5 ? v : B[j]) : v + (B[j] - v) * f); } return T[T.length - 1]; }
// the roll hoop: a bent tube behind the driver's head with a stay each side running back and down; a Formula 3 car's is
// faired in the body's colour (a plate behind it, to the engine cover)
function fm68Hoop(s, Z, C, K) {
  const H = K.hoop, w = H.hw, t = H.top, u = H.u, pts = [[w + 0.015, H.yb, u + 0.02], [w, t - 0.12, u + 0.01], [w * 0.6, t - 0.022, u], [0, t, u], [-w * 0.6, t - 0.022, u], [-w, t - 0.12, u + 0.01], [-w - 0.015, H.yb, u + 0.02]].map(p => [p[0], p[1], Z(p[2])]);
  for (let i = 0; i < pts.length - 1; i++) ckCyl(s, pts[i], pts[i + 1], 0.019, H.fair ? C.base : C.black, 8, false);
  for (const sd of [1, -1]) ckCyl(s, [sd * w * 0.85, t - 0.07, Z(u - 0.005)], [sd * w, H.sy, Z(H.su)], 0.014, H.fair ? C.base : C.black, 6, false);
  if (H.fair) fm62Plate(s, Z, [[u + 0.02, H.yb], [u + 0.005, t - 0.01], [u - 0.06, t - 0.03], [H.su, H.sy + 0.02], [H.su, H.yb - 0.02]], -0.03, 0.03, C.base);
}
// a shape's own car
function fm68BuildRig(kit, id, o, K) {
  const S = kit.specOf(id), D = kit.designs[id], ghost = !!o.ghost, L = Object.assign({}, FM62.livery, D.livery || {});
  const P = fm63P(S), M = fm68M(P.wb, K), w0 = K.w0;
  const aF = S.wb * (1 - S.wf), Z = u => M(u) + aF;
  const bxU = (s, x, y, u0, u1, hx, hy, k) => ckBox(s, [x, y, (Z(u0) + Z(u1)) / 2], [hx * 2, hy * 2, Math.abs(Z(u0) - Z(u1))], k);
  const body = ckSink('BodyMesh'), trim = ckSink('TrimMesh'), glass = ckSink('GlassMesh'), cab = ckSink('InteriorMesh');
  const C = { base: fm62C(L.base), band: fm62C(L.band), pin: fm62C(L.pin), carbon: fm62C('#151618'), carbon2: fm62C('#202226'), duct: fm62C('#0b0b0c'), pad: fm62C('#1d2a36'),
    plank: fm62C('#a7865a'), tyre: fm62C('#161616'), tyreS: fm62C('#1d1d1d'), rim: fm62C('#2a2d31'), rimL: fm62C('#3a3e44'), nut: fm62C(L.pin), metal: fm62C('#7d8389'), gear: fm62C('#3c4046'),
    visor: fm62C('#121417'), glove: fm62C('#202024'), red: fm62C('#d01c12'), white: fm62C('#f4f4f2'), black: fm62C('#0d0d0e'), mirror: fm62C('#9aa4ad'), alu: fm62C('#a9aeb3') };
  const num = String(o.num != null ? o.num : S.num), under = K.under === 'body' ? C.base : C.carbon;
  // ---- the tub and nose ----
  const tubRows = K.tub.map(q => ({ z: Z(q[0]), pts: fm62TubLoop(q.slice(1)), u: q[0], open: q[4] == null }));
  fm62Loft(body, tubRows, (i, j) => { const ii = i < 16 ? i : 31 - i, tip = tubRows[j].u > K.pinU, open = tubRows[j].open && tubRows[j + 1].open;
    if (ii < 6) return open ? C.pad : tip ? C.pin : C.base;
    if (ii < 11) return tip ? C.pin : C.base; if (ii < 12) return C.band; return under; }, C.pin, C.base);
  { const u0 = K.numU, h = 0.075, W = num.length * 6 * h / 7 - h / 7, at = (a, v) => { const uu = u0 - v * 0.98; return [-W / 2 + a, fm68TopY(K, uu) + 0.0015, Z(uu)]; };
    if (W < fm68Row(K, u0 - 0.04)[6] * 2) spText(body, num, at, [0, 1, 0], h, C.band); }
  // ---- the windscreen: a low curved deflector at the cockpit's front ----
  { const g = glass, n = 8, pts = [], Q = K.scr; for (let i = 0; i <= n; i++) { const t = -1 + 2 * i / n; pts.push([t * Q.hw, Q.y - 0.012 * t * t, Z(Q.u + 0.03 * t * t)]); }
    g.begin('glass', null, false, true); for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1]; g.quad(a, b, [b[0] * 0.92, b[1] + 0.04, b[2] - 0.026], [a[0] * 0.92, a[1] + 0.04, a[2] - 0.026], C.white); } g.end(); }
  // ---- the sidepods: an open mouth in each nose, the livery's second colour on the flank, the name ----
  const podY0 = K.podY0, pods = P.pods === 'full' && K.pod, name = String(P.name || 'BALLISTA').toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 14) || 'BALLISTA';
  if (pods) for (const sd of [1, -1]) {
    const rows = K.pod.map(q => { let pts = fm62PodLoop(q, podY0); if (sd < 0) pts = pts.map(p => [-p[0], p[1]]).reverse(); return { z: Z(q[0]), pts, u: q[0] }; }), n = rows[0].pts.length;
    fm62Loft(body, rows, (i) => { const ii = sd > 0 ? i : n - 2 - i; return ii <= 6 ? C.base : ii <= 7 ? C.band : under; }, C.duct, C.carbon);
    { const Pd = K.pod, mid = q => { const r = Math.min(0.12, (q[2] - podY0) * 0.42); return ((q[2] - r) + (podY0 + 0.02)) / 2; }; body.begin('panel', null, false, true);
      for (let j = 1; j < Pd.length - 1; j++) { const A = Pd[j], B = Pd[j + 1], ya = mid(A), yb = mid(B), xa = sd * (A[1] - 0.004 + 0.0025), xb = sd * (B[1] - 0.004 + 0.0025);
        const a = [xa, ya + 0.011, Z(A[0])], b = [xb, yb + 0.011, Z(B[0])], c = [xb, yb - 0.011, Z(B[0])], d = [xa, ya - 0.011, Z(A[0])];
        if (sd > 0) body.quad(a, b, c, d, C.pin); else body.quad(a, d, c, b, C.pin); }
      body.end();
      const A = Pd[2], B = Pd[3], zA = Z(A[0]), zB = Z(B[0]), span = Math.abs(zA - zB), zm = (zA + zB) / 2, side = (A[2] - Math.min(0.12, (A[2] - podY0) * 0.42)) - mid(A), h = Math.min(0.06, side - 0.03, (span - 0.04) * 7 / (name.length * 6)), W = name.length * 6 * h / 7 - h / 7, y0 = mid(A) + 0.02, xo = Math.min(A[1], B[1]) - 0.003;
      if (h > 0.02) spText(body, name, (a, v) => sd > 0 ? [xo, y0 + v, zm + W / 2 - a] : [-xo, y0 + v, zm - W / 2 + a], [sd, 0, 0], h, C.band); }
  }
  // (no sidepods: a water-cooled engine's radiators stand in the open beside it)
  if (!pods && !P.eng.air) for (const sd of [1, -1]) { const R = K.rad; ckBox(body, [sd * R.x, R.y, Z(R.u)], [0.05, 0.26, 0.32], C.carbon2, [0, sd * 0.4, 0]); ckBox(body, [sd * (R.x + 0.01), R.y, Z(R.u + 0.01)], [0.012, 0.22, 0.28], C.metal, [0, sd * 0.4, 0]); }
  // (no sidepods: the car's name along the body's flank, under the cockpit's edge)
  if (!pods) for (const sd of [1, -1]) { const uM = K.scr.u - 0.42, q = fm68Row(K, uM), h = Math.min(0.06, 0.62 * 7 / (name.length * 6)), W = name.length * 6 * h / 7 - h / 7, y0 = q[5] - 0.075 - h, xo = q[1] + 0.002;
    spText(body, name, (a, v) => sd > 0 ? [xo, y0 + v, Z(uM + W / 2 - a)] : [-xo, y0 + v, Z(uM - W / 2 + a)], [sd, 0, 0], h, C.band); }
  // ---- the engine's cover: with the air intake over the driver's head, or low behind a roll hoop; or the engine in
  // the open ----
  if (P.cover !== 'none') { const low = P.cover === 'low', CV = low ? K.coverLow : K.cover;
    const rows = CV.map(q => ({ z: Z(q[0]), pts: fm62CoverLoop(q), u: q[0] })), n = rows[0].pts.length;
    fm62Loft(body, rows, (i, j) => { const ii = i < n / 2 ? i : n - 1 - i; return ii < 1 && j > 0 ? C.pin : C.base; }, C.base, C.carbon);
    if (!low) { const q = K.cover[0], uM = q[0] + 0.004, yc = K.mouth.y, hw = K.mouth.hw, hh = K.mouth.hh, mouth = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; mouth.push([hw * Math.cos(a) * (1 - 0.18 * Math.sin(a)), yc + hh * Math.sin(a)]); }
      body.begin('panel', null, true, true); const T = ckEars(mouth); for (const t of T) body.tri([mouth[t[0]][0], mouth[t[0]][1], Z(uM)], [mouth[t[1]][0], mouth[t[1]][1], Z(uM)], [mouth[t[2]][0], mouth[t[2]][1], Z(uM)], C.duct); body.end();
      body.begin('shell', null, true, true); for (let i = 0; i < 16; i++) { const a = mouth[i], b = mouth[(i + 1) % 16], ex = p => [p[0] * 1.22, yc + (p[1] - yc) * 1.18]; const A2 = ex(a), B2 = ex(b);
        body.quad([A2[0], A2[1], Z(uM - 0.001)], [B2[0], B2[1], Z(uM - 0.001)], [b[0], b[1], Z(uM + 0.0005)], [a[0], a[1], Z(uM + 0.0005)], C.carbon2); } body.end(); }
    // (a Formula 3 car's air box: the restrictor's intake on the cover's right flank, a dark pod its mouth facing ahead)
    if (K.snorkel) { const Q = K.snorkel, a = [Q.x, Q.y, Z(Q.u0)], b = [Q.x, Q.y - 0.01, Z(Q.u1 + 0.22)], c = [Q.x * 0.82, Q.y - 0.03, Z(Q.u1)];
      ckCyl(body, a, b, Q.r, C.carbon2, 12, true); ckCyl(body, b, c, Q.r * 0.8, C.carbon2, 12, true); ckCyl(body, [a[0], a[1], a[2] + 0.001], [a[0], a[1], a[2] - 0.004], Q.r * 0.78, C.duct, 12, true); }
  }
  if (P.cover === 'none' || (P.cover === 'low' && K.engShow)) { const E = K.eng; fm63Engine(body, u => Z(E.uF + (u + 2.11) * (E.uB - E.uF) / -0.72), P, C); }
  if (P.cover !== 'airbox') fm68Hoop(body, Z, C, K);
  // (a frame of tubes behind the cockpit carries the rear springs where the gearbox does not)
  if (K.frame) for (const f of K.frame) ckCyl(body, [f[0][0], f[0][1], Z(f[0][2])], [f[1][0], f[1][1], Z(f[1][2])], f[2], C.black, 6, false);
  // ---- the floor: flat from behind the front wheels to the rear axle (a plank under a stepped one's middle), a
  // diffuser behind it but under a plain tray ----
  { const fl = K.floor, wide = pods ? 9 : fl.bare, yB = fl.y, yT = yB + 0.006, out = fl.out.map(q => [q[0], Math.min(q[1], wide)]);
    if (P.floor === 'tunnel') for (const sd of [1, -1]) { const x = sd * Math.min(out[3][1], wide), a = out[2][0], b = out[out.length - 2][0]; fm62Plate(body, Z, [[a, 0.012], [a, yB + 0.012], [b, yB + 0.012], [b, 0.012]], x - 0.006, x, C.black); }
    body.begin('shell', null, true, true);
    for (let j = 0; j < out.length - 1; j++) { const A = out[j], B = out[j + 1];
      for (const sd of [1, -1]) { const a = [0, yT, Z(A[0])], b = [sd * A[1], yT, Z(A[0])], c = [sd * B[1], yT, Z(B[0])], d = [0, yT, Z(B[0])];
        if (sd > 0) { body.quad(a, d, c, b, C.carbon); body.quad([a[0], yB, a[2]], [b[0], yB, b[2]], [c[0], yB, c[2]], [d[0], yB, d[2]], C.carbon); }
        else { body.quad(a, b, c, d, C.carbon); body.quad([a[0], yB, a[2]], [d[0], yB, d[2]], [c[0], yB, c[2]], [b[0], yB, b[2]], C.carbon); }
        const e = [sd * A[1], yB, Z(A[0])], f = [sd * B[1], yB, Z(B[0])]; if (sd > 0) body.quad(b, c, f, e, C.carbon); else body.quad(b, e, f, c, C.carbon); } }
    body.end();
    if (P.floor === 'step') bxU(body, 0, yB - 0.005, out[0][0] - 0.05, -w0 + 0.03, 0.15, 0.005, C.plank);
    if (P.floor !== 'plain') { const u0 = -w0, u1 = K.dif.u1, y1 = K.dif.y1, hw = K.dif.hw, ramp = u => yB + (y1 - yB) * Math.pow(clamp((u0 - u) / (u0 - u1), 0, 1), 1.4);
      body.begin('shell', null, true, true);
      for (let k = 0; k < 6; k++) { const ua = u0 + (u1 - u0) * k / 6, ub = u0 + (u1 - u0) * (k + 1) / 6;
        body.quad([hw, ramp(ua), Z(ua)], [-hw, ramp(ua), Z(ua)], [-hw, ramp(ub), Z(ub)], [hw, ramp(ub), Z(ub)], C.carbon);
        body.quad([hw, ramp(ua) + 0.006, Z(ua)], [hw, ramp(ub) + 0.006, Z(ub)], [-hw, ramp(ub) + 0.006, Z(ub)], [-hw, ramp(ua) + 0.006, Z(ua)], C.carbon); }
      body.end();
      for (const x of [hw, hw * 0.4, -hw * 0.4, -hw]) { const side = Math.abs(x) === hw, top = u => side ? y1 + 0.04 : ramp(u) + 0.006;
        const poly = [[u0 + 0.05, yB], [u1, side ? yB + 0.01 : ramp(u1) - 0.08], [u1, top(u1)], [u0 + 0.05, top(u0 + 0.05) + (side ? 0 : 0.02)]];
        fm62Plate(body, Z, poly.map(p => [p[0], Math.min(p[1], side ? y1 + 0.04 : ramp(p[0]) + 0.006)]), x - 0.004, x + 0.004, C.carbon); } }
  }
  // ---- the gearbox behind the axle, the crash structure where the class has one, the rain light ----
  { const G = K.gbx; if (G.round) { ckCyl(body, [0, G.y, Z(G.u + G.h[2])], [0, G.y - 0.01, Z(G.u - G.h[2] * 0.2)], G.h[0] * 1.25, C.gear, 12, true); ckCyl(body, [0, G.y - 0.01, Z(G.u - G.h[2] * 0.2)], [0, G.y - 0.02, Z(G.u - G.h[2])], G.h[0] * 0.8, C.gear, 10, true); }
    else fm62Box(body, Z, [0, G.y, G.u], G.h, C.gear);
    if (K.crash) fm62Box(body, Z, [0, K.crash.y, K.crash.u], K.crash.h, C.carbon); }
  const lamps = [];
  { const Lp = K.lamp, lp = [0, Lp.y, Z(Lp.u - 0.006)]; fm62Box(trim, Z, [0, Lp.y, Lp.u], [0.05, 0.03, 0.006], C.black); if (!K.crash) ckCyl(trim, [0, Lp.y, Z(Lp.u)], [0, K.gbx.y + K.gbx.h[1] * 0.6, Z(K.gbx.u - K.gbx.h[2] * 0.7)], 0.008, C.black, 6, false);
    body.begin('lens', null, true, true); const zz = Z(Lp.u - 0.0065), a = [0.042, Lp.y - 0.022, zz], b = [-0.042, Lp.y - 0.022, zz], c = [-0.042, Lp.y + 0.022, zz], d = [0.042, Lp.y + 0.022, zz]; body.quad(a, b, c, d, C.red); body.end();
    lamps.push({ kind: 'rfog', p: lp, n: [0, 0, -1], r: 0.03, w: 0.084, h: 0.044 }); }
  // ---- the front wing, by kind: its planes on the nose's sides (a low nose) or hung under it on two plates ----
  const FWK = FM63_FW[P.fw], fw = FWK ? Object.assign({}, FM62.fw, K.fw, FWK, { hs: P.fws / 2 - 0.012 }) : null; if (fw) fw.fin = Math.min(fw.fin, fw.hs * 0.4);
  if (fw) { body.tag = 'chinLip'; const du = fw.u0 - 0.885, main = fm62Foil([fw.u0, fw.y + 0.012], fw.c, 0.07, 0.085, 0.045), flap = fm62Foil([fw.u0 - fw.c + 0.075, fw.y + 0.062], fw.fc, 0.42 + 0.03 * (P.fwa || 0), 0.075, 0.05);
    fm62Plate(body, Z, main, -fw.hs, fw.hs, C.carbon, null, 'wing');
    const fin = fw.mount === 'nose' ? Math.max(0.02, fm68Row(K, fw.u0 - fw.c + 0.02)[1] - 0.01) : fw.fin;
    for (const sd of [1, -1]) fm62Plate(body, Z, flap, sd * Math.min(fin, fw.hs - 0.05), sd * (fw.hs - 0.006), C.carbon, null, 'wing');
    const ek = (fw.ep - 0.042) / (0.272 - 0.042), eb = fw.epBack != null ? fw.epBack - du : 0.48;
    for (const sd of [1, -1]) { const ep = [[0.895, 0.07], [0.895, 0.17], [0.845, 0.262], [0.66, 0.272], [eb + 0.02, 0.265], [eb, 0.20], [eb + 0.02, 0.042], [0.86, 0.042]].map(q => [q[0] + du, 0.042 + (q[1] - 0.042) * ek]);
      fm62Plate(body, Z, ep, sd * fw.hs, sd * (fw.hs + 0.012), C.base, null, 'wing'); }
    if (fw.mount === 'pylon') for (const sd of [1, -1]) fm62Plate(body, Z, K.fw.pyl, sd * K.fw.pylX - 0.005, sd * K.fw.pylX + 0.005, C.carbon);
    body.tag = ''; }
  // ---- the rear wing, by kind: endplates, the main plane and flap at the top, a lower plane, a pillar to the gearbox ----
  const rw = FM63_RW[P.rw] ? Object.assign({}, FM63_RW[P.rw], { hs: P.rws / 2, top: P.rwh }) : null; if (rw) { if (K.rwBeam) rw.beam = true; if (rw.top < K.rw.beamY + 0.2) rw.beam = false; }
  if (rw) { body.tag = 'lmWing'; const T = rw.top, kk = K.rw.k, ru = r => -w0 - K.rw.d - r * kk, eb = Math.max(K.rw.pilY - 0.04, Math.min(T - 0.5, 0.62));
    const ep = [[ru(0.13), eb], [ru(0.13), T - 0.145], [ru(0.17), T], [ru(0.50), T], [ru(0.50), eb + 0.09], [ru(0.38), eb - 0.03]];
    for (const sd of [1, -1]) { fm62Plate(body, Z, ep, sd * rw.hs, sd * (rw.hs - 0.012), C.base, null, 'wing');
      const h = 0.07, W = num.length * 6 * h / 7 - h / 7, u0 = ru(0.32), yn = (eb + T) / 2 - 0.06; spText(body, num, (a, v) => sd > 0 ? [rw.hs - 0.002, yn + v, Z(u0 + W / 2 - a)] : [-(rw.hs - 0.002), yn + v, Z(u0 - W / 2 + a)], [sd, 0, 0], h, C.band); }
    const main = fm62Foil([ru(0.168), T - 0.137], rw.mc * kk, 0.18, 0.11, 0.05), flap = fm62Foil([ru(0.168) - rw.mc * kk * 0.775, T - 0.079], rw.fc * kk, 0.52 + 0.03 * (P.rwa || 0), 0.09, 0.05), beam = fm62Foil([ru(0.155), K.rw.beamY], 0.175 * kk, 0.12, 0.11, 0.04);
    for (const f of rw.beam ? [main, flap, beam] : [main, flap]) fm62Plate(body, Z, f, -(rw.hs - 0.012), rw.hs - 0.012, C.carbon, null, 'wing');
    fm62Plate(body, Z, [[ru(0.21), K.rw.pilY], [ru(0.21), T - 0.129], [ru(0.35), T - 0.115], [ru(0.39), K.rw.pilY]], -0.006, 0.006, C.carbon, null, 'wing');
    // (the pillar's foot: a strut from it down to the gearbox where the wing stands further back than the box)
    { const gB = K.gbx.u - K.gbx.h[2]; if (ru(0.3) < gB - 0.02) ckCyl(body, [0, K.rw.pilY + 0.02, Z(ru(0.3))], [0, K.gbx.y + K.gbx.h[1] * 0.5, Z(gB + 0.04)], 0.016, C.carbon, 6, false); }
    body.tag = ''; }
  // ---- barge boards between the front wheels and the sidepods ----
  if (P.barge) for (const sd of [1, -1]) { const u = K.bargeU; fm62Plate(body, Z, [[u, K.floor.y + 0.05], [u - 0.02, 0.22], [u - 0.10, 0.30], [u - 0.24, 0.31], [u - 0.32, 0.25], [u - 0.34, K.floor.y + 0.05]], sd * K.bargeX, sd * (K.bargeX + 0.007), C.carbon); }
  // ---- the mirrors: each on a stalk from the body's shoulder beside the cockpit's front ----
  for (const sd of [1, -1]) { const tag = sd > 0 ? 'mirrorL' : 'mirrorR', Q = K.mir; body.tag = tag; glass.tag = tag;
    ckCyl(body, [sd * Q.x0, Q.y - (Q.stalk ? 0.07 : 0.03), Z(Q.u)], [sd * (Q.x1 - Q.hw * 0.4), Q.y - 0.005, Z(Q.u)], 0.008, Q.stalk ? C.black : C.carbon, 6, true);
    fm62Box(body, Z, [sd * Q.x1, Q.y, Q.u + 0.005], [Q.hw + 0.006, Q.hh + 0.004, 0.02], Q.stalk ? C.black : C.base, 0, 0);
    glass.begin('glass', null, false, true); const zz = Z(Q.u - 0.0165); glass.quad([sd * (Q.x1 - Q.hw), Q.y - Q.hh, zz], [sd * (Q.x1 - Q.hw), Q.y + Q.hh, zz], [sd * (Q.x1 + Q.hw), Q.y + Q.hh, zz], [sd * (Q.x1 + Q.hw), Q.y - Q.hh, zz], C.mirror); glass.end();
    body.tag = ''; glass.tag = ''; }
  // ---- the exhaust: its pipes as the class's cars carry them, ending in the open ----
  const exTips = [];
  for (const sd of P.eng.tails === 2 || (K.exh.two && P.eng.layout !== 'inline' && P.eng.tails !== 1) ? [1, -1] : [1]) { body.tag = 'exhaust'; let last = null;
    for (const [a, b, r] of K.exh.pipes) { const A = [sd * a[0], a[1], Z(a[2])], B = [sd * b[0], b[1], Z(b[2])]; ckCyl(body, A, B, r, C.metal, 10, true); last = { B, r: K.exh.tipR || r * 0.82 }; }
    ckCyl(body, last.B, [last.B[0], last.B[1], last.B[2] - 0.002], last.r, C.duct, 10, true); body.tag = ''; exTips.push(last.B.slice()); }
  // ---- the wheels (bones 1-4: FL, FR, RL, RR): slicks or treaded tyres on the build's own wheels ----
  body.group = 'wheel';
  const wheelPos = [[P.trF / 2, 0, P.tyF], [-P.trF / 2, 0, P.tyF], [P.trR / 2, -w0, P.tyR], [-P.trR / 2, -w0, P.tyR]];
  wheelPos.forEach(([x, u, T], i) => { body.bone = i + 1; const sd = x > 0 ? 1 : -1, R = T.D / 2, W = T.W, hw = T.rw / 2, c = [x, R, Z(u)], rb = T.rimR, sw = R - rb;
    const sx = Math.min(0.03, W * 0.2), prof = [[-hw - 0.004, rb + 0.016], [-W / 2 + 0.004, rb + 0.315 * sw], [-W / 2, rb + 0.63 * sw], [-W / 2 + 0.004, R - 0.2 * sw], [-W / 2 + sx / 2, R - 0.05 * sw], [-W / 2 + sx, R], [0, R],
      [W / 2 - sx, R], [W / 2 - sx / 2, R - 0.05 * sw], [W / 2 - 0.004, R - 0.2 * sw], [W / 2, rb + 0.63 * sw], [W / 2 - 0.004, rb + 0.315 * sw], [hw + 0.004, rb + 0.016]];
    fm62Lathe(body, c, sd, prof, 32, k => k === 5 || k === 6 ? C.tyre : C.tyreS, 'tyre');
    fm62Lathe(body, c, sd, [[hw + 0.004, rb + 0.016], [hw + 0.004, rb + 0.004], [hw - 0.012, rb - 0.008], [hw - 0.045, rb - 0.012]], 32, k => k < 2 ? C.rimL : C.rim, 'rim');
    fm62Lathe(body, c, sd, [[-hw - 0.004, rb + 0.016], [-hw - 0.004, rb + 0.004], [-hw + 0.01, rb - 0.008], [hw - 0.045, rb - 0.012]], 24, () => C.rim, 'rim');
    const disc = T.whl === 'steel' || !K.spokes, fx = Math.max(0.012, hw - 0.05); // (the wheel's face: how far out from its middle)
    if (disc) fm62Lathe(body, c, sd, [[Math.max(0.0, fx - 0.03), 0.045], [fx + 0.012, rb * 0.5], [fx - 0.008, rb - 0.012]], 20, () => C.rimL, 'rim');
    else for (let k = 0; k < K.spokes; k++) { const a = k / K.spokes * Math.PI * 2 + i * 0.3, ca = Math.cos(a), sa = Math.sin(a), ax = sd * fx;
      const p = (r, t) => [x + ax + sd * t, R + r * Math.cos(a), Z(u) + r * Math.sin(a)], w = 0.018, q = (r, t, e) => { const Q = p(r, t); return [Q[0], Q[1] - e * sa, Q[2] + e * ca]; };
      body.begin('rim', c, true); body.quad(q(0.05, 0.004, -w), q(rb - 0.01, 0.022, -w * 1.3), q(rb - 0.01, 0.022, w * 1.3), q(0.05, 0.004, w), C.rimL); body.quad(q(0.05, -0.012, -w), q(rb - 0.01, 0.006, -w * 1.3), q(rb - 0.01, 0.022, -w * 1.3), q(0.05, 0.004, -w), C.rim);
      body.quad(q(0.05, -0.012, w), q(0.05, 0.004, w), q(rb - 0.01, 0.022, w * 1.3), q(rb - 0.01, 0.006, w * 1.3), C.rim); body.end(); }
    ckCyl(body, [x + sd * Math.max(0, fx - 0.02), R, Z(u)], [x + sd * (fx + 0.03), R, Z(u)], K.nut === 5 ? 0.036 : 0.05, C.rimL, 12, true);
    if (K.nut === 'centre') ckCyl(body, [x + sd * (fx + 0.03), R, Z(u)], [x + sd * (fx + 0.049), R, Z(u)], 0.034, C.nut, 6, true);
    else { const nb = K.nut, rr = nb === 5 ? 0.1025 : 0.054; for (let k = 0; k < nb; k++) { const a = k / nb * Math.PI * 2 + 0.3, yy = R + rr * Math.cos(a), zz = Z(u) + rr * Math.sin(a), xb = nb === 5 ? fx + 0.012 * (rr / (rb * 0.5)) + 0.004 : fx + 0.02; ckCyl(body, [x + sd * (xb - 0.004), yy, zz], [x + sd * (xb + 0.012), yy, zz], 0.009, C.metal, 6, true); } } });
  body.bone = 0; body.group = '';
  // ---- the driver: the crew's own model, alone on the middle line, seated as his eye puts him ----
  const CE0 = crewEra(S), CE = Object.assign({}, CE0, { tilt: K.crew.tilt, wheel: Object.assign({}, CE0.wheel, K.crew.wheel, { flat: false }) }), CDR = Object.assign({}, CREW_DRIVE[CE.era], { elbow: 0.05 }), sw = K.swheel, Wp = [sw[0], sw[1], Z(sw[2])], E = K.eye, FT = K.feet;
  let crewR = null;
  if (!ghost) {
    const hb = { kind: 'none', base: [0, 0.2, Z(K.swheel[2] - 0.14)], top: [0, 0.3, Z(K.swheel[2] - 0.14)] };
    const LV = P.lever === 'H' || P.lever === 'seq' || P.lever === 'auto' ? P.lever : 'paddle', lv = K.lever, lvB = LV === 'paddle' ? null : [lv.b[0], lv.b[1], Z(lv.b[2])], lvT = LV === 'paddle' ? null : [lv.t[0], LV === 'H' ? lv.t[1] : lv.t[1] + 0.03, Z(lv.t[2])];
    const CR = crewBuild({ era: CE, drv: CDR, lever: LV, solo: true, xd: 0, xc: 0, eye: [E[0], E[1], Z(E[2])], floorY: K.seat.floor, zFA: Z(0), roofY: null,
      wheel: { pos: Wp, tilt: CE.tilt, R: CE.wheel.r, t: CE.wheel.t, dish: CE.wheel.dish, style: CE.wheel.style, flat: !!CE.wheel.flat }, leverBase: lvB, leverTop: lvT, hb,
      feet: { pedX: FT.pedX, restX: FT.restX, ankY: FT.ankY, zMax: Z(FT.zMax), knee: FT.knee, noClutch: LV === 'paddle' || LV === 'auto' },
      look: crewLook(S, D.crewLivery ? Object.assign({}, L, D.crewLivery) : L, CE), kc: 1 });
    crewR = Object.assign(CR, { era: CE, drv: CDR, lever: LV, leverBase: lvB || [0, 0, 0], leverTop: lvT || [0, 0, 0.1], hb, xd: 0, xc: 0, wheelR: CE.wheel.r, wheelT: CE.wheel.t });
    const OP = K.tub.filter(q => q[4] == null);
    crewR.walls = (z, y) => { const u = z - aF; let A = OP[0], B = OP[0], f = 0;
      if (u <= OP[OP.length - 1][0]) A = B = OP[OP.length - 1]; else if (u < OP[0][0]) for (let i = 0; i < OP.length - 1; i++) if (OP[i][0] >= u && OP[i + 1][0] <= u) { A = OP[i]; B = OP[i + 1]; f = (A[0] - u) / (A[0] - B[0]); break; }
      return fm62Wall(A.slice(1).map((v, j) => v + (B[j + 1] - v) * f), y); };
  }
  // ---- the cockpit: the seat, the dash across the front bulkhead, the column to the wheel ----
  cab.bone = 0;
  if (crewR) { const ST = crewR.seat, a = ST.a, U = [0, Math.cos(a), -Math.sin(a)], F = [0, Math.sin(a), Math.cos(a)], y0 = ST.cushion, z0 = ST.back, L1 = (E[1] - 0.04 - y0) / U[1], th = 0.03;
    const mid = [0, y0 + U[1] * L1 / 2 - F[1] * th / 2, z0 + U[2] * L1 / 2 - F[2] * th / 2];
    fm62Box(cab, Z, [mid[0], mid[1], mid[2] - aF], [0.17, L1 / 2, th / 2], C.pad, -a);
    fm62Box(cab, Z, [0, y0 - 0.015, (z0 + ST.front) / 2 - aF], [0.16, 0.015, (ST.front - z0) / 2], C.pad); }
  const DS = K.dash, dR = DS.u - 0.035;
  fm62Box(cab, Z, [0, DS.y, DS.u], [DS.hw, 0.06, 0.035], C.carbon2); if (P.dash === 'lcd') fm62Box(cab, Z, [0, DS.y + 0.073, DS.u], [0.066, 0.02, 0.035], C.carbon2);
  ckCyl(cab, [-0.128, DS.y - 0.03, Z(dR + 0.001)], [-0.128, DS.y - 0.027, Z(dR - 0.011)], 0.011, C.red, 10, true);
  for (let i = 0; i < 3; i++) { const xs = Math.max(-DS.hw + 0.012, -0.16 + i * 0.017 - 0.034); ckCyl(cab, [xs, DS.y + 0.005, Z(dR + 0.001)], [xs, DS.y + 0.013, Z(dR - 0.017)], 0.0035, C.metal, 6, true); }
  ckCyl(cab, [0.132, DS.y - 0.05, Z(dR + 0.001)], [0.132, DS.y - 0.048, Z(dR - 0.007)], 0.007, C.black, 8, true);
  { const t = CE.tilt, ax = [0, -Math.sin(t), Math.cos(t)], s0 = 0.03, s1 = (Z(DS.u + 0.02) - Wp[2]) / ax[2];
    ckCyl(cab, [Wp[0], Wp[1] + ax[1] * s0, Wp[2] + ax[2] * s0], [Wp[0], Wp[1] + ax[1] * s1, Wp[2] + ax[2] * s1], 0.016, C.metal, 8, true); }
  // ---- assembly (as the first car's) ----
  const geo = (s, skinned, colours) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
    if (colours) g.setAttribute('color', new THREE.Float32BufferAttribute(s.c, 3));
    if (skinned) { const n = s.b.length, si = new Uint16Array(n * 4), sw2 = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = s.b[i]; sw2[i * 4] = 1; } g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw2, 4)); }
    g.userData.gb = { parts: s.parts, pn: Uint8Array.from(s.pn) }; if (s === body || s === trim || s === glass) ckCreasePrep(g); g.computeVertexNormals(); return g; };
  const root = new THREE.Group(), tilt = new THREE.Group(), bodyG = new THREE.Group(); root.name = id; root.rotation.order = 'YXZ'; tilt.name = 'SuspensionPivot'; bodyG.name = 'Body';
  const hc = S.susp.hcg; tilt.position.y = hc; bodyG.position.y = -hc; tilt.add(bodyG); root.add(tilt);
  const bodyBone = new THREE.Bone(); bodyBone.name = 'BodyBone'; bodyG.add(bodyBone);
  const names = ['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR'], wheels = [];
  wheelPos.forEach(([x, u, T], i) => { const piv = new THREE.Object3D(); piv.name = names[i]; piv.position.set(x, T.D / 2, Z(u)); root.add(piv);
    const w = new THREE.Bone(); w.name = names[i] + '_Spin'; piv.add(w); wheels.push({ piv, w, front: i < 2 }); });
  const bodyMesh = new THREE.SkinnedMesh(geo(body, true, true), ghost ? kit.mats.ghost : kit.mats.body); bodyMesh.name = 'BodyMesh'; bodyMesh.castShadow = !ghost; bodyMesh.receiveShadow = !ghost; bodyG.add(bodyMesh);
  const I = { wheel: null, tach: new THREE.Object3D(), boost: new THREE.Object3D(), head: null, cohead: null, cabBone: null }; let cabMesh = null, crewMesh = null, crewLow = null, crewBones = null, dash = null;
  const eye = new THREE.Object3D(); eye.name = 'CockpitCamera'; { const e = crewR ? crewR.J.D.eye : [K.eye[0], K.eye[1], Z(K.eye[2])]; eye.position.set(e[0], e[1], e[2]); } bodyG.add(eye);
  const hood = new THREE.Object3D(); hood.name = 'BonnetCamera'; hood.position.set(0, K.cam.hood[0], Z(K.cam.hood[1])); bodyG.add(hood);
  const tail = new THREE.Object3D(); tail.name = 'TailCamera'; tail.position.set(0, K.cam.tail[0], Z(K.cam.tail[1])); bodyG.add(tail);
  if (!ghost) {
    const trimMesh = new THREE.Mesh(geo(trim, false, false), kit.mats.trim); trimMesh.name = 'TrimMesh'; trimMesh.castShadow = true; trimMesh.receiveShadow = true; bodyG.add(trimMesh);
    const glassMesh = new THREE.Mesh(geo(glass, false, false), kit.mats.glass); glassMesh.name = 'GlassMesh'; glassMesh.renderOrder = 2; bodyG.add(glassMesh);
    const cabBone = new THREE.Bone(); cabBone.name = 'CabinBone'; bodyG.add(cabBone);
    const col = new THREE.Group(); col.name = 'SteeringColumn'; col.position.set(Wp[0], Wp[1], Wp[2]); col.rotation.set(CE.tilt, 0, 0); bodyG.add(col);
    const wb = new THREE.Bone(); wb.name = 'SteeringColumnBone'; col.add(wb);
    I.wheel = wb; I.cabBone = cabBone;
    cabMesh = new THREE.SkinnedMesh(geo(cab, true, true), kit.mats.interior); cabMesh.name = 'InteriorMesh'; cabMesh.receiveShadow = true; bodyG.add(cabMesh);
    dash = fm63Dash(P.dash, P.red || S.redline || 9000, !!(P.eng && P.eng.air)); { const mat = new THREE.MeshBasicMaterial({ map: dash.tex, toneMapped: false }), part = (w, h, y, u0, u1, v0, v1, name) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
        uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); const m = new THREE.Mesh(g, mat); m.name = name; m.position.set(0, y, Z(dR - 0.0015)); m.rotation.y = Math.PI; bodyG.add(m); return m; };
      dash.mesh = part(0.176, 0.0606, DS.y - 0.019, 0, 1, 0, 1 - 28 / 160, 'DashScreen'); dash.leds = part(0.11, 0.0169, DS.y + 0.077, 104 / 384, 280 / 384, 1 - 27 / 160, 1, 'DashLights'); dash.leds.visible = P.dash === 'lcd'; }
    if (crewR) { const R = crewR, bn = R.bones.map(d => d.parent === 'WHEEL' ? I.wheel : Object.assign(new THREE.Bone(), { name: 'Crew' + d.name }));
      R.bones.forEach((d, i) => { if (d.parent === 'WHEEL') return; const b = bn[i];
        if (d.parent == null) { b.position.set(d.at[0], d.at[1], d.at[2]); bodyG.add(b); }
        else if (d.parent === 'Wheel') { b.position.set(d.at[0], d.at[1], d.at[2]); I.wheel.add(b); }
        else { const q = R.bones[R.bi[d.parent]]; b.position.set(d.at[0] - q.at[0], d.at[1] - q.at[1], d.at[2] - q.at[2]); bn[R.bi[d.parent]].add(b); } });
      const crewMat = crewMaterial(kit.mats.crew, R.look);
      crewMesh = new THREE.SkinnedMesh(R.geo.build(), crewMat); crewMesh.name = 'CrewMesh'; crewMesh.receiveShadow = true; bodyG.add(crewMesh); crewBones = bn; R.geo = null;
      crewLow = new THREE.SkinnedMesh(R.geoLow.build(), crewMat); crewLow.name = 'CrewMeshLow'; crewLow.receiveShadow = true; crewLow.visible = false; bodyG.add(crewLow); R.geoLow = null; }
  }
  root.updateMatrixWorld(true);
  bodyMesh.bind(new THREE.Skeleton([bodyBone].concat(wheels.map(w => w.w))));
  if (cabMesh) cabMesh.bind(new THREE.Skeleton([I.cabBone, I.wheel]));
  if (crewMesh) { const sk = new THREE.Skeleton(crewBones); crewMesh.bind(sk); if (crewLow) crewLow.bind(sk); }
  const flame = ex36Flame(exTips, exTips.map(() => [0, 0.05, -1])); bodyG.add(flame); flame.userData.tip = [0, 1]; flame.userData.mode = 'one'; flame.userData.bank = [0, 1];
  const zf = Z((fw ? Math.max(K.tip, fw.u0 + 0.01) : K.tip) - 0.01), zr = Z(-w0 - (rw ? Math.max(K.back, fm68RwBack(K)) : K.back));
  const rig = {
    id, root, tilt, body: bodyG, wheels, wheelR: (P.tyF.D + P.tyR.D) / 4, wheelRAx: [P.tyF.D / 2, P.tyR.D / 2], flame, I, eye, hood, tail,
    cab: { axles: [Z(0), Z(-w0)], seatZ: eye.position.z - 0.09, floorY: K.seat.floor, eyeY: eye.position.y, xd: 0, dTop: DS.y + 0.035, dashRear: Z(dR), roof: null, hoopZ: Z(K.hoop.u + 0.04) },
    livery: L, lamps, wipers: [], panels: [], bay: null, speedo: 0, design: D, lkHead: null, shift35: null, display: dash ? { kind: 'lcd', scale: dash.scale } : null, formula: true,
    exhaust: { tip: exTips[0], stub: exTips[0], tips: exTips, stubs: exTips.map(t => t.slice()), up: false },
    crew: (() => { const J = crewR && crewR.J.D; if (!J) return [[0, E[1] + 0.025, Z(E[2] - 0.07), 0.15], [0, 0.5, Z(E[2] + 0.02), 0.2], [0, 0.3, Z(E[2] + 0.35), 0.2]];
      const ch = [J.H[0] + J.U[0] * 0.3, J.H[1] + J.U[1] * 0.3, J.H[2] + J.U[2] * 0.3]; return [[J.helm[0], J.helm[1], J.helm[2], 0.15], [ch[0], ch[1], ch[2], 0.2], [0, J.H[1] + 0.08, J.H[2] + 0.25, 0.2]]; })(),
    crewRig: crewMesh ? { mesh: crewMesh, low: crewLow, bones: crewBones, R: crewR } : null,
    faces: { zf, zr }, covers: null, windows: null, screen: null, screenIn: null,
    sync(t) {
      if (!t) return rig;
      if (t.pitch != null) tilt.rotation.x = -t.pitch; if (t.roll != null) tilt.rotation.z = t.roll;
      if (t.wheels) for (let i = 0; i < 4 && i < t.wheels.length; i++) { const w = t.wheels[i], Wh = wheels[i]; if (!w) continue; if (w.y != null) Wh.piv.position.y = w.y; Wh.piv.rotation.set(0, w.steer || 0, -(w.camber || 0)); if (w.spin != null) Wh.w.rotation.x = w.spin; }
      if (I.wheel && t.steer != null) I.wheel.rotation.z = -t.steer * (t.steerRatio || 9);
      if (t.backfire != null) flame.visible = !!t.backfire;
      if (t.screen && dash) dash.draw(t.screen);
      return rig;
    }
  };
  if (!ghost) rig.mech = fm68Mech(rig, S, Z, P, K);
  root.userData.carId = id; root.rig = rig;
  return rig;
}
// a shape's running gear, as the first car's (fm62Mech) at the shape's own places: wishbones to its tub and gearbox,
// push-rods to rockers or a coil spring over a damper at each corner; or a beam axle's two tubes across the nose, a
// trailing arm from each to each stub axle and a damper up to the body, with swing axles, radius arms and coil springs
// behind. The uprights' joints sit inside the wheels the build has (a narrow steel wheel leaves less room)
function fm68Mech(rig, S, Z, P, K) {
  const MP = MechParts, parts = [], col = h => fm62C(h), Cw = col('#16171a'), Cu = col('#55595e'), Cd = col('#2b2c2e'), Cdk = col('#1f2022'), Cc = col('#b3261e'), Cs = col('#3a3d40'), Cb = col('#121213'), G = K.mech, w0 = K.w0;
  const B = (x, y, u) => ({ f: 'b', p: [x, y, Z(u)] }), Wp = (i, x, y, z) => ({ f: 'w' + i, p: [x, y, z] }), Sp = (i, x, y, z) => ({ f: 's' + i, p: [x, y, z] }), Rk = (x, y, u) => ({ f: 'r', p: [x, y, Z(u)] });
  const tube = (a, b, r, k, o) => parts.push(Object.assign({ t: 'tube', a, b, r, k, n: 6, cap: false }, o || {}));
  const ring = (f, x0, x1, ri, ro, k, k2, k3) => parts.push({ t: 'ring', f, x0, x1, ri, ro, k, k2: k2 || k, k3: k3 || k, n: 16, pat: 'plain' });
  const obox = (f, c, u, v, h, k) => parts.push({ t: 'obox', f, c, u, v, h, k });
  const coil = (a, b, Rc, r, turns, k) => parts.push({ t: 'coil', a, b, R: Rc, r, turns, k });
  const beam = P.susp === 'beam', outb = P.susp === 'outboard', Ci = col('#6d7175'), Csp = col('#b3261e'), Cst = col('#8a8f94'), hx = P.trF / 2, bu = G.beamU != null ? G.beamU : 0.16;
  // (a beam axle's two tubes across the car ahead of the front wheels, a tower at each end for the dampers' tops)
  if (beam) { const R0 = rig.wheels[0].piv.position.y; for (const dy of [0.062, -0.062]) tube(B(hx - 0.13, R0 + dy, bu), B(-(hx - 0.13), R0 + dy, bu), 0.021, Cst, { n: 8, cap: true });
    for (const sd of [1, -1]) { tube(B(sd * (hx - 0.2), R0 - 0.062, bu), B(sd * (hx - 0.2), R0 + 0.24, bu), 0.012, Cst, { n: 6, cap: true }); } }
  const arm = [];
  for (let i = 0; i < 4; i++) {
    const fr = i < 2, sd = rig.wheels[i].piv.position.x > 0 ? 1 : -1, R = rig.wheels[i].piv.position.y, T = fr ? P.tyF : P.tyR, room = T.rw / 2;
    const xo = clamp(room - 0.015, 0.045, fr ? 0.112 : 0.138), jy = Math.min(0.13, T.rimR - 0.035), yU = jy, yL = -jy + 0.002;
    const UO = Wp(i, -sd * xo, yU, 0), LO = Wp(i, -sd * (xo + 0.004), yL, 0);
    if (beam && fr) {
      for (const dy of [0.062, -0.062]) tube(B(sd * (hx - 0.13), R + dy, bu), Wp(i, -sd * Math.max(xo, 0.085), dy, 0), 0.016, Cst, { n: 6 });
      // (the damper: from the lower trailing arm up to the tower on the beam)
      tube(Wp(i, -sd * (Math.max(xo, 0.085) + 0.03), -0.062, 0.03), B(sd * (hx - 0.2), R + 0.23, bu), 0.015, Cs, { n: 6 });
    } else if (beam) {
      tube(B(sd * G.ds[0], G.swY, -w0), Wp(i, -sd * Math.max(xo - 0.02, 0.04), 0, 0), 0.03, Cst, { n: 8 });
      const A = G.arm || [0.3, 0.2, 0.5], Cq = G.swC || [0.2, 0.58, -0.04];
      tube(B(sd * A[0], A[1], -w0 + A[2]), Wp(i, -sd * (xo + 0.01), -0.05, 0.02), 0.014, Cw, { n: 6 });
      { const lo = Wp(i, -sd * (G.swIn || xo + 0.03), 0.03, -0.03), hi = B(sd * Cq[0], Cq[1], -w0 + Cq[2]); coil(lo, hi, 0.032, 0.006, 7, Csp); tube(lo, hi, 0.014, Cs, { n: 6 }); }
    } else {
      const inU = fr ? G.fU : G.rU, inL = fr ? G.fL : G.rL;
      for (const p of inU) tube(B(sd * p[0], p[1], fr ? p[2] : p[2] - w0), UO, 0.0115, Cw, { n: 6 });
      for (const p of inL) tube(B(sd * p[0], p[1], fr ? p[2] : p[2] - w0), LO, 0.0125, Cw, { n: 6 });
      if (outb) { const q = fr ? G.fC : G.rC, a = Wp(i, -sd * (xo + 0.05), yL + 0.02, 0), b = B(sd * q[0], q[1], fr ? q[2] : q[2] - w0); coil(a, b, 0.03, 0.006, 8, Csp); tube(a, b, 0.013, Cs, { n: 6 }); }
      else { const q = fr ? G.fP : G.rP; tube(Wp(i, -sd * (xo + 0.03), yL + 0.012, 0), B(sd * q[0], q[1], fr ? q[2] : q[2] - w0), 0.0105, Cs, { n: 6 }); }
    }
    if (fr) { const a = [-sd * (xo + 0.01), 0.06 * jy / 0.13, 0.1]; arm.push(a); tube(Rk(sd * G.rack[0], beam ? R - 0.0 : G.rack[1], beam ? bu - 0.06 : G.rack[2]), Wp(i, a[0], a[1], a[2]), 0.0095, Cw, { n: 6 }); }
    else if (!beam) tube(B(sd * G.toe[0], G.toe[1], G.toe[2] - w0), Wp(i, -sd * (xo + 0.006), -0.06 * jy / 0.13, -0.11), 0.0095, Cw, { n: 6 });
    obox('w' + i, [-sd * (xo - 0.02), 0, 0], [0, 1, 0], [0, 0, 1], [0.02, jy, 0.045], Cu);
    const xd = -sd * Math.min(fr ? 0.055 : 0.07, Math.max(0.02, xo - 0.045)), rD = Math.min(0.139, T.rimR - 0.022);
    if (P.brk === 'drum') ring('s' + i, xd - 0.028, xd + 0.028, 0.03, Math.min(0.125, rD), Ci, Cdk, Ci);
    else { ring('s' + i, xd - (P.brk === 'iron' ? 0.011 : 0.016), xd + (P.brk === 'iron' ? 0.011 : 0.016), rD * 0.61, rD, P.brk === 'iron' ? Ci : Cd, Cdk, Cdk);
      obox('w' + i, [xd, 0.0, -(rD - 0.014)], [0, 1, 0], [0, 0, 1], [0.03, rD * 0.5, 0.022], Cc);
      if (P.brk === 'carbon') obox('w' + i, [-sd * (xo - 0.005), -0.02, 0.1], [0, 1, 0], [0, 0, 1], [0.035, 0.05, 0.06], Cw); }
    if (fr && P.drive !== 'RWD') { const g = B(sd * 0.09, R, 0), h = Sp(i, -sd * (xo - 0.01), 0, 0); tube(g, h, 0.015, Cb, { n: 6, spin: 's' + i }); }
    if (!fr && !beam && P.drive !== 'FWD') { const g = B(sd * G.ds[0], G.ds[1], -w0), h = Sp(i, -sd * (xo - 0.01), 0, 0); tube(g, h, 0.018, Cb, { n: 6, spin: 's' + i }); tube(g, MP.along(g, h, 0.06), 0.034, Cb, { n: 8 }); }
  }
  let nv = 0; for (const p of parts) { p.o = nv; p.nv = MP.count(p); nv += p.nv; }
  const g = new THREE.BufferGeometry(), pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), cl = new Float32Array(nv * 3);
  for (const p of parts) MP.paint(p, cl);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.4, 0), 3.4);
  const mat = MP.mat || (MP.mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), mesh = new THREE.Mesh(g, mat); mesh.name = 'RunningGear'; mesh.castShadow = false; mesh.receiveShadow = true;
  const M = { mesh, P: parts, nv, prop: null, fd: S.final, ver: -1, B: new THREE.Matrix4(), W: [0, 1, 2, 3].map(() => new THREE.Matrix4()), Sp: [0, 1, 2, 3].map(() => new THREE.Matrix4()), r: new THREE.Matrix4(), v: new THREE.Vector3(), cam: new THREE.Vector3(),
    Rk: new THREE.Matrix4(), rack: { arm, x0: [0, 1].map(i => rig.wheels[i].piv.position.x) }, A: [0, 1, 2, 3].map(() => new THREE.Matrix4()), G: [0, 1, 2, 3].map(() => new THREE.Matrix4()), H: [0, 1, 2, 3].map(() => new THREE.Matrix4()) };
  mesh.onBeforeRender = (renderer, scene, camera) => { fm64Torn(rig, M); MP.sync(rig, M, camera); };
  rig.root.add(mesh); MP.sync(rig, M, null); return M;
}
// the single-seater's builder by its build's shape
function fm68Rig(kit, id, o) { const K = fm68Of(kit.specOf(id)); return K ? fm68BuildRig(kit, id, o || {}, K) : fm62BuildRig(kit, id, o); }
// a shape's points for the ground and for what it strikes (as fm62Shell: floor - its underside; side - against walls),
// from its own tables: the tray's corners and middle, the nose, the tail, the roll hoop, the helmet, the cockpit's and
// the sidepods' shoulders, each wing it has
function fm68Shell(S, Kc, y0, pts, K) {
  const Q = fm63P(S), M = fm68M(Q.wb, K), w0 = K.w0, pods = Q.pods === 'full' && K.pod, FW = FM63_FW[Q.fw], RW = FM63_RW[Q.rw] ? { hs: Q.rws / 2, top: Q.rwh } : null, fhs = FW ? Q.fws / 2 - 0.012 : 0, fl = K.floor;
  const aF = S.wb * (1 - S.wf), dcg = (Kc.sp.rhF || 0) * S.wf + (Kc.sp.rhR || 0) * (1 - S.wf), P = (x, y, u, o) => pts.push(Object.assign({ v: [x, y0 + y + dcg, M(u) + aF] }, o || {}));
  const fy = fl.y - (Q.floor === 'step' ? 0.01 : 0), O = fl.out, hw = pods ? O[3][1] : fl.bare, nose = K.tub[0];
  for (const u of [O[0][0] - 0.1, (O[0][0] - w0) / 2, -w0 + 0.05]) P(0, fy, u, { floor: true });
  for (const s of [1, -1]) { P(s * hw, fl.y, O[3][0] - 0.1, { floor: true }); P(s * Math.min(hw, O[O.length - 2][1]), fl.y, O[O.length - 2][0], { floor: true }); P(s * Math.min(hw, O[1][1]), fl.y, O[1][0], { floor: true });
    if (FW) { P(s * fhs, 0.042, K.fw.u0, { floor: true }); P(s * fhs, 0.042, K.fw.u0 - 0.36, { floor: true }); }
    if (Q.floor !== 'plain') { P(s * K.dif.hw, fl.y + 0.005, -w0 - 0.05, { floor: true }); P(s * (K.dif.hw - 0.03), K.dif.y1 * 0.4, K.dif.u1 + 0.02, { floor: true }); } }
  if (FW) P(0, 0.075, K.fw.u0 - 0.13, { floor: true });
  P(0, (nose[3] + nose[4]) / 2, K.tip); P(0, K.gbx.y, -w0 - K.back); P(0, K.hoop.top, K.hoop.u); P(0, K.eye[1] + 0.155, K.eye[2] - 0.07);
  if (Q.cover === 'airbox') P(0, K.cover[1][1], K.cover[2][0]); if (Q.cover !== 'none') { const c = Q.cover === 'low' ? K.coverLow : K.cover, q = c[c.length - 2]; P(0, q[1], q[0]); }
  for (const s of [1, -1]) { if (RW) { const ru = r => -w0 - K.rw.d - r * K.rw.k; P(s * RW.hs, RW.top, ru(0.17)); P(s * RW.hs, RW.top, ru(0.5)); P(s * RW.hs, RW.top - 0.25, ru(0.35), { side: true }); }
    const a = fm68Row(K, K.scr.u - 0.3), b = fm68Row(K, K.hoop.u + 0.12); P(s * a[1], a[5], K.scr.u - 0.3); P(s * b[1], b[5], K.hoop.u + 0.12);
    if (pods) { const p2 = K.pod[2], p4 = K.pod[K.pod.length - 2]; P(s * p2[1], p2[2], p2[0]); P(s * p4[1], p4[2], p4[0]); P(s * p2[1], 0.25, p2[0], { side: true }); P(s * p4[1], 0.25, p4[0], { side: true }); }
    else { P(s * a[1], 0.35, K.scr.u - 0.3, { side: true }); P(s * b[1], 0.35, K.hoop.u, { side: true }); }
    if (FW) { P(s * fhs, 0.15, K.fw.u0 - 0.2, { side: true }); P(s * fhs, 0.042 + (FW.ep - 0.042) * 0.98, K.fw.u0, { side: true }); }
    const n2 = fm68Row(K, K.tip - 0.12); P(s * n2[1], (n2[3] + n2[5]) / 2, K.tip - 0.12, { side: true }); }
}
// and its boxes for walls (as fm64Boxes: the body between the wheels, the cover and hoop, the nose, the engine and
// gearbox, each wing it has, and each wheel a box of its own)
function fm68Boxes(S, Kc, y0, boxes, K) {
  const Q = fm63P(S), M = fm68M(Q.wb, K), w0 = K.w0, aF = S.wb * (1 - S.wf), dcg = (Kc.sp.rhF || 0) * S.wf + (Kc.sp.rhR || 0) * (1 - S.wf), Y = y => y0 + y + dcg, Zu = u => M(u) + aF, pods = Q.pods === 'full' && K.pod;
  const bx = (hw, ya, yb, ua, ub) => [-hw, Y(ya), Math.min(Zu(ua), Zu(ub)), hw, Y(yb), Math.max(Zu(ua), Zu(ub))], mid = fm68Row(K, K.eye[2] + 0.2);
  boxes.length = 0;
  boxes.push(bx(pods ? K.pod[2][1] : mid[1], K.floor.y, pods ? Math.max(K.pod[2][2], mid[5]) : mid[5], pods ? K.pod[0][0] : K.scr.u, pods ? K.pod[K.pod.length - 1][0] : K.uB),
    bx(mid[1], mid[5] - 0.1, Q.cover === 'airbox' ? K.cover[1][1] : K.hoop.top, K.scr.u - 0.1, Q.cover === 'none' ? K.uB : K.eng.uB), bx(fm68Row(K, 0)[1], fm68Row(K, 0.3)[3], fm68Row(K, 0)[5], K.tip - 0.03, K.scr.u),
    bx(0.3, K.floor.y, 0.5, K.uB, -w0 - K.back));
  if (FM63_FW[Q.fw]) boxes.push(bx(Q.fws / 2, 0.04, 0.3, K.fw.u0 + 0.015, K.fw.u0 - 0.4));
  if (FM63_RW[Q.rw]) boxes.push(bx(Q.rws / 2, Math.max(0.3, Q.rwh - 0.35), Q.rwh, -w0 - K.rw.d - 0.15 * K.rw.k, -w0 - fm68RwBack(K) - 0.02));
  Kc.W.forEach((G, i) => { const T = G.lz > 0 ? Q.tyF : Q.tyR, R = T.D / 2, hw = T.W / 2, b = [G.lx - hw, y0, G.lz - R, G.lx + hw, y0 + 2 * R, G.lz + R]; b.cw = i; boxes.push(b); });
}
