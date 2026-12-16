'use strict';
// Browser regression and contact sheets. Usage in src/round106/models.md
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ref = require('../src/round106/reference.json');
const origin = 'http://127.0.0.1:' + (process.env.PORT || '8080');
const out = process.env.GALLERY_DIR;
const level = process.env.LEVEL || 'high';
const night = process.argv.includes('--night');
const software = process.argv.includes('--software');
const failures = [];
const report = [];
if (out) fs.mkdirSync(out,{recursive:true});

function prepare({level,night,images}) {
  // Measure the factory rigs without running a race behind the studio.
  frame = () => {};
  Gfx.level = level;
  const T = THREE, scene = new T.Scene();
  const key = new T.DirectionalLight(0xfff1dd,0.86), fill = new T.DirectionalLight(0xd9ebff,0.47);
  key.position.set(4,8,5);
  fill.position.set(-4,4,-5);
  scene.add(new T.HemisphereLight(0xf4f9ff,0x8b8790,0.68),key,fill);
  scene.background = new T.Color(0xc4cbd3);
  const gl = images && new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  if (gl) gl.setSize(800,420);
  const sheet = document.createElement('canvas'), pen = sheet.getContext('2d');
  const rowHeight = 246;
  window.captureCar = ({id,ref,num,total}) => {
    const s = carById(id), r = buildCarMesh(s,false,night);
    const summary = {id, exterior:0, meshes:0, bad:0, collapsed:0, lamps:[], wheelbase:0};
    try {
      const W = r.wheels.map(w=>w.piv.position);
      if (W.length!==4 || W[0].x<=0 || W[2].x<=0 ||
          Math.abs(W[0].x+W[1].x)>1e-5 || Math.abs(W[2].x+W[3].x)>1e-5 ||
          Math.abs(W[0].z-W[1].z)>1e-5 || Math.abs(W[2].z-W[3].z)>1e-5 ||
          Math.abs(W[0].z-W[2].z-s.wb)>1e-4) throw Error(id+' axle placement');
      summary.wheelbase = +(W[0].z-W[2].z).toFixed(5);
      summary.lamps = r.lamps.map(l => l.kind);
      if (r.lamps.some(l=>![...l.p,...l.n].every(Number.isFinite))) throw Error(id+' lamp position');
      if (!s.formula && (!summary.lamps.includes('tail') || summary.lamps.filter(k=>k==='head').length<2)) throw Error(id+' missing lamps');
      r.root.traverse(m=>{
        if (m.name==='BackfireFlame') m.visible=false;
        if (!m.isMesh || !['BodyMesh','GlassMesh','TrimMesh'].includes(m.name)) return;
        const g=m.geometry, P=g.attributes.position.array, idx=g.index?.array;
        const count=(idx ? idx.length : P.length/3)/3;
        summary.meshes++;
        summary.exterior+=count;
        for (const a of Object.values(g.attributes)) for (const x of a.array) if (!Number.isFinite(x)) summary.bad++;
        const gb=g.userData.gb;
        if (gb.pn.length!==count || (gb.cov && gb.cov.length!==count) ||
            gb.parts.some(p=>p.start<0 || p.end>count || p.start>=p.end)) throw Error(id+' panel range');
        for (let i=0;i<count*3;i+=3) {
          const a=3*(idx?idx[i]:i), b=3*(idx?idx[i+1]:i+1), c=3*(idx?idx[i+2]:i+2);
          const u=P[b]-P[a],v=P[b+1]-P[a+1],w=P[b+2]-P[a+2];
          const p=P[c]-P[a],q=P[c+1]-P[a+1],t=P[c+2]-P[a+2];
          if (Math.hypot(v*t-w*q,w*p-u*t,u*q-v*p)<2e-9) summary.collapsed++;
        }
      });
      const check=factoryFor(id).debugInspectCar(id,{car:r,quiet:true});
      summary.shell=check.shell;
      summary.issues=check.issues;
      if (!images) return {summary};
      if (!num) { sheet.width=1200;sheet.height=rowHeight*total; }
      const y=num*rowHeight;
      const bounds=new T.Box3().setFromBufferAttribute(r.root.getObjectByName('BodyMesh').geometry.attributes.position);
      const centre=bounds.getCenter(new T.Vector3()), size=bounds.getSize(new T.Vector3());
      const width=Math.max(1.09*size.z,2.19*size.y,1.74*size.x);
      const camera=new T.OrthographicCamera(-width/2,width/2,0.2625*width,-0.2625*width,0.01,80);
      scene.add(r.root);
      [[0.78,0.31,1],[1,0.045,0],[-0.75,0.28,-1]].forEach(([x,y0,z],j)=>{
        camera.position.set(centre.x+10*x,centre.y+10*y0,centre.z+10*z);
        camera.lookAt(centre);
        gl.render(scene,camera);
        pen.drawImage(gl.domElement,j*400,y,400,210);
      });
      pen.fillStyle='#142235';pen.fillRect(0,y+210,1200,36);
      pen.font='bold 16px sans-serif';pen.fillStyle='#ffce68';
      pen.fillText(String(s.num).padStart(2,'0')+'    '+s.name,16,y+234);
      pen.font='16px sans-serif';pen.fillStyle='#f0f5fc';
      pen.fillText(ref,330,y+234);
      pen.fillText(summary.exterior.toLocaleString('en-US')+' exterior triangles',958,y+234);
      return {summary, image:num===total-1 ? sheet.toDataURL('image/jpeg',0.93).split(',')[1] : null};
    } finally { dropCarMesh(r); }
  };
  return CARS.map(s=>s.id);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
    args:software?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
  try {
    const page=await browser.newPage({viewport:{width:800,height:450}});
    page.on('pageerror',e=>failures.push(e.message));
    await page.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
    await page.addInitScript(()=>localStorage.setItem('sr86.gfx','"vlow"'));
    await page.goto(origin+'/#202/midday/clear',{waitUntil:'domcontentloaded',timeout:90000});
    await page.waitForFunction(()=>typeof G==='object' && G.T,null,{timeout:60000});
    const ids=await page.evaluate(prepare,{level,night,images:!!out});
    assert.deepEqual(ids.sort(),ref.map(q=>q.id).sort());
    for (const cls of new Set(ref.map(c=>c.cls))) {
      const list=ref.filter(q=>q.cls===cls);
      for (const [num,item] of list.entries()) {
        const {summary:q,image}=await page.evaluate(data=>captureCar(data),{...item,num,total:list.length});
        report.push(q);
        if (q.bad || q.collapsed || q.shell.nonManifoldEdges || q.shell.windingConflicts || q.meshes!==3 || !q.exterior || (!night && q.exterior>item.before))
          failures.push({id:q.id,bad:q.bad,collapsed:q.collapsed,meshes:q.meshes,triangles:q.exterior,shell:q.shell});
        if (image) fs.writeFileSync(path.join(out,cls+'.jpg'),Buffer.from(image,'base64'));
        console.log(item.id,q.exterior,q.bad,q.collapsed);
      }
    }
    if (process.env.REPORT) fs.writeFileSync(process.env.REPORT,JSON.stringify(report,null,2));
    assert.deepEqual(failures,[]);
    console.log(report.length+' models passed. Exterior total '+report.reduce((n,q)=>n+q.exterior,0));
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
