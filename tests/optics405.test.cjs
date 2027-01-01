'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function section(a,b){
  const i=src.indexOf(a),j=src.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return src.slice(i,j);
}

const models=[
  section('const FABIA134 =','function halvikWing134('),
  section('const C4_135 =','function caspenHatch135('),
  section('const ACCENT135 =','function pellamWing135(')
].join('\n');
const {cars,lens,segments,groups,K,at}=new Function([
  section('function clipConvex(', 'const LAMP_K ='),
  section('function f2BendAt(', 'function f2BendShift('),
  section('function f2Offset(', 'function f2LensAxes('),
  section('function f2Cells(', 'function f2HalfAt('),
  section('const VIREO129 =', 'function wrcStrip130('),
  section('const LAMP_KIND =','\n'),
  section('const TURN_WINDOWS380=','function circuitMap379('),
  section('function lampSegments(', 'function lensBoundary394('),
  section('function lamp37Faces(', 'const lamp37Big ='),
  models,
  'return {cars:[FABIA134,C4_135,ACCENT135],lens:wrcLens130,segments:lampSegments,groups:signalCells380,K:LAMP_KIND,at:f2BendAt}'
].join('\n'))();

function units(i,rear){
  const lamps=[],noop=()=>{},mir=fn=>{fn(-1);fn(1)};
  lens({axles:[[1.1],[-1.4]],mir,headF:[],occupyF:noop,occupyR:noop,
    body:{begin:noop,end:noop,tri:noop,quad:noop},
    addLamp:(kind,p,n,r,w,h,opts)=>lamps.push({kind,p,n,r,w,h,...opts})},rear,cars[i]);
  const pieces=segments(lamps);
  groups({num380:30+i},pieces);
  return lamps.map(l=>pieces.filter(t=>t.l===l));
}
function contains(poly,[x,y]){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[i],[c,d]=poly[j];
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
  }
  return inside;
}

test('All lens tiles keep complete filtering gutters in both halves of both atlases',()=>{
  const layout=new Function('lamp37Big','cnv',section('const LENS_U =','\n')+
    section('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();');
  for(const big of [false,true]){
    const {cells,Gp,W,half}=layout(()=>big,()=>[]);
    assert.equal(W,big?2048:1024);
    assert.equal(half,W/2);
    assert.ok(Object.keys(cells).length>=71);
    for(const model of cars)for(const t of [model.head,model.tail]){
      for(const [key]of t.chambers405)assert.ok(cells[key]?.w>=32,key);
    }
    for(const [key,a] of Object.entries(cells)){
      assert.ok([a.x,a.y,a.w,a.h].every(Number.isInteger),key);
      assert.ok(a.x>=Gp&&a.y>=Gp&&a.x+a.w+Gp<=W&&a.y+a.h+Gp<=half,key);
      for(const [other,b]of Object.entries(cells))if(other>key){
        assert.ok(a.x+a.w+2*Gp<=b.x||b.x+b.w+2*Gp<=a.x||
          a.y+a.h+2*Gp<=b.y||b.y+b.h+2*Gp<=a.y,key+' overlaps '+other);
      }
    }
  }
});

test('The three front assemblies use the fitted, mirrored focus of each reflector',()=>{
  for(let i=0;i<3;i++){
    const positions=[];
    for(const side of units(i,false)){
      const samples=[];
      for(const p of side){
        const {l,optic,bulb,poly}=p;
        const [name,u,v,b,t,x,y]=cars[i].head.chambers405.find(([k])=>k===optic);
        assert.equal(name,optic);
        const from=(a,start)=>Math.round(Math.abs(a+start)*1000);
        assert.deepEqual([p.x0,p.x1,p.y0,p.y1].map(z=>Math.round(1000*Math.abs(z))),[u,v,b,t]);
        if(!bulb){assert.equal(optic,'plPress');continue}
        assert.ok(contains(poly,bulb),optic);
        assert.deepEqual([from(bulb[0],l.p[0]),from(bulb[1],l.p[1])],[x,y]);
        samples.push([x,y,Math.round(at(l.bend,bulb[0],bulb[1])*1e6)]);
      }
      positions.push(samples);
    }
    assert.deepEqual(positions[0],positions[1]);
    assert.equal(positions[0].length,i===2?2:3);
  }
});

test('Separate main reflectors stay live while the silver pressing beside the round bowl stays dark',()=>{
  for(let i=0;i<3;i++)for(const [side,parts]of units(i,false).entries()){
    const [a,b,c]=parts;
    assert.equal(a.g,i===2?K.none:K.main);
    assert.equal(b.g,K.head);
    assert.equal(c.g,side?K.turnL:K.turnR);
    if(i===2){
      assert.equal(a.bulb,false);
      assert.equal(b.optic,'plRound');
      assert.equal(b.cell,'caH4');
    }
  }
});

test('Rear facets share one continuous cover with distinct bulb owners in the correct aperture',()=>{
  for(let i=0;i<3;i++)for(const [side,parts]of units(i,true).entries()){
    const chart=p=>[p.optic,p.x0,p.x1,p.y0,p.y1];
    for(const p of parts)assert.deepEqual(chart(p),chart(parts[0]));
    for(const k of [K.rev,side?K.turnL:K.turnR,K.tail]){
      const faces=parts.filter(q=>q.g===k),bulbs=faces.filter(q=>q.bulb);
      assert.equal(bulbs.length,k===K.tail&&i!==1?2:1);
      for(const p of bulbs)assert.ok(faces.some(q=>contains(q.poly,p.bulb)),i+' '+k);
    }
  }
});

test('Caspen hatch stop stays on the brake circuit even with a clipped, positive-height polygon',()=>{
  const l={kind:'tail',p:[0,.899,-2.14148],n:[0,0,-1],w:.239,h:.021,
    cells:[['tred','stop',0,1,0,1]],poly:[[-.115,-.008],[.116,-.01],[.117,.009],[-.114,.01]]};
  const s=segments([l]);s[0].poly=l.poly;
  groups({num380:31},s);
  assert.equal(s.length,1);
  assert.equal(s[0].cell,'tred');
  assert.equal(s[0].g,K.stop);
  assert.notEqual(s[0].bulb,false);
});
