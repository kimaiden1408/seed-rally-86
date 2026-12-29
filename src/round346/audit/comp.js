({id,cls,num,night,extra,level})=>{
 const S=G.spec, T=THREE;
 if(!window.bay289){
  const sc=new T.Scene(),rr=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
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
 const r=buildCarMesh(S,false,night),q=r.buffers150;
 try{
 sc.add(r.root);CarLights.glowFor(r);
 r.root.traverse(o=>{if(o.material?.isMeshStandardMaterial&&o.material.envMap!==env){
  o.material.envMap=env;o.material.envMapIntensity=o.name==='GlassMesh'?1.12:.45;o.material.needsUpdate=true;
 }});
 const wh=S.width||2*s.hw,length=S.len,z=(s.zf+s.zr)/2,h=s.roof+.075+(num===52?.24:num===51?.46:0),wide=length*1.145;
 shadow.visible=false;
 const center=h*.513;
 crewShow(q.rig,2);r.root.updateMatrixWorld(true);
 const cam=new T.PerspectiveCamera(42,2,.08,180), focus=new T.Vector3(0,center,z);
 const W=116,H=58,fac=Number(extra[0]||1);
 rr.setSize(W*fac,H*fac,false);
 const K=extra[1]?.split('.').map(Number)||[0,3,7,10,13,16,21,26],views=K.length;
 const canvas=document.createElement('canvas');canvas.width=W*fac*2;canvas.height=H*fac*views;
 const c=canvas.getContext('2d',{willReadFrequently:true}),log=[];
 const th=2*Math.atan((H/2)/(15.3*44)),out=[];
 cam.fov=th*180/Math.PI;cam.updateProjectionMatrix();
 sc.background=null;rr.setClearColor(0x263540,0);
 const v=cam.projectionMatrix.elements[5];
 for(let u=0;u<K.length;u++){
  const k=K[u],yaw=k*Math.PI/16,dist=44*Math.max(1,length/5.6);
  cam.position.set(Math.sin(yaw)*dist,center+dist*.115,Math.cos(yaw)*dist+z);
  cam.lookAt(focus);cam.updateMatrixWorld();
  for(let p=0;p<2;p++){
   if(p&&!bind150(q,k,cam))throw Error('No road pass');
   rr.render(sc,cam);
   c.drawImage(rr.domElement,W*fac*p,H*fac*u);
   if(p){log.push([rr.info.render.calls,rr.info.render.triangles]);restore150(q)}
  }
 }
 const L=c.getImageData(0,0,canvas.width,canvas.height).data;
 let seen=0,miss=0,more=0,rgb=0,weight=0;
 for(let u=0;u<views;u++){
  let m=0,xtra=0,n=0,diff=0;
  for(let j=u*H*fac;j<(u+1)*H*fac;j++)for(let i=0;i<W*fac;i++){
   const a=(j*canvas.width+i)*4,b=a+4*W*fac;
   if(L[a+3]>120&&L[b+3]<80)m++;
   if(L[a+3]<80&&L[b+3]>120)xtra++;
   if(L[a+3]>0||L[b+3]>0){n++;for(let ch=0;ch<3;ch++)diff+=Math.abs(L[a+ch]-L[b+ch]);}
  }
  seen+=n;miss+=m;more+=xtra;rgb+=diff;
  out.push([n,m,xtra,Math.round(diff/Math.max(1,3*n)*10)/10]);
 }
 const total=[seen,miss,more,+(rgb/(3*seen)).toFixed(2)];
 return {id,num,level,night,angles:K,out,total,draws:log,files:{'.png':canvas.toDataURL('image/png').split(',')[1]},log:JSON.stringify(total)+' '+log.map(a=>a.join('/')).join(' ')};
 }finally{restore150(q);dropCarMesh(r)}
}
