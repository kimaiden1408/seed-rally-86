'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function block(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i+a.length);
  assert.ok(i>=0&&j>i,a);
  return html.slice(i,j);
}
// Exercise the shipped lamp builder without rendering or loading Three.
const {lens,shape,quintel,brenik,acrobat,katana,halvik,caspen,pellam,at,f2Cells}=new Function([
  block('const clamp = (x, a, b) =>', '\n'),
  block('function clipConvex(', 'const LAMP_K ='),
  block('function f2BendAt(', 'function f2BendShift('),
  block('function f2Offset(', 'function f2LensAxes('),
  block('function f2Cells(', 'function f2HalfAt('),
  block('const VIREO129 =', 'function wrcStrip130('),
  block('const XSARA130 =','function quintelBumpers130('),
  block('const FOCUS131 =','function brenikBumpers131('),
  block('const LANCER133 =','function katanaBumpers133('),
  block('const FABIA134 =','function halvikWing134('),
  block('const C4_135 =','function caspenHatch135('),
  block('const ACCENT135 =','function pellamWing135('),
  block('const IMPREZA132 =','function acrobatBumpers132('),
  'return {lens:wrcLens130,shape:VIREO129,quintel:XSARA130,brenik:FOCUS131,acrobat:IMPREZA132,katana:LANCER133,halvik:FABIA134,caspen:C4_135,pellam:ACCENT135,at:f2BendAt,f2Cells}'
].join('\n'))();
function area(q){
  return .5*Math.abs(q.reduce((sum,[x,y],i)=>{
    const [u,v]=q[(i+1)%q.length];return sum+x*v-y*u;
  },0));
}
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<=tol,x+' vs '+y);
const noop=()=>{};
const mir=fn=>{fn(1);fn(-1);};
const sink={begin:noop,end:noop,tri:noop,quad:noop};
for (const [name,model,expectedTail,minWrap] of [
  ['206 WRC',shape,['tail','rev','tail','none'],.28],
  ['Xsara WRC',quintel,['tail','rev','rfog','none'],.21],
  ['Lancer WRC 05',katana,['tail','rev','none']],
  ['Fabia WRC 05',halvik,['tail','rev','none','tail','none'],.17],
  ['C4 WRC',caspen,['tail','rev','none','tail','tail'],.19],
  ['Accent WRC3',pellam,['tail','rev','none','none','tail'],.18],
  ['Impreza WRC 06',acrobat,['tail','rev','none']],
  ['Focus WRC 00',brenik,['tail','none','none'],.32]
]) for (const kind of ['head','tail']){
  test(name+' '+kind+' lens covers the entire seal and mirrors its folded surface',()=>{
    const lamps=[];
    lens({axles:[[1.086],[-1.382]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
      addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})},kind==='tail',model);
    assert.equal(lamps.length,2);
    const [a,b]=lamps;
    assert.equal(a.id,kind);
    const spec=model[kind];
    near(a.p[0],-b.p[0]);
    near(a.p[2],b.p[2]);
    const expected=kind==='head'?['main','head','none']:expectedTail;
    assert.deepEqual(a.cells.map(q=>q[1]),expected);
    for(const l of lamps){
      near(l.facets.reduce((sum,q)=>sum+area(q.poly)*1e6,0),area(spec.edge));
      for(const {poly,uv} of l.facets){
        assert.ok(area(poly)>0);
        for(const [x,y] of poly){
          assert.ok((x-uv[0])*(x-uv[1])<=0 && (y-uv[2])*(y-uv[3])<=0);
          near(at(a.bend,x,y),at(b.bend,-x,y));
        }
      }
    }
    const offsets=a.facets.flatMap(f=>f.poly.map(([x,y])=>at(a.bend,x,y)));
    const wrap=Math.max(...offsets)-Math.min(...offsets);
    if(model===katana){
      // The boot-side split and the corner lens have different depths.
      near(wrap*1000,kind==='tail'?242.56:349.72,.25);
    }else if(model===acrobat){
      // The 2006 lens ends beside the wing. Check both limits in mm,
      // including the forward tip of the amber section.
      near(wrap*1000,kind==='tail'?253:347,.75);
    }else assert.ok(wrap>minWrap);
  });
}

// A-5604, 25/04 WR, p. 60. The enlarged S1 table reads 1136 mm.
test('25/04 WR front opening projects to 1136 by 192 mm and 1848 square centimetres',()=>{
  const lip=shape.mouth.filter(row=>row.length===4);
  const xy=lip.map(([x,,b])=>[x,b]).concat(lip.reverse().map(([x,,,t])=>[x,t]));
  near(2*Math.max(...xy.map(q=>q[0])),1136);
  const ys=xy.map(q=>q[1]);
  near(Math.max(...ys)-Math.min(...ys),192);
  near(2*area(xy)/100,1848,.01);
});

test('Xsara 01/01 WR clear aperture areas from the rendered station tables',()=>{
  const projected=rows=>{
    const points=rows.map(([x,b])=>[x,b]).concat(rows.slice().reverse().map(([x,,t])=>[x,t]));
    return area(points)/100;
  };
  const {mouth,duct,vent}=quintel;
  near(2*projected(mouth.map(([x,z,b,t])=>[x,b,t])),1640,.01);
  near(duct.at(-1)[0]-duct[0][0],120);
  near(projected(duct),78,.01);
  near(vent.at(-1)[0]-vent[0][0],276);
  near(projected(vent),473,.01);
});

test('Focus WRC 00 keeps its running lights above the bumper and beside the backlight',()=>{
  const {head,tail}=brenik,limits=(outline,k)=>[Math.min(...outline.map(p=>p[k])),Math.max(...outline.map(p=>p[k]))];
  assert.deepEqual(limits(tail.edge,1),[991,1313]);
  assert.deepEqual(limits(head.edge,0),[365,763]);
  assert.ok(tail.edge.every(([x,y])=>x>485 && y>head.ys.at(-1)));
  assert.ok(tail.edge.find(p=>p[1]===1313)[0]<tail.edge.find(p=>p[1]===991)[0]);
  const profile=brenik.mouth;
  for(let j=1;j<profile.length;j++){
    const [x,z,b,t]=profile[j];
    assert.ok(x>profile[j-1][0]&&z<profile[j-1][1]&&t>b);
  }
});

function verifyBacking(model,rear) {
  const lamps=[],back=[];
  const body={...sink,tri:(a,b,c)=>back.push([a,b,c])};
  lens({axles:[[1.086],[-1.382]],mir,headF:[],occupyF:noop,occupyR:noop,body,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})},rear,model);
  const cover=[];
  for(const {facets,bend,p,n} of lamps){
    for(const facet of facets)for(const poly of f2Cells(facet.poly,bend)){
      const v=poly.map(([u,v])=>[p[0]+u,p[1]+v,p[2]+n[2]*(at(bend,u,v)-.0028)]);
      for(let i=2;i<v.length;i++)cover.push([v[0],v[i-1],v[i]]);
    }
  }
  // Reversing the winding for the back or the opposite side must leave
  // the diagonal of each non-planar cell unchanged.
  const key=t=>t.map(p=>p.map(x=>Math.round(x*1e7)).join(',')).sort().join('/');
  assert.ok(back.length>50);
  for(const q of [...cover,...back])checkWinding(q,rear?-1:1);
  assert.deepEqual(back.map(key).sort(),cover.map(key).sort());
}
for(const [id,spec] of Object.entries({vireo:shape,quintel,brenik,acrobat,katana,halvik,caspen,pellam})){
  for(const rear of [false,true])test(id+' '+(rear?'rear':'front')+' backing follows every optical triangle',()=>{
    verifyBacking(spec,rear);
  });
}

