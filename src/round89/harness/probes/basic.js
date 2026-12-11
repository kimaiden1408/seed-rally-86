// (a stage of the game's own after the round's hooks: it runs, the car on its road, nothing of the Earth's in the way)
const c = G.car; G.state = 'run'; G.cd = 0; for (let k = 0; k < 40; k++) await new Promise(r => setTimeout(r, 25));
const info = locate(T, c.x, c.z, c.hint), y = surfaceY(T, info, c.x, c.z, c.yb + 0.6);
return { stage: T.seed || T.label, real: !!T.real, earth: !!T.earth, earthOn: EARTH.on, state: G.state, lat: +info.lat.toFixed(2), onRoad: Math.abs(info.lat) < info.w / 2, carOverSurf: +((c.yb || 0) - y).toFixed(2), far: Math.round(camera.far), fog: Math.round(scene.fog.far), dome: Atmos.dome.scale.x };
