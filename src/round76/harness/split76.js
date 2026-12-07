// Round 76: a scene rendered with only one group of the body's sources at a time (the rest silenced), for each group
// its level and octave bands
const { loadDef, render } = require('./chs76.js'), fs = require('fs');
const D = loadDef(process.argv[2]), sc0 = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')), sr = 48000;
const OCT = [63, 125, 250, 500, 1000, 2000, 4000, 8000];
function bands(L) { // octave bands by a crude FFT-free method: band-pass by differences of one-pole filters (enough to compare)
  const out = []; for (const c of OCT) { const lo = c / 1.414, hi = c * 1.414, a1 = 1 - Math.exp(-2 * Math.PI * hi / sr), a0 = 1 - Math.exp(-2 * Math.PI * lo / sr); let y1 = 0, y0 = 0, y1b = 0, y0b = 0, e = 0;
    for (let i = 0; i < L.length; i++) { y1 += (L[i] - y1) * a1; y1b += (y1 - y1b) * a1; y0 += (L[i] - y0) * a0; y0b += (y0 - y0b) * a0; const b = y1b - y0b; e += b * b; } out.push(10 * Math.log10(e / L.length + 1e-20)); } return out; }
const AIR0 = 'const o76=d.B76.ctl.bind(d.B76);d.B76.ctl=n=>{o76(n);d.B76.mirA=0;d.B76.whA=0;d.B76.scpA=0;d.B76.wTEA=0;d.B76.postA=0;d.B76.canA=0;d.B76.raspA=0;d.B76.grA=0;};';
const G = {
  all: '', 'air+whoosh': 'd.B76.R.forEach(R=>R.md.run=()=>false);d.B76.seam.md.run=()=>false;d.B76.C.forEach(C=>{for(const k of ["bush","rose","perch"])C[k].md.run=()=>false;for(const k of ["joint","dmp","spring"])C[k].run=()=>false;});',
  rattlers: AIR0 + 'd.B76.C.forEach(C=>{for(const k of ["bush","rose","perch"])C[k].md.run=()=>false;for(const k of ["joint","dmp","spring"])C[k].run=()=>false;});d.B76.seam.md.run=()=>false;',
  corners: AIR0 + 'd.B76.R.forEach(R=>R.md.run=()=>false);d.B76.seam.md.run=()=>false;',
  seam: AIR0 + 'd.B76.R.forEach(R=>R.md.run=()=>false);d.B76.C.forEach(C=>{for(const k of ["bush","rose","perch"])C[k].md.run=()=>false;for(const k of ["joint","dmp","spring"])C[k].run=()=>false;});',
};
const one = q => AIR0 + 'd.B76.R.forEach((R,i)=>{if(i!==' + q + ')R.md.run=()=>false});d.B76.C.forEach(C=>{for(const k of ["bush","rose","perch"])C[k].md.run=()=>false;for(const k of ["joint","dmp","spring"])C[k].run=()=>false;});d.B76.seam.md.run=()=>false;';
const names = ['plate', 'exh', 'shield', 'panelL', 'panelR', 'clip', 'spare', 'kit', 'loose']; names.forEach((n, i) => G['R:' + n] = one(i));
const cg = k => AIR0 + 'd.B76.R.forEach(R=>R.md.run=()=>false);d.B76.seam.md.run=()=>false;d.B76.C.forEach(C=>{for(const q of ["bush","rose","perch"])if(q!=="' + k + '")C[q].md.run=()=>false;for(const q of ["joint","dmp","spring"])if(q!=="' + k + '")C[q].run=()=>false;});';
for (const k of ['bush', 'rose', 'perch', 'joint', 'dmp', 'spring']) G['C:' + k] = cg(k);
for (const [g, js] of Object.entries(G)) { const sc = JSON.parse(JSON.stringify(sc0)); sc.events = (sc.events || []).concat(js ? [{ t: 0.0, js }] : []); const r = render(D, sc, sr); const L = r.L.subarray(Math.round(0.3 * sr));
  let e = 0; for (let i = 0; i < L.length; i++) e += L[i] * L[i]; const rms = 10 * Math.log10(e / L.length + 1e-20); console.log(g.padEnd(10), rms.toFixed(1).padStart(6), '|', bands(L).map(v => (v - rms).toFixed(1).padStart(6)).join('')); }
