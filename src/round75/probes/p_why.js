const K = rwPackIn(await rwGunzip(await (await fetch('real/' + arg + '.json')).arrayBuffer())), F = rwFrame(K.o[0], K.o[1]), why = { rough: 0, steepAcross: 0, noBench: 0, step: 0, under: 0, bridge: 0, noTile: 0, n: 0 };
const X = await r75Survey(F, K.r.x, K.r.z, K.ways, K.r.w, { z: 17, net: K.net, why }); return arg + ' ' + JSON.stringify(why) + ' read ' + (X && X.hs);
