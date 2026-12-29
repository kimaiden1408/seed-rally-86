({id,cls,num,night,extra,level})=>{
 const S=G.spec, T=THREE;
 if(!window.bay289){
  const sc=new T.Scene(),rr=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});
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

 const rows=[],q=r.buffers150;
 const wpx=164,hpx=99,L=wpx*hpx*4;
 const bufferA=new Uint8Array(L),bufferB=new Uint8Array(L);
 shadow.visible=false;rr.setSize(wpx,hpx,false);const gl=rr.getContext();
 let scan;
 const shade=new T.ShaderMaterial({skinning:true,side:T.DoubleSide,
   vertexShader:`
   attribute vec3 vTriangle;
   varying vec3 faceID;
   #include <common>
   #include <skinning_pars_vertex>
   void main(){
     faceID=vTriangle;
     #include <skinbase_vertex>
     #include <begin_vertex>
     #include <skinning_vertex>
     #include <project_vertex>
   }`,
   fragmentShader:`
   varying vec3 faceID;
   void main(){gl_FragColor=vec4(faceID,1.0);}
   `});
 const ids=new Uint8Array(L);
 const trace=cam=>{
   if(!bind150(q,-1,cam))throw Error('bind');const body=q.meshes[0];
   const parent=new T.Scene();parent.background=new T.Color(0,0,0);
   const material=body.material,geo=body.geometry,other=body.parent;
   if(!scan){
     const g=scan=new T.BufferGeometry(),ix=geo.index.array;
     const code=new Uint8Array(ix.length*3);
     for(let i=0;i<ix.length;i++){
       const f=Math.floor(i/3)+1;
       code[i*3]=f&255;code[i*3+1]=(f>>8)&255;code[i*3+2]=f>>16;
     }
     g.setAttribute('vTriangle',new T.BufferAttribute(code,3,true));
     for(const k of ['position','skinIndex','skinWeight']){
       const attr=geo.attributes[k],a=new attr.array.constructor(ix.length*attr.itemSize);
       for(let i=0;i<ix.length;i++){
         for(let j=0;j<attr.itemSize;j++)a[i*attr.itemSize+j]=attr.array[ix[i]*attr.itemSize+j];
       }
       g.setAttribute(k,new T.BufferAttribute(a,attr.itemSize,attr.normalized));
     }
   }
   try{
     body.geometry=scan;body.material=shade;
     parent.add(body);rr.render(parent,cam);
     gl.readPixels(0,0,wpx,hpx,gl.RGBA,gl.UNSIGNED_BYTE,ids);
   }finally{
     other.add(body);body.material=material;body.geometry=geo;restore150(q);
   }
 };
 const details=[];
 const snap=(buf,k,cam)=>{
   if(!valid150(q)||!bind150(q,k,cam))throw Error('bind '+k);
   try{
     rr.render(sc,cam);
     gl.readPixels(0,0,wpx,hpx,gl.RGBA,gl.UNSIGNED_BYTE,buf);
     return [rr.info.render.calls,rr.info.render.triangles];
   }finally{restore150(q)}
 };
 crewShow(r,2);
 const cam=new T.PerspectiveCamera(17.4,wpx/hpx,.05,180);
 const H=m.wheels.map(a=>a.piv.position.clone());
 const modes=+extra[0]||4,maxK=+extra[1]||32;
 for(let variant=0;variant<modes;variant++){
   const dynamic=variant%2===1;
   if(dynamic)WheelViz.attach(m,setup,S);
   for(let k=0;k<maxK;k++){
     const d=-.03426+((variant*435.234025+k*.396071)%1)*.2097;
     const tr=((k*.62396042+variant*.720007)%1)*.999-.4995;
     const a=(k+tr)*Math.PI/16;
     const r=24.103+((k*.4632+variant*.216797)%1)*25.7;
     cam.fov=2*Math.atan(hpx*2.8/((r-2.7)*(52+((k*.7197+variant*.894)%1)*35.95)))*180/Math.PI;
     cam.updateProjectionMatrix();
     const steer=Math.sin(k*4.720013+variant)*.2999;
     for(const [j,v] of m.wheels.entries()){
       v.piv.position.copy(H[j]);v.piv.position.y+=(j===0||j===3?.04:-.03)*(variant?1:0);
       v.piv.rotation.set(0,j>1?0:steer,(j%2?-1:1)*.043);
       v.a=k*1.3524+variant*.993;
       wheelSc(v);
     }
     if(dynamic)WheelViz.frame(m,c,0,false);
     cam.position.set(r*Math.sin(a),.65+d*r,r*Math.cos(a));cam.lookAt(0,.472,.36);
     cam.updateMatrixWorld(true);
     const sec=sector150(q,cam,hpx);
     if(sec!==k)throw Error('sector '+k+' '+sec);
     const x=snap(bufferA,-1,cam),y=snap(bufferB,sec,cam);
     let changed=0,hi=0,sum=0,drawn=0,missing=0;
     for(let i=0;i<L;i+=4){
       let e=0;
       for(let j=i;j<i+3;j++)e=Math.max(e,Math.abs(bufferA[j]-bufferB[j]));
       const a=bufferA[i]!==bufferA[0]||bufferA[i+1]!==bufferA[1]||bufferA[i+2]!==bufferA[2];
       if(a)drawn++;
       if(e>0){
         if(!changed)trace(cam);
         const f=ids[i]+256*ids[i+1]+65536*ids[i+2]-1;
         details.push([variant,k,i/4%wpx,Math.floor(i/4/wpx),f,+(!!(q.bits[f]&(1<<sec))),...bufferA.slice(i,i+3),...bufferB.slice(i,i+3)]);
         hi=Math.max(hi,e);changed++;sum+=e;
         if(a&&bufferB[i]===bufferA[0]&&bufferB[i+1]===bufferA[1]&&bufferB[i+2]===bufferA[2])missing++;
       }
     }
     if(!drawn||y[1]>=x[1])throw Error(drawn+' pixels. '+x+' / '+y);
     rows.push([variant,k,steer,tr*11.25,d,dynamic,drawn,...x,...y,changed,hi,missing,sum]);
   }
   if(dynamic)WheelViz.detach(m);
 }
 return {rows,details,log:JSON.stringify([rows.length,Math.max(...rows.map(a=>a[10])),rows.reduce((s,a)=>s+a[11],0),Math.max(...rows.map(a=>a[12])),rows.reduce((s,a)=>s+a[13],0)])};
 }finally{dropCarMesh(r)}
}
