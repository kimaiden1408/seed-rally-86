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
function part(start,a,b){
  const pos=src.indexOf(a,src.indexOf(start)),end=src.indexOf(b,pos);
  assert.ok(pos>=0&&end>pos,a);return src.slice(pos,end);
}
const geometry=[
  section('const f2V = {','// the nose and tail stations'),
  section('function f2Axes(n)','\n'),section('function f2LensAxes(n)','\n'),
  section('const f2Ring =','\n'),
  section('function clipConvex(', 'const LAMP_K ='),
  section('const LAMP_KIND =','\n'),
  section('const TURN_WINDOWS380=','function circuitMap379('),
  section('function lampSegments(', 'function lensBoundary394('),
  section('function lamp37Faces(', 'const lamp37Big =')
].join('\n');


const quarter=new Function('num',geometry+'\n'+[
  section('const xeMix165=', 'const xeArc165='),
  section('function f2BendAt(', '// a bend moved'),
  section('function quarterLamp408(', 'function glParts203('),
  `const lamps=[],sides=[-1,1],mix=xeMix165,f=xeLine165;
  const P=(x,y,z)=>[x/1000,y/1000,1.21-z/1000],body=[],B={
    begin(k){this.key=k},quad(...a){body.push([this.key,...a.slice(0,4)])},end(){}};
  const lamp=(kind,p,z,r,w,h,opt)=>lamps.push({kind,p:P(...p),n:[0,0,z],w:w/1000,h:h/1000,...opt});
  if(num===48){`,
  part('function glParts203(','   const spine=[[326,326,3814]'," });\n mount('boot lid',R,"),
  '}else{const aft=x=>3525-.000397*Math.max(0,x-330)**2;',
  part('function yaParts207(','  const X=[590,610,','  rect(0,608,3502'),
  `}
  const segs=lampSegments(lamps);signalCells380({num380:num,lamps},segs);
  return {body,lamps,segs,get:f2BendAt};`
].join('\n'));

test('The quarter lamp reaches its reveal at the rear and on each wing',()=>{
  for(const num of [48,49]){
    const {body,lamps,get}=quarter(num);
    assert.equal(lamps.length,2);
    for(const l of lamps){
      const {us,vs}=l.bend,arc=l.bend.arc.d[0];
      assert.ok(arc.every((q,i)=>!i||Math.abs(q-arc[i-1])>.001));
      const p=l.p;
      for(const x of us)for(const y of vs){
        if(x!==us[0]&&x!==us.at(-1)&&y!==vs[0]&&y!==vs.at(-1))continue;
        const q=[p[0]+x+get(l.bend.lateral,x,y),p[1]+y,p[2]-get(l.bend,x,y)];
        const dist=Math.min(...body.filter(a=>a[0]==='lamp reveal').flatMap(a=>
          a.slice(1).map(t=>Math.hypot(...q.map((v,i)=>v-t[i])))));
        assert.ok(dist<.00019,[num,p[0],x,y,dist]);
      }
    }
  }
});
test('A wraparound indicator uses one socket and stays independent of reverse, tail and stop',()=>{
  for(const n of [48,49]){
    const {lamps,segs}=quarter(n);
    for(const l of lamps){
      const cells=segs.filter(s=>s.l===l);
      assert.deepEqual(cells.filter(s=>s.bulb!==false).map(s=>s.g).sort((a,b)=>a-b),[3,4,9,l.p[0]>0?10:11]);
      if(n===48){
        assert.deepEqual(cells.map(s=>s.cell),['rev','tred','tred','tamb']);
        const left=l.p[0]<0;
        const vals=l.bend.d.map(t=>t[left?t.length-6:5]);
        const flank=l.bend.lateral.d.map(t=>(left?-1:1)*t[left?2:t.length-3]);
        assert.equal(flank.filter((t,i)=>t>flank[i-1]&&t>flank[i+1]&&t-flank[i+1]>.004).length,5);
        assert.equal(vals.filter((t,i)=>t>vals[i-1]&&t>vals[i+1]&&t-vals[i+1]>.004).length,5);
      }else assert.equal(cells.filter(s=>s.cell==='tamb').length,2);
    }
  }
});
test('Every cover vertex follows the inclined seat and the shared ring has no cracks',()=>{
  const cap=new Function('sign','count',geometry+'\n'+section('function dome408(','function lampLip408(')+`
    const l={r:.094,p:[0,0,0],ax:[1,0,0],ay:[0,1,0],n:[0,0,1],...dome408(9,.18*sign,count)};
    const v=[],idx=[];
    const F=(l,x,y)=>{const cap=l.dome408;return [x,y,cap.rise*(1-(x*x+y*y)/(l.r*l.r))-cap.rake*x-cap.vertical*y]};
    roundFace408({l,side:sign,g:0},{u0:0,u1:1,v0:0,v1:1},F,(...args)=>v.push(args)-1,idx);
    return {v,idx};`);
  for(const sign of [-1,1])for(const count of [20,22,24,32,40]){
    const {v,idx}=cap(sign,count),edges=new Map();
    assert.equal(v.length,1+2*count);
    assert.equal(idx.length,count*9);
    for(let i=0;i<idx.length;i+=3){
      const tri=idx.slice(i,i+3);
      assert.equal(new Set(tri).size,3);
      tri.forEach((a,j)=>{
        const b=tri[(j+1)%3],key=[Math.min(a,b),Math.max(a,b)].join('/');
        edges.set(key,1+(edges.get(key)||0));
      });
    }
    assert.equal([...edges.values()].filter(k=>k===1).length,count);
    assert.equal(Math.max(...edges.values()),2);
    for(const [i,[x,y,z,n,u,w]]of v.entries()){
      assert.ok(Math.abs(Math.hypot(...n)-1)<1e-8);
      assert.ok(u>=0&&w>=0&&u<=1&&w<=1);
      if(i&&i%2===0)assert.ok(Math.abs(z+.18*sign*x)<1e-8);
      if(!i)assert.ok(Math.abs(z-.009)<1e-8);
    }
  }
});

test('The lower position light stays steady under all four signal commands',()=>{
  const run=new Function(geometry+'\n'+[
    section('function lampSwitch379(', 'function blendLight379('),
    `const lamps=[];lamps.parking408={1:{exposed393:true},'-1':{exposed393:true}};
    const rig={lamps};turnWindows380(rig,49);
    const cells=lampSegments(lamps);signalCells380(rig,cells);
    const groups=Array.from({length:12},(_,g)=>{
      const fixtures=cells.filter(s=>s.g===g);return {fixtures,count:fixtures.length};
    });
    rig.circuits379={groups};
    const phases=[];
    for(const side of [0,1])for(const signal of [0,1,2,3]){
      const st=lampSwitch379({mode:'off'},rig,{},side);
      st.turnL=signal&1;st.turnR=signal>>1;
      const raw=[],F=[];lampOutput379(rig,st,raw,F,{uSide:{value:0}});
      phases.push([side,signal,F[8],F[10],F[11]]);
    }
    return {lamps,cells,phases};`
  ].join('\n'));
  const {lamps,cells,phases}=run();
  assert.equal(lamps.length,2);
  for(const l of lamps)assert.deepEqual(cells.filter(s=>s.l===l).map(s=>s.g),[l.p[0]>0?10:11,8]);
  for(const [side,signal,white,left,right]of phases){
    assert.equal(white,side?.31:0);
    assert.equal(!!left,!!(signal&1));assert.equal(!!right,!!(signal&2));
  }
});
