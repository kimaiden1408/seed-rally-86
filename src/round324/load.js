({level,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night);
 CarLights.glowFor(m);CarDmg.prep(m,S);
 const mm=m.dv.M.find(t=>t.m.name==='BodyMesh');
 const parts=mm.parts.filter(p=>p.unit==='fe192.load deck');
 if(!parts.length)throw Error('missing load deck');
 const check=(mode,hidden,detailed)=>{
   let n=0,live=0;
   const a=mm.g.attributes.position.array;
   for(let p of parts)for(let t=p.start;t<p.end;t++){
     n++;if(!!mm.gone[t]!==hidden)throw Error('visibility flag '+mode);
     const [p0,p1,p2]=[0,3,6].map(i=>a.slice(t*9+i,t*9+i+3));if(cv3.len(cv3.cross(cv3.sub(p1,p0),cv3.sub(p2,p0)))>1e-11)live++;
   }
   if(live!==(hidden?0:n))throw Error([mode,n,live,hidden].join(' '));
   if(m.detail110?.visible){
     near169(m,m.detail110,new THREE.PerspectiveCamera());
     const g=m.detail110.geometry;
     if(g.drawRange.count!==(detailed?Infinity:g.userData.shelf192))throw Error('detail '+mode);
   }else if(detailed)throw Error('load view missing');
   return [level,night?'night':'day',mode,n,live,+!!m.detail110?.visible,+detailed];
 };
 const rows=[check('closed',false,false)];
 ws36Panel.cur={};
 for(const name of ['tail','engine','tail','engine','closed']){
   Workshop.spot=name;
   const open=name!=='closed';ws36Panel(m,'engine',open,5);ws36Panel(m,'engine',open,5);
   rows.push(check(name,open,name==='tail'));
 }
 dropCarMesh(m);return {rows,log:JSON.stringify(rows)}
}
