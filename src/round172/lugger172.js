// Refine only bends along shared glass edges. Evaluate a cubic Hermite
// midpoint with tangents scaled by chord length, in either metres or mm.
// The paint, pane, rubber and metal bead all use the same curve.
function luFair171(path,scale,join){
 const unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
 const result=[];
 for(let i=0;i<path.length;i++){
   const [p,n]=path[i];result.push(path[i]);
   if(i===0||i>=path.length-2)continue;
   const [q,m]=path[i+1],d=ckSub(q,p),len=Math.hypot(...d);
   const a=unit(ckSub(p,path[i-1][0])),b=unit(d),c=unit(ckSub(path[i+2][0],q));
   const t=unit(a.map((x,j)=>x+b[j])),u=unit(b.map((x,j)=>x+c[j]));
   const offset=t.map((x,j)=>len*(x-u[j])/8),rise=Math.hypot(...offset);
   if(rise<1.05*scale)continue;
   const v=p.map((x,j)=>(x+q[j])*.5+offset[j]*Math.min(1,scale*3.2/rise));
   if(join)join(p,q,v);
   else result.push([v,unit(n.map((x,j)=>x+m[j]))]);
 }
 return result;
}
// Build 172. Lugger 18, 1973 wide-wing Group 4 Berlinette.
// Sections in millimetres, u measured aft of the front axle. The
// homologation envelope and wheel centres are independent of the trim.
function luStyle170(L){
 const gauges=[[65,-72,53,1,2],[-63,-72,53,14,3],[-169,-49,28,9,7],[-239,-49,28,10,8],[-309,-49,28,11,9],[-378,-49,28,3,10]]
 .map(([x,y,r,dial,bone])=>({x:x/1000,y:y/1000,r:r/1000,dial,bone,z:.012}));
 return {name:'Lugger 18',lug170:true,lug171:true,lug172:true,layout:'Two-seat coupe, rear-mounted four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.26,.265],len:.432,park:-.074,t:.15},frame:'black',flare:'round',rim:['spokes',6,'#c1c5c7'],rimIn:13,
   livery:{base:'#1368b6',band:'#f5f5f0',pin:'#122235',hood:'#1368b6',roof:'#1368b6'},
   cockpit:{...G4_COCKPIT(),gauges,seatZ:rz(L,1.299),flatFloor:true,halda:true,speedo:200},
   aero:[],mudflaps:false,exhaust:{x:.418,y:.248,r:.036,tip:.22}
 };
}
// Station spacing follows the wing shoulders, the ends of the vents
// and the corners of the windows. The lip clears the swept tyre.
const luArc170=[[-374,228],[-365,362],[-345,462],[-318,529],[-268,590],[-201,647],[-108,690],[0,699],[108,690],[201,647],[268,590],[318,529],[345,462],[365,362],[382,213]]
 .map(([x,y])=>[x,Math.max(y,Math.abs(x)<318?Math.round(383+Math.sqrt(320**2-x*x)):0)]);
const luPath170=[[-752,0],[-650,0],[-560,0],[-518,0],[-473,0],[-409,0],...luArc170,
 [425,0],[486,0],[542,0],[624,0],[711,0],[835,0],[922,0],[974,0],[1035,0],[1140,0],[1320,0],[1460,0],[1505,0],[1590,0],[1680,0],
 ...luArc170.map(([v,h])=>[2100+v,h]),[2515,0],[2595,0],[2690,0],[2800,0],[2885,0],[2954,0]];
const luWidth170=[[-752,633],[-650,697],[-560,731],[-409,774],[-268,793],[-108,807],[0,811],[108,807],[201,798],[345,762],[425,743],[711,742],[1320,740],[1505,748],[1680,762],[1832,794],[1992,819],[2100,825],[2301,812],[2482,790],[2595,774],[2800,740],[2954,692]];
const luCrown170=[[-752,426],[-650,538],[-560,600],[-473,632],[-345,679],[-201,711],[0,735],[201,738],[425,738],[922,739],[1505,738],[1726,741],[1899,749],[2100,752],[2301,743],[2482,711],[2595,693],[2800,656],[2885,638],[2954,602]];
const luHood170=[[-752,436],[-650,533],[-560,591],[-473,633],[-345,665],[-201,691],[0,723],[201,750],[425,778],[486,781]];
const luDeck170=[[2418,828],[2482,816],[2515,805],[2595,781],[2690,750],[2800,708],[2885,671],[2954,622]];
const luRoof170=[[486,780],[542,809],[624,854],[711,903],[835,978],[922,1031],[974,1067],[1035,1097],[1140,1119],[1320,1130],[1460,1128],[1505,1126],[1590,1119],[1680,1108],[1726,1094],[1735,1089],[1755,1078],[1782,1060],[1832,1032],[1899,1001],[1992,964],[2100,926],[2208,890],[2301,861],[2368,843],[2418,828]];
// A110 Berlinette. Half sections from side and plan, in the shell frame.
// Door sill, door/quarter light head, rain channel, glass tangent, centre u.
// The station ID indexes the lower wing, not a vertical slice of the glass.
// In particular the backlight turns forward well inboard of the rear deck.
const luSections171={
 486:[[654,761,488],[644,765,515],[633,770,530],[598,772,526],383],
 542:[[671,756,669],[666,769,650],[643,780,601],[612,787,564],439],
 624:[[673,754,694],[650,808,681],[631,830,647],[611,825,632],520],
 711:[[674,752,738],[620,883,754],[606,894,723],[589,883,708],612],
 835:[[675,750,808],[584,966,852],[570,973,829],[551,967,817],739],
 922:[[675,749,889],[573,989,883],[556,1006,873],[532,1003,866],828],
 974:[[675,749,999],[564,1007,918],[546,1028,918],[506,1032,897],900],
 1035:[[675,749,1050],[561,1019,958],[541,1047,966],[497,1056,982],986],
 1140:[[675,749,1140],[557,1026,1033],[536,1069,1041],[490,1085,1060],1111],
 1320:[[675,750,1320],[556,1028,1275],[536,1077,1276],[488,1096,1282],1320],
 1460:[[675,751,1460],[557,1024,1488],[536,1073,1487],[489,1093,1484],1460],
 1505:[[675,752,1505],[558,1021,1578],[536,1067,1571],[490,1088,1556],1505],
 1590:[[675,753,1534],[558,1019,1605],[536,1063,1605],[491,1081,1600],1590],
 1680:[[674,755,1605],[560,1013,1651],[537,1056,1655],[493,1067,1661],1680],
 1726:[[673,757,1650],[565,1004,1693],[540,1046,1698],[495,1049,1714],1726],
 1735:[[672,758,1697],[571,991,1729],[545,1028,1734],[496,1042,1754],1745],
 1755:[[671,759,1745],[579,973,1760],[551,1015,1770],[480,1026,1815],1771],
 1782:[[670,760,1790],[590,950,1793],[559,998,1806],[506,1004,1852],1810],
 1832:[[669,762,1840],[605,920,1831],[573,971,1856],[529,974,1899],1882],
 1899:[[665,767,1877],[625,881,1880],[591,933,1924],[550,936,1961],1967],
 1992:[[653,795,1928],[650,810,1930],[611,887,2017],[570,888,2048],2069],
 2100:[[661,781,2091],[640,805,2097],[626,842,2101],[583,845,2130],2182],
 2208:[[652,780,2203],[629,794,2206],[611,807,2209],[589,818,2209],2291],
 2301:[[632,784,2300],[610,794,2299],[599,797,2295],[586,802,2281],2376],
 2368:[[621,778,2368],[600,790,2368],[581,794,2363],[577,795,2346],2431],
 2418:[[611,770,2418],[585,784,2418],[573,788,2412],[558,791,2397],2470]
};
// Corner knots from cowl to A post, A post to roof, roof to C post,
// and C post onto the engine shelf. The intermediate knots share the
// crown of the glass but turn earlier so neither seal has a square end.
const luCorners171={
 486:[[572,768,491],[519,767,456],[436,770,428],[315,775,405],[165,779,389]],
 974:[[472,1048,910],[424,1056,912],[357,1061,909],[254,1065,905],[133,1067,901]],
 1755:[[445,1046,1787],[405,1057,1775],[337,1066,1771],[242,1073,1770],[122,1077,1771]],
 2418:[[529,798,2431],[486,806,2450],[388,816,2460],[280,823,2466],[145,827,2469]]
};
function luCanopy171(pts,u){
 const [foot,head,rail,edge,mid]=luSections171[u],h=xeLine165(u,luRoof170);
 const pane=u<=974||u>=1755,tail=u>=1755;
 const q=pane?.32:.46;
 const bead=edge.map((x,j)=>x+(rail[j]-x)*q+(j===0?1:j===1?(pane?1:5):0));
 pts.push(foot,head,rail,bead,edge);
 if(luCorners171[u])pts.push(...luCorners171[u]);
 else for(const r of [.955,.864,.72,.52,.27]){
   // A broad shallow central crown and a tighter radius at the returns.
   const k=r*r,returnY=k*(.42+.58*k),returnU=k*(.59+.41*k);
   pts.push([edge[0]*r,h+(edge[1]-h)*returnY,mid+(edge[2]-mid)*(tail?returnU*k:returnU)]);
 }
 pts.push([0,h,mid]);
}

