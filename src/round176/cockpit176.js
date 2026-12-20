// Run with the Solo script loaded, before init(). "level" is a graphics
// preset. These tests drive the same instrument pivots used in a stage.
([level,night])=>{
  const S=carById('tartane_16v'), saved=[G.car,G.odo,G.time,Gfx.level,G.splits], out=[];
  Gfx.level=level;
  const m=buildCarMesh(S,false,night), I=m.I,R=m.crewRig.R;
  const check=(test,result,measured)=>{if(!result)throw Error([test,measured].join(' '));out.push([level,night?'night':'day',test,'pass',measured])};
  const fraction=q=>{
    const [base,arc]=q===I.tach?[139,278]:[147,114];
    return (base-q.rotation.z*180/Math.PI)/arc;
  };
  const near=(x,y,e=.001)=>Math.abs(x-y)<e;
  try{
    const g=m.root.getObjectByName('InteriorMesh').geometry;
    const part=g.userData.gb.parts,body=m.root.getObjectByName('BodyMesh').geometry.userData.gb;
    const faces=part.filter(p=>p.kind==='gauge');
    check('six vehicle dials',faces.length===6,faces.length);
    check('live needle pivots',I.g35.map(q=>q.dial).join(',')==='10,9',2+I.g35.length);
    const inner=body.parts.filter(p=>p.kind==='innerCard'),doors=m.panels.filter(p=>p.id.startsWith('door'));
    check('liner on each door',inner.length===2&&doors.every(p=>inner.some(b=>body.pn.slice(b.start,b.end).every(t=>t===p.n))),inner.length);
    const c=G.car={u:0,v:0,delta:0,rpm:0,es:{Tc:84},lastThr:.41,dmg:{oil:1}};
    // Skip crew IK here. The full game exercises it in the stage smoke test.
    G.splits=[];
    const rig={...m,crewRig:null};
    for(const [rpm,kmh] of [[0,0],[1500,30],[5700,125],[S.redline,210],[10000,240]]){
      c.rpm=rpm;c.u=kmh/3.6;G.time=65;G.odo=15375;
      animateInterior(rig,c,S,.16,false,true,0);
      check('rev counter at '+rpm+' rpm',near(fraction(I.tach),rpm/10000),Math.round(fraction(I.tach)*10000));
      if(!rpm)check('no oil pressure when stopped',near(fraction(I.boost),0),fraction(I.boost));
    }
    check('trip distance in km',near(m.trip109.x,15.375),m.trip109.x);
    check('first section',near(m.leg176.value,15.375),m.leg176.value);
    const press=I.boost,[oil,water]=I.g35.map(a=>a.bone);
    const trip=(km,splits)=>{G.odo=km*1000;G.splits=splits;animateInterior(rig,c,S,.16,false,true,0);return m.leg176.value};
    check('first split reset',near(trip(15.394,[66]),0),m.leg176.value);
    check('second section',near(trip(16.718,[66]),1.324)&&near(m.trip109.x,16.718),m.leg176.value);
    check('second split reset',near(trip(17.45,[66,122]),0),m.leg176.value);
    check('third section',near(trip(18.021,[66,122]),.571),m.leg176.value);
    check('stage reset',near(trip(0,[]),0)&&near(trip(.532,[]),.532),m.leg176.value);
    check('mechanical register pair',part.filter(q=>q.kind==='register').length===2,'two');
    check('coolant 84 C',near(fraction(water),44/90),+(40+90*fraction(water)).toFixed(2));
    check('oil pressure at high rpm',near(fraction(press),.75),8*fraction(press));
    const start=fraction(oil);c.es.Tc=112;
    for(let i=0;i<80;i++)animateInterior(rig,c,S,.16,false,true,0);
    check('oil warms with engine',fraction(oil)>start,+(fraction(oil)*100+50).toFixed(1));
    c.dmg.oil=.02;animateInterior(rig,c,S,.16,false,true,0);
    check('oil pressure drops after damage',fraction(press)<.25,+((fraction(press))*8).toFixed(2));
    m.sync({steer:.13,steerRatio:12,rpm:3700,rpmMax:8000,speed:168,screen:{oilT:110,oilP:4,water:94,volts:14,time:90},dash:{lit:night,main:night,side:night}});
    check('preview scale calibration',near(fraction(I.tach),.37)&&near(fraction(press),.5)&&near(fraction(oil),.6)&&near(fraction(water),.6),'four needles');
    check('steering input',near(I.wheel.rotation.z,-1.56),I.wheel.rotation.z);
    const p=m.bay.cabF, gap=Math.min(...R.pedals.map(q=>p-q.pad[2]),...R.rests.map(q=>p-q.c[2]));
    check('pedal and footrest centres aft of bulkhead',gap>.065,Math.round(gap*1000)+' mm');
    const shell=m.root.getObjectByName('InteriorMesh').geometry;
    check('finite instrument vertices',shell.attributes.position.array.every(Number.isFinite),shell.attributes.position.count);
    const eye=m.cab.eyeY, rim=m.cab.wheel[0]+Math.cos(R.era.tilt)*(R.wheelR-R.wheelT);
    const dz=m.cab.wheel[1]+Math.sin(R.era.tilt)*(R.wheelR-R.wheelT)-m.cab.seatZ-.09;
    const ray=eye+(m.cab.dTop-.075+.051-eye)*dz/(m.cab.dashRear-.021-m.cab.seatZ-.09);
    check('tach scale below upper rim at eye point',rim>ray,Math.round(1000*(rim-ray))+' mm');
    const joint=R.J.D;
    const gapAt=P=>{
      const dx=P[0]-R.xd,y=P[1]-m.cab.wheel[0],z=P[2]-m.cab.wheel[1],c=Math.cos(R.era.tilt),s=Math.sin(R.era.tilt);
      return Math.hypot(Math.hypot(dx,c*y+s*z)-R.wheelR,c*z-s*y)-R.wheelT;
    };
    const d=Math.min(gapAt(joint.knL),gapAt(joint.knR));
    check('reference knee centre to rim',d>.065,Math.round(d*1000)+' mm');
    const edge=Math.min(...R.pedals.map(q=>p-q.hinge[2]));
    check('pedal pivots behind toe board',edge>.02,Math.round(edge*1000)+' mm');
    for(const obj of [m.crewRig.mesh,m.crewRig.low])if(obj){
      const a=obj.geometry.attributes,ids=new Set(Array.from(a.skinIndex.array));
      check(obj.name+' controls skinned',[1,2,3,4,5,6].every(q=>ids.has(q))&&a.position.array.every(Number.isFinite),'wheel, shifter, handbrake, pedals');
    }
    return out;
  }finally{dropCarMesh(m);[G.car,G.odo,G.time,Gfx.level,G.splits]=saved}
}
