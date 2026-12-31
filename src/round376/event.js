({id,cls,num,night,extra,level})=>{
 const S=G.spec, T=THREE;
 if(!window.bay289){
  const sc=new T.Scene(),rr=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  rr.toneMapping=T.CustomToneMapping;rr.toneMappingExposure=.94;
  const sky=new T.HemisphereLight(0xffffff,0xb6b2a8,.58),key=new T.DirectionalLight(0xfff7e7,.71),fill=new T.DirectionalLight(0xf3faff,.54);
  key.position.set(5,9,4);fill.position.set(-4,5,-6);sc.add(sky,key,fill);
  if(!CarLights.gmat)CarLights.init();
  const U=CarLights.lmat.uniforms;
  for(let k of ['uSky','uGnd','uSunC'])U[k].value.setRGB(...(k==='uSky'?[1.16,1.24,1.34]:k==='uGnd'?[.6,.6,.6]:[.65,.61,.52]));
  U.uSunD.value.copy(key.position).normalize();U.uFogN.value=100;U.uFogF.value=120;
  const room=new T.Scene();
  room.background=new T.Color(.17,.21,.25);
  function lightbox(cx,cy,cz,w,h,l){
    const b=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(l*.92,l*.965,l),side:T.DoubleSide}));
    b.position.set(cx,cy,cz);b.lookAt(0,0,0);room.add(b);
  }
  lightbox(0,6,0,12,5,.8);lightbox(-5,4,-3,2,9,3.3);
  lightbox(6,2,0,14,1.65,3.5);lightbox(6,4,1,9,.28,2.2);
  lightbox(-6,1,1,13,1.3,2.3);lightbox(-1,3,7,9,1.6,2.8);
  lightbox(.5,2,-7,10,1.7,3.1);lightbox(0,-5,0,20,22,.06);
  T.ShaderChunk.encodings_pars_fragment = "#ifndef GAMMA_FACTOR\n#define GAMMA_FACTOR 2\n#endif\n"+T.ShaderChunk.encodings_pars_fragment;
  const pm=new T.PMREMGenerator(rr),env=pm.fromScene(room,.02).texture;
  sc.environment=env;sc.background=new T.Color(.32,.376,.425);
  const plane=document.createElement('canvas');plane.width=256;plane.height=512;
  const ctx=plane.getContext('2d');ctx.filter='blur(16px)';ctx.fillStyle='rgba(13,18,24,.74)';
  ctx.beginPath();ctx.roundRect(33,52,190,408,40);ctx.fill();
  const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(plane),transparent:true,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;sc.add(shadow);
  window.bay289={sc,rr,U,shadow,env};
 }
 const {sc,rr,U,shadow,env}=window.bay289,s=carShape(S);
 const surface='gravel';
 const sky={surface,air:17,wet:0,lay:{gravel:1,snow:0,ice:0,slush:0}};
 const run=setupSpec(S,{...setupRec(S,sky),c:tyresFor(S,surface)[0]},sky);
 const r=buildCarMesh(S,false,night,null,run);
 tyreMeshFit(r,run);
 try{
 sc.add(r.root);CarLights.glowFor(r);
 r.root.traverse(o=>{if(o.material?.isMeshStandardMaterial&&o.material.envMap!==env){
  o.material.envMap=env;o.material.envMapIntensity=o.name==='GlassMesh'?1.12:.45;o.material.needsUpdate=true;
 }});
 const wh=S.width||2*s.hw,length=S.len,z=(s.zf+s.zr)/2,h=s.roof+.075+(num===52?.607:num===51?.46:0),wide=length*1.145;
 shadow.scale.set(wh*1.38,length*1.28,1);shadow.position.set(0,.003,z);
 const center=h*.513;
 const data=[
 [.81,.315,1,num===52?wide*1.181:wide*1.077,1.795,center,2.1*length],
 [1,0,0,wide,2.21,center],
 [-.81,.324,-1,num===52?wide*1.181:wide*1.079,1.795,center,2.1*length],
 [0,0,1,Math.max(wh*1.312,h*1.605),1.34,center],
 [0,0,-1,Math.max(wh*1.312,h*1.605),1.34,center],
 [0,1,0,wide,Math.min(2.12,wide/(wh*1.176)),center],
 [-1,0,0,wide,2.21,center],
 [-.98,.89,1,wide*1.115,1.5,center,2.45*length],
 [1,.83,-1,wide*1.137,1.5,center,2.34*length],
 [-.75,.14,1,wide*1.07,1.91,center,2.18*length],
 [.675,.138,-1,wide*1.063,1.91,center,2.22*length],
 [.52,.41,1,wh*1.114,1.68,h*.43,wh*1.88,wh*.039,s.zf-length*.055],
 [-.455,.23,-1,wh*1.146,1.735,h*.494,wh*1.94,-wh*.031,s.zr+length*.068],
 [.88,.124,.27,length*.745,1.899,h*.741,length*1.4,wh*.266,z],
 [0,-1,0,wide,Math.min(2.08,wide/(wh*1.147)),center],
 [.365,1.1,1,wh*1.226,1.714,h*.63,wh*2.53,0,s.zf-length*.152],
 [-.28,.96,-1,wh*1.347,1.633,h*.63,wh*2.55,0,s.zr+length*.172]
 ];
 const files={};const scale=Number(extra[0]||.71);
 const shots=[[1140, 760, 40.49667333997928, [0.06363282258538822, -0.005555081269605149, -0.9979579174303417, 0.0, -0.2711651291830708, 0.9622663866747521, -0.022646717003690975, 0.0, 0.9604271636126007, 0.27205246212450424, 0.05972538193306214, 0.0, 4.3225809107559225, 1.444524684854871, -0.12312927676036893, 1.0]], [1140, 760, 21.110937310771803, [0.9995866458529525, 0.0256429444058258, -0.012999108994210935, 0.0, -0.027737419269868228, 0.9791027095264343, -0.20146592707016933, 0.0, 0.007561283270132844, 0.2017432120300333, 0.9794092624613643, 0.0, 0.18469702412126132, 1.7984852905269262, 7.0679649611434066, 1.0]], [1140, 760, 23.584302674993058, [0.02955508950382433, 0.04413002514858778, 0.9985885226482456, 0.0, 0.29378198644743925, 0.9545174854016368, -0.05087744590221245, 0.0, -0.9554154285562995, 0.29487100729458104, 0.015246243263883123, 0.0, -7.13866498561476, 2.2277540566335072, -0.19378275054822838, 1.0]]];
 // Manually set failure pattern and dents for a visual comparison.
 // Severity and impact direction cannot be recovered from these photos.
 CarDmg.prep(r,S);detail110(r,true);
 const D=newDamage('real'),H=r.dv;
 const missing=['bumperF','headLampR','mirrorL','mirrorR','hatchWing','antenna'];
 for(const f of H.fits)if(missing.includes(f.tag)||missing.includes(f.unit))CarDmg.detach(r,f,null,true);
 for(const k of ['rw','L','R'])CarDmg.breakPane(r,k,true);
 CarDmg.holeScreen(r,.88,.36,.047,true,12.3);
 const dents=[
  [-.665,.688,1.574,.666,.226,-.71,.212,.61],
  [.48,.559,1.67,-.31,.168,-.934,.117,.547],
  [-.691,.878,1.11,.547,-.827,-.12,.076,.386],
  [.586,1.299,-1.437,-.155,-.974,.166,.083,.512],
  [-.64,.964,-1.975,.39,-.364,.85,.074,.36],
  [-.859,.263,-.11,.693,.683,.204,.079,.492]
 ];
 for(const [x,y,z,nx,ny,nz,depth,rad] of dents)addDent(D,{k:'wall',x,y,z,nx,ny,nz},depth,rad);
 D.ver=6;CarDmg.deform(r,D,true);CarDmg.deform(r,D,true);
 const F=H.shape289,turned=H.fits.filter(f=>f.gone).map(f=>f.unit||f.tag);
 let rem=0;
 for(const m of H.M){
  const p=m.g.attributes.position.array;
  for(let i=0;i<m.gone.length;i++)if(m.gone[i]){
    for(let j=i*9;j<i*9+6;j++)if(p[j]!==p[j+3]){rem++;break}
  }
 }
 for(const [k,[w,h,angle,mt]] of shots.entries()){
   const camera=new T.PerspectiveCamera(angle,w/h,.1,180);
   camera.matrix.fromArray(mt);
   camera.matrix.decompose(camera.position,camera.quaternion,camera.scale);
   shadow.visible=false;
   rr.setSize(w,h,false);
   rr.render(sc,camera);
   files['_'+(143+k)+'.jpg']=rr.domElement.toDataURL('image/jpeg',.954).split(',')[1];
 }
 return {turned,dents,shots,max:F?.max,yielded:F?.yielded,tears:F?.tears,rem,files,log:JSON.stringify([turned,rem,F?.max,F?.yielded,F?.tears])};
 }finally{dropCarMesh(r)}
}
