const out = []; const walk = (o, d) => { if (d > 3) return; const n = o.children ? o.children.length : 0; let tris = 0; if (o.geometry && o.geometry.index) tris = o.geometry.index.count / 3; else if (o.geometry && o.geometry.attributes && o.geometry.attributes.position) tris = o.geometry.attributes.position.count / 3;
  out.push('  '.repeat(d) + (o.type || '?') + ' name=' + (o.name || '') + ' ud=' + JSON.stringify(o.userData || {}).slice(0, 60) + ' kids=' + n + ' tris=' + Math.round(tris) + (o.material && o.material.name ? ' mat=' + o.material.name : ''));
  if (d < 2) for (const c of o.children || []) walk(c, d + 1); };
walk(stageGroup, 0); return out.slice(0, 160).join('\n');
