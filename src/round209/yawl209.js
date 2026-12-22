// Both Group 4 engine builders work in millimetres.
function mechanicalTools209(B){
 const black=[.007,.009,.012],rub=[.018,.021,.026],wall=[.033,.039,.044],steel=[.115,.134,.149],
 zinc=[.248,.263,.282],alloy=[.412,.455,.465],bright=[.694,.7,.68],brass=[.575,.322,.083];
 const {add,sub,norm,madd,lerp,cross}=cv3, X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 const M=p=>p.map(t=>t*.001), box=(p,d,k,r)=>ckBox(B,M(p),M(d),k,r);
 const rod=(p,q,r,k,n=8,closed=true)=>ckCyl(B,M(p),M(q),r*.001,k,n,closed);
 const cap=(p,r,h,k,n,axis=Y)=>rod(p,madd(p,axis,h),r,k,n);
 const stud=(p,r=5,k=bright)=>{cap(p,r*1.36,1.6,steel,8);cap(add(p,[0,1.6,0]),r,4,k,6)};
 // Shared section rings on hose bends, casting shoulders and pressed lips.
 const sweep=(sections,N,close=true)=>{
   let u;
   const rings=sections.map(([p,r,k,v])=>{
     if(!u)u=norm(cross(v,Math.abs(v[1])>.91?X:Y));
     const w=norm(cross(v,u));u=cross(w,v);
     return Array.from({length:N},(_,i)=>{
       const a=i*2*Math.PI/N;return M(madd(madd(p,u,r*Math.cos(a)),w,r*Math.sin(a)));
     })
   });
   B.begin('turned',null,close,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<N;j++){
     const a=rings[i-1],b=rings[i],h=(j+1)%N;
     B.quad(a[j],a[h],b[h],b[j],sections[i][2]);
   }
   if(close)for(let i=1;i<N-1;i++){
     const a=rings[0],b=rings.at(-1);
     B.tri(a[0],a[i+1],a[i],sections[0][2]);B.tri(b[0],b[i],b[i+1],sections.at(-1)[2]);
   }
   B.end()
 };
 const lathe=(p,v,rs,n=12)=>sweep(rs.map(([d,r,k])=>[madd(p,v,d),r,k,v]),n);
 const line=(ps,r,k,n=6)=>sweep(ps.map((p,i)=>[p,r,k,norm(sub(ps[Math.min(ps.length-1,i+1)],ps[Math.max(0,i-1)]))]),n,false);
 const band=(a,b,t,w,r,k=alloy,n=8)=>{
   const p=lerp(a,b,t),v=norm(sub(b,a));rod(madd(p,v,-w*.5),madd(p,v,w*.5),r,k,n,false)
 };
 const hose=(ps,r,k=black,n=8)=>{
   line(ps,r,k,n);
   for(const a of [ps,ps.slice().reverse()])band(a[0],a[1],.45,Math.min(11,r*.81),r+1.6,bright,n);
 };
 // Horizontal, chamfered castings. Steps change width, length and finish.
 const casting=(x,z,rows)=>{
   const rings=rows.map(([y,w,l,r])=>[[-w+r,l],[w-r,l],[w,l-r],[w,-l+r],[w-r,-l],[-w+r,-l],[-w,-l+r],[-w,l-r]].map(([a,b])=>M([a+x,y,z+b])));
   B.begin('casting',null,true,true);
   for(let i=1;i<rings.length;i++)for(let j=0;j<8;j++){const a=rings[i-1],b=rings[i],h=(j+1)%8;B.quad(a[j],a[h],b[h],b[j],rows[i][4])}
   for(let i=1;i<7;i++){const a=rings[0],b=rings.at(-1);B.tri(a[0],a[i+1],a[i],rows[0][4]);B.tri(b[0],b[i],b[i+1],rows.at(-1)[4])}
   B.end()
 };

 const arc=(p,u,v,r,d,k,n=20)=>line(Array.from({length:n+1},(_,j)=>madd(madd(p,u,r*Math.cos(j*Math.PI*2/n)),v,r*Math.sin(j*Math.PI*2/n))),d,k,5);

 return {black,rub,wall,steel,zinc,alloy,bright,brass,add,sub,norm,madd,lerp,cross,X,Y,Z,M,box,rod,cap,stud,sweep,lathe,line,band,hose,casting,arc};
}
// Yawl 20T, 1978 three-door Turbo, FIA 652. +X is vehicle left, +Z forward.
// Replace the flat belly between the original sill vertices. The deep front
// well fits the transaxle, the shallow centre channel carries just the pipe.
function yaFloor209(v,u,s){
 if(u<=-759||u>=3410)return v.slice(0,2);
 const h=xeLine165(u,[[-759,315],[-427,337],[172,361],[390,252],[627,238],[1813,238],
   [1979,318],[2224,536],[2664,536],[2859,367],[2998,327],[3410,335]]);
 const w=xeLine165(u,[[-759,325],[101,358],[542,168],[824,116],[1813,116],[2136,383],[2762,383],[2998,352],[3410,324]]);
 // Raise the lateral shelves as well as the centre over the beam.
 if(u>=1979&&u<2998)v[1][1]=xeLine165(u,[[1979,.176],[2224,.456],[2664,.456],[2859,.312],[2998,.242]]);
 const z=v[0][2],pt=(x,y)=>[s*x*.001,y*.001,z],low=v[1][1]*1000;
 v[0][1]=h*.001;
 return [v[0],pt(w,h-2),pt(w+13,h-10),pt(w+34,low+3),v[1]];
}
function yaDrive209(out,prims){
 const z=.9645;
 out.drive={f:{x:.171,y:.305,z}};
 out.sub=[{z,hx:.315,y0:.184,y1:.249,zc:1.618}];
 out.front.push('engine','four-speed gearbox','front differential','radiator','sump guard','brake reservoirs','battery','turbocharger','air cleaner');
 out.rear.push('beam axle');
 for(const s of [-1,1])prims.push({k:'sub',b:[s*.315-.031,s*.315+.031,.184,.249,1.624,1.055]});
 prims.push({k:'diff',t:[[-.171,.305,z],[.171,.305,z]],r:.101});
}
// Build the links in wheel, steering and sprung-body frames. The forward
// spring acts on the upper arm, with its own damper on the lower wishbone.
function yaLinks209({i,front,z,q,qn,qb,tube,LBJ,C,along,mix,spring,damper,kpAxis,tc}){
 const t=(name,a,b,r,k=C.arm,n=8)=>tube(a,b,r,k,{ya209:name,wheel:i,n,cap:true});
 const bush=(a,b)=>{
   t('silent block',along(a,b,-.024),along(a,b,.024),.031,C.bush);
   t('pivot',along(a,b,-.031),along(a,b,.031),.012,C.up)
 };
 const coil=(a,b,r)=>{
   t('lower seat',along(a,b,-.013),a,r+.012,C.arm,12);
   t('upper seat',b,along(b,a,-.012),r+.012,C.bush,12);
   spring(a,b,r,.008,6.25)
 };
 const shock=(a,b)=>{
   damper(a,b,.021);
   t('dust cover',b,mix(b,a,.29),.025,C.bush);
   t('damper eye',a,along(a,b,.026),.024,C.up)
 };
 if(front){
   const u=q(.133,.129,-.129*tc),a=qb(.315,.213,z+.174),b=qb(.315,.213,z-.158),
     c=qb(.398,.446,z+.123),d=qb(.398,.446,z-.12);
   kpAxis(i,LBJ,u);
   t('knuckle',LBJ,u,.026,C.up);t('hub neck',q(.072,0,0),q(.135,0,0),.041,C.up);
   for(const [l,r,j,low] of [[a,b,LBJ,true],[c,d,u,false]]){
     bush(l,r);bush(r,l);
     for(const eye of [l,r]){
       const k=mix(eye,j,.77);
       t(low?'lower wishbone':'upper wishbone',eye,k,low?.025:.021);
       t('gusset',k,j,low?.029:.024);
       t('seam',mix(eye,j,.35),mix(eye,j,.4),low?.027:.023,C.up);
     }
     t('reinforcement',mix(l,j,.6),mix(r,j,.6),.02);
     t('ball joint',j,along(j,low?u:LBJ,.024),.031,C.bush);
   }
   const base=mix(mix(c,d,.5),u,.48);
   coil(base,qb(.495,.776,z-.006),.065);
   shock(mix(LBJ,b,.51),qb(.454,.705,z-.132));
   return mix(LBJ,a,.31);
 }
 // Axle clamped to two broad lower arms. Each arm continues past the
 // stub axle to carry its spring. The torque links run forward above it.
 const pivot=qb(.522,.221,z+.493),foot=qn(.172,-.062,0),pan=qn(.172,-.032,-.162);
 const high=qn(.172,.072,.013),top=qb(.498,.362,z+.382);
 const eye=(p,l)=>bush(p,along(p,l,.02));
 t('stub axle',qn(.066,0,0),qn(.196,0,0),.047,C.up,12);
 t('beam saddle',foot,high,.037);
 t('trailing arm',pivot,foot,.036);
 t('spring arm',foot,pan,.036);
 t('upper torque link',high,top,.016);
 for(const [a,b] of [[pivot,foot],[foot,pivot],[high,top],[top,high]])eye(a,b);
 t('gusset',mix(pivot,foot,.74),high,.014);
 coil(pan,qb(.532,.625,z-.163),.064);
 shock(qn(.115,-.057,.046),qb(.502,.628,z+.078));
}
function yaBeam209({tube,P,C,m0,m1,z,mix,along}){
 const t=(name,a,b,r,k=C.axle,n=9)=>tube(a,b,r,k,{ya209:name,n,cap:true});
 const a=m0.sd>0?m0.e:m1.e,b=m0.sd>0?m1.e:m0.e;
 t('rear beam',a,b,.038,C.axle,12);
 for(const [p,r] of [[a,b],[b,a]]){
   t('reinforced beam end',along(p,r,.015),along(p,r,.114),.045);
   t('brake line clip',mix(p,r,.26),mix(p,r,.272),.04,C.up);
 }
 const lug=P('w'+(m0.sd>0?2:3),-.185,.052,-.072),end=P('b',-.443,.373,z-.072);
 t('lateral bracket',along(a,b,.065),lug,.022);
 t('Panhard rod',lug,end,.014,C.arm);
 t('Panhard anchor',end,P('b',-.443,.484,z-.072),.027);
 t('lateral bush',lug,along(lug,end,.046),.024,C.bush);
}
function yaBay209(B,service,out,tips){
 const prev=[B.tag,B.unit],part=(k,unit)=>{B.tag=k;B.unit=unit||'ya209.'+k};
 const {black,rub,wall,steel,zinc,alloy,bright,brass,add,sub,norm,madd,lerp,cross,X,Y,Z,M,box,rod,cap,stud,sweep,lathe,line,band,hose,casting,arc}=mechanicalTools209(B);
 const sides=[-1,1],down=[0,-1,0],aft=[0,0,-1],F=964.5,R=-1508.5,
   ivory=[.71,.714,.65],paint=[.449,.467,.455],dark=[.013,.018,.024],cast=[.196,.194,.178],
   head=[.32,.337,.338],oxide=[.213,.119,.078],red=[.516,.053,.019],block=[.339,.044,.018],
   yellow=[.924,.573,.042],orange=[.934,.216,.024],paper=[.528,.25,.064],cream=[.65,.492,.279],
   olive=[.316,.284,.151],copper=[.492,.214,.079],tin=[.352,.353,.329],blue=[.025,.12,.419];
 const fast=(p,v,r=5,k=bright)=>{cap(p,r*1.36,1.7,steel,9,v);cap(madd(p,v,1.7),r,4,k,6,v)};
 // B-series four. The head leans 45 degrees to the car's right. The
 // clutch is at the radiator end, the timing drive at the bulkhead end.
 const diag=Math.SQRT1_2,U=[diag,diag,0],V=[-diag,diag,0];
 const b=(u,v,z)=>madd(madd([42,482,z],U,u),V,v);
 const slab=(u,v,z,w,h,l,k)=>box(b(u,v,z),[w,h,l],k,[0,0,Math.PI/4]);
 const stations=[957,1056,1155,1254],ports=stations.map(z=>b(-96,258,z));
 const filter=[289,632,1446],dis=[-20,792,1244],A=[162,641,827],pulley=[42,482,813];
 const cold=[-291,550,1320],hot=[-291,550,1182],air='induction111',gas='flow111',header='header111';
 const primaries=ports.map(([x,y,z],i)=>[[x,y,z],[x-37,y-39,z],[-274,503,z],[-285,494,1048+i*40]]);
 const runners=stations.map(z=>[b(90,251,z),b(126,252,z),[-9,760,z],[49,763,z],[88,757,z],[155,727,z]]);
 const charge=[[-338,596,1355],[-345,677,1355],[-339,715,1355],[-315,748,1355],[-273,761,1355],
   [-64,761,1355],[19,761,1355],[75,752,1355],[125,740,1341],[144,730,1306],[144,730,1236]];
 const suction=[[289,665,1446],[224,665,1446],[87,665,1446],[-106,665,1446],[-204,657,1446],
   [-262,641,1446],[-291,603,1446],[-291,562,1434],[-291,550,1417],[-291,550,1378]];
 // One 51 mm outlet (FIA 652, p.16). Bring the right-hand downpipe
 // behind the CV joint, then run the tube in its own pressed channel.
 const pipe=[[-291,550,1166],[-291,550,1075],[-291,530,1002],[-286,496,941],[-276,446,881],
   [-250,349,823],[-224,267,783],[-201,207,725],[-171,193,681],[-100,188,572],
   [-58,187,476],[-48,187,324],[-48,187,157],[-48,187,-325],[-48,187,-735],
   [-81,187,-851],[-176,192,-968],[-248,243,-1080],[-272,391,-1195],[-275,457,-1304],
   [-275,474,-1438],[-275,474,-1580],[-278,429,-1680],[-287,335,-1798],[-294,244,-1895],[-294,233,-2015]];
 const tail=[[323,235,-2073],[421,235,-2073],[513,236,-2093],[561,236,-2133],[579,236,-2196],tips?tips[0].map((v,i)=>1000*v+(i===2?154:0)):[579,236,-2454.5]];
 // The pressed housings roll down at the outer edge. Use these same
 // sections for the raised seams so they follow the arch to the radiator.
 const wings=[[627,753,719],[760,783,730],[F,795,735],[1134,787,730],
   [1252,766,722],[1391,724,702],[1530,691,685],[1664,686,659]];
 if(!service){
   part('cylinder block');
   casting(37,1107,[[360,105,215,19,block],[395,132,231,29,block],[513,134,234,24,block]]);
   slab(0,110,1107,205,214,457,block);
   slab(0,206,1107,219,12,467,steel);
   part('cylinder head');
   slab(0,257,1107,214,92,470,head);
   slab(0,301,1107,219,14,486,alloy);
   part('cam cover');
   slab(0,314,1107,209,13,493,wall);
   slab(0,338,1107,197,42,485,alloy);
   lathe(b(0,320,853),Z,[[0,75,zinc],[17,88,alloy],[467,88,alloy],[487,76,head]],16);
   slab(0,402,1107,82,13,439,bright);
   slab(0,408,1107,71,4,424,alloy);
   cap(b(0,410,1267),39,17,bright,16,V);
   part('timing chest');
   slab(0,151,877,203,385,41,zinc);
   part('intake runners',air);
   for(const r of runners)line(r,22,wall,9);
   part('charge plenum',air);
   casting(165,1098,[[661,69,194,13,black],[704,83,198,19,wall],[767,83,198,19,dark],[779,80,194,15,rub]]);
   box([144,731,1284],[93,82,96],rub);
   part('exhaust manifold',header);
   for(const path of primaries)line(path,19,oxide,8);
   line([[-285,494,1048],[-285,494,1107],[-285,494,1168],[-291,513,1208]],34,cast,10);
   part('turbine',header);
   lathe(hot,Z,[[-20,39,cast],[-10,42,steel],[9,68,oxide],[35,76,oxide],[62,66,cast],[68,42,steel],[107,37,steel]],13);
   part('compressor',air);
   lathe(cold,Z,[[-44,49,zinc],[-39,76,head],[-12,86,alloy],[21,77,alloy],[43,52,zinc],[58,41,bright]],16);
   part('inlet pipe',air);line(suction,37,rub,10);
   part('boost crossover',air);line(charge,32,alloy,12);
   part('air filter',air);
   cap([289,524,1446],62,119,black,14);
   lathe(filter,Y,[[0,86,black],[9,92,orange],[20,87,orange],[112,77,paper],[124,81,orange],[132,81,orange],[133,71,black]],20);
   part('distributor');cap([-20,714,1244],38,66,steel,10);cap([-20,769,1244],44,43,red,14);
   part('alternator');cap(A,63,100,head,14,Z);
   part('clutch housing');
   lathe([42,482,1338],Z,[[0,137,head],[13,153,alloy],[30,150,steel],[108,147,rub],[122,138,wall],[135,103,zinc]],20);
   part('primary case');
   casting(42,1504,[[187,72,31,14,zinc],[222,97,41,16,alloy],[306,102,47,14,alloy],[505,113,46,19,zinc],[577,96,41,13,alloy],[610,53,36,11,head]]);
   part('four speed gearbox');
   casting(37,1202,[[181,84,256,12,zinc],[196,105,261,14,head],[321,111,264,8,alloy],[387,134,266,15,head],[401,135,267,15,alloy]]);
   part('final drive');
   lathe([-171,305,F],X,[[0,53,steel],[20,62,zinc],[78,94,head],[102,113,alloy],[241,113,alloy],[272,89,zinc],[322,62,zinc],[342,53,steel]],14);
   box([23,284,872],[185,157,106],zinc);
   part('selector');cap([32,316,871],34,116,alloy,10,aft);
   rod([32,316,755],[32,244,527],13,steel);
   part('radiator');
   box([0,536,1652],[740,406,43],black);
   box([0,751,1653],[759,43,53],dark);
   box([0,328,1653],[759,32,53],wall);
   cap([-119,516,1634],159,41,wall,22,aft);
   part('inner wings');
   box([0,561,630],[1380,19,544],paint);
   box([0,835,643],[1336,14,39],wall);
   for(const s of sides){
     box([s*407,490,1138],[14,390,1004],paint);
     cap([s*494,773,F],81,45,paint,14);
     const panels=wings.map(([z,h,w])=>{
       const rim=[[396,h-69],[w,h-69],[w,h-48],[w-66,h-16],[570,h],[424,h],[396,h-23]];
       if(s<0)rim.reverse();
       return rim.map(([x,y])=>M([s*x,y,z]))
     });
     B.begin('pressed wing',null,true,true);
     for(let i=1;i<panels.length;i++)for(let j=0;j<7;j++){
       const a=panels[i-1],b=panels[i],k=(j+1)%7;
       B.quad(a[j],a[k],b[k],b[j],paint)
     }
     for(let j=1;j<6;j++){
       const a=panels[0],b=panels.at(-1);
       B.tri(a[0],a[j+1],a[j],paint);B.tri(b[0],b[j],b[j+1],paint)
     }
     B.end()
   }
   part('battery');box([-296,666,781],[176,181,184],black);
   part('header tank');cap([330,634,1138],64,140,cream,12);
   part('servo');cap([327,721,678],82,83,olive,14,Z);
   box([327,790,809],[98,68,119],cream);
   part('front carrier');
   for(const s of sides){
     for(const [z,l] of [[1341,562],[771,219]])box([s*315,217,z],[62,65,l],dark);
     for(const dz of [123,-120])rod([s*315,224,F+dz],[s*398,446,F+dz],36,wall,8);
   }
   box([0,217,1618],[689,58,65],dark);
   part('rear mounts');
   for(const s of sides){
     box([s*522,233,R+493],[85,79,117],wall);
     box([s*499,375,R+382],[48,134,66],steel);
     cap([s*532,607,R-163],81,48,wall,12);
   }
   part('sump guard');
   box([0,156,1173],[611,10,855],zinc);
   box([0,204,1706],[622,10,238],zinc,[-.426,0,0]);
   part('floor rails');
   for(const s of sides)box([s*364,173,-159],[52,29,1748],wall);
   part('tank');
   casting(29,-2294,[[194,305,111,29,wall],[239,351,124,29,dark],[319,356,126,28,wall]]);
   part('centre silencer',gas);
   lathe([-48,187,-394],Z,[[0,32,steel],[23,60,head],[458,60,tin],[485,33,steel]],12);
   part('rear silencer',gas);
   lathe([-380,234,-2059],X,[[0,75,steel],[7,86,zinc],[716,86,tin],[723,75,steel]],14);
   const runs=[];
   for(const [k,path] of [pipe,tail].entries()){
     part(k?'tail bend':'single pipe',gas);line(path,27.5,tin,10);
     for(let j=1;j<path.length;j++){
       const segment=[M(path[j-1]),M(path[j])];segment.r=.0275;runs.push(segment)
     }
   }
   const ends=[M(tail.at(-1))];
   out.exhaust={ends,tips:ends.map(p=>p.slice()),runs,boxes:[[-.108,.012,.127,.247,.091,-.394],[-.38,.343,.148,.32,-1.973,-2.145]],
     branches:[[0,pipe.length-1,runs.length]],seq:runs.map(v=>[2,...v])};
   [B.tag,B.unit]=prev;
   return {x0:-.382,x1:.381,y0:.36,top:.852,z0:1.474,z1:.837,axis169:'z',ex:ports.map(M),inclination:45,
     clutch:[.042,.482,1.4],turbo:M(hot),gb:{x0:-.171,x1:.171,y0:.181,top:.401,z0:1.551,z1:.818,along:true}};
 }
// Finer castings and hardware are built once on inspection. Distinguish
 // the metal surfaces, the rolled cam-cover bead and the two end covers.
 part('cam cover');
 for(const u of sides){
   slab(u*85,356,1106,8,9,464,bright);
   slab(u*102,315,1106,6,8,477,bright);
   for(const z of [897,1021,1189,1315])fast(b(u*91,355,z),V);
 }
 for(const z of [880,1336])slab(0,382,z,119,12,10,zinc);
 for(const u of [-26,26])slab(u,411,1052,4,4,290,bright);
 lathe(b(0,410,1267),V,[[0,38,steel],[8,42,zinc],[15,41,bright],[19,36,alloy]],20);
 slab(0,432,1267,16,9,57,bright);
 // Raised displacement mark on the alloy lid, in the car's own lettering.
 const letters=['11100111011111','00100101000100','11100101000100','10000101000100','11110111000100'];
 for(const [j,row] of letters.entries())for(let i=0;i<row.length;i++)if(+row[i])slab(12-6*j,412,959+6*i,5.9,3,5.95,bright);
 part('cylinder block');
 for(const z of [912,1007,1105,1204,1301]){
   slab(102,107,z,11,180,9,block);slab(-101,112,z,10,178,8,block);
   cap(b(104,123,z),18,7,brass,10,U);
 }
 for(const u of sides)for(const z of stations)fast(b(u*106,226,z),[u*diag,u*diag,0],7);
 // The plug leads fan across the sloping cover into the shielded wells.
 part('distributor');
 cap(dis,46,22,red,14);
 cap([-20,814,1244],12,20,black,9);
 line([[-20,834,1244],[11,863,1174],[28,859,958],[40,830,785],[78,788,753]],5,black);
 cap([78,705,753],25,91,steel,12);cap([78,794,753],21,18,red,10);
 for(const [i,z] of stations.entries()){
   const t=i*1.571+.36,x=-20+30*Math.cos(t),q=1244+30*Math.sin(t),crossing=1062+i*19;
   const plug=b(-95,263,z);
   part('spark plug');
   cap(plug,11,55,ivory,7,[-diag,-diag,0]);cap(add(plug,[-26,-26,0]),14,34,rub,8,[-diag,-diag,0]);
   part('plug lead');
   cap([x,811,q],10,18,black,9);
   line([[x,828,q],[x-27,846+i*4,q-38],[-117,855+i*3,crossing+42],
     b(62,416,crossing),b(0,421,crossing),b(-72,396,crossing-5),b(-108,361,z+19),b(-142,318,z),add(plug,[-42,-42,0])],4.5,yellow,7);
 }
 slab(71,405,1092,10,13,91,dark);
 part('charge plenum',air);
 box([165,781,1098],[141,7,376],dark);
 for(const s of sides)for(const z of [931,1006,1102,1198,1264])stud([165+s*63,785,z],5,brass);
 cap([218,781,1206],19,29,steel,12);
 hose([[218,807,1206],[247,806,1206],[255,802,1182],[258,771,1118],[261,736,1049],[223,720,1038]],12);
 hose([[167,779,938],[127,804,912],[32,843,922],b(40,398,905)],9);
 for(const [i,r] of runners.entries()){
   const z=stations[i];
   part('rubber sleeve',air);
   band(r[2],r[3],.55,37,26,red,12);
   for(const k of [.31,.81])band(r[2],r[3],k,5,27,bright,12);
   part('injector');
   const o=[64,775,z];
   lathe(o,Y,[[0,12,wall],[9,12,zinc],[14,8,brass],[27,8,brass],[29,4,steel]],6);
   const x=202+12*i,l=978+44*i;
   line([[64,804,z],[62,827,z-12],[84,837+5*i,z-32],[x-40,841+5*i,l-25],[x,824,l],[x,785,l]],3.5,black,6);
   cap([x,780,l],7,17,brass,6);
 }
 // Turbo volutes, wastegate and insulated hot side. The induction pipe
 // from the exposed pleated filter passes underneath the charge crossover.
 part('compressor',air);
 arc(cold,X,Y,62,25,alloy,24);
 for(let i=0;i<8;i++){
   const t=i*.785398;
   fast([-291+66*Math.cos(t),550+66*Math.sin(t),1347],Z,5,zinc);
 }
 part('turbine',header);arc([-291,550,1219],X,Y,49,24,oxide,20);
 for(const q of [1180,1246])cap([-291,550,q],55,7,cast,12,Z);
 part('wastegate');
 lathe([-343,485,1170],Z,[[0,19,brass],[9,34,olive],[34,39,brass],[40,41,zinc],[45,35,brass],[54,18,brass]],12);
 rod([-343,485,1178],[-343,485,1137],5,tin);
 rod([-343,485,1137],[-288,519,1158],8,steel);
 hose([[-343,489,1219],[-379,492,1256],[-386,554,1320],[-382,627,1355],[-346,676,1355]],5);
 hose([[-291,597,1268],[-348,603,1273],[-359,516,1144],[-327,405,1077],[-97,381,1084]],8,brass);
 for(const z of stations){
   part('heat shield',header);box([-292,549,z],[121,6,86],tin,[0,0,-.34]);
 }
 part('hose clips',air);
 for(const [ps,j] of [[charge,4],[suction,2]]){
   const a=ps[j],b=ps[j+1],r=ps===charge?35:40;
   for(const u of [.14,.85]){
     band(a,b,u,38,r,rub,14);band(a,b,u,10,r+2,bright,14);
     box(add(lerp(a,b,u),[0,r,0]),[10,9,17],zinc)
   }
 }
 for(let i=0;i<5;i++)band(charge[5],charge[6],.15+i*.16,4,33,zinc,14);
 part('filter pleats',air);
 for(let i=0;i<44;i++){
   const a=i*Math.PI/22,x=Math.cos(a),z=Math.sin(a);
   rod([289+x*88,651,1446+z*88],[289+x*78,744,1446+z*78],3.6,copper,4,false)
 }
 cap([289,762,1446],70,4,black,28);cap([289,765,1446],12,3,steel,10);
 part('auxiliary drive');
 for(const [p,r] of [[pulley,66],[A,32]]){
   lathe(p,aft,[[0,r,wall],[7,r+3,zinc],[10,r,steel],[22,r,black],[25,r+2,zinc],[28,r,steel],[32,19,head],[39,10,brass]],14);
   for(let j=0;j<6;j++){
     const t=j*Math.PI/3;fast([p[0]+r*.67*Math.cos(t),p[1]+r*.67*Math.sin(t),p[2]-28],aft,4)
   }
 }
 for(const s of sides){
   line([[42+s*54,482-s*39,797],[162+s*27,641-s*19,809]],7,rub,6);
   cap([162,641,827+s*45+50],66,7,alloy,14,Z);
 }
 for(let i=0;i<14;i++){
   const t=i*Math.PI/7;
   rod([162+63*Math.cos(t),641+63*Math.sin(t),851],[162+63*Math.cos(t),641+63*Math.sin(t),897],6,zinc,5);
 }
 // Bolted end cover, mounting lug and ribbed four-speed transaxle case.
 part('clutch housing');
 for(const z of [1378,1426])cap([42,482,z],149,7,wall,22,Z);
 for(let j=0;j<12;j++){
   const t=j*Math.PI/6;
   fast([42+140*Math.cos(t),482+140*Math.sin(t),1368],Z,7);
 }
 part('primary case');
 for(const [h,r] of [[478,109],[283,84]]){
   cap([42,h,1541],r,14,alloy,18,Z);cap([42,h,1553],r-14,4,head,18,Z);
   for(let j=0;j<8;j++){
     const t=j*Math.PI/4;
     fast([42+(r-9)*Math.cos(t),h+(r-9)*Math.sin(t),1555],Z,6);
   }
 }
 box([42,343,1582],[88,48,71],zinc);cap([42,369,1582],21,17,wall,12);
 part('four speed gearbox');
 for(let j=-3;j<=3;j++)box([37+j*24,182,1203],[5,9,459],alloy);
 box([37,179,1178],[131,8,143],tin);fast([37,175,1126],down,12,brass);
 for(const s of sides){
   const x=37+s*109;
   for(let j=0;j<6;j++)box([x,215+j*23,1125],[8,6,283],head);
   for(const z of [1071,1129,1194,1256])box([x,274,z],[16,142,6],zinc);
   for(const z of [1307,1376,1448])box([x,304,z],[23,167,9],alloy);
   for(const y of [249,335])box([x,y,1378],[20,7,169],alloy);
   box([x+s*7,273,1162],[12,111,127],tin);
   for(const z of [1110,1214])for(const y of [231,315])fast([x+s*13,y,z],[s,0,0],6);
   part('final drive');
   for(let j=0;j<8;j++){
     const a=j*Math.PI/4;
     fast([s*126,305+62*Math.cos(a),F+62*Math.sin(a)],[s,0,0],6);
   }
   cap([s*125,305,F],67,14,zinc,14,[s,0,0]);
   cap([s*156,305,F],56,15,steel,12,[s,0,0]);
   part('four speed gearbox');
 }
 part('selector');cap([32,316,747],44,43,rub,12,Z);
 for(let j=0;j<5;j++)cap([32,316,748+8*j],47,3,wall,12,Z);
// Competition bay with pale wheel housings and a black radiator bridge.
 part('inner wings');
 for(const s of sides){
   for(const l of [F-142,F+135])box([s*414,556,l],[19,361,31],ivory);
   for(const y of [372,731])box([s*395,y,1104],[15,16,623],ivory);
   cap([s*494,816,F],57,8,ivory,16);
   cap([s*494,824,F],26,6,steel,14);
   fast([s*494,830,F],Y,10,alloy);
   for(let i=0;i<3;i++)stud([s*494+46*Math.cos(i*2.094),825,F+46*Math.sin(i*2.094)],6);
   for(const x of [432,561])line(wings.map(([z,h])=>[s*x,h-1,z]),6,ivory);
   for(const [z,h] of wings.slice(1,-1))stud([s*546,h,z],5,alloy);
   for(const x of [465,520])line(wings.slice(3).map(([z,h])=>[s*x,h-1,z]),8,paint);
   box([s*403,718,960],[14,90,513],paint);
   box([s*407,689,1300],[14,32,225],paint);
 }
 part('radiator');
 for(let j=-20;j<=20;j++)box([j*17,532,1629],[4,382,5],wall);
 for(const s of sides){
   box([s*376,546,1652],[18,421,68],dark);
   for(const z of [1632,1675])box([0,771,z],[743,9,5],steel);
   for(let j=0;j<4;j++)stud([s*(44+83*j),774,1653],6,zinc);
   box([s*274,773,1653],[34,7,79],wall);
 }
 cap([-312,773,1652],28,11,steel,14);cap([-312,783,1652],26,4,bright,12);
 arc([-119,516,1590],X,Y,150,8,black,30);
 for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   box([-119+89*Math.sin(a),516+89*Math.cos(a),1582],[54,112,9],wall,[0,.24,-a]);
 }
 cap([-119,516,1610],46,55,black,14,aft);
 part('water pipes');
 hose([[24,699,1317],[11,693,1414],[-26,691,1503],[-93,687,1540],[-191,698,1550],[-225,711,1628]],21);
 hose([[311,350,1632],[310,334,1530],[243,339,1344],[216,411,1179],[143,497,1060]],19);
 part('header tank');
 cap([330,702,1138],67,7,ivory,16);cap([330,771,1138],52,9,ivory,16);
 cap([330,777,1138],26,17,brass,12);
 box([330,795,1138],[72,8,23],tin);
 hose([[330,740,1193],[367,727,1239],[363,703,1387],[342,708,1496],[342,714,1635]],9);
 part('servo');
 cap([327,721,749],83,7,brass,24,Z);
 cap([327,721,752],29,139,alloy,10,Z);
 cap([327,820,815],29,16,rub,12);
 for(const s of sides)line([[327+s*16,721,851],[327+s*23,683,883],[391,605,868],[391,412,841]],4,copper);
 hose([[265,749,720],[223,797,751],[98,798,814],[98,742,908]],10);
 part('battery');
 box([-296,758,781],[184,16,187],dark);box([-297,768,781],[176,6,21],steel);
 for(const s of sides){
   const x=-296+s*63;
   cap([x,762,837],12,11,alloy,8);
   hose([[x,775,837],[x,792,863],[x+s*13,764,885],[x+s*16,691,892],[x+s*16,563,871]],7,s>0?yellow:blue);
 }
 part('sump guard');
 for(const s of sides){
   box([s*298,183,1170],[11,62,857],alloy);
   for(const z of [808,1197,1532])fast([s*259,151,z],down,10,steel);
 }
 for(let i=-3;i<=3;i++)box([i*68,149,1144],[25,5,494],steel);
 for(let i=-2;i<=2;i++)box([i*82,199,1708],[29,7,136],steel,[-.426,0,0]);
 part('underfloor');
 for(const s of sides){
   for(let i=0;i<7;i++)box([s*496,171,543-219*i],[183,14,22],wall);
   for(const x of [204,257])box([s*x,173,-168],[19,11,1537],wall);
   for(const z of [497,-937])box([s*577,190,z],[161,38,89],wall);
   for(const z of [1533,1092,766,404,-214,-848])fast([s*(z>700?315:364),z>700?184:158,z],down,9,zinc);
   box([s*147,193,-2294],[24,11,268],steel);
 }
 for(let i=0;i<3;i++){
   const x=299+13*i;
   line([[x,446,796],[x,249,638],[x,167,554],[x,166,-950],[x,349,-1157],[x,437,-1408],[x,431,-1617],[x,324,-1865],[x,291,-2133]],4,i===1?copper:tin);
 }
 for(const z of [422,21,-359,-776])box([312,161,z],[56,9,18],zinc);
 part('pipe clamps',gas);
 for(const z of [102,-408,-736]){
   cap([-48,187,z],31,13,zinc,12,Z);fast([-48,156,z+7],down,5,steel);
 }
 for(const z of [-286,-17])cap([-48,187,z],62,16,steel,12,Z);
 for(const s of sides){
   cap([s*252,234,-2059],88,23,steel,14,X);
   box([s*252+11,293,-1965],[22,72,11],wall);
   cap([s>0?333:-376,234,-2059],87,7,zinc,14,X);
 }
[B.tag,B.unit]=prev;
}
