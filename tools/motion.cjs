'use strict';
// Drive built-in controls, rig and windscreen on the actual browser page.
// FRAMES optionally exports a sequence of the same live WebGL renders.
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const origin='http://127.0.0.1:'+(process.env.PORT||8080);
const dir=process.env.FRAMES;
const level=process.env.LEVEL||'high';
const ids=require('../src/round106/reference.json').map(q=>q.id);
function check(level) {
  frame=()=>{};
  Gfx.level=level;
  const verify=(x,s)=>{if(!x)throw Error(s);};
  const near=(x,y)=>Math.abs(x-y)<1e-5;
  window.blades115=id=>{
    const s=carById(id),r=buildCarMesh(s,false,false);
    try{
      if(s.formula){verify(!r.wipers.length,id+' open cockpit');return [];}
      const arms=r.wipePlans,front=arms.filter(w=>!w.rear);
      verify(front.length===(id==='limber_4x4'?3:2),id+' arm count');
      const mesh=r.root.getObjectByName('BodyMesh'),sk=mesh.skeleton;
      const geo=r.root.getObjectByName('GlassMesh').geometry;
      const glass=geo.index?geo.toNonIndexed():geo;
      const result=[];
      for(const w of arms){
        const surface=glass115(glass.attributes.position.array,w);
        let min=1,max=-1;
        const start=w.nodes[0].position.clone();
        const indices=w.nodes.map(b=>sk.bones.indexOf(b));
        verify(indices.every(i=>i>=5)&&new Set(indices).size===5,id+' skeleton');
        for(const i of indices)verify(mesh.geometry.attributes.skinIndex.array.includes(i),id+' missing skinned part');
        const p=new THREE.Vector3(),v=new THREE.Vector3();
        for(let j=0;j<=32;j++){
          const f=j/32;
          r.sync({wipers:f});
          verify(w.nodes[0].position.distanceTo(start)<1e-7,id+' spindle moved');
          for(const bn of w.nodes){
            bn.updateMatrix();
            verify(bn.matrix.elements.every(Number.isFinite),id+' nonfinite blade');
          }
          p.set(w.mid,0,0).applyMatrix4(w.nodes[0].matrix);
          verify(p.distanceTo(w.nodes[3].position)<.019,id+' disconnected saddle');
          for(let n=1;n<=4;n++){
            for(let k=n===1?0:1;k<=4;k++){
              v.set(k*w.len/16,0,0).applyMatrix4(w.nodes[n].matrix);
              const along=(v.y-w.baseY)*w.sn-(v.z-w.baseZ)*w.cs;
              const h=(v.y-w.baseY)*w.cs+(v.z-w.baseZ)*w.sn;
              const glassHeight=surface(v.x,along);
              verify(glassHeight!=null,id+' off glass '+w.nodes[n].name+' at '+j+','+k);
              min=Math.min(min,h-glassHeight);
              max=Math.max(max,h-glassHeight);
            }
            if(n<4)verify(v.distanceTo(w.nodes[n+1].position)<.00001,id+' split rubber');
          }
        }
        verify(min>-.001&&max<.021,id+' contact gap '+min+' … '+max);
        result.push({pane:w.rear?'rear':'front',rubberMM:Math.round(w.len*1000),
          sweepDeg:Math.round(w.sweep*180/Math.PI),gapMM:[min,max].map(g=>+(g*1000).toFixed(1))});
      }
      if(geo.index)glass.dispose();
      r.sync({wipers:0});
      return result;
    }finally{dropCarMesh(r);}
  };
  const r=G.mesh=buildCarMesh(carById('sentai_gt4'),false,false);
  G.state='run';
  const click=()=>document.querySelector('#tLights').click();
  const update=(dt=1/60)=>CarLights.update(dt,r,{});
  const motor=r.pods,lights=CarLights;
  Object.assign(Atmos,{amb:1,vis:1000,dark:.65});
  Atmos.W={...Atmos.W,rain:0,snow:0};Atmos.precipK=1;
  lights.mode='auto';lights.fogMode='off';lights.flashT=0;
  update();
  const lens=motor.lamps[0].light;
  const home=lens.p.slice();
  const assertPose=()=>{
    for(const row of motor.lamps){
      const l=row.light,point=l._gp[0];
      const g=r._glow.geometry.attributes.position;
      verify(near(g.getY(point),l.p[1])&&near(g.getZ(point),l.p[2]),'glow lost bucket');
      verify(near(r._lampAt.head[1],l.p[1]),'beam source height');
      const n=r._faces.geometry.attributes.normal;
      verify(near(n.getZ(l._fv[0]),l.n[2]),'lens normal');
    }
  };
  for(const mode of ['off','side','dip','main','auto']){
    click();verify(lights.mode===mode,'Lamps button '+mode);
    for(let i=0;i<35;i++){update();assertPose();}
    const open=['dip','main'].includes(mode);
    verify(motor.step===+open&&!!lights.head.intensity===open,'deployment '+mode);
    if(mode==='side')verify(lights.gmat.uniforms.uI.value[8]>0,'bumper lamps');
  }
  verify(near(home[1],lens.p[1]),'rest drift');
  Atmos.amb=.08;
  update(.16);const rise=motor.step;
  verify(rise>0&&rise<1,'automatic partial travel');
  Atmos.amb=1;
  update(.08);verify(motor.step<rise&&motor.step>0,'reverse during travel');
  update(.5);
  lights.flashOn();update(.37);update(.12);
  verify(lights.st.main&&motor.step===1,'flash clearance');update(.5);update(.5);
  lights.update(0,r,{},false,(1+127+256)/1024);
  verify(motor.step===.5,'replay seek');assertPose();
  update(.5);
  const night=buildCarMesh(carById('sentai_gt4'),false,true);
  verify(night.pods.step===1,'night initial');
  lights.mode='off';lights.update(.5,night,{});
  verify(night.pods.step===0,'night switch');
  dropCarMesh(night);
  for(let pass=0;pass<2;pass++){
    ScreenFx.attach(r);
    verify(ScreenFx.W.length===2,'front FX count');
    for(const w of ScreenFx.W){
      verify(w.inner>0&&w.reach>w.inner&&w.fo.length>0,'wet grid cache');
      const v=ScreenFx.bladeUV(w,.48,.62);
      verify(v&&ScreenFx.swept(v[0],v[1],.45,.51)>=0,'rubber footprint');
      const f=ScreenFx.polar(w,ScreenFx.at(v[0],v[1],ScreenFx._p));
      verify(Math.abs(f[0]-.62)<.065&&Math.abs(f[1]-.48)<.065,'blade projection');
    }
    ScreenFx.film.fill(.4);ScreenFx.wipe(.7,.1,.1);
    verify(ScreenFx.film.some(x=>x<.2)&&ScreenFx.film.some(x=>x>.3),'wet film sweep');
  }
  ScreenFx.reset();
  Atmos.W.rain=.8;
  for(let i=0;i<20;i++)Wipers.update(1/60,0);
  Atmos.W.rain=0;
  for(let i=0;i<120;i++)Wipers.update(1/60,0);
  verify(!Wipers.pos&&!Wipers.phase,'return to park');
  ScreenFx.wash=3;
  let turns=0;
  for(let i=0;i<245;i++){Wipers.update(1/60,0);if(Wipers.prev<.5&&Wipers.pos>=.5)turns++;}
  verify(turns===3&&Wipers.pos===0,'washer request');
  lights.mode='off';lights.flashT=0;update(.5);
  window.initFrames115=()=>{
    const T=THREE,scene=new T.Scene(),gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
    gl.setSize(792,480);gl.toneMapping=T.CustomToneMapping;gl.toneMappingExposure=.96;
    const key=new T.DirectionalLight(0xfff5e4,.8),fill=new T.DirectionalLight(0xcbdefa,.56);
    key.position.set(4,8,5);fill.position.set(-4,4,-5);
    scene.add(new T.HemisphereLight(0xf4f9ff,0x8b8790,.65),key,fill,r.root);
    scene.background=new T.Color(0x93a4b8);
    const cam=new T.OrthographicCamera(-1.23,1.23,.746,-.746,.01,80);
    cam.position.set(2.54,4.56,9.4);cam.lookAt(0,.89,1.1);
    const panel=document.createElement('canvas'),ctx=panel.getContext('2d');
    panel.width=792;panel.height=532;
    const names={off:'Off',side:'Position lights',dip:'Dipped beam',main:'Main beam',auto:'Automatic'};
    window.capture115=i=>{
      if([8,20,40,55,70].includes(i))click();
      update(1/15);
      const f=.5-.5*Math.cos(2*Math.PI*i/30);
      r.sync({wipers:f});
      r._glow.visible=false;
      gl.render(scene,cam);
      ctx.fillStyle='#112339';ctx.fillRect(0,0,792,532);
      ctx.drawImage(gl.domElement,0,52);
      ctx.font='bold 21px sans-serif';ctx.fillStyle='#f7d486';ctx.fillText('10    Sentai GT4',20,33);
      ctx.fillStyle='#ffffff';ctx.font='18px sans-serif';ctx.fillText('Toyota Celica GT-Four ST185',211,33);
      ctx.fillStyle='#f7d486';ctx.textAlign='right';ctx.fillText(names[lights.mode],771,33);ctx.textAlign='left';
      return panel.toDataURL('image/jpeg',.96).split(',')[1];
    };
  };
  return 'Lighting, replay, wet glass, parking and washer checks passed';
}
// Render direct front and rear views with the stock fog switch, reverse
// gear and brake inputs. Measure the lit pixels, not just the uniforms.
function rallyLights({id,night}){
  const ibiza=id==='sorrel_ve',coupe=id==='pavane_2s',maxi=id==='torvo_20',astra=id==='linnet_20v',almera=id==='rhodon_kx';
  const delta=id==='veloce_hr',cp9a=id==='katana_evo',escort=id==='bastion_rs',e30=id==='kaiser_3r',n14=id==='ronin_tx',bg=id==='hiryu_18t';
  const T=THREE, lights=CarLights, scene=new T.Scene();
  const r=buildCarMesh(carById(id),false,night);
  const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  const page=document.createElement('canvas'),ctx=page.getContext('2d',{willReadFrequently:true});
  const W=720,H=376,S=1.942;
  page.width=W*4;page.height=(H+49)*2;
  const old=[lights.mode,lights.fogMode,lights.rig];
  try{
    gl.setSize(W,H);gl.toneMapping=T.CustomToneMapping;gl.toneMappingExposure=.99;
    scene.background=new T.Color(0x879db4);
    const sun=new T.DirectionalLight(0xfff7f0,.8);
    scene.add(r.root,new T.HemisphereLight(0xfcfcff,0xb6a89c,.7),sun);
    ctx.fillStyle='#142235';ctx.fillRect(0,0,page.width,page.height);
    const cam=new T.OrthographicCamera(-S/2,S/2,S*H/W/2,-S*H/W/2,.01,40);
    const sample=(x,y,channel=0)=>{
      const a=ctx.getImageData(Math.round(x)-2,Math.round(y)-1,5,3).data;
      let sum=0;
      for(let i=channel;i<a.length;i+=4)sum+=a[i];
      return Math.round(sum/15);
    };
    const shot=(front,col,label,{mode="off",fog=false,gear=0,brake=0}={})=>{
      const dir=front?1:-1,x=W*col,y=front?0:H+49,cy=front ? .568 : .764;
      cam.position.set(0,cy,dir*8);
      cam.lookAt(0,cy,0);sun.position.set(3,7,dir*4);
      lights.mode=mode;lights.fogMode=fog?'on':'off';
      lights.update(.1,r,{gear,lastBrk:brake});
      if(bg&&r._glow.geometry.attributes.position.count!==(night?14:10))
        throw Error(id+' bulb count');
      r._glow.visible=false;
      gl.render(scene,cam);
      ctx.drawImage(gl.domElement,x,y+49);
      // The two beam tests share the last column. Keep the main-beam view.
      ctx.fillStyle='#142235';ctx.fillRect(x,y,W,49);
      ctx.fillStyle='#ffce68';ctx.font='bold 20px sans-serif';
      ctx.fillText(label,x+18,y+32);
      const read=(l,u,v,k)=>{
        const p=r.body.localToWorld(new T.Vector3(...l.p));
        p.x+=Math.sign(p.x)*u;p.y+=v;p.project(cam);
        return sample(x+W*(1+p.x)/2,y+49+H*(1-p.y)/2,k);
      };
      const values={};
      // Sample above the hot centre of the BG8Z reflectors. Green
      // distinguishes the yellow fog lamp from its amber daylight tint.
      // Sample both filaments within each Ibiza reflector independently.
      const crops=almera?(front?
        [['head',.021,.012,0],['high',-.141,-.018,0],['fog',0,.014,1],['aux',0,.032,0],['corner',.159,.004,1]]:
        [['tail',-.133,-.036,0],['outer',.104,-.042,0],['reverse',-.005,-.037,2],['indicator',.079,.04,0]]):astra?(front?
        [['head',.014,.017,0],['high',-.126,-.023,0],['fog',0,.013,1],['aux',0,.032,0],['corner',.145,-.005,1]]:
        [['tail',-.041,-.031,0],['outer',.078,-.046,0],['reverse',-.075,.052,2],['indicator',.049,.049,0]]):maxi?(front?
        [['head',.016,.011,0],['high',-.106,-.003,0],['fog',0,.018,1],['aux',0,.032,0],['corner',.116,0,1]]:
        [['tail',-.131,.007,0],['outer',.059,.039,0],['reverse',.008,-.049,2],['indicator',.136,-.05,0]]):coupe?(front?
        [['head',-.006,.008,0],['high',-.135,-.031,0],['fog',0,.018,1],['aux',0,.033,0],['corner',.119,.011,1]]:
        [['tail',-.027,-.034,0],['reverse',-.065,.021,2],['indicator',.069,.049,0]]):ibiza?(front?
        [['head',0,.03,0],['high',0,-.033,0],['fog',0,.03,1],['aux',0,.033,0],['corner',.137,0,1]]:
        [['tail',.042,-.039,0],['reverse',-.107,.017,2],['indicator',.083,.025,0]]):
        front?[['head',0,0,0],['fog',0,bg?.028:0,bg?1:0],...(night?[['aux',0,bg?.026:0,0]]:[]),...(delta||e30?[]:[['corner',bg?.224:n14?.228:escort?.116:.203,0,0]])]:
        delta?[['tail',0,-.075,0],['upper',0,.102,0],['indicator',0,.015,0],['reverse',0,0,2]]:
        bg?[['tail',-.096,.046,0],['outer',.084,.046,0],['reverse',-.119,-.021,2],['indicator',.064,-.021,1],['reflector',.03,-.068,0]]:
        n14?[['tail',-.012,-.04,0],['outer',.106,-.04,0],['reverse',-.033,.063,2],['indicator',.065,.062,0]]:
        e30?[['tail',-.013,.038,0],['outer',.097,-.038,0],['reverse',-.202,.008,2],['indicator',.192,.021,0],['reflector',0,-.041,0]]:
        escort?[['tail',-.096,-.047,0],['outer',.088,-.047,0],['reverse',-.07,.055,2],['indicator',.065,.055,0]]:
        cp9a?[['tail',.117,-.077,0],['reverse',-.071,.021,2],['stop',0,0,0],['clear',.068,.021,2],['indicator',.103,.084,0]]:
          [['tail',0,.023,0],['reverse',-.12,-.056,2],['stop',0,0,0],['indicator',.063,-.052,0]];
      for(const [kind,u,v,k] of crops){
        const source=kind==='corner'||kind==='high'?'head':kind==='reverse'?(delta?'rev':'tail'):['upper','indicator','clear','outer','reflector'].includes(kind)?'tail':kind;
        const lamps=r.lamps.filter(l=>l.kind===source);
        if((delta||e30)&&kind==='head'){
          const beam=outer=>lamps.filter(l=>(Math.abs(l.p[0])>(e30?.5:.58))===outer).map(l=>read(l,u,v,k));
          values.head=beam(true);
          values.inner=beam(false);
        }else values[kind]=lamps.map(l=>read(l,u,v,k));
      }
      return values;
    };
    const off={...shot(true,0,almera?'24    Rhodon KX    /    Lights off':astra?'23    Linnet 20V    /    Lights off':maxi?'22   Torvo 20   /   Lights off':coupe?'21   Pavane 2S   /   Lights off':ibiza?'20   Sorrel VE   /   Lights off':bg?'16    Hiryu 18T    /    '+(night?'Night kit':'Lamps off'):night?'15    Ronin TX    /    Night kit':n14?'15    Ronin TX    /    Lamps off':e30?'14    Kaiser 3R    /    Lamps off':escort?'13    Bastion RS    /    Day covers':delta?'09    Veloce HR     /     Lamps off':cp9a?'12    Katana Evo    /    Day covers':'11    Acrobat 2T     /     Day covers'),...shot(false,0,'Rear lamps off')};
    const states={
      dip:shot(true,1,'Dipped beam',{mode:'dip'}),
      fog:shot(true,2,'Fog lamps and sidelights',{fog:true}),
      dippedFog:shot(true,3,'Dipped beam and fog lamps',{mode:'dip',fog:true}),
      both:shot(true,3,'Main beam and fog lamps',{mode:'main',fog:true}),
      side:shot(false,1,'Tail lamps',{mode:'side'}),
      brake:shot(false,2,'Brake lamps',{brake:1}),
      reverse:shot(false,3,'Reverse lamps',{gear:-1})
    };
    return {off,states,image:page.toDataURL('image/jpeg',.94).split(',')[1]};
  }finally{
    [lights.mode,lights.fogMode,lights.rig]=old;
    gl.dispose();dropCarMesh(r);
  }
}
// Compare the two wheel paths at the same hub. Feed the loaded replay
// through the stage renderer so that tread and rim shaders are exercised.
function groupAWheels(id){
  const S=carById(id),env={surface:'tarmac',air:20,wet:0};
  const P=setupSpec(S,setupRec(S,env),env);
  const T=THREE,scene=new T.Scene(),r=buildCarMesh(S,false,false);
  const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  const page=document.createElement('canvas'),ctx=page.getContext('2d');
  const W=720,H=540,on=WheelViz.on;
  try{
    page.width=2*W;page.height=H+49;gl.setSize(W,H);
    gl.toneMapping=T.CustomToneMapping;gl.toneMappingExposure=.99;
    scene.background=new T.Color(0x879db4);
    const sun=new T.DirectionalLight(0xfff7f0,.95);
    sun.position.set(6,7,4);
    scene.add(r.root,new T.HemisphereLight(0xfcfcff,0xb6a89c,.8),sun);
    const cam=new T.OrthographicCamera(-.6,.6,.45,-.45,.01,40);
    const hub=r.wheels[0].piv.getWorldPosition(new T.Vector3());
    cam.position.set(hub.x+5*Math.sign(hub.x),hub.y+.07,hub.z);
    cam.lookAt(hub.x,hub.y+.07,hub.z);
    function shot(col,text){
      gl.render(scene,cam);
      ctx.fillStyle='#142235';ctx.fillRect(W*col,0,W,49);
      ctx.drawImage(gl.domElement,W*col,49);ctx.fillStyle='#ffce68';ctx.font='bold 20px sans-serif';
      ctx.fillText(text,W*col+18,32);
    }
    shot(0,S.name+'    /    Standard wheel');
    WheelViz.on=true;
    const c={w:r.wheels.map(()=>({Fz:3000,omega:0,surf:'tarmac'}))};
    wvTick(r,c,P,S,.02,true);
    const [style,count]=id==='hiryu_18t'?['bg',6]:id==='ronin_tx'?['nme',24]:id==='kaiser_3r'?['brimwell',5]:id==='bastion_rs'?['monte',20]:id==='katana_evo'?['cp9a',5]:['evo',20];
    if(!r.wv||r.wv.W.length!==4||r.design.rim[0]!==style||r.design.rim[1]!==count)
      throw Error(id+' stage wheel fit');
    const triangles=m=>{
      const g=m.geometry;
      for(const attr of [g.attributes.position,g.attributes.normal])
        if(!attr.array.every(Number.isFinite))throw Error('Invalid wheel geometry');
      return (g.index||g.attributes.position).count/3;
    };
    const wheels=r.wv.W.map(({rm,tm,sd,sh})=>({side:sd,size:sh.dim,rim:triangles(rm),tyre:triangles(tm)}));
    shot(1,'Detailed wheels    /    Tarmac at 3 kN per wheel');
    return {wheels,image:page.toDataURL('image/jpeg',.94).split(',')[1]};
  }finally{
    WheelViz.detach(r);WheelViz.on=on;
    gl.dispose();dropCarMesh(r);
  }
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const p=await browser.newPage({viewport:{width:800,height:450}}),errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
    await p.addInitScript(()=>localStorage.setItem('sr86.gfx','"vlow"'));
    await p.goto(origin+'/#202/midday/clear',{waitUntil:'domcontentloaded',timeout:90000});
    await p.waitForFunction(()=>typeof G==='object'&&G.T,null,{timeout:65000});
    console.log(await p.evaluate(check,level));
    for(const [id,file] of [['veloce_hr',process.env.DELTA_WHEELS],['katana_evo',process.env.CP9A_WHEELS],['bastion_rs',process.env.RS_WHEELS],['kaiser_3r',process.env.E30_WHEELS],['ronin_tx',process.env.N14_WHEELS],['hiryu_18t',process.env.BG_WHEELS]]){
      if(!file)continue;
      const {wheels,image}=await p.evaluate(groupAWheels,id);
      fs.writeFileSync(file,Buffer.from(image,'base64'));
      console.log(JSON.stringify({wheels,id}));
    }
    for(const [id,file,night=false] of [['acrobat_2t',process.env.GC8_LIGHTS],['veloce_hr',process.env.DELTA_LIGHTS],['katana_evo',process.env.CP9A_LIGHTS],['bastion_rs',process.env.RS_LIGHTS],['kaiser_3r',process.env.E30_LIGHTS],['ronin_tx',process.env.N14_BAR,true],['ronin_tx',process.env.N14_LIGHTS],['hiryu_18t',process.env.BG_BAR,true],['hiryu_18t',process.env.BG_LIGHTS],['sorrel_ve',process.env.IBIZA_LIGHTS,true],['pavane_2s',process.env.PAVANE_LIGHTS,true],['torvo_20',process.env.TORVO_LIGHTS,true],['linnet_20v',process.env.LINNET_LIGHTS,true],['rhodon_kx',process.env.RHODON_LIGHTS,true]]){
      if(!file)continue;
      const {off,states,image}=await p.evaluate(rallyLights,{id,night});
      fs.writeFileSync(file,Buffer.from(image,'base64'));
      console.log(JSON.stringify({id,night,off,states}));
      const delta=id==='veloce_hr';
      const lit={dip:['head'],fog:['fog'],dippedFog:['head','fog'],both:delta||id==='kaiser_3r'?['head','inner','fog']:['head','fog'],
        side:delta?['tail','upper']:['tail'],brake:delta?['tail','upper']:['tail','stop'],reverse:['reverse']};
      if(id==='bastion_rs'||id==='kaiser_3r'||id==='ronin_tx'||id==='hiryu_18t')lit.side=lit.brake=['tail','outer'];
      if(id==='torvo_20'||id==='linnet_20v'||id==='rhodon_kx'){
        lit.both.push('high');
        lit.side=lit.brake=['tail','outer'];
      }
      if(id==='sorrel_ve'||id==='pavane_2s'){
        lit.both.push('high');
        lit.side=lit.brake=['tail'];
      }
      if(night)lit.both.push('aux');
      for(const [name,values] of Object.entries(states)){
        for(const [k,samples] of Object.entries(values)){
          const active=lit[name].includes(k);
          const match=samples.every((v,i)=>{
            // Fog selects the small position bulbs inside the headlight reflectors.
            if(name==='fog'&&k==='head')return v>off.head[i]&&v<states.dip.head[i]-8;
            if((id==='hiryu_18t'||id==='ronin_tx')&&(k==='indicator'||k==='reflector'))return v===off[k][i];
            // Other cars carry 8% of the adjacent tail intensity on IF[7].
            // Bound the visible spill by the red lens response in this frame.
            if(k==='clear'){
              // Blue channel of the clear outer reflector. The neighbouring
              // reversing cell must leave this region unchanged in reverse.
              const spill=v-off.clear[i],red=values.tail[i]-off.tail[i];
              return Math.abs(spill)<=1+Math.max(0,red)*.26;
            }
            if(k==='indicator'||k==='reflector'){
              const spill=v-off[k][i],red=values.tail[i]-off.tail[i];
              return Math.abs(spill)<=1+Math.max(0,red)*.18;
            }
            return active?v>off[k][i]+12:Math.abs(v-off[k][i])<=8;
          });
          if(samples.length!==(k==='aux'?4:k==='stop'?1:2)||!match)throw Error(id+' '+name+' incorrect '+k);
        }
      }
      if(states.brake.tail.some((v,i)=>v<=states.side.tail[i]+10))throw Error(id+' brake intensity');
    }
    if(dir){
      fs.mkdirSync(dir,{recursive:true});
      await p.evaluate(()=>initFrames115());
      for(let i=0;i<90;i++){
        const data=await p.evaluate(i=>capture115(i),i);
        fs.writeFileSync(path.join(dir,String(i).padStart(3,'0')+'.jpg'),Buffer.from(data,'base64'));
      }
    }
    const rows={};
    for(const id of ids)rows[id]=await p.evaluate(id=>blades115(id),id);
    if(process.env.REPORT)fs.writeFileSync(process.env.REPORT,JSON.stringify(rows,null,2));
    console.log(Object.values(rows).flat().length+' assemblies checked across '+ids.length+' models');
    if(errors.length)throw Error(errors.join('\n'));
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
