const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = require('node:fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

const from=html.indexOf('function beltPanel397(');
const to=html.indexOf('function ckWindows(W, zOff)',from);
assert.ok(from>0 && to>from);
const pick=Function(html.slice(from,to)+';return beltPanel397;')();
const side=[1,-1].flatMap((sd,i)=>[
  {sd,n:i+3,zF:.65,zR:-.42},
  {sd,n:i+5,zF:-.42,zR:-1.291}
]);
const region=(z0,z1)=>({z0,z1,zc:(z0+z1)/2});
const row=(num,sd,z,high,mat,piece,prior,extr=side)=>{
  // Use unequal heights at the two ends of a rising shoulder.
  const f={mat,pts:[[z,.890],[z,.89+high],[z-.035,.91+high],[z-.035,.91]]};
  return pick(num,extr,sd,z,z-.035,.89,.91,f,piece,prior);
};
test('The lower weatherstrip follows the matching front or rear door on both sides',()=>{
  for(let num=9;num<=38;num++){
    for(const [i,sd] of [1,-1].entries()){
      assert.equal(row(num,sd,.3,.008,'body',null,null),3+i);
      assert.equal(row(num,sd,-.7,.017,'body',null,0),5+i);
      assert.equal(row(num,sd,-1.38,.006,'body',null,0),0);
    }
  }
});
test('A framed side window carries its own upper seal and leaves a fixed quarter surround behind',()=>{
  const front=side.filter(d=>d.n<=4);
  for(const num of [13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,31]){
    assert.equal(row(num,1,.08,.31,'black',region(-.435,.61),0,front),3);
    assert.equal(row(num,-1,-.44,.28,'black',region(-1.51,-.46),4,front),0);
  }
});
test('A long shared surround separates at each door and stops at the fixed rear pillar',()=>{
  const seal=region(-1.31,.62);
  for(const sd of [1,-1]){
    const i=sd<0?1:0;
    assert.equal(row(12,sd,.22,.19,'black',seal,0),i+3);
    assert.equal(row(12,sd,-.95,.17,'black',seal,0),i+5);
    assert.equal(row(12,sd,-1.32,.17,'black',seal,0),0);
  }
});
test('The frameless design keeps the roof seal and the tapered rear corner on the body',()=>{
  for(const num of [10,11,28]){
    assert.equal(row(num,1,.25,.052,'black',region(-.455,.62),0),3);
    assert.equal(row(num,1,.25,.286,'black',region(-.455,.62),0),0);
  }
  const tail=region(-1.24775,-.42875);
  assert.equal(row(28,1,-1.23,.032,'black',tail,0),0);
  assert.equal(row(28,-1,-1.07,.032,'black',tail,0),6);
});
test('Keep pane identifiers, screens, upper pillars and unrelated shell designs intact',()=>{
  for(const num of [8,9,10,11,12,14,28,29,32,37,39,52,53]){
    assert.equal(row(num,-1,.1,.014,'glass',region(-.425,.615),4),4);
    assert.equal(row(num,1,.1,.014,'body',{screen:true},0),0);
    assert.equal(row(num,1,.1,.172,'body',null,0),0);
    if(num<9||num>38)assert.equal(row(num,1,.1,.006,'body',null,null),null);
  }
  assert.match(html,/bandPanel=beltPanel397\(S\.num,doors,sd,zA,zB,PA\[7\]\[1\],PB\[7\]\[1\]/);
});
