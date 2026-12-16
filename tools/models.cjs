'use strict';
// Browser regression and contact sheets. Usage in src/round106/models.md and src/round109/README.md
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ref = require('../src/round106/reference.json');
const origin = 'http://127.0.0.1:' + (process.env.PORT || '8080');
const out = process.env.GALLERY_DIR;
const level = process.env.LEVEL || 'high';
const bodywork = process.argv.includes('--bodywork');
const cabin = process.argv.includes('--cabin');
const groupB = cabin || bodywork || process.argv.includes('--group-b');
const night = process.argv.includes('--night');
const software = process.argv.includes('--software');
const failures = [];
const report = [];
if (out) fs.mkdirSync(out,{recursive:true});

function prepare({level,night,images,groupB,bodywork,cabin}) {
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
  if (bodywork && gl) {
    gl.toneMapping=T.CustomToneMapping;gl.toneMappingExposure=0.94;
    key.intensity=0.69;fill.intensity=0.53;
    scene.children[0].intensity=0.57;
    scene.background=new T.Color(0xadbac8);
  }
  const sheet = document.createElement('canvas'), pen = sheet.getContext('2d');
  const rowHeight = 246;
  window.captureCar = ({id,ref,num,total}) => {
    const s = carById(id), r = buildCarMesh(s,false,night);
    const failures=[];
    const summary = {id, failures, exterior:0, meshes:0, bad:0, collapsed:0, lamps:[], wheelbase:0};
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
      if(groupB) {
        const heads=r.lamps.filter(l=>l.kind==='head'), tails=r.lamps.filter(l=>l.kind==='tail');
        const four=id==='vespera_sc'||id==='mamba_tc';
        if(heads.length!==(four?4:2)||tails.length!==2||tails.some(l=>!l.cells||l.n[2]>=0)||
           heads.some(l=>l.n[2]<=0)||heads.concat(tails).some(l=>!heads.concat(tails).some(k=>
             k.kind===l.kind&&Math.abs(k.p[0]+l.p[0])<0.003&&Math.abs(k.p[1]-l.p[1])<0.003)))
          throw Error(id+' lamp count, orientation or pairing');
        if(id==='corbeau_maxi'&&r.lamps.filter(l=>l.kind==='aux'||l.kind==='fog').length!==6)
          throw Error('Maxi pod count');
        CarLights.glowFor(r);
        const faces=r._faces.geometry;
        summary.lensTriangles=faces.index.count/3;
        for(const a of Object.values(faces.attributes))for(const v of a.array)if(!Number.isFinite(v))summary.bad++;
        for(const l of heads.concat(tails))if(!l._gp?.length||!l._fv?.length)throw Error(id+' inactive light');
        const cab=r.root.getObjectByName('InteriorMesh'), mesh=cab.geometry;
        summary.interior=mesh.attributes.position.count/3;
        const crewGeo=r.root.getObjectByName('CrewMesh').geometry;
        const expected=GB107[id].gauges.length;
        if(!r.trip109 || 2+r.I.g35.length!==expected)throw Error(id+' incomplete instrument set');
        readTrip109(r.trip109,12340,480,25,0);
        if(r.trip109.x!==12.34||r.trip109.y!==90||r.trip109.z!==480)throw Error(id+' trip readings');
        const inks=new Set();
        for(let i=0;i<mesh.attributes.aDial.count;i++) inks.add(mesh.attributes.aDial.getZ(i));
        if(![13,15,16].every(d=>inks.has(d)))throw Error(id+' missing printed panel or trip display');
        const wheel=crewGeo.attributes.skinIndex, wi=r.root.getObjectByName('CrewMesh').skeleton.bones.indexOf(r.I.wheel);
        let wheelFaces=0;
        for(let i=0;i<crewGeo.index.count;i+=3)if(wheel.getX(crewGeo.index.getX(i))===wi)wheelFaces++;
        if(!wheelFaces)throw Error(id+' steering wheel disconnected');
        summary.steering=wheelFaces;
        summary.drawGroups=[mesh.groups.length||1,crewGeo.groups.length];
        summary.crew=crewGeo.index.count/3;
        summary.distantCrew=r.root.getObjectByName('CrewMeshLow').geometry.index.count/3;
        for(const a of Object.values(crewGeo.attributes)) for(const x of a.array) if(!Number.isFinite(x)) summary.bad++;
        summary.eye=r.eye.position.toArray();
        summary.gauges=r.I.g35.map(g=>g.dial);
        summary.axles=W.map(p=>[p.x,p.z]);
        const size=new T.Box3(), point=new T.Vector3();
        for(const name of ['BodyMesh','TrimMesh','GlassMesh']) {
          const geometry=r.root.getObjectByName(name).geometry;
          for(const part of geometry.userData.gb.parts) {
            if(!['shell','glass','flare','bumper','splitter'].includes(part.kind)) continue;
            for(let j=3*part.start;j<3*part.end;j++) size.expandByPoint(point.fromBufferAttribute(geometry.attributes.position,j));
          }
        }
        summary.widthMM=Math.round((size.max.x-size.min.x)*1000);
        summary.lengthMM=Math.round((size.max.z-size.min.z)*1000);
        summary.roofMM=Math.round(size.max.y*1000);
        if(Math.abs(summary.widthMM-s.width*1000)>3 || Math.abs(summary.lengthMM-s.len*1000)>3)
          failures.push({id,width:summary.widthMM,length:summary.lengthMM});
        const dials=[r.I.tach,r.I.boost,...r.I.g35.map(g=>g.bone)];
        const rig={I:r.I,speedo:r.speedo};
        const read=c=>{
          animateInterior(rig,c,s,0.2,false,false);
          return dials.map(d=>d.rotation.z);
        };
        const rest=read({u:0,rpm:0,boost:0,es:{Tc:50}});
        const run=read({u:150/3.6,rpm:5000,lastThr:1,boost:0.7,es:{Tc:100}});
        if(run.some((n,j)=>!Number.isFinite(n)||Math.abs(n-rest[j])<1e-6)) throw Error(id+' unresponsive dial');
        const auxSpeed=r.I.g35.findIndex(g=>g.dial===14);
        if(auxSpeed>=0 && Math.abs(run[auxSpeed+2]+Math.PI*0.375)>1e-5)throw Error(id+' supplementary speed indication');
        if(r.speedo && Math.abs(run[1])>1e-5) throw Error(id+' speed indication');
        // Match the stills to the same 150 km/h input as the gauge regression.
        readTrip109(r.trip109,12340,480,150/3.6,0);
        if(night && summary.lamps.filter(k=>k==='aux').length<4) throw Error(id+' night equipment');
        for(const a of Object.values(mesh.attributes)) for(const x of a.array) if(!Number.isFinite(x)) summary.bad++;
        for(const bone of mesh.attributes.skinIndex.array) if (bone>=cab.skeleton.bones.length) throw Error(id+' gauge skin index');
        if(!summary.gauges.length || !summary.interior) throw Error(id+' instrumentation');
      }
      const check=factoryFor(id).debugInspectCar(id,{car:r,quiet:true});
      summary.shell=check.shell;
      summary.issues=check.issues;
      if(groupB) for(const issue of check.issues) {
        if(!issue.includes('budget')&&!issue.includes('boundary edges')) failures.push({id,issue});
      }
      if (!images) return {summary};
      if (!num) { sheet.width=1200;sheet.height=rowHeight*total; }
      const y=num*rowHeight;
      const bounds=new T.Box3().setFromBufferAttribute(r.root.getObjectByName('BodyMesh').geometry.attributes.position);
      const centre=bounds.getCenter(new T.Vector3()), size=bounds.getSize(new T.Vector3());
      const width=Math.max(1.09*size.z,2.19*size.y,1.74*size.x);
      const camera=new T.OrthographicCamera(-width/2,width/2,0.2625*width,-0.2625*width,0.01,80);
      scene.add(r.root);
      if(groupB){
        if(r._glow) r._glow.visible=false;
        const board=document.createElement('canvas'), ctx=board.getContext('2d');
        board.width=1440; board.height=1236;
        ctx.fillStyle='#142235';ctx.fillRect(0,0,board.width,board.height);
        const caption=(t,x,y,style='bold 15px sans-serif')=>{ctx.font=style;ctx.fillStyle='#ffce68';ctx.fillText(t,x,y);};
        caption(String(s.num).padStart(2,'0')+'    '+s.name,22,35,'bold 22px sans-serif');
        ctx.fillStyle='#ffffff';ctx.fillText(ref,430,35);
        ctx.font='17px sans-serif';ctx.fillText(summary.exterior.toLocaleString('en-US')+' exterior triangles     /     '+summary.interior.toLocaleString('en-US')+' cabin',1050,35);
        if(cabin){
          const crew=r.root.getObjectByName('CrewMesh'), cg=crew.geometry, skin=cg.attributes.skinIndex;
          const keep=crew.skeleton.bones.map(b=>b===r.I.wheel||/^Crew(Fix|Lever|HB|Pedal)/.test(b.name));
          const indices=[], ranges=[];
          for(const group of cg.groups.length?cg.groups:[{start:0,count:cg.index.count,materialIndex:0}]){
            const start=indices.length;
            for(let k=group.start;k<group.start+group.count;k+=3){
              const a=cg.index.getX(k),b=cg.index.getX(k+1),c=cg.index.getX(k+2);
              if(keep[skin.getX(a)]&&keep[skin.getX(b)]&&keep[skin.getX(c)])indices.push(a,b,c);
            }
            if(indices.length>start)ranges.push([start,indices.length-start,group.materialIndex]);
          }
          cg.clearGroups();cg.setIndex(indices);ranges.forEach(row=>cg.addGroup(...row));
          if(!indices.length)throw Error(id+' missing cockpit hardware');
          const e=r.eye.getWorldPosition(new T.Vector3()), t=r.I.tach.getWorldPosition(new T.Vector3());
          const light=new T.PointLight(0xfff8f0,1.18,2.2,2);
          light.position.set(0,e.y+0.03,e.z-0.095);
          scene.add(light);
          gl.toneMapping=T.CustomToneMapping;gl.toneMappingExposure=1.04;
          scene.background=new T.Color(0xa4b3c1);
          if(night){
            key.intensity=0.038;fill.intensity=0.08;light.intensity=0.085;scene.children[0].intensity=0.065;
            scene.background=new T.Color(0x172333);
            r.sync({dash:{lit:true,level:1,main:true,side:true}});
          }
          const shot=(x,y,w,h,fov,from,to)=>{
            const cam=new T.PerspectiveCamera(fov,w/h,0.015,35);
            cam.position.set(...from);cam.lookAt(...to);
            gl.setSize(w,h);gl.render(scene,cam);
            ctx.drawImage(gl.domElement,x,y,w,h);
          };
          shot(0,54,1440,660,45,[0.048,e.y-0.018,e.z-0.207],[0.038,t.y-0.060,t.z]);
          shot(0,719,718,470,51,e.toArray(),[e.x-0.058,t.y+0.034,t.z]);
          // Remove the exterior only in the cutaway and show the seats from the open roof.
          r.root.traverse(m=>{if(m.isMesh&&m.name!=='InteriorMesh'&&m!==crew)m.visible=false;});
          light.position.set(-0.24,e.y+0.23,e.z+0.14);
          shot(722,719,718,470,46,[-0.52,e.y+1.15,e.z+0.82],[0,e.y-0.39,e.z+0.01]);
          scene.remove(light);
          caption('DRIVER EYE    /    LOOKING DOWN AT INSTRUMENTS',18,1219);
          caption('ROOF CUTAWAY    /    CREW HIDDEN',740,1219);
          return {summary,image:board.toDataURL('image/jpeg',0.94).split(',')[1]};
        }
        const faces=[[0,0,1,'FRONT'],[1,0,0,'LEFT'],[0,0,-1,'REAR'],[0.78,0.36,1,'FRONT QUARTER'],[0,1,0,'PLAN'],[-0.75,0.31,-1,'REAR QUARTER']];
        faces.forEach(([x,y,z,label],j)=>{
          const w=(x===0 && y===0)?3.45:Math.max(size.z*1.09,4.12), h=w*0.525;
          const ortho=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,0.01,80);
          if(y===1) ortho.up.set(-1,0,0);
          ortho.position.set(centre.x+x*10,centre.y+y*10,centre.z+z*10);
          ortho.lookAt(centre);gl.render(scene,ortho);
          const col=480*(j%3), row=55+282*Math.floor(j/3);
          ctx.drawImage(gl.domElement,col,row,480,252);caption(label,col+15,row+20+252);
        });
        if(bodywork) {
          gl.setSize(1440,756);
          for(const dir of [1,-1]) {
            const len=dir===1?bounds.max.z:bounds.min.z;
            const target=new T.Vector3(0,0.746,len-dir*0.79);
            const cam=new T.PerspectiveCamera(24,1440/756,0.03,60);
            cam.position.set(2.33*dir,1.51,len+dir*3.37);
            cam.lookAt(target);
            gl.render(scene,cam);
            ctx.drawImage(gl.domElement,260,0,924,756,dir===1?0:722,619,718,588);
          }
          gl.setSize(800,420);
          caption('FRONT DETAILS',17,1226); caption('REAR DETAILS',738,1226);
          return {summary,image:board.toDataURL('image/jpeg',0.93).split(',')[1]};
        }
        // Wide inspection view without crew, just behind the wheel.
        const crew=r.root.getObjectByName('CrewMesh'), cg=crew.geometry;
        const wh=crew.skeleton.bones.indexOf(r.I.wheel), skin=cg.attributes.skinIndex;
        const indices=[];
        for (let k=0;k<(cg.index?cg.index.count:skin.count);k+=3){
          const a=cg.index?cg.index.getX(k):k;
          if(skin.getX(a)===wh) indices.push(a,cg.index?cg.index.getX(k+1):k+1,cg.index?cg.index.getX(k+2):k+2);
        }
        cg.clearGroups();cg.setIndex(indices);cg.addGroup(0,indices.length,0);
        if (!indices.length) throw Error(id+' no steering wheel');
        const interiorLight=new T.PointLight(0xfff8ed,1.3,1.75,2);
        interiorLight.position.copy(r.eye.getWorldPosition(new T.Vector3()));
        interiorLight.position.x=0;scene.add(interiorLight);
        const cam=new T.PerspectiveCamera(73,800/420,0.018,65);
        const e=r.eye.getWorldPosition(new T.Vector3()), aim=r.I.tach.getWorldPosition(new T.Vector3());
        cam.position.copy(e); cam.position.x*=0.43; cam.position.z-=0.035;
        aim.x-=0.246; aim.y-=0.024; cam.lookAt(aim);
        gl.setSize(1440,756);
        gl.render(scene,cam); ctx.drawImage(gl.domElement,0,42,1440,570,0,619,1440,570);
        scene.remove(interiorLight);gl.setSize(800,420);
        caption('INSTRUMENTS    /    CREW HIDDEN',18,1219);
        return {summary,image:board.toDataURL('image/jpeg',0.92).split(',')[1]};
      }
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
    page.on('console',m=>{if(m.type()==='error'&&/WebGLProgram|shader error|INVALID_OPERATION/i.test(m.text())) failures.push(m.text().slice(0,480));});
    await page.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
    await page.addInitScript(()=>localStorage.setItem('sr86.gfx','"vlow"'));
    await page.goto(origin+'/#202/midday/clear',{waitUntil:'domcontentloaded',timeout:90000});
    await page.waitForFunction(()=>typeof G==='object' && G.T,null,{timeout:60000});
    const ids=await page.evaluate(prepare,{level,night,images:!!out,groupB,bodywork,cabin});
    assert.deepEqual(ids.sort(),ref.map(q=>q.id).sort());
    for (const cls of new Set(ref.map(c=>c.cls))) {
      if (groupB && cls!=='B') continue;
      const list=ref.filter(q=>q.cls===cls);
      for (const [num,item] of list.entries()) {
        const {summary:q,image}=await page.evaluate(data=>captureCar(data),{...item,num,total:list.length});
        failures.push(...q.failures); delete q.failures;
        report.push(q);
        if (q.bad || q.collapsed || q.shell.nonManifoldEdges || q.shell.windingConflicts || q.meshes!==3 || !q.exterior || (!night && q.exterior>item.before))
          failures.push({id:q.id,bad:q.bad,collapsed:q.collapsed,meshes:q.meshes,triangles:q.exterior,shell:q.shell});
        if (image) fs.writeFileSync(path.join(out,(groupB?item.id:cls)+'.jpg'),Buffer.from(image,'base64'));
        console.log(item.id,q.exterior,q.bad,q.collapsed);
      }
    }
    if (process.env.REPORT) fs.writeFileSync(process.env.REPORT,JSON.stringify(report,null,2));
    assert.deepEqual(failures,[]);
    console.log(report.length+' models passed. Exterior total '+report.reduce((n,q)=>n+q.exterior,0));
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
