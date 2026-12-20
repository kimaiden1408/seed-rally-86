// Felucca 14T • early Group 4 cockpit. Dimensions in mm, driver's left is +X.
// The dial board follows the Renault 5 Turbo manual, instruments drawing, p.8.
// Two separate lines of smaller instruments flank the Jaeger pair.
function feEra191(e){
 return {...e,tilt:.344,hub:.455,wheel:{...e.wheel,r:.161,t:.014,dish:.031,style:'dish',mark:false}};
}
function feLook191(k,col){
 return {...k,fe191:true,seatM:col('#b83327'),seatB:col('#c43a29'),seatS:col('#191923'),seat:1,
   pad:col('#22232a'),belt:col('#285499'),four:true,suit:col('#212636'),rim:col('#1c1919')};
}
function feGauges191(){
 // x, y, radius, instrument ID, bone. Bone 0 is the static fuel indication.
 return [[ 58,76,45,2,3],[-58,76,45,1,2],[222,34,23,9,7],[166,34,23,3,8],
   [222,99,23,10,9],[148,99,23,11,10],[-166,34,23,12,0],[-222,34,23,4,11],
   [-148,99,23,13,12],[-222,99,23,15,13],[-222,99,23,16,14],
   [-511,107,29,17,15],[-511,107,29,18,16]].map(([x,y,r,dial,bone],i)=>({x,y,r,dial,bone,i}));
}
const feTiles191=[[0,0,384],[384,0,384],[0,384,192],[192,384,192],[384,384,192],[576,384,192],
 [0,576,192],[192,576,192],[384,576,192],[576,576,192],null,[768,0,256]];
