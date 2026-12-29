'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const recorder=require('./mesh-recorder.cjs');
function component(name){
  const begin=source.indexOf('function '+name+'('),end=source.indexOf('\n}',begin);
  assert.ok(begin>0&&end>begin,name);
  return source.slice(begin,end+2);
}
const [rim,shelf,eight,arch]=new Function(['rim247','coShelf342','coEight342','sweep219','coWell342','arch247','maxiOpening248']
  .map(component).join('\n')+';return [rim247,coShelf342,coEight342,arch247]')();

test('Corbeau door number follows the skin and has two independent open counters',()=>{
  for(const side of [-1,1]){
    const s=recorder();
    eight(s,(x,y)=>[side*(.718-.08*y*y),y+.56,.08-side*x],{});
    assert.equal(s.faces.length,40);
    const rings=s.loops();
    assert.deepEqual(rings.map(r=>r.length).sort((a,b)=>a-b),[10,10,18]);
  }
});

test('Corbeau filter shelf is closed with three through holes',()=>{
  const s=recorder(),top={},edge={},R=-.9234;
  shelf(s,R,top,edge);
  assert.equal(s.loops().length,0);
  const skin=recorder();
  for(const {a,b,c,k,nr}of s.faces)if(k===top){
    assert.ok(nr[1]>0);
    skin.tri(a,b,c,k);
  }
  const loops=skin.loops();
  assert.equal(loops.length,4);
  const holes=loops.filter(q=>q.length===8).sort((a,b)=>a[0][0]-b[0][0]);
  assert.equal(holes.length,3);
  for(const [i,q]of holes.entries())for(const [x,y,z]of q){
    assert.equal(y,.446);
    assert.ok(Math.abs(Math.hypot(x+.469-i*.094,z-R+.445)-.022)<1e-6);
  }
});

test('Corbeau 15 inch rims have twenty through windows, stepped offset and four bolts on both sides',()=>{
  for(const sd of [-1,1])for(const back of [false,true])for(const high of [false,true]){
    const s=recorder(),pt=(x,r,a)=>[sd*x,r*Math.sin(a),r*Math.cos(a)];
    rim(s,pt,.1,.1905,{rim:{}},back,high);
    const loops=s.loops();
    assert.equal(loops.filter(x=>x.length===4).length,20);
    assert.equal(loops.filter(x=>x.length===40).length,1);
    const studs=loops.filter(p=>p.length===6&&Math.hypot(p[0][1],p[0][2])>.0251);
    assert.equal(studs.length,4);
    for(const ring of studs){
      const center=ring.reduce((p,q)=>p.map((x,i)=>x+q[i]/6),[0,0,0]);
      assert.ok(Math.abs(Math.hypot(center[1],center[2])-.049)<1e-7);
      assert.ok(Math.abs(sd*center[0]-(.1-(back?.042:.026)+(high?.001:.007)))<1e-7);
    }
    assert.ok(s.faces.length<=(high?600:360));
  }
});

test('Rally computer and relay plate carry the original team lettering',()=>{
  const script=source.split('\n').filter(l=>l.length<6000&&!l.trim().startsWith('//')).join('\n');
  assert.doesNotMatch(script.replaceAll(/\s/g,''),/terratrip|sabelt|michelin|marchal|arcotroni[cx]|speedline|bilstein|dunlop|bridgestone|valeo|pirelli|brembo/i);
  const panel=component('coPrint249');
  assert.ok(panel.includes('C O R B E A U')&&panel.includes('SR 8'));
});

test('All Corbeau hatch lettering lies over the painted panel between the lights',()=>{
  const [draw,point]=new Function(component('mark228')+'\n'+component('coBadge342')+
    ';return [mark228,coBadge342]')();
  const s=recorder(),zr=-1.4754;
  draw(s,'CORBEAU',(u,v)=>point(u,v,zr),{},0);
  assert.equal(s.faces.length,90);
  for(const {a,b,c} of s.faces)for(const [x,y,z] of [a,b,c]){
    assert.ok(Math.abs(x)<.53);
    assert.ok(y>.661&&y<.766);
    const min=zr+.016+(y-.661)*59/111;
    assert.ok(min-z>.001&&min-z<.004);
  }
});
