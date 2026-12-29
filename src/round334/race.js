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
 const r=buildCarMesh(S,false,night);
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
 const files={};
 const aF=S.wb*(1-S.wf),at=([x,y,d])=>new T.Vector3(x,y,aF-d);
 const e={surface:'tarmac',air:21,wet:0}, setup=setupSpec(S,setupBase(S),e);
 const m=r,rep=false,c=G.car={u:8,v:0,psi:0,hint:0,vyb:0,tyre:[],dmg:newDamage('real'),w:r.wheels.map(w=>({Fy:0,Fz:0,omega:0,x:w.piv.position.x,y:.33,z:w.piv.position.z,surf:'tarmac',g:0,gt:[0,1,0]}))};
 CarDmg.prep(m,S);const w=m.wheels[0];
 WheelViz.attach(m,setup,S);
 const rows=[],q=m.buffers150,X=m.wv.W[0];
 const p=profile150(m.root);
 for(const step of ['side','rear','flex','loaded','flat','rim','off','restored']){
    const i=step==='rear'?2:0;
    const rad=m.wheelRAx[i>>1],qv=m.wv.W[i],wc=m.wheels[i],corner=c.w[i],D=c.dmg.w[i];
    if(step==='loaded'||step==='flat'){corner.Fz=5700;corner.Fy=950;corner.g=step==='flat'?.096:.031}
    if(step==='flat'){D.flat=1;D.tl=.82;D.rim=.45}
    if(step==='rim'){D.deb=1;D.rim=.9}
    if(step==='off'){D.off=1;D.broke=1;CarDmg.update(m,c,S,.18);fm64Torn(m,m.mech)}
    if(step==='restored'){m.dv.lost[0]=0;D.off=0;D.deb=0;D.flat=0;D.rim=0;corner.g=0;corner.Fy=0;corner.Fz=0;fm64Torn(m,m.mech)}
    if(step!=='side'&&step!=='rear')w.piv.rotation.y=-.24;
    if(step==='off')w.a=2;else if(step==='flex')w.a=.4;
    wheelSc(w);WheelViz.frame(m,c,0,false);
    const f=wc.piv.position,cam=new T.PerspectiveCamera(39,1.348,.013,28);
    cam.position.copy(f).add(new T.Vector3(step==='flex'?.839:1.14,.071,step==='rear'?-.21:step==='flex'?.786:.083));
    cam.lookAt(f);shadow.visible=false;rr.setSize(514,381,false);rr.render(sc,cam);
    files['_'+step+'.jpg']=rr.domElement.toDataURL('image/jpeg',.953).split(',')[1];
    rows.push([step,qv.g.visible,qv.tm.visible,qv.uT.uS.value.toArray(),qv.uR.uRd.value.toArray()]);
 }
 WheelViz.detach(m);
 const size=p&&p.headings;
 return {rows,files,size,log:JSON.stringify([size&&Math.max(...size.map(a=>a[0])),rows])};
 }finally{dropCarMesh(r)}
}
