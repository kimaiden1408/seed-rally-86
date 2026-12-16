'use strict';
// Compare a full or class-only tools/models.cjs report with the Build 112 stock meshes.
const baseline = require('../src/round112/fleet.json');
const fs = require('node:fs');

function compare(rows, mode) {
  if (!['high','low','night'].includes(mode)) throw Error('Choose high, low (Very Low), or night');
  if (!Array.isArray(rows) || !rows.length) throw Error('Empty car report');
  const seen = new Set();
  return rows.map(q => {
    const car = baseline.find(s => s.id === q.id);
    if (!car || seen.has(q.id)) throw Error('Unknown or repeated car '+q.id);
    seen.add(q.id);
    const ref = car[mode];
    const current = {
      exterior:q.exterior, authored:q.authored, triangles:q.render.triangles,
      calls:q.render.calls, geometryBytes:q.render.geometryBytes,
      creaseBytes:q.render.creaseBytes, boundaryEdges:q.shell.boundaryEdges
    };
    const changes = {id:q.id};
    for (const [field,value] of Object.entries(current)) {
      if (!Number.isInteger(value) || value<0) throw Error(q.id+' invalid '+field);
      changes[field] = value-ref[field];
    }
    return changes;
  });
}
module.exports=compare;

if (require.main===module) {
  const [mode,report]=process.argv.slice(2);
  if (!report) throw Error('Usage: node tools/compare-models.cjs high|low|night report.json');
  const changes=compare(JSON.parse(fs.readFileSync(report,'utf8')),mode);
  console.log('Change from Build 112. Positive values indicate increases.');
  console.table(changes);
}
