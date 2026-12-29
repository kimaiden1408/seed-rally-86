({night})=>{
 const S=carById('palanquin_25d');G.spec=S;Damage.mode='real';Gfx.level='high';const m=buildCarMesh(S,false,night);
 CarLights.glowFor(m);CarDmg.prep(m,S);
 const H=m.dv,rest=[],uid=[],fixedBy=[];
 const namesOf=(m)=>{
   const list=new Array(m.orig.length/9).fill(m.m.name);
   for(const p of m.parts)list.fill((p.unit||p.tag||p.group||'')+'_'+p.kind,p.start,p.end);
   return list;
 };
 for(let o of H.M){
   const tags=namesOf(o),pn=o.g.userData.gb.pn;
   const inside=o.cab||o.glass;
   for(let i=0;i<tags.length;i++){
     if(pn?.[i])continue;
     let k=inside?'interior.'+tags[i]:tags[i];if(!inside&&!k.startsWith('sp332.')&&!k.startsWith('wheel_')&&!k.startsWith('bumper'))continue;
     let a=i*9;
     for(let t=a;t<a+9;t++)rest.push(o.orig[t]);uid.push(k);
   }
 }
 const stat=new Float32Array(rest);
 const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
 const sets=[];
 for(const Q of H.panels){
   Q.st='loose';CarDmg.panelLift(m,Q);
   for(const g of Q.g.children){
     const {mi,list}=g.userData.tl, tags=namesOf(H.M[mi]);
     sets.push([Q.P.id, {...Q.P.hinge,slide:Q.P.slide}, Q.P.stay, Q.P.max,buf(g.geometry.attributes.position.array),list.map(i=>tags[i])]);
   }
 }
 const m2=buildCarMesh(S,false,night);
 ws36Panel.cur={};ws36Panel(m2,'engine',true,3);
 const eq=m2.detail110.geometry;
 const names=eq.userData.parts.flatMap(o=>Array(o.end-o.start).fill('sp332.'+o.tag));
 return {service:buf(eq.attributes.position.array),names,log:sets.map(a=>[a[0],a[5].length]).join(" "),sets,v:buf(stat),uid,tip:m.exhaust}
}
