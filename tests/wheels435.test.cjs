'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const cut=k=>{
  const a=src.indexOf('function '+k+'(');
  assert.notEqual(a,-1);
  return src.slice(a,src.indexOf('\n}',a)+2);
};
const {rolling435,select150}=new Function(cut('rolling435')+'\n'+cut('select150')+'\nreturn {rolling435,select150}')();
const layouts=JSON.parse(src.match(/const wheelRuns435 = (\{[^;]+\});/)[1]);

test('each distant tyre closes on itself using only vertices from its own axle end',()=>{
  assert.ok(Object.keys(layouts).length>=4);
  for(const [signature,rows] of Object.entries(layouts)){
    const actual=new Uint32Array(Number(signature.split('_')[0])*3);
    for(let i=0;i<actual.length;i++)actual[i]=i;
    assert.ok(rows.length>=4);
    let prev=0;
    for(const row of rows){
      const [start,end,a,b,d,hub,side]=row;
      assert.ok(prev<=start&&end>start&&end*3<=actual.length);
      assert.equal(Math.abs(side),1);
      assert.ok(a.length>=10&&a.length===b.length&&a.length===d.length);
      for(const x of [...a,...b,...d,hub])assert.ok(x>=0&&Number.isInteger(x)&&x<3*(end-start));
      const data=rolling435(actual,[row]);
      const edges=new Set(),vertices=new Set(data);
      for(let i=0;i<data.length;i+=3)for(let j=0;j<3;j++){
        const x=data[i+j],y=data[i+(j+1)%3];
        assert.ok(x>=start*3&&x<end*3&&x!==y);
        assert.ok(!edges.has(x+','+y));edges.add(x+','+y);
      }
      for(const edge of edges)assert.ok(edges.has(edge.split(',').reverse().join(',')));
      assert.equal(vertices.size-edges.size/2+data.length/3,2);
      prev=end;
    }
  }
});
test('switching the road sector retains each rolling index once and leaves the source unchanged',()=>{
  const row=[1,8,[0,1,2],[3,4,5],[6,7,8],9,-1];
  const source=Uint16Array.from({length:84},(_,i)=>83-i);
  const frozen=source.slice(),rolling=rolling435(source,[row]);
  const bits=new Uint32Array(84);bits[0]=0xff00ff00;bits[28]=0xffffffff;
  const full=[0,1,2].map(()=>({index:{array:source}}));
  const far=full.map(()=>({index:{array:new Uint16Array(84),updateRange:{}},setDrawRange(s,n){this.used=n;}}));
  const q={full,far,bits,rolling};
  for(let k=31;k>=0;k--){
    select150(q,k);
    const skip=(bits[0]>>>k&1)*3;
    assert.equal(far[0].used,skip+rolling.length);
    assert.deepEqual(far[0].index.array.slice(skip,skip+rolling.length),rolling);
    assert.equal(far[1].used,3);
    assert.equal(far[2].used,0);
  }
  assert.deepEqual(source,frozen);
});
