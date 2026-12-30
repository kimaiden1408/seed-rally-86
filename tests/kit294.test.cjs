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

test('a stripe crossing an opening stays split between the door and the fixed quarter',()=>{
  const {ckSink,kitPaint294,mount155}=new Function([
    ...['ckSub','ckCross','ckDot'].map(n=>cut('const '+n+' =',';')),
    ...['ckFace106','ckSink','kitPaint294','mount155'].map(n=>cut('function '+n+'(','\n}')),
    'const DETACH={};return {ckSink,kitPaint294,mount155}'
  ].join('\n'))();
  const body=ckSink('BodyMesh'),trim=ckSink('TrimMesh'),ink=[.1,.2,.3];
  body.panelOf=(a,b,c)=>a[2]+b[2]+c[2]>0?3:0;
  body.partPanel=()=>3;
  body.begin('shell',null,false,true);
  for(const t of [0,-.2]){
    body.quad([.8,.3,t+.2],[.8,.3,t],[.8,.7,t],[.8,.7,t+.2],ink);
  }
  body.end();
  body.tag='kitBody136';
  const paint=kitPaint294({body,axles:[[1]]},1);
  paint('side graphic',[[.835,.34,.56],[1.11,.43,.62]],ink);
  const mark=body.parts.at(-1);
  assert.equal(mark.kind,'side graphic');
  const span=body.pn.slice(mark.start,mark.end);
  assert.deepEqual([...new Set(span)].sort(),[0,3]);
  // Position the uncut edge slightly off the body seam. A centre-based
  // fitting assignment would send some of the rear paint with the door.
  mount155('pavane_2s',{body,trim,D:{}},[{id:'hood',n:1,z0:.4},
    {id:'tail',n:2,z0:-.4,hatch:true},{id:'doorFL',n:3,sd:1,zF:.3,zR:-.08}],[],[]);
  assert.deepEqual(body.pn.slice(mark.start,mark.end),span);
  for(let i=mark.start;i<mark.end;i++){
    const z=body.p[9*i+2]+body.p[9*i+5]+body.p[9*i+8];
    assert.equal(body.pn[i],z>0?3:0);
  }
});

test('Dash materials share one dial height when a four-gauge cluster opens the extra row',()=>{
  const code=html.slice(html.indexOf('  static dashLighting(m) {'),html.indexOf('    m.onBeforeCompile = sh => {',html.indexOf('  static dashLighting(m) {')));
  const mock=()=>({drawImage(){}});
  const real={image:{width:2560,height:1024,getContext:mock}};
  let faces=0;
  const context=new Function('document','THREE','ckScrGLSL','lkDrawDials','fasciaAtlas109','texture',
    'class RallyCarKit { static dialTexture(){return texture} static screenTexture(){return null}\n'+code+'}}\n'+
    cut('function lkDialTex(dash) {','\n}')+
    '\nreturn {add(){const m={userData:{}};RallyCarKit.dashLighting(m);return m.userData.dash},extend:lkDialTex}')(
      {createElement(){return {getContext:mock}}},{Vector4:class{}},()=>'',()=>faces++,()=>{},real);
  const a=context.add(),b=context.add();
  assert.equal(a.dh.value,1);
  context.extend(b);
  const c=context.add();
  context.extend(c);
  for(const m of [a,b,c]){
    assert.equal(m.tex.value,real);
    assert.equal(m.dh.value,real.image.height/1024);
    assert.equal(m.dh.value,1.25);
  }
  assert.equal(faces,1);
});

test('Corvid night lamps stay with the bonnet pod or bumper when their mount comes off',()=>{
  const mount=new Function(cut('function mount155(','\n}')+'return mount155;')();
  const panels=[{id:'hood',n:1,z0:.5},{id:'boot',n:2,z0:-1.9}];
  const ctx={D:{},body:{parts:[],p:[]},trim:{parts:[],p:[]},zOff:-.29628};
  const lamps=[];
  for(const side of [-1,1]){
    for(const [kind,x,y,panel,fitting] of [
      ['aux',.116,.641,1,'lightPod'],['aux',.332,.581,1,'lightPod'],
      ['aux',.458,.302,0,'bumperF'],['fog',.609,.289,0,'bumperF'],
      ['head',.547,.57,0,''],['tail',.638,.799,0,'']
    ])lamps.push({kind,p:[side*x,y,kind==='tail'?-2.07:1.76],w:.19,panel,fitting});
  }
  lamps.push({kind:'tail',p:[0,.922,-2.12],w:.214,panel:2,fitting:''});
  mount('corvid_f2',ctx,panels,lamps,[]);
  assert.equal(new Set(lamps.map(l=>l.key155)).size,lamps.length);
  for(const l of lamps){
    assert.equal(l.fitting155,l.fitting);
    assert.equal(l.panel155,l.panel);
  }
});
