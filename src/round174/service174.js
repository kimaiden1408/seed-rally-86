// Run from the loaded Solo script with CarLights initialised.
([level,night])=>{
 Gfx.level=level;
 const S=carById('lugger_18');G.spec=S;Damage.mode='real';
 const m=buildCarMesh(S,false,night),checks=[];
 const test=(k,ok,v)=>{checks.push([level,night?'night':'day',k,ok?'pass':'fail',v]);if(!ok)console.error(k,String(v))};
 const M=m.mech,W=m.wheels;
 const q=type=>M.P.filter(p=>p.lu174===type);
 test('swing axle tubes',q('trumpet').length===2,q('trumpet').length);
 test('four damper eyes',q('lower eye').length===4&&q('upper eye').length===4,q('lower eye').length);
 test('rear radius rods',q('radius rod').length===2,q('radius rod').length);
 test('spring count',M.P.filter(p=>p.t==='coil').length===4,M.P.filter(p=>p.t==='coil').length);
 test('gearbox ahead of engine',m.bay.engR.gb.z0>m.bay.engR.z0,m.bay.engR.gb.z0);
 test('rear drive',!!m.bay.drive.r&&!m.bay.drive.f,S.fs);
 test('exhaust outlet',Math.abs(m.exhaust.tip[2]+1.676)<.001,m.exhaust.tip[2]);
 test('front equipment',m.bay.front.includes('spare wheel')&&m.bay.front.includes('radiator'),m.bay.front.join(', '));
 test('no extra detail with lids shut',!m.detail110&&!m.motion169,!!m.detail110);
 ws36Panel.cur={};
 ws36Panel(m,'engine',true,3);
 const lids=m.dv.panels.slice(0,2);
 test('workshop lifts both covers',lids.every(q=>q.g&&q.th===q.P.stay),lids.map(q=>q.th).join(' / '));
 test('hinge at nose',lids[0].P.hinge.p[2]>1.89,lids[0].P.hinge.p[2]);
 test('engine mounted to car',m.detail110.visible&&m.detail110.parent===m.body,m.detail110.parent.name);
 const g=m.detail110.geometry;
 const units=new Set(g.userData.parts.map(p=>p.tag));
 for(const tag of ['DCOE runners','DCOE covers','ignition','oil circuit','gearcase','spare rim','retainers','battery fittings','fresh air','washer fittings']){
   test(tag,units.has(tag),g.userData.parts.filter(p=>p.tag===tag).length)
 }
 const A=g.attributes.position.array,B=g.attributes.normal.array;
 test('fittings finite',A.every(Number.isFinite)&&B.every(Number.isFinite),A.length/9);
 const old=A.slice(),c=m.motion169,w=m.wheels.map(k=>k.piv.position.clone());
 const pos=r=>r.mesh.geometry.attributes.position.array;
 let fin=true,change=0;
 const orig=pos(M).slice();
 for(let i=-6;i<=10;i++){
   W.forEach((v,j)=>{v.piv.rotation.y=j<2?i*.06:0;v.w.rotation.x=i*.8;v.piv.position.y=w[j].y+.01*i*(j%2?.45:1)});
   m.input110=i*.125;
   for(const r of [M,c]){
    MechParts.sync(m,r,null);
    fin=fin&&pos(r).every(Number.isFinite)&&r.mesh.geometry.attributes.normal.array.every(Number.isFinite)
   }
 }
 for(const k of q('trumpet'))if(pos(M).slice(3*k.o,3*(k.o+k.nv)).some((v,i)=>Math.abs(v-orig[3*k.o+i])>.012))change++;
 test('steering and suspension poses',fin,17);
 test('axle tubes follow hubs',change===2,change);
 test('fixed parts stationary during motion',old.every((v,j)=>v===A[j]),old.length/3);
 m.dv.lost=[true,false,true,false];MechParts.sync(m,c,null);
 const left=c.P.filter(p=>[0,2].includes(p.wheel)),missing=left.filter(o=>pos(c).subarray(3*o.o,3*(o.o+o.nv)).every(v=>v===0));
 m.dv.lost.fill(false);MechParts.sync(m,c,null);
 test('lost wheel parts restore',missing.length>0&&missing.every(o=>pos(c).subarray(3*o.o,3*(o.o+o.nv)).some(v=>v!==0)),missing.length);
 ws36Panel(m,'engine',false,3);ws36Panel(m,'engine',false,.2);
 test('both covers return',lids.every(q=>q.th===0),lids.map(q=>q.th).join(' / '));
 test('detail off after closing',!m.detail110.visible&&!m.motion169.mesh.visible,m.detail110.visible);
 const hit=(tag,dir,ver)=>{
   let i=9*g.userData.parts.find(p=>p.tag===tag).start;
   const dent={x:A[i],y:A[i+1],z:A[i+2],nx:0,ny:0,nz:dir,d:.052,r:.17,s:2};
   CarDmg.deform(m,{dents:[dent],mode:'real',ver},true);
   test(tag+' responds to impact',A.every(Number.isFinite)&&Math.abs(A[i+2]-old[i+2])>.007,Number((1000*(A[i+2]-old[i+2])).toFixed(2)));
   CarDmg.deform(m,{dents:[],mode:'real',ver:ver+1},true);
   test(tag+' returns after repair',A.every((v,k)=>v===old[k]),A.length/3);
 };
 hit('radiator',1,4);hit('pressure cap',-1,6);
 dropCarMesh(m);return checks;
}
