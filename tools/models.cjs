'use strict';
// Browser regression and contact sheets. See src/round117/README.md for usage.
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
const plumbing = process.argv.includes('--plumbing');
const drivetrain = plumbing || process.argv.includes('--drivetrain');
const damage = process.argv.includes('--damage');
const f2 = process.argv.includes('--f2');
const wrc = process.argv.includes('--wrc');
const modern = wrc || f2;
const carId = process.argv.find(a=>a.startsWith('--car='))?.slice(6);
const groupA = process.argv.includes('--group-a');
const groupB = process.argv.includes('--group-b') || (!groupA && !modern && (drivetrain || cabin || bodywork));
const render = process.argv.includes('--render');
assert.ok(Number(groupA)+Number(groupB)+Number(wrc)+Number(f2)<=1,'Choose only one car class per run');
assert.ok(!modern || !drivetrain,'WRC and F2 detailed powertrain inspection is not yet available');
const selected=groupA?'A':groupB?'B':f2?'F2':wrc?'WRC':null;
const detail=groupB || (groupA&&drivetrain) || ((groupA||modern)&&(bodywork||cabin));
if(carId!==undefined)assert.ok(ref.some(r=>r.id===carId&&(!selected||selected===r.cls)),'Unknown car in selected class');
const night = process.argv.includes('--night');
const software = process.argv.includes('--software');
assert.ok(!damage||(!out&&!render),'Use --damage as a separate, non-rendering run');
const failures = [];
const report = [];
if (out) fs.mkdirSync(out,{recursive:true});

