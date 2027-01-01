const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = require('node:fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function cut(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, start);
  return html.slice(a,b);
}
const {ckSink, mirrorDoor395, mirrorDoor396} = Function('CK74', 'baySides106',
  cut('const ckSub =', '// Euler rotation') +
  cut('function ckFace106(', "// A sink's triangles") +
  cut('function ckCyl(s,', 'function ckPrism(') +
  cut('const mirrorSeat395=', 'function mirror121(') +
  'return {ckSink,mirrorDoor395,mirrorDoor396};'
)({mirror:[.62,.66,.73]},(s,r,n)=>n);
const sub=(a,b)=>a.map((v,j)=>v-b[j]);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const key=v=>v.map(x=>Math.round(x*1e6)).join(',');
const read=(m,i)=>[0,3,6].map(o=>m.p.slice(i*9+o,i*9+o+3));

function component(m, part) {
  const edges=new Set(), tris=[], verts=new Set();
  let vol=0;
  for(let i=part.start;i<part.end;i++){
    const tri=read(m,i),[a,b,c]=tri;
    const normal=cross(sub(b,a),sub(c,a));
    assert.ok(dot(normal,normal)>1e-18,part.kind+' has a flat triangle');
    vol+=dot(a,normal);
    for(let k=0;k<3;k++){
      const u=key(tri[k]), v=key(tri[(k+1)%3]);
      assert.notEqual(u,v);
      assert.ok(!edges.has(u+'>'+v),part.kind+' double edge');
      edges.add(u+'>'+v);
      verts.add(u);
    }
    tris.push(tri);
  }
  for(const e of edges)assert.ok(edges.has(e.split('>').reverse().join('>')),part.kind+' open edge');
  assert.equal(verts.size-edges.size/2+tris.length,2,part.kind);
  assert.ok(vol>0,part.kind+' inside out');
  return tris;
}

// Test transverse segment crossings. Surface seating and minimum distances
// on the assembled, moving doors are measured separately in the round data.
function pierces(edge, face){
  const [a,b,c]=face,u=sub(b,a),v=sub(c,a),n=cross(u,v);
  for(let i=0;i<3;i++){
    const p=sub(edge[i],a),d=sub(edge[(i+1)%3],edge[i]);
    const den=dot(n,d);
    if(Math.abs(den)<1e-14)continue;
    const t=-dot(n,p)/den;
    if(t<0||t>1)continue;
    const w=cross(p,d),x=-dot(v,w)/den,y=dot(u,w)/den;
    if(x>=0&&y>=0&&x+y<=1)return true;
  }
  return false;
}
const intersects=(a,b)=>a.some(t=>b.some(u=>pierces(t,u)||pierces(u,t)));
function rig(num,sd){
  const sink=ckSink('BodyMesh');
  (num<18?mirrorDoor395:mirrorDoor396)(sink,sink,sd,1,num,{base:[.7,.7,.7],band:[.5,.6,.7],pin:[.9,0,0]});
  const parts=sink.parts.map(p=>({kind:p.kind,faces:component(sink,p)}));
  const head=parts.find(p=>p.kind==='mirror shell').faces;
  const foot=parts.find(p=>p.kind==='mirror foot').faces;
  const lens=[];
  for(let i=0;i<sink.p.length/9;i++)if(sink.c[9*i]===.62)lens.push(read(sink,i));
  assert.ok(lens.length>=12);
  let seated=intersects(head,foot);
  for(const p of parts){
    if(p.faces===head)continue;
    assert.ok(!intersects(lens,p.faces),p.kind+' crosses lens');
    if(p.faces===foot)continue;
    const a=intersects(head,p.faces),b=intersects(foot,p.faces);
    assert.ok(a||b,p.kind+' detached');
    if(num===15)assert.ok(a&&b,'both ends of each arm');
    seated||=a&&b;
  }
  assert.ok(seated);
  return parts.map(p=>[p.kind,p.faces.length,[...new Set(p.faces.flat().map(([x,y,z])=>key([sd*x,y,z])))].sort()]);
}
for(const n of [10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,27,28,29,32])test('Door mirror '+n+' on both sides has closed parts, free glass and a connected foot',()=>{
  const left=rig(n,1),right=rig(n,-1);
  assert.equal(left.filter(p=>p[0]==='mirror arm').length,n===15?2:0);
  assert.deepEqual(left,right);
});

test('Rhodon uses matching diagonals on each side of the curved mirror base',()=>{
  function panels(sd){
    const m=ckSink('BodyMesh');
    mirrorDoor396(m,m,sd,1,24,{base:[.7,.7,.7]});
    const foot=m.parts.find(p=>p.kind==='mirror foot');
    const tris=component(m,foot).map(face=>face.map(([x,y,z])=>[sd*x,y,z]));
    // The small connecting walls are planar. On the two bent faces,
    // each triangle must have an exact reflected counterpart.
    return tris.filter(t=>new Set(t.map(p=>key(p.slice(1)))).size===3)
      .map(t=>t.map(key).sort().join('|')).sort();
  }
  const left=panels(1);
  assert.equal(left.length,6);
  assert.deepEqual(left,panels(-1));
});