function feAngle191(id,f){
 const t=Math.min(1,Math.max(0,f));
 return id===1?3.57-3.99*t:id===2?3.6-4.092*t:id===4?-3.87+3.11*t:
  (id===9||id===10?1:-1)*(2.23-1.32*t);
}
function feValue191(id,s,t,rpm){
 if(id>=15)return -Math.PI*2*Math.max(0,t)/[3600,43200,60,3600][id-15];
 // The oil level instrument reads at key-on. Its needle parks with the engine running.
 if(id===13&&rpm>300)return -2.85;
 const f=id===3?s.oilP/6:id===4?s.boost:id===9?(s.water-50)/80:id===10?(s.oilT-70)/70:
  id===11?(s.volts-8)/8:id===13?s.oil??1:.71;
 return feAngle191(id,f);
}
function fePrint191(){
 if(fePrint191.tex)return fePrint191.tex;
 if(typeof document==='undefined'||!document.createElement)return null;
 const cv=document.createElement('canvas');cv.width=cv.height=1024;
 const c=cv.getContext('2d');if(!c)return null;
 const orange='#fa5214',white='#efe7ce',ink='#090909',red='#fe1605';
 c.fillStyle=ink;c.fillRect(0,0,1024,1024);c.textAlign='center';c.textBaseline='middle';
 const text=(s,x,y,h,w,k=orange)=>{c.fillStyle=k;c.font='600 '+h+'px Arial,sans-serif';c.fillText(s,x,y,w)};
 const line=(arr,w=4,k=orange)=>{c.beginPath();for(const v of arr)c.lineTo(...v);c.strokeStyle=k;c.lineWidth=w;c.stroke()};
 const radial=(a,r)=>[-Math.sin(a)*r,-Math.cos(a)*r];
 for(const [i,tile] of feTiles191.entries()){
  if(!tile)continue;
  const [x,y,w]=tile,d=feGauges191()[i].dial;
  c.save();c.translate(x+w/2,y+w/2);c.scale(w/320,w/320);
  if(i<2){
    const n=i?40:24,step=i?5:2;
    for(let j=0;j<=n;j++){
      const a=feAngle191(d,j/n),p=r=>radial(a,r),major=j%step===0;
      line([p(139),p(149)],i?11:19,i&&j>=35?red:orange);
      if(major)text(i?j/5:j*10,...p(i?118:116),i?26:21,i?29:39);
      if(i&&j>30&&j<35)line([p(133),p(71+(j-31)*10)],2.5);
    }
    text('JAEGER',87,19,12,56);line([[63,27],[112,27]],1.4);
    text(i?'tr/min ×1000':'km/h',88,-19,12,69);
    if(!i)for(const dy of [-42,45]){c.fillStyle='#25231e';c.fillRect(-52,dy-12,104,24)}
  }else if(i===9||i===11){
    const nav=i===11;let k=nav?'#13162b':orange;
    if(nav){c.fillStyle='#d2d6cf';c.fillRect(-159,-159,318,318)}
    for(let j=0;j<60;j++){
      const a=-Math.PI*j/30;
      line([radial(a,j%5?138:128),radial(a,147)],j%5?2:4,k);
      if(j%5===0)text(nav?j:j/5||12,...radial(a,106),25,37,k);
    }
    if(nav){text('MIN',0,57,15,48,k);text('60',0,-55,16,32,k)}
  }else if(i===7){
    for(let j=0;j<41;j++){
      const a=feAngle191(4,j/40),q=j>33?red:orange;
      line([radial(a,101),radial(a,127)],j%10===0?4:9,q);
    }
    text('T',-53,-17,35,29);for(let j=0;j<7;j++){
      const a=j*2*Math.PI/7;line([[-53+27*Math.sin(a),-17+27*Math.cos(a)],[-53+42*Math.sin(a),-17+42*Math.cos(a)]],4)
    }
  }else{
    const s=i===2||i===4?-1:1;
    c.scale(s,1);
    line([[31,-106],[55,-115],[56,108],[31,101],[31,-106]],5);
    for(let j=0;j<=8;j++)line([[33,-102+j*25],[j%4?40:54,-102+j*25]],2);
    if(i===5)line([[46,91],[46,62]],12,red);
    if(i===3||i===6)line([[46,90],[46,103]],11,red);
    c.scale(s,1);
    const vals=({2:['130','90','50'],3:['6','3','0'],4:['140','110','70'],6:['1','½','0'],8:['+','','0']})[i];
    if(vals)vals.forEach((t,j)=>text(t,s*87,j*94-94,25,44));
    const u=-s*78;c.translate(u,0);
    if(i===2){line([[-3,-43],[-3,17],[-16,36],[12,36],[-3,17]],6);for(const y of [-36,-21,-6])line([[0,y],[15,y]],4);line([[-27,49],[-14,44],[0,49],[15,44],[26,49]],4)}
    if(i===3||i===4||i===8){line([[-39,-8],[-23,-7],[-18,10],[9,10],[27,-7],[39,-5],[28,-17],[8,-10],[-35,-10],[-39,-8]],5);line([[-14,-23],[5,-23]],5);line([[-5,-23],[-5,-12]],4);line([[39,2],[39,10]],6)}
    if(i===5){line([[-31,-20],[32,-20],[32,21],[-31,21],[-31,-20]],5);text('−  +',0,1,19,52);for(const v of [-18,16])line([[v,-19],[v,-28]],9)}
    if(i===6){line([[-24,31],[-24,-35],[12,-35],[12,31],[-24,31]],5);line([[-23,-9],[12,-9],[27,4],[27,-21],[16,-32]],5)}
  }
  c.restore();
 }
 // Separate square switch caps below the two outer gauge pairs.
 for(let i=0;i<10;i++){
   const x=i*96+48;c.save();c.translate(x,816);c.fillStyle='#151419';c.fillRect(-47,-47,94,94);
   if(i===0||i===1){
    line([[-30,-24],[30,-24],[28,18],[-27,18],[-30,-24]],4,white);
    if(!i)line([[0,31],[0,14],[-18,-10]],5,white);
    else for(const u of [-12,0,12])line([[u,30],[u-4,12],[u+3,0],[u,-11]],3.6,white);
   }else if(i===2||i===3){
    line([[-6,-20],[-20,-17],[-26,-7],[-26,9],[-20,18],[-6,22],[-6,-20]],4,white);
    for(const j of [-11,0,11])line([[3,j],[26,j+(i===2?6:0)]],4,white);
    if(i===3)line([[14,-24],[11,-7],[16,9],[12,26]],4,white);
   }else if(i===6){line([[0,-28],[-29,24],[29,24],[0,-28]],5,white);text('!',0,8,32,18,white)}
   else if(i===7||i===8){
     for(let j=0;j<4;j++){c.rotate(Math.PI/2);c.fillStyle=white;c.beginPath();c.ellipse(3,14,8,13,-.5,0,Math.PI*2);c.fill()}
     if(i===7)text('1       2',0,1,23,78,white);
   }else text(['','','','','(!)','(P)','','','','E'][i],0,0,41,74,white);
   c.restore()
 }
 const a=new THREE.CanvasTexture(cv);a.anisotropy=4;return fePrint191.tex=a;
}
function feClock191(b,g,xd,top,z){
 const nav=g.i>=11,skip=g.i===10||g.i===12,x=xd+g.x*.001,y=top-g.y*.001,r=g.r*.001,d=z-(nav?.118:.031),n=r>.03?48:32;
 const P=(u,v,h)=>[x-u,y+v,d-h],ring=(j,s,h)=>P(s*Math.cos(j*2*Math.PI/n),s*Math.sin(j*2*Math.PI/n),h);
 const pos=P(0,0,0),back=P(0,0,-.06),edge=[.125,.131,.15],dark=[.009,.009,.012],ivory=[.82,.813,.73],needle=nav?[.013,.022,.04]:[.96,.106,.012];
 if(!skip){
  const [u,v,w]=feTiles191[g.i];
  b.begin('gauge',back,false);
  b.dial=p=>[(u+w*.5+(x-p[0])*(w-4)/2/r)/1024,1-(v+w*.5+(y-p[1])*(w-4)/2/r)/1024,46,1];
  for(let j=0;j<n;j++)b.tri(pos,ring(j,r,0),ring(j+1,r,0),[1,1,1]);
  b.end();b.dial=null;
  b.begin('recess',null,false,true);
  const bezel=nav?[[0,0,0,.004,dark],[0,.004,.005,.004,[.008,.058,.3]],[.005,.004,.007,.001,edge],[.007,.001,.007,-.032,dark]]:
   [[0,0,0,.007,dark],[0,.007,.001,.008,edge],[.001,.008,.002,.008,edge],[.002,.008,.003,.007,[.079,.084,.101]]];
  for(const [a,h,c,l,k] of bezel)for(let j=0;j<n;j++)b.quad(ring(j,r+a,h),ring(j,r+c,l),ring(j+1,r+c,l),ring(j+1,r+a,h),k);
  b.end();
  if(g.i===0)for(const [dy,mode] of [[.0118,41],[-.0127,42]]){
    b.begin('trip',back,false);b.dial=p=>[.5+(x-p[0])/.029,.5+(p[1]-y-dy)/.0066,mode,0];
    b.quad(P(-.0145,dy+.0033,.0006),P(.0145,dy+.0033,.0006),P(.0145,dy-.0033,.0006),P(-.0145,dy-.0033,.0006),ivory);b.end();b.dial=null;
  }
 }
 const a=g.bone?0:feAngle191(g.dial,.71),t=r>.03?.026:.042,len=g.dial===16||g.dial===18?.56:g.i<2?.85:g.dial>=15?.81:g.i===7?.78:.48;
 const p=(u,v)=>P(r*(u*Math.cos(a)-v*Math.sin(a)),r*(v*Math.cos(a)+u*Math.sin(a)),skip?.0021:.003);
 b.bone=g.bone;if(!nav)b.glow=[...needle,1];b.begin('pointer',back,false);
 b.quad(p(-t,-.12),p(t,-.12),p(t*.48,len),p(-t*.48,len),needle);
 b.end();b.glow=null;b.bone=0;
 if(!skip)ckCyl(b,P(0,0,.0031),P(0,0,.0042),r*.071,dark,10,true);
 return {pos,rot:[0,Math.PI,0]};
}