test('A folded lens triangulates a concave outline on both sides of the car',()=>{
  // The forked edge blocks every fan. This also exercises the fallback
  // when the cell has to be split into two or more polygons.
  const outline=[[0,0],[4,0],[4,4],[3,4],[3,1],[1,1],[1,4],[0,4]];
  for(const outward of [1,-1])for(const input of [outline,[...outline].reverse()]){
    const pieces=f2Cells(input,{us:[0,4],vs:[0,4],outward});
    assert.ok(pieces.length>1);
    near(pieces.reduce((sum,q)=>sum+area(q),0),10);
    for(const q of pieces)checkWinding(q,outward);
  }
});

function checkWinding(poly,dir){
  const [x,y]=poly[0];
  for(let i=2;i<poly.length;i++){
    const [a,b]=poly[i-1],[c,d]=poly[i];
    assert.ok(((a-x)*(d-y)-(b-y)*(c-x))*dir>1e-12,'Folded or collapsed optical triangle');
  }
}

test('Brenik column shift moves the vertical grip fore and aft, then returns to its rest pose',()=>{
  const src=block('  leverQ(out) {','  hbQ(out) {');
  const axis={set:(...v)=>v};
  const apply=new Function('_cv1','return ({'+src+'}).leverQ')(axis);
  const q={setFromAxisAngle:(v,t)=>({v,t})};
  const travel=[-1,0,1].map(seqK=>apply.call({lever:'seq',seqK,R:{columnShift:true}},q));
  assert.deepEqual(travel.map(p=>p.v),[[0,1,0],[0,1,0],[0,1,0]]);
  near(travel[0].t,-travel[2].t);near(travel[1].t,0);
  assert.ok(.21*Math.sin(travel[2].t)>.03);
  assert.deepEqual(apply.call({lever:'seq',seqK:1,R:{}},q),{v:[1,0,0],t:.18});
});

test('Impreza S12 rear clear optics meet the sloping red cap across the wrap',()=>{
  const lamps=[];
  lens({axles:[[1.145],[-1.4]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})},true,acrobat);
  assert.deepEqual(lamps[0].cells.map(c=>c[0]),['tred','s12rev','s12ind']);
  for(const lamp of lamps){
    const [cap,inner,outer]=lamp.facets;
    const split=q=>q[1]-(.741-lamp.p[1]+Math.sign(lamp.p[0])*.069*q[0]);
    assert.ok(cap.poly.every(q=>split(q)>-1e-8));
    assert.ok([...inner.poly,...outer.poly].every(q=>split(q)<1e-8));
    assert.ok(outer.poly.some(q=>Math.abs(split(q))<1e-8));
    assert.ok(inner.poly.some(q=>Math.abs(split(q))<1e-8));
  }
});

test('Lancer 20/04 WR bumper and bonnet projected openings',()=>{
  const {mouth,bottomHalf,topHalf,inletH,vent}=katana;
  near(bottomHalf,mouth.at(-1)[0]);
  near(2*topHalf,1154);
  near(2*bottomHalf,1144);
  near(inletH,216);
  near((bottomHalf+topHalf)*inletH/100,2482,.2);
  const points=vent.map(([x,b])=>[x,b]).concat(vent.slice().reverse().map(([x,,t])=>[x,t]));
  near(2*vent.at(-1)[0],864);
  near(2*area(points)/100,745,.5);
});

