// Collect undeformed model surfaces and the detached mesh for each moving panel.
({id,num,level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night),W=m.wheels;
 try{
   CarLights.glowFor(m);CarDmg.prep(m,S);
   const H=m.dv,groups=[],names=[],partId=[],verts=[],poses=[],sets=[],lookup=new Map();
   const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
   const base=[];
   for(const [mi,mm] of H.M.entries()){
     const uid=new Uint32Array(mm.orig.length/9);
     const add=(i,j,u)=>{
       const key=[mm.m.name,u.group||'',u.unit||'',u.tag||'',u.kind||'',u.fit155||''].join('|');
       if(!lookup.has(key)){lookup.set(key,names.length);names.push(key)}
       uid.fill(lookup.get(key),i,j)
     };
     add(0,uid.length,{});
     for(const p of mm.parts)add(p.start,p.end,p);
     base[mi]=partId.length;for(const i of uid)partId.push(i);
     verts.push(buf(mm.orig));groups.push(mm.m.name);
   }
   const panels=H.panels.map(p=>p.P.id);
   const fits=H.fits.map(f=>[f.tag,f.unit,f.onPanel?.P?.id||f.onPanel?.id||null,f.lamps.map(k=>m.lamps[k]?.kind||k.kind),f.items.map(p=>[base[p.mi]+p.start,base[p.mi]+p.end])]);
   const lights=m.lamps.map(l=>[l.kind,l.panel155,l.fit155,l.p]);
   for(const Q of H.panels){
     Q.st='loose';CarDmg.panelLift(m,Q);
     for(const g of Q.g.children){
       if(g.userData.stay375)continue;
       const {mi,list}=g.userData.tl;
       sets.push([Q.P.id,Q.P.hinge,Q.P.stay,Q.P.max,buf(g.geometry.attributes.position.array),list.map(i=>base[mi]+i),Q.P.slide]);
     }
   }
   return {id,level,night,groups,names,panels,fits,lights,partId,verts,sets,log:JSON.stringify([panels,fits.map(q=>q.slice(0,4)),lights])}
 }finally{dropCarMesh(m)}
}
