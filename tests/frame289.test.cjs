'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const core = html.split('<script id="sr86core">')[1].split('</script>')[0];
const {CARS,carShape,shellOf,impactHull289,newDamage,applyHits,dmgSave,dmgLoad,field289,sample289} =
  new Function(core+';return {CARS,carShape,shellOf,impactHull289,newDamage,applyHits,dmgSave,dmgLoad,field289,sample289}')();

test('impact calculation runs in the standalone simulation worker across the fleet',()=>{
  assert.equal(CARS.length,54);
  for(const S of CARS){
    const d=newDamage('real'), car={dmg:d}, h=carShape(S);
    d.hits.push({k:'wall',x:h.hw*.46,y:h.floor+.31,z:h.zf,nx:0,ny:0,nz:-1,dv:12,E:55000,w:-1});
    applyHits(car,S);
    assert.ok(d.dents.length&&d.ver,S.id);
    assert.equal(d.hits.length,0);
    assert.ok(d.dents.every(p=>p.d>0&&p.r>0&&Number.isFinite(p.d)),S.id);
  }
});
test('frame deforms the contact hull, matches a restored save and leaves other instances alone',()=>{
  for(const S of CARS){
    const d=newDamage('real'), h=carShape(S), base=shellOf(S);
    const json=JSON.stringify(base);
    assert.equal(impactHull289(S,d),base);
    assert.equal(field289(S,d),null);
    const points=[
      [h.hw*.55,h.floor+.3,h.zf,0,0,-1,.49],
      [h.hw,h.belt-.1,(h.rzr+h.rzf)*.5,-1,0,0,.2],
      [-h.rw,h.roof,h.rzr,0,-1,0,.16],
      [0,h.floor+.22,h.zr,0,0,1,.42],
      [0,h.floor,0,0,1,0,.08]
    ];
    for(const [x,y,z,nx,ny,nz,depth] of points){
      d.dents.push({x,y,z,nx,ny,nz,r:.73,d:depth,s:22});
      d.ver++;
      const field=field289(S,d), affected=impactHull289(S,d);
      assert.ok(field.max>0&&field.max<=.490001&&field.yielded>0,S.id);
      assert.ok(field.u.every(Number.isFinite),S.id);
      assert.ok(field.F.links.length>3*field.F.count,S.id);
      assert.equal(field289(S,d),field);
      assert.equal(impactHull289(S,d),affected);
      assert.notEqual(base,affected);
      assert.ok(affected.pts.every(p=>p.v.every(Number.isFinite)),S.id);
      assert.ok(affected.traffic.every(p=>p.every(Number.isFinite)),S.id);
      for(const b of affected.boxes)for(let i=0;i<3;i++)assert.ok(b[i]<b[i+3],S.id);
      for(let i=0;i<field.length.length;i++){
        const l=field.F.links[i].len;
        assert.ok(l>0&&field.length[i]>=.38*l&&field.length[i]<=1.32*l,S.id);
      }
      const a=sample289(field,x,y,z,[0,0,0]);
      assert.ok(a.every(Number.isFinite));
      if(d.ver===1)assert.ok(a[2]<0,S.id);
    }
    const save=dmgSave(d),clone=dmgLoad(save,'real');
    assert.ok(!JSON.stringify(save).includes('massInv'));
    assert.deepEqual(field289(S,d).u,field289(S,clone).u);
    assert.deepEqual(impactHull289(S,d).pts,impactHull289(S,clone).pts);
    assert.equal(JSON.stringify(base),json,S.id);
    assert.equal(impactHull289(S,newDamage('real')),base);
    assert.equal(impactHull289(S,{...d,mode:'off'}),base);
    assert.equal(impactHull289(S,{...d,mode:'visual'}),base);
    d.dents=[];d.ver++;
    assert.equal(field289(S,d),null);
    assert.equal(impactHull289(S,d),base);
  }
});
test('concentrated tensile loads can release cross braces without negative rest lengths',()=>{
  let tears=0;
  for(const S of CARS){
    const d=newDamage('real'),h=carShape(S);
    for(const sign of [-1,1]){
      d.dents.push({x:sign*h.hw*.7,y:h.floor+.25,z:h.zf,nx:sign*.78,ny:.6,nz:-.16,r:.6,d:.58,s:39});
    }
    const f=field289(S,d);
    tears+=f.tears;
    assert.ok(f.length.every(n=>n>0));
    assert.ok(f.u.every(Number.isFinite));
  }
  assert.ok(tears>0);
});

test('an offset hit loads the unsupported middle of a crossmember',()=>{
  const code=html.slice(html.indexOf('function endLoad289('),html.indexOf('function dent169('));
  const stop=new Function('clamp',code+';return beamStops289;')((v,lo,hi)=>Math.min(hi,Math.max(lo,v)));
  for(const side of [-1,1]){
    const orig=new Float32Array([-.58,.34,2*side,.58,.34,2*side,.58,.44,2*side]);
    const mm={orig,parts:[{kind:'box',group:'bay',start:0,end:1}]};
    const a=orig.slice(),state={F:{H:{zf:2.08,zr:-2.08}},axial:[{x:.21,y:.39,z:2.06*side,nz:-side,r:.53,d:.31}]};
    stop(state,mm,a);
    assert.ok((a[2]-a[5])*side>0);
    assert.ok((a[2]*.32+a[5]*.68)*side<1.73);
    assert.ok(a.every(Number.isFinite));
  }
});
