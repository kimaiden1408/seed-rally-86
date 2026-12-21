import base64
page.evaluate('CarLights.init();true')
res=page.evaluate("""night=>{
 const S=carById('barque_21t');G.spec=S;Damage.mode='real';Gfx.level='high';const m=buildCarMesh(S,false,night);
 CarLights.glowFor(m);CarDmg.prep(m,S);
 const H=m.dv,mm=H.M.find(k=>k.m.name==='BodyMesh'),n=mm.orig.length/9,uid=new Array(n).fill('body');
 for(const p of mm.parts)uid.fill((p.group||p.tag||p.unit||'')+'_'+p.kind,p.start,p.end);
 const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
 detail110(m,true);
 const geom=m.detail110.geometry,fine=buf(geom.attributes.position.array);
 const ft=new Array(geom.attributes.position.count/3).fill('fine');
 for(const p of geom.userData.parts)ft.fill('detail_'+p.tag,p.start,p.end);
 const sets=[];
 console.log(JSON.stringify(H.panels.map(q=>q.P.id)))
 for(const Q of H.panels.filter(q=>['hood','boot'].includes(q.P.id))){
   Q.st='loose';CarDmg.panelLift(m,Q);
   for(const g of Q.g.children){
     const {mi,list}=g.userData.tl, isBody=H.M[mi]===mm;
     sets.push([Q.P.id, Q.P.hinge, Q.P.stay, Q.P.max,buf(g.geometry.attributes.position.array),isBody?list.map(i=>uid[i]):list.map(i=>H.M[mi].m.name)]);
   }
 }
 return {sets,fine,ft,v:buf(mm.orig),uid,tip:m.exhaust}
}""",night)
Path('sweepNight194.json').write_text(json.dumps(res));print(res['tip'])
