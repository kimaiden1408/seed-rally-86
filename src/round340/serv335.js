({id,night})=>{
 const S=G.spec,m=buildCarMesh(S,false,night);
 try{
   const buf=v=>{const u=new Uint8Array(v.buffer);let a='';for(let j=0;j<u.length;j+=8192)a+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(a)};
   ws36Panel.cur={};ws36Panel(m,'engine',true,3);
   const eq=m.detail110?.geometry;if(!eq)return {id,log:'no engine detail'};
   const names=Array(eq.attributes.position.array.length/9).fill('extra');
   for(const o of eq.userData.parts)names.fill((o.unit||'')+'.'+o.tag+'.'+o.kind,o.start,o.end);
   return {id,service:buf(eq.attributes.position.array),names,log:names.length}
 }finally{dropCarMesh(m)}
}