function feDash191(b,xd,top,z,R,xf,floor){
 const black=[.007,.008,.01],trim=[.018,.019,.023],pad=[.014,.016,.018],edge=[.055,.059,.071],steel=[.17,.176,.192],al=[.47,.506,.532],white=[.76,.751,.71],red=[.72,.012,.006],blue=[.007,.11,.55],yellow=[.9,.56,.012],orange=[.63,.052,.013];
 const P=(x,y,d)=>[x*.001,top-y*.001,z-d*.001],back=P(0,0,-430);
 const box=(x,y,d,w,h,l,k=trim)=>ckBox(b,P(x,y,d),[w*.001,h*.001,l*.001],k);
 const disc=(x,y,d,r,t,k,n=12)=>ckCyl(b,P(x,y,d),P(x,y,d+t),r*.001,k,n,true);
 const line=(a,c,r,k,n=6)=>ckCyl(b,P(...a),P(...c),r*.001,k,n,true);
 const fix=(x,y,d,r=3.2)=>{disc(x,y,d,r,2,al,6);disc(x,y,d+2,r*.47,.3,black,6)};
 const old=b.tag;b.tag='hold';
 const X=xd*1000;
 // Rolled padded scuttle, radiused lower rail and open navigator's shelf.
 function sweep(rows,profile,k){
   let prev;b.begin('dash',null,false,true);
   for(const [x,y,d] of rows){
     const q=profile.map(([v,f])=>P(x,y+v,d+f));
     if(prev)for(let i=1;i<q.length;i++)b.quad(prev[i-1],q[i-1],q[i],prev[i],k);
     prev=q;
   }
   b.end();
 }
 sweep([[-593,12,-43],[-574,3,-19],[-542,0,-6],[-337,0,0],[0,0,0],[339,0,0],[553,0,-6],[583,5,-21],[590,12,-45]],
    [[144,-239],[20,-238],[2,-164],[-8,-99],[-9,-51],[-7,-18],[-3,-10],[5,-5],[15,-6],[26,-12],[41,-46],[76,-123]],orange);
 box(-4,90,-87,1172,165,156,pad);
 for(const s of [-1,1]){
   for(let j=0;j<3;j++)box(328*s,1,-158-8*j,327,13,4,black);
   box(564*s,66,-17,43,106,51,trim);
 }
 box(245,179,-48,673,39,134,orange);
 box(-319,230,-45,434,20,138,orange);box(-318,222,-46,409,8,134,black);
 box(-554,182,-53,47,116,151,orange);box(-557,180,24,43,111,13,trim);
 box(-302,187,-102,440,57,19,trim);
 for(let i=0;i<4;i++)box(-425,215-i*3,-56+i*2,149,2,108,i%2?white:edge);
 // Cast panel with actual apertures and a bevel on each cylindrical return.
 box(X,70,7,509,137,41,trim);
 const cells=[[-116,0,1,134,1],[0,116,1,134,0]];
 for(const s of [-1,1]){
   const rect=(a,z,y,h,id)=>cells.push([s>0?a:-z,s>0?z:-a,y,h,id]);
   rect(116,195,1,66,s>0?3:6);rect(195,254,1,66,s>0?2:7);
   rect(116,184,66,134,s>0?5:8);rect(184,254,66,134,s>0?4:9);
 }
 const gauges=feGauges191();
 for(const [l,h,a,j,id] of cells){
   const {x,y,r}=gauges[id],n=r>30?48:32,k=[.086,.09,.105];
   const outer=[[l+.58,a+.58],[h-.58,a+.58],[h-.58,j-.58],[l+.58,j-.58]];
   const xy=t=>{const m=t*4/n,v=Math.floor(m)%4,A=outer[v],B=outer[(v+1)%4];return A.map((p,i)=>p+(B[i]-p)*(m%1))};
   const rim=t=>{const [u,v]=xy(t),d=Math.hypot(u-x,v-y);return P(X+x+(u-x)*(r+.9)/d,y+(v-y)*(r+.9)/d,38)};
   const pt=(t,d)=>{const [u,v]=xy(t);return P(X+u,v,d)};
   b.begin('dial surround',back,false,true);
   for(let t=0;t<n;t++){
     b.quad(pt(t,38),pt(t+1,38),rim(t+1),rim(t),k);
     b.quad(pt(t,38),pt(t,26),pt(t+1,26),pt(t+1,38),edge);
   }
   b.end();
 }
 // Oil, beam and engine warning lenses on the removable fascia.
 for(const [x,y,k,mode] of [[166,16,red,6],[124,46,red,7],[-89,53,blue,3],[-89,101,[.013,.4,.029],2]]){
   disc(X+x,y,38,6.3,2,steel);b.glow=[...k,mode];disc(X+x,y,40,5,4,k.map(a=>a*.36));b.glow=null;
 }
 const label=(x,y,d,w,h,i,mode=46)=>{
   b.begin('legend',back,false);
   b.dial=p=>{
    const u=.5+(x*.001-p[0])*1000/w,v=.5+(top-y*.001-p[1])*1000/h;
    return mode===46?[(i*96+2+92*u)/1024,1-(770+v*92)/1024,mode,.6]:[u,1-v,mode,1];
   };
   const Q=(a,t)=>P(x+a*w/2,y+t*h/2,d);
   b.quad(Q(1,-1),Q(1,1),Q(-1,1),Q(-1,-1),white);b.end();b.dial=null;
 };
 for(const s of [-1,1]){
   box(X+s*181,151,16,148,36,33,black);
   for(let i=0;i<(s>0?5:4);i++){
     const x=X+(s>0?235-27*i:-141-29*i),d=i===1?43:41;
     box(x,151,34,25,27,9,edge);box(x,151,d-3,23,24,6,black);
     label(x,151,d+.3,22,23,i+(s>0?0:5));
   }
 }
 // Vent shutters, centre controls, extinguisher pull and heater box.
 for(const [x,y,w,h] of [[24,54,68,78],[-53,54,68,78],[-558,53,31,71]]){
   box(x,y,6,w+6,h+5,44,edge);box(x,y,29,w,h,5,black);
   for(let j=0;j<6;j++)box(x,y-h*.39+j*h*.155,34,w-3,3,8,trim);
   for(let j=-1;j<=1;j++)box(x+w*j*.24,y,38,2,h-3,4,edge);
   box(x-3,y+3,41,12,7,5,pad);
 }
 box(-26,123,22,181,65,108,trim);box(-26,127,77,173,54,6,black);
 for(const [i,x] of [32,-12,-57].entries()){
   disc(x,122,80,20,4,steel,20);disc(x,122,84,18,3,i===2?white:trim,20);
   line([x,122,88],[x+(i?7:-11),112,88],1.1,i===2?red:white);
 }
 for(let i=0;i<5;i++){box(29-i*23,155,69,18,21,25,black);box(29-i*23,154,83,13,5,4,i===4?red:edge)}
 box(-13,242,-55,226,162,154,orange);box(-13,241,23,199,136,11,black);
 for(const y of [197,216]){box(-13,y,29,157,5,4,edge);box(y===197?38:-29,y,38,24,12,22,trim)}
 for(const x of [50,0,-49]){disc(x,268,30,18,7,edge);disc(x,268,37,15,17,trim);box(x+3,264,55,3,13,3,white)}
 box(-118,219,66,58,114,42,black);box(-118,219,94,54,103,18,edge);
 for(let i=0;i<8;i++)box(-118,188+i*5,104,38,2,4,black);
 box(-143,105,46,112,110,93,black);
 disc(-110,97,91,10,12,red);disc(-110,97,103,14,6,red);label(-110,137,93.1,21,21,9);
 // Coiled microphone lead, down to the tunnel.
 let tail=[-118,271,94];
 for(let i=0;i<=88;i++){
   const a=i*Math.PI*.3,p=[-118+6*Math.sin(a),279+i*1.55,93+6*Math.cos(a)];
   line(tail,p,1.75,black,5);tail=p;
 }
 line(tail,[-89,454,116],2,black);
 // Recessed four-window trip computer with two green key banks and red function keys.
 box(-367,82,18,325,163,107,pad);box(-367,82,71,312,149,8,edge);
 box(-367,82,76,303,137,4,black);box(-367,81,79,282,119,4,[.57,.51,.416]);
 for(const s of [-1,1]){
   const x=-367+91*s;
   for(const y of [49,82]){
     box(x,y,82,73,23,5,[.049,.01,.021]);label(x,y,85,61,14,0,y===49?(s>0?41:42):(s>0?35:36));
   }
   for(let j=0;j<2;j++)for(let i=-2;i<=2;i++){
     const u=x+15*i,v=105+14*j;
     disc(u,v,80,6.2,3,trim,8);disc(u,v,83,5,5,j?red:[.007,.241,.081],8);box(u,v,88.5,4,1.25,1,white);
   }
 }
 for(let j=0;j<5;j++)for(let i=-2;i<=2;i++){
   const x=-367+17*i,y=47+17*j;
   disc(x,y,81,6.6,2,trim,8);disc(x,y,83,5.6,5,[.004,.257,.075],10);
   box(x,y,88.3,4,1.5,.6,white);
 }
 for(const x of [-224,-510])for(const y of [17,148])fix(x,y,78);
 // Ribbed bellows and column stalks, fixed to the car behind the rotating hub.
 const S=(x,y,d)=>xf([x*.001,y*.001,d*.001]);
 const sleeve=(a,h,r,k)=>ckCyl(b,S(0,0,a),S(0,0,h),r*.001,k,20,true);
 sleeve(57,132,41,trim);
 for(let j=0;j<7;j++)sleeve(62+j*10,68+j*10,44+j*.8,edge);
 sleeve(130,198,44,trim);
 for(const s of [-1,1]){
   ckCyl(b,S(32*s,0,159),S(125*s,-11,112),.005,black,8,true);
   ckCyl(b,S(122*s,-11,112),S(173*s,-1,99),.009,trim,10,true);
   ckCyl(b,S(157*s,-4,103),S(160*s,-3,102),.0095,al,10,true);
 }
 ckBox(b,S(0,-39,224),[.178,.076,.068],edge);
 for(const a of [-1,1]){disc(X+a*73,176,43,15,9,al);disc(X+a*73,176,52,12,12,black)}
 feFloor191(b,floor,R);
 b.tag=old;
}

