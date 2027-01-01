({id,num,level,night})=>{
 const S=G.spec,r=buildCarMesh(S,false,night),C=r.crewRig;
 try{
  const {knob,hb}=r.vanGate384,cc=level==='vlow'?C.low:C.mesh;
  const g=cc.geometry,si=g.attributes.skinIndex;
  const parts=type=>{
    const ix=[];
    for(let j=0;j<g.index.count;j+=3){
      const a=g.index.array;
      if(cc.skeleton.bones[si.getX(a[j])]===type)ix.push(a[j],a[j+1],a[j+2]);
    }
    if(!ix.length)throw Error('No vertices');
    return ix;
  };
  const grip=parts(knob),brake=parts(hb);
  const data=[],rows=[],pt=new THREE.Vector3();
  const add=ids=>{
    const lo=data.length/9;
    for(const i of ids){
      pt.fromBufferAttribute(g.attributes.position,i);
      cc.boneTransform(i,pt);
      data.push(pt.x,pt.y,pt.z);
    }
    return [lo,data.length/9];
  };
  const read=(k,t)=>{
    r.root.updateMatrixWorld(true);cc.skeleton.update();
    const lever=add(grip),park=add(brake);
    rows.push([k,t,...knob.position.toArray(),knob.rotation.x,hb.rotation.x,...lever,...park]);
  };
  r.crewRig=null;
  for(let k=0;k<9;k++){
    const c={park383:k===0,gear:k<3?(k===1?-1:0):k===3?3:k-3,
      manual384:k>3,u:7,v:0,rpm:2000,lampTest379:true,es:{Tc:92}};
    animateInterior(r,c,S,.2,false,false,10);
    const b=r.vanLamps383[7],slot=b>=8?3+Math.floor(b/8):b%4;
    if(k!==slot||Math.abs(r.vanGate384.at-Math.min(4,k))>.0001)throw Error(k+' mode '+b);
    read('gear',k);
  }
  for(let i=0;i<=48;i++){
    const key=i/12;
    r.vanGate384.at=key;
    vanLever384(r.vanGate384,Math.round(key),0,true,false,{});
    read('path',key);
  }
  for(const dn of [false,true])for(let i=0;i<=24;i++){
    vanLever384(r.vanGate384,5,.5,true,false,{shiftT:(dn?.35:.4)*(1-i/24),shiftDn:dn});
    read(dn?'down':'up',i);
  }
  for(let i=0;i<=20;i++){hb.rotation.x=-i*.015;read('handbrake',i)}
  const raw=new Float32Array(data),bytes=new Uint8Array(raw.buffer);
  let text='';for(let i=0;i<bytes.length;i+=20000)text+=String.fromCharCode(...bytes.subarray(i,i+20000));
  return {id,num,level,night,files:{'.bin':btoa(text)},rows,log:rows.length+' states '+grip.length/3+' + '+brake.length/3+' triangles'};
 }finally{r.crewRig=C;dropCarMesh(r)}
}
