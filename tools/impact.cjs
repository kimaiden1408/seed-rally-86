'use strict';
// Optional Playwright regression on the actual client. Run with a bundled
// Chromium or CHROMIUM_PATH. No stage, timers, external hosts or network.
// Use node tools/impact.cjs [id ...] to limit the check to particular cars.
const fs=require("node:fs"),path=require("node:path"),{chromium}=require("playwright");
const root=path.resolve(__dirname,'..');
async function lab(src=path.join(root,'index.html')){
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-angle=swiftshader','--js-flags=--expose-gc']});
 try{
 const p=await b.newPage({viewport:{width:1152,height:648}});
 const failures=[];
 await p.addInitScript(()=>{localStorage.setItem('sr86.gfx','"vlow"');window.requestAnimationFrame=()=>1;});
 p.on('pageerror',e=>{failures.push(e.message);console.error('ERR',e.stack?.slice(0,550))});
 p.on('console',m=>{if(m.type()==='error'&&!/WebSocket/.test(m.text()))console.error('console',m.text().slice(0,370))});
 let body=fs.readFileSync(src,'utf8');
 body=body.replace('\ninit();\n</script>','\nCarLights.init();\n</script>');
 await p.route('**/*',r=>{const u=r.request().url();
 if(u==='http://localhost/')return r.fulfill({body,contentType:'text/html'});
 if(u.includes('three.r128.min.js'))return r.fulfill({path:root+'/vendor/three.r128.min.js',contentType:'application/javascript'});
 if(u.endsWith('config.js'))return r.fulfill({body:''});return r.fulfill({status:200,body:''})});
 await p.goto('http://localhost/',{waitUntil:'domcontentloaded',timeout:320000});
 await p.evaluate(()=>{frame=()=>{};Gfx.level='high';Damage.mode='real';G.shake=0;G.T=null;Debris.group=new THREE.Group();Particles.spawn=()=>{};});
 return {b,p,failures};
 }catch(e){await b.close();throw e}
}
const impact=({id,num,level,night})=>{
 const S=G.spec;
 function get(){
   const r=buildCarMesh(S,false,night);
   CarLights.glowFor(r);const t=performance.now();CarDmg.prep(r,S);r.prepMs=performance.now()-t;
   return r;
 }
 const r=get(),H=r.dv,d=newDamage('real'),h=carShape(S),bad=[],gm=H.M.find(m=>m.glass),time=[];
 function mark(lbl){
   const t=performance.now();
   CarDmg.deform(r,d,true);
   time.push([lbl,+(performance.now()-t).toFixed(1)]);
   if(r.mech){
     MechParts.sync(r,r.mech,null);
     const g=r.mech.mesh.geometry;
     if(!g.attributes.position.array.every(Number.isFinite)||!g.attributes.normal.array.every(Number.isFinite))bad.push(lbl+' running gear');
   }
   for(const m of H.M){
     const a=m.g.attributes.position.array;
     if(!a.every(Number.isFinite))bad.push(lbl+' finite '+m.m.name);
     let rigid=0,gone=0;
     for(let t=0;t<m.gone.length;t++){
       const j=t*9;
       if(m.gone[t]){
         if(a[j]!==a[j+3]||a[j+1]!==a[j+4]||a[j+2]!==a[j+5]||a[j]!==a[j+6]||a[j+1]!==a[j+7]||a[j+2]!==a[j+8])gone++;
       }else for(let v=t*3;v<t*3+3;v++)if(m.rigid[v]&&a[v*3]!==m.orig[v*3])rigid++;
     }
     for(const plate of m.plates289||[]){
       if(plate.indices.some(i=>m.gone[i/9|0]))continue;
       const j=plate.anchors[0],o=m.orig;
       for(const i of plate.indices){
         const d0=Math.hypot(o[i]-o[j],o[i+1]-o[j+1],o[i+2]-o[j+2]);
         const d1=Math.hypot(a[i]-a[j],a[i+1]-a[j+1],a[i+2]-a[j+2]);
         if(Math.abs(d1-d0)>.00001){bad.push(lbl+' plate drift');break}
       }
     }
     if(gone||rigid)bad.push([lbl,m.m.name,gone,rigid].join('/'));
   }
 }
 function area(g){
   const a=g.attributes.position.array,I=g.index?.array,n=I?.length||a.length/3;
   let sum=0;
   for(let j=0;j<n;j+=3){
     const b=3*(I?I[j]:j),u=3*(I?I[j+1]:j+1),v=3*(I?I[j+2]:j+2);
     const x=a[u]-a[b],y=a[u+1]-a[b+1],z=a[u+2]-a[b+2],dx=a[v]-a[b],dy=a[v+1]-a[b+1],dz=a[v+2]-a[b+2];
     sum+=Math.hypot(y*dz-dy*z,z*dx-dz*x,x*dy-dx*y)*.5;
   }
   return sum;
 }
 let glass={},shape={},diff=0,err=0,first=0;
 try{
  if(r.screen&&gm){
    const g=gm.g;
    let base=area(g);
    CarDmg.holeScreen(r,.5,.54,.076,true,111.27);
    mark('hole');
    let hole=area(gm.m.geometry);
    const saved=CarDmg.save(r);
    if(!saved.any)bad.push('save hole');
    if(!(base-hole>.003&&base-hole<.038))bad.push('first glass cut '+(base-hole));
    const arr=gm.m.geometry;
    arr.addEventListener('dispose',()=>first++);
    for(let i=1;i<7;i++)CarDmg.holeScreen(r,.22+.112*i,.58-.02*i,.091,true,131.7*i);
    mark('glass');
    const second=area(gm.m.geometry);
    glass={base,hole,second,tris:g.attributes.position.count/3,cut:gm.m.geometry.index?.count/3,first,ws:H.panes.ws.length};
    if(!(second<hole&&H.holes.length===6&&first===1))bad.push('multiple glass cuts');
  }else if(!S.formula)bad.push('no windscreen');
  const sets=[[.52*h.hw,h.floor+.32,h.zf,.02,.07,-1,.46,.68],[h.hw,h.belt-.125,(h.rzr+h.rzf)*.5,-1,0,0,.18,.69],[-h.rw,h.roof,h.rzr,.1,-1,0,.16,.68]];
  for(let [x,y,z,nx,ny,nz,dep,radius] of sets){
    d.ver++;d.dents.push({x,y,z,nx,ny,nz,r:radius,s:36,d:dep});
    mark('dent'+d.ver);
  }
  const prev=d.dents[0];prev.x-=.24;prev.d=.5;d.ver++;
  mark('moved');
  const st=H.shape289;
  if(!st||!(st.max>0)||!st.u.every(Number.isFinite))bad.push('structure');
  shape={links:st.F.links.length,nodes:st.F.count,yielded:st.yielded,tears:st.tears,max:st.max,contacts:H.hold?.n,panels:H.panels.length};
  const ho=shellOf(S),deformed=impactHull289(S,d);
  if(deformed===ho||!deformed.pts.some((p,t)=>p.v.some((u,k)=>u!==ho.pts[t].v[k])))bad.push('collision hull');
  const f=H.fits.find(f=>f.tag==='bumperF')||H.fits[0];
  if(f)CarDmg.detach(r,f,null,true);
  if(H.panels.length){
    const q=H.panels.find(p=>/door|bonnet/.test(p.P.id))||H.panels[0];
    q.st='loose';q.th=.34;CarDmg.panelLift(r,q);CarDmg.panelPose(q);
  }
  mark('loose');
  const v=JSON.parse(JSON.stringify(CarDmg.save(r)));
  const r2=get(),d2=dmgLoad(dmgSave(d),'real');
  try{
    CarDmg.restore(r2,v,d2,true);
    const h2=r2.dv;
    for(let k=0;k<H.M.length;k++){
      const m=H.M[k],m2=h2.M[k],a=m.m.geometry.attributes.position.array,b=m2.m.geometry.attributes.position.array;
      if(a.length!==b.length)bad.push('different replay topology');
      else for(let t=0;t<a.length;t++)if(!m.gone[t/9|0]&&!m2.gone[t/9|0])diff=Math.max(diff,Math.abs(a[t]-b[t]));
      if(m.gone.some((n,t)=>n!==m2.gone[t]))bad.push('gone mismatch '+m.m.name);
    }
    if(!(diff<.0002))bad.push('replay delta '+diff.toFixed(6));
  }finally{dropCarMesh(r2)}
  if(gm&&r.screen){
    CarDmg.screenOut(r,true);mark('out');
    if(gm.m.geometry!==gm.g||gm.cut)bad.push('screen not released');
  }
  d.dents=[];d.ver++;mark('flatten');
  if(H.shape289||impactHull289(S,d)!==ho)bad.push('service frame');
  for(const m of H.M)for(let i=0;i<m.orig.length;i++)if(!m.gone[i/9|0])err=Math.max(err,Math.abs(m.g.attributes.position.array[i]-m.orig[i]));
  if(err>.0001)bad.push('repair '+err.toFixed(4));
 }catch(e){bad.push(e.stack.slice(0,415))}
 finally{dropCarMesh(r)}
 const bytes=H.hold?Object.values(H.hold).reduce((s,a)=>s+(a?.byteLength||0),0)+H.hold.vid.reduce((s,a)=>s+(a?.byteLength||0),0):0;
 return {id,num,level,night,time,glass,shape,diff,err,bad,bytes,prepMs:r.prepMs,log:[shape.contacts,shape.nodes,shape.yielded,glass.tris,glass.cut,'mean',Math.round(time.reduce((s,t)=>s+t[1],0)/time.length),'d',diff.toFixed(5),'r',err.toFixed(5),...bad].join(' ')};
};
(async()=>{
  const only=process.argv.slice(2);
  const {p,b,failures}=await lab();
  try{
    const cars=await p.evaluate(()=>CARS.map(({num,id,cls})=>({num,id,cls})));
    if(only.some(k=>!cars.some(s=>s.id===k)))throw Error('Unknown vehicle id');
    for(const s of cars){
      if(only.length&&!only.includes(s.id))continue;
      for(const level of ['high','vlow']){
        await p.evaluate(({level,id})=>{Gfx.level=level;G.spec=carById(id)},{level,id:s.id});
        const result=await p.evaluate(impact,{...s,level,night:level==='vlow'});
        for(const err of result.bad)failures.push(s.id+' '+level+' '+err);
        console.log(JSON.stringify(result));
      }
      if(s.num%6===0)await p.evaluate(()=>window.gc?.());
    }
    if(failures.length)throw Error(failures.join('\n'));
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
