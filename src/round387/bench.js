({num,id,level,night})=>{
  const S=G.spec,m=buildCarMesh(S,false,night),C=CarLights,crew=m.crewRig;
  try{
    m.crewRig=null;C.glowFor(m);
    scene.fog ||= new THREE.Fog(0x7890a2,180,650);
    Object.assign(Atmos,{W:{vis:350,rain:0},amb:.24,dark:.76,vis:350});
    Object.assign(C,{mode:'off',fogMode:'off',flashT:0});
    CarDmg.prep(m,S);
    const rows=[],check=(a,b,k)=>{if(a!==b)throw Error([k,a,b].join('  '))};
    const lamps=m.root.getObjectByName('DashLights'),win=m.root.getObjectByName('DashScreen');
    check(lamps.material===win.material,true,'same atlas');
    const tex=win.material.map,ctx=tex.image.getContext('2d');
    const rev=new Set([0,1,299,300,301,5000,7000,14200,15500,15749,15750,15751,16000,16500,17000,18000]);
    for(let v=7000;v<=17000;v+=250)for(const delta of [-1,0,1])rev.add(v+delta);
    for(let i=0;i<=6;i++){
      const r=14200+1550*(i+.5)/6;
      rev.add(Math.floor(r));rev.add(Math.ceil(r));
    }
    const trials=[...rev].sort((a,b)=>a-b).flatMap(rpm=>[.041,.097,.331,.532].map(t=>[rpm,t,'live']));
    trials.push([0,0,'check'],[15000,0,'check'],[16000,0,'isolated'],[0,0,'isolated']);
    for(const [i,[rpm,t,status]] of trials.entries()){
      const water=[109,110,110.1,119,56,86,107,119][i%8],oilP=[.3,1,4.3,1.1,.1,.7,3,0][(i>>2)%8];
      const speed=(i*11%359)+.68,gear=i%9-1,off=status==='isolated',test=status==='check';
      const c={lampTest379:true,rpm,gear,u:(gear<0?-speed:speed)/3.6,v:0,delta:0,lastBrk:+(i%8===0),
        lastThr:.8,es:{Tc:water,run:rpm>300?'run':'off'},oilP,seconds381:t,phase381:t,
        check387:test,isolate387:off,dark387:!!night,signal380:3};
      animateInterior(m,c,S,.1,false,false,10);
      const p=m.display.state387,flash=t%.14<.07,phase=t%.6<.3?1:2;
      const count=off?0:test?6:rpm>=15750?(flash?6:0):
        Math.max(0,Math.min(6,Math.floor((rpm-14200)*6/1550+.5)));
      const bar=off?0:test?40:Array.from({length:40},(_,k)=>+(rpm>7000+k*250)).reduce((a,b)=>a+b,0);
      check(p.count,count,'lights '+rpm);check(p.segments,bar,'bar '+rpm);
      check(p.oil,rpm>300&&oilP<1&&!test&&!off?phase:0,'oil');
      check(p.water,water>110&&!test&&!off?phase:0,'heat');
      check(p.gear,off?'':test?'8':gear===-1?'R':gear===0?'N':String(gear),'gear');
      check(p.speed,off?0:test?888:Math.round(speed),'km/h');
      check(p.temp,off?0:test?188:Math.round(water),'water');
      if(i%11===0||rpm>=15740||off||test){
        const pix=ctx.getImageData(340,239,170,1).data;
        for(let j=0;j<6;j++){
          const a=(3+j*30)*4;
          check(pix[a]+pix[a+1]+pix[a+2]>500,j<count,'paint '+rpm+' '+j);
          if(j<count){
            const t=a+8*4;
            const [r,g,b]=pix.slice(t,t+3);
            check(j===0||j===4?g>r&&g>b:j===5?b>r&&b>g:j===1?r>g&&g>b*2:r>g*3&&r>b*3,true,'tint '+j);
          }
        }
      }
      C.fogMode=i%3===2?'auto':i%3?'on':'off';
      Atmos.W.rain=i%5?.1:0;
      C.update(1/60,m,c,false);
      check(+!!C.st.rain,+(C.fogMode==='on'||C.fogMode==='auto'&&Atmos.W.rain>.05),'rain');
      for(const v of ['dip','side','main','fog','rev','brake','turn380'])check(!!C.st[v],false,v);
      rows.push([rpm,t,status,gear,p.gear,Math.round(speed),p.speed,water,p.temp,oilP,p.water,p.oil,p.segments,p.count,+p.shift,C.fogMode,+!!C.st.rain]);
    }
    return {id,num,level,night,rows,log:[rows.length,'readings',tex.version,'uploads'].join(' ')};
  }finally{m.crewRig=crew;C.off();dropCarMesh(m)}
}
