const out = [], seen = new Map(); const box = new THREE.Box3();
stageGroup.traverse(o => { if (!o.isMesh && !o.isInstancedMesh) return; const g = o.geometry; if (!g) return; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, hgt = b.max.y - b.min.y;
  const key = (o.isInstancedMesh ? 'I:' : 'M:') + (o.material && o.material.type) + ' ud=' + JSON.stringify(o.userData || {}).slice(0, 40) + ' attrs=' + Object.keys(g.attributes).join('/') + ' vis=' + o.visible + ' parent=' + (o.parent === stageGroup ? 'stage' : (o.parent && o.parent.type));
  const e = seen.get(key) || { n: 0, tris: 0, maxH: 0 }; e.n++; e.tris += (g.index ? g.index.count : g.attributes.position.count) / 3; e.maxH = Math.max(e.maxH, hgt); seen.set(key, e); });
for (const [k, e] of seen) out.push(e.n + ' x ' + k + ' tris=' + Math.round(e.tris) + ' maxH=' + Math.round(e.maxH));
out.sort(); return out.join('\n');
