// Both entry points use a fresh stock rig. Never disassemble the player's
// selected stage car. Only the comparison view removes the outer shell.
function stand169(start,solo=false){
 if(document.querySelector('#stand169'))return;
 const dialog=document.createElement('dialog');dialog.id='stand169';dialog.setAttribute('aria-label','Mechanical inspection');
 dialog.style.cssText='border:0;padding:0;max-width:none;max-height:none;width:100vw;height:100dvh;margin:0;background:#f1f2ee;position:fixed;inset:0';
 const host=document.createElement('div');host.style.height='100%';dialog.append(host);const d=host.attachShadow({mode:'open'});document.body.append(dialog);
 d.innerHTML=`<style>
 *{box-sizing:border-box}section{display:flex;flex-direction:column;height:100%;font:14px/1.3 system-ui,sans-serif;color:#192724;letter-spacing:0;text-align:left}
 button,select,input{font:inherit;color:inherit;accent-color:#bf4a29}button,select{cursor:pointer;border:none;background:none;border-radius:5px;padding:8px 12px;font-weight:630;white-space:nowrap}button:hover{background:#e2e5de}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #f37f44}
 select{height:38px;min-height:38px;padding:0 10px;color:#fbfaf6;background:#2b3939;font-size:16px;min-width:0;width:clamp(180px,29vw,365px);text-overflow:ellipsis}
 header,nav,footer,aside{display:flex;gap:8px;align-items:center}header{background:#142324;color:#fffdf6;padding:13px 22px}header button{background:#2b3939;font-size:20px;line-height:1}header button:hover{background:#415555}header b{margin-right:auto;font-size:15px;letter-spacing:1.3px;font-style:italic}header b i{color:#ffc95d;margin-left:2px}header small{color:#c4ceca;font:12px ui-monospace,monospace;letter-spacing:1px;margin:0 12px}#close{font-size:14px;padding:11px}
 nav{padding:9px 22px;font-size:13px;border-bottom:1px solid #cdd2ce;overflow:auto;background:#fcfcfa}nav button[aria-pressed=true]{background:#183c36;color:white}
 main{flex:1;position:relative;min-height:0;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 48% 43%,#fbfcf9 10%,#e4e9e6 78%,#d9dfdc 100%)}main:before{content:"";position:absolute;inset:0;background:linear-gradient(#4659510a 1px,transparent 1px),linear-gradient(90deg,#4659510a 1px,transparent 1px);background-size:32px 32px}
 canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}canvas:active{cursor:grabbing}
 article{position:absolute;top:22px;left:24px;pointer-events:none;padding:12px 16px 13px;border-left:3px solid #c0532d;background:rgba(250,251,248,.93);border-radius:1px 6px 6px 1px;max-width:275px}
 h1{font-size:25px;line-height:1.1;letter-spacing:-.8px;margin:5px 0 7px}small,#num{font:600 11px ui-monospace,monospace;letter-spacing:1px;color:#905036;text-transform:uppercase}#spec{font-size:13px;color:#3f514e}
 aside{position:absolute;right:22px;top:22px;background:#fbfcf9;box-shadow:0 2px 9px #31433c22;padding:4px;border-radius:6px;font-size:13px;gap:3px}
 aside button[aria-pressed=true]{background:#f3c95f;color:#182624}#zoom{position:absolute;right:22px;bottom:20px;display:flex;background:#fff;border-radius:6px;box-shadow:0 2px 9px #31433c18}#zoom button{padding:10px 14px}#hint{position:absolute;left:22px;bottom:20px;padding:6px 9px;font-size:12px;border-radius:4px;background:#f6f8f4e0;color:#3d514c;pointer-events:none}
 footer{background:#fcfcfa;padding:13px 22px 15px;border-top:1px solid #cdd2ce;gap:22px}label{display:flex;gap:10px;align-items:center;min-width:0;font-size:13px;font-weight:650;flex:1}input{min-width:50px;width:100%;flex:1}output{font:12px ui-monospace,monospace;color:#395951;min-width:55px;text-align:right}
 #animate{background:#e9ede7;min-width:124px}#animate[aria-pressed=true]{background:#173b36;color:white}#mode{margin-left:auto;color:#546762;padding-left:14px;font:11px ui-monospace,monospace;letter-spacing:.8px;white-space:nowrap}
 @media(max-width:850px){#mode,header small{display:none}nav,header,footer{padding:9px}nav{gap:2px}nav button{padding:8px}article{top:12px;left:12px;padding:8px 10px}aside{top:12px;right:12px}footer{gap:12px}h1{font-size:20px}header b{font-size:12px}#hint{left:12px;bottom:12px}#zoom{right:12px;bottom:12px}}
 @media(max-width:625px){header b,#hint{display:none}select{width:0;flex:1;font-size:14px}header{gap:5px}header button{padding:9px 11px}nav{font-size:12px}nav button{flex:auto}nav button:nth-child(2){display:none}article{top:9px;left:9px;max-width:62%}article small{font-size:10px}article h1{font-size:18px;margin:3px 0}#spec{font-size:11px}aside{top:10px;right:10px}aside button{padding:7px 9px}footer{display:grid;grid-template-columns:1fr auto;gap:5px 8px;padding:10px 11px max(10px,env(safe-area-inset-bottom))}label{grid-column:1;gap:5px;font-size:12px}label span{min-width:48px}#animate{grid-column:2;grid-row:1/3;min-width:83px;font-size:12px;padding:12px 6px}output{font-size:11px;min-width:46px}#zoom button{padding:8px 12px}}
 @media(max-height:500px){header,footer,nav{padding:4px 8px}article{top:7px;left:7px}#spec,#hint,header small{display:none}article h1{font-size:16px;margin:2px 0}aside{top:7px;right:7px}nav button{padding:6px 10px}}
 .picker{position:relative;min-width:0;width:clamp(170px,29vw,365px);font:600 15px/38px system-ui,sans-serif;height:38px;border-radius:5px;background:#2b3939;padding:0 28px 0 13px}
 .picker:after{content:"⌄";position:absolute;right:12px;top:-2px;pointer-events:none}
 .picker:focus-within{outline:2px solid #f37f44}
 #picked{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .picker select{position:absolute;inset:0;width:100%;opacity:0}
 @media(max-width:625px){.picker{flex:1;font-size:14px;padding-left:9px}}
 </style>
 <section><header><b>SEED RALLY <i>86</i></b><small>Mechanical inspection</small>
 <button id="prev" aria-label="Previous car">‹</button><div class="picker"><span id="picked"></span><select id="car" aria-label="Vehicle"></select></div><button id="next" aria-label="Next car">›</button>
 ${solo?'':'<button id="close">Back</button>'}</header>
 <nav><button data-k="engine">Engine</button><button data-k="full">Overview</button><button data-k="drive">Drivetrain</button><button data-k="front">Front axle</button><button data-k="rear">Rear axle</button><span id="mode">3D / STOCK</span></nav>
 <main><article><small id="num"></small><h1></h1><div id="spec"></div></article>
 <aside aria-label="Build comparison"><button id="old" title="Previous model">168</button><button id="now" title="Detailed model">169</button></aside>
 <div id="zoom"><button id="minus" aria-label="Zoom out">−</button><button id="fit">Reset</button><button id="plus" aria-label="Zoom in">+</button></div>
 <div id="hint">Drag to orbit · Scroll to zoom · Shift-drag to pan</div></main>
 <footer><label><span>Steering</span><input id="steer" type="range" min="-28" max="28" value="0"><output id="deg">0°</output></label>
 <label><span>Travel</span><input id="travel" type="range" min="-50" max="90" value="0"><output id="mm">0 mm</output></label><button id="animate" aria-pressed="false">Spin wheels</button></footer></section>`;
 const q=s=>d.querySelector(s),car=q('#car'),stage=q('main'),elem=q('section'),select=k=>d.querySelectorAll(k);
 const groups={B:'Group B',A:'Group A',F2:'Formula 2',WRC:'WRC',R2:'Rally2',G4:'Group 4',SP:'Special'};
 let idx=Math.max(0,CARS.indexOf(start)),v,key='engine',old=false,spin=false,ang=0,raf=0,stamp=0,yaw,pitch,h,center,offset=0;
 for(let [i,S]of CARS.entries())car.add(new Option(String(i+1).padStart(2,'0')+'   '+S.name,i));
 const gfx=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
 gfx.setPixelRatio(Math.min(devicePixelRatio,2));gfx.outputEncoding=THREE.sRGBEncoding;
 gfx.shadowMap.enabled=true;gfx.shadowMap.type=THREE.PCFSoftShadowMap;
 const cv=gfx.domElement;stage.prepend(cv);const scene=new THREE.Scene(),eye=new THREE.OrthographicCamera(-1,1,1,-1,.01,40);
 const lamp=(x,y,z,col,i)=>{const l=new THREE.DirectionalLight(col,i);l.position.set(x,y,z);scene.add(l);return l};
 const keyLight=lamp(3,7,4,0xfff5e3,1.24);
 keyLight.castShadow=true;keyLight.shadow.mapSize.set(2048,2048);keyLight.shadow.bias=-.0002;keyLight.shadow.normalBias=.0012;
 const sc=keyLight.shadow.camera;Object.assign(sc,{near:.2,far:17});scene.add(keyLight.target);
 lamp(-5,3,-4,0xe2efff,.82);lamp(4,-4,-2,0xe7f1ff,.44);
 scene.add(new THREE.HemisphereLight(0xe8f2ff,0xd1bda9,.75));
 const frame=(t=0)=>{
   if(!v)return;
   if(spin&&t){ang+=Math.min((t-stamp)*.001,.05)*2.1;stamp=t}
   const m=v.m,s=+q('#steer').value,mm=+q('#travel').value;
   q('#mm').textContent=mm+' mm';q('#deg').textContent=s+'°';
   m.wheels.forEach((w,j)=>{w.piv.position.y=v.wp[j].y+mm*.001;w.piv.rotation.y=j<2?s*.01745329252:0;w.w.rotation.x=ang});
   m.input110=ang*2.73;
   MechParts.sync(m,m.mech,null);if(!old)MechParts.sync(m,m.motion169,null);
   const aspect=stage.clientWidth/Math.max(1,stage.clientHeight);
   const H=h*Math.max(1,1.48/aspect),W=H*aspect;
   Object.assign(eye,{left:-W*.5,right:W*.5,top:H*(.5+offset),bottom:H*(-.5+offset)});eye.updateProjectionMatrix();
   eye.position.set(center[0]+10*Math.sin(yaw)*Math.cos(pitch),center[1]+10*Math.sin(pitch),center[2]+10*Math.cos(yaw)*Math.cos(pitch));
   eye.lookAt(...center);
   gfx.render(scene,eye);
   if(t)raf=spin?requestAnimationFrame(frame):0;
 };
 const size=()=>{
   gfx.setSize(Math.max(stage.clientWidth,1),Math.max(stage.clientHeight,1),false);
   offset=stage.clientWidth<625?.087:.012;frame()
 };
 function reset(){
   [center,yaw,pitch,h]=v.shot(key);h*=key==='engine'?1.19:1.1;
   const r=key==='full'||key==='drive'?4.8:1.58;
   keyLight.target.position.set(...center);keyLight.position.set(center[0]+3,center[1]+7,center[2]+(center[2]<0?-4:4));
   Object.assign(sc,{left:-r,right:r,top:r,bottom:-r});sc.updateProjectionMatrix();
   v.axleView(key);v.reset(old);
   for(let a of select('[data-k]'))a.setAttribute('aria-pressed',a.dataset.k===key);
   q('#old').setAttribute('aria-pressed',old);q('#now').setAttribute('aria-pressed',!old);
   q('#hint').textContent=old&&idx===53&&key==='engine'?'Build 168 had no separate V10 mesh.':'Drag to orbit · Scroll to zoom · Shift-drag to pan';
   frame()
 }
 function build(i){
   const S=CARS[idx=(i+CARS.length)%CARS.length];
   car.value=idx;q('#picked').textContent=car.options[idx].text;
   if(v){scene.remove(v.root);v.dispose();v=null}
   const before=Gfx.level;
   try{Gfx.level='high';v=cut169(S)}finally{Gfx.level=before}
   v.root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(v.root);
   q('h1').textContent=S.name;
   q('#num').textContent=groups[S.cls]+'   /   '+String(idx+1).padStart(2,'0')+' of '+CARS.length;
   const Q=bay36Parts(v.m.design||{},S)||{},tt={strut:'Strut',wishbone:'Double wishbone',twist:'Twist beam',trailing:'Trailing arm',leaf:'Leaf spring',beam:'Beam axle',live:'Live axle',semi:'Semi-trailing arm',multi:'Multi-link'};
   q('#spec').textContent=(S.epos==='mid'?'Mid':S.epos==='rear'?'Rear':'Front')+' · '+(Q.layout==='vee'?'V':Q.layout==='flat'?'Flat ':'Inline ')+S.cyl+' · '+(S.tandem?'6×6':S.fs===1?'FWD':S.fs===0?'RWD':'4WD');
   q('#mode').textContent=S.suspT.map(k=>tt[k]||k).join('  /  ').toUpperCase();
   reset()
 }
 const zoom=k=>{h=Math.min(8,Math.max(.18,h*k));frame()};
 const toggle=()=>{
   spin=!spin;q('#animate').setAttribute('aria-pressed',spin);q('#animate').textContent=spin?'Stop spin':'Spin wheels';
   if(spin&&!raf){stamp=performance.now();raf=requestAnimationFrame(frame)}
 };
 q('#animate').onclick=toggle;
 for(let a of select('[data-k]'))a.onclick=()=>{key=a.dataset.k;reset()};
 for(let a of select('aside button'))a.onclick=()=>{
   old=a.id==='old';v.reset(old);
   q('#old').setAttribute('aria-pressed',old);q('#now').setAttribute('aria-pressed',!old);
   q('#hint').textContent=old&&idx===53&&key==='engine'?'Build 168 had no separate V10 mesh.':'Drag to orbit · Scroll to zoom · Shift-drag to pan';frame()
 };
 q('#steer').oninput=q('#travel').oninput=()=>frame();q('#plus').onclick=()=>zoom(.8);q('#minus').onclick=()=>zoom(1.25);
 q('#fit').onclick=()=>{q('#steer').value=q('#travel').value=0;ang=0;reset()};
 q('#prev').onclick=()=>build(idx-1);q('#next').onclick=()=>build(idx+1);car.onchange=()=>build(+car.value);
 const pts=new Map(),dist=()=>{let [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 cv.onpointerdown=e=>{pts.set(e.pointerId,e);cv.setPointerCapture(e.pointerId)};
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>pts.delete(e.pointerId);
 cv.onpointermove=e=>{
   let a=pts.get(e.pointerId);if(!a)return;let last=pts.size===2&&dist();pts.set(e.pointerId,e);
   if(last&&dist()>0){zoom(last/dist());return}
   let dx=e.x-a.x,dy=e.y-a.y;
   if(e.shiftKey||e.buttons===2){
     let speed=(eye.top-eye.bottom)/cv.clientHeight,E=eye.matrixWorld.elements;
     center=center.map((u,i)=>u+speed*(dy*E[4+i]-dx*E[i]))
   }else{yaw-=dx*.008;pitch=clamp(pitch+dy*.008,-1.565,1.565)}
   frame()
 };
 cv.oncontextmenu=e=>e.preventDefault();cv.ondblclick=()=>reset();
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(Math.min(.3,Math.max(-.3,e.deltaY*.001))))},{passive:false});
 for(let ev of ['keydown','keyup','wheel','pointerdown','pointermove','pointerup'])elem.addEventListener(ev,e=>e.stopPropagation());
 elem.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select'))return;
   if(e.key.toLowerCase()==='b')q(old?'#now':'#old').click();
   if(e.key==='ArrowLeft')build(idx-1);
   if(e.key==='ArrowRight')build(idx+1);
 });
 dialog.oncancel=e=>{if(solo)e.preventDefault()};
 if(!solo)q('#close').onclick=()=>dialog.close();
 const ro=new ResizeObserver(size);dialog.onclose=()=>{
   ro.disconnect();cancelAnimationFrame(raf);spin=false;if(v)v.dispose();v=null;
   keyLight.shadow.map?.dispose();gfx.dispose();gfx.forceContextLoss();dialog.remove()
 };
 dialog.showModal();
 try{build(idx);size();ro.observe(stage);q('#now').focus({preventScroll:true})}
 catch(err){dialog.close();throw err}
}
