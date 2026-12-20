// Run in a fresh copy of the standalone game without init().
() => {
 CarLights.init();
 const S=carById('pinnace_20'),rows=[];
 G.spec=S;Damage.mode='real';
 for(const quality of ['high','vlow'])for(const night of [false,true]){
   Gfx.level=quality;
   const m=buildCarMesh(S,false,night);
   CarLights.glowFor(m);CarDmg.prep(m,S);
   const H=m.dv,mm=H.M.find(k=>k.m.name==='BodyMesh'),v=mm.orig;
   // Identify the card by the four corners of the main vinyl backing.
   for(const q of H.panels.filter(q=>/^doorF/.test(q.P.id))){
     const side=q.P.id==='doorFL'?1:-1;
     const card=mm.parts.find(p=>p.kind==='box'&&p.end-p.start===12&&Array.from(v.slice(p.start*9,p.end*9)).every((x,i)=>{
       const axis=i%3;
       return Math.abs(Math.abs(x-[side*.719,.585,.124][axis])-[.006,.2395,.498][axis])<.0001;
     }));
     if(!card)throw Error('Trim panel missing on '+q.P.id);
     q.st='loose';CarDmg.panelLift(m,q);q.th=.78;CarDmg.panelPose(q);
     const membership=new Set();
     for(const child of q.g.children){
       const {mi,list}=child.userData.tl;
       if(H.M[mi]===mm)for(const i of list)membership.add(i);
     }
     let count=0;
     for(let i=card.start;i<card.end;i++)if(membership.has(i))count++;
     if(count!==12)throw Error('Incomplete door card on '+q.P.id);
     rows.push([quality,night?'night':'day',q.P.id,count]);
   }
   dropCarMesh(m);
 }
 return rows;
}
