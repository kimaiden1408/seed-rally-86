const P = T.pts, N = P.length, c = T.cN, LP = colLP(T);
return JSON.stringify({ N, cN: c, LP, loop: T.loop, rwLoopM: T.rwLoopM, same: [P[10] === P[10 + c - 1], P[10] === P[10 + c], P[10] === P[10 + LP]], x: [P[10].x, P[10 + LP] && P[10 + LP].x, P[10 + c - 1] && P[10 + c - 1].x], keys: Object.keys(P[10]).join(',') });
