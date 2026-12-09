// Round 84: the hold leak84 cannot see. As leak84 (open A, keep weak references to its stage, open the others), and when
// A's stage is still alive after collecting garbage: every function the page can reach (and every event listener on the
// window, the document and the page's elements) is asked, through the DevTools protocol, for the variables its closures
// keep; those become further roots and the walk is repeated from them, so a stage kept by a closure shows with the
// closure's function as the start of its path.
// usage: CARGS="--js-flags=--expose-gc" node harness/leak84c.js PAGE A,B,...
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const WALK = `(roots, targets, collect) => {
  const found = [], seen = new Set([window.__lk, window.__scopeRoots, window.__fns, window.__evt]); let visited = 0;
  const Q = roots.map(([n, v]) => [v, n]); for (const [v, n] of Q) { if (targets.has(v)) found.push(targets.get(v) + ' <= ' + n); seen.add(v); }
  let qh = 0; while (qh < Q.length && visited < 6e6 && found.length < 16) {
    const [o, path] = Q[qh]; Q[qh++] = null; visited++;
    if (typeof o === 'function' && collect && !window.__done.has(o)) { window.__done.add(o); window.__fns.push([path, o]); }
    if (collect && typeof EventTarget !== 'undefined' && o instanceof EventTarget && !(typeof Node !== 'undefined' && o instanceof Node) && o !== window) { window.__evt.push([path, o]);
      for (const h of ['onended', 'onaudioprocess', 'onload', 'onerror', 'onmessage', 'onstatechange', 'oncomplete', 'onprocessorerror', 'onopen', 'onclose', 'onchange', 'onloadend', 'onprogress', 'ontimeout', 'onreadystatechange', 'onsuccess', 'onupgradeneeded', 'oncancel']) { try { const f = o[h]; if (typeof f === 'function' && !window.__done.has(f)) { window.__done.add(f); window.__fns.push([path + '.' + h, f]); } } catch (e) {} } }
    const kids = [];
    try {
      if (o instanceof Map) { let i = 0; for (const [k, v] of o) { kids.push(['<k' + i + '>', k], ['<v' + i + '>', v]); i++; } }
      else if (o instanceof Set) { let i = 0; for (const v of o) kids.push(['<s' + (i++) + '>', v]); }
      if (ArrayBuffer.isView(o) || o instanceof ArrayBuffer) continue;
      for (const k of [...Object.getOwnPropertyNames(o), ...Object.getOwnPropertySymbols(o)]) { if (k === '__lk' || k === '__scopeRoots' || k === '__fns' || k === '__evt' || k === '__done') continue; let v; try { const ds = Object.getOwnPropertyDescriptor(o, k); if (!ds || !('value' in ds)) continue; v = ds.value; } catch (e) { continue; } kids.push([k, v]); }
    } catch (e) { continue; }
    for (const [k, v] of kids) {
      if (!v || (typeof v !== 'object' && typeof v !== 'function')) continue;
      let np = path + '.' + String(k); if (np.length > 500) np = np.slice(0, 200) + ' ... ' + np.slice(-280);
      if (targets.has(v)) found.push(targets.get(v) + ' <= ' + np);
      if (seen.has(v)) continue; seen.add(v); Q.push([v, np]);
    }
  }
  return { visited, found };
}`;
(async () => {
  const [PAGE, IDS] = process.argv.slice(2);
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true }), page = H.page;
  page.on('error', e => { console.log('PAGE CRASH', String(e)); process.exit(2); });
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(1500);
  await page.evaluate(() => Rally.setMode('real'));
  const load = id => page.evaluate(async id => { const p = RW_PRESETS.find(q => q.id === id); await RealUI.preset(p);
    for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(r => setTimeout(r, 100)); await new Promise(r => setTimeout(r, 1200)); return G.T.real.preset; }, id);
  const ids = IDS.split(',');
  console.log('loaded', await load(ids[0]));
  await page.evaluate(() => { window.__lk = { T: new WeakRef(G.T), K: new WeakRef(G.T.real) }; });
  for (const id of ids.slice(1)) console.log('loaded', await load(id));
  const cdp = await page.target().createCDPSession();
  const names = (await cdp.send('Runtime.globalLexicalScopeNames')).names;
  const alive = await page.evaluate(async () => { gc(); await new Promise(r => setTimeout(r, 300)); gc(); return { T: !!window.__lk.T.deref(), K: !!window.__lk.K.deref() }; });
  console.log('alive', JSON.stringify(alive)); if (!alive.T && !alive.K) { await H.close(); process.exit(0); }
  // 1: the walk from the globals, keeping every function met on the way
  const r1 = await page.evaluate(`(() => { window.__fns = []; window.__scopeRoots = []; window.__evt = []; window.__done = new WeakSet();
    const roots = [['window', window]]; for (const n of ${JSON.stringify(names)}) { try { const v = (0, eval)(n); if (v && (typeof v === 'object' || typeof v === 'function')) roots.push([n, v]); } catch (e) {} }
    const targets = new Map(); for (const k in window.__lk) { const o = window.__lk[k].deref(); if (o) targets.set(o, k); }
    const r = (${WALK})(roots, targets, true);
    for (const el of [window, document, ...document.querySelectorAll('*')]) { for (const k in el) { if (!k.startsWith('on')) continue; try { const f = el[k]; if (typeof f === 'function') window.__fns.push(['handler ' + k + ' on ' + (el.id || el.tagName || String(el)).slice(0, 40), f]); } catch (e) {} } }
    r.fns = window.__fns.length; return r; })()`);
  console.log('walk 1', r1.visited, 'objects', r1.fns, 'functions', JSON.stringify(r1.found));
  // event listeners: window, document, every element
  await cdp.send('DOM.enable').catch(() => {}); await cdp.send('DOMDebugger.enable').catch(() => {});
  const { result: listRoot } = await cdp.send('Runtime.evaluate', { expression: '[window, document, ...document.querySelectorAll("*")]' });
  const { result: nEl } = await cdp.send('Runtime.evaluate', { expression: '[window, document, ...document.querySelectorAll("*")].length' });
  let nL = 0;
  for (let i = 0; i < nEl.value; i++) {
    const { result: el } = await cdp.send('Runtime.callFunctionOn', { functionDeclaration: 'function(i){ return this[i]; }', objectId: listRoot.objectId, arguments: [{ value: i }] });
    if (!el.objectId) continue;
    let ls; try { ls = (await cdp.send('DOMDebugger.getEventListeners', { objectId: el.objectId })).listeners; } catch (e) { if (i < 2) console.log('listener err', String(e).slice(0, 200)); continue; }
    for (const l of ls) { if (!l.handler || !l.handler.objectId) continue; nL++;
      await cdp.send('Runtime.callFunctionOn', { functionDeclaration: 'function(d){ window.__fns.push([d, this]); }', objectId: l.handler.objectId, arguments: [{ value: 'listener ' + l.type + ' on ' + (el.description || '?').slice(0, 60) }] }); }
  }
  console.log('listeners', nL);
  // 2: each function's closures, the scope itself (as the inspector makes it: its variables as properties) a root
  const threeScript = await (async () => { const { result: f } = await cdp.send('Runtime.evaluate', { expression: 'THREE.Mesh' }); const pr = await cdp.send('Runtime.getProperties', { objectId: f.objectId, ownProperties: true }); const l = (pr.internalProperties || []).find(p => p.name === '[[FunctionLocation]]'); return l && l.value && l.value.value ? l.value.value.scriptId : null; })();
  let nS = 0, nT = 0, fnArr, nF;
  const one = async i => {
    const { result: fn } = await cdp.send('Runtime.callFunctionOn', { functionDeclaration: 'function(i){ return this[i][1]; }', objectId: fnArr.objectId, arguments: [{ value: i }] });
    if (!fn.objectId) return;
    const pr = await cdp.send('Runtime.getProperties', { objectId: fn.objectId, ownProperties: true });
    const loc = (pr.internalProperties || []).find(p => p.name === '[[FunctionLocation]]'), sc = (pr.internalProperties || []).find(p => p.name === '[[Scopes]]');
    if (loc && loc.value && loc.value.value && loc.value.value.scriptId === threeScript) { nT++; return; }
    if (!sc || !sc.value || !sc.value.objectId) return;
    const scopes = (await cdp.send('Runtime.getProperties', { objectId: sc.value.objectId, ownProperties: true })).result;
    for (const x of scopes) { if (!x.value || !x.value.objectId) continue; const d = x.value.description || ''; if (!/^(Closure|Block|Catch|With|Local)/.test(d)) continue; nS++;
      await cdp.send('Runtime.callFunctionOn', { functionDeclaration: 'function(i, d){ window.__scopeRoots.push(["{fn " + window.__fns[i][0].slice(-140) + " | " + d + "}", this]); }', objectId: x.value.objectId, arguments: [{ value: i }, { value: d }] }); }
  };
  for (let round = 1; round <= 4; round++) {
    fnArr = (await cdp.send('Runtime.evaluate', { expression: 'window.__fns' })).result; nF = (await cdp.send('Runtime.evaluate', { expression: 'window.__fns.length' })).result.value;
    await page.evaluate(() => { window.__scopeRoots = []; });
    const evN = (await cdp.send('Runtime.evaluate', { expression: 'window.__evt.length' })).result.value, evArr = (await cdp.send('Runtime.evaluate', { expression: 'window.__evt' })).result; let nLs = 0;
    for (let e = 0; e < evN; e++) { const { result: et } = await cdp.send('Runtime.callFunctionOn', { functionDeclaration: 'function(i){ return this[i][1]; }', objectId: evArr.objectId, arguments: [{ value: e }] });
      let ls = []; try { ls = (await cdp.send('DOMDebugger.getEventListeners', { objectId: et.objectId })).listeners; } catch (x) {}
      for (const l of ls) { if (!l.handler || !l.handler.objectId) continue; nLs++; await cdp.send('Runtime.callFunctionOn', { functionDeclaration: 'function(i, t){ if (!window.__done.has(this)) { window.__done.add(this); window.__fns.push([window.__evt[i][0] + " listener " + t, this]); } }', objectId: l.handler.objectId, arguments: [{ value: e }, { value: l.type }] }); } }
    await page.evaluate(() => { window.__evt = []; });
    nF = (await cdp.send('Runtime.evaluate', { expression: 'window.__fns.length' })).result.value; fnArr = (await cdp.send('Runtime.evaluate', { expression: 'window.__fns' })).result;
    console.log('round', round, 'functions', nF, 'event targets', evN, 'their listeners', nLs);
    for (let i = 0; i < nF; i += 64) { await Promise.all(Array.from({ length: Math.min(64, nF - i) }, (_, k) => one(i + k).catch(() => {}))); if (i % 2048 === 0) console.log('functions', i, '/', nF, 'scopes', nS, 'three', nT); }
    console.log('scopes', nS, 'three.js functions skipped', nT);
    const r2 = await page.evaluate(`(() => { const targets = new Map(); for (const k in window.__lk) { const o = window.__lk[k].deref(); if (o) targets.set(o, k); }
      const roots = window.__scopeRoots.slice(); window.__fns = []; return (${WALK})(roots, targets, true); })()`);
    console.log('walk', round + 1, r2.visited, 'new functions', (await cdp.send('Runtime.evaluate', { expression: 'window.__fns.length' })).result.value, JSON.stringify(r2.found, null, 1));
    if (r2.found.length) break;
  }

  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
