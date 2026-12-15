// (round 92: the land's model of the start's square, coarse: its surface model and the ground made of it)
const t = EARTH.tileAt(0, 0), [MX, MY] = EARTH.w2m(0, 0), S = e89Tsz(14), tx = Math.floor((MX + E89.HALF) / S), ty = Math.floor((E89.HALF - MY) / S);
const m = await new Promise(res => EARTH.send({ k: 'rawGrid', x: tx, y: ty, n: window._n || 160 }, res));
return JSON.stringify({ tx, ty, m });
