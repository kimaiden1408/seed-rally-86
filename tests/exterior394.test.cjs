'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>=0&&j>i,start);
  return html.slice(i,j);
}
const {boundary,clip,flip}=Function(section('function lensBoundary394(','// the lamps\' light')+
  section('function paneSeam390(','function ckBandFaces(')+
  'return {boundary:lensBoundary394,clip:clipConvex,flip:paneSeam390};')();
const cross=([x,y],[a,b],[u,v])=>(a-x)*(v-y)-(b-y)*(u-x);
const area=p=>p.reduce((s,q,i)=>s+cross([0,0],q,p[(i+1)%p.length]),0)/2;
test('Lamp cells retain distinct edges and remove duplicate endpoints in either winding',()=>{
  const box=[[-1,-1],[1,-1],[1,1],[-1,1]];
  const ray=[[-1,0],[0,1],[1,0],[0,-1]];
  for(const s of [box,box.slice().reverse()]){
    assert.equal(boundary(s),s);
    for(const k of [ray,ray.slice().reverse()]){
      const raw=clip(s,k),p=boundary(raw);
      assert.equal(p.length,4);
      assert.equal(area(p),area(raw));
      assert.equal(Math.abs(area(p)),2);
    }
  }
  assert.deepEqual(boundary([[0,0],[0,0],[.001,.01],[.001,.01],[.001,.02],[0,0]]),[[0,0],[.001,.01],[.001,.02]]);
  assert.equal(boundary([[1,0],[1,0],[1,0]]).length,0);
});
test('Barque · the footprint of the stop bulb and the running bulb partition the lower strip under one UV chart',()=>{
  const body=section('function baParts194(','function baRim194(');
  const src=section('for (const s of segs) if (!s.round','const shown = segs.filter');
  const resolve=Function('segs','clipConvex',src);
  const facet=Function('unit','s','clipConvex',body.slice(body.indexOf('unit.facets=unit.cells.map'),body.indexOf('poly(lens(7,-20)'))+'return unit.facets;');
  for(const sd of [-1,1]){
    const l={p:[.7045*sd,.7575,-2.4334],poly:[[-.0885,-.1185],[.0885,-.1185],[.0885,.1185],[-.0885,.1185]],
      cells:[['tred','tail',0,.506,0,.44],['tred','stop',.506,1,0,.44]]};
    const segs=facet(l,sd,clip).map(({poly,uv:[a,b,c,d]})=>({l,poly,x0:a+l.p[0],x1:b+l.p[0],y0:c+l.p[1],y1:d+l.p[1]}));
    resolve(segs,clip);
    const [u,v]=segs.map(s=>s.poly);
    assert.equal(segs[0].x0,segs[1].x0);
    assert.ok(Math.abs(area(clip(u,v)))<1e-12);
    assert.ok(Math.abs(Math.abs(area(u)+area(v))-.177*.237*.44)<1e-12);
    assert.ok(area(u)*area(v)>0);
  }
});
test('Palanquin · the window rim keeps its edge positions with a well-conditioned internal diagonal',()=>{
  const p=[[-.008684976,1.293525338],[.005,1.246975],[-.321,1.251572609],[-.029432332,1.290739655]];
  const q=p.map(v=>v.slice()),t=[[0,1,2],[3,0,2]];
  const size=()=>t.map(f=>cross(...f.map(i=>p[i])));
  const before=size();
  assert.ok(Math.abs(before[1])<.000001);
  assert.equal(flip(p,t,.000005),true);
  assert.deepEqual(p,q);
  const after=size();
  assert.ok(after.every(x=>x*before[0]>0&&Math.abs(x)>.0001));
  assert.ok(Math.abs(after[0]+after[1]-before[0]-before[1])<1e-12);
  assert.equal(flip(p,t,.000005),false);
});
