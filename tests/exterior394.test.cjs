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
test('Barque · the two red cells tile the lower strip on one continuous chart, around both corners',()=>{
  const body=section('function baParts194(','function baRim194(');
  const collect=Function('s',[
    section('const xeMix165=', 'const xeArc165='),
    section('function quarterLamp408(', 'function glParts203('),
    section('function shareChart409(', 'function tray409('),
    `const lamps=[],f=xeLine165,mix=xeMix165,B={begin(){},quad(){},end(){}};
     const P=(x,y,u)=>[x/1000,(y+80)/1000,1.0096-u/1000];
     const lamp=(kind,q,dir,r,w,h,o)=>lamps.push({p:P(...q),...o});`,
    body.slice(body.indexOf('const X=[616,622,'),body.indexOf('rect(s*618,526')),
    'return unit;'
  ].join('\n'));
  const resolve=Function('segs','clipConvex',section('for (const s of segs) if (!s.round','const shown = segs.filter'));
  for(const s of [-1,1]){
    const l=collect(s),reds=l.facets.filter(({index})=>index<2);
    const segs=reds.map(({poly,uv:[a,b,c,d]})=>({l,poly,x0:a+l.p[0],x1:b+l.p[0],y0:c+l.p[1],y1:d+l.p[1]}));
    resolve(segs,clip);
    const [u,v]=segs.map(s=>s.poly);
    assert.deepEqual(reds[0].uv,reds[1].uv);
    assert.ok(Math.abs(area(clip(u,v)))<1e-12);
    assert.ok(Math.abs(Math.abs(area(u)+area(v))-.238*.105)<1e-12);
    assert.ok(area(u)*area(v)>0);
    assert.equal(l.cells[reds[0].index][1],'tail');
    assert.equal(l.cells[reds[1].index][1],'stop');
    assert.ok(Math.abs(l.facets.reduce((a,b)=>a+Math.abs(area(b.poly)),0)-.238*.237)<1e-12);
    // Measure the actual contour, including the short return. The grid
    // parameter used for the outer four columns exceeds their true width.
    const {us,vs,d,lateral,arc}=l.bend,j=vs.length>>1;
    const x=us.map((u,i)=>u+lateral.d[j][i]),z=d[j];
    let run=0;
    for(let i=1;i<us.length;i++){
      const step=Math.hypot(x[i]-x[i-1],z[i]-z[i-1]);
      assert.ok(step>.0001);
      assert.ok(Math.abs((arc.d[j][i]-arc.d[j][i-1])*s-step)<1e-10);
      run+=step;
    }
    assert.ok(Math.abs(z.at(-1)-z[0])>.04);
    assert.ok(run>.195&&run<.2);
    assert.equal(l.facets.filter(q=>q.index===3&&q.bulb!==false).length,1);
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
