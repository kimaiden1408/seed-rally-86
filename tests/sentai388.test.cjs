'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const html=require('node:fs').readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
function section(first,last='\n}'){
  const i=html.indexOf(first),j=html.indexOf(last,i+first.length);
  assert(i>=0&&j>i,first);
  return html.slice(i,j+(last==='\n}'?2:0));
}
const {facets,base,signals,segments,seat,cut,tail}=Function([
  section('const LAMP_KIND =','\n'),section('const lens113 =','const lens108 ='),
  section('function stTail256('),section('function stFacets261('),section('function clipConvex('),
  section('function lamp37Faces(','const lamp37Big'),section('function lampSegments('),section('function signalCells380('),section('function signalPoints380('),
  section('function stSeat388('),section('function stRecess388('),
  'return {facets:stFacets261,base:lens113.sentai_gt4,signals:signalCells380,segments:lampSegments,seat:stSeat388,cut:stRecess388,tail:stTail256};'
].join('\n'))();
test('Sentai · original lamp contact points stay inside the quarter while the deck and bumper stay fixed',()=>{
  const r=-2.36775;
  const points=[[.58,.531,.069],[.58,.748,.069],[.58,.918,.069],[.2,.748,.03],[.833,.711,.3865]];
  const p=points.concat(points.map(([x,y,z])=>[-x,y,z])).flatMap(([x,y,z])=>[x,y,z+r]);
  const original=p.slice();
  cut({p,parts:[{kind:'shell',start:0,end:3}]},r);
  assert.ok(p[5]-original[5]>.04&&p[5]-original[5]<.07);
  for(let j=0;j<10;j++){
    assert.equal(p[j*3],original[j*3]);
    assert.equal(p[j*3+1],original[j*3+1]);
    assert.equal(p[j*3+2],p[(j+5)%10*3+2]);
  }
  for(const i of [0,2,3,4])assert.equal(p[i*3+2],original[i*3+2]);
  for(const x of [.31,.42,.6,.74])for(const y of [.56,.64,.74,.83])
    for(let i=0;i<410;i++)assert.ok(seat(x,y,i*.001)>=0&&seat(x,y,i*.001)<=.092);
});
test('Sentai · two red bulbs flank each reverse window and only the main amber cell carries a filament',()=>{
  const contour=Function(section('const outline114={')+';return outline114.sentai_gt4.tail;')();
  for(const sd of [1,-1]){
    const w=.54588,h=.145;
    const path=contour.map(([x,y])=>[x*w/100,y*h/100]);
    const l={kind:'tail',p:[sd*.544,.748,-2.213],cells:base,facets:facets(sd,w,h,path,base)};
    const a=segments([l]);signals({num380:10},a);
    const bulbs=g=>a.filter(t=>t.g===g&&t.bulb).map(t=>t.bulb[0]*sd);
    const red=bulbs(3),rev=bulbs(4),amber=bulbs(sd>0?10:11);
    assert.equal(red.length,2);assert.equal(rev.length,1);assert.equal(amber.length,1);
    assert.ok(red[0]<rev[0]&&rev[0]<red[1]&&red[1]<amber[0]);
    assert.deepEqual(a.filter(t=>t.g>9).map(t=>t.optic),['stSignal','stRibs']);
    assert.ok(a.filter(t=>t.g===3).every(t=>t.optic==='stPair'));
    assert.equal(a.filter(t=>t.g===(sd>0?11:10)).length,0);
    const u=tail(sd,w,h).bend.us;
    const join=sd*w*(base.at(-1)[2]-.5);
    assert.ok(u.some(x=>Math.abs(x-join)<1e-6));
  }
});
test('Sentai · red, amber and ribbed reflector tiles have separate filtering gutters at both sizes',()=>{
  const layout=Function('lamp37Big','cnv',section('const LENS_U =','  const rgba = (r, gg, b, a) =>')+
    'return {cells,Gp,W,half};}return lensCanvas();');
  for(const big of [false,true]){
    const {cells,Gp,W,half}=layout(()=>big,()=>[]);
    for(const k of ['stPair','stSignal','stRibs','tref']){
      const {x,y,w,h}=cells[k];
      assert.ok(w>=30&&h>=38&&x>=Gp&&y>=Gp&&x+w+Gp<=W&&y+h+Gp<=half);
      for(const [name,q]of Object.entries(cells))if(name!==k)
        assert.ok(x+w+2*Gp<=q.x||q.x+q.w+2*Gp<=x||y+h+2*Gp<=q.y||q.y+q.h+2*Gp<=y,k+' / '+name);
    }
  }
});
