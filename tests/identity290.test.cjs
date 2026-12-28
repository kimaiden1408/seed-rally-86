'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const html=readFileSync(path.join(__dirname,'../index.html'),'utf8');
// This round studies the original 2004 fleet reference separately from the 2005 update.
const history={...require('../src/round290/research.json'),...require('../src/round305/research.json')};
const core=html.split('<script id="sr86core">')[1].split('</script>')[0];
const cars=new Function(core+';return CARS')();
const brands=/\b(?:Audi|Peugeot|Ford|Subaru|Mitsubishi|Nissan|Toyota|Ferrari|Lancia|BMW|Mazda|Citro[eë]n|Hyundai|Kia|Opel|Fiat|Abarth|[SŠ]koda|Mercedes|Renault|Prodrive|Porsche|Sparco|Sabelt|Recaro|Michelin|Bilstein|Dunlop|Goodyear|Mobil 1|Bosch|Marelli|Ralliart|Cosworth|Brembo|Sadev|Dellorto|Weber|Ricardo|Pirelli|Castrol|Marlboro)\b/i;
test('Technical cards keep the game names, year, notes and no manufacturer URLs',()=>{
  const known=cars.filter(c=>c.period);
  assert.equal(known.length,50);
  assert.equal(Object.keys(history).length,known.length);
  assert.equal(new Set(cars.map(c=>c.name)).size,cars.length);
  for(const c of cars){
    assert.doesNotMatch(JSON.stringify(c),brands,c.name);
    if(!c.period)continue;
    const p=c.period,r=history[c.id];
    assert.equal(p.model,c.name);
    assert.equal(r.name,c.name);
    assert.equal(p.year,r.year);
    assert.notEqual(p.model,r.model);
    assert.deepEqual(p.links,[]);
    assert.ok(p.detail.length>=25&&!/https?:/i.test(p.detail));
    assert.ok(r.links.length&&r.links.every(s=>/^https?:/.test(s)),c.id);
  }
});
test('No commercial labels in the lettered panels, casting legends, tyre list or instrument sheets',()=>{
  const inputs=html.split('\n').filter(l=>l.length<5000&&!l.trim().startsWith('//'));
  const script=inputs.join('\n');
  for(const row of inputs){
    for(const [,label] of row.matchAll(/'([a-z0-9 –•.-]{2,48})'/ig)){
      if(label==='ford')continue; // water crossing
      assert.doesNotMatch(label,brands);
    }
  }
  assert.doesNotMatch(script,/['"](?:MOMO|HALDA|VEGLIA|JAEGER|SPEEDPILOT|CORALBA|TRIPMASTER|VDO|OMP|INTEGRALE|TWINMASTER|STACK)['"]/);
  assert.doesNotMatch(html,/Formula Ford|Fórmula Ford|Formule Ford|Formel Ford|포뮬러 포드|福特方程式/);
});
test('Stamped emblems use distinct finite paths, a single panel and no collapsed faces',()=>{
  const {marks290,crest290}=new Function(html.slice(html.indexOf('const marks290='),html.indexOf('function bossStamp290('))+';return {marks290,crest290}')();
  const names=Object.keys(marks290);
  assert.ok(names.length>=23);
  assert.equal(new Set(names.map(n=>marks290[n][2])).size,names.length);
  for(const key of names)for(const relief of [false,true]){
    let active=false,count=0;
    const sink={
      begin(){assert.ok(!active);active=true},end(){assert.ok(active);active=false;},
      tri(a,b,c,k){
        assert.ok(active&&[...a,...b,...c,...k].every(Number.isFinite),key);
        assert.ok(Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))>1e-9,key);
        count++;
      },
      quad(a,b,c,d,k){this.tri(a,b,c,k);this.tri(a,c,d,k)}
    };
    crest290(sink,key,(x,y,d)=>[x,y,d*.001-.09*x*x],.038,.023,[0,0,-1],relief);
    assert.ok(!active&&count>=3&&count<40,key);
  }
});
