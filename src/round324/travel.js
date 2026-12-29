({night})=>{
 const S=carById('felucca_14t');G.spec=S;Damage.mode='real';Gfx.level='high';const m=buildCarMesh(S,false,night);
 CarLights.glowFor(m);CarDmg.prep(m,S);
 const H=m.dv,mm=H.M.find(k=>k.m.name==='BodyMesh'),n=mm.orig.length/9,uid=new Array(n).fill('body');
 for(const p of mm.parts)uid.fill((p.unit||p.tag||p.group||'')+'_'+p.kind,p.start,p.end);
 const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
 const sets=[];
 for(const Q of H.panels.slice(0,2)){
   Q.st='loose';CarDmg.panelLift(m,Q);
   for(const g of Q.g.children){
     const {mi,list}=g.userData.tl, isBody=H.M[mi]===mm;
     sets.push([Q.P.id, Q.P.hinge, Q.P.stay, Q.P.max,buf(g.geometry.attributes.position.array),isBody?list.map(i=>uid[i]):list.map(i=>H.M[mi].m.name)]);
   }
 }
 const m2=buildCarMesh(S,false,night);
 ws36Panel.cur={};ws36Panel(m2,'engine',true,3);
 const eq=m2.detail110.geometry;
 const names=eq.userData.parts.flatMap(o=>Array(o.end-o.start).fill('fe192.'+o.tag));
 return {service:buf(eq.attributes.position.array),names,log:sets.map(a=>[a[0],a[5].length]).join(" "),sets,v:buf(mm.orig),uid,tip:m.exhaust}
}