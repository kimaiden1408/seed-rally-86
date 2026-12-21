import base64,os
z=Path('geom');z.mkdir(exist_ok=True)
page.evaluate("CarLights.init();true")
for mode in (sys.argv[2:] or ['high','vlow']):
 page.evaluate('a=>Gfx.level=a',mode.split('_')[0])
 for j in [45]:
  results=page.evaluate("""([j,night,tyre])=>CARS.slice(j,j+1).map(s=>{
   const rig=factoryFor(s.id).buildRig(s.id,{ghost:false,night,wheelShape:tyre?tyreWheelFor(s,tyre).sh[0]:null});
   const A=[], meta=[], enc=a=>{let u=new Uint8Array(a.buffer), str='';for(let i=0;i<u.length;i+=16484)str+=String.fromCharCode(...u.subarray(i,i+16484));return btoa(str)};
   for(let key of ['Body','Trim','Interior','Glass']){
     const m=rig.root.getObjectByName(key+'Mesh'), g=m.geometry,P=g.attributes.position.array,n=P.length/9;
     const tags=new Uint8Array(n);
     for(let p of g.userData.gb.parts) tags.fill(p.group==='wheel'?1:p.group==='bay'?2:p.kind==='shell'?3:p.kind==='glass'?4:0,p.start,p.end);
     if(g.attributes.skinIndex)for(let i=0;i<n;i++){let b=g.attributes.skinIndex.array;if(b[i*12]||b[i*12+4]||b[i*12+8])tags[i]=1;}
     // Outboard parts of the four Barque rims. Keep the metal back
     // and outer flange in all directions, even through a steering sweep.
     if(key==='Body')for(const p of g.userData.gb.parts){
       if(p.group!=='wheel')continue;
       // Tread and both shoulders survive from every angle. Only the two
       // innermost strips of each sidewall can lie wholly behind the tyre.
       if(p.kind==='tyre'){
         if(p.end-p.start!==24*14)throw Error('unexpected tyre section');
         for(let i=p.start;i<p.end;i+=14){
           tags.fill(7,i+4,i+8);
           tags.fill(8,i+10,i+14);
         }
       }
       if(p.kind==='rimDetail'){tags.fill(6,p.start,p.end);continue}
       if(p.kind!=='rim')continue;
       if(p.end-p.start!==24*7+30)throw Error('unexpected Barque casting');
       for(let j=0;j<24*7+30;j++)if(j>=24*7||j%7>=3)tags[p.start+j]=5;
     }
     meta.push(n);A.push(enc(P),enc(tags));
   }
   const budget=(factoryFor(s.id).designs[s.id].budget||factoryFor(s.id).budget).triangles;
   CarLights.glowFor(rig);const count=rig._faces.geometry.index.count/3;dropCarMesh(rig);return [s.id,meta,budget,A,count]
  })""",[j,'night' in mode,mode.split('_')[1] if '_' in mode and 'night' not in mode else None])
  for i,(name,meta,budget,dat,count) in enumerate(results):
   print(mode,meta,budget,count,flush=True);(z/(mode+str(j+i)+'.lamps')).write_text(str(int(count)))
   with open(z/(mode+str(j+i)+'.bin'),'wb') as f:
    f.write((' '.join(map(str,meta+budget))+'\n').encode())
    for a in dat:f.write(base64.b64decode(a))
  print(mode,j+4,flush=True)
