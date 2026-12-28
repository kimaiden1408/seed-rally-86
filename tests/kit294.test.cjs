'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function cut(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i+start.length);
  assert.ok(i>0&&j>i,start);
  return html.slice(i,j+end.length);
}
const {kitArc294,KIT136,F2_LANDMARKS}=new Function([
  cut('const rz =',';'),
  cut('const F2_LANDMARKS = {','\n};'),
  cut('const KIT136 = {','\n};'),
  cut('function kitArc294(','\n}'),
  'return {kitArc294,KIT136,F2_LANDMARKS}'
].join('\n'))();
const cars=new Function(html.split('<script id="sr86core">')[1].split('</script>')[0]+';return CARS')();
const near=(a,b,eps=.00011)=>assert.ok(Math.abs(a-b)<eps,a+' ≠ '+b);
test('Corvid coupe retains its axle reference, spoiler width and mixed wheel pattern',()=>{
  const K=KIT136.corvid_f2;
  near(cars.find(c=>c.id==='corvid_f2').wb,2.469);
  assert.deepEqual(K.wing,[1100,170,170]);
  assert.deepEqual([K.spokes,K.rearSpokes,K.nuts],[18,6,4]);
  assert.equal(K.shape.rearLid,'boot');
});
for(const [id,K] of Object.entries(KIT136))if(K.arc294){
  const A=K.arc294,M=K.landmarks;
  const D=kitArc294(F2_LANDMARKS[id],K);
  const rows=D.sail294,crown=D.crown294;
  test(id+' rails are continuous and both panes meet the screen extents',()=>{
    for(const [i,pt] of [[0,M.cowl],[A.top,M.wsTop]]){
      near(rows[i][0],F2_LANDMARKS[id].wb*.5-pt[0]);
      near(rows[i][6],pt[1]);
    }
    for(const [i,j,p] of [[0,A.top,0],[A.base,A.rear,1]]){
      const pane=D.arcScreens294[p];
      const [[z0,,,w0,,,y0],[z1,,,w1,,,y1]]=[rows[i],rows[j]];
      near(pane.zBase,crown(z0,w0,y0,y0,0,0)[2]);
      near(pane.zTop,crown(z1,w1,y1,y1,0,0)[2]);
      near(pane.wBase,w0*2);near(pane.wTop,w1*2);
      assert.ok(pane.yTop>pane.yBase+.14);
      assert.ok(Math.abs(z0-pane.zBase)>.01);
    }
  });
  test(id+' curved glass has mirrored edges and never folds back along the loft',()=>{
    for(let t=0;t<=1;t+=.0625){
      let prev=Infinity;
      for(const [z,rail,ey,w,y,,h] of rows){
        assert.ok(rail>w&&y>ey&&h>=y);
        const [x0,y0,z0]=crown(z,w,y,h,t,.1);
        const [x1,y1,z1]=crown(z,w,y,h,-t,.1);
        near(x0,-x1);near(y0,y1);near(z0,z1);
        assert.ok(prev>z0);
        if(t===1){near(x0,w);near(y0,y);near(z0,z+.1)}
        prev=z0;
      }
    }
  });
}
