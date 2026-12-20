() => {
 CarLights.init();
 const S=carById('shallop_22');G.spec=S;Gfx.level='high';
 const m=buildCarMesh(S,false,false),I=m.I;
 const rows=[],check=(key,v,expected)=>{
   if(!Number.isFinite(v)||Math.abs(v-expected)>.00001)throw Error([key,v,expected].join(' '));
   rows.push([key,v,expected]);
 };
 const angle=f=>Math.PI*2/3*(1-2*f),small=f=>.91*(1-2*f);
 const read=id=>I.g35.find(g=>g.dial===id).bone.rotation.z;
 const sample=(rpm,oilP,water,speed,volts,time)=>{
   m.sync({speed,rpm,rpmMax:S.redline,screen:{oilP,water,speed,volts,time},dash:{lit:true,side:true,main:true}});
   check('tach '+rpm,I.tach.rotation.z,angle(rpm/8000));
   check('oil pressure '+oilP,read(3),small(oilP/8));
   check('coolant '+water,read(9),small((water-40)/90));
   check('road speed '+speed,I.boost.rotation.z,angle(speed/220));
   check('voltage '+volts,read(11),small((volts-8)/8));
 };
 sample(0,0,40,50,8,0);
 sample(5800,5.4,86,102,14.1,18939);
 sample(8000,8,130,220,16,43200);
 check('shift lamp',m.piLamp180.value[7],1);
 sample(1100,.4,50,62,12.4,62);
 check('pressure lamp',m.piLamp180.value[6],1);
 const c=G.car={u:20,v:0,lastThr:.25,gear:2,delta:.08,rpm:5000,surfName:'tarmac',es:{Tc:94}};
 G.mesh=m;G.time=90;G.odo=4876;G.state='run';
 for(let i=0;i<160;i++)animateInterior(m,c,S,1/60,false,true,0);
 check('driving tach',I.tach.rotation.z,angle(.625));
 check('driving coolant',read(9),small(.6));
 check('driving voltage',read(11),small((14.1-8)/8));
 check('driving speed',I.boost.rotation.z,angle(72/220));
 check('trip km',m.trip109.x,4.876);
 check('speed km/h',m.trip109.y,72);
 check('crew exceptions',window.__crewErr||0,0);
 G.odo=G.time=0;
 animateInterior(m,c,S,1/60,false,true,0);
 check('reset distance',m.trip109.x,0);
 check('reset speed',m.trip109.y,72);
 dropCarMesh(m);
 return rows;
}
