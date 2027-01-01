'use strict';
const test=require('node:test'),fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function part(first,last){
 const i=src.indexOf(first),j=src.indexOf(last,i+first.length);
 assert.ok(i>=0&&j>=0,first);
 return src.slice(i,j+last.length);
}
const {seats,sink,forms,leading,cut}=new Function([
  ...['ckSub','ckCross','ckDot'].map(k=>part('const '+k+' =','\n')),
  ...['ckFace106','ckSink','clipConvex','facetPrint403','seat403','crest290',
      'grillePan404','grilleFold404','halvikGrille404','caspenGrille404','pellamGrille404','leadingEdge404','bonnetCut404','ckKey112'].map(k=>part('function '+k+'(','\n}')),
  part('function f2On(c, tag, fn)','\n'),
  part('const f2Pwl =','\n'),
  part('const seats403={','\n};'),
  part('const marks290={','\n};'),
  'return {seats:seats403,sink:ckSink,forms:[halvikGrille404,caspenGrille404,pellamGrille404],leading:leadingEdge404,cut:bonnetCut404}'
].join('\n'))();
function box(s,i,j){
  const v=[];
  for(let at=i*9;at<j*9;at+=9)v.push([0,3,6].map(d=>s.p.slice(at+d,at+d+3)));
  return v;
}
function closed(v){
  // Every oriented edge has exactly one reverse. The volume is signed.
  const counts=new Map();let volume=0;
  for(const [a,b,c]of v){
    for(const [u,w]of [[a,b],[b,c],[c,a]]){
      const f=u+'|'+w;assert.notEqual(String(u),String(w));
      counts.set(f,(counts.get(f)||0)+1);
    }
    volume+=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);
  }
  assert.ok(volume>1e-7);
  for(const [name,n]of counts){
    assert.equal(n,1);assert.equal(counts.get(name.split('|').reverse().join('|')),1);
  }
}
const spec=[
  ['halvik_4t',1.05866,28,['grille surround','bonnet nose','grille vane','insignia']],
  ['caspen_4t',1.14752,40,['bonnet nose','upper grille blade']],
  ['pellam_4t',1.0248,28,[]]
];
for(const [i,[id,z,plate,hinged]]of spec.entries()){
  test(id+' keeps its grille castings on the correct panel at both mesh resolutions',()=>{
    let profile;
    for(const fine of [true,false]){
      const b=sink('BodyMesh'),c={body:b,trim:{tag:''},C:{base:[.4,.8,.6],pin:[.1,.2,.3]},axles:[[z]],fine};
      b.tag='bonnet';b.mounts403=seats[id];forms[i](c);
      assert.equal(b.tag,'bonnet');assert.equal(c.trim.tag,'');
      assert.ok(b.p.every(Number.isFinite)&&b.c.every(Number.isFinite));
      assert.equal(b.p.length,b.c.length);
      assert.equal(b.parts.filter(t=>t.kind==='insignia').length,1);
      if(i===2)assert.equal(b.parts.some(t=>t.kind==='grille mesh'),fine);
      const main=[];
      for(const t of b.parts){
        assert.equal(t.tag,hinged.includes(t.kind)?'bonnet':'bumperF',t.kind);
        if(!t.closed&&t.kind!=='insignia')continue;
        const faces=box(b,t.start,t.closed?t.end:t.start+plate);
        closed(faces);
        main.push([t.kind,faces]);
      }
      assert.ok(main.length>=3);
      if(profile)assert.deepEqual(main,profile);
      else profile=main;
    }
  });
}
test('Hood cuts keep the shared edge, panel tags and later bumper ranges intact',()=>{
  for(const shrink of [false,true]){
    const b=sink('BodyMesh'),cov=[],axle=1.05,hinge=1;
    const paint=[.1,.9,.5],colour=[.9,.25,.1];
    const l=x=>[x,.825,axle],h=x=>[x,.85,axle+.15];
    b.begin('shell',null,false,true);
    b.quad(l(.35),h(.35),h(.58),l(.58),paint);
    b.quad(l(.58),h(.58),h(.745),l(.745),paint);b.end();
    b.pn=[hinge,hinge,0,0];cov.push(0,0,0,0);
    b.tag='bumperF';b.begin('fascia',null,false,true);
    b.tri([0,.41,1.72],[.25,.36,1.71],[.18,.52,1.66],colour);b.end();
    cov.push(3);
    const last=b.p.slice(-9),width=shrink?505:682;
    cut({body:b,D:shrink?{pellam135:true}:{halvik134:true},axles:[[axle]]},hinge,cov,shrink,[[-150,width],[350,width]]);
    const [shell,fascia,hem]=b.parts;
    assert.ok(shell.end>4);assert.equal(shell.end,fascia.start);
    assert.equal(fascia.end,hem.start);
    assert.equal(cov[fascia.start],3);
    assert.equal(b.tag,'bumperF');assert.equal(hem.tag,'bonnet');
    assert.equal(hem.kind,'bonnet joint');assert.equal(hem.end-hem.start,8);
    assert.deepEqual(b.p.slice(fascia.start*9,fascia.end*9),last);
    assert.equal(b.p.length,b.c.length);assert.equal(b.p.length,b.b.length*3);
    assert.equal(b.p.length,b.pn.length*9);
    assert.ok(b.pn.slice(hem.start).every(x=>x===hinge));
    const vertices=[new Set(),new Set()];
    for(let k=0;k<shell.end;k++){
      for(const p of box(b,k,k+1)[0]){
        const side=b.pn[k];
        assert.ok(side?p[0]<=width/1000+1e-8:p[0]>=width/1000-1e-8);
        vertices[side].add(String(p));
      }
    }
    for(let k=hem.start;k<hem.end;k+=4)for(const p of box(b,k,k+1)[0].slice(0,2)){
      assert.ok(vertices.every(set=>set.has(String(p))));
    }
  }
});
test('Only body triangles inside the upper nose are reassigned to the bonnet',()=>{
  const b=sink('BodyMesh'),tone=[.2,.1,.2];
  b.begin('shell',null,false,true);
  for(const [x,y,z]of [[.2,.68,.6],[.2,.58,.6],[.67,.68,.6],[.21,.71,.7],[.2,.68,.58]]){
    b.tri([x,y,1+z],[x+.02,y+.01,1+z],[x,y,1+z+.01],tone);
  }
  b.end();b.pn=[0,0,0,0,4];
  leading({body:b,axles:[[1]]},1,[.541,.63,.67,.604]);
  assert.deepEqual(b.pn,[1,0,0,0,4]);
});
