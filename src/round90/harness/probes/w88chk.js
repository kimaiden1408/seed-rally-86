for (let k = 0; k < 240; k++) { if (typeof W86 === 'object' && W86.tick) W86.tick && 0; await new Promise(r => setTimeout(r, 50)); }
const M = typeof W88P === 'object' ? W88P.mos : null; let n = 0, tex = 0, sz = null; if (M) for (const [k, v] of M) { n++; if (v.mat && v.mat.map && v.mat.map.image) { tex++; sz = sz || [v.mat.map.image.width, v.mat.map.image.height]; } }
return { bundles: n, loaded: tex, size: sz };
