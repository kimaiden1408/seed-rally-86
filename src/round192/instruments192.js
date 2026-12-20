() => {
 CarLights.init();
 const S=carById('felucca_14t');G.spec=S;Gfx.level='high';
 const m=buildCarMesh(S,false,false),I=m.I;
 const rows=[],check=(key,v,expected)=>{
   if(!Number.isFinite(v)||Math.abs(v-expected)>.00001)throw Error([key,v,expected].join(' '));
   rows.push([key,v,expected]);
 };
 const angle=f=>3.57-3.99*f,small=f=>2.23-1.32*Math.max(0,Math.min(1,f));
 const read=id=>I.g35.find(g=>g.dial===id).bone.rotation.z;
 check('auxiliary movements',I.g35.length,10);
 const sample=(rpm,oilP,water,speed,oilT,time,boost,volts)=>{
   m.sync({speed,rpm,rpmMax:S.redline,screen:{oilP,water,speed,oilT,time,boost,volts,oil:.86},dash:{lit:true,side:true,main:true}});
   check('tach '+rpm,I.tach.rotation.z,angle(Math.min(1,rpm/8000)));
   check('oil pressure '+oilP,read(3),-small(oilP/6));
   check('coolant '+water,read(9),small((water-50)/80));
   check('road speed '+speed,I.boost.rotation.z,3.6-4.092*Math.min(1,speed/240));
   check('oil temp '+oilT,read(10),small((oilT-70)/70));
   check('charge '+volts,read(11),-small((volts-8)/8));
   check('boost '+boost,read(4),-3.87+3.11*Math.min(1,boost));
   check('oil level '+rpm,read(13),rpm>300?-2.85:-small(.86));
   for(const [id,period] of [[15,3600],[16,43200],[17,60],[18,3600]])
     check('clock '+id+' at '+time,read(id),-2*Math.PI*time/period);
 };
 sample(0,0,40,0,50,0,0,12.4);
 sample(5800,5.4,86,102,108,18939,.65,14.1);
 sample(8100,8,135,245,155,43200,1.2,16.2);
 check('shift lamp',m.piLamp180.value[7],1);
 sample(1100,.4,50,62,72,62,.02,13.4);
 check('pressure lamp',m.piLamp180.value[6],1);
 const c=G.car={u:20,v:0,boost:.42,lastThr:.25,gear:2,delta:.08,rpm:5000,surfName:'tarmac',es:{Tc:94}};
 G.mesh=m;G.time=90;G.odo=4876;G.state='run';
 for(let i=0;i<160;i++)animateInterior(m,c,S,1/60,false,true,0);
 check('driving tach',I.tach.rotation.z,angle(.625));
 check('driving coolant',read(9),small(44/80));
 check('wheel OD mm',2000*(m.crewRig.R.wheelR+m.crewRig.R.wheelT),350);
 check('driving speed',I.boost.rotation.z,3.6-4.092*72/240);
 check('driving boost',read(4),-3.87+3.11*.42);
 check('navigator stopwatch',read(17),-Math.PI*3);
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
