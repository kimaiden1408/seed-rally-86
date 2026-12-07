// Round 76: every car's body description (r76Body) as the game makes it
const { open } = require('./lib'); (async () => { const H = await open(process.argv[2]); await new Promise(r => setTimeout(r, 3000));
  const out = await H.page.evaluate(() => CARS.map(S => { try { const b = r76Body(S); return Object.assign({ id: S.id, cls: S.cls }, b); } catch (e) { return { id: S.id, err: String(e) }; } }));
  for (const o of out) console.log(JSON.stringify(o)); console.log('errors', H.errors.slice(0, 3)); await H.close(); })();
