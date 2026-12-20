() => {
 CarLights.init();
 const S=carById('pinnace_20');G.spec=S;Gfx.level='high';
 const m=buildCarMesh(S,false,false),I=m.I;
 const rows=[],check=(key,v,expected)=>{
   if(!Number.isFinite(v)||Math.abs(v-expected)>.00001)throw Error([key,v,expected].join(' '));
   rows.push([key,v,expected]);
 };
 const angle=f=>Math.PI*(.75-1.5*f);
 const read=id=>I.g35.find(g=>g.dial===id).bone.rotation.z;
 const sample=(rpm,oilP,water,oilT,volts,time)=>{
   m.sync({rpm,rpmMax:S.redline,screen:{oilP,water,oilT,volts,time},dash:{lit:true,side:true,main:true}});
   check('tach '+rpm,I.tach.rotation.z,angle(rpm/10000));
   check('oil pressure '+oilP,I.boost.rotation.z,angle(oilP/8));
   check('coolant '+water,read(9),angle((water-40)/90));
   check('oil temperature '+oilT,read(10),angle((oilT-50)/100));
   check('voltage '+volts,read(11),angle((volts-8)/8));
   check('minute hand '+time,read(15),-Math.PI*2*time/3600);
   check('hour hand '+time,read(16),-Math.PI*2*time/43200);
 };
 sample(0,0,40,50,8,0);
 sample(5800,5.4,86,102,14.1,18939);
 sample(9300,8,130,150,16,43200);
 check('shift lamp',m.piLamp180.value[7],1);
 sample(1100,.4,50,62,12.4,62);
 check('pressure lamp',m.piLamp180.value[6],1);
 const c=G.car={u:20,v:0,lastThr:.25,gear:2,delta:.08,rpm:5000,surfName:'tarmac',es:{Tc:94}};
 G.mesh=m;G.time=90;G.odo=4876;G.state='run';
 for(let i=0;i<160;i++)animateInterior(m,c,S,1/60,false,true,0);
 check('driving tach',I.tach.rotation.z,angle(.5));
 check('driving coolant',read(9),angle(.6));
 check('driving voltage',read(11),angle((14.1-8)/8));
 check('driving minutes',read(15),-Math.PI/20);
 check('trip km',m.trip109.x,4.876);
 check('speed km/h',m.trip109.y,72);
 check('crew exceptions',window.__crewErr||0,0);
 G.odo=G.time=0;
 animateInterior(m,c,S,1/60,false,true,0);
 check('reset distance',m.trip109.x,0);
 check('reset hours',read(16),0);
 dropCarMesh(m);
 return rows;
}