function feCard191(b,s){
 const p=(x,y,z)=>[s*x*.001,y*.001,z*.001],box=(x,y,z,w,h,l,k)=>ckBox(b,p(x,y,z),[w*.001,h*.001,l*.001],k);
 const vinyl=[.43,.029,.014],stripe=[.112,.029,.059],dark=[.012,.011,.016],trim=[.034,.033,.036],chrome=[.475,.483,.51];
 const pin=(x,y,z,r,d,k)=>ckCyl(b,p(x,y,z),p(x-d,y,z),r*.001,k,12,true);
 box(695,565,316,16,468,1140,vinyl);
 box(691,798,316,25,32,1141,dark);
 for(let i=0;i<11;i++)box(685,556+i*19,316,4,5,1126,stripe);
 box(682,424,316,11,114,1100,dark);
 box(671,475,211,18,36,831,trim);
 box(682,738,669,12,53,129,dark);box(675,738,669,6,41,118,trim);box(669,741,675,8,18,87,dark);
 // Moulded lifting handle and window crank.
 box(653,581,185,39,47,384,dark);box(665,581,7,37,47,44,dark);
 ckBox(b,p(652,647,393),[.04,.157,.04],dark,[.26,0,0]);
 box(664,721,413,47,45,41,dark);
 for(const [z,y] of [[4,581],[411,722]])pin(634,y,z,6,3,chrome);
 pin(685,625,653,26,15,dark);
 ckCyl(b,p(665,625,653),p(656,610,749),.0105,trim,9,true);
 pin(661,610,749,13,30,dark);pin(632,610,749,6,3,trim);
 for(const z of [-211,828])for(const y of [358,775])pin(687,y,z,4,2,trim);
}
function feRear191(b,floor){
 const ink=[.014,.014,.015],fabric=[.029,.028,.031];
 // Thin carpeted firewall below the existing rear partition glass.
 ckBox(b,[0,.543,-.503],[1.2,.548,.016],fabric);
 ckBox(b,[0,.801,-.49],[1.18,.032,.028],ink);
 for(const s of [-1,1]){
   ckBox(b,[s*.585,.51,-.372],[.087,.562,.205],ink);
   for(let i=0;i<4;i++)ckBox(b,[s*(.11+.122*i),.578,-.491],[.018,.364,.011],ink);
 }
}
function feFloor191(b,floor,R){
 const mat=[.023,.021,.023],rib=[.04,.039,.038],dark=[.009,.009,.01],alloy=[.31,.327,.343],steel=[.103,.116,.125],red=[.681,.019,.009];
 const box=(x,y,z,w,h,l,k)=>ckBox(b,[x,y,z],[w,h,l],k);
 const rod=(a,c,r,k,n=8)=>ckCyl(b,a,c,r,k,n,true);
 box(0,.223,.224,1.179,.01,1.405,mat);
 box(0,.256,.926,1.206,.055,.051,mat);
 for(const s of [-1,1])box(s*.607,.341,.481,.061,.106,.853,dark);
 box(0,.514,.956,1.178,.552,.026,dark);
 box(.33,.57,.932,.352,.099,.024,steel);
 for(const x of [.428,.323,.221]){
   box(x,.604,.925,.058,.03,.053,dark);
   for(const t of [-1,1])rod([x+.022*t,.604,.901],[x+.022*t,.604,.897],.005,alloy,6);
 }
 for(const x of [.176,.478])box(x,.426,.931,.014,.278,.024,rib);
 box(.527,.338,.865,.079,.181,.021,steel);
 for(let j=0;j<5;j++)box(.527,.28+.031*j,.852,.072,.006,.006,dark);
 for(const s of [-1,1]){
   box(.639*s,.274,.203,.095,.092,1.305,dark);
   box(.64*s,.322,.203,.076,.005,1.304,rib);
   box(.394*s,.233,.63,.436,.009,.521,dark);
   for(let i=0;i<8;i++)box(s*(.208+i*.049),.241,.674,.007,.008,.396,rib);
   for(const x of [.16,.52]){
     box(s*x,.265,.046,.047,.064,.612,steel);
     box(s*x,.347,.046,.009,.109,.536,dark);
     for(let j=0;j<6;j++)rod([s*(x-.007),.338,-.153+j*.073],[s*(x+.007),.338,-.153+j*.073],.011,alloy,6);
   }
   box(s*.624,.492,.896,.094,.442,.089,mat);
 }
 // Shallow spine and the sloping radio console ahead of the lever.
 box(0,.291,.148,.213,.114,1.05,mat);box(0,.348,.254,.192,.014,.729,dark);
 box(0,.379,.703,.237,.295,.175,mat);
 box(.004,.427,.605,.186,.147,.064,dark);
 for(const y of [.393,.464]){
   box(0,y,.566,.176,.063,.026,steel);box(-.016,y,.548,.092,.029,.018,dark);
   for(const x of [-.073,.047,.074])rod([x,y,.553],[x,y,.536],.011,rib,10);
 }
 for(const z of [.397,.568])for(const x of [-.081,.087])rod([x,.354,z],[x,.363,z],.005,alloy,6);
 // Navigator's extinguisher sits crosswise, immediately ahead of the cushion.
 rod([-.544,.293,.469],[-.222,.293,.469],.057,red,20);
 rod([-.23,.293,.469],[-.206,.293,.469],.046,red,16);
 for(const x of [-.489,-.28]){
    rod([x-.012,.293,.469],[x+.012,.293,.469],.059,alloy,16);
    box(x,.253,.465,.023,.022,.148,steel);
 }
 rod([-.207,.293,.469],[-.176,.293,.469],.019,alloy,10);
 box(-.213,.324,.469,.104,.009,.026,red);
 rod([-.19,.299,.466],[-.19,.312,.44],.015,dark,10);
 rod([-.19,.312,.44],[-.19,.313,.438],.013,[.79,.78,.62],10);
 box(-.389,.35,.468,.096,.002,.032,[.71,.69,.62]);
}
function feCage191(b,I,N,F,at,tube,n,R){
 const black=[.01,.011,.014],steel=[.124,.147,.172],blue=I.cage,al=[.425,.438,.452];
 const join=(a,c,u,v,r,k)=>ckCyl(b,cv3.lerp(a,c,u),cv3.lerp(a,c,v),r,k,10,true);
 // Two transverse roof bows lie above the cage without crossing the screen.
 for(const [z,y] of [[.263,1.274],[-.213,1.285]]){
   const pts=[-.48,-.32,0,.32,.48].map(x=>[x,y-.106*x*x,z]);
   for(let j=1;j<pts.length;j++)ckCyl(b,pts[j-1],pts[j],.009,[.055,.056,.062],8,true);
 }
 // Clamped centre mirror with a slightly tilted, recessed reflective insert.
 ckCyl(b,[0,1.233,.377],[0,1.171,.332],.007,black,8,true);
 ckBox(b,[0,1.162,.333],[.191,.055,.023],black,[.09,-.07,0]);
 ckBox(b,[.001,1.163,.321],[.179,.044,.003],[.117,.156,.178],[.09,-.07,0]);
 const rail=cv3.lerp(N.foot,N.top,.64);
 tube(at(rail,-1),at(rail,1),.019,blue,n);
 for(const s of [-1,1]){
   for(const p of [N.foot,N.aFoot]){
     const [x,y,z]=at(p,s);
     ckBox(b,[x,y+.008,z],[.083,.018,.089],steel);
     for(const v of [-1,1])ckCyl(b,[x+.029*v,y+.016,z+.028],[x+.029*v,y+.022,z+.028],.006,al,6,true);
     ckCyl(b,[x,y+.015,z],[x,y+.075,z],.026,blue,10,true);
   }
   const A=at(F[s].doorF,s),B=at(N.doorR,s);
   join(A,B,.04,.954,.027,black);
   join(A,B,.573,.625,.028,[.66,.44,.019]);
   for(const t of [.036,.92]){
     join(A,B,t,t+.043,.029,black);
     for(const u of [t+.006,t+.038])join(A,B,u,u+.004,.03,steel);
   }
   for(const [a,c] of [[F[s].aLow,F[s].aBase],[F[s].aBase,F[s].leg[0]],[F[s].leg[0],F[s].aTop]]){
     const p=at(a,s),q=at(c,s);join(p,q,0,1,.025,black);
     for(const t of [.092,.896])join(p,q,t,t+.027,.026,steel);
   }
   ckBox(b,at(N.stay,s),[.084,.021,.046],steel);
   for(const v of [-1,1]){
     const x=R.xd*s+.08*v;
     ckCyl(b,[x-.035,rail[1],rail[2]],[x+.035,rail[1],rail[2]],.022,black,10,true);
     ckBox(b,[x,rail[1]+.017,rail[2]+.086],[.052,.005,.175],[.014,.078,.33],[-.09,0,0]);
     ckBox(b,[x,rail[1]+.022,rail[2]+.066],[.058,.009,.024],steel,[-.09,0,0]);
   }
 }
}