function luHull170({body:B,glass:G,C,a,hoodP:H,rearP:R,doors,D}){
 const p=(x,y,u)=>[x*.001,y*.001,a-u*.001],f=xeLine165,m=xeMix165;
 Object.assign(H,{hinge:{p:p(0,761,365),a:[-1,0,0]},latch:p(0,536,-628),stay:1.06,max:1.41,z0:a-.365,zEnd:a+.65});
 Object.assign(R,{id:'boot',kind:'engine cover',hatch:false,hinge:{p:p(0,813,2482),a:[1,0,0]},latch:p(0,658,2898),stay:1.24,max:1.53,z0:a-2.482,zEnd:a-2.954});
 for(const d of doors)Object.assign(d,{zF:a-.486,zR:a-1.505,hinge:{p:p(714*d.sd,476,498),a:[0,-d.sd,0]},latch:p(737*d.sd,575,1484)});
 const rows=D.luRows=luPath170.map(([u,arch])=>{
  const w=f(u,luWidth170),c=Math.max(f(u,luCrown170),arch+53);
  const floor=f(u,[[-752,212],[-473,163],[0,150],[2208,150],[2515,199],[2800,228],[2954,298]]);
  // The return is deeper than the outer lip. At lock, a front tyre
  // sweeps diagonally across the mouth and towards the inner wall.
  const v=Math.abs(u<425?u:u-2100),steering=u<425;
  const crown=(r)=>v<r?Math.ceil(417+Math.sqrt(r*r-v*v)):0;
  const tunnel=arch?Math.max(arch+6,crown(steering?326:318)):0;
  const low=(arch?Math.max(arch-Math.max(0,1-v/345)*30,steering?crown(300):0):0)||f(u,[[-752,260],[-409,224],[425,181],[1680,181],[2515,210],[2885,279],[2954,323]]);
  const inset=f(u,[[-752,384],[-409,372],[382,372],[486,570],[1590,570],[1726,524],[2482,524],[2954,425]]);
  const lip=arch?w:w-54,bl=arch?Math.min(22,.34*(c-low)):19;
  const waist=Math.max(tunnel+6,low+bl+8,Math.min(c-50,f(u,[[-752,353],[-409,445],[425,521],[1680,534],[2690,526],[2954,498]])));
  const shoulder=arch?Math.max(waist+2,m(waist,c,.61)):m(waist,c,.67);
  const x9=f(u,[[-752,550],[-560,574],[0,625],[425,680],[1320,673],[1590,688],[2100,678],[2595,655],[2954,607]]);
  const pts=[[0,floor],[inset,floor+2],[inset+6,arch?tunnel-3:low+3],[arch?lip-10:lip-23,arch?tunnel:u===-752?low-3:low+2],[lip,low],[arch?w:w-19,low+bl],
   [arch?w-3:w-10,arch?Math.max(tunnel+3,low+bl+5):low+58],[arch?w-17:w,waist],[arch?w-43:w-17,shoulder],[x9,c]].map(([x,y])=>[x,y,u]);
  if(u>=425&&u<=1680){
    pts[5]=[w-47,226,u];pts[6]=[w-21,248,u];pts[8]=[w-14,683,u];
    if(u===1505||u===1590){pts[5][2]-=152;pts[6][2]-=137;pts[7][2]-=10;}
    if(u===1460){pts[5][2]-=142;pts[6][2]-=132;}
    if(u===1320){pts[5][2]-=77;pts[6][2]-=68}
    if(u===486){pts[5][2]+=31;pts[6][2]+=23;}
  }
  const rad=[1,.87,.73,.54,.32,.088,0];
  if(u<486||u>2418){
   const fore=u<486,h=f(u,fore?luHood170:luDeck170);
   const edge=f(u,fore?[[-752,417],[-650,365],[-560,392],[-201,436],[201,479],[425,497]]:[[2418,511],[2595,510],[2885,501],[2954,490]]);
   const barrel=fore?f(u,[[-752,431],[-650,516],[-560,582],[-409,655],[-201,697],[0,728],[425,764]]):h-30;
   const rise=fore?Math.max(barrel,arch+47):Math.max(h-26,arch+38);
   const warp=fore?f(u,[[-752,85],[-473,0],[0,0],[425,-85]]):f(u,[[2418,0],[2595,0],[2954,-39]]);
   const corner=fore?Math.max(c-6,arch+47):Math.max(c+13,arch+30);
   pts.push([x9-45,corner,u],[x9-83,m(corner,rise,.34),u],[edge+24,rise+8,u],[edge+7,rise+2,u]);
   for(const r of rad){
     const ridge=fore?f(u,[[-752,20],[-560,23],[0,14],[425,1]])*Math.max(0,1-r*11.37):0;
     pts.push([edge*r,Math.max(m(h,rise,r**3)+ridge,fore&&r>=.87?tunnel+9:0),u+Math.min(0,warp)*(1-r*r)]);
   }
   // The last two arch sections pass under the curved backlight.
   // Redistribute only the deck points between it and the lid hinge.
   if(u===2445||u===2465){
     const step=u===2445?1:2;
     pts[13][2]+=step===1?11:5;
     for(const v of pts.slice(14)){
       const q=1-(v[0]/511)**6;
       v[2]+=(step===1?11+18*q:5+8*q);
       v[1]+=q*(step===1?3:2);
     }
   }
   if(u>2418){
     const q=f(u,[[2418,0],[2515,1],[2690,.76],[2954,0]]);
     pts[9][1]+=q*21;pts[10][1]+=q*17;
     pts[11][1]+=q*9;pts[13][1]+=q*6;
   }
   if(u< -473||u>2690){
     for(const q of pts)q[2]+=warp*(q[0]/w)**2;
     if(u===2954)for(let j=0;j<9;j++){
       const q=pts[j];q[2]-=Math.max(0,462-q[1])*.29;
     }
     if(u===-752)for(const q of pts)q[2]+=Math.max(0,(328-q[1])*.43);
   }
  }else{
   luCanopy171(pts,u);
  }
  // Group 4 sections. The paired lamp crowns drop towards the valley
  // alongside the bonnet, and rise out of the rounded chin below.
  if(u<=-409){
   const t=(a,b,d,e,g,h)=>f(u,[[-752,a],[-650,b],[-560,d],[-473,e],[-409,g],[-374,h]]);
   const shape=[[0,t(192,182,168,162,160,157)],[345,t(201,186,174,170,166,164)],
    [441,t(205,190,179,174,173,171)],[w-134,t(219,202,197,191,185,177)],
    [w-83,t(242,223,221,224,235,243)],[w-43,t(279,260,260,256,255,254)],
    [w-13,t(332,322,326,330,324,317)],[w,t(363,399,423,443,458,475)],
    [w-t(10,9,16,25,33,36),t(382,472,556,601,625,648)],
    [t(558,568,569,568,564,568),t(387,535,608,651,681,690)],
    [t(481,502,503,510,510,522),t(396,529,605,643,673,688)]];
   for(let j=0;j<shape.length;j++){
     const [x,y]=shape[j],roll=Math.max(0,(325-y)/125);
     const end=t(85,54,29,0,0,0)*(x/w)**2;
     pts[j]=[x,y,u+end+t(87,52,25,7,0,0)*roll];
   }
   if(u===-752){pts[13][1]=405;pts[14][1]=409;pts[0][2]=-668}
   if(u===-560||u===-518||u===-473){
     // Turn the bonnet seam inward at each of the forward corners.
     const d=u===-560?49:u===-518?11:0;
     pts[13][0]-=d;pts[14][0]-=d;
     for(let j=13;j<=20;j++){
      const q=Math.min(1,pts[j][0]/343);
      pts[j][2]+=d*.39*q**5;
      if(j>14)pts[j][0]-=d*q;
     }
   }
  }
  if(arch){
   // Fold the outer edge back around the tyre. The inboard tunnel
   // stays above the swept tyre at full bump, independently of the lip.
   const q=Math.max(0,1-(v/385)**2),F=u<425;
   const drop=F?f(v,[[0,10],[108,6],[201,0]]):Math.min(56*q,Math.max(0,low-315));
   const hem=F?f(u,[[-374,254],[-345,208],[345,208],[382,193]]):f(u,[[1726,197],[1755,208],[2445,208],[2482,269]]);
   const foot=v>=374?hem:low-drop;
   const cheek=f(u,F?[[-374,689],[-268,716],[-108,747],[0,758],[201,751],[382,736]]:
    [[1726,739],[1832,758],[1992,778],[2100,781],[2301,776],[2418,758],[2482,746]]);
   const top=Math.max(cheek,waist+16);
   const knee=Math.max(F?f(u,[[-374,471],[-345,496],[0,529]]):0,tunnel+7,foot+32,Math.min(waist,top-19));
   pts[3]=[w-(F?7:19),Math.max(foot+3,tunnel),u];
   pts[4]=[w-(F?0:4),foot,u];
   pts[5]=[w,foot+13,u];
   pts[6]=[w-2,Math.max(tunnel+4,foot+.65*(knee-foot)),u];
   pts[7]=[w-8-(F?8:5)*q,knee,u];
   pts[8]=[w-29-18*q,Math.max(F?f(u,[[-374,634],[-345,645],[-268,672],[0,702],[382,681]]):0,knee+.71*(top-knee)),u];
   pts[9]=[F?f(u,[[-374,595],[0,626],[201,648],[382,673]]):x9,F?top:c,u];
   if(F){
    pts[10]=[pts[9][0]-53,Math.max(arch+42,top-6),u];
    pts[13][1]=Math.max(pts[13][1],tunnel+14);
    pts[14][1]=Math.max(pts[14][1],tunnel+13);
   }
  }
  if(u>=425&&u<=1680){
   // A slim convex flank rolls under the door. Retain the shut line,
   // hinges and centre crease while softening the lower sill return.
   pts[3][0]=w-111;pts[4][0]=w-83;pts[5][0]=w-52;pts[6][0]=w-24;
   pts[8][0]=w-17;pts[8][1]=679;
  }
  if(u>=2482){
   // The rear haunch blends into the raised vents and then rolls
   // down into a pinched tail, with the lower corners tucked in.
   const k=(a,b,c,d,e,g)=>f(u,[[2482,a],[2595,b],[2690,c],[2800,d],[2885,e],[2954,g]]);
   const cap=k(749,727,702,671,640,601);
   const roll=k(0,0,0,18,36,59);
   if(!arch){
    const foot=k(265,268,272,282,295,319);
    const base=k(531,525,519,509,492,472);
    for(const [j,x,y] of [[3,w-156,foot-6],[4,w-95,foot],[5,w-52,foot+20],[6,w-13,foot+76],[7,w,base],[8,w-12,base+.63*(cap-base)]]){
      pts[j]=[x,y,u-roll*(x/w)**2-Math.max(0,449-y)*k(0,.02,.05,.11,.2,.43)];
    }
    for(let j=0;j<3;j++)pts[j][2]=u-roll*(pts[j][0]/w)**2-Math.max(0,449-pts[j][1])*k(0,.02,.05,.11,.2,.43);
   }
   const x=k(686,682,669,651,635,608);
   pts[9]=[x,cap,u-roll*(x/w)**2];
   pts[10]=[x-58,cap+k(8,13,10,6,3,0),u-roll*((x-58)/w)**2];
   pts[13][1]=pts[14][1]+4;
   if(u===2954){
     pts[9]=[608,580,2902];pts[10]=[550,589,2924];pts[13]=[497,596,2933];pts[14][1]=601;
   }
  }
  return {u,pts};
 });
 // Add radius at the end of the quarter light without splitting
 // the wing below it or spending more triangles across the roof.
 const qi=rows.findIndex(r=>r.u===1992);
 const quarter=rows[qi-1].pts.slice();
 quarter[10]=[662,774,1911];quarter[11]=[642,840,1916];
 rows.splice(qi,0,{u:1950,pts:quarter});
 B.begin('shell',null,true,true);G.begin('glass',null,false,true);
 const split=new Map();
 function join(x,y,m){
   // The last 130 mm of the backlight meet a narrow deck flange.
   // Keep its existing knots and let the rubber round the tight return.
   if(a-Math.max(x[2],y[2])>2.34)return;
   for(const [p,q] of [[x,y],[y,x]]){
     if(!split.has(p))split.set(p,new Map());
     split.get(p).set(q,m);
   }
 }
 function facet(s,k,a,b,c){
   const ab=split.get(a)?.get(b),bc=split.get(b)?.get(c),ca=split.get(c)?.get(a);
   if(ab){facet(s,k,a,ab,c);facet(s,k,ab,b,c)}
   else if(bc){facet(s,k,b,bc,a);facet(s,k,bc,c,a)}
   else if(ca){facet(s,k,c,ca,b);facet(s,k,ca,a,b)}
   else s.tri(a,b,c,k);
 }
 function face(s,v,k,n){
  v=v.filter((x,i)=>v.indexOf(x)===i);if(v.length<3)return;
  const start=s.pn.length;
  facet(s,k,v[0],v[1],v[2]);if(v.length===4)facet(s,k,v[0],v[2],v[3]);
  s.pn.fill(n,start);
 }
 for(const sd of [1,-1]){
   const rings=rows.map(({u,pts})=>{
    const r=pts.map(([x,h,z])=>p(sd*x,h,z));
    if(u<486||u>2418){r[11]=r[10];r[12]=r[13];r[16]=r[15];r[18]=r[17];if(u>2418)r[19]=r[20];}
    if(u>1035&&u<1680){r[16]=r[15];r[18]=r[17];r[19]=r[20]}
    return r;
   });
   for(let j=0;j<rings[qi].length;j++)if(j!==10&&j!==11)rings[qi][j]=rings[qi-1][j];
   const refine=pts=>luFair171(pts.map(v=>[v]),.001,join);
   const set=(lo,hi)=>rings.filter((r,i)=>rows[i].u>=lo&&rows[i].u<=hi);
   for(const group of [set(486,974),set(1755,2418).filter(r=>r!==rings[qi])]){
     refine([...group[0].slice(15).reverse(),...group.map(r=>r[14]),...group.at(-1).slice(15)]);
   }
   const fixed=set(1590,1992),doorGlass=set(542,1505);
   refine([...fixed.map(r=>r[10]),...fixed.slice().reverse().map(r=>r[11])]);
   refine([...doorGlass.slice().reverse().map(r=>r[10]),...doorGlass.map(r=>r[11])]);
   // The outer lamps sit inside closed, swept wells. Stitch the aperture
   // directly to the wing using the perimeter of the omitted shell patch.
   {
     const group=rings.filter((_,i)=>rows[i].u<=-409),last=group.at(-1);
     const outer=[...group.map(r=>r[8]),last[9],last[10],...group.slice().reverse().map(r=>r[13]),group[0][10],group[0][9]];
     const angle=q=>Math.atan2((q[1]+a-q[2]+.028)/.228,(Math.abs(q[0])-.554)/.11);
     const turn=Math.PI*2,N=24,step=turn/N;
     function well(j,k){
       const c=Math.cos(j*step),s=Math.sin(j*step);
       const x=554+(k===0?108:103)*c-8*s;
       if(k===2)return p(sd*(554+95*c),542+94*s,-528+15*s);
       return p(sd*x,544+(k===0?112:107)*s+5*c,-572+(k===0?118:113)*s+17*c+(k===0?0:2));
     }
     const add=(a,b,c,k=C.base)=>face(B,sd>0?[a,b,c]:[a,c,b],k,0);
     // Walk both loops in polar order in the inclined opening plane.
     const first=Math.round(angle(outer[0])/step);
     let i=0,j=first;
     while(i<outer.length||j<first+N){
       const q=outer[i%outer.length],r=outer[(i+1)%outer.length];
       let next=angle(r);if(next<angle(outer[0])-.001||i+1===outer.length)next+=turn;
       if(i<outer.length&&(j===first+N||next<(j+1)*step)){
        add(q,r,well(j,0));i++;
       }else{add(q,well(j+1,0),well(j,0));j++}
     }
     const back=p(sd*554,542,-514);
     for(let j=0;j<N;j++){
       for(let k=0;k<2;k++){
        const poly=[well(j,k),well(j+1,k),well(j+1,k+1),well(j,k+1)];
        face(B,sd>0?poly:poly.reverse(),k===0?xeRub165:j<N/2?C.base.map(x=>x*.31):C.base,0);
       }
       add(well(j,2),well(j+1,2),back,xeInk165);
     }
   }
   const door=doors.find(d=>d.sd===sd).n;
   for(let i=1;i<rings.length;i++){
    const x=rings[i-1],y=rings[i],u=(rows[i].u+rows[i-1].u)/2;
    // Split across the whole folded lip at once. A diagonal that
    // skips the middle of the fold would show through the wheel well.
    const offset=u<425?0:2100,d=u-offset;
    const arch=Math.abs(d)<362&&Math.abs(d)>1&&i!==qi;
    let half;
    if(arch){
      half=x.slice();
      const l=rings[i===qi+1?i-3:i-2][4],r=rings[i===qi-1?i+2:i+1][4];
      const unit=v=>v.map(k=>k/Math.hypot(v[1],v[2]));
      const before=unit(ckSub(x[4],l)),after=unit(ckSub(r,y[4]));
      const delta=ckSub(y[4],x[4]),scale=Math.hypot(delta[1],delta[2])/16;
      const rise=scale*Math.max(0,before[1]-after[1]);
      const spread=scale*(before[2]-after[2]);
      if(Math.hypot(rise,spread)<.00135){half=null;}
      else for(let k=3;k<=5;k++){
        
        half[k]=x[k].map((p,j)=>(p+y[k][j])*.5);
        half[k][1]+=rise;half[k][2]+=spread;
      }
    }
    for(let j=0;j<x.length-1;j++){
     if(half&&j>=2&&j<=5){
       for(const [v,w] of [[x,half],[half,y]]){
        const q=[v[j],w[j],w[j+1],v[j+1]];
        face(B,sd>0?q:q.reverse(),j<4?xeRub165:C.base,0);
       }
       continue;
     }
     // Use the outside cowl corner as the fan centre. A diagonal
     // running from the bonnet edge would cut through the returned glass.
     if(rows[i].u===2445&&(j===14||j===15)){
       if(j===14){
         const tri=(...w)=>face(B,sd>0?w:w.reverse(),C.base,0);
         tri(x[14],y[14],x[15]);tri(x[15],y[14],x[16]);tri(x[16],y[14],y[15]);
       }
       continue;
     }
     if(rows[i].u===486&&j>=10&&j<=15){
       if(j===10){
         const tri=(...w)=>face(B,sd>0?w:w.reverse(),C.base,0);
         for(let k=10;k<15;k++)tri(x[10],y[k],y[k+1]);
         tri(x[10],y[15],x[13]);tri(x[13],y[15],y[16]);
         tri(x[13],y[16],x[14]);tri(x[14],y[16],x[15]);
       }
       continue;
     }
     if(rows[i].u<=-409&&j>=8&&j<13)continue;
     const v=sd>0?[x[j],y[j],y[j+1],x[j+1]]:[x[j],x[j+1],y[j+1],y[j]];
     let k=j<4?xeRub165:C.base,n=0,s=B;
     if(u>=486&&u<1505&&j>=6&&j<=10)n=door;
     if(j>=14&&u>=-560&&u<425)n=H.n;
     if(j>=14&&u>=2482&&u<2954)n=R.n;
     if(j===10&&((u>542&&u<1505)||(u>1590&&u<1992))||j>=14&&(u>486&&u<974||u>1755&&u<2418)){s=G;k=C.white;}
     if(j===13&&(u>486&&u<974||u>1755&&u<2418))k=xeInk165;
     const first=s.pn.length;
     face(s,v,k,n);
     if(s===G){
       const id=j===10?(sd>0?'L':'R'):u<974?'ws':'rw';
       for(let t=first;t<s.pn.length;t++)(D.luPanes171 ||= [])[t]=id;
     }
    }
   }
   for(const end of [0,1]){
    const r=end?rings.at(-1):rings[0],o=p(0,end?383:298,end?2954:-752);
    for(let j=0;j<r.length-1;j++)face(B,(end?sd<0:sd>0)?[o,r[j],r[j+1]]:[o,r[j+1],r[j]],C.base,0);
   }
 }
 B.end();G.end();B.panelOf=G.panelOf=B.partPanel=G.partPanel=null;
}
// Six fluted spokes, turned lip and three lug bolts. All radii are
// local to the tyre so that the wheels also follow gravel and snow kits.
function luRim170(B,pt,xf,r,th,N,half,C,rear){
 const back=xf-(rear?.044:.024),o=pt(-1,0,0),silver=[.58,.601,.614],grey=[.198,.218,.226],rim=[.79,.795,.81],b=xeRub165;
 B.end();B.begin("rim",o,false);
 for(let j=0;j<N;j++){
   const a=th(j),d=th(j+1);
   B.tri(pt(back-.019,0,a),pt(back-.019,r-.009,a),pt(back-.019,r-.009,d),b,null,o);
   B.quad(pt(xf,r,a),pt(xf,r,d),pt(xf+.005,r-.009,d),pt(xf+.005,r-.009,a),rim,null,o);
   B.quad(pt(xf+.005,r-.009,a),pt(xf+.005,r-.009,d),pt(back,r-.023,d),pt(back,r-.023,a),grey,null,o);
   B.quad(pt(back,r-.023,a),pt(back,r-.023,d),pt(back+.005,r-.034,d),pt(back+.005,r-.034,a),silver,null,o);
 }
 for(let j=0;j<6;j++){
   const t=Math.PI*j/3,d=t+Math.PI/3;
   const q=(a,l,k)=>pt(back+k,l,t+a);
   B.quad(q(0,.063,.016),pt(back+.016,.063,d),pt(back+.023,.046,d),q(0,.046,.023),grey,null,o);
   B.tri(q(0,0,.023),q(0,.046,.023),pt(back+.023,.046,d),silver,null,o);
   B.tri(q(0,0,.026),q(0,.024,.027),pt(back+.027,.024,d),b,null,o);
   for(const sd of [1,-1]){
    B.quad(q(0,.054,.02),q(sd*.37,.052,.019),q(sd*.165,r-.03,.006),q(0,r-.027,.009),sd>0?rim:silver,null,o);
    B.quad(q(sd*.37,.052,.019),q(sd*.49,.055,-.006),q(sd*.209,r-.03,-.006),q(sd*.165,r-.03,.006),grey,null,o);
   }
   if(!(j%2))B.quad(q(-.16,.033,.026),q(-.13,.045,.026),q(.13,.045,.026),q(.16,.033,.026),b,null,o);
 }
}
// Drilled alloy spokes. Each hole has a return to the rear face and
// stays open when the wheel turns across the instruments.
function luWheel170(g,W,wl,wd,bone,lo){
 const metal=[.54,.557,.556],shadow=[.117,.127,.134],dark=[.018,.021,.025],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.4})),n,false,true);
 for(const t of [.098,Math.PI-.098,-Math.PI*.5]){
   const a=Math.cos(t),b=Math.sin(t),end=W.R-.004;
   const at=(x,y,d,k)=>g.v(wl(x*a-y*b,x*b+y*a,z*(end-x)/(end-.032)-.008+d),k,.42,bone);
   const cuts=[.028,.069,.107,end],width=x=>.022-.047*x;
   for(let j=0;j<3;j++){
    const l=cuts[j],r=cuts[j+1],h=(r+l)/2,rad=[.0095,.0086,.0078][j];
    const ring=i=>{
     const angle=i*Math.PI/4,c=Math.cos(angle),s=Math.sin(angle),m=Math.max(Math.abs(c),Math.abs(s)),x=h+c/m*(r-l)/2;
     const point=(x,y)=>[at(x,y,0,metal),at(x,y,.004,shadow)];
     return [point(x,s/m*width(x)),point(h+rad*c,rad*s)];
    };
    let [A,B]=ring(0);
    for(let i=1;i<=8;i++){
      const [C,D]=ring(i);g.quad(A[0],B[0],D[0],C[0]);
      if(!lo){
       g.quad(A[1],C[1],D[1],B[1]);g.quad(B[0],B[1],D[1],D[0]);
       if(i===2||i===3||i===6||i===7)g.quad(A[0],C[0],C[1],A[1]);
      }
      A=C;B=D;
    }
   }
 }
 const n=lo?12:20;
 boss(0,0,[[-.006,.044],[-.014,.044],[-.016,.04]],n,metal);
 boss(0,0,[[-.016,.029],[-.023,.027]],n,dark);
 boss(0,0,[[-.023,.022],[-.024,.02]],n,[.013,.123,.343]);
 if(!lo)for(let i=0;i<6;i++)boss(.035*Math.cos(i*Math.PI/3),.035*Math.sin(i*Math.PI/3),[[-.016,.0039],[-.018,.0033]],6,shadow);
}
function luFascia170(B,xd,y,z,faces){
 const alloy=[.48,.49,.50],grey=[.098,.101,.11],ink=xeInk165;
 const disc=(x,h,depth,r,k,n=12)=>ckCyl(B,[x,h,z-depth+.007],[x,h,z-depth],r,k,n,true);
 ckBox(B,[xd-.147,y-.081,z-.005],[.603,.154,.012],ink);
 for(const g of faces){
  const x=xd+g.x,h=y+g.y,n=g.r>.04?20:14;
  disc(x,h,.013,g.r+.006,alloy,n);disc(x,h,.015,g.r+.002,ink,n);
 }
 for(let i=0;i<6;i++){
   const x=xd-.168-.043*i;
   disc(x,y-.116,.014,.011,alloy,8);
   disc(x,y-.116,.019,.0086,i===0?[.48,.026,.009]:i===1?[.12,.3,.041]:grey,8);
 }
}
function luParts170(c,panels,num){
 const {body:B,trim:T,C,lamps,D,night}=c,A=c.axles[0][0],ink=xeInk165,dark=xeRub165,iron=xeDull165,blue=C.base,white=C.white,alloy=[.45,.485,.49],amber=[.98,.192,.008];
 const P=(x,y,u)=>[x*.001,y*.001,A-u*.001],box=(x,y,u,w,h,d,k,s=B)=>ckBox(s,P(x,y,u),[w/1e3,h/1e3,d/1e3],k);
 const cyl=(p,q,r,k,n=8,s=B)=>ckCyl(s,P(...p),P(...q),r*.001,k,n,true);
 const front=[0,0,-3],rear=[0,0,4],up=[0,-3,0],outside=[0,.5,0],sides=[-1,1];
 const quad=(a,b,d,e,k,ref=up,kind='moulding',s=B)=>{s.begin(kind,ref,false);s.quad(a,b,d,e,k);s.end()};
 const plate=(w,k,ref=up,kind='moulding',s=B)=>quad(...w.map(t=>P(...t)),k,ref,kind,s);
 const strip=(w,k,ref=up,kind='moulding')=>{for(let i=1;i<w.length;i++)plate([...w[i-1],w[i][1],w[i][0]],k,ref,kind)};
 T.partPanel=null;
 function mount(tag,n,fit,fn){
  const starts=[B.parts.length,T.parts.length],first=lamps.length;
  fn();
  for(const [i,S] of [B,T].entries())for(const p of S.parts.slice(starts[i])){
    p.fit155=fit;p.tag=tag;S.pn.fill(n,p.start,p.end);
  }
  for(const [j,l] of lamps.slice(first).entries()){
   l.panel155=n;l.fitting155=fit;l.key155=tag+'-'+l.kind+'-'+(first+j);
  }
 }
 const lamp=(k,v,s,r,w=0,h=0,o={})=>c.addLamp(k,P(...v),[0,0,s],r*.001,w*.001,h*.001,{ax:[1,0,0],ay:[0,1,0],...o});
 const top=(x,u,h=0)=>[x,c.shellTop(Math.abs(x)*.001,A-u*.001)*1000+h,u];
 const chrome=[.74,.768,.79],rub=[.021,.024,.026],mesh=[.115,.121,.131];
 // The main reflector is close to upright behind the inclined opening.
 // The smaller driving lights project from their own short pods.
 function bowl(s,outer){
   const x=(outer?554:337)*s,y=outer?542:464,u=outer?-535:-749;
   const r=outer?89:80,theta=outer?.16:.09,co=Math.cos(theta),si=Math.sin(theta);
   const axis=[0,si,co],v=[0,co,-si],origin=P(x,y,u),N=20;
   const sections=outer?[[r,1],[r+3,-2],[r+6,2]]:[[r,0],[r+4,-3],[r+9,2],[r+12,14],[r+14,38],[r+24,152]];
   function edge(i,j){
     const t=i*2*Math.PI/N,b=Math.sin(t),a=Math.cos(t),[rad,d]=sections[j];
     return P(x+a*rad,y+b*rad*co+(j===5?16:0),u+b*rad*si+d+(outer?0:Math.max(0,j-2)*(b*13+a*s*3)));
   }
   for(let i=0;i<N;i++)for(let k=0;k<sections.length-1;k++){
     quad(edge(i,k),edge(i+1,k),edge(i+1,k+1),edge(i,k+1),
      (outer?[chrome,iron]:[chrome,ink,iron,rub,blue])[k],k>=2?[x*.001,y*.001,A-u*.001-.092]:front,'bucket');
   }
   if(!outer)cyl([x,y,u+21],[x,y,u+2],r,ink,14);
   c.addLamp('head',origin,axis,r*.001,0,0,{ax:[1,0,0],ay:v,face:outer?'hround':'drive'});
 }
 mount('headlamps',0,'',()=>{
  for(const s of sides){
    bowl(s,true);bowl(s,false);
    const slot=(x,y,e=0)=>[s*x,y,-756+84*(x/633)**2+e];
    for(let i=0;i<3;i++){
      const l=433+i*5,r=586-i*4,yl=364+i*16,yr=yl+9;
      for(const [d,e,k] of [[11,-4,ink],[3,-6,alloy]])
       plate([slot(l,yl,e),slot(r,yr,e),slot(r,yr+d,e),slot(l,yl+d,e)],k,front);
    }
    // Small wedge indicators curl around the outside of the apron.
    for(const [a,b,h,d,k,e] of [[589,671,355,57,rub,-4],[594,668,359,49,amber,-8],[597,663,392,15,[1,.426,.03],-10]]){
      const corner=(x,y)=>[s*x,y,slot(x,y,e)[2]+Math.max(0,x-621)*.76];
      strip([a,622,b].map(x=>[corner(x,h+(x-a)*.10),corner(x,h+d-(x-a)*.04)]),k,front);
    }
  }
 });
 // Rolled bumpers. The endcaps turn into each wing and both ends
 // taper in height and depth. Dimensions refer to the centre of the roll.
 function blade(s,fore){
   const path=fore?[[312,-765,.55],[338,-768,.94],[420,-744,1],[544,-718,1],[613,-689,.99],[665,-644,.89],[685,-594,.57],[692,-567,.21]]:
    [[183,3001,.46],[206,3009,.88],[253,3003,1],[384,2999,1],[529,2984,.99],[615,2958,.95],[682,2916,.83],[711,2869,.56],[720,2841,.22]];
   const ring=(i,t)=>{
    const [x,u,d]=path[i],v=path[Math.max(i-1,0)],w=path[Math.min(path.length-1,i+1)];
    const dir=fore?-1:1,L=Math.hypot(w[0]-v[0],w[1]-v[1]),co=(w[0]-v[0])/L,si=Math.abs(w[1]-v[1])/L;
    const a=Math.PI*t/4,R=(fore?35:41)*Math.cos(a)*d;
    return [s*(x+R*si),(fore?302:338)+34*Math.sin(a)*d+Math.max(0,x-540)*.041,u+dir*R*co];
   };
   const h=fore?302:338;
   for(let j=0;j<path.length-1;j++)for(let k=0;k<8;k++){
    const [x,u]=path[j],v=path[j+1];
    const mid=P(s*(x+v[0])*.5,h+Math.max(0,x-540)*.041,(u+v[1])*.5);
    plate([ring(j,k),ring(j+1,k),ring(j+1,k+1),ring(j,k+1)],k===0||k===1?chrome:k===6||k===5?iron:alloy,mid,'bumper');
   }
   for(const i of [0,path.length-1]){
    const c=path[i===0?1:path.length-2];
    B.begin('bumper',P(s*c[0],h,c[1]),false);
    for(let j=1;j<7;j++)B.tri(P(...ring(i,0)),P(...ring(i,j)),P(...ring(i,j+1)),alloy);
    B.end();
   }
 }
 // Split blades and oval rubber overriders. The fine grille follows
 // the shallow central ridge rather than sitting on a flat box.
 mount('bumperF',0,'bumperF',()=>{
   for(const s of sides){
    blade(s,true);
    const outer=(i,k)=>{
     const t=i*Math.PI/7,h=Math.sin(t),v=Math.cos(t),r=[1,1,.86,.63][k];
     return [s*(289+v*r*(46-5*h)),299+h*87*r,[-725,-780,-795,-800][k]];
    };
    for(let j=0;j<14;j++){
     for(let k=0;k<3;k++)plate([outer(j,k),outer(j+1,k),outer(j+1,k+1),outer(j,k+1)],[alloy,iron,rub][k],P(s*289,299,-753));
     B.begin('pad',front,false);B.tri(P(s*289,299,-801),P(...outer(j,3)),P(...outer(j+1,3)),ink);B.end();
    }
    // Small cooling mouths below the bumper wings.
    const chin=(x,y,d)=>[x*s,y,-756+85*(x/633)**2+.64*(325-y)+d];
    const mouth=[[349,249,256],[400,225,259],[463,217,262],[515,223,264],[552,252,261]];
    strip(mouth.map(([x,l,h])=>[chin(x,l,-15),chin(x,h,-15)]),ink,front);
    strip(mouth.map(([x,l])=>[chin(x,l-5,-13),chin(x,l,-15)]),iron,front);
   }
   const grille=(x,y,h)=>[x,y,-767+18*(x/233)**2-h];
   const gx=[-236,-221,-117,0,117,221,236];
   for(const [a,b,k,h] of [[246,394,iron,0],[252,389,ink,3]]){
    strip(gx.map(x=>[grille(x,a+(Math.abs(x)>225?13:0),h),grille(x,b-(Math.abs(x)>225?14:0),h)]),k,front);
   }
   for(let x=-216;x<=216;x+=18)plate([grille(x-1,253,5),grille(x+1,253,5),grille(x+1,388,5),grille(x-1,388,5)],iron,front);
   for(let h=255;h<390;h+=16)strip(gx.slice(1,-1).map(x=>[grille(x,h,6),grille(x,h+2,6)]),mesh,front);
   box(0,208,-742,453,87,68,iron);
   box(0,208,-778,444,80,7,ink);
 });
 mount('bumperR',0,'bumperR',()=>{
   for(const s of sides)blade(s,false);
 });
 mount('rearLights',0,'',()=>{
   // Low tapered Renault clusters on a slanted back panel. The
   // divisions between the three lenses follow the same local plane.
   for(const s of sides){
     const x=462*s,cy=480,base=2962;
     const Q=(d,h,z)=>[x+s*d,cy+h,base-.105*d+.074*h+z];
     const edge=[[-125,-48],[-118,-54],[63,-52],[112,-46],[125,-38],[125,30],[116,39],[37,49],[-117,53],[-125,46]];
     for(const [k,f,g,m,n] of [[rub,1.114,1.105,-35,-1],[alloy,1.105,1.04,-1,3],[ink,1.04,.982,3,6]]){
       const ring=[...edge,edge[0]].map(([d,h])=>[Q(d*f,h*f,m),Q(d*g,h*g,n)]);
       strip(ring,k,P(x,cy,base-38),'housing');
     }
     const poly=edge.map(([d,h])=>[.001*d*s,.001*h]);
     if(s<0)poly.reverse();
     lamp('tail',Q(0,0,7),-1,0,250,107,{poly,ax:[1,0,.105*s],ay:[0,1,-.074],
       cells:[['tref','none',0,.194,0,1],['tred','tail',.194,.596,0,1],['tamb','none',.596,1,0,1]]});
     for(const d of [-77,24])plate([Q(d-2,-54,8),Q(d+2,-54,8),Q(d+2,51,8),Q(d-2,51,8)],alloy,rear);
     for(const d of [-117,116])cyl(Q(d,0,7),Q(d,0,10),4,chrome,5);
     box(s*218,426,2950,50,53,17,rub);
     lamp(s>0?'rfog':'rev',[s*218,426,2961],-1,0,41,43);
   }
   box(0,486,2954,352,183,12,iron);
   box(0,486,2962,342,175,8,ink);
   cyl([0,369,2950],[0,369,2971],28,alloy,10);
   box(0,370,2978,88,14,17,chrome);
   cyl([0,569,2956],[0,569,2969],10,chrome);
 });
 // Optional night equipment clamps to the outboard bumper brackets.
 mount('exhaust',0,'exhaust',()=>{
   // Transverse can and rolled seam behind the rear valance.
   cyl([-358,233,2941],[361,233,2941],58,alloy,12);
   for(const s of sides){
     cyl([s*277,233,2941],[s*285,233,2941],61,iron,12);
     cyl([s*281,247,2920],[s*281,344,2816],10,iron);
   }
   cyl([340,233,2941],[417,248,2941],33,iron,10);
 });
 if(night)mount('lightPod',0,'lightPod',()=>{
   for(const s of sides){
     const x=s*437;
     cyl([x,296,-730],[x,302,-811],102,rub,14);
     cyl([x,302,-810],[x,302,-826],98,chrome,16);
     lamp('aux',[x,302,-829],1,89);
   }
 });
 const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
 const tag=(digitsText,x,y,u,dir,sz)=>{
   for(let j=0;j<digitsText.length;j++)for(let t=0;t<15;t++)if(digitsText[j]!==' '&&digits[+digitsText[j]]?.[t]==='1'){
    const xx=x+dir*((j-(digitsText.length-1)*.5)*4.5+t%3-1)*sz,yy=y+(2-Math.floor(t/3))*sz,d=.51*sz;
    plate([[xx-d,yy-d,u],[xx+d,yy-d,u],[xx+d,yy+d,u],[xx-d,yy+d,u]],white,dir>0?front:rear);
   }
 };
 mount('bumperF',0,'bumperF',()=>tag('1973 76',0,209,-784,1,12));
 mount('plate',0,'',()=>{tag('1973',0,519,2970,-1,12);tag('76',0,443,2970,-1,11)});
 // Recessed centre bonnet, cowl vents and ridge. Every edge samples
 // the actual skin, including the small bulge along the centreline.
 const track=(points,width,k,ref,normal=[0,1,0],rise=3)=>{
  const profile=points.map((q,i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
   const t=ckCross(normal,ckSub(b,a)),L=Math.hypot(...t)||1;
   return [-1,1].map(d=>q.map((v,j)=>v+normal[j]*rise+d*width*.5*t[j]/L));
  });
  strip(profile,k,ref,'seal');
 };
 const rows=D.luRows,range=(lo,hi)=>rows.filter(r=>r.u>=lo&&r.u<=hi),mirror=(p,s)=>[s*p[0],p[1],p[2]];
 const at=u=>rows.find(r=>r.u===u).pts;
 const lid=(s,a,b)=>{
    const path=range(a,b).map(r=>mirror(r.pts[14],s));
    track(path,6,ink,up);
    for(const u of [a,b])track((u>2418?[14,15,17,20]:[14,15,17,19,20]).map(j=>mirror(at(u)[j],s)),6,ink,up);
 };
 mount('bonnet',1,'',()=>{
   for(const s of sides){
    lid(s,-560,425);
    for(let j=0;j<14;j++){
      const x=s*(195+15*j);
      plate([top(x,232,5),top(x+8*s,232,5),top(x+8*s,293,5),top(x,293,5)],ink);
    }
    const pin=top(162*s,-466,6);
    // Black retaining straps on the leading curve of the bonnet.
    strip([-540,-520,-490,-465,-449].map(u=>[top(s*152,u,9),top(s*172,u,9)]),rub,up,'latch');
    cyl(pin,[pin[0],pin[1]+6,pin[2]],18,chrome);
    box(pin[0],pin[1]+8,pin[2],6,6,21,dark);
   }
   track([-554,-473,-409,-345,-268,-201,-108,0,108,201,268,318].map(u=>top(0,u,1)),5,blue,up);
 });
 mount('emblem',0,'',()=>{
   for(const s of sides){
    const v=[[0,-686],[24*s,-657],[0,-624],[11*s,-657]];
    track(v.slice(0,3).map(([x,u])=>top(x,u,4)),7,chrome,up);
   }
 });
 mount('engineCover',2,'',()=>{
   for(const s of sides){
    lid(s,2482,2954);
    // Unperforated centre panel on the works car, with a turned
    // trailing edge, two quick releases and a shallow crown.
    strip([0,120,252,364,440,489].map(x=>{
      const u=2915+19*(x/490)**2;
      return [top(s*x,u-15,4),top(s*x,u-3,5)];
    }),blue,up,'lid');
    const l=top(s*429,2860,5);
    cyl(l,[l[0],l[1]+8,l[2]],13,chrome);
    const latch=(x,u,h)=>top(s*x,u,h);
    strip([2827,2842,2860,2886,2909].map(u=>[latch(418,u,10),latch(440,u,10)]),rub,up,'latch');
    for(const u of [2840,2897]){const t=latch(429,u,11);cyl(t,[t[0],t[1]+5,t[2]],6,alloy,6)}
  }
 });
 for(const s of sides){
  const door=panels.find(p=>p.sd===s&&p.id.startsWith('door')).n;
  const rows=D.luRows;
  const point=(v,g=0,d=0)=>[s*(v[0]+g),v[1]+d,v[2]];
  const at=u=>rows.find(r=>r.u===u).pts;
  // Sample both triangular facets of the folded door at the exact
  // height of the fitting, even on the diagonal rear return.
  const side=(u,h,g=0)=>{
   let w=0;
   for(let j=1;j<rows.length;j++){
     const a=rows[j-1].pts,b=rows[j].pts;
     if(b[9][2]+75<u||a[5][2]-60>u)continue;
     const cross=(x,y,z)=>{
       const U=y[2]-x[2],V=y[1]-x[1],M=z[2]-x[2],N=z[1]-x[1],det=U*N-M*V;
       if(Math.abs(det)<.0001)return;
       const m=((u-x[2])*N-(h-x[1])*M)/det,n=((h-x[1])*U-(u-x[2])*V)/det;
       if(m<-.0001||n<-.0001||m+n>1.0001)return;
       w=Math.max(w,x[0]+m*(y[0]-x[0])+n*(z[0]-x[0]));
     };
     for(let i=5;i<10;i++){
       cross(a[i],b[i],b[i+1]);cross(a[i],b[i+1],a[i+1]);
     }
   }
   return [s*(w+g),h,u];
  };
  const sideNormal=[s,.37,0],skin=[s,0,0];
  // Sweep one continuous gasket around each half-window. Normals come
  // from the two tangent directions on the actual pane. Use the same
  // bisector for the metal insert, including the rounded corner knots.
  const unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
  const border=(path,width,bright=4.6,side=true)=>{
    if(!side||width>=15)path=luFair171(path,1);
    const profile=path.map(([p,n],i)=>{
     const q=path[i?i-1:0][0],r=path[Math.min(i+1,path.length-1)][0];
     const tangent=(a,b)=>unit(ckCross(n,ckSub(b,a)));
     const a=tangent(q,p),b=tangent(p,r);
     const t=!side&&p[0]===0?[0,n[2],-n[1]].map(v=>v*(i?-1:1)*s):unit(a.map((v,j)=>v+b[j]));
     const k=1/Math.max(.82,Math.abs(t.reduce((z,v,j)=>z+v*(i?a:b)[j],0)));
     return (w,lift)=>[-1,1].map(d=>p.map((v,j)=>v+lift*n[j]+d*k*t[j]*w*.5));
    });
    strip(profile.map(fn=>fn(width,side?4:6.2)),rub,outside,'seal');
    if(bright)strip(profile.map(fn=>fn(bright,side?5.8:7.8)),chrome,outside,'seal');
  };
  const frame=(pts,w,b)=>border(pts.map(v=>[point(v),unit(v[2]>1840&&v[1]<818?[s,.84,.16]:sideNormal)]),w,b);
  mount('windscreen',0,'',()=>{
    for(const [lo,hi] of [[486,974],[1755,2418]]){
      const rows=range(lo,hi).filter(r=>r.u!==1950),last=rows.length-1;
      const sample=(i,j)=>point(rows[i].pts[j]);
      const knot=(i,j)=>{
        const p=sample(i,j),v=ckSub(sample(Math.min(last,i+1),j),sample(Math.max(0,i-1),j));
        const t=j===20?[s,0,0]:ckSub(sample(i,Math.max(14,j-1)),sample(i,j+1));
        const n=unit(ckCross(v,t)).map(x=>x*s);
        if(i===(lo===486?0:last))return [p,unit([n[0],n[1]+.72,n[2]])];
        return [p,n];
      };
      const path=[];
      for(let j=20;j>14;j--)path.push(knot(0,j));
      for(let i=0;i<=last;i++)path.push(knot(i,14));
      for(let j=15;j<=20;j++)path.push(knot(last,j));
      border(path,18,5,false);
    }
    frame(range(542,1782).map(r=>r.pts[12]),10,3.5);
    const win=range(1590,1992);
    frame([...win.map(r=>r.pts[10]),...win.slice().reverse().map(r=>r.pts[11])],15);
    frame([at(1590)[10],at(1590)[11]],15);
  });
  mount('door',door,'',()=>{
    const win=range(542,1505);
    frame([...win.slice().reverse().map(r=>r.pts[10]),...win.map(r=>r.pts[11])],16);
    frame([at(1505)[10],at(1505)[11]],23,10);
    frame([at(835)[10],at(835)[11]],22,9);
    const join=range(486,1505);
    for(const u of [486,1505])track(at(u).slice(6,11).map(v=>point(v)),6,ink,outside,skin,3);
    track(join.map(r=>point(r.pts[6])),7,ink,outside,skin,4);
    track(join.map(r=>point(r.pts[7])),6,dark,outside,skin,3);
    // Door roundels are cut across the longitudinal crease so there
    // are no floating corners or markings hidden inside the folded skin.
    const field=1001,cy=501,rad=230;
    const ys=[-234,-225,-204,-166,-115,-63,-20,15,54,100,146,182,209,225,234];
    const stripe=(x0,x1,y0,y1,k,h=13)=>{
      const Y=[y0,...[494,529,553,668].filter(y=>y>y0&&y<y1),y1];
      strip(Y.map(y=>[side(field+s*x0,y,h),side(field+s*x1,y,h)]),k,outside);
    };
    for(const [r,h,k] of [[rad+5,5,ink],[rad,8,white]]){
      const bank=ys.map(d=>{
        const v=d/234*r,w=Math.sqrt(Math.max(1,r*r-v*v));
        return [side(field-w,cy+v,h),side(field+w,cy+v,h)];
      });
      strip(bank,k,outside);
    }
    // #40. Black, narrow block digits on an ivory field.
    const stroke=(points,w)=>{
      const band=points.map((v,i)=>{
        const a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
        return [-1,1].map(t=>side(field+s*(v[0]+dy/len*w*t),cy+v[1]-dx/len*w*t,15));
      });
      strip(band,ink,outside);
    };
    stripe(-69,-26,360,666,ink,15);stripe(-146,-10,439,474,ink,15);
    stroke([[-133,-54],[-92,42],[-46,141]],18);
    for(const m of [-1,1]){
      stroke([[77,135],[77+m*33,129],[77+m*45,110],[77+m*46,41],[77+m*46,13],[77+m*46,-104],[77+m*34,-128],[77,-136]],21);
    }
    // Chrome door pull, key cylinder and lower return.
    const handle=(u,h,g)=>side(u,h,g);
    cyl(handle(1273,579,6),handle(1457,579,6),13,rub,8);
    cyl(handle(1282,584,17),handle(1443,584,17),9,alloy,8);
    cyl(handle(1430,575,4),handle(1430,575,24),17,chrome);
    cyl(handle(1430,575,24),handle(1430,575,26),7,ink);
    box(s*667,481,998,19,415,866,ink);
    box(s*649,646,989,20,47,858,blue);
    cyl([s*631,566,1240],[s*631,513,1026],16,dark);
    for(const u of [1240,1026])cyl([s*653,u===1240?566:513,u],[s*624,u===1240?566:513,u],18,alloy);
  });
  mount('quarter',0,'',()=>{
    track([425,486].map(u=>point(at(u)[7])),5,ink,outside,skin,3);
    track([1505,1590,1680].map(u=>point(at(u)[7])),5,ink,outside,skin,3);
    track(range(425,1680).map(r=>point(r.pts[5])),10,dark,outside,skin,3);
    // Forward-facing scoop behind the door. The blade and the duct
    // mouth share the same transition to the flared rear wing.
    const inset=[[1516,521],[1579,505],[1647,450],[1681,368],[1678,310],[1651,282],[1447,278],[1484,365],[1512,452]];
    const draw=(q,h)=>q.map(([u,y])=>side(u,y,h));
    const rim=draw(inset,19);
    const base=draw(inset,2);
    for(let j=0;j<inset.length;j++){
      const k=(j+1)%inset.length;
      plate([base[j],rim[j],rim[k],base[k]],blue,outside);
    }
    const throat=[[1530,504],[1571,490],[1636,438],[1662,357],[1652,311],[1512,304],[1544,417]].map(([u,y])=>side(u,y,15));
    B.begin('duct',outside,false);
    for(let j=0;j<throat.length;j++)B.tri(P(...side(1576,402,16)),P(...throat[j]),P(...throat[(j+1)%throat.length]),ink);
    B.end();
    for(let i=0;i<rim.length;i++)track([rim[i],rim[(i+1)%rim.length]],10,blue,outside,skin,8);
    for(const y of [348,382,416,450])track([side(1541,y,18),side(1646-(y-348)*.37,y,18)],6,blue,outside,skin,3);
    // Small polished script pad and two wing emblems.
    for(const [u,v,y,d,k] of [[505,683,573,43,ink],[511,677,579,30,alloy],[516,673,582,23,dark],[546,659,591,5,chrome]]){
      plate([side(u,y,5),side(v,y,5),side(v,y+d,5),side(u,y+d,5)].map(([x,h,z])=>[x+s*(u-505)*.25,h,z]),k,outside);
    }
    // Longitudinal slats over the engine air inlets. Their trailing
    // fairings follow the camber of the rear wing beside the lid seam.
    const stations=[
     // u, inner, outer, height above shoulder, width of exposed throat
     [2020,635,651,4,0],[2115,612,672,7,.68],[2220,593,688,13,.87],
     [2336,584,699,18,.9],[2412,576,702,27,.93],[2465,573,703,29,.94],
     [2490,570,701,32,0],[2515,568,699,35,0],[2595,563,687,31,0],
     [2690,558,678,25,0],[2790,552,665,24,0],[2860,548,650,9,0],[2899,548,631,2,0]
    ];
    const sample=([u,l,r,h],t,d=0)=>{
      const x=l+(r-l)*t;
      const v=top(s*x,u,0);
      const dz=h*(.12+.88*(4*t*(1-t))**.6);
      return [s*x,v[1]+dz+d,u];
    };
    const inlet=stations.slice(0,7);
    for(const [l,r] of [[0,.09],[.09,.29],[.29,.50],[.50,.71],[.71,.91],[.91,1]]){
     strip(stations.map(v=>[sample(v,l,2),sample(v,r,2)]),blue,up,'scoop');
     if(l>.02&&r<.98)strip(inlet.map(v=>[sample(v,l,6),sample(v,r,6)]),ink,up,'duct');
    }
    for(const t of [.09,.29,.50,.71,.91]){
      strip(inlet.map(v=>[sample(v,t-.022,9),sample(v,t+.022,9)]),t===.09||t===.91?alloy:iron,up,'louvre');
    }
    for(const t of [0,1])strip(stations.map(v=>[sample(v,t,2),sample(v,t,-10)]),blue,up,'scoop');
    strip([.09,.29,.5,.71,.91].map(t=>[sample(stations[6],t,9),sample(stations[7],t,3)]),blue,up,'scoop');
  });
  mount('mirror',door,'mirror'+(s>0?'L':'R'),()=>{
    cyl([s*680,717,675],[s*791,767,663],15,alloy);
    cyl([s*705,731,675],[s*755,747,675],19,rub);
    const n=12,rim=(i,k)=>{
      const t=i*2*Math.PI/n;
      return [s*(795+[12,53,61,57,51][k]*Math.cos(t)),787+[8,38,44,42,36][k]*Math.sin(t),[596,630,676,683,684][k]];
    };
    const center=P(s*795,787,659);
    for(let i=0;i<n;i++){
      for(let j=0;j<4;j++)plate([rim(i,j),rim(i+1,j),rim(i+1,j+1),rim(i,j+1)],[alloy,chrome,dark,rub][j],center,'mirror');
      B.begin('mirror',center,false);
      for(const k of [0,4])B.tri(P(s*795,787,k?685:595),P(...rim(i,k)),P(...rim(i+1,k)),k?[.335,.419,.465]:alloy);
      B.end();
    }
  });
 }
}
