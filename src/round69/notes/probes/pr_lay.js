// the road's layers summed, and the tyre the crews' setup picks, with the round's switches each way
window.PROBE69 = async (T0, arg, id) => { const txt = await (await fetch('real/' + (id === 'nring_24h' ? 'n24h' : id === 'nring_gp' ? 'gp' : id) + '.json')).text(); const out = {};
  for (const [dirt, rail] of [[true, true], [false, true], [true, false], [false, false]]) { RW69.dirt = dirt; RW69.cutRail = rail; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: T.surface, air: T.air != null ? T.air : 15, wet: T.wet || 0, lay: T.lay ? T.lay.sum : null, safari: false };
    const S = setupSpec(base, setupRec(base, env), env); out[dirt + '/' + rail] = { sum: Object.fromEntries(Object.entries(T.lay.sum).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(4) : v])), tyre: tyreFor(env, S), rec: JSON.stringify(setupRec(base, env)).slice(0, 300) }; }
  RW69.dirt = true; RW69.cutRail = true; return out; };
