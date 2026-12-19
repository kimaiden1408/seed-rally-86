// Run with the Solo script loaded, before init(). "level" is a graphics
// preset. These tests drive the same instrument pivots used in a stage.
([level,night])=>{
  const S=carById('xebec_24v'), saved=[G.car,G.odo,G.time,Gfx.level], out=[];
  Gfx.level=level;
  const m=buildCarMesh(S,false,night), I=m.I,R=m.crewRig.R;
  const check=(test,result,measured)=>{if(!result)throw Error([test,measured].join(' '));out.push([level,night?'night':'day',test,'pass',measured])};
  const fraction=q=>Math.round((.75*Math.PI-q.rotation.z)/(1.5*Math.PI)*10000)/10000;
  const near=(x,y,e=.001)=>Math.abs(x-y)<e;
  try{
    const g=m.root.getObjectByName('InteriorMesh').geometry;
    const part=g.userData.gb.parts,body=m.root.getObjectByName('BodyMesh').geometry.userData.gb;
    const faces=part.filter(p=>p.kind==='gauge');
    check('seven separate dials',faces.length===7,faces.length);
    check('live needle pivots',I.g35.map(q=>q.dial).join(',')==='3,10,9',2+I.g35.length);
    const inner=body.parts.filter(p=>p.kind==='innerCard'),doors=m.panels.filter(p=>p.id.startsWith('door'));
    check('liner on each door',inner.length===2&&doors.every(p=>inner.some(b=>body.pn.slice(b.start,b.end).every(t=>t===p.n))),inner.length);
    const c=G.car={u:0,v:0,delta:0,rpm:0,es:{Tc:84},lastThr:.41,dmg:{oil:1}};
    // Skip crew IK here. The full game exercises it in the stage smoke test.
    const rig={...m,crewRig:null};
    for(const [rpm,kmh] of [[0,0],[1500,30],[5700,125],[S.redline,210],[10000,250]]){
      c.rpm=rpm;c.u=kmh/3.6;G.time=65;G.odo=15375;
      animateInterior(rig,c,S,.16,false,true,0);
      check('rev counter at '+rpm+' rpm',near(fraction(I.tach),rpm/10000),Math.round(fraction(I.tach)*10000));
      check('speedometer at '+kmh+' km/h',near(fraction(I.boost),kmh/250),fraction(I.boost)*250);
    }
    check('trip distance in km',near(m.trip109.x,15.375),m.trip109.x);
    check('trip speed in km/h',near(m.trip109.y,250),m.trip109.y);
    const [press,oil,water]=I.g35.map(a=>a.bone);
    check('coolant 84 C',near(fraction(water),44/90),+(40+90*fraction(water)).toFixed(2));
    check('oil pressure at high rpm',near(fraction(press),.75),8*fraction(press));
    const start=fraction(oil);c.es.Tc=112;
    for(let i=0;i<80;i++)animateInterior(rig,c,S,.16,false,true,0);
    check('oil warms with engine',fraction(oil)>start,+(fraction(oil)*100+50).toFixed(1));
    c.dmg.oil=.02;animateInterior(rig,c,S,.16,false,true,0);
    check('oil pressure drops after damage',fraction(press)<.25,+((fraction(press))*8).toFixed(2));
    m.sync({steer:.13,steerRatio:12,rpm:3700,rpmMax:8000,speed:175,screen:{oilT:110,oilP:4,water:94},dash:{lit:night,main:night,side:night}});
    check('preview scale calibration',near(fraction(I.tach),.37)&&near(fraction(I.boost),.7)&&near(fraction(press),.5)&&near(fraction(oil),.6)&&near(fraction(water),.6),'five needles');
    check('steering input',near(I.wheel.rotation.z,-1.56),I.wheel.rotation.z);
    const p=m.bay.cabF, gap=Math.min(...R.pedals.map(q=>p-q.pad[2]),...R.rests.map(q=>p-q.c[2]));
    check('pedal and footrest centres aft of bulkhead',gap>.065,Math.round(gap*1000)+' mm');
    check('spare and fuel tanks',m.bay.front.includes('spare wheel')&&m.bay.rear.includes('fuel cell'),'separate compartments');
    for(const obj of [m.crewRig.mesh,m.crewRig.low])if(obj){
      const a=obj.geometry.attributes,ids=new Set(Array.from(a.skinIndex.array));
      check(obj.name+' controls skinned',[1,2,3,4,5,6].every(q=>ids.has(q))&&a.position.array.every(Number.isFinite),'wheel, shifter, handbrake, pedals');
    }
    return out;
  }finally{dropCarMesh(m);[G.car,G.odo,G.time,Gfx.level]=saved}
}