test('Halvik separates the high beam, dip and outboard turn signal on both sides',()=>{
  const lamps=[];
  lens({axles:[[1.059],[-1.403]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},false,halvik);
  assert.equal(lamps.length,2);
  for(const lamp of lamps){
    assert.deepEqual(lamp.cells,[['krBeam','main'],['caH4','head'],['s12ind','none']]);
    const X=f=>f.poly.map(pt=>Math.abs(pt[0]+lamp.p[0]));
    const [main,dip,indicator]=lamp.facets.map(X);
    near(Math.max(...main),.466);
    near(Math.min(...dip),.466);
    near(Math.max(...dip),.623);
    near(Math.min(...indicator),.623);
  }
});

test('Fabia rear clear strips have a red separator and a rising lower edge',()=>{
  const lamps=[];
  lens({axles:[[1.059],[-1.403]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,halvik);
  for(const lamp of lamps){
    const [top,indicator,band,reverse,bottom,outer]=lamp.facets;
    assert.deepEqual([top,indicator,band,reverse,bottom].map(f=>lamp.cells[f.index][1]),['tail','none','none','rev','tail']);
    const cut=q=>q[1]+lamp.p[1]-.642-Math.sign(lamp.p[0])*.121*q[0];
    assert.ok(reverse.poly.every(q=>cut(q)>-1e-8));
    assert.ok(bottom.poly.every(q=>cut(q)<1e-8));
    assert.equal(bottom.poly.filter(q=>Math.abs(cut(q))<1e-8).length,2);
    assert.equal(reverse.poly.filter(q=>Math.abs(cut(q))<1e-8).length,2);
    assert.equal(outer.index,band.index);
    const edge=f=>Math.max(...f.poly.map(q=>Math.abs(q[0]+lamp.p[0])));
    near(edge(outer),.779);
    near(edge(indicator),.727);
    near(edge(reverse),.731);
  }
});

test('Caspen clear bowls mirror the same two switches at both atlas sizes',()=>{
  const layout=new Function('lamp37Big','cnv',block('const LENS_U =','\n')+
    block('const LENS_LAYOUT =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();');
  for(const big of [true,false]){
    const {cells,Gp,W,half}=layout(()=>big,()=>[]);
    const p=cells.cpBeam,q=cells.bgH4;
    assert.ok(p.w>=24&&p.h>=20);
    assert.ok(p.x>=q.x+q.w+2*Gp&&p.x+p.w+Gp<=W&&p.y+p.h+Gp<=half);
  }
  const lamps=[];
  lens({axles:[[1.14752],[-1.46048]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},false,caspen);
  assert.equal(lamps.length,2);
  for(const lamp of lamps){
    assert.deepEqual(lamp.cells,[['cpBeam','main'],['cpBeam','head'],['s12ind','none']]);
    const [main,dip,indicator]=lamp.facets.map(f=>f.poly.map(([x])=>Math.abs(lamp.p[0]+x)));
    near(Math.max(...main),.576);
    near(Math.min(...dip),.576);
    near(Math.max(...dip),.709);
    near(Math.min(...indicator),.709);
  }
});

test('Caspen rear glass and bowed hatch share their edges with the fixed cap',()=>{
  const {hatch,ears}=new Function([
    block('const ckArea2 =','function ckEarsClosed('),
    block('function ckEarsClosed(', 'function ckBandFaces('),
    block('function caspenHatch135(', 'function caspenWing135('),
    'return {hatch:caspenHatch135,ears:ckEarsClosed}'
  ].join('\n'))();
  const half=[[.495,.259],[.606,.283],[.617,.489],[.613,.503],[.607,.549],
    [.587,.694],[.507,1.053],[.488,1.067],[.459,1.1],[.19,1.115]];
  const outer=[...half,...half.slice().reverse().map(([x,y])=>[-x,y])],z=-2.08;
  const panels=[],panes=[],glass=[],fixed=[];
  let owner;
  const shell={
    tri(a,b,c){assert.equal(owner,6);panels.push([a,b,c])},
    quad(a,b,c,d){this.tri(a,b,c);this.tri(c,d,a)}
  };
  const window={pn:glass,tri(a,b,c){assert.equal(owner,6);glass.push([a,b,c])}};
  const cap=(q,n)=>{
    assert.equal(n,0);
    for(const t of ears(q))fixed.push(t.map(i=>[...q[i],z]));
  };
  hatch(shell,window,outer,z,{base:0},1,cap,6,panes,n=>owner=n);
  assert.ok(panels.length&&fixed.length&&glass.length);
  assert.deepEqual(panes,glass.map(()=>'rw'));
  assert.ok(glass.flat().some(p=>p[2]<z-.02));
  assert.ok(panels.flat().some(p=>p[2]<z-.09));
  const triangles=[...panels,...glass,...fixed];
  assert.ok(triangles.every(t=>area(t)>0));
  near(triangles.reduce((sum,t)=>sum+area(t),0),area(outer));
  // Count in 3D so a gap in depth cannot pass the projected area check.
  const counts=new Map();
  for(const ring of [...triangles,outer.map(p=>[...p,z])])ring.forEach((p,i)=>{
    const key=[p,ring[(i+1)%ring.length]].map(q=>q.join(',')).sort().join('|');
    counts.set(key,1+(counts.get(key)||0));
  });
  for(const [edge,n] of counts)assert.equal(n,2,edge);
});

test('Accent WRC3 rear lens separates the rising reverse band from the outer indicator',()=>{
  const lamps=[];
  lens({axles:[[1.22],[-1.22]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,pellam);
  for(const lamp of lamps){
    const [,red,reverse,indicator]=lamp.facets;
    const x=q=>Math.sign(lamp.p[0])*(q[0]+lamp.p[0]);
    const line=q=>q[1]+lamp.p[1]-.645-.113*(x(q)-.642);
    assert.equal(reverse.poly.filter(q=>Math.abs(line(q))<1e-8).length,2);
    assert.equal(indicator.poly.filter(q=>Math.abs(line(q))<1e-8).length,2);
    assert.ok(red.poly.every(q=>line(q)>=-1e-8));
    assert.ok(reverse.poly.every(q=>line(q)<=1e-8&&x(q)<=.657+1e-8));
    assert.ok(indicator.poly.every(q=>line(q)<=1e-8&&x(q)>=.657-1e-8));
  }
});

// Test the actual F2 outlines and circuit cuts on a curved mock body. The
// browser checks exercise the generated surface of each car at two LODs.
const {kits,fold}=new Function([
  block('const KIT136 =','function kitStyle136('),
  block('function kitLens136(','const kitOptics136='),
  'function f2InShell(c,z,x,y){return Math.abs(z)<2.03-.61*x*x-.09*(y-.51)}',
  'return {kits:KIT136,fold:kitLens136}'
].join('\n'))();
test('F2 Kit Car order and hardpoints',()=>{
  assert.deepEqual(Object.keys(kits),['esker_kr','corvid_f2','quintel_20','sorrel_ve',
    'pavane_2s','torvo_20','linnet_20v','rhodon_kx']);
  for(const spec of Object.values(kits)){
    const [x,y,z,h,b]=spec.controls;
    assert.ok(x>.08&&y>h&&z>b);
    const [a,d,e]=spec.pedals;
    assert.ok(a>d&&d>e);
    for(const [i,[x,,bottom,top]] of spec.plan.entries()){
      assert.ok(bottom<top&&top<spec.front[2]);
      if(i)assert.ok(x>spec.plan[i-1][0]);
    }
  }
});
for(const [id,kit] of Object.entries(kits))for(const kind of ['head','tail']){
  test(id+' '+kind+' circuits partition the lens and mirror across the car',()=>{
    const lamps=[],rear=kind==='tail';
    const context={zf:2.12,zr:-2.12,axles:[[1.26],[-1.26]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
      addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})};
    const spec=fold(context,rear,kit[kind]);
    const backing=[];
    context.body={...sink,tri:(a,b,c)=>backing.push([a,b,c])};
    lens(context,rear,{[kind]:spec});
    assert.equal(lamps.length,spec.gate358?4:2);
    for(const q of backing)checkWinding(q,rear?-1:1);
    for(const lamp of lamps)for(const facet of lamp.facets){
      for(const q of f2Cells(facet.poly,lamp.bend))checkWinding(q,rear?-1:1);
    }
    if(!spec.gate358&&!spec.circles&&!spec.ports)verifyBacking({[kind]:spec},rear);
    if(spec.gate358)for(const side of [0,1]){
      const both=[...lamps[side].facets,...lamps[side+2].facets];
      near(both.reduce((sum,q)=>sum+area(q.poly)*1e6,0),area(spec.edge));
    }
    for(const [i,l] of lamps.entries()){
      const a=lamps[i-i%2],b=lamps[i-i%2+1];
      near(a.p[0],-b.p[0]);
      near(a.p[2],b.p[2]);
      const back=[id==='esker_kr'?'rfog':'tail','rev','none','tail'];
      if(id==='sorrel_ve')back[3]='rfog';
      if(id==='quintel_20')back.push('rfog');
      assert.deepEqual(l.cells.map(q=>q[1]),rear?back:['main','head','none']);
      if(spec.circles){
        // The gap between the two lenses is part of the dark carrier.
        const total=(q)=>q.reduce((sum,{poly})=>sum+area(poly)*1e6,0);
        near(total(l.facets.filter(q=>q.index!==2)),area(spec.circles[0]));
        near(total(l.facets.filter(q=>q.index===2)),area(spec.circles[1]));
      }else if(spec.ports){
        // The E2 carrier is opaque between its reflector and corner prism.
        const [disc,mask]=spec.ports,[,cy,,,split]=kit.head.single;
        const [main,dip,indicator]=l.facets;
        near((area(main.poly)+area(dip.poly))*1e6,area(disc));
        near(area(main.poly),area(dip.poly));
        assert.deepEqual(main.uv,dip.uv);
        near(l.p[1]+Math.max(...main.poly.map(p=>p[1])),cy*.001);
        near(l.p[1]+Math.min(...dip.poly.map(p=>p[1])),cy*.001);
        const right=mask.filter(([x])=>x>=split);
        const cuts=[];
        for(let j=0;j<mask.length;j++){
          const [x,y]=mask[j],[u,v]=mask[(j+1)%mask.length];
          if((x-split)*(u-split)<0)cuts.push([split,y+(v-y)*(split-x)/(u-x)]);
        }
        assert.equal(cuts.length,2);
        near(area(indicator.poly)*1e6,area([cuts[0],...right,cuts[1]]));
        assert.ok(disc.every(([x])=>x<split));
        if(kit.head.wedge){
          const wedge=l.facets[3],inner=spec.ports[2];
          assert.equal(l.facets.length,4);
          assert.equal(l.cells[wedge.index][1],'none');
          near(area(wedge.poly)*1e6,area(inner));
          assert.ok(Math.max(...inner.map(([x])=>x))<Math.min(...disc.map(([x])=>x)));
          for(const [x,y] of inner)assert.ok(mask.every(([u,v],i)=>{
            const [p,q]=mask[(i+1)%mask.length];
            return (p-u)*(y-v)-(q-v)*(x-u)>0;
          }));
        }
      }else if(!spec.gate358)near(l.facets.reduce((sum,q)=>sum+area(q.poly)*1e6,0),area(spec.edge));
      for(const {poly,uv} of l.facets){
        assert.ok(area(poly)>0);
        for(const [x,y] of poly){
          assert.ok((x-uv[0])*(x-uv[1])<=0&&y>=uv[2]&&y<=uv[3]);
          near(at(a.bend,x,y),at(b.bend,-x,y));
        }
      }
    }
  });
}

test('Esker KR 1998 bonnet, nose, quarter lights and hatch wing',()=>{
  const k=kits.esker_kr;
  assert.deepEqual(k.wing,[1000,170,170]);
  assert.equal(k.plan[5][0]*2,1296);
  assert.equal(k.scoop,undefined);
  assert.equal(k.vents,undefined);
  assert.equal(k.windows.length,3);
  for(const l of [k.head,k.tail]){
    const [xs,depth]=l.grid;
    assert.equal(depth.length,3);
    assert.ok(xs.every((x,i)=>!i||x>xs[i-1]));
    for(const row of depth){
      assert.equal(row.length,xs.length);
      assert.ok(row.every((v,i)=>Number.isFinite(v)&&(!i||v<row[i-1])));
    }
  }
  assert.equal(k.head.dip,'krBeam');
  assert.equal(k.head.indicator,'krClear');
  const tail=fold({axles:[[1.29],[-1.29]],zr:-1.829},true,k.tail);
  assert.equal(tail.cells[2][0],'tamb');
  assert.deepEqual(tail.cells.map(q=>q[1]),['rfog','rev','none','tail']);
  // Reverse and amber share the low band. One red lens spans the brow.
  assert.deepEqual(tail.cuts,[
    [0,434,579,588,645],[1,579,678,588,645],
    [2,678,807,588,645],[3,434,807,645,760]
  ]);
});
test('Esker Evo 2 screen sweep meets the pillar rails without reversing a station',()=>{
  const k=kits.esker_kr;
  const {rail,glassBase}=k.shape;
  const foot=rail.roofEnd[0]+(rail.roofEnd[1]-glassBase)*Math.tan(rail.hatch*Math.PI/180);
  near(foot,1.29-k.hatchGlass[1]);
  const crown=new Function(block('function krCrown288(', 'function krSection288(')+'return krCrown288')();
  const trace=(z,t)=>{
    const [,,,w,h,,centre]=k.sail288.find(row=>row[0]===z);
    return crown(z,w,h,centre,t,0);
  };
  for(const [z,x,y] of [[.817,.856,.84],[.208,.239,1.268],[-1.181,-1.194,1.249],[-1.68,-1.71,.843]]){
    const point=trace(z,0);
    near(point[1],y);
    near(point[2],x);
    near(trace(z,1)[2],z);
    const mid=trace(z,.5);
    assert.ok(mid[1]<y&&mid[1]>trace(z,1)[1]);
    assert.ok(Math.abs(mid[2]-x)>0&&Math.abs(mid[2]-x)<Math.abs(z-x));
  }
  for(const t of [0,.25,.5,.75,1]){
    const zs=k.sail288.map(([z])=>trace(z,t)[2]);
    assert.ok(zs.every((z,i)=>!i||z<zs[i-1]));
  }
});
test('Esker optics fit in both existing atlas sizes',()=>{
  const layout=new Function(block('const LENS_LAYOUT =','function lensCanvas(')+'return LENS_LAYOUT')();
  for(const [u,w] of [[88,1024],[184,2048]]){
    const cells=layout.flat().map(q=>q[0]);
    for(const name of ['krBeam','krClear'])assert.equal(cells.filter(k=>k===name).length,1);
    for(const row of layout)assert.ok(row.reduce((x,[,a])=>x+Math.round(a*u)+12,0)<=w);
  }
});

test('Corvid F2 April 1997 kit dimensions and staggered spoke counts',()=>{
  const k=kits.corvid_f2;
  assert.deepEqual(k.wing,[1100,170,170]);
  assert.deepEqual([k.spokes,k.rearSpokes,k.nuts],[18,6,4]);
  assert.equal(2*k.plan[2][0],615);
  for(const [,,low,high] of k.plan.slice(0,3))assert.equal(high-low,160);
  let mm2=0;
  for(let i=1;i<k.opening.length;i++){
    const [a,l,h]=k.opening[i-1],[b,p,q]=k.opening[i];
    assert.ok(b>a&&q>p&&l>0&&p>0);
    mm2+=(b-a)*(h-l+q-p)/2;
  }
  assert.equal(mm2,65000);
});
test('Corvid rear indicator and red lens stay separate on the curved housing',()=>{
  const tail=fold({axles:[[1.23],[-1.23]],zr:-1.85},true,kits.corvid_f2.tail);
  assert.equal(tail.circles.length,2);
  const [red,amber]=tail.circles;
  assert.ok(Math.max(...red.map(p=>p[0]))<Math.min(...amber.map(p=>p[0])));
  assert.deepEqual(tail.cuts.map(q=>q[5]),[0,0,0,1]);
  assert.equal(tail.cuts[0][4],tail.cuts[1][3]);
  assert.equal(tail.cuts[1][4],tail.cuts[2][3]);
  assert.deepEqual(tail.cuts[0][6],tail.cuts[2][6]);
  assert.deepEqual(tail.cells.map(q=>q[0]),['tround','rev','tamb','tround']);
});

test('Both Corvid lamps have a clear semicircle within the larger red disc',()=>{
  const car=kits.corvid_f2,axles=[[1.2345],[-1.2345]],lamps=[];
  const tail=fold({axles,zr:-1.8575},true,car.tail);
  const clip=new Function(block('function clipConvex(', 'const LAMP_K =')+'return clipConvex;')();
  lens({axles,mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,{tail});
  assert.equal(lamps.length,2);
  for(const {p,facets,cells} of lamps){
    const reverse=facets.filter(f=>cells[f.index][1]==='rev');
    assert.equal(reverse.length,1);
    const pts=reverse[0].poly.map(([x,y])=>[Math.abs(x+p[0])*1000,(y+p[1])*1000]);
    const [[cx,cy]]=car.tail.discs;
    near(Math.min(...pts.map(v=>v[1])),cy);
    near(Math.max(...pts.map(v=>v[1])),cy+47);
    for(const [x,y] of pts)near(((x-cx)/46)**2+((y-cy)/47)**2,1);
    for(let i=1;i<facets.length;i++)for(let j=0;j<i;j++)
      near(area(clip(facets[i].poly,facets[j].poly)),0,1e-12);
  }
});

test('Quintel 2.0 kit wing, radiator mouth and paired bonnet outlets match A-5583',()=>{
  const k=kits.quintel_20;
  assert.deepEqual(k.wing,[1095,167,167]);
  const [x,,,t,dx]=k.plan[6];
  assert.equal(2*(x+dx),780);
  assert.equal(t-k.plan[0][2],120);
  const inner=Math.min(...k.inlet.map(p=>p[1]));
  assert.equal(inner,366.5);
  assert.equal(Math.max(...k.inlet.map(p=>p[2]))-inner,200);
  assert.equal(k.inlet.at(-1)[0]-k.inlet[0][0],245);
  assert.ok(k.inlet.every(([z,l,r],i)=>r>l&&(!i||z>k.inlet[i-1][0])));
  const [,door,quarter]=k.windows;
  assert.ok(Math.max(...door.map(p=>p[0]))<Math.min(...quarter.map(p=>p[0])));
});

test('Quintel 2.0 pre-facelift lenses follow the corners and split the dark rear band',()=>{
  const k=kits.quintel_20;
  for(const {edge,grid:[xs,rows]} of [k.head,k.tail]){
    assert.equal(rows.length,3);
    assert.ok(xs.every((x,i)=>!i||x>xs[i-1]));
    assert.ok(edge.every(([x])=>x>xs[0]&&x<xs.at(-1)));
    for(const row of rows){
      assert.equal(row.length,xs.length);
      assert.ok(row.every((v,i)=>Number.isFinite(v)&&(!i||v<row[i-1])));
    }
  }
  const tail=fold({axles:[[1.2775],[-1.2775]],zr:-2.0375},true,k.tail);
  assert.deepEqual(tail.cells.map(q=>q[1]),['tail','rev','none','tail','rfog']);
  assert.equal(tail.cuts[1][2],tail.cuts[2][1]);
  for(const cut of tail.cuts.slice(1,3))assert.deepEqual(cut.slice(3,5),[tail.cuts[0][4],tail.cuts[3][3]]);
});

test('Corvid coupé leaves a painted pillar between the two glass seals',()=>{
  const k=kits.corvid_f2,[front,door,quarter]=k.windows;
  const minX=q=>Math.min(...q.map(p=>p[0])),maxX=q=>Math.max(...q.map(p=>p[0]));
  assert.ok(maxX(door)<maxX(front));
  assert.ok(maxX(front)<k.shape.xB&&k.shape.xB<minX(k.quarterSeal));
  assert.ok(minX(k.quarterSeal)<minX(quarter)&&maxX(quarter)<maxX(k.quarterSeal));
  assert.ok(maxX(quarter)>2.32&&maxX(k.quarterSeal)<2.469);
  const [roofX,roofY]=k.landmarks.roofEnd;
  const base=roofX+(roofY-k.shape.glassBase)*Math.tan(k.landmarks.hatch*Math.PI/180);
  assert.ok(maxX(k.quarterSeal)<base&&base<k.shape.deckEnd[0]);
});

test('Corvid corner lenses follow the front wings and keep both rear discs inside the seal',()=>{
  const {head,tail}=kits.corvid_f2;
  for(const {edge,grid:[xs,rows]} of [head,tail]){
    assert.ok(xs.every((x,i)=>!i||x>xs[i-1]));
    assert.ok(edge.every(([x])=>x>xs[0]&&x<xs.at(-1)));
    for(const row of rows){
      assert.equal(row.length,xs.length);
      assert.ok(row.every((v,i)=>v>0&&(!i||v<row[i-1])));
    }
  }
  const lights=fold({axles:[[1.2345],[-1.2345]],zr:-1.8575},true,tail);
  for(const disc of lights.circles)for(const [x,y] of disc){
    assert.ok(tail.edge.every(([a,b],i)=>{
      const [u,v]=tail.edge[(i+1)%tail.edge.length];
      return (u-a)*(y-b)-(v-b)*(x-a)>0;
    }));
  }
});

test('Quintel door glass and rising quarter window fit between the sloping pillars',()=>{
  const {shape,windows:[seal,door,quarter],quarterSeal:rear,landmarks:l}=kits.quintel_20;
  // The inclined post now separates two individually glazed openings.
  function inside(p,[u,v]){
    let parity=false;
    for(const [i,[x,y]] of p.entries()){
      const [a,b]=p[(i+1)%p.length];
      if((y>v)!==(b>v)&&u<x+(a-x)*(v-y)/(b-y))parity=!parity;
    }
    return parity;
  }
  for(const [frame,pane] of [[seal,door],[rear,quarter]]){
    for(const [i,[x,y]] of pane.entries()){
      const [a,b]=pane[(i+1)%pane.length];
      for(let j=0;j<16;j++)assert.ok(inside(frame,[x+(a-x)*j/16,y+(b-y)*j/16]),'pane edge '+i);
    }
  }
  const far=p=>Math.max(...p.map(([u])=>u));
  assert.ok(l.cowl[0]<seal[0][0]&&seal[0][0]<door[0][0]);
  assert.ok(door[0][0]<shape.xB&&shape.xB<quarter[0][0]);
  assert.ok(far(door)<Math.min(...quarter.map(([u])=>u)));
  assert.ok(quarter.find(p=>p[0]===far(quarter))[1]-quarter[0][1]>.069);
  const [end,y]=l.roofEnd,foot=end+(y-shape.glassBase)*Math.tan(l.hatch*Math.PI/180);
  assert.ok(end<far(quarter)&&far(rear)<foot&&foot<shape.deckEnd[0]);
});

test('Quintel lens outlines are convex and the hatch clears the inner tail lamp edge',()=>{
  const {head,tail,shut}=kits.quintel_20;
  for(const {edge} of [head,tail]){
    for(const [i,[x,y]] of edge.entries()){
      const [a,b]=edge[(i+1)%edge.length],[c,d]=edge[(i+2)%edge.length];
      assert.ok((a-x)*(d-y)>(b-y)*(c-x));
    }
  }
  const nearHatch=tail.edge.filter(([x])=>x<570);
  for(const [x,y] of nearHatch){
    const i=shut.findIndex(p=>p[1]>=y);
    assert.ok(i>0);
    const [a,b]=shut[i-1],[c,d]=shut[i];
    assert.ok(x>a+(c-a)*(y-b)/(d-b)+5);
  }
});

test('Quintel tarmac shell keeps the low crown and curved screens between the axles',()=>{
  const {landmarks:l,shape:s,windows:[frame],door,quarterSeal,arc294:A}=kits.quintel_20;
  const [top,height]=l.peak,[end,h]=l.roofEnd;
  assert.ok(1.25<height&&height<1.33);
  assert.ok(l.cowl[0]<door[0][0]&&door[0][0]<l.wsTop[0]);
  assert.ok(l.wsTop[0]<top&&top<end&&end<2.555);
  assert.ok(height-l.wsTop[1]<.07&&Math.abs(height-h-.048)<.001);
  assert.deepEqual(frame[0],door[0]);
  // The trailing corner crosses the axle line on the long two-door glass.
  const far=p=>Math.max(...p.map(([u])=>u));
  assert.ok(Math.abs(far(quarterSeal)-2.555-.045)<.001);
  assert.ok(Math.abs(far(kits.quintel_20.windows[2])-2.555-.013)<.001);
  const [[scuttle,header],[rail,foot]]=A.sweep;
  assert.ok(scuttle>header&&header>0&&rail>foot&&foot>0);
  assert.deepEqual(A.sweep,[[59,23],[57,49]]);
  assert.ok(s.arch.cyR<s.arch.cy);
  assert.equal(s.rearLid,'tailgate');
});

test('Quintel screen and hatch slopes remain smooth between their measured endpoints',()=>{
  const {landmarks:l,shape:s,arc294:A}=kits.quintel_20;
  const base=[l.roofEnd[0]+(l.roofEnd[1]-s.glassBase)*Math.tan(l.hatch*Math.PI/180),s.glassBase];
  for(const [[a,b],[c,d],rows] of [
    [l.cowl,l.wsTop,A.rows.slice(0,A.top+1)],
    [l.roofEnd,base,A.rows.slice(A.rear-1)]
  ]){
    const points=rows.map(([x,,,y])=>[x/1000,y/1000]);
    for(const [u,h,p] of [[a,b,points[0]],[c,d,points.at(-1)]]){
      assert.ok(Math.abs(u-p[0])<.00011&&Math.abs(h-p[1])<.00011);
    }
    const slopes=points.slice(1).map(([x,y],i)=>(y-points[i][1])/(x-points[i][0]));
    assert.ok(slopes.every((m,i)=>m*(d-b)>0&&(!i||m<slopes[i-1])));
  }
});

test('Sorrel E2 retains the factory envelope, short roof wing and tarmac wheels',()=>{
  const k=kits.sorrel_ve;
  assert.deepEqual(k.wing,[1000,170,170]);
  assert.equal(k.landmarks.peak[1],1.369);
  assert.deepEqual([k.spokes,k.nuts],[16,4]);
  assert.ok(k.windows[1].every(([x])=>x<k.shape.xB));
  assert.ok(k.windows[2].every(([x])=>x>k.shape.xB));
  const [u,y]=k.landmarks.roofEnd;
  const foot=u+(y-k.shape.glassBase)*Math.tan(k.landmarks.hatch*Math.PI/180);
  assert.ok(u<2.44&&foot>2.8&&foot<2.94);
  assert.ok(k.landmarks.wsTop[0]<k.radio[0][1]&&k.radio[0][1]<u);
});

test('Sorrel E2 dual beams share one reflector and preserve a separate indicator',()=>{
  const {head,tail}=kits.sorrel_ve;
  assert.deepEqual([head.main,head.dip,head.indicator],['hround','hround','krClear']);
  const {ports:[disc]}=fold({axles:[[1.22],[-1.22]],zf:2.058},false,head);
  for(const [x,y] of disc)assert.ok(head.edge.every(([u,v],i)=>{
    const [a,b]=head.edge[(i+1)%head.edge.length];
    return (a-u)*(y-v)-(b-v)*(x-u)>0;
  }));
  for(const q of [head,tail]){
    const [xs,rows]=q.grid;
    assert.ok(q.edge.every(([x])=>xs[0]<x&&x<xs.at(-1)));
    assert.ok(rows.length===3&&rows.every(row=>row.length===xs.length&&row.every((d,i)=>!i||d<row[i-1])));
  }
});

test('Sorrel E2 aperture sections and controls clear their neighbours',()=>{
  const {plan,front,controls,pedals}=kits.sorrel_ve;
  assert.ok(plan[5][0]+plan[5][4]<plan[6][0]&&plan[9][0]+plan[9][4]<plan[10][0]);
  assert.ok(plan[1][0]>0&&plan[2][0]<plan[5][0]&&front[2]>plan[2][3]);
  const [x,y,z,h,b]=controls;
  assert.ok(x-.023>.065&&z-b>.065&&y-h<.06);
  assert.ok(pedals[0]-pedals[1]>.1&&pedals[1]-pedals[2]>.1);
});

test('Pavane 2S follows the A-5571 09/02 VK cooling apertures',()=>{
  const {slots,plan,front}=kits.pavane_2s;
  const [[w,d,a],[v,z,b]]=slots;
  assert.deepEqual([2*w,a,2*v,b,d-z],[500,60,640,50,375]);
  assert.equal((2*w*a+2*v*b)/100,620);
  assert.equal(2*(plan[8][0]+plan[8][4]),638);
  assert.equal(plan[0][3]-plan[0][2],90);
  assert.equal(plan[4][0]-plan[1][0],150);
  assert.equal(plan[17][0]-plan[11][0],225);
  assert.ok(front[0]<plan[0][2]-50);
});

test('Pavane 2S has a sealed red border around both halves of the clear spear',()=>{
  const {tail}=kits.pavane_2s;
  const {edge,inset357:ring,cut:[lo,hi]}=tail;
  const spec=fold({axles:[[1.2],[-1.275]],zr:-2.167},true,tail);
  const lamps=[];
  lens({axles:[[1.2],[-1.275]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,{tail:spec});
  assert.equal(lamps.length,2);
  assert.equal(ring.length,edge.length);
  for(const [x,y] of ring){
    assert.ok(edge.every(([a,b],i)=>{
      const [u,v]=edge[(i+1)%edge.length];
      return (u-a)*(y-b)>(v-b)*(x-a);
    }));
  }
  for(const l of lamps){
    assert.deepEqual(l.cells.map(v=>v[1]),['tail','rev','none','tail']);
    const xy=({poly})=>poly.map(([x,y])=>[Math.round(1000*Math.abs(l.p[0]+x)),Math.round(1000*(l.p[1]+y))]);
    assert.equal(l.facets.length,edge.length+2);
    for(let i=0;i<edge.length;i++){
      const j=(i+1)%edge.length;
      const cell=l.facets[i];
      assert.equal(l.cells[cell.index][1],'tail');
      assert.deepEqual(xy(cell),[edge[i],edge[j],ring[j],ring[i]]);
    }
    const [reverse,indicator]=l.facets.slice(-2);
    assert.equal(reverse.index,1);
    assert.equal(indicator.index,2);
    assert.deepEqual(xy(reverse),ring.slice(hi).concat(ring.slice(0,lo+1)));
    assert.deepEqual(xy(indicator),ring.slice(lo,hi+1));
    assert.deepEqual([ring[lo],ring[hi]],[[562,750],[548,801]]);
    near(1e6*(area(reverse.poly)+area(indicator.poly)),area(ring));
    near(l.facets.reduce((a,v)=>a+area(v.poly)*1e6,0),area(edge));
  }
});

test('Pavane 2S keeps the RD roof, projecting boot and wraparound light grids',()=>{
  const k=kits.pavane_2s;
  const [x,h]=k.landmarks.roofEnd,[u,y]=k.shape.deck;
  near(k.landmarks.peak[1],1.313);
  assert.ok(Math.abs(Math.atan2(u-x,h-y)*180/Math.PI-k.landmarks.hatch)<.1);
  assert.ok(k.shape.deckEnd[0]>u&&k.shape.deckEnd[1]<y);
  for(const {grid:[xs,rows],edge} of [k.head,k.tail]){
    assert.ok(edge.every(([x])=>xs[0]<x&&x<xs.at(-1)));
    for(const row of rows){
      assert.equal(row.length,xs.length);
      assert.ok(row.every((v,i)=>!i||v<row[i-1]));
    }
  }
});

test('Pavane 2S lenses retain the RD face size, spacing and side projection',()=>{
  const k=kits.pavane_2s;
  for(const [part,xMin,width,height,wrap] of [[k.head,343,402,145,230],[k.tail,296,462,157,199]]){
    const {edge,grid:[us,d]}=part;
    const X=edge.map(p=>p[0]),Y=edge.map(p=>p[1]);
    const min=Math.min(...Y),max=Math.max(...Y),vs=[min-3,Math.round((min+max)/2),max+3];
    assert.equal(Math.min(...X),xMin);
    assert.equal(Math.max(...X)-xMin,width);
    assert.equal(max-min,height);
    const Z=edge.map(([x,y])=>at({us,vs,d},x,y));
    near(Math.max(...Z)-Math.min(...Z),wrap,1);
    // All reflector masks are clipped against this convex boundary.
    for(let i=0;i<edge.length;i++){
      const [x,y]=edge[i],[u,v]=edge[(i+1)%edge.length],[s,t]=edge[(i+2)%edge.length];
      assert.ok((u-x)*(t-v)>(v-y)*(s-u));
    }
  }
});

test('Torvo 20 keeps the Maxi fascia, wheel openings and hatch wing',()=>{
  const {plan,wing,pipe,shape,landmarks,door,handle,head,tail}=kits.torvo_20;
  assert.deepEqual(wing,[1000,214,143]);
  assert.equal(2*plan[6][0],792);
  assert.equal(plan[12][0]-plan[7][0],226);
  assert.ok(plan[7][0]>plan[6][0]&&plan[12][0]<plan[14][0]);
  assert.deepEqual(pipe,[-899,161,0,39]);
  near(landmarks.peak[1],1.345);
  assert.ok(door[0][0]>shape.arch.r&&handle[0]<shape.xB);
  for(const [lamp,inner,width,height] of [[head,454,327,132],[tail,370,433,169]]){
    const xs=lamp.edge.map(p=>p[0]),ys=lamp.edge.map(p=>p[1]);
    assert.equal(Math.min(...xs),inner);
    assert.equal(Math.max(...xs)-inner,width);
    assert.equal(Math.max(...ys)-Math.min(...ys),height);
    const [grid,depth]=lamp.grid;
    assert.ok(grid[0]<inner&&grid.at(-1)>inner+width);
    for(const row of depth){
      assert.equal(row.length,grid.length);
      assert.ok(row.every((v,i)=>i===0||v<row[i-1]));
    }
  }
});

test('Torvo 20 rear lens splits at the hatch and places clear and amber below the outer red',()=>{
  const spec=fold({axles:[[1.2625],[-1.2625]],zr:-2.1055},true,kits.torvo_20.tail);
  const lamps=[];
  lens({axles:[[1.2625],[-1.2625]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,{tail:spec});
  assert.equal(lamps.length,4);
  for(const side of [0,1]){
    const gate=lamps[side],l=lamps[side+2];
    const [hatch]=gate.facets,[reverse,indicator,outer]=l.facets;
    assert.equal(gate.facets.length,1);
    assert.equal(l.facets.length,3);
    assert.equal(Math.sign(gate.p[0]),Math.sign(l.p[0]));
    const X=p=>Math.abs(l.p[0]+p[0]),Y=p=>l.p[1]+p[1];
    near(Math.max(...hatch.poly.map(p=>Math.abs(gate.p[0]+p[0]))),.527);
    near(Math.min(...reverse.poly.map(X)),.527);
    near(Math.max(...reverse.poly.map(X)),.665);
    near(Math.min(...indicator.poly.map(X)),.665);
    near(Math.min(...outer.poly.map(Y)),.744);
    for(const cell of [reverse,indicator])near(Math.max(...cell.poly.map(Y)),.744);
    for(const y of [.685,.744,.849]){
      const d=a=>a.p[2]-at(a.bend,Math.sign(a.p[0])*.527-a.p[0],y-a.p[1]);
      near(d(l),d(gate));
    }
    assert.deepEqual(gate.cells[hatch.index],['tround','tail']);
    assert.deepEqual(l.cells[outer.index],['tred','tail']);
  }
});

test('Linnet 20V fits the A-5452 axle, door and overhang measurements',()=>{
  const {fo,ro,wb,L,W,hw}=new Function(block('const F2_LANDMARKS =','const F2_SHAPE =')+
    '\nreturn F2_LANDMARKS.linnet_20v;')();
  near(fo+wb+ro,L);
  assert.deepEqual([fo,wb,ro,L,W],[.81,2.517,.759,4.086,1.688]);
  near(2*hw.fa,1.653);
  near(2*hw.ra,1.677);
  near(2*hw.b,W);
  const {shape,handle,door,wing,plan,valance}=kits.linnet_20v;
  assert.ok(shape.xB>handle[0]&&door[0][0]>shape.arch.r);
  assert.equal(wing,undefined);
  near(plan[0][1]*.001,fo);
  near(valance[3]*.001,ro);
});

test('Linnet 20V has a smoked upper band over the full red rear lens',()=>{
  const k=kits.linnet_20v;
  const axles=[[1.2585],[-1.2585]];
  const spec=fold({axles,zr:-2.0175},true,k.tail),lamps=[];
  lens({axles,mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,{tail:spec});
  assert.equal(lamps.length,2);
  for(const l of lamps){
    const [red,reverse,indicator,outer]=l.facets;
    const X=p=>Math.abs(l.p[0]+p[0]),Y=p=>l.p[1]+p[1];
    near(Math.max(...red.poly.map(X)),.721);
    near(Math.min(...outer.poly.map(X)),.721);
    near(Math.max(...reverse.poly.map(X)),.638);
    near(Math.min(...indicator.poly.map(X)),.638);
    for(const f of [red,outer])near(Math.max(...f.poly.map(Y)),.765);
    for(const f of [reverse,indicator])near(Math.min(...f.poly.map(Y)),.765);
    assert.deepEqual(l.cells[indicator.index],['tamb','none']);
    assert.deepEqual(l.cells[outer.index],['tred','tail']);
  }
});

test('Rhodon KX preserves the 02/01 VK widths, rear spoiler and front duct geometry',()=>{
  const {fo,wb,ro,L,W,hw}=new Function(block('const F2_LANDMARKS =','const F2_SHAPE =')+
    '\nreturn F2_LANDMARKS.rhodon_kx;')();
  const k=kits.rhodon_kx;
  near(fo+wb+ro,L);near(wb,2.535);near(L,4.12);
  near(W,1.847);near(hw.fa*2,W);near(hw.ra*2,W);
  const [span,,,chord,rise]=k.wing;
  assert.deepEqual([span,chord,rise],[1000,170,85]);
  assert.deepEqual(k.extractor,{at:227,opening:128,overall:180,wide:660,narrow:600});
  for(const section of [k.plan.slice(0,5),k.plan.slice(6,10)]){
    const top=section.map(([x,,,,dx=0])=>x+dx);
    assert.ok(top.every((u,i)=>i===0||u>top[i-1]));
  }
  assert.ok(k.plan[6][0]<k.fog[0]&&k.fog[0]<k.plan[9][0]);
});

test('Rhodon KX carries the inside red lens up the angled rear hatch seam',()=>{
  const k=kits.rhodon_kx,axles=[[1.2675],[-1.2675]],lamps=[];
  const tail=fold({axles,zr:-2.0225},true,k.tail);
  lens({axles,mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(id,p,n,r,w,h,opts)=>lamps.push({p,...opts})},true,{tail});
  assert.equal(lamps.length,4);
  for(const side of [0,1]){
    const gate=lamps[side],fixed=lamps[side+2];
    assert.equal(gate.facets.length,1);
    assert.equal(fixed.facets.length,3);
    assert.equal(Math.sign(gate.p[0]),Math.sign(fixed.p[0]));
    const [inside]=gate.facets,[reverse,turn,outside]=fixed.facets;
    const X=q=>Math.abs(q[0]+fixed.p[0]),Y=q=>q[1]+fixed.p[1];
    const joint=y=>.574+.345*(y-.774);
    const distance=l=>q=>Math.abs(l.p[0]+q[0])-joint(l.p[1]+q[1]);
    near(Math.max(...inside.poly.map(distance(gate))),0);
    for(const cell of [reverse,turn])near(Math.min(...cell.poly.map(distance(fixed))),0);
    near(Math.min(...reverse.poly.map(X)),joint(.676));
    near(Math.max(...reverse.poly.map(X)),.634);
    near(Math.min(...outside.poly.map(X)),.634);
    for(const cell of [reverse,outside])near(Math.max(...cell.poly.map(Y)),.774);
    near(Math.min(...turn.poly.map(Y)),.774);
    for(const y of [.676,.709,.774,.819,.86]){
      const d=l=>l.p[2]-at(l.bend,Math.sign(l.p[0])*joint(y)-l.p[0],y-l.p[1]);
      near(d(gate),d(fixed));
    }
    assert.deepEqual(gate.cells[inside.index],['tred','tail']);
    assert.deepEqual(fixed.cells[reverse.index],['rev','rev']);
    assert.deepEqual(fixed.cells[turn.index],['tamb','none']);
    assert.deepEqual(fixed.cells[outside.index],['tred','tail']);
  }
});

test('Setback preserves the steering-column pivot and clamps only tunnel levers',()=>{
  const move=new Function('CP','setback362','xd','lvB','lvT','HB',
    block('      if(setback362){','      const kitBox362='));
  for(const columnShift of [true,false]){
    const b=[.282,.876,.4582],t=[.072,.937,.3852];
    const hb={base:[.035,.419,.0122],top:[.035,.704,.0472]};
    move({columnShift},.123,.3,b,t,hb);
    near(b[0],columnShift?.282:.091);
    near(b[0]-t[0],columnShift?.21:.019);
    near(b[2],columnShift?.3352:.37948);
    near(b[2]-t[2],.073);
    near(hb.base[2],-.1108);
    near(hb.top[2],-.0758);
  }
});

for(const [model,k] of [['Esker',kits.esker_kr],['Quintel',kits.quintel_20]])
test(model+' kit lenses retain source depths and assign one bulb per chamber on both sides',()=>{
  for(const [rear,shape] of [[false,k.head],[true,k.tail]]){
    const lamps=[],c={axles:[[1.29],[-1.29]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
      addLamp:(id,p,n,r,w,h,opts)=>lamps.push({id,p,n,...opts})};
    const outline=JSON.stringify(shape);
    const spec=fold(c,rear,shape);
    assert.equal(JSON.stringify(shape),outline);
    assert.deepEqual(fold(c,rear,shape),spec);
    assert.equal(spec.ys.length,9);
    lens(c,rear,{[rear?'tail':'head']:spec});
    for(const l of lamps){
      assert.equal(l.wrapNormals,true);
      for(const [index] of l.cells.entries()){
        const active=l.facets.filter(f=>f.index===index&&f.bulb);
        assert.equal(active.length,1);
        const [{bulb:[x,y,r],poly}]=active;
        assert.ok(r>=.025&&r<.06);
        const fan=poly.reduce((v,p,i)=>v+area([p,poly[(i+1)%poly.length],[x,y]]),0);
        near(fan,area(poly));
      }
      if(rear)assert.deepEqual([...new Set(l.facets.map(f=>f.optic))],['krRed','krSmoke']);
    }
  }
});

function kitSignals(){
  return new Function([
    block('const LAMP_KIND =','\n'),
    block('function signalPoints380(', '\n}')+'\n}',
    block('function signalCells380(', '\n}')+'\n}',
    'return {wire:signalCells380,K:LAMP_KIND}'
  ].join('\n'))();
}

test('Quintel rear carrier separates fog, position, turn, reverse and the dual filament',()=>{
  const {wire,K}=kitSignals(),lamps=[];
  const c={axles:[[.9709],[-1.5841]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(kind,p,n,r,w,h,opts)=>lamps.push({kind,p,n,...opts})};
  lens(c,true,{tail:fold(c,true,kits.quintel_20.tail)});
  for(const l of lamps){
    const faces=l.facets.map(f=>{
      const [cell,kind]=l.cells[f.index];
      return {...f,l,cell,g:K[kind]};
    });
    wire({num380:19},faces);
    const sockets=faces.filter(s=>s.bulb).sort((a,b)=>a.index-b.index);
    const flash=l.p[0]>0?K.turnL:K.turnR;
    assert.deepEqual(sockets.map(s=>s.dual380||s.g),[K.tail,K.rev,flash,14,K.rfog]);
    assert.equal(sockets[3].g,K.tail);
    const pos=s=>Math.abs(l.p[0]+s.bulb[0]);
    const [tail,rev,turn,stop,fog]=sockets;
    assert.ok(pos(fog)<pos(tail)&&pos(rev)<pos(turn)&&pos(turn)<pos(stop));
    assert.ok(fog.bulb[1]<rev.bulb[1]&&tail.bulb[1]<turn.bulb[1]);
    for(const s of faces)assert.equal(s.dual380===14,s.index===3);
  }
});

test('Quintel braking uses only the outer filament in the shared tail housing',()=>{
  const map=new Function('THREE',[
    block('const LAMP_KIND =','\n'),
    block('function circuitMap379(', '\n}')+'\n}',
    'return circuitMap379'
  ].join('\n'))({Vector3:class {},Quaternion:class {}});
  const l={n:[0,0,-1]},rig={_glow:{geometry:{attributes:{}}}};
  const position={l,g:3,cell:'tred',point379:8};
  const outer={l,g:3,cell:'tround',point379:24,dual380:14};
  for(const order of [[position,outer],[outer,position]]){
    const {groups,split}=map(rig,order);
    assert.equal(split,true);
    const points=i=>groups[i].fixtures.flatMap(f=>f.indices).sort((a,b)=>a-b);
    assert.equal(groups[3].fixtures.length,1);
    assert.equal(groups[9].fixtures.length,1);
    assert.deepEqual(points(3),[8,24]);
    assert.deepEqual(points(9),[24]);
    assert.ok(groups[9].fixtures.every(f=>f.l===l));
  }
});

for(const rear of [false,true])test('Sorrel E2 '+(rear?'smoked upper windows and lower stop filament':'shared round reflector and outboard indicator'),()=>{
  const {wire,K}=kitSignals(),key=rear?'tail':'head',shape=kits.sorrel_ve[key];
  const lamps=[],c={axles:[[.9272],[-1.5128]],mir,headF:[],occupyF:noop,occupyR:noop,body:sink,
    addLamp:(kind,p,n,r,w,h,opts)=>lamps.push({kind,p,n,...opts})};
  const before=JSON.stringify(shape);
  const spec=fold(c,rear,shape);
  assert.deepEqual(fold(c,rear,shape),spec);
  assert.equal(JSON.stringify(shape),before);
  assert.equal(spec.ys.length,9);
  lens(c,rear,{[key]:spec});
  assert.equal(lamps.length,2);
  for(const l of lamps){
    const parts=l.facets.map(f=>{
      const [cell,kind]=l.cells[f.index];
      return {...f,l,cell,g:K[kind]};
    }).sort((a,b)=>a.index-b.index);
    const rig={num380:20};
    wire(rig,parts);
    assert.equal(parts.length,rear?4:3);
    assert.equal(l.wrapNormals,true);
    const flash=l.p[0]>0?K.turnL:K.turnR;
    assert.deepEqual(parts.map(f=>f.g),rear?[K.tail,K.rev,flash,K.rfog]:[K.main,K.head,flash]);
    const X=f=>Math.abs(l.p[0]+f.bulb[0]);
    for(const f of parts){
      const {poly,bulb}=f;
      assert.ok(bulb&&bulb[2]>=.019);
      const slices=poly.reduce((v,p,i)=>v+area([p,poly[(i+1)%poly.length],bulb]),0);
      near(slices,area(poly));
    }
    const [a,b,v,t]=parts;
    if(rear){
      assert.equal(a.dual380,14);
      assert.equal(parts.filter(s=>s.dual380).length,1);
      assert.ok(X(t)<X(b)&&X(b)<X(v));
      assert.ok(a.bulb[1]<b.bulb[1]&&a.bulb[1]<v.bulb[1]);
      assert.deepEqual(parts.map(s=>s.optic),['krRed','krSmoke','krSmoke','krRed']);
    }else{
      assert.equal(rig.pilot392,true);
      near(X(a),X(b));
      assert.deepEqual(a.uv,b.uv);
      assert.equal(spec.ports.length,2);
      assert.ok(spec.ports[0].length>=32);
      assert.ok(Math.max(...spec.ports[0].map(p=>p[0]))<=Math.min(...v.poly.map(p=>Math.abs(l.p[0]+p[0])))*1000);
      assert.deepEqual(parts.map(s=>s.optic),['caH4','caH4','krClear']);
    }
  }
});
