// Run in an initialized Seed Rally 86 page. Inspect the undeformed source
// triangles so the result is independent of camera and road visibility masks.
// Returns one row per opening. All lengths in the check are millimetres.
(() => {
  const spec = carById('dunlin_16t');
  const front = carSetup(spec).a;
  const previousLevel = Gfx.level;
  const results = [];
  const mix = (a,b,k) => a.map((x,i) => x+(b[i]-x)*k);

  // Clip a convex polygon to axis >= limit (or <= limit for sign = -1).
  function clip(poly,axis,limit,sign=1) {
    const out = [];
    for (let i=0; i<poly.length; i++) {
      const a=poly.at(i-1), b=poly[i];
      const u=(a[axis]-limit)*sign, v=(b[axis]-limit)*sign;
      if ((u<0)!==(v<0)) out.push(mix(a,b,u/(u-v)));
      if (v>=0) out.push(b);
    }
    return out;
  }

  function inspect(model,axle,side) {
    const centre = 1000*(front-axle*spec.wb);
    const stations = duArch159[axle];
    let crossings = 0;
    for (const name of ['Body','Trim','Interior','Glass']) {
      const geometry = model.root.getObjectByName(name+'Mesh').geometry;
      const positions = geometry.attributes.position.array;
      const wheel = new Uint8Array(positions.length/9);
      for (const part of geometry.userData.gb.parts) {
        if (part.group==='wheel' || part.tag==='wheel' || part.kind==='wheel') {
          wheel.fill(1,part.start,part.end);
        }
      }
      for (let i=0; i<positions.length; i+=9) {
        if (wheel[i/9]) continue;
        const tri = [];
        for (let k=i; k<i+9; k+=3) {
          tri.push([side*1000*positions[k],1000*positions[k+1],centre-1000*positions[k+2]]);
        }
        // Only test the region outboard of the fixed liner. Leave 0.01 mm
        // on the two vertical jambs for the original float32 coordinates.
        const outer = clip(tri,0,648);
        if (!outer.length) continue;
        const opening = clip(clip(outer,2,stations[0][0]+.01),2,stations.at(-1)[0]-.01,-1);
        if (!opening.length) continue;
        // Within one arch segment the signed height is linear. Checking all
        // clipped vertices catches edges even if the triangle's corners miss.
        for (let j=1; j<stations.length; j++) {
          const [u,h]=stations[j-1], [v,k]=stations[j];
          const band=clip(clip(opening,2,u),2,v,-1);
          if (band.some(([,y,z]) => h+(k-h)*(z-u)/(v-u)-y > .05)) {
            crossings++;
            break;
          }
        }
      }
    }
    return crossings;
  }

  try {
    for (const quality of ['high','vlow']) {
      Gfx.level=quality;
      for (const tyre of ['tS','gS','sn','tWi']) {
        const wheelShape=tyreWheelFor(spec,tyre).sh[0];
        const model=factoryFor(spec.id).buildRig(spec.id,{ghost:false,night:false,wheelShape});
        try {
          for (const axle of [0,1]) for (const side of [1,-1]) {
            results.push({quality,tyre,axle:axle?'rear':'front',side:side>0?'left':'right',
              crossings:inspect(model,axle,side)});
          }
        } finally {
          dropCarMesh(model);
        }
      }
    }
  } finally {
    Gfx.level=previousLevel;
  }
  console.table(results);
  if (results.some(row=>row.crossings)) throw Error('Dunlin mesh enters a wheel opening');
  return results;
})()