function prepare({level,night,images,render,groupB,groupA,wrc,detail,damage,bodywork,cabin,drivetrain,plumbing}) {
  // Measure the factory rigs without running a race behind the studio.
  frame = () => {};
  Gfx.level = level;
  const T = THREE, scene = new T.Scene();
  const key = new T.DirectionalLight(0xfff1dd,0.86), fill = new T.DirectionalLight(0xd9ebff,0.47);
  key.position.set(4,8,5);
  fill.position.set(-4,4,-5);
  scene.add(new T.HemisphereLight(0xf4f9ff,0x8b8790,0.68),key,fill);
  scene.background = new T.Color(0xc4cbd3);
  const gl = (images || render) && new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  if (gl) gl.setSize(images ? 800 : 320,images ? 420 : 168);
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
      if (s.cls==='A' || s.cls==='B') {
        const track = [W[0].x-W[1].x,W[2].x-W[3].x];
        if (track.some((x,i)=>Math.abs(x-s.track[i])>1e-5)) throw Error(id+' track '+track+' vs '+s.track);
        const config = factoryFor(id).getCarPhysicsConfig(id);
        const {engine,drivetrain} = config;
        const pk = engineRating(s), sound = engineCfg(s);
        if (sound.st.cr!==s.compression || sound.litres!==s.litres ||
            (s.boreMM && Math.abs(sound.bore*1000-s.boreMM)>.001)) throw Error(id+' starter or cylinder mismatch');
        if (!s.cc || engine.displacementCC!==s.cc || engine.powerRpm!==pk.rpm ||
            Math.abs(engine.powerKW*1000-pk.watts)>.501 || engine.peakTorqueNm!==pk.nm ||
            drivetrain.gearbox.ratios.length!==s.gears.length || drivetrain.gearbox.finalDrive!==s.final)
          throw Error(id+' physics export');
        summary.competition = {trackMM:track.map(x=>Math.round(x*1000)),powerKW:engine.powerKW,
          torqueNm:pk.nm,signalBytes:0,floatBytes:0};
      }
      summary.lamps = r.lamps.map(l => l.kind);
      if (r.lamps.some(l=>![...l.p,...l.n].every(Number.isFinite))) throw Error(id+' lamp position');
      if (!s.formula && (!summary.lamps.includes('tail') || summary.lamps.filter(k=>k==='head').length<2)) throw Error(id+' missing lamps');
      r.root.traverse(m=>{
        if (m.name==='BackfireFlame') m.visible=false;
        if (!m.isMesh) return;
        const geo = m.geometry, attrs = geo.attributes, size = attrs.position.count;
        for (const [key,attr] of Object.entries(attrs)) {
          if (summary.competition && (key==='aGlow' || key==='aDial')) {
            if (!(attr.array instanceof Int16Array)) throw Error(id+' '+key+' precision fallback');
            summary.competition.signalBytes += attr.array.byteLength;
            summary.competition.floatBytes += 4*attr.array.length;
          }
          if (attr.count !== size) throw Error(id+' '+m.name+' '+key+' length');
          for (const x of attr.array) if (!Number.isFinite(x)) summary.bad++;
        }
        if (geo.index) for (const v of geo.index.array) if (v>=size) throw Error(id+' '+m.name+' index');
        if (m.isSkinnedMesh) {
          const bone = attrs.skinIndex, wt = attrs.skinWeight;
          if (bone.itemSize!==4 || wt.itemSize!==4) throw Error(id+' '+m.name+' skin width');
          for (let i=0;i<size*4;i+=4) {
            let sum=0;
            for (let j=i;j<i+4;j++) {
              if (bone.array[j]>=m.skeleton.bones.length || wt.array[j]<0) throw Error(id+' '+m.name+' bone or weight '+j);
              sum+=wt.array[j];
            }
            if (Math.abs(1-sum)>1e-5) throw Error(id+' '+m.name+' skin total '+sum+' at '+i/4);
          }
        }
        if(m.name==='CrewMesh'||m.name==='CrewMeshLow'){
          const index=geo.index.array,used=new Uint8Array(size),p=attrs.position.array;
          let next=0;
          for(const g of geo.groups){
            if(g.start!==next || g.count%3 || !(Array.isArray(m.material)?m.material[g.materialIndex]:m.material))throw Error(id+' crew draw range');
            next+=g.count;
          }
          if(next!==index.length||geo.groups.length>2)throw Error(id+' crew coverage');
          for(let i=0;i<index.length;i+=3){
            const a=index[i],b=index[i+1],c=index[i+2];
            used[a]=used[b]=used[c]=1;
            for(const [u,v] of [[a,b],[b,c],[c,a]]){
              if(p[u*3]!==p[v*3]||p[u*3+1]!==p[v*3+1]||p[u*3+2]!==p[v*3+2])continue;
              if(['skinWeight','skinIndex'].every(k=>[0,1,2,3].every(j=>attrs[k].array[u*4+j]===attrs[k].array[v*4+j])))
                throw Error(id+' duplicated corner in '+m.name);
            }
          }
          if(used.includes(0))throw Error(id+' unused '+m.name+' vertices');
          (summary.crewLevels||={})[m.name]={vertices:size,triangles:index.length/3,groups:geo.groups.length};
        }
        if (!['BodyMesh','GlassMesh','TrimMesh'].includes(m.name)) return;
        const g=m.geometry, P=g.attributes.position.array, idx=g.index?.array;
        const count=(idx ? idx.length : P.length/3)/3;
        summary.meshes++;
        summary.exterior+=count;
        const gb=g.userData.gb;
        let start=0;
        for(const p of gb.parts){
          if(p.start!==start)throw Error(id+' '+m.name+' overlapping or missing range at '+start);
          start=p.end;
        }
        if(start!==count)throw Error(id+' '+m.name+' incomplete ranges');
        // Wings span x, sit above the belt line and extend behind the
        // rear axle. Part ranges index the original, unmerged triangles.
        if(s.cls==='A'&&m.name==='BodyMesh'){
          const wings=gb.parts.filter(p=>['deckSpoiler','archWing','roofLip','whaleTail'].includes(p.tag));
          if(!wings.length)throw Error(id+' missing rear aero');
          const bounds=new T.Box3(),v=new T.Vector3();
          for(const part of wings)for(let j=part.start*9;j<part.end*9;j+=3)
            bounds.expandByPoint(v.fromArray(P,j));
          if(bounds.min.y<.76 || bounds.max.y>1.57 || bounds.max.z>-.65 ||
             bounds.min.z<W[2].z-1.29 || bounds.max.x-bounds.min.x<1.13)
            throw Error(id+' rear aero outside body '+JSON.stringify(bounds));
          summary.wingMM=[bounds.min,bounds.max].map(p=>p.toArray().map(t=>Math.round(t*1000)));
        }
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
      if(groupB||groupA) {
        const R=r.crewRig.R,d=r.bay.works110;
        if(!d||!R.works110||r.detail110)throw Error(id+' powertrain initialization');
        const margin=R.pedals.map(p=>{
          let clearance=1;
          for(let j=0;j<=10;j++){
            const q=p.angle*j/10;
            const tip=cv3.madd(cv3.madd(p.pad,p.Y,p.h*.5),p.N,-.005);
            const end=cv3.add(p.hinge,cv3.rot(cv3.sub(tip,p.hinge),[1,0,0],q));
            clearance=Math.min(clearance,p.wall-.007-end[2]);
          }
          return Math.floor(clearance*1000);
        });
        if(Math.min(...margin)<1)throw Error(id+' pedal clearance '+margin);
        if(d.E.z1<=r.faces.zr||d.E.z0>=r.faces.zf||d.E.top<=d.E.y0||
           d.shafts.some(q=>cv3.len(cv3.sub(q.a,q.b))<.23))throw Error(id+' powertrain envelope');
        detail110(r,true);
        const more=r.detail110.geometry;
        const pts=more.attributes.position.array;
        for(const a of Object.values(more.attributes))for(const v of a.array)if(!Number.isFinite(v))summary.bad++;
        for(let i=0;i<pts.length;i+=9){
          const a=pts.slice(i,i+3),b=pts.slice(i+3,i+6),c=pts.slice(i+6,i+9);
          if(cv3.len(cv3.cross(cv3.sub(b,a),cv3.sub(c,a)))<2e-9)summary.collapsed++;
        }
        const items=more.userData.parts;
        const has=t=>items.some(k=>k.tag===t);
        if(has('turbocharger')!==['turbo','twin'].includes(s.boost)||has('Volumex')!==['sc','twin'].includes(s.boost)||
           has('front final drive')!==(s.fs>0)||!has('rear final drive')||!has('gearbox'))throw Error(id+' hardware');
        const controlBones=r.crewRig.bones.filter(b=>/^Crew(Lever|HB|Pedal)/.test(b.name));
        if(controlBones.length!==5)throw Error(id+' controls '+controlBones.map(b=>b.name));
        for(const model of [r.crewRig.mesh,r.crewRig.low]){
          const geo=model.geometry;
          for(const bone of controlBones){
            const index=model.skeleton.bones.indexOf(bone);
            if(!geo.attributes.skinIndex.array.includes(index))throw Error(id+' unbound control');
          }
        }
        const mm=a=>a.map(x=>Math.round(x*1000));
        summary.works={clearanceMM:margin,shiftMM:R.works110.shift,brakeMM:R.works110.brake,
          pedalsMM:R.pedals.map(p=>mm(cv3.sub(p.pad,[0,r.cab.floorY,r.cab.seatZ]))),gearbox:d.E.gb,
          shafts:d.shafts,engine:d.name,detail:pts.length/9,coolers:d.coolers,detailGroups:[...new Set(items.map(q=>q.tag))]};
        const rt=r.bay.exhaust, routes=d.flow111;
        const el=engLayout(s);
        if(rt.tips.some((p,i)=>Math.abs(p[1]-el.exh[1])>.001||Math.abs(p[2]-el.exh[0])>.001||
            cv3.len(cv3.sub(p,r.exhaust.tips[i]))>.001))throw Error(id+' water probe at wrong outlet');
        const count=prefix=>routes.filter(q=>q[prefix==='ex'?'from':'to'].match(new RegExp('^'+prefix+'[0-9]+$'))).length;
        if(count('in')!==s.cyl || count('ex')!==s.cyl || !rt.geo || rt.geo.len<=0 ||
          rt.ends.length!==r.exhaust.tips.length || rt.ends.some(t=>!rt.runs.some(q=>cv3.len(cv3.sub(t,q[1]))<1e-6)) ||
          d.E.ex.some(t=>!rt.runs.some(q=>cv3.len(cv3.sub(t,q[0]))<1e-6)))throw Error(id+' disconnected exhaust or intake');
        summary.works.plumbing={inlets:count('in'),primaries:count('ex'),intercoolers:d.coolers.length,
          silencers:rt.boxes.length,outletsMM:r.exhaust.tips.map(mm),routes:routes.length};
        for(const intake of [true,false]){
          const b=bench111(r,intake);
          const n=b.view.children[0].geometry.attributes.position.count;
          if(!Number.isFinite(b.r)||b.r<.12||!n||n%3)throw Error(id+' empty cutaway');
          summary.works.plumbing[intake?'inductionTriangles':'exhaustTriangles']=n/3;
          disposeGroup(b.view);
        }
        detail110(r,false);
        if(r.detail110.visible)throw Error(id+' detail hidden');
        const heads=r.lamps.filter(l=>l.kind==='head'), tails=r.lamps.filter(l=>l.kind==='tail');
        const four=id==='veloce_hr'||id==='kaiser_3r'||id==='vespera_sc'||id==='mamba_tc';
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
        const expected=(GB107[id]||GA113[id]).gauges.length;
        if(!r.trip109 || 2+r.I.g35.length!==expected)throw Error(id+' incomplete instrument set');
        readTrip109(r.trip109,12340,480,25,0);
        if(r.trip109.x!==12.34||r.trip109.y!==90||r.trip109.z!==480)throw Error(id+' trip readings');
        const e30=id==='kaiser_3r',inks=new Set();
        for(let i=0;i<mesh.attributes.aDial.count;i++) inks.add(mesh.attributes.aDial.getZ(i));
        // Hiryu and Ronin share the shader channels for trip digits, printed faces and lamps.
        const requiredInks=e30?[71,80,81]:id==='ronin_tx'||id==='hiryu_18t'?[71,82,83]:[13,15,16];
        if(!requiredInks.every(d=>inks.has(d)))throw Error(id+' missing printed panel or trip display');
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
        if(id==='sentai_gt4'){
          const geo=r.root.getObjectByName('BodyMesh').geometry;
          const parts=geo.userData.gb.parts, pos=geo.attributes.position;
          const shell=parts.find(p=>p.kind==='shell'), covers=parts.filter(p=>p.kind==='cover');
          const m=r.pods, sn=Math.sin(m.angle), cs=Math.cos(m.angle);
          if(covers.length!==2||m.lamps.length!==2)throw Error(id+' headlight pair');
          // Project each lid into its parked pose, then query the actual
          // triangles below it independently of the construction profile.
          const point=i=>new T.Vector3().fromBufferAttribute(pos,i);
          const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0));
          const hit=new T.Vector3(), gaps=[];
          const triangles=[];
          for(let i=shell.start*3;i<shell.end*3;i+=3){
            const a=point(i),b=point(i+1),c=point(i+2);
            if(Math.max(a.z,b.z,c.z)>=m.edge-.001&&Math.min(a.z,b.z,c.z)<=m.edge+.25)
              triangles.push([a,b,c]);
          }
          for(const cover of covers){
            const corners=new Set();
            for(let i=3*cover.start;i<3*cover.end;i++){
              const p=point(i), y=p.y-m.pin,z=p.z-m.edge;
              p.y=m.pin+y*cs-z*sn;
              p.z=m.edge+z*cs+y*sn;
              const key=p.toArray().map(x=>x.toFixed(5)).join('/');
              if(corners.has(key))continue;
              corners.add(key);
              ray.origin.set(p.x,2,p.z);
              let height=-Infinity;
              for(const tri of triangles)if(ray.intersectTriangle(...tri,false,hit))height=Math.max(height,hit.y);
              gaps.push(1000*(p.y-height));
            }
          }
          const mm=x=>Math.round(100*x)/100;
          const lidGapMM=[mm(Math.min(...gaps)),mm(Math.max(...gaps))];
          summary.st185={lidGapMM,samples:gaps.length,raisedLensMM:m.lamps.map(q=>q.home.map(x=>Math.round(x*1000)))};
          if(!gaps.length||gaps.some(v=>!(v>=.8&&v<=6.2)))throw Error(id+' parked lid clearance '+JSON.stringify(lidGapMM));
          if(summary.lengthMM!==4410||summary.widthMM!==1745||summary.roofMM!==1300||
             Math.round(summary.wheelbase*1000)!==2525)throw Error(id+' ST185 envelope');
        }
        const n14=id==='ronin_tx',bg=id==='hiryu_18t';
        if(id==='veloce_hr'||id==='katana_evo'||id==='bastion_rs'||e30||n14||bg){
          // A-5448, A-5585, A-5466, A-5327, A-5427 and A-5473 §202–209. Read both axle stations on the built
          // lips so an accidentally uniform flare width is caught.
          const g=r.root.getObjectByName('BodyMesh').geometry;
          const axles=[W[0].z,W[2].z],mm=x=>e30?Math.round(x*2000)/2:Math.round(x*1000);
          const widthAt=z=>{
            let left=0,right=0;
            const p=g.attributes.position;
            for(const part of g.userData.gb.parts)if(part.kind==='flare'){
              // Seven-segment arches cross the plane between vertices.
              for(let t=3*part.start;t<3*part.end;t+=3)for(let j=0;j<3;j++){
                const a=t+j,b=t+(j+1)%3,u=p.getZ(a)-z,v=p.getZ(b)-z;
                if(u*v>0||u===v)continue;
                const x=p.getX(a)+(p.getX(b)-p.getX(a))*u/(u-v);
                left=Math.max(left,x);right=Math.min(right,x);
              }
            }
            return mm(left-right);
          };
          const flareWidthMM=axles.map(widthAt);
          const overhangMM=[mm(size.max.z-axles[0]),mm(axles[1]-size.min.z)];
          const values=[summary.lengthMM,summary.widthMM,summary.roofMM,mm(summary.wheelbase),...flareWidthMM,...overhangMM];
          const cp9a=id==='katana_evo';
          const expected=bg?'4080/1695/1390/2450/1690/1695/865/765':n14?'3975/1695/1400/2430/1695/1695/815/730':e30?'4355/1680/1370/2565.5/1662/1661/789.5/1000':id==='bastion_rs'?'4211/1742/1405/2551/1735/1742/807/853':
            cp9a?'4350/1770/1415/2510/1755/1770/890/950':'3900/1770/1360/2480/1770/1735/765/655';
          if(values.join('/')!==expected)throw Error(id+' body envelope '+values);
          const fog=r.lamps.filter(l=>l.kind==='fog');
          const locations=lamps=>lamps.map(l=>l.p.map(mm));
          const count=(geom,kind)=>geom.userData.gb.parts.filter(p=>p.kind===kind).length;
          const trim=r.root.getObjectByName('TrimMesh').geometry;
          const measured={flareWidthMM,overhangMM,headMM:locations(heads),fogMM:locations(fog),tailMM:locations(tails)};
          if(bg){
            const aux=r.lamps.filter(l=>l.kind==='aux'),tips=summary.works.plumbing.outletsMM;
            if(heads.length!==2||tails.length!==2||fog.length!==2||aux.length!==(night?4:0)||
                heads.some(l=>!l.cells.some(c=>c[0]==='tamb'))||
                tails.some(l=>!l.cells.some(c=>c[1]==='rev'&&c[4]<.3)))
              throw Error(id+' BG8Z lamps');
            for(const [mesh,kind,n] of [[g,'spoiler foot',2],[g,'bonnet vent',3],[trim,'vent screen',3]])
              if(count(mesh,kind)!==n)throw Error(id+' '+kind+' count '+count(mesh,kind));
            if(tips.length!==1||tips[0][0]!==-392||tips[0][1]!==212)throw Error(id+' right outlet');
            summary.bg={...measured,auxMM:locations(aux),outletsMM:tips};
          }else if(n14){
            const aux=r.lamps.filter(l=>l.kind==='aux'),tips=summary.works.plumbing.outletsMM;
            if(heads.length!==2||tails.length!==2||fog.length!==2||aux.length!==(night?4:0)||
                heads.some(l=>!l.cells.some(c=>c[0]==='tamb'))||
                tails.some(l=>!l.cells.some(c=>c[1]==='rev'&&c[4]===.595))||
                fog.some(l=>!!l.shield119===night||mm(Math.abs(l.p[0]))!==(night?508:626)))
              throw Error(id+' RNN14 lamps');
            for(const [mesh,kind,n] of [[g,'spoiler foot',3],[g,'roof inlet',2],[g,'bonnet vent',2],[g,'intercooler scoop',1]])
              if(count(mesh,kind)!==n)throw Error(id+' '+kind+' count '+count(mesh,kind));
            // Four recessed ducts are built into the scoop. Each has a
            // twelve-sided back plate with its own centre on the rising face.
            const scoop=g.userData.gb.parts.find(p=>p.kind==='intercooler scoop');
            const pos=g.attributes.position,vertices=new Map();
            for(let i=3*scoop.start;i<3*scoop.end;i++){
              const key=[pos.getX(i),pos.getY(i),pos.getZ(i)].join('/');
              vertices.set(key,(vertices.get(key)||0)+1);
            }
            const mouths=[...vertices].filter(([,n])=>n===12).map(([p])=>mm(+p.split('/')[0])).sort((a,b)=>a-b);
            // On the restored RAC car the four centres are roughly 46 px apart
            // in the 1300 px front view. At the intake plane that is about 120 mm.
            const targets=[-180,-60,60,180];
            if(mouths.length!==targets.length||mouths.some((x,i)=>Math.abs(x-targets[i])>5))
              throw Error(id+' N14 bonnet openings '+mouths);
            // The side flashes must finish on the wing, clear of both tyres.
            const arch=r.design.wheelArch;
            for(const panel of g.userData.gb.parts.filter(p=>p.kind==='paint')){
              for(let j=panel.start*3;j<panel.end*3;j++)for(const [axle,z] of axles.entries()){
                const h=axle?arch.cyR:arch.cy;
                if(Math.hypot(pos.getZ(j)-z,Math.max(0,pos.getY(j)-h))<arch.r-.001)
                  throw Error(id+' side paint inside the wheel opening');
              }
            }
            if(tips.length!==1||tips[0][0]!==-469||tips[0][1]!==235)throw Error(id+' right outlet');
            summary.n14={...measured,mouthsMM:mouths,auxMM:locations(aux),outletsMM:tips};
          }else if(e30){
            const forward300MM=widthAt(axles[1]+.3);
            if(forward300MM!==1680)throw Error(id+' forward quarter section '+forward300MM);
            const tips=summary.works.plumbing.outletsMM;
            if(tips.length!==2||tips[0][0]!==553||tips[1][0]!==476||tips.some(p=>p[1]!==227))
              throw Error(id+' twin exhaust');
            // f2Lamp places the visible face 6 mm along the normal of each
            // raked lens. Measure the sockets at the grille plane.
            const sockets=heads.map(l=>mm(Math.abs(l.p[0]-.006*l.n[0]))).sort((a,b)=>a-b);
            if(sockets.join('/')!=='427/427/612/612'||heads.some(l=>l.w||!l._fv?.length||
                mm(l.r)!==73||mm(l.p[1])!==641||l.face!==(Math.abs(l.p[0])<.5?'bmMain':'bmH4'))||
                fog.length!==2||fog.some(l=>!l._fv?.length||!l.w||!!l.shield119===night)||
                tails.length!==2||tails.some(l=>!l.cells.some(a=>a[1]==='rev'&&a[4]===0&&a[5]===1)||
                  !l.cells.some(a=>a[0]==='tamb'&&a[4]===0&&a[5]===1))||
                count(g,'wing pedestal')!==2||count(g,'mirror shell')!==2||
                count(g,'kidney surround')!==2||count(g,'lamp socket')!==4||
                count(g,'nose corner')!==2||count(g,'nose sill')!==2||
                (level==='high'&&count(trim,'window bead')!==2))
              throw Error(id+' M3 lamp or body fit');
            summary.e30={...measured,forward300MM,outletsMM:tips};
          }else if(id==='bastion_rs'){
            if(heads.length!==2||heads.some(l=>l.w||mm(l.r)!==62||Math.abs(l.p[0])<.64)||
                fog.length!==2||fog.some(l=>!l._fv?.length||!!l.shield119===night||Math.abs(l.p[0])>.52)||
                tails.some(l=>!l.cells.some(c=>c[1]==='rev'&&c[4]>.5))||
                r.lamps.filter(l=>l.kind==='aux').length!==(night?4:0))throw Error(id+' Escort lamp kit');
            for(const [part,n] of [['bonnet vent',2],['roof vent',2],['mirror shell',2],
              ['hatch return',1],['splitter',1]])if(count(g,part)!==n)throw Error(id+' '+part);
            const tips=summary.works.plumbing.outletsMM;
            if(tips.length!==1||tips[0][0]!==649||tips[0][1]!==292)throw Error(id+' exhaust tip');
            summary.escort={...measured,covered:!night,outletMM:tips[0]};
          }else if(cp9a){
            const stop=r.lamps.filter(l=>l.kind==='stop');
            const lights=faces.attributes.aL;
            if(fog.length!==2||fog.some(l=>l.w||!l._fv?.length||!!l.shield119===night||
                l._fv.some(i=>(lights.getZ(i)<0)!==!night))||count(g,'fog cover')!==(night?0:2))
              throw Error(id+' fog cover state');
            if(stop.length!==1||!stop[0]._fv?.length||stop[0].p[1]<1||stop[0].n[2]>=0||
                tails.some(l=>!l.cells.some(c=>c[1]==='rev'&&c[4]>.5)))
              throw Error(id+' stop or reverse circuit');
            if(count(g,'scoop')!==1||count(g,'mirror shell')!==2||count(g,'endplate')!==2||
                count(trim,'extractor')!==2||count(trim,'bonnet duct')!==1||count(trim,'brake duct')!==2)
              throw Error(id+' CP9A exterior parts');
            const tips=summary.works.plumbing.outletsMM;
            if(tips.length!==1||tips[0][0]!==508||tips[0][1]!==210)throw Error(id+' left outlet');
            summary.cp9a={...measured,stopMM:locations(stop),covered:!night,outletMM:tips[0]};
          }else{
            const rev=r.lamps.filter(l=>l.kind==='rev');
            if(rev.length!==2||fog.length!==2||rev.some(l=>!l._fv?.length||l.n[2]>=0||Math.abs(l.p[0])>.4)||
              tails.some(l=>l.w>=l.h||Math.abs(l.p[0])<.59||l.cells.some(c=>c[1]==='rev'))||
              fog.some(l=>l.w||l.p[1]>.51||!l._fv?.length))throw Error(id+' corner stacks, fog or reverse lamps');
            if(count(g,'roof vent')!==1||count(trim,'bonnet vent')!==6||count(trim,'mirror shell')!==2)
              throw Error(id+' vent or mirror geometry');
            summary.delta={...measured,reverseMM:locations(rev)};
          }
        }
        if(id==='acrobat_2t'){
          const parts=r.root.getObjectByName('BodyMesh').geometry.userData.gb.parts;
          const count=kind=>parts.filter(p=>p.kind===kind).length;
          const fog=r.lamps.filter(l=>l.kind==='fog'), stop=r.lamps.filter(l=>l.kind==='stop');
          const mm=v=>v.map(a=>Math.round(a*1000));
          if([summary.lengthMM,summary.widthMM,summary.roofMM,Math.round(summary.wheelbase*1000)].join('/')!=='4340/1690/1405/2520')
            throw Error(id+' GC8 envelope');
          if(count('roof vent')!==2||count('mirror shell')!==2||count('vent panel')!==2||
             stop.length!==1||!stop[0]._fv?.length||stop[0].p[1]<=1.04||stop[0].n[2]>=0||
             fog.length!==2||fog.some(l=>!l._fv?.length||!!l.shield119===night))
            throw Error(id+' roof, mirror or lighting fit');
          const f=faces.attributes.aL;
          if(!fog.every(l=>l._fv.every(i=>(f.getZ(i)<0)===!night)))throw Error(id+' fog shield state');
          summary.gc8={roofVents:count('roof vent'),bonnetVents:count('vent panel'),
            headMM:heads.map(l=>mm(l.p)),fogMM:fog.map(l=>mm(l.p)),covered:!night,
            tailMM:tails.map(l=>mm(l.p)),stopMM:mm(stop[0].p)};
        }
        const dials=[r.I.tach,r.I.boost,...r.I.g35.map(g=>g.bone)];
        const rig={I:r.I,speedo:r.speedo,bgDash286:r.bgDash286,nDash282:r.nDash282,bmDash278:r.bmDash278};
        if(e30 && (!rig.bmDash278||r.speedo||summary.gauges.join()!=='10,23,24,25,26,27'))throw Error(id+' Prodrive cluster and trip');
        const read=c=>{
          animateInterior(rig,c,s,0.2,false,false);
          return dials.map(d=>d.rotation.z);
        };
        const rest=read({u:0,rpm:0,boost:0,es:{Tc:50},fuelFraction:0});
        const run=read({u:150/3.6,rpm:5000,lastThr:1,boost:0.7,es:{Tc:100},fuelFraction:.75});
        if(id==='hiryu_18t'){
          if(!rig.bgDash286||r.speedo||summary.gauges.join()!=='9,10,8,12')throw Error('BG instrument layout');
          const degrees=180/Math.PI;
          if(Math.abs(run[0]*degrees+44/3)>1e-5||Math.abs(run[1]*degrees+51.48)>1e-5)
            throw Error('BG tach and boost sweep '+run);
        }
        if(id==='ronin_tx'){
          if(!rig.nDash282||r.speedo||summary.gauges.length||dials.length!==2)throw Error('J5 NME instrument layout');
          const degrees=180/Math.PI;
          if(Math.abs(run[0]*degrees-112.25)>1e-5||Math.abs(run[1]*degrees+62.86)>1e-5)
            throw Error('J5 NME tach and boost sweep '+run);
        }
        if(e30 && Math.abs(run[0]-138*Math.PI/180)>1e-5)throw Error(id+' tachometer sweep');
        if(run.some((n,j)=>!Number.isFinite(n)||Math.abs(n-rest[j])<1e-6)) throw Error(id+' unresponsive dial');
        const auxSpeed=r.I.g35.findIndex(g=>g.dial===14);
        if(auxSpeed>=0 && Math.abs(run[auxSpeed+2]+Math.PI*0.375)>1e-5)throw Error(id+' supplementary speed indication');
        if(r.speedo && Math.abs(run[1])>1e-5) throw Error(id+' speed indication');
        // Match the stills to the same 150 km/h input as the gauge regression.
        readTrip109(r.trip109,12340,480,150/3.6,0);
        if(night && summary.lamps.filter(k=>k==='aux').length<4) throw Error(id+' night equipment');
        for(const a of Object.values(mesh.attributes)) for(const x of a.array) if(!Number.isFinite(x)) summary.bad++;
        for(const bone of mesh.attributes.skinIndex.array) if (bone>=cab.skeleton.bones.length) throw Error(id+' gauge skin index');
        // The Ronin has only the two main needles. The summary lists auxiliary gauges.
        if(!summary.interior || dials.length!==expected || dials.some(d=>!d?.rotation)) throw Error(id+' instrumentation');
      }
      if(groupB||groupA){
        // Exercise actual high / distant bones before capturing the neutral pose.
        const anim=new CrewAnim(r,s), R=anim.R;
        const state={...crewDrive(r,{u:12,gear:1,rpm:3950},s,false,false),mode:'run',auto:false};
        const peak=[0,0,0];let pull=0,throwRad=0;
        const frames=(count,values)=>{
          Object.assign(state,values);
          for(let j=0;j<count;j++){
            anim.update(1/30,state);
            for(let i=0;i<3;i++){
              const a=anim.b('Pedal'+i).rotation.x;
              if(Math.abs(a-anim.ped[i]*R.pedals[i].angle)>1e-6)throw Error(id+' pedal pose');
              peak[i]=Math.max(peak[i],anim.ped[i]);
            }
            pull=Math.max(pull,-anim.b('HB').rotation.x);
            throwRad=Math.max(throwRad,Math.abs(anim.b('Lever').rotation.x));
          }
        };
        frames(14,{thr:1});
        frames(36,{thr:0,gear:2});
        if(groupA&&s.gears.length===7){
          frames(34,{gear:7});
          if(anim.gate[7]?.[0]!==3 || anim.gate[7][1]!==1)throw Error(id+' seventh gear');
        }
        frames(31,{hb:true,brk:1});
        frames(25,{brk:0,hb:false,gear:0});
        frames(32,{thr:0,brk:0,speed:0,gear:0});
        if(pull<.2||throwRad<.09||Math.min(...peak)<.73)throw Error(id+' controls did not move '+[pull,throwRad,...peak]);
        summary.works.strokes=peak.map(x=>+x.toFixed(3));
        for(const b of r.crewRig.bones)if(![...b.position.toArray(),...b.quaternion.toArray()].every(Number.isFinite))throw Error(id+' invalid pose');
      }
      // Exclude optional inspection geometry and lamp overlays from the stock
      // measurement. Their buffers stay owned by the rig until disposal.
      if(groupA || groupB){
        r._glow.visible=false;
        r._faces.visible=false;
        detail110(r,false);
      }
      summary.shell=check.shell;
      summary.issues=check.issues;
      summary.render=check.render;
      // Buffered competition models report the worst road view separately
      // from the complete authored meshes used by this inspection.
      summary.authored=check.sourceTriangles??check.triangles;
      if(check.roadHeadings){
        if(check.roadHeadings.length!==32||!check.withinTriangleBudget||!check.withinDrawCallBudget)
          throw Error(id+' road views outside budget');
        summary.roadPeak=check.triangles;
      }
      summary.untagged=check.submeshes.reduce((n,row)=>n+row.untagged,0);
      const cockpit=r.root.getObjectByName('InteriorMesh').geometry;
      if (summary.authored!==summary.exterior+cockpit.attributes.position.count/3)
        throw Error(id+' incomplete triangle count');
      const gear=r.mech;
      if (gear) {
        const geo=gear.mesh.geometry;
        summary.gearVertices=geo.attributes.position.count;
        if (!geo.index || summary.gearVertices!==gear.nv) throw Error(id+' running gear layout');
        if (gear.mesh.visible!==(level!=='vlow'||!!s.formula)) throw Error(id+' running gear visibility');
        const pos=geo.attributes.position.array,idx=geo.index.array;
        let flat=0;
        for(let i=0;i<idx.length;i+=3){
          const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2];
          const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2];
          const u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2];
          if(Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)<2e-9)flat++;
        }
        summary.collapsedGear=flat;
        if(flat)throw Error(id+' collapsed running gear faces '+flat);
        for (const p of gear.P) {
          if (p.o+p.nv>gear.nv || !p.nv) throw Error(id+' part overflow');
          if (p.hid) continue;
          if (summary.competition && p.t==='coil') {
            const n=geo.attributes.normal.array;
            // Ronin, Hiryu and Kaiser keep their workshop coil resolution on the road.
            const steps=id==='kaiser_3r'?16:(id==='ronin_tx'||id==='hiryu_18t')?9:level==='vlow'?4:6;
            if (p.steps!==steps || p.nv!==3*(1+Math.round(p.turns*steps))) throw Error(id+' spring length');
            for (let j=3*p.o;j<3*(p.o+p.nv);j+=3) {
              if (Math.abs(Math.hypot(n[j],n[j+1],n[j+2])-1)>1e-5) throw Error(id+' spring normal');
            }
          }
          for (let i=3*p.o;i<3*(p.o+p.nv);i+=3)
            if (!pos[i] && !pos[i+1] && !pos[i+2]) throw Error(id+' unwritten running gear vertex');
        }
      }
      summary.budget=check.budget;
      if (!check.render.calls || !check.render.triangles || !check.render.geometryBytes) throw Error(id+' empty model');
      for(const issue of check.issues) {
        if(!issue.includes('budget')&&!issue.includes('boundary edges')) failures.push({id,issue});
      }
      // Rebuilding normals after a dent must not truncate signed floats.
      // The older Three implementation writes raw values into this array.
      if(!(cockpit.attributes.normal.array instanceof Float32Array))throw Error(id+' cockpit normals are not writable floats');
      if(summary.untagged)throw Error(id+' missing part ranges '+summary.untagged);
      if(s.cls==='F2'){
        if(!check.landmarks?.length||check.landmarks.some(m=>!m.ok||!Number.isFinite(m.measured)))
          throw Error(id+' F2 landmark deviation '+JSON.stringify(check.landmarks?.filter(m=>!m.ok)));
        if(summary.shell.nonManifoldEdges||summary.shell.windingConflicts||!summary.shell.outward||
            summary.shell.boundaryEdges>(level==='high'?21:24))
          throw Error(id+' F2 shell '+JSON.stringify(summary.shell));
        const series=[1000,1100,1095,1000,1477,1000,0,1000],span=series[s.num-17];
        const body=r.root.getObjectByName('BodyMesh').geometry;
        const parts=body.userData.gb.parts, pos=body.attributes.position;
        const extent=(kind,k)=>{
          let low=Infinity,high=-Infinity;
          for(const p of parts.filter(p=>p.kind===kind)){
            for(let j=p.start*3;j<p.end*3;j++){
              const v=pos.array[j*3+k];
              low=Math.min(low,v);high=Math.max(high,v);
            }
          }
          return high<low?0:Math.round(1000*(high-low));
        };
        const count=k=>parts.filter(p=>p.kind===k).length;
        const signals=lampSegments(r.lamps), R=r.crewRig.R;
        const circuits=['head','main','fog','aux','tail','rev'].map(key=>signals.filter(p=>p.g===LAMP_KIND[key]).length);
        const foil=[0,1,2].map(i=>extent('kit foil',i));
        const mm=p=>p.map(v=>Math.round(v*1000));
        const report=summary.kit={num:s.num,landmarks:check.landmarks,circuits,foilMM:foil,
          handbrakeMM:[R.hb.base,R.hb.top].map(mm),selectorMM:[R.leverBase,R.leverTop].map(mm)};
        // Intersect the actual painted shell and glazing with each vertical
        // sampling plane. Wing, scoop, trim and aerials are excluded.
        const sampleProfile=(samples,meanLimit,maxLimit)=>{
          const frontHub=r.wheels[0].piv.position;
          for(const name of ['BodyMesh','GlassMesh']){
            const g=r.root.getObjectByName(name).geometry,p=g.attributes.position;
            for(const part of g.userData.gb.parts){
              if(part.kind!=='shell'&&part.kind!=='glass')continue;
              for(let i=part.start*3;i<part.end*3;i++){
                const j=i%3===2?i-2:i+1;
                const a=frontHub.z-p.getZ(i), b=frontHub.z-p.getZ(j);
                const y=p.getY(i),h=p.getY(j);
                for(const sample of samples){
                  const x=sample[0]*.001;
                  if(x<Math.min(a,b)||x>Math.max(a,b))continue;
                  const top=a===b?Math.max(y,h):y+(h-y)*(x-a)/(b-a);
                  sample[2]=Math.max(sample[2],Math.round((top-frontHub.y)*1000));
                }
              }
            }
          }
          const errors=samples.map(([,y,h])=>Math.abs(y-h));
          const mean=errors.reduce((a,b)=>a+b,0)/errors.length,max=Math.max(...errors);
          if(!Number.isFinite(mean)||mean>meanLimit||max>maxLimit)
            throw Error(id+' upper contour '+JSON.stringify(samples));
          return {samplesMM:samples,meanAbsMM:+mean.toFixed(2),maxAbsMM:max};
        };
        if(s.num===17){
          const cheeks=[0,1,2].map(i=>extent('foil cheek',i));
          const lampRow=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          report.maxi={cheekEnvelopeMM:cheeks,inletMM:extent('inlet rail',0),
            dividerMM:extent('inlet divider',0),lampRowMM:lampRow};
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          if(cheeks.join()!=='1000,170,170'||foil[2]!==170||
              report.maxi.inletMM!==1296||report.maxi.dividerMM!==14||
              count('extractor')||count('brake duct')!==2||count('bonnet pin')!==4||
              count('fuel door')!==4||count('shield')!==2||
              !['navigator display','trip computer','switch panel','fuse bank'].every(k=>dash.includes(k)))
            throw Error('Esker equipment '+JSON.stringify(report.maxi));
          if(night&&lampRow.some(q=>Math.abs(q[1]-735)>8||![107,324].includes(Math.abs(q[0]))))
            throw Error('Esker lamp alignment '+JSON.stringify(lampRow));
        }
        if(s.num===18){
          const cheeks=[0,1,2].map(i=>extent('foil cheek',i));
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          const lampRow=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          const axleWidths=r.design.flareHW.map(w=>Math.round(2000*w));
          report.megane={bodyWidthAtAxlesMM:axleWidths,cheekEnvelopeMM:cheeks,inletMM:extent('cooling lip',0),
            ventLengthMM:extent('extractor',2),lampRowMM:lampRow};
          if(axleWidths.join()!=='1824,1835'||cheeks.join()!=='1100,170,170'||foil[2]!==170||report.megane.inletMM!==615||
              report.megane.ventLengthMM!==430||count('extractor')!==1||count('intake blank')!==2||
              count('grille')!==2||count('brake duct')!==2||count('fog louvre')!==(night?0:10)||
              count('boot insert')!==6||count('filler neck')!==1||count('bonnet pin')!==4||
              count('boot pin')!==8||count('rear apron')!==2||count('plate')!==2||
              count('underlamp slot')!==2||count('mirror shell')!==2||count('quarter flash')!==2||
              signals.filter(p=>p.g===LAMP_KIND.stop).length!==1||
              !['navigator display','navigator plate','trip computer','switch panel','oval vent','heater dial'].every(k=>dash.includes(k)))
            throw Error('Corvid equipment '+JSON.stringify(report.megane));
          if(night&&lampRow.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?750:682))>8))
            throw Error('Corvid lamp alignment '+JSON.stringify(lampRow));
        }
        if(s.num===19){
          const axleWidths=r.design.flareHW.map(w=>Math.round(2000*w));
          const cheeks=[0,1,2].map(i=>extent('foil cheek',i));
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          const lampRow=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          report.xsara={bodyWidthAtAxlesMM:axleWidths,cheekEnvelopeMM:cheeks,inletMM:extent('inlet lip',0),
            ventLengthMM:extent('extractor',2),ventSpanMM:extent('extractor',0),
            returnWidthMM:extent('wing return',0),lampRowMM:lampRow};
          // WRCWings, KC-vs-T4-letters.jpg, 1418 px upper image facing left.
          // Independent of the design landmarks. Subtract the measured hub
          // height from the mesh, then sample the upper shell and glazing.
          const trace=[[150,280],[215,263],[280,250],[349,238],[423,223],[484,189],
            [560,145],[627,108],[676,93],[735,84],[804,81],[869,80],[968,83],
            [1057,91],[1111,102],[1161,123],[1213,149],[1264,175],[1300,190]];
          const mmPerPixel=2555/(1187-349);
          const samples=trace.map(([x,y])=>[Math.round((x-349)*mmPerPixel),Math.round((403-y)*mmPerPixel),-Infinity]);
          report.xsara.profile=sampleProfile(samples,15,32);
          if(axleWidths.join()!=='1848,1855'||cheeks.join()!=='1095,167,167'||foil[2]!==167||
              report.xsara.inletMM!==780||report.xsara.ventLengthMM!==245||count('extractor')!==2||
              report.xsara.ventSpanMM!==1133||report.xsara.returnWidthMM!==1083||
              count('windscreen seal')!==2||count('screen seal')!==4||count('plate lip')!==2||
              count('foil mount')!==2||count('exhaust tunnel')!==1||count('exhaust collar')!==1||
              count('brake duct')!==(night?0:2)||count('inlet cover')!==(night?0:2)||
              count('bright strip')!==2||count('hatch catch')!==4||count('bonnet pin')!==2||
              count('filler neck')!==1||signals.filter(p=>p.g===LAMP_KIND.stop).length!==1||
              !['centre stack','switch panel','trip computer','navigator recess','fuse bank'].every(k=>dash.includes(k)))
            throw Error('Quintel 2.0 equipment '+JSON.stringify(report.xsara));
          if(night&&lampRow.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?801:746))>8))
            throw Error('Quintel 2.0 lamp alignment '+JSON.stringify(lampRow));
        }
        if(s.num===20){
          // SEAT Históricos studio side photograph 265982, resized to 1800
          // pixels wide and cropped at (260,323). Scale fore/aft by the
          // wheelbase and height by the quoted roof minus the 310 mm hub.
          const trace=[[110,282],[154,263],[218,245],[298,231],[383,217],[443,208],[493,174],
            [553,134],[612,98],[648,80],[698,67],[764,59],[832,55],[909,54],[1020,56],
            [1100,60],[1157,66],[1213,94],[1261,130],[1301,165],[1329,194]];
          const samples=trace.map(([x,y])=>{
            const t=(x-298)/898;
            return [Math.round(t*2440),Math.round((421+5*t-y)*1059/370),-Infinity];
          });
          const cheeks=[0,1,2].map(i=>extent('foil cheek',i));
          const cabinParts=cockpit.userData.gb.parts.map(p=>p.kind);
          const lampRow=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          const ibiza=report.ibiza={cheekEnvelopeMM:cheeks,lowerOpeningMM:extent('radiator lip',0),
            upperPairMM:extent('upper intake',0),lampRowMM:lampRow,profile:sampleProfile(samples,12,26)};
          if(cheeks.join()!=='1000,170,170'||foil[2]!==170||ibiza.lowerOpeningMM!==722||
             ibiza.upperPairMM!==418||count('brake duct')!==2||count('upper intake')!==2||
             count('extractor')!==1||count('louvre')!==5||count('tail garnish')!==2||
             count('mirror shell')!==2||count('bonnet pin')!==2||count('quarter lettering')!==2||
             !['instrument bezel','trip computer','centre stack','switch panel','fuse bank','map lid',
               'heater dial','air vent'].every(k=>cabinParts.includes(k)))
            throw Error('Sorrel VE equipment '+JSON.stringify(ibiza));
          if(night&&lampRow.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?757:726))>8))
            throw Error('Sorrel VE lamp alignment '+JSON.stringify(lampRow));
        }
        if(s.num===21){
          // RD FX brochure side view, 1600 x 1101 scan cropped at (50,542).
          // Use the hub line as the datum, then match the roof height.
          const trace=[[1252,226],[1220,210],[1180,197],[1120,183],[1059,171],[1005,163],[958,156],[907,143],
            [850,116],[790,87],[735,61],[705,50],[668,42],[607,37],[531,34],[478,35],[427,40],[389,49],
            [348,61],[303,75],[251,94],[193,115],[172,126],[127,134]];
          const samples=trace.map(([x,y])=>{
            const t=(1059-x)/785;
            return [Math.round(t*2475),Math.round((361-4*t-y)*1003/324),-Infinity];
          });
          const row=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          // Measure the assembled facets, excluding the gasket and UV padding.
          const lenses=r.lamps.filter(l=>l.kind==='head'||l.kind==='tail').map(l=>{
            const points=l.facets.flatMap(f=>f.poly);
            const x=points.map(([u])=>Math.abs(l.p[0]+u)),y=points.map(([,v])=>l.p[1]+v);
            const z=points.map(([u,v])=>f2BendAt(l.bend,u,v));
            const span=a=>Math.max(...a)-Math.min(...a);
            const box=mm([Math.min(...x),span(x),span(y),span(z)]);
            const expected=l.kind==='head'?[360,395,130,209]:[371,424,157,164];
            if(box.some((n,i)=>Math.abs(n-expected[i])>1))throw Error('Pavane '+l.kind+' lens '+box);
            return {kind:l.kind,side:Math.sign(l.p[0]),innerMM:box[0],widthMM:box[1],heightMM:box[2],wrapMM:box[3]};
          });
          if(lenses.length!==4)throw Error('Pavane lamp housings');
          const coupe=report.coupe={profile:sampleProfile(samples,10,22),lampRowMM:row,lenses,
            lowerInletMM:extent('bonnet inlet',0),extractorMM:extent('extractor',0),
            coolingMouthMM:extent('radiator lip',0),brakeDuctPairMM:extent('brake duct',0),
            upperPairMM:extent('upper intake',0),wingEndMM:[0,1,2].map(i=>extent('foil cheek',i))};
          if(coupe.lowerInletMM!==500||coupe.extractorMM!==640||coupe.coolingMouthMM!==638||
              coupe.brakeDuctPairMM!==1440||coupe.upperPairMM!==432||coupe.wingEndMM.join()!=='1477,112,228'||
              count('foil mount')!==2||count('brake duct')!==2||count('bumper extension')!==2||
              count('inlet divider')!==2||count('upper intake')!==2||count('bonnet pin')!==2||
              count('quarter lettering')!==2||count('mirror shell')!==2||count('door scallop')!==4||count('exhaust tunnel')!==1||
              !['instrument bezel','trip computer','centre stack','switch panel','navigator panel','intercom',
                'air vent'].every(k=>dash.includes(k)))
            throw Error('Pavane 2S equipment '+JSON.stringify(coupe));
          if(night&&row.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?817:803))>8))
            throw Error('Pavane 2S lamp alignment '+JSON.stringify(row));
        }
        if(s.num===22){
          // GSE P2 FMC, P2FMC-6.jpeg at 1440 x 960, crop origin (65,309).
          // Normalize to the two hubs and the 1035 mm hub-to-roof height.
          const trace=[[112,231],[145,214],[185,201],[235,190],[276,182],[332,176],[389,172],[415,159],[458,131],[504,104],
            [548,76],[585,54],[629,43],[683,38],[741,35],[813,33],[869,33],
            [915,35],[954,39],[987,47],[1024,57],[1065,73],[1106,91],[1143,109],[1177,128]];
          const samples=trace.map(([x,y])=>{
            const t=(x-276)/753;
            return [Math.round(t*2525),Math.round((355-3*t-y)*1035/320),-Infinity];
          });
          const row=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          const maxi=report.maxi={profile:sampleProfile(samples,10,24),lampRowMM:row,
            wingEndMM:[0,1,2].map(i=>extent('foil cheek',i)),mouthMM:extent('radiator lip',0),
            ductPairMM:extent('brake duct',0),grilleMM:extent('grille',0),tipMM:mm(r.exhaust.tips[0])};
          if(maxi.wingEndMM.join()!=='1000,143,214'||maxi.mouthMM!==792||maxi.ductPairMM!==1378||
              maxi.grilleMM!==870||count('foil mount')!==2||count('mirror shell')!==2||
              count('bonnet louvre')!==8||count('corner vent')!==6||count('brake duct')!==2||
              !['gauge bezel','switch panel','navigator panel','trip computer','spare restraint',
                'harness webbing'].every(k=>dash.includes(k))||maxi.tipMM[0]!==-899||maxi.tipMM[1]!==161)
            throw Error('Torvo 20 equipment '+JSON.stringify(maxi)+' '+[...new Set(dash)]);
          if(night&&row.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?763:745))>8))
            throw Error('Torvo 20 lamp alignment '+JSON.stringify(row));
        }
        if(s.num===23){
          // AUTO ZEITUNG GSi 16V side view at 980 x 590. The hubs at
          // (198,392) and (790,389) establish pitch and fore-aft scale.
          const trace=[[57,303],[75,296],[108,285],[144,275],[175,267],[198,263],[231,257],[259,251],
            [291,247],[314,244],[340,222],[372,197],[406,171],[436,152],[460,145],[500,140],[548,138],[600,137],
            [680,138],[741,141],[771,144],[795,151],[823,164],[850,181],[879,196],[907,216],[924,227]];
          const samples=trace.map(([x,y])=>{
            const t=(x-198)/592;
            return [Math.round(t*2517),Math.round((392-3*t-y)*1084/253),-Infinity];
          });
          const row=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          const astra=report.astra={profile:sampleProfile(samples,10,24),lampRowMM:row,
            grilleMM:extent('grille',0),mouthMM:extent('inlet bridge',0),hatchLipMM:extent('hatch lip',0),
            reflectorMM:extent('reflector panel',0),tipMM:mm(r.exhaust.tips[0])};
          if(astra.grilleMM!==666||astra.mouthMM!==1168||astra.hatchLipMM!==1184||
             astra.reflectorMM!==1084||count('mirror shell')!==2||count('duct web')!==6||
             count('badge ring')!==2||count('bonnet gap')!==2||count('foil mount')!==0||
             r.speedo!==300||r.I.g35?.map(g=>g.dial).join()!=='3,9'||
             !['binnacle','glovebox','trip computer','navigator tray','air vent','switch panel',
               'heater dial','spare restraint'].every(k=>dash.includes(k)))
             throw Error('Linnet 20V equipment '+JSON.stringify(astra)+' '+[...new Set(dash)]+' '+r.speedo+' '+r.I.g35?.map(g=>g.dial));
          if(night&&row.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?754:751))>7))
            throw Error('Linnet 20V lamp alignment '+JSON.stringify(row));
        }
        if(s.num===24){
          // N15 three-door side photograph, 1024 x 672. Reject the aerial
          // and the area hidden by the road spoiler at the top of the hatch.
          const trace=[[82,386],[111,375],[150,367],[192,360],[240,353],[280,348],[311,344],[327,335],
            [347,324],[371,311],[396,297],[422,283],[447,270],[469,262],[491,259],[529,256],
            [555,254],[603,253],[640,253],[691,254],[734,256],[780,259],
            [810,261],[831,262],[847,265],[906,301],[916,311],[927,323]];
          const samples=trace.map(([x,y])=>{
            const t=(x-240)/570;
            return [Math.round(t*2535),Math.round((490+3*t-y)*1050/239),-Infinity];
          });
          const row=r.lamps.filter(l=>l.kind==='aux').map(l=>mm(l.p));
          const dash=cockpit.userData.gb.parts.map(p=>p.kind);
          const almera=report.almera={profile:sampleProfile(samples,10,24),lampRowMM:row,
            grilleMM:extent('grille',0),bridgeMM:extent('inlet bridge',0),
            ventMM:extent('extractor',0),tipMM:mm(r.exhaust.tips[0])};
          if(almera.grilleMM!==654||almera.bridgeMM!==832||almera.ventMM!==660||
              foil.join()!=='1000,85,170'||count('foil mount')!==2||count('mirror shell')!==2||
              count('grille')!==2||count('grille blade')!==4||count('brake duct')!==2||
              count('lamp split')!==2||count('badge ring')!==2||count('bonnet pin')!==2||
              !['binnacle','trip computer','navigator hood','switch panel','air vent',
                'fuse panel','centre stack'].every(k=>dash.includes(k))||
              almera.tipMM[0]!==-463||almera.tipMM[1]!==181)
            throw Error('Rhodon KX equipment '+JSON.stringify(almera)+' '+[...new Set(dash)]);
          if(night&&row.some(([x,y])=>Math.abs(y-(Math.abs(x)<200?841:817))>7))
            throw Error('Rhodon KX lamp alignment '+JSON.stringify(row));
        }
        if(count('door pull')!==2||count('lamp pod')!==(night?2:0)||foil[0]!==span)
          throw Error(id+' F2 doors, pod or spoiler '+[count('door pull'),count('lamp pod'),foil]);
        if(circuits.join()!==[2,2,2,night?4:0,4,2].join())throw Error(id+' F2 lamps '+circuits);
        if(R.lever!=='seq'||R.hb.kind!=='hyd'||R.pedals.length!==3||
            r.wipePlans.length!==2||r.wipePlans.some(w=>w.rear)||
            !cockpit.userData.gb.parts.some(p=>p.kind==='binnacle')||
            R.leverTop.some((v,i)=>v<=R.hb.top[i]))
          throw Error(id+' F2 crew or wipers '+[R.lever,R.hb.kind,R.pedals.length,r.wipePlans.length,report.selectorMM,report.handbrakeMM]);
        if(!images&&!damage){
          const anim=new CrewAnim(r,s);
          const state={...crewDrive(r,{u:12,gear:1,rpm:3950},s,false,false),mode:'run',auto:false};
          const peak=[0,0,0,0,0,0];
          const run=(frames,input)=>{
            Object.assign(state,input);
            for(let j=0;j<frames;j++){
              anim.update(1/60,state);
              const v=anim.b('Lever').rotation.x;
              const pose=[...anim.ped,-anim.b('HB').rotation.x,v,-v];
              for(let i=0;i<6;i++)peak[i]=Math.max(peak[i],pose[i]);
            }
          };
          run(28,{mode:'grid',speed:0});
          run(24,{mode:'run',speed:12,thr:1});
          run(40,{gear:2,thr:0});
          run(50,{gear:1,hb:true,brk:1});
          run(50,{hb:false,brk:0,gear:0,speed:0});
          if(!peak.every((v,i)=>Number.isFinite(v)&&v>(i<3?.72:.12))||
             Math.abs(anim.b('Lever').rotation.x)>.01||Math.abs(anim.b('HB').rotation.x)>.01)
            throw Error(id+' F2 pedals, handbrake or shift travel '+peak);
          report.peakPedals=peak.slice(0,3).map(v=>+v.toFixed(3));
          report.peakBrakeRadians=+peak[3].toFixed(3);
          report.peakSelectorRadians=peak.slice(4).map(v=>+v.toFixed(3));
        }
      }
      if(s.cls==='WRC'){
        summary.wrc={num:s.num,name:s.name,gears:s.gears.length,lever:s.lever,
          landmarks:check.landmarks,aux:summary.lamps.filter(k=>k==='aux').length};
        if(!check.landmarks?.length || check.landmarks.some(l=> !Number.isFinite(l.measured)||!l.ok))
          throw Error(id+' WRC landmark deviation '+JSON.stringify(check.landmarks?.filter(p=>!p.ok)));
        if(id==='vireo_4t'||id==='quintel_4t'||id==='brenik_4t'||id==='acrobat_4t'||id==='katana_4t'||id==='halvik_4t'||id==='caspen_4t'||id==='pellam_4t'){
          const body=r.root.getObjectByName('BodyMesh').geometry;
          const parts=body.userData.gb.parts, pos=body.attributes.position;
          const extent=(kind,k)=>{
            let lo=Infinity,hi=-Infinity;
            for(const p of parts.filter(p=>p.kind===kind)){
              for(let j=p.start*3;j<p.end*3;j++){
                const q=pos.array[j*3+k];
                lo=Math.min(lo,q);hi=Math.max(hi,q);
              }
            }
            return Math.round(1000*(hi-lo));
          };
          const span=extent('wing upright',0);
          const mouth=[extent('intake return',0),extent('intake return',1)];
          const count=k=>parts.filter(p=>p.kind===k).length;
          const lamps=r.lamps,signals=lampSegments(lamps);
          const n=group=>signals.filter(p=>p.g===LAMP_KIND[group]).length;
          const R=r.crewRig.R;
          if(id==='caspen_4t'||id==='pellam_4t'){
            const pushPull=id==='caspen_4t',name=pushPull?'caspen':'pellam';
            {
              const {parts:trim,pn}=cockpit.userData.gb;
              const linings=new Set();
              for(const p of trim){
                if(p.tag!=='door card'&&p.kind!=='carbon lining')continue;
                const x=cockpit.attributes.position.getX(p.start*3);
                const door=r.panels.find(d=>d.id===(x>0?'doorFL':'doorFR'));
                if(!door||!pn.slice(p.start,p.end).every(n=>n===door.n))
                  throw Error(id+' detached door trim '+p.kind);
                if(p.kind==='carbon lining')linings.add(door.n);
              }
              if(linings.size!==2)throw Error(id+' missing door lining');
            }
            const upper=extent('upper foil',0),lower=extent('lower foil',0);
            const inlet=[extent('duct return',0),extent('duct return',1)];
            const circuits=['head','main','fog','aux','tail','rev','stop'].map(n);
            if(upper!==(pushPull?1264:1142)||lower!==(pushPull?1236:1146)||inlet[0]!==(pushPull?956:962)||
               count('door pull')!==2||count('extractor')!==2||count('lamp pod')!==(night?2:0)||
               inlet[1]!==(pushPull?241:239)||extent('extractor',0)!==(pushPull?1334:862)||
               (pushPull?count('wing bridge')!==1:count('rear cheek')!==2||count('arch vent')!==2||count('scoop')!==2))
              throw Error(id+' wing, doors or intakes '+[upper,lower,...inlet]);
            if(circuits.join()!==[2,2,2,night?4:0,pushPull?6:4,2,pushPull?1:0].join()||
               lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' lighting '+circuits);
            if(R.pushPull!==pushPull||R.lever!==(pushPull?'paddle':'seq')||R.hb.kind!=='hyd'||
               R.pedals.length!==3||r.wipePlans.length!==2||r.wipePlans.some(w=>w.rear)||
               !cockpit.userData.gb.parts.some(p=>p.kind===(pushPull?'navigator screen':'binnacle'))||
               !pushPull&&(R.leverTop[1]<=R.hb.top[1]||R.leverTop[2]<=R.hb.top[2]||R.leverTop[0]<=R.hb.top[0]))
              throw Error(id+' cockpit or wipers '+[R.lever,R.hb.kind,R.pedals.length,r.wipePlans.length]);
            const mm=p=>p.map(v=>Math.round(v*1000));
            const report=summary.wrc[name]={upperFoilMM:upper,lowerFoilMM:lower,inletsMM:inlet,
              extractors:count('extractor'),handbrakeMM:[R.hb.base,R.hb.top].map(mm),circuits};
            if(!pushPull)report.selectorMM=[R.leverBase,R.leverTop].map(mm);
            if(!images&&!damage){
              const anim=new CrewAnim(r,s);
              const state={...crewDrive(r,{u:12,gear:1,rpm:3950},s,false,false),mode:'run',auto:false};
              const peak=[0,0,0,0,0,0];
              const motion=()=>pushPull?anim.b('PaddleR').position.z*1000:anim.b('Lever').rotation.x;
              const run=(frames,input)=>{
                Object.assign(state,input);
                for(let j=0;j<frames;j++){
                  anim.update(1/60,state);
                  const v=motion();
                  if(pushPull&&(anim.b('PaddleL').position.z!==0||state.gear===2&&v>.001||state.gear===1&&v<-.001))
                    throw Error(id+' incorrect paddle side or direction');
                  const pose=[...anim.ped,-anim.b('HB').rotation.x,v,-v];
                  for(let i=0;i<6;i++)peak[i]=Math.max(peak[i],pose[i]);
                }
              };
              run(28,{mode:'grid',speed:0});
              run(24,{mode:'run',speed:12,thr:1});
              run(40,{gear:2,thr:0});
              run(50,{gear:1,hb:true,brk:1});
              run(50,{hb:false,brk:0,gear:0,speed:0});
              if(!peak.every((v,i)=>Number.isFinite(v)&&v>(i<3?.72:i>=4&&pushPull?12:.12))||
                 Math.abs(motion())>.01||Math.abs(anim.b('HB').rotation.x)>.01)
                throw Error(id+' pedals, handbrake or shift travel '+peak);
              report.peakPedals=peak.slice(0,3).map(v=>+v.toFixed(3));
              report.peakBrakeRadians=+peak[3].toFixed(3);
              report[pushPull?'peakPaddleMM':'peakSelectorRadians']=peak.slice(4).map(v=>+v.toFixed(3));
            }
          }else if(id==='halvik_4t'){
            const wing=extent('wing arch',0),foil=extent('hatch foil',0),vents=extent('extractor',0);
            const circuits=['head','main','fog','aux','tail','rev'].map(n);
            if(Math.abs(wing-1290)>1||foil!==1236||vents!==806||mouth[0]!==796||mouth[1]!==249||
                count('door pull')!==4||count('wing fence')!==4||count('wing web')!==1||
                count('wing seam')!==2||count('extractor')!==2||
                ['lamp pod','outer pod','pod bridge'].some(k=>count(k)!==(night?2:0)))
              throw Error(id+' WRC 05 fittings '+[wing,foil,vents,...mouth]);
            if(circuits.join()!==[2,2,2,night?4:0,4,2].join()||
               lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' WRC 05 lighting '+circuits);
            // The crossed belts are four pairs of solids. Check each run across
            // the rim and its return down the side of the spare.
            const pieces=cockpit.userData.gb.parts;
            const seat=pieces.find(p=>p.kind==='spare tyre');
            const centre=p=>{
              const xyz=cockpit.attributes.position.array;
              return [0,1,2].map(k=>{
                let a=Infinity,b=-Infinity;
                for(let j=p.start*9+k;j<p.end*9;j+=3){
                  a=Math.min(a,xyz[j]);b=Math.max(b,xyz[j]);
                }
                return (a+b)*500;
              });
            };
            if(!seat)throw Error(id+' WRC 05 spare wheel');
            const [cx,cy,cz]=centre(seat),boxes=pieces.filter(p=>p.kind==='box').map(centre);
            for(const i of [-1,1])for(const j of [-1,1]){
              for(const [x,y,z] of [[114,168,119.5],[228,73,239]]){
                if(!boxes.some(([u,v,w])=>Math.hypot(u-cx-i*x,v-cy-y,w-cz-j*z)<2))
                  throw Error(id+' WRC 05 spare wheel strap '+[i*x,y,j*z]);
              }
            }
            if(!R.ringShift||R.lever!=='paddle'||R.hb.kind!=='hyd'||R.pedals.length!==3||
               R.hb.top[1]-R.hb.base[1]<.32||r.wipePlans.length!==2||r.wipePlans.some(w=>w.rear)||
               pieces.filter(p=>p.kind==='switch deck').length!==1)
              throw Error(id+' WRC 05 rings, pedals, handbrake or wipers');
            summary.wrc.halvik={wingMM:wing,bridgeMM:foil,spanOfVentsMM:vents,mouthMM:mouth,
              handbrakeMM:[R.hb.base,R.hb.top].map(p=>p.map(u=>Math.round(u*1000))),circuits};
            if(!images&&!damage){
              const anim=new CrewAnim(r,s);
              const state={...crewDrive(r,{u:12,gear:1,rpm:3950},s,false,false),mode:'run',auto:false};
              const peak=[0,0,0,0,0,0];
              const run=(frames,input)=>{
                Object.assign(state,input);
                for(let j=0;j<frames;j++){
                  anim.update(1/60,state);
                  const pose=[...anim.ped,-anim.b('HB').rotation.x,
                    -anim.b('PaddleL').position.z*1000,anim.b('PaddleR').position.z*1000];
                  for(let i=0;i<6;i++)peak[i]=Math.max(peak[i],pose[i]);
                }
              };
              run(28,{mode:'grid',speed:0});
              run(24,{mode:'run',speed:12,thr:1});
              run(40,{gear:2,thr:0});
              run(50,{gear:1,hb:true,brk:1});
              run(50,{hb:false,brk:0,gear:0,speed:0});
              if(!peak.every((v,i)=>Number.isFinite(v)&&v>(i<3?.72:i===3?.18:7.8))||
                  ['PaddleL','PaddleR'].some(k=>Math.abs(anim.b(k).position.z)>.0001)||Math.abs(anim.b('HB').rotation.x)>.01)
                throw Error(id+' WRC 05 pedal, handbrake or ring travel '+peak);
              summary.wrc.halvik.peakPedals=peak.slice(0,3).map(v=>+v.toFixed(3));
              summary.wrc.halvik.peakBrakeRadians=+peak[3].toFixed(3);
              summary.wrc.halvik.peakRingMM=peak.slice(4).map(v=>+v.toFixed(3));
            }
          }else if(id==='katana_4t'){
            const arch=extent('wing arch',0),blade=extent('lower foil',0),vent=extent('extractor',0);
            const circuits=['head','main','fog','aux','tail','rev'].map(n);
            const boot=r.panels.find(p=>p.id==='boot').n,pn=body.userData.gb.pn;
            for(const p of parts){
              if(p.kind!=='wing arch'&&p.kind!=='lower foil'&&p.kind!=='wing lip')continue;
              if(p.fit155!=='lmWing'||!pn.slice(p.start,p.end).every(k=>k===boot))
                throw Error(id+' incorrect carrier for '+p.kind);
            }
            if(arch!==1333||blade!==1309||vent!==864||mouth[0]!==1154||mouth[1]!==216||
                count('door pull')!==4||count('arch shoulder')!==4||count('brake cover')!==2||
                count('lower foil')!==1||count('lamp pod')!==(night?2:0))
              throw Error(id+' WRC05 wing, bumper or fittings '+[arch,blade,vent,...mouth]);
            if(circuits.join()!==[2,2,2,night?4:0,2,2].join()||
                lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' WRC05 lighting '+circuits);
            if(R.lever!=='paddle'||R.hb.kind!=='hyd'||R.pedals.length!==3||
               R.hb.top[1]-R.hb.base[1]<.26||
               r.wipePlans.length!==2||r.wipePlans.some(w=>w.rear)||
               cockpit.userData.gb.parts.filter(p=>p.kind==='binnacle').length!==1)
              throw Error(id+' WRC05 console, pedals or wipers '+[R.lever,R.hb.kind,R.pedals.length,r.wipePlans.length]);
            const mm=point=>point.map(v=>Math.round(1000*v));
            summary.wrc.katana={wingSpanMM:arch,lowerBladeMM:blade,mouthMM:mouth,ventMM:vent,
              shift:R.lever,handbrakeMM:[R.hb.base,R.hb.top].map(mm),circuits};
            if(!images&&!damage){
              const anim=new CrewAnim(r,s);
              const state={...crewDrive(r,{u:12,gear:1,rpm:3950},s,false,false),mode:'run',auto:false};
              const peak=[0,0,0,0,0,0];
              const run=(frames,input)=>{
                Object.assign(state,input);
                for(let j=0;j<frames;j++){
                  anim.update(1/60,state);
                  const pose=[...anim.ped,-anim.b('HB').rotation.x,
                    -anim.b('PaddleL').rotation.x,-anim.b('PaddleR').rotation.x];
                  for(let i=0;i<6;i++)peak[i]=Math.max(peak[i],pose[i]);
                }
              };
              run(28,{mode:'grid',speed:0});
              run(24,{mode:'run',speed:12,thr:1});
              run(40,{gear:2,thr:0});
              run(50,{gear:1,hb:true,brk:1});
              run(50,{hb:false,brk:0,gear:0,speed:0});
              if(!peak.every((v,i)=>Number.isFinite(v)&&v>(i<3?.72:.18))||
                  ['PaddleL','PaddleR','HB'].some(k=>Math.abs(anim.b(k).rotation.x)>.01))
                throw Error(id+' WRC05 pedal, handbrake or paddle travel '+peak);
              summary.wrc.katana.peakPedals=peak.slice(0,3).map(v=>+v.toFixed(3));
              summary.wrc.katana.peakBrakeAndPaddleRadians=peak.slice(3).map(v=>+v.toFixed(3));
            }
          }else if(id==='acrobat_4t'){
            const vane=extent('roof vane',0),wing=extent('boot foil',0);
            const circuits=['head','main','fog','aux','tail','rev'].map(n);
            const boot=r.panels.find(p=>p.id==='boot').n,pn=body.userData.gb.pn;
            for(const p of parts){
              const roof=p.kind==='roof vane'||p.kind==='vane foot';
              const foil=p.kind==='boot foil'||p.kind==='wing plinth'||p.kind==='wing plate';
              if(!roof&&!foil)continue;
              if(p.fit155!==(roof?'roofVane':'lmWing')||!pn.slice(p.start,p.end).every(k=>k===(roof?0:boot)))
                throw Error(id+' incorrect carrier for '+p.kind);
            }
            if(mouth[0]!==962||mouth[1]!==204||vane!==1150||wing!==1334||count('wing plate')!==6||count('vane foot')!==2||
                count('door pull')!==4||count('cooling blade')!==6||count('extractor')!==2||
                count('brake duct')!==1||count('air curtain')!==2||count('lamp pod')!==(night?2:0))
              throw Error(id+' S12 bumper, wing or fittings '+[vane,wing,...mouth]);
            if(circuits.join()!==[2,2,2,night?4:0,2,2].join()||
                lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' S12 lighting '+circuits);
            if(R.lever!=='paddle'||R.hb.kind!=='hyd'||R.pedals.length!==3||
               R.hb.top[1]-R.hb.base[1]<.35||r.wipePlans.length!==2||r.wipePlans.some(w=>w.rear)||
               cockpit.userData.gb.parts.filter(p=>p.kind==='switch deck').length!==1||
               cockpit.userData.gb.parts.filter(p=>p.kind==='spare rim').length!==1)
              throw Error(id+' S12 paddles, handbrake, pedals or wipers '+[R.lever,R.hb.kind,R.pedals.length,r.wipePlans.length]);
            summary.wrc.acrobat={roofVaneMM:vane,bootFoilMM:wing,strakes:count('wing plate')-2,mouthMM:mouth,
              handbrakeMM:[R.hb.base,R.hb.top].map(p=>p.map(u=>Math.round(u*1000))),circuits};
            if(!images&&!damage){
              const anim=new CrewAnim(r,s);
              const state={...crewDrive(r,{u:12,gear:1,rpm:3950},s,false,false),mode:'run',auto:false};
              const peak=[0,0,0,0,0,0];
              const run=(frames,input)=>{
                Object.assign(state,input);
                for(let j=0;j<frames;j++){
                  anim.update(1/60,state);
                  const pose=[...anim.ped,-anim.b('HB').rotation.x,
                    -anim.b('PaddleL').rotation.x,-anim.b('PaddleR').rotation.x];
                  for(let i=0;i<6;i++)peak[i]=Math.max(peak[i],pose[i]);
                }
              };
              run(28,{mode:'grid',speed:0});
              run(24,{mode:'run',speed:12,thr:1});
              run(40,{gear:2,thr:0});
              run(50,{gear:1,hb:true,brk:1});
              run(50,{hb:false,brk:0,gear:0,speed:0});
              if(!peak.every((v,i)=>Number.isFinite(v)&&v>(i<3?.72:.18))||
                  ['PaddleL','PaddleR','HB'].some(k=>Math.abs(anim.b(k).rotation.x)>.01))
                throw Error(id+' S12 pedal, handbrake or paddle travel '+peak);
              summary.wrc.acrobat.peakPedals=peak.slice(0,3).map(v=>+v.toFixed(3));
              summary.wrc.acrobat.peakBrakeAndPaddleRadians=peak.slice(3).map(v=>+v.toFixed(3));
            }
          }else if(id==='brenik_4t'){
            const lip=extent('roof lip',0),depth=extent('roof lip',2);
            const circuits=['head','main','fog','aux','tail','stop','rev','rfog'].map(n);
            const tails=lamps.filter(l=>l.kind==='tail'&&l.facets);
            if(lip!==1046||depth!==438||mouth[0]!==856||mouth[1]!==203||
                count('wing duct')!==4||count('scoop')!==1||count('lamp retainer')!==(night?4:0)||
                (level==='high'&&count('louvre')!==10)||
                count('roof lip')!==1||count('wing upright')!==0||count('extractor')!==2||
                count('brake duct')!==2||count('door pull')!==2||count('lamp pod')!==(night?2:0))
              throw Error(id+' WRC 00 bumper, spoiler or fittings '+[lip,depth,...mouth]);
            if(circuits.join()!==[2,2,2,night?4:0,2,1,1,1].join()||tails.length!==2||
                tails.some(l=>l.p[1]<1.1)||lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' WRC 00 lighting '+circuits+' pillar lights '+tails.length);
            const cabinParts=cockpit.userData.gb.parts;
            if(!R.columnShift||R.lever!=='seq'||R.hb.kind!=='hyd'||R.pedals.length!==3||
                Math.abs(R.leverBase[0]-R.xd)>.04||R.leverBase[0]-R.leverTop[0]<.19||
                R.leverTop[1]<=R.hb.top[1]||R.hb.top[0]>=R.leverTop[0]||
                cabinParts.filter(p=>p.kind==='binnacle').length!==1||
                cabinParts.filter(p=>p.kind==='air outlet').length!==8||
                r.wipePlans.length!==2||r.wipePlans.some(w=>w.rear))
              throw Error(id+' WRC 00 column lever, cockpit or wipers');
            summary.wrc.brenik={lipSpanMM:lip,lipDepthMM:depth,mouthMM:mouth,vents:count('extractor'),
              columnLeverMM:[R.leverBase,R.leverTop].map(p=>p.map(u=>Math.round(u*1000))),
              handbrakeMM:[R.hb.base,R.hb.top].map(p=>p.map(u=>Math.round(u*1000))),circuits};
          }else if(id==='quintel_4t'){
            const chord=extent('upper blade',2),depth=extent('wing upright',2);
            const circuits=['head','main','fog','aux','tail','stop','rev','rfog'].map(n);
            if(span!==1345||mouth[0]!==1060||mouth[1]!==195||chord<251||chord>259||
                depth<448||depth>457||count('wing upright')!==2||count('upper blade')!==1||
                count('lower blade')!==1||count('extractor')!==2||count('brake duct')!==2||
                count('door pull')!==2||count('fog cover')!==(night?0:2)||count('lamp pod')!==(night?2:0))
              throw Error(id+' 01/01 WR panel dimensions or fittings '+[span,...mouth,chord,depth]);
            if(circuits.join()!==[2,2,2,night?4:0,4,1,2,2].join()||
                lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' lighting circuits '+circuits);
            if(R.lever!=='seq'||R.hb.base[2]>=R.leverBase[2]||R.pedals.length!==3||
                R.leverTop[1]<=R.hb.top[1]||R.leverTop[0]>=R.xd||R.hb.top[0]>=R.leverTop[0]||
                cockpit.userData.gb.parts.filter(p=>p.kind==='binnacle').length!==1||
                r.wipePlans.filter(w=>!w.rear).length!==2)
              throw Error(id+' cockpit or wipers');
            summary.wrc.quintel={wingSpanMM:span,wingPlanDepthMM:depth,mouthMM:mouth,vents:count('extractor'),
              fogCovers:count('fog cover'),circuits};
          }else{
            if(span!==1247||mouth[0]!==1116||mouth[1]!==192||
                count('wing upright')!==2||count('upper blade')!==1||
                count('extractor')!==2||count('scuttle duct')!==2||
                count('door pull')!==2||count('fog cover')!==(night?0:2))
              throw Error(id+' 25/04 WR panel dimensions or fittings '+[span,...mouth]);
            if(n('head')!==2||n('main')!==2||n('stop')!==1||n('rev')!==2||n('rfog')!==1||
                n('fog')!==2||n('aux')!==(night?4:0)||
                lamps.filter(l=>l.kind==='fog').some(l=>!!l.shield119===night))
              throw Error(id+' lighting circuits');
            if(R.lever!=='seq'||R.hb.base[2]>=R.leverBase[2]||R.pedals.length!==3||
                R.leverTop[1]<=R.hb.top[1]||R.leverTop[0]>=R.xd||
                cockpit.userData.gb.parts.filter(p=>p.kind==='binnacle').length!==2)
              throw Error(id+' cockpit');
            summary.wrc.vireo={wingSpanMM:span,mouthMM:mouth,vents:count('extractor')+count('scuttle duct'),
              fogCovers:count('fog cover'),circuits:['head','main','fog','aux','tail','stop','rev','rfog'].map(n)};
          }
        }
      }
      if(damage){
        // Exercise a real door card, hinge and subsequent cabin normal rebuild
        // on an isolated rig after all stock counters have been recorded.
        CarDmg.prep(r,s);
        const H=r.dv;
        const Q=H.panels.find(q=>q.P.kind.includes('door')&&q.tri.some(e=>H.M[e.mi].cab))
          ||H.panels.find(q=>q.P.kind.includes('door'));
        if(Q){
          CarDmg.panelLift(r,Q);
          if(!Q.g?.children.length)throw Error(id+' empty detached door');
          for(const part of Q.g.children){
            const {mi,list}=part.userData.tl,src=H.M[mi].g.attributes.color;
            if(!src)continue;
            const result=part.geometry.attributes.color.array;
            let at=0;
            for(const t of list)for(let j=0;j<9;j++){
              const expected=src.array[9*t+j]/(src.normalized?(src.array.BYTES_PER_ELEMENT===2?65535:255):1);
              if(Math.abs(result[at++]-expected)>1e-6)throw Error(id+' detached door colour');
            }
          }
        }
        const cab=H.M.find(m=>m.cab),P=cab.orig;
        let edge=0;
        for(let j=3;j<P.length;j+=3)if(P[j]>P[edge])edge=j;
        const d={x:P[edge],y:P[edge+1],z:P[edge+2],nx:-1,ny:0,nz:0,d:.025,r:.55,s:1};
        CarDmg.deform(r,{ver:1,dents:[d]},true);
        CarDmg.deform(r,{ver:2,dents:[]},true);
        const N=cab.g.attributes.normal.array;
        let oblique=0;
        for(const v of N){
          if(!Number.isFinite(v)||Math.abs(v)>1.0001)throw Error(id+' damaged cabin normal');
          if(Math.abs(v)>.01&&Math.abs(v)<.99)oblique++;
        }
        if(!oblique)throw Error(id+' truncated cabin normals');
        summary.damage={door:Q?.P.id||null,oblique};
      }
      if (!gl) return {summary};
      if (!num) { sheet.width=1200;sheet.height=rowHeight*total; }
      const y=num*rowHeight;
      const bounds=new T.Box3().setFromBufferAttribute(r.root.getObjectByName('BodyMesh').geometry.attributes.position);
      const centre=bounds.getCenter(new T.Vector3()), size=bounds.getSize(new T.Vector3());
      const width=Math.max(1.09*size.z,2.19*size.y,1.74*size.x);
      const camera=new T.OrthographicCamera(-width/2,width/2,0.2625*width,-0.2625*width,0.01,80);
      scene.add(r.root);
      if (render) {
        // Measure the same pose and visibility set as the report. A single
        // ortho colour pass includes every car mesh inside the frame.
        camera.position.set(centre.x+8,centre.y+5,centre.z+10);
        camera.lookAt(centre);
        // profile150 restores the inspection meshes after measuring the
        // buffered views. Submit its peak heading for the WebGL comparison.
        if (check.roadHeadings) {
          const heading=check.roadHeadings.findIndex(([n])=>n===check.render.triangles);
          const q=r.buffers150,crew=r.crewRig;
          const full=crew.mesh.visible,low=crew.low?.visible;
          try {
            crewShow(r,2);
            if (heading<0||!bind150(q,heading)) throw Error(id+' missing peak road view');
            gl.render(scene,camera);
            summary.roadHeading=heading;
          } finally {
            restore150(q);
            crew.mesh.visible=full;
            if (crew.low) crew.low.visible=low;
          }
        } else gl.render(scene,camera);
        const {calls,triangles}=gl.info.render;
        summary.webgl={calls,triangles};
        if (calls!==check.render.calls || triangles!==check.render.triangles)
          failures.push({id,measured:summary.webgl,expected:[check.render.calls,check.render.triangles]});
        if (!images) return {summary};
      }
      if(detail){
        if(wrc||s.cls==='F2'){
          CarLights.glowFor(r);
          r._glow.visible=false;
          summary.interior=cockpit.attributes.position.count/3;
        }
        r._faces.visible=true;
        if(drivetrain)detail110(r,true);
        const board=document.createElement('canvas'), ctx=board.getContext('2d');
        board.width=1440; board.height=1236;
        ctx.fillStyle='#142235';ctx.fillRect(0,0,board.width,board.height);
        const caption=(t,x,y,style='bold 15px sans-serif')=>{ctx.font=style;ctx.fillStyle='#ffce68';ctx.fillText(t,x,y);};
        caption(String(s.num).padStart(2,'0')+'    '+s.name,22,35,'bold 22px sans-serif');
        ctx.fillStyle='#ffffff';ctx.fillText(ref,430,35);
        ctx.font='17px sans-serif';ctx.fillText(summary.exterior.toLocaleString('en-US')+' exterior triangles     /     '+summary.interior.toLocaleString('en-US')+' cabin',1050,35);
        if(cabin||drivetrain){
          const crew=r.root.getObjectByName('CrewMesh'), cg=crew.geometry, skin=cg.attributes.skinIndex;
          const keep=crew.skeleton.bones.map(b=>b===r.I.wheel||/^Crew(Fix|Lever|HB|Paddle|Pedal)/.test(b.name));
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
          if(drivetrain){
            const d=r.bay.works110, C=r.cab, R=r.crewRig.R, E=d.E;
            const {floorY:y,seatZ:z,xd}=C;
            r.root.traverse(m=>{if(m.isMesh)m.visible=m.name==='InteriorMesh'||m===crew;});
            crew.visible=true;
            light.intensity=1.37;
            light.position.set(xd-.09,y+.405,z+.14);
            shot(0,680,717,510,50,[-.405,y+.61,z+.045],[.023,y+.272,z+.335]);
            light.position.set(xd,y+.28,R.ankZ-.226);
            shot(723,680,717,510,52,[xd-.019,y+.155,R.ankZ-.278],[xd+.019,y+.187,R.ankZ+.133]);
            caption('TUNNEL     /     SHIFT AND HANDBRAKE',20,1219);
            caption('DRIVER FOOTWELL     /     PEDALS AT REST',744,1219);
            const body=r.root.getObjectByName('BodyMesh'),g=body.geometry, drive=r.mech.mesh;
            const indices=(ranges)=>{
              const ix=[];
              for(const [a,b] of ranges)for(let i=a;i<b;i++)ix.push(i);
              return ix;
            };
            g.setIndex(indices(g.userData.gb.parts.filter(p=>p.unit==='drive110').map(p=>[3*p.start,3*p.end])));
            g.clearGroups();
            // Filter the static triangle index, retaining the winding and the
            // cap fans of the independently animated shafts.
            const shafts=r.mech.P.filter(p=>p.halfshaft||p.prop110);
            const selected=drive.geometry.index.array.filter(i=>shafts.some(p=>i>=p.o && i<p.o+p.nv));
            drive.geometry.setIndex(new T.BufferAttribute(selected,1));
            drive.geometry.clearGroups();
            r.root.traverse(m=>{if(m.isMesh)m.visible=m===body||m===r.detail110;});
            scene.background=new T.Color(0xbac5cb);
            light.position.set(.47,1.08,d.zc+.4);
            light.intensity=.77;
            const ortho=(x,y,w,h,width,from,to)=>{
              const v=width*h/w;
              const cam=new T.OrthographicCamera(-width/2,width/2,v/2,-v/2,.01,40);
              cam.position.set(...from);cam.lookAt(...to);
              gl.setSize(w,h);gl.render(scene,cam);
              ctx.drawImage(gl.domElement,x,y,w,h);
            };
            const py=(E.y0+E.top)*.5-.034;
            const [dx,dy,dz]=({s1:[-1.2,1.33,1.1],'037':[1.6,1.1,1.32],rs200:[-1.3,1.15,-.86],s4:[1.4,1.3,-1.04],
              t16:[.8,1.39,-1.65],'911':[-.92,.94,-1.7],'6r4':[1.31,1,-1.1],maxi:[-1.39,1.44,.94]})[d.name] || (d.cross?[.92,1.49,1.07]:[-1.24,1.34,1.19]);
            if(plumbing){
              const detail=r.detail110.geometry;
              const isolate=(fixed,more)=>{
                const select=(mesh,parts,fn)=>mesh.setIndex(indices(parts.filter(fn).map(p=>[p.start*3,p.end*3])));
                select(g,g.userData.gb.parts,fixed);
                select(detail,detail.userData.parts,more);
              };
              const allParts=p=>p.tag!=='rear radiator'&&(p.unit==='drive110'||p.unit==='flow111'||p.tag==='exhaust');
              const heat=p=>['turbocharger','wastegate','exhaust header'].includes(p.tag);
              const boost=p=>flowPart111(p,true),exhaust=p=>flowPart111(p,false);
              const front=d.ga113||d.name==='s1', w=d.name==='6r4'?1.82:1.59;
              const z0=d.zc+(front?.08:d.name==='maxi'?-.088:-.063),yy=py+.116;
              const z1=d.ga113?(d.nose+d.tail)*.5:d.zc+(front?-1.386:d.name==='rs200'||d.name==='s4'?-.37:-.236);
              ctx.fillStyle='#142235';ctx.fillRect(0,54,1440,1182);
              light.position.set(-.54,1.24,z0-.24);
              light.intensity=.35;
              isolate(allParts,p=>!front||p.tag!=='rear coolant circuit'&&p.tag!=='coolant pipe');
              const look=front?1.65:-1.65;
              ortho(0,54,717,554,w,[-1.22,1.93,z0+look],[0,yy-.049,z0]);
              isolate(boost,boost);
              ortho(723,54,717,554,1.55,[.56,2.43,z0+look],[0,yy+.062,z0]);
              isolate(heat,p=>p.unit==='header111'||heat(p));
              const sign=d.name==='s4'?1:-1;
              const wide=d.cyl===6;
              const [cx,cz]=d.cross?[d.xc,.24]:d.flat?[0,-.08]:d.name==='t16'?[-.19,-.21]:[wide?0:sign*(d.name==='maxi'?.31:.244),-.026];
              const vec=d.cross?[.68,-.46,1.17]:wide?[.29,-1.48,-1.7]:d.name==='t16'?[.434,-.83,-1.66]:[sign*1.58,-.724,.859];
              ortho(0,660,717,525,d.ga113?1.16:wide?1.17:.792,[vec[0],py+vec[1],d.zc+vec[2]],[cx,py-.035,d.zc+cz]);
              isolate(exhaust,exhaust);
              ortho(723,660,717,525,d.ga113?4.75:front?4.09:d.name==='maxi'?1.68:1.76,
                [front?2.6:1.26,2.74,z1-(front?.088:1.71)],[d.name==='maxi'?-.361:0,.4,z1]);
              caption('01    INSTALLED ASSEMBLY',20,638);
              caption('02    INDUCTION    /    '+({turbo:'TURBO',twin:'TURBO + VOLUMEX',sc:'VOLUMEX',na:'INDIVIDUAL THROTTLES'})[s.boost],743,638);
              caption('03    '+d.cyl+' EXHAUST PORTS    /    '+(d.ic==='none'?'COLLECTOR':d.E.ex.length===2?'TWIN COLLECTORS':d.name==='037'?'4 INTO 2 INTO 1':'TURBINE AND WASTEGATE'),20,1216);
              caption('04    EXHAUST    /    '+(d.name==='maxi'?'RIGHT SIDE EXIT':d.name==='6r4'?'CROSSED SILENCERS':r.exhaust.tips.length===2?'TWIN OUTLETS':'SINGLE OUTLET'),743,1216);
              scene.remove(light);
              return {summary,image:board.toDataURL('image/jpeg',.935).split(',')[1]};
            }
            ortho(0,54,752,578,d.ga113?1.54:d.name==='s1'?1.29:1.21,[dx,py+dy,d.zc+dz],[0,py,d.zc]);
            drive.visible=true;
            const all=!!d.drive.f;
            const a=all?d.F+.19:Math.max(E.z0,E.gb.z0)+.12,b=Math.min(E.z1,E.gb.z1,d.R)-.132;
            const cz=(a+b)*.5;
            ortho(758,54,682,578,d.ga113?4.22:all?3.45:2.05,[2.45,3.7,cz+.57],[0,.39,cz]);
            caption('ENGINE     /     '+(d.flat?'FLAT FOUR':d.name==='911'?'FLAT SIX':d.name==='6r4'?'V6':'INLINE '+d.cyl)+'     /     '+({turbo:'TURBO',twin:'TURBO + VOLUMEX',sc:'VOLUMEX',na:'NATURALLY ASPIRATED'})[s.boost],20,662);
            caption('FRONT AT LEFT     /     '+s.gears.length+' SPEED     /     '+(all?'ALL WHEEL DRIVE':'REAR DRIVE'),777,662);
            scene.remove(light);
            return {summary,image:board.toDataURL('image/jpeg',.94).split(',')[1]};
          }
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
    const ids=await page.evaluate(prepare,{level,night,images:!!out,render,groupB,groupA,wrc,detail,damage,bodywork,cabin,drivetrain,plumbing});
    assert.deepEqual(ids.sort(),ref.map(q=>q.id).sort());
    for (const cls of new Set(ref.map(c=>c.cls))) {
      if(selected && selected!==cls)continue;
      const list=ref.filter(q=>q.cls===cls&&(!carId||q.id===carId));
      for (const [num,item] of list.entries()) {
        const {summary:q,image}=await page.evaluate(data=>captureCar(data),{...item,num,total:list.length});
        failures.push(...q.failures); delete q.failures;
        report.push(q);
        if (q.bad || q.collapsed || q.shell.nonManifoldEdges || q.shell.windingConflicts || q.meshes!==3 || !q.exterior || (!night && (q.roadPeak??q.exterior)>item.before))
          failures.push({id:q.id,bad:q.bad,collapsed:q.collapsed,meshes:q.meshes,triangles:q.exterior,shell:q.shell});
        if (image) fs.writeFileSync(path.join(out,(detail||carId?item.id:cls)+'.jpg'),Buffer.from(image,'base64'));
        console.log(item.id,q.exterior,q.bad,q.collapsed);
      }
    }
    if (process.env.REPORT) fs.writeFileSync(process.env.REPORT,JSON.stringify(report,null,2));
    assert.deepEqual(failures,[]);
    console.log(report.length+' models passed. Exterior total '+report.reduce((n,q)=>n+q.exterior,0));
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
