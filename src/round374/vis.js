({id,num,level,night})=>{
  const car=buildCarMesh(G.spec,false,night),out=[];
  try{
    const q=car.buffers150;
    buffers150(q,true);
    CarLights.glowFor(car);
    const body=q.src[0], glass=car._faces.geometry;
    const P=body.attributes.position,L=glass.attributes.position,I=glass.index.array;
    const pos=(p,i)=>[p.getX(i)*1e3,p.getY(i)*1e3,p.getZ(i)*1e3];
    const items=[];
    for(const {start,end,kind,tag} of body.userData.gb.parts){
      for(let j=start*3;j<end*3;j+=3){
        const t=[pos(P,j),pos(P,j+1),pos(P,j+2)];
        if(t.every(p=>Math.abs(p[2])<1e3))continue;
        items.push({kind,tag,t});
      }
    }
    const face=[];
    for(const lamp of car.lamps){
      if(!lamp.facets)continue;
      const set=new Set(lamp._fv);
      for(let k=0;k<I.length;k+=3)if(set.has(I[k])){
        if(!set.has(I[k+1])||!set.has(I[k+2]))throw Error('Unrelated lens vertices');
        face.push([pos(L,I[k]),pos(L,I[k+1]),pos(L,I[k+2])]);
      }
    }
    const shape=(pts,sd,dir,s,c)=>{
      const poly=pts.map(([x,y,z])=>[x*sd*c-z*dir*s,y,z*dir*c+x*sd*s]);
      const [[a,b,h],[u,v,d],[p,t,g]]=poly;
      const det=(u-a)*(t-b)-(v-b)*(p-a);
      if(Math.abs(det)<.00001)return null;
      const dx=((d-h)*(t-b)-(g-h)*(v-b))/det,dy=((g-h)*(u-a)-(d-h)*(p-a))/det;
      return {poly,area:Math.abs(det)/2,lo:Math.min(a,u,p),hi:Math.max(a,u,p),
        base:Math.min(b,v,t),top:Math.max(b,v,t),dx,dy,h:h-dx*a-dy*b};
    };
    const area=pts=>{
      let v=0;
      for(let i=0;i<pts.length;i++){
        const [x,y]=pts[i],[u,w]=pts[(i+1)%pts.length];v+=x*w-y*u;
      }
      return .5*Math.abs(v);
    };
    const cover=(a,b)=>{
      const common=clipConvex(a.poly,b.poly);
      if(common.length<3||area(common)<.0001)return null;
      const delta=common.map(([x,y])=>(b.dx-a.dx)*x+(b.dy-a.dy)*y+b.h-a.h);
      const peak=Math.max(...delta);
      const front=[];
      for(let i=0;i<common.length;i++){
        const j=(i+1)%common.length,p=common[i],q=common[j],u=delta[i],v=delta[j];
        if(u>=.1)front.push(p);
        if((u>=.1)!==(v>=.1)){
          const k=(u-.1)/(u-v);front.push([p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]);
        }
      }
      return {peak,hidden:area(front),point:common[delta.indexOf(peak)].slice(0,2)};
    };
    for(const dir of [1,-1])for(const sd of [1,-1]){
      const same=t=>t[0][0]*sd>0&&t[0][2]*dir>0;
      const lens=face.filter(same);
      if(!lens.length)throw Error(id+' has no cover');
      for(const deg of [0,20,38,50,68,80,89,90]){
        const s=Math.sin(deg*Math.PI/180),c=Math.cos(deg*Math.PI/180);
        const blockers=items.filter(({t})=>t[0][2]*dir>0 && t.some(p=>sd*p[0]>0))
          .map(({t,kind,tag})=>[shape(t,sd,dir,s,c),kind,tag,t]).filter(([q])=>q);
        const groups={};
        let area=0;
        for(const t of lens){
          const a=shape(t,sd,dir,s,c);
          if(!a)continue;
          area+=a.area;
          for(const [b,k,tag,v] of blockers){
            if(b.hi<a.lo||b.lo>a.hi||b.top<a.base||a.top<b.base)continue;
            const hit=cover(a,b);
            if(!hit)continue;
            const group=groups[k]??={worst:-1e6,overlap:0,pairs:0};
            if(hit.peak>group.worst){
              group.worst=hit.peak;
              const [x,y]=hit.point,z=x*a.dx+y*a.dy+a.h;
              group.at=[sd*(x*c+z*s),y,dir*(z*c-x*s)].map(Math.round);
              group.tag=tag;group.face=t;group.block=v;
            }
            if(hit.hidden>.0001){group.overlap+=hit.hidden;group.pairs++;}
          }
        }
        out.push({end:dir>0?'front':'rear',side:sd>0?'L':'R',deg,area,triangles:lens.length,groups});
      }
    }
    const bad=out.filter(r=>r.deg===0&&['lens','gate lamp'].some(k=>r.groups[k]?.overlap>.01));
    return {num,id,level,night,out,log:bad.length+' straight-on lens conflicts'};
  }finally{dropCarMesh(car)}
}
