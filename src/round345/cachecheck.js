({level})=>{
 const T=THREE,V=WheelViz;
 const bad=[],check=(ok,k)=>{if(!ok)bad.push(k)};
 const build=(id,surface,look)=>{
  G.spec=carById(id);
  const S=G.spec,e={surface,air:19,lay:{gravel:surface==='gravel'?1:0,snow:surface==='snow'?1:0,ice:0,slush:0},wet:0};
  const P=setupSpec(S,setupRec(S,e),e),m=buildCarMesh(S,false,false,look,P);
  tyreMeshFit(m,P);WheelViz.attach(m,P,S);
  return m;
 };
 let live=true;const cars=[],wheels=[],stats=[],watch=[];
 const hold=m=>{
  const a=m.wv.W[0];
  for(const q of [a.tm.geometry,a.rm.geometry,a.tm.material.map]){
    if(!watch.includes(q)){watch.push(q);q.addEventListener('dispose',()=>live&&bad.push('evicted a live resource'))}
  }
  cars.push(m);wheels.push(a);
 };
 const spare=build('sentai_gt4','tarmac');
 const piece=V.piece(spare.wv.W[0],true);
 const map=piece.material.map;let released=0;
 map.addEventListener('dispose',()=>released++);
 dropCarMesh(spare);
 const high=build('veloce_hr','gravel');
 hold(high);
 const ghost=build('veloce_hr','gravel');
 check(high.wv.W[0].rm.geometry===ghost.wv.W[0].rm.geometry&&
       high.wv.W[0].tm.material.map===ghost.wv.W[0].tm.material.map,'cache hit');
 dropCarMesh(ghost);
 check(watch.every(a=>V.users345.get(a)>0),'shared');
 for(const n of [6,10,14,9,49,36,40,54,1]){
  const S=CARS.find(d=>d.num===n);
  const q=build(S.id,n%2?'snow':'tarmac');
  const W=q.wv.W;
  if(n!==54)check(W.every(x=>x.rm.geometry.userData.source345===S.id),'wrong car '+n);
  if(n===10)check(W[0].tm.material.map===map,'reused sidewall');
  dropCarMesh(q);
  check(V.geo.size<=8&&V.tex.size<=4,'pool grew '+n);
  check(watch.every(a=>V.users345.get(a)>0)&&V.users345.has(map),'lost asset '+n);
  stats.push([n,V.geo.size,V.tex.size]);
 }
 const custom=build('sentai_gt4','tarmac',lkClean({rim:'split',rimC:'gold'}));
 check(!custom.wv.W[0].rm.geometry.userData.source345,'custom replacement');
 dropCarMesh(custom);
 check(!released,'deb texture reclaimed');
 piece.geometry.dispose();piece.material.dispose();
 live=false;for(const m of cars)dropCarMesh(m);
 for(const S of ['snow','gravel','tarmac']){
  const m=build('ardent_5t',S);
  dropCarMesh(m);
 }
 check(!V.users345.has(map)&&released===1,'did not release '+released);
 for(const pool of [V.geo,V.tex])for(const a of pool.values())check(!V.users345.has(a),'orphan');
 return {stats,bad,log:JSON.stringify([stats,bad])}
}
