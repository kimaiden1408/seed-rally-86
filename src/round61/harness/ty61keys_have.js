// which of the round 61 strings the page's tables already know, per language
const L = require('./lib46'), fs = require('fs');
(async () => {
  const K = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  const H = await L.open(process.argv[2], { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof I18N_DATA !== 'undefined' && I18N_DATA.ko && typeof I18N !== 'undefined', { timeout: 180000 });
  const R = await H.page.evaluate(K => { const out = {}; for (const l of ['ko', 'ja', 'zh', 'es', 'fr', 'de']) { const D = I18N_DATA[l]; out[l] = {}; for (const k of K.keys.concat(K.pats)) if (D[k]) out[l][k] = D[k]; }
    const tod = {}; for (const k in I18N_DATA.ko) if (/today|Today/.test(k) && k.length < 40) tod[k] = I18N_DATA.ko[k]; out.today = tod; return out; }, K);
  fs.writeFileSync(process.argv[4], JSON.stringify(R, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
