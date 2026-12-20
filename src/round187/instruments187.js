() => {
 CarLights.init();
 const S=carById('carrack_24');G.spec=S;Gfx.level='high';
 const m=buildCarMesh(S,false,false),I=m.I;
 const rows=[],check=(key,v,expected)=>{
   if(!Number.isFinite(v)||Math.abs(v-expected)>.00001)throw Error([key,v,expected].join(' '));
   rows.push([key,v,expected]);
 };
 const angle=f=>2.215*(1-2*f),small=f=>1.14*(1-2*f);
 const read=id=>I.g35.find(g=>g.dial===id).bone.rotation.z;
 const sample=(rpm,oilP,water,speed,oilT,time)=>{
   m.sync({speed,rpm,rpmMax:S.redline,screen:{oilP,water,speed,oilT,time},dash:{lit:true,side:true,main:true}});
   check('tach '+rpm,I.tach.rotation.z,angle(rpm/8000));
   check('oil pressure '+oilP,read(3),small(oilP/10));
   check('coolant '+water,read(9),small((water-40)/80));
   check('road speed '+speed,I.boost.rotation.z,2.29*(1-2*speed/200));
   check('oil temp '+oilT,read(10),small((oilT-50)/100));
 };
 sample(0,0,40,0,50,0);
 sample(5800,5.4,86,102,108,18939);
 sample(8000,10,120,200,150,43200);
 check('shift lamp',m.piLamp180.value[7],1);
 sample(1100,.4,50,62,72,62);
 check('pressure lamp',m.piLamp180.value[6],1);
 const c=G.car={u:20,v:0,lastThr:.25,gear:2,delta:.08,rpm:5000,surfName:'tarmac',es:{Tc:94}};
 G.mesh=m;G.time=90;G.odo=4876;G.state='run';
 for(let i=0;i<160;i++)animateInterior(m,c,S,1/60,false,true,0);
 check('driving tach',I.tach.rotation.z,angle(.625));
 check('driving coolant',read(9),small(54/80));
 check('wheel OD mm',2000*(m.crewRig.R.wheelR+m.crewRig.R.wheelT),360);
 check('driving speed',I.boost.rotation.z,2.29*(1-2*72/200));
 check('trip km',m.trip109.x,4.876);
 check('speed km/h',m.trip109.y,72);
 check('crew exceptions',window.__crewErr||0,0);
 check('first section km',m.leg176.value,4.876);
 G.splits=[19];animateInterior(m,c,S,1/60,false,true,0);
 check('start of second section',m.leg176.value,0);
 G.odo=5845;animateInterior(m,c,S,1/60,false,true,0);
 check('second section km',m.leg176.value,.969);
 check('stage km',m.trip109.x,5.845);
 G.splits=[];G.odo=G.time=0;
 animateInterior(m,c,S,1/60,false,true,0);
 check('reset distance',m.trip109.x,0);
 check('reset speed',m.trip109.y,72);
 dropCarMesh(m);
 return rows;
}
