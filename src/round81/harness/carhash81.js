// Round 81: every car's set-up as the game builds it (setupSpec on gravel and on tarmac, and carSetup), hashed, so a
// sound-only round can be checked to leave every car exactly as it was. node harness/carhash81.js PAGE
const { open } = require('./lib'), crypto = require('crypto');
(async () => { const H = await open(process.argv[2]); await new Promise(r => setTimeout(r, 3000));
  const out = await H.page.evaluate(() => { const R = v => typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v, J = o => JSON.stringify(o, (k, v) => typeof v === 'number' ? R(v) : (v && v.isObject3D ? undefined : v));
    const rows = []; for (const S0 of CARS) { const r = [S0.id]; for (const env of ['gravel', 'tarmac']) { try { const E0 = { surface: env }, S = setupSpec(S0, setupFor(S0, E0), E0), K = carSetup(S); r.push(J({ m: S.mass, k: K.sp, W: K.W })); } catch (e) { r.push('err ' + e.message); } } rows.push(r.join('|')); } return rows; });
  console.log('cars', out.length, crypto.createHash('sha256').update(out.join('\n')).digest('hex').slice(0, 12)); console.log('errors', JSON.stringify(H.errors.slice(0, 3))); await H.close(); })();
