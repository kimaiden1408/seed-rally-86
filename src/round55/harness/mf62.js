// A Magic Formula 6.1/6.2 evaluator (steady state, pure slip, no turn slip) for a tyre property file read as data: the
// measured tyre's forces and moments, rolling resistance, load against deflection and contact patch, as MF-Tyre/MF-Swift
// defines them. ISO sign convention (left tyre): Fy < 0 for alpha > 0. Only what the comparison needs.
const fs = require('fs');
function readTir(file) {
  const P = {}, txt = fs.readFileSync(file, 'utf8');
  for (const line of txt.split(/\r?\n/)) { const m = line.match(/^\s*([A-Z_0-9]+)\s*=\s*([-+0-9.eE]+)/); if (m) P[m[1]] = parseFloat(m[2]); }
  return P;
}
const sgn = x => (x > 0 ? 1 : x < 0 ? -1 : 0);
function make(P) {
  const g = k => (P[k] != null ? P[k] : 0), L = k => (P[k] != null ? P[k] : 1);
  const R0 = g('UNLOADED_RADIUS'), Fz0 = g('FNOMIN') * L('LFZO'), p0 = g('NOMPRES') || 220000, V0 = g('LONGVL') || 16.7;
  const dF = Fz => (Fz - Fz0) / Fz0, dP = p => (p - p0) / p0, eps = 1e-6;
  // pure longitudinal force at slip kappa (gamma 0)
  function Fx0(kap, Fz, p = p0, gam = 0) {
    const dfz = dF(Fz), dpi = dP(p), SHx = g('PHX1') + g('PHX2') * dfz, kx = kap + SHx, Cx = g('PCX1') * L('LCX');
    const mux = (g('PDX1') + g('PDX2') * dfz) * (1 + g('PPX3') * dpi + g('PPX4') * dpi * dpi) * (1 - g('PDX3') * gam * gam) * L('LMUX');
    const Dx = mux * Fz, Ex = Math.min(1, (g('PEX1') + g('PEX2') * dfz + g('PEX3') * dfz * dfz) * (1 - g('PEX4') * sgn(kx)) * L('LEX'));
    const Kx = Fz * (g('PKX1') + g('PKX2') * dfz) * Math.exp(g('PKX3') * dfz) * (1 + g('PPX1') * dpi + g('PPX2') * dpi * dpi) * L('LKX');
    const Bx = Kx / (Cx * Dx + eps), SVx = Fz * (g('PVX1') + g('PVX2') * dfz) * L('LVX'), u = Bx * kx;
    return { Fx: Dx * Math.sin(Cx * Math.atan(u - Ex * (u - Math.atan(u)))) + SVx, Kx, mux };
  }
  // cornering stiffness and the camber stiffness at a load
  function Kya(Fz, p = p0, gs = 0) { const dpi = dP(p); return g('PKY1') * Fz0 * (1 + g('PPY1') * dpi) * (1 - g('PKY3') * Math.abs(gs)) * Math.sin(g('PKY4') * Math.atan(Fz / ((g('PKY2') + g('PKY5') * gs * gs) * (1 + g('PPY2') * dpi) * Fz0))) * L('LKY'); }
  function Kyg0(Fz, p = p0) { const dfz = dF(Fz), dpi = dP(p); return Fz * (g('PKY6') + g('PKY7') * dfz) * (1 + g('PPY5') * dpi) * L('LKYC'); }
  // pure lateral force at slip angle alpha (rad) and camber gam (rad)
  function Fy0(alpha, Fz, p = p0, gam = 0) {
    const dfz = dF(Fz), dpi = dP(p), gs = Math.sin(gam), a = Math.tan(alpha);
    const K = Kya(Fz, p, gs), Kg = Kyg0(Fz, p), SVyg = Fz * (g('PVY3') + g('PVY4') * dfz) * gs * L('LKYC'), SVy = Fz * (g('PVY1') + g('PVY2') * dfz) * L('LVY') + SVyg;
    const SHy = (g('PHY1') + g('PHY2') * dfz) * L('LHY') + (Kg * gs - SVyg) / (K + eps * sgn(K || 1)), ay = a + SHy, Cy = g('PCY1') * L('LCY');
    const muy = (g('PDY1') + g('PDY2') * dfz) * (1 + g('PPY3') * dpi + g('PPY4') * dpi * dpi) * (1 - g('PDY3') * gs * gs) * L('LMUY'), Dy = muy * Fz;
    const Ey = Math.min(1, (g('PEY1') + g('PEY2') * dfz) * (1 + g('PEY5') * gs * gs - (g('PEY3') + g('PEY4') * gs) * sgn(ay)) * L('LEY'));
    const By = K / (Cy * Dy + eps), u = By * ay;
    return { Fy: Dy * Math.sin(Cy * Math.atan(u - Ey * (u - Math.atan(u)))) + SVy, K, Kg, muy, By, Cy, SVy, SHy };
  }
  // aligning moment (pure side slip) and its pneumatic trail
  function Mz0(alpha, Fz, p = p0, gam = 0) {
    const dfz = dF(Fz), dpi = dP(p), gs = Math.sin(gam), a = Math.tan(alpha), ca = Math.cos(alpha), Y = Fy0(alpha, Fz, p, gam), Y0 = Fy0(alpha, Fz, p, 0);
    const SHt = g('QHZ1') + g('QHZ2') * dfz + (g('QHZ3') + g('QHZ4') * dfz) * gs, at = a + SHt;
    const Bt = (g('QBZ1') + g('QBZ2') * dfz + g('QBZ3') * dfz * dfz) * (1 + g('QBZ4') * gs + g('QBZ5') * Math.abs(gs)) * L('LKY') / L('LMUY'), Ct = g('QCZ1');
    const Dt = Fz * (R0 / Fz0) * (g('QDZ1') + g('QDZ2') * dfz) * (1 - g('PPZ1') * dpi) * (1 + g('QDZ3') * Math.abs(gs) + g('QDZ4') * gs * gs) * L('LTR');
    const Et = Math.min(1, (g('QEZ1') + g('QEZ2') * dfz + g('QEZ3') * dfz * dfz) * (1 + (g('QEZ4') + g('QEZ5') * gs) * (2 / Math.PI) * Math.atan(Bt * Ct * at)));
    const u = Bt * at, t = Dt * Math.cos(Ct * Math.atan(u - Et * (u - Math.atan(u)))) * ca;
    const SHf = Y.SHy + Y.SVy / (Y.K || 1), ar = a + SHf, Br = g('QBZ9') * L('LKY') / L('LMUY') + g('QBZ10') * Y.By * Y.Cy;
    const Dr = Fz * R0 * ((g('QDZ6') + g('QDZ7') * dfz) * L('LRES') + ((g('QDZ8') + g('QDZ9') * dfz) * (1 + g('PPZ2') * dpi) + (g('QDZ10') + g('QDZ11') * dfz) * Math.abs(gs)) * gs * L('LKZC')) * ca;
    const Mzr = Dr * Math.cos(Math.atan(Br * ar)) * ca;
    return { Mz: -t * Y0.Fy + Mzr, t, Mzr };
  }
  // rolling resistance moment at speed V (m/s), load, pressure (no Fx, no camber)
  function My(Fz, V, p = p0) { return Fz0 * R0 * (g('QSY1') + g('QSY3') * Math.abs(V / V0) + g('QSY4') * Math.pow(V / V0, 4)) * Math.pow(Fz / Fz0, g('QSY7') || 1) * Math.pow(p / p0, g('QSY8')) * L('LMY'); }
  // load at a deflection rho (m), standing or turning at Omega (rad/s), at pressure p
  const Cz = g('VERTICAL_STIFFNESS'), QFZ2 = g('Q_FZ2'), QFZ1 = g('Q_FZ1') || Math.sqrt(Math.pow(Cz * R0 / Fz0, 2) - 4 * QFZ2);
  function Fz(rho, p = p0, Om = 0) { const x = Math.max(0, rho) / R0; return (1 + g('Q_V2') * Math.abs(Om) * R0 / V0) * (QFZ1 * x + QFZ2 * x * x) * (1 + g('PFZ1') * dP(p)) * Fz0; }
  function defl(F, p = p0, Om = 0) { let lo = 0, hi = 0.2; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Fz(m, p, Om) < F) lo = m; else hi = m; } return (lo + hi) / 2; }
  // contact patch: half length a and half width b at a load (MF-Swift: from Fz / (Cz R0))
  function patch(F) { const x = F / (Cz * R0), W = g('WIDTH'); return { a: R0 * (g('Q_RA2') * x + g('Q_RA1') * Math.sqrt(x)), b: W * (g('Q_RB2') * x + g('Q_RB1') * Math.cbrt(x)) }; }
  // standing stiffnesses at a load and pressure (MF-Swift 6.2: deflection and pressure dependency)
  function cxy(F, p = p0) { const dfz = dF(F), dpi = dP(p); return { cx: g('LONGITUDINAL_STIFFNESS') * (1 + g('PCFX1') * dfz + g('PCFX2') * dfz * dfz) * (1 + g('PCFX3') * dpi), cy: g('LATERAL_STIFFNESS') * (1 + g('PCFY1') * dfz + g('PCFY2') * dfz * dfz) * (1 + g('PCFY3') * dpi) }; }
  // effective rolling radius at a load (free rolling, at V0)
  function Re(F, Om) { const rho = defl(F, p0, Om), rhoF = rho * Cz / Fz0, ROm = R0 * (g('Q_RE0') + g('Q_V1') * Math.pow(R0 * Om / V0, 2)); return ROm - (Fz0 / Cz) * (g('DREFF') * Math.atan(g('BREFF') * rhoF) + g('FREFF') * rhoF); }
  return { P, R0, Fz0, p0, V0, Fx0, Fy0, Kya, Kyg0, Mz0, My, Fz, defl, patch, cxy, Re, QFZ1 };
}
module.exports = { readTir, make };