function feWheel191(g,W,wl,wd,bone,lo){
 const k=[.023,.021,.021],edge=[.01,.009,.01],al=[.39,.394,.42],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k,cap=true)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.38})),n,cap,cap);
 for(const a of [.095,Math.PI-.095,-Math.PI/2]){
   const c=Math.cos(a),s=Math.sin(a);
   const pt=(x,y,d,t)=>g.v(wl((x*c-y*s)*.001,(x*s+y*c)*.001,z+d*.001),t,.56,bone);
   let last;
   for(const [x,r,d] of [[32,30,-3],[55,24,-6],[86,19,-14],[114,16,-22],[132,18,-26],[152,25,-30]]){
     const v=[pt(x,-r,d,k),pt(x,r,d,k),pt(x,r,d+5,edge),pt(x,-r,d+5,edge)];
     if(last)for(let i=0;i<4;i++){const h=(i+1)%4;g.quad(last[i],last[h],v[h],v[i])}
     last=v;
   }
   for(const t of [127,131,135,139,143]){
     const d=-23-(t-114)*.24,r=17+(t-127)*.32;
     g.quad(pt(t,-r,d,edge),pt(t,r,d,edge),pt(t+2,r,d-.5,edge),pt(t+2,-r,d-.5,edge));
   }
 }
 const n=lo?20:44;
 boss(0,0,[[.058,.032],[.031,.036],[.008,.038],[.002,.049],[-.005,.05]],n,edge);
 boss(0,0,[[-.005,.049],[-.011,.049],[-.012,.046],[-.012,.037],[-.007,.036]],n,k,false);
 boss(0,0,[[.001,.035],[-.013,.035],[-.016,.032],[-.018,.014]],n,edge);
 for(let j=0;j<8;j++){
   const a=j*Math.PI/4,x=.042*Math.cos(a),y=.042*Math.sin(a);
   boss(x,y,[[-.012,.0032],[-.013,.003]],8,al);
   boss(x,y,[[-.013,.0019],[-.0135,.0016]],6,edge);
 }
 const v=(x,y,d,t)=>g.v(wl(x*.001,y*.001,z-.0185-d*.001),t,.33,bone);
 const badge=(x,y,d,t)=>g.quad(v(0,y,d,t),v(-x,0,d,t),v(0,-y,d,t),v(x,0,d,t));
 badge(9,12,0,al);badge(7,10,.25,[.93,.52,.009]);badge(4,7,.44,edge);
 if(!lo)for(let i=0;i<118;i++){
   const a=i*Math.PI*2/118,c=Math.cos(a),s=Math.sin(a),r=W.R-.0094;
   const p=(u,t)=>g.v(wl(c*(r+t)-s*u,s*(r+t)+c*u,-.0124-t),[.09,.075,.069],.83,bone);
   g.quad(p(-.0025,-.00068),p(-.002,.00068),p(.0025,.00068),p(.002,-.00068));
 }
}
function feShift191(g,o,bi,L,lo){
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],fix=[[bi.Fix,1]],silver=[.45,.455,.46],black=[.014,.015,.018];
 const shaft=(p,q,d,bone,n=9)=>{
   const a=cv3.sub(q,p),t=cv3.norm(a),u=cv3.norm(cv3.cross(t,X)),v=cv3.cross(t,u);
   g.loft(d.map(([l,r,k])=>({c:cv3.madd(p,t,l),X:u,Y:v,rx:r,ry:r,k,w:[[bone,1]],rh:.41})),lo?6:n,true,true);
 };
 const R=o.leverBase,T=o.leverTop,l=cv3.len(cv3.sub(T,R));
 shaft(R,T,[[.05,.008,black],[l-.027,.008,black],[l-.023,.011,silver]],bi.Lever);
 shaft(R,T,[[l-.027,.012,black],[l-.021,.018,black],[l-.011,.024,black],[l+.001,.023,black],[l+.013,.023,black],[l+.021,.016,black],[l+.024,.012,black]],bi.Lever,20);
 const up=cv3.norm(cv3.sub(T,R)),forward=cv3.cross(X,up),cap=cv3.madd(T,up,.0244);
 for(const a of [-1,0,1])g.box(cv3.madd(cap,X,a*.006),X,up,forward,[.00055,.0003,.0069],silver,.55,[[bi.Lever,1]]);
 g.box(cap,X,up,forward,[.006,.0004,.00055],silver,.55,[[bi.Lever,1]]);
 // Rectangular mounting flange, with circular folds above the fasteners.
 let last;
 for(const [h,r,f,n] of [[-.008,.086,0,.34],[.008,.085,0,.34],[.012,.079,0,.37],[.017,.069,.06,1],[.026,.06,.11,1],[.03,.051,.13,1],[.035,.057,.16,1],[.049,.047,.19,1],[.053,.036,.23,1],[.058,.041,.28,1],[.075,.028,.38,1],[.081,.014,.45,1]]){
   const ring=[];
   for(let j=0;j<20;j++){
     const t=Math.PI*j/10,soft=v=>r*Math.sign(v)*Math.pow(Math.abs(v),n);
     ring.push(g.v([R[0]+soft(Math.cos(t)),R[1]+h,R[2]+soft(Math.sin(t))-h*.34],h===.008?L.bracket:[.013,.012,.014],.73,[[bi.Fix,1-f],[bi.Lever,f]]));
   }
   if(last)for(let j=0;j<20;j++){const i=(j+1)%20;g.quad(last[j],ring[j],ring[i],last[i])}
   last=ring;
 }
 const hb=o.hb,ln=cv3.len(cv3.sub(hb.top,hb.base));
 g.box(hb.base,X,Y,Z,[.012,.022,.045],L.bracket,.45,fix);
 shaft(hb.base,hb.top,[[0,.011,black],[ln-.119,.009,black],[ln-.111,.016,black],[ln-.01,.016,black],[ln,.014,black],[ln+.002,.006,silver],[ln+.012,.005,silver]],bi.HB);
 for(let i=0;i<3;i++){
   const p=o.pedals[i],k=bi['Pedal'+i],w=[[k,1]],h=i===2?.057:.036,r=i===2?.032:.027;
   const heel=cv3.madd(p.pad,p.N,-.027);
   const bend=[heel[0],heel[1]+.119,heel[2]-.006];
   for(const [from,to] of [[p.hinge,bend],[bend,heel]])shaft(from,to,[[0,.008,L.bracket],[cv3.len(cv3.sub(to,from)),.006,L.bracket]],k,7);
   g.box(cv3.madd(heel,p.N,.008),X,p.Y,p.N,[.014,.019,.014],L.bracket,.43,w);
   g.box(p.pad,X,p.Y,p.N,[r,h+.008,.006],i===2?black:silver,.53,w);
   for(let j=-3;j<=3;j++)g.box(cv3.at(p.pad,X,p.Y,p.N,0,j*.01,.007),X,p.Y,p.N,[r-.002,.0015,.0015],black,.81,w)
 }
}
function feBucket191(h,t){
 return [[0,.164,.095],[.068,.15,.152],[.146,.145,.171],[.252,.146,.167],
  [h-.136,.154,.14],[h-.067,.177,.133],[h-.025,.188,.118],[h+.012,.195,.119],
  [h+.048,.186,.116],[h+.087,.149,.079],[h+.115,.117,.07],[t-.116,.108,.076],
  [t-.064,.1,.08],[t-.032,.091,.079],[t-.012,.074,.067],[t,.042,.062]];
}
function feSeat191(g,O,rows,o,sd,limit,outMax,steps,w,vSlot){
 if(g.lod)return;
 const welt=[.38,.032,.019],pad=[.43,.031,.015],dark=[.007,.008,.009];
 const seam=(A,B,r,k=welt)=>{
   const t=cv3.norm(cv3.sub(B,A)),X=cv3.norm(cv3.cross(t,[1,0,0])),Y=cv3.cross(t,X);
   g.loft([A,B].map(c=>({c,X,Y,rx:r,ry:r,k,w,rh:.77})),5,false,false);
 };
 for(const [v,d] of [[.055,.109],[.167,.126],[.298,Math.max(.04,vSlot-.357)],[.8,.166],[.98,.154]]){
   let row;
   for(const [u,h] of [[0,.003],[.13,.018],[.53,.023],[.88,.017],[1,.003]]){
     const q=[-1,-.78,0,.78,1].map(t=>{
       const p=v>=.8?[o.x+t*.12,o.cushion+.003+t*t*.008+h,o.front-(1-u)*d-(v===.8?.183:.02)]:O(t*.121,v+u*d,.007+t*t*.009+h);
       return g.v(p,v===.8?dark:pad,.96,w);
     });
     if(row)for(let j=1;j<q.length;j++)g.quad(row[j-1],row[j],q[j],q[j-1]);
     row=q;
   }
 }
 for(const s of [-1,1]){
   let last;
   for(const [v,r,d] of rows){
     const p=O(s*(Math.min(r,s>0?outMax-.028:r)+.006),v,d+.009);
     if(last)seam(last,p,.0038);last=p;
   }
   last=null;
   for(const [t,h,d] of steps){
     const p=[o.x+sd*s*((s>0?limit:.225)-.025),o.cushion+h-d+.001,o.back+.02+t*(o.front-o.back-.02)];
     if(last)seam(last,p,.0048);last=p;
   }
   const slot=(a,h)=>O(s*.081+a,vSlot+h,.015);
   const vs=[[-.039,-.027],[.039,-.027],[.047,-.017],[.047,.017],[.039,.027],[-.039,.027],[-.047,.017],[-.047,-.017]];
   for(let i=0;i<8;i++)seam(slot(...vs[i]),slot(...vs[(i+1)%8]),.005,dark);
 }
}
