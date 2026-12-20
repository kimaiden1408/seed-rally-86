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
// Build 174. Lugger 18, 1973 wide-wing Group 4 Berlinette.
// Sections in millimetres, u measured aft of the front axle. The
// homologation envelope and wheel centres are independent of the trim.
function luStyle170(L){
 const gauges=luGauges173();
 return {name:'Lugger 18',lug170:true,lug171:true,lug172:true,lug173:true,lug174:true,layout:'Two-seat coupe, rear-mounted four, rear-wheel drive',
   noArches:true,noMirrors:true,noAntenna:true,noFiller:true,noCovers:true,noRearWiper:true,rearLid:'boot',
   wipers:{x:[-.26,.265],len:.432,park:-.074,t:.15},frame:'black',flare:'round',rim:['spokes',6,'#c1c5c7'],rimIn:13,
   livery:{base:'#1368b6',band:'#f5f5f0',pin:'#122235',hood:'#1368b6',roof:'#1368b6'},
   cockpit:{...G4_COCKPIT(),gauges,seatZ:rz(L,1.299),flatFloor:true,halda:false,speedo:240,
     leverAt:[[.028,.122,.461],[.028,.351,.418]],hbAt:[[.058,.127,.248],[.058,.194,.047]]},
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
 Object.assign(H,{hinge:{p:p(0,591,-560),a:[1,0,0]},latch:p(0,764,344),stay:1.23,max:1.41,z0:a-.365,zEnd:a+.65});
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
// Berlinette works cluster. X positive to the driver's left.
// Offset in mm relative to the column centreline and dash top.
function luGauges173(){
 return [[104,-85,47,1,2],[-104,-85,54,7,3],[33,-34,26,3,7],
         [-33,-34,26,10,8],[0,-96,26,9,9],[-269,-62,26,11,10]]
 .map(([x,y,r,dial,bone],tile)=>({x:x/1000,y:y/1000,r:r/1000,dial,bone,tile,z:tile===5?.021:.031}));
}
// The rpm dial is clocked with the working range high in the driver's view.
// Angles in degrees from twelve o'clock. Keep the zero crossing continuous.
const luScales173=[
 [0,10,1,.2,177,-92,'RPM × 1000'],
 [0,240,20,10,235,-26,'km/h'],
 [0,8,2,1,65,-65,'P HUILE'],
 [50,150,25,5,65,-65,'T HUILE'],
 [40,130,30,10,65,-65,'T EAU'],
 [8,16,2,1,65,-65,'VOLTS']
];
const luAngle173=(tile,q)=>{
 const s=luScales173[tile];
 return (s[4]+(s[5]-s[4])*Math.max(0,Math.min(1,q)))*Math.PI/180;
};
const luTiles173=[[0,0,320],[320,0,320],[640,0,192],[832,0,192],[640,192,192],[832,192,192]];
const luLabels173=['Essuie-Glace','AB','Phares','Pompe','Ventil.','Contact','Départ','Coupe-circuit','Dégivrage','Carte','TWINMASTER','DISTANCE','VITESSE','Éclairage','Charge','AUX'];
function luPrint173(){
 if(luPrint173.tex)return luPrint173.tex;
 if(typeof document==='undefined'||!document.createElement)return null;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const g=cv.getContext('2d');if(!g)return null;
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const txt=(v,x,y,h,w,c='#e7ebdf')=>{
   g.fillStyle=c;g.font='bold '+h+'px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(v,x,y,w);
 };
 const line=(a,b,c,d,t,k)=>{g.strokeStyle=k;g.lineWidth=t;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 const arc=(a,b,r,t,k)=>{g.strokeStyle=k;g.lineWidth=t;g.beginPath();g.arc(0,0,r,a,b);g.stroke()};
 rect(0,0,1024,512,'#090b0d');
 luScales173.forEach(([lo,hi,step,small,,,title],i)=>{
   const [x,y,w]=luTiles173[i],large=i<2,ink=i===1?'#aae2bc':'#eae9df';
   g.save();g.translate(x+w/2,y+w/2);g.scale(w/300,w/300);
   const ang=v=>-Math.PI/2-luAngle173(i,(v-lo)/(hi-lo));
   arc(0,Math.PI*2,74,146,i===1?'#202627':'#101318');
   arc(0,Math.PI*2,144,4,'#25292b');
   if(i===1)arc(ang(20),ang(240),111,2,ink);
   if(!large)arc(ang(lo),ang(hi),116,3,ink);
   if(i===2)arc(ang(0),ang(1.2),124,7,'#c5281b');
   if(i===4)arc(ang(110),ang(130),124,7,'#c5281b');
   for(let j=0;j<=Math.round((hi-lo)/small);j++){
     const v=lo+small*j,t=ang(v),a=Math.cos(t),b=Math.sin(t);
     if(i===1&&v<20)continue;
     const major=j%Math.round(step/small)===0;
     const l=i===1?111:major?107:120,h=i===1?(major?124:117):135;
     line(a*l,b*l,a*h,b*h,major?3.9:2,ink);
     if(major){const r=i===1?96:large?91:82;txt(Math.round(v),a*r,b*r,large?i===1?16:25:23,40,ink)}
   }
   if(!i){
     g.rotate(.67);txt('CHRONO',0,-46,11,67);txt(title,0,42,14,102);
     line(-38,-37,38,-37,1.5,'#989b9b');
   }else if(i===1){
     txt(title,0,63,13,53);txt('VEGLIA',-57,4,8,34);txt('BORLETTI',-57,13,6,35);
     for(const [h,n] of [[-42,'000000']]){
       rect(-33,h-9,66,18,'#030404');txt(n,0,h,13,62);rect(21,h-8,10,16,'#a32312');txt('0',26,h,12,8);
     }
     // Fixed inset fuel indicator. The game has no tank-level channel.
     g.save();g.translate(94,12);arc(-.63,.65,30,3,ink);
     for(let j=-1;j<=1;j++){const t=j*.55;txt(['4/4','1/2','0'][j+1],18*Math.cos(t),41*Math.sin(t),10,15,ink)}
     line(-5,0,30,-10,3,'#7cbd89');g.restore();
     g.save();g.translate(77,6);g.rotate(Math.PI*.5);txt('ESSENCE',0,0,9,48);g.restore();
   }else{
     txt(i===2?'bar':i===5?'V':'°C',0,28,21,44);
     rect(-74,52,148,41,'#e8e4d6');txt(title,0,74,27,137,'#15151b');
   }
   g.restore();
 });
 luLabels173.forEach((v,i)=>{const x=i%8*128,y=384+64*(i>>3);rect(x+2,y+1,124,61,'#11151a');txt(v,x+64,y+32,24,113)});
 const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;luPrint173.tex=tex;return tex;
}
function luClock173(b,g,xd,top,z){
 const x=xd+g.x,y=top+g.y,d=z-g.z,r=g.r,i=g.tile,n=i<2?32:20;
 const P=(a,h,t)=>[x-a,y+h,d-t],ring=(j,w,t)=>P(w*Math.cos(2*Math.PI*j/n),w*Math.sin(2*Math.PI*j/n),t);
 const [u,v,w]=luTiles173[i],pos=P(0,0,0),back=P(0,0,-.076);
 b.begin('gauge',back,false);
 b.dial=p=>[(u+w*.5+(x-p[0])*(w-3)/2/r)/1024,1-(v+w*.5+(y-p[1])*(w-3)/2/r)/512,39,1];
 for(let j=0;j<n;j++)b.tri(pos,ring(j,r,0),ring(j+1,r,0),[1,1,1]);
 b.end();b.dial=null;
 if(i===1){
   // Live stage odometer in the lower speedometer window.
   const half=.013,h=-.012;
   b.begin('odometer',back,false);
   b.dial=p=>[.5+(x-p[0])/(2*half),.5+(p[1]-y-h)/.0067,15,3];
   b.quad(P(-half,h-.00335,.0007),P(half,h-.00335,.0007),P(half,h+.00335,.0007),P(-half,h+.00335,.0007),[1,1,1]);b.end();b.dial=null;
 }
 const metal=[.46,.47,.45],dark=[.028,.03,.033];
 b.begin('bezel',null,false,true);
 for(let j=0;j<n;j++){
   for(const [a,h,c,l,k] of [[0,0,.001,.005,dark],[.001,.005,.004,.006,metal],[.004,.006,.006,.002,[.135,.138,.143]],[.006,.002,.006,-.021,xeRub165]]){
     b.quad(ring(j,r+a,h),ring(j,r+c,l),ring(j+1,r+c,l),ring(j+1,r+a,h),k);
   }
 }
 b.end();
 const q=(a,h,t=.0027)=>P(a*r,h*r,t),col=i===1?[.106,.68,.292]:i===5?[.8,.031,.013]:[.836,.798,.682];
 b.bone=g.bone;b.glow=[...col,1];b.begin('pointer',back,false);
 b.quad(q(-.032,-.19),q(.032,-.19),q(.011,.91),q(-.011,.91),col);b.end();b.glow=null;b.bone=0;
 if(i===0){
   // Separate red reference hand, set to this car's limiter.
   const t=luAngle173(0,carById('lugger_18').redline/10000);
   const Q=(a,h)=>q(a*Math.cos(t)-h*Math.sin(t),a*Math.sin(t)+h*Math.cos(t),.0014);
   b.begin('index',back,false);b.quad(Q(-.036,0),Q(.036,0),Q(.01,.91),Q(-.01,.91),[.72,.012,.004]);b.end();
 }
 ckCyl(b,P(0,0,.0018),P(0,0,.005),.0044,i===0?metal:dark,9,true);
 return {pos,rot:[0,Math.PI,0]};
}
// Black moulded instrument hood and a recessed second panel under a metal rail.
// Local offsets are in mm, increasing to the right and towards the driver.
function luPanel173(b,I,xd,y,z,floor,CR,xf,pivots){
 const black=xeInk165,rubber=xeRub165,grey=[.033,.035,.04],felt=[.067,.068,.079],
   silver=[.43,.444,.459],steel=[.151,.166,.176],crimson=[.56,.007,.003],amber=[.72,.159,.004];
 const P=(x,h,d)=>[xd-x*.001,y+h*.001,z-d*.001];
 const box=(x,h,d,w,H,l,k)=>ckBox(b,P(x,h,d),[w*.001,H*.001,l*.001],k);
 const rod=(a,c,r,k,n=7,cap=true)=>ckCyl(b,P(...a),P(...c),r*.001,k,n,cap);
 const pin=(x,h,a,d,r,k,n=7)=>rod([x,h,a],[x,h,d],r,k,n);
 const quad=(k,v,ref=P(312,-82,-40),name='panel')=>{b.begin(name,ref,false);b.quad(...v.map(q=>P(...q)),k);b.end()};
 const label=(index,x,h,d,w=49,H=11)=>{
   b.dial=p=>[(index%8*128+64+(xd-x*.001-p[0])*122000/w)/1024,1-((index>>3)*64+416+(y+h*.001-p[1])*46000/H)/512,39,.52];
   quad(I.face,[[x-w/2,h-H/2,d],[x+w/2,h-H/2,d],[x+w/2,h+H/2,d],[x-w/2,h+H/2,d]],P(x,h,d-3),'legend');b.dial=null;
 };
 // The twin eyebrows stand proud of the flat panel above the column.
 box(325,-89,-57,1038,156,117,black);
 const brow=[[-205,-29,23],[-192,-18,45],[-164,-5,62],[-124,5,71],[-91,7,76],[-60,12,79],[-34,20,81],[0,14,82],[34,20,81],[60,12,79],[100,9,77],[139,5,71],[171,-6,52],[189,-11,37],[223,-12,28],[538,-14,26],[733,-20,20],[809,-22,18],[844,-31,12]];
 const section=([x,h,d])=>{
   const inset=Math.pow(Math.abs(x-327)/533,3),f=-173+83*inset;
   return [[x,-9-6*inset,f],[x,h-5,-42],[x,h,d-12],[x,h-1,d-4],[x,h-5,d],[x,h-13,d],[x,h-18,d-7],[x,h-21,1],[x,-60,1]];
 };
 const row=brow.map(section);
 for(let i=1;i<row.length;i++){
   const a=row[i-1],c=row[i];
   for(let j=0;j<8;j++)quad(j<4?grey:j<6?rubber:black,[a[j],c[j],c[j+1],a[j+1]],j<3?P(320,-1810,1):j<5?P(a[j][0],-33,-1460):j<7?P(a[j][0],1730,0):P(a[j][0],-30,-1460),'hood');
 }
 for(const i of [0,row.length-1]){
   const v=row[i];for(let j=1;j<8;j++){
     b.begin('cap',P(320,-85,-16),false);b.tri(P(...v[0]),P(...v[j]),P(...v[j+1]),grey);b.end();
   }
 }
 // Felt cover reaches the curved lower windscreen seal.
 const scuttle=[[-232,28],[-171,-24],[-88,-66],[16,-103],[164,-148],[327,-161],[490,-148],[638,-103],[742,-66],[825,-24],[886,28]];
 for(let i=1;i<scuttle.length;i++){
   const [x,a]=scuttle[i-1],[q,h]=scuttle[i];
   const V=(x,u)=>[x,-9-8*Math.pow(Math.abs(x-327)/533,3),u];
   quad(grey, [V(x,a-37),V(q,h-37),V(q,8),V(x,8)],P(x,-700,0),'shelf');
 }
 for(const x of [77,577]){
   for(let j=0;j<4;j++){
     const u=-100+j*7;box(x,-8,u,121,2,4,black);
   }
 }
 // Deep pods around the two main instruments; the middle three share a triangular plate.
 for(const [x,r] of [[-104,59],[104,66]]){
   pin(x,-85,1,22,r+6,rubber,32);pin(x,-85,21,25,r+2,grey,32);
 }
 box(0,-61,11,132,130,22,grey);box(0,-97,14,75,74,17,grey);
 for(const s of [-1,1]){
   pin(s*49,-114,22,25,3,silver);
   pin(183*s,-85,2,9,9,steel,12);pin(183*s,-85,9,13,6,black,10);
   rod([s*184,-85,13],[s*189,-86,62],2.3,silver);
 }
 box(0,-149,15,97,31,28,rubber);
 const indicator=(x,h,d,c,n)=>{
   pin(x,h,d,d+4,6,steel,10);
   b.glow=[...c,n];pin(x,h,d+4,d+7,4.6,c,10);b.glow=null;
 };
 indicator(-42,-73,22,amber,2);indicator(-26,-69,22,[.03,.39,.087],2);
 indicator(42,-73,22,[.1,.18,.65],3);indicator(26,-69,22,crimson,4);
 // Steering shroud, signal and lighting stalks.
 ckCyl(b,xf([0,0,.081]),xf([0,0,.181]),.035,black,14,true);
 for(const s of [-1,1]){
   const p=xf([s*.031,0,.106]),a=xf([s*.122,.005,.069]),q=xf([s*.162,.007,.052]);
   ckCyl(b,p,a,.004,steel,7,true);ckCyl(b,a,q,.009,rubber,10,true);
 }
 box(499,-65,5,628,86,8,grey);box(505,-21,26,628,5,9,silver);
 box(496,-111,10,624,5,13,steel);box(499,-155,5,633,7,8,black);
 for(const x of [200,311,457,803])for(const h of [-34,-97])pin(x,h,9,13,2.7,silver);
 for(const [x,h,r,c] of [[207,-48,7,black],[225,-48,9,rubber],[211,-78,12,crimson],[231,-78,5,black]]){
   pin(x,h,9,13,r+1,steel);pin(x,h,13,22,r,c,10);
 }
 for(const [h,c,ch] of [[-45,amber,2],[-80,crimson,5]]){
   indicator(315,h,10,c,ch);label(h===-45?13:14,345,h-9,11,42,12);
   pin(348,h+3,11,18,5,silver);rod([348,h+3,18],[350,h+6,36],2.7,steel);
 }
 // The lower bank is reachable below the panel lip. Red master handle at right.
 for(const [i,x] of [215,267,311,363,413,464].entries()){
   label(i,x,-123,9,i===0?59:42,13);
   if(i===0||i===3||i===5){
     pin(x,-146,4,11,8.7,silver,9);pin(x,-146,11,20,5,steel);
     pin(x,-146,20,36,9.8,i===5?crimson:black,10);
     pin(x,-146,36,37,4.5,i===5?amber:grey);
   }else{
     box(x,-145,10,25,21,10,steel);box(x,-144,16,23,19,7,rubber);
     box(x,-150,21,19,6,6,i===2?grey:black);
   }
 }
 pin(523,-143,3,28,17,black,12);pin(523,-143,28,51,12,crimson,12);
 box(534,-143,54,52,11,7,crimson);label(7,528,-120,10,59,13);
 // Open padded pocket with two chrome pulls.
 box(681,-136,10,213,34,19,black);box(681,-126,20,202,5,6,grey);
 box(681,-159,32,219,7,51,rubber);
 for(const x of [629,734])pin(x,-138,19,26,4,silver);
 // Period counter box and flexible map light.
 const nx=673;
 box(nx,-62,35,205,97,58,black);box(nx,-62,65,199,93,5,steel);box(nx,-62,69,194,89,5,rubber);
 label(10,nx,-27,72,76,14);
 for(let i=0;i<2;i++){
   const h=-49-i*33;
   box(nx,h,73,113,26,5,silver);box(nx,h,76,110,23,2,black);
   b.dial=p=>[.5+(xd-nx*.001-p[0])/.107,.5+(p[1]-y-h*.001)/.020,15+i,3];
   quad(I.face,[[nx-53.5,h-10,78],[nx+53.5,h-10,78],[nx+53.5,h+10,78],[nx-53.5,h+10,78]],P(nx,h,60),'trip');
   b.dial=null;
   for(const s of [-1,1]){pin(nx+s*75,h,70,84,9,steel);pin(nx+s*75,h,83,93,7,s<0?crimson:black)}
 }
 for(const x of [394,475]){
   pin(x,-63,11,24,36,silver,20);pin(x,-63,24,29,33,black,20);
   // Second pair of clock faces for the co-driver.
   for(let j=0;j<12;j++){
     const a=j*Math.PI/6,u=Math.sin(a),v=Math.cos(a);
     rod([x+u*26,-63+v*26,30],[x+u*30,-63+v*30,30],.85,silver,4,false);
   }
   const clock=x===394?0:1;
   b.bone=11+clock;
   b.glow=[.64,.58,.413,1];
   quad(silver,[[x-1.3,-70,31],[x+1.3,-70,31],[x+.6,-36,31],[x-.6,-36,31]],P(x,-63,0),'stopwatch');
   b.bone=0;b.glow=null;
   pivots.push({pos:P(x,-63,31),rot:[0,Math.PI,0],dial:15+clock});
   pin(x,-63,29,33,2.6,silver);pin(x,-23,10,17,4,steel);
 }
 const lamp=[[804,-87,20],[807,-64,85],[808,8,122],[787,54,145],[752,63,160],[701,49,186]];
 for(let j=1;j<lamp.length;j++)rod(lamp[j-1],lamp[j],4,rubber);
 rod(lamp[5],[695,17,196],13,black,10);b.glow=[.85,.6,.29,1];rod([695,17,196],[694,15,197],11,[.53,.51,.42],10);b.glow=null;
 // Carpeted tunnel, vinyl edging, rubber pleats and lever gate.
 const t=(x,h,Z,w,H,l,k)=>ckBox(b,[x,floor+h,Z],[w,H,l],k);
 t(0,.061,.393,.183,.107,.898,grey);
 t(0,.111,.356,.157,.015,.767,rubber);
 for(const s of [1,-1])t(s*.083,.117,.36,.005,.006,.774,steel);
 const L=CR.leverBase;
 for(let i=0;i<5;i++)ckBox(b,[L[0],floor+.125+i*.009,L[2]],[.124-i*.022,.012,.115-i*.019],i%2?black:grey);
 // Fit the footwell lining to the existing front partition.
 ckBox(b,[0,.381,1.197],[.708,.374,.008],grey);
 ckBox(b,[0,.267,-.314],[1.012,.131,.012],grey);
 for(const q of CR.rests){
   const a=q.c,d=q.w;
   for(let i=-3;i<=3;i++){
     const p=cv3.at(a,[1,0,0],q.Y,q.N,i*d/4,-.062,.006);
     ckCyl(b,p,cv3.madd(p,q.Y,.124),.0025,steel,5,false);
   }
 }
 for(const s of [-1,1]){
   ckBox(b,[s*.462,.411,.914],[.213,.384,.015],felt);
   ckBox(b,[s*.579,.342,.791],[.016,.26,.242],grey);
 }
}
function luEra173(e){
 return {...e,hub:.434,wheel:{...e.wheel,r:.165,t:.015,dish:.041,style:'dish',mark:true},tilt:.315};
}
function luWheel173(g,W,wl,wd,bone,lo){
 const face=[.028,.029,.033],back=[.009,.01,.012],chrome=[.342,.362,.37],z=W.dish;
 const X=wd([1,0,0]),Y=wd([0,1,0]);
 const boss=(x,y,rings,n,k)=>g.loft(rings.map(([d,r])=>({c:wl(x,y,z+d),X,Y,rx:r,ry:r,k,w:bone,rh:.41})),n,false,true);
 for(const angle of [.061,Math.PI-.061,-Math.PI*.5]){
   const a=Math.cos(angle),b=Math.sin(angle);
   const cross=(r,h,d)=>[[-h,0],[h,0],[h,.005],[-h,.005]].map(([l,t])=>g.v(wl(r*a-l*b,r*b+l*a,d+t),t?back:face,.48,bone));
   const bars=[cross(.028,.036,z-.01),cross(.057,.023,z-.013),cross(.084,.018,.012),cross(.124,.016,.002),cross(.159,.022,-.004)];
   for(let j=1;j<bars.length;j++)for(let i=0;i<4;i++){
     let l=bars[j-1],r=bars[j],k=(i+1)%4;g.quad(l[i],l[k],r[k],r[i]);
   }
 }
 const n=lo?12:24;
 boss(0,0,[[-.009,.053],[-.016,.053],[-.019,.049]],n,face);
 boss(0,0,[[-.019,.03],[-.021,.028]],n,chrome);
 boss(0,0,[[-.021,.026],[-.027,.025]],n,back);
 boss(0,0,[[-.027,.018],[-.028,.016]],n,[.092,.097,.105]);
 for(let j=0;j<6;j++){
   const a=j*Math.PI/3,x=.04*Math.cos(a),y=.04*Math.sin(a);
   boss(x,y,[[-.019,.004],[-.021,.0036]],6,chrome);
   if(!lo)boss(x,y,[[-.021,.002],[-.0215,.0019]],6,back);
 }
 // Two gold chevrons on the lower arm of the black wheel.
 for(const d of [-1,1]){
   const v=(x,h)=>g.v(wl(x*d,-h,.022-(h-.068)*.63),[.89,.534,.039],.53,bone);
   g.quad(v(.001,.069),v(.011,.064),v(.011,.068),v(.001,.073));
 }
}
function luShift173(g,o,bi,L,lo){
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],fix=[[bi.Fix,1]],silver=[.45,.455,.46],black=[.014,.015,.018];
 const shaft=(p,q,d,bone,n=9)=>{
   const a=cv3.sub(q,p),t=cv3.norm(a),u=cv3.norm(cv3.cross(t,X)),v=cv3.cross(t,u);
   g.loft(d.map(([l,r,k])=>({c:cv3.madd(p,t,l),X:u,Y:v,rx:r,ry:r,k,w:[[bone,1]],rh:.41})),lo?6:n,true,true);
 };
 const R=o.leverBase,T=o.leverTop,l=cv3.len(cv3.sub(T,R));
 shaft(R,T,[[0,.017,black],[.04,.01,black],[.043,.006,silver],[l-.035,.005,silver]],bi.Lever);
 shaft(R,T,[[l-.044,.012,black],[l-.014,.022,black],[l+.009,.024,black],[l+.021,.018,black],[l+.022,.015,silver],[l+.023,.012,[.012,.091,.237]]],bi.Lever,14);
 const hb=o.hb,ln=cv3.len(cv3.sub(hb.top,hb.base));
 g.box(hb.base,X,Y,Z,[.012,.022,.045],L.bracket,.45,fix);
 shaft(hb.base,hb.top,[[0,.011,black],[ln-.119,.009,black],[ln-.111,.016,black],[ln-.01,.016,black],[ln,.014,black],[ln+.002,.006,silver],[ln+.012,.005,silver]],bi.HB);
 for(let i=0;i<3;i++){
   const p=o.pedals[i],k=bi['Pedal'+i],w=[[k,1]],h=i===2?.057:.036,r=i===2?.023:.035;
   shaft(p.hinge,p.pad,[[0,.009,L.bracket],[cv3.len(cv3.sub(p.pad,p.hinge)),.006,L.bracket]],k,6);
   g.box(p.pad,X,p.Y,p.N,[r,h,.006],i===2?silver:black,.53,w);
   for(let j=-2;j<=2;j++)g.box(cv3.at(p.pad,X,p.Y,p.N,j*r*.33,0,.007),X,p.Y,p.N,[.002,h-.004,.0017],i===2?L.bracket:[.066,.067,.07],.7,w);
 }
 for(const p of o.rests)g.box(p.c,X,p.Y,p.N,[p.w,.08,.005],L.bracket,.6,fix);
}
function luBucket173(h,t){
 return [[0,.182,.067],[.091,.174,.142],[.166,.167,.153],[.241,.166,.133],
   [h-.104,.18,.116],[h-.051,.197,.112],[h+.002,.207,.099],
   [h+.047,.172,.074],[h+.09,.115,.035],[t-.057,.107,.028],[t-.022,.093,.033],[t,.076,.028]];
}
// Raised vinyl pleats and welting follow the same seat profile as the
// character. Their coordinate frame is the inclined seat back.
function luUpholstery173(g,O,rows,o,sd,limit,outMax,steps,w){
 const k=[.026,.029,.036],welt=[.058,.063,.074],pad=[.008,.01,.012];
 const line=(A,B,r,c)=>{
   const t=cv3.norm(cv3.sub(B,A)),X=cv3.norm(cv3.cross(t,Math.abs(t[0])>.9?[0,1,0]:[1,0,0])),Y=cv3.cross(t,X);
   g.loft([A,B].map(q=>({c:q,X,Y,rx:r,ry:r,k:c,w,rh:.52})),5,false,false);
 };
 const puff=(at,n)=>{
   for(let i=0;i<n;i++){
     let u;
     for(const [t,h] of [[.01,.001],[.14,.007],[.5,.009],[.86,.007],[.99,.001]]){
       const q=[-1,-.86,0,.86,1].map(a=>g.v(at(a,(i+t)/n,h*(1-.48*a*a)),t<.12||t>.88?pad:k,.79,w));
       if(u)for(let j=1;j<q.length;j++)g.quad(u[j-1],u[j],q[j],q[j-1]);u=q;
     }
   }
 };
 if(!g.lod){
   puff((a,t,h)=>O(a*.127,.085+t*.358,.011+a*a*.006+h),8);
   puff((a,t,h)=>[o.x+.123*a,o.cushion+.005+.005*a*a+h-.011*t**5,o.back+.108+t*(o.front-o.back-.119)],7);
 }
 for(const s of [-1,1]){
   let last;
   for(const [v,r,d] of rows){
     const A=O(s*(Math.min(r,s>0?outMax-.028:r)+.002),v,d+.003);
     if(last)line(last,A,.0036,welt);last=A;
   }
   last=null;
   for(const [u,h,d] of steps){
     const A=[o.x+sd*s*((s>0?limit:.225)-.024),o.cushion+h-d,o.back+.02+u*(o.front-o.back-.02)];
     if(last)line(last,A,.0032,welt);last=A;
   }
 }
}
function luCage173(b,I,N,F,at,tube,n,y){
 const foam=[.023,.024,.028],tape=[.006,.007,.009];
 for(const s of [1,-1]){
   for(const foot of [N.foot,N.aFoot]){
     const p=at(foot,s);ckBox(b,[p[0],y+.018,p[2]],[.062,.017,.064],xeDull165);
     for(const t of [-1,1])ckCyl(b,[p[0]+.025*t,y+.025,p[2]+.028],[p[0]+.025*t,y+.031,p[2]+.028],.007,tape,6,true);
     ckCyl(b,[p[0],y+.022,p[2]],[p[0],y+.069,p[2]],.025,I.cage,9,false);
   }
   const f=F[s],leg=[f.aBase,...f.leg,f.aTop];
   for(let i=1;i<leg.length;i++){
     const a=at(leg[i-1],s),d=at(leg[i],s);
     ckCyl(b,a,d,.029,foam,9,false);
     for(const t of [.06,.53,.92])ckCyl(b,cv3.lerp(a,d,t),cv3.lerp(a,d,t+.038),.0305,tape,9,false);
   }
   tube(at(N.aFoot,s),at(N.foot,s),.016,I.cage,n);
 }
 const bar=cv3.lerp(N.foot,N.top,.645);
 tube(at(bar,1),at(bar,-1),.017,I.cage,n);
}
// Follow the existing roof rather than dropping a flat ceiling through it.
function luLiner173(b,rows,a,R){
 const felt=[.039,.04,.046],ink=[.011,.013,.016],dark=[.019,.02,.024],blue=R.look.belt;
 const sample=(row,j,s,t)=>{const v=row.pts[j];return [s*v[0]*.000993,.001*(v[1]-t),a-.001*v[2]]};
 const roof=rows.filter(q=>q.u>=974&&q.u<=1755),down=p=>[p[0],p[1]+1,p[2]];
 for(const s of [1,-1]){
   b.begin('headlining',down,false);
   for(let i=1;i<roof.length;i++)for(let j=13;j<20;j++){
     const v=roof[i-1],w=roof[i],p=sample(v,j,s,11),q=sample(v,j+1,s,11),r=sample(w,j+1,s,11),t=sample(w,j,s,11);
     const fold=(a,c)=>a.map((v,k)=>v+.12*(c[k]-v)-(k===1?.002:0));
     const u=fold(p,t),l=fold(q,r);
     b.quad(p,q,l,u,dark);b.quad(u,l,r,t,felt);
   }
   b.end();
   ckBox(b,[s*.603,.441,-.248],[.02,.491,.159],dark);
   ckBox(b,[s*.609,.242,.258],[.058,.082,.882],ink);
   ckBox(b,[s*.541,.601,.762],[.044,.223,.106],dark);
   // Blue straps carry on from the two shoulder slots to the cross tube.
   for(const t of [-1,1]){
     const pos=(z,y,d)=>[s*R.xd+t*.072+d,y,z];
     b.begin('webbing',[0,.4,0],false);
     b.quad(pos(-.119,.688,-.024),pos(-.119,.688,.024),pos(-.348,.727,.024),pos(-.348,.727,-.024),blue);
     b.end();
   }
 }
 // The felt-covered parcel shelf behind the seats and two helmet wells.
 ckBox(b,[0,.799,-.394],[1.02,.088,.016],dark);
 ckBox(b,[0,.843,-.428],[.972,.012,.147],felt);
 for(const x of [-.485,0,.485])ckBox(b,[x,.868,-.427],[.01,.055,.138],dark);
 // A strapped bottle sits across the passenger floor.
 const cyl=(x,X,r,k)=>ckCyl(b,[x,.251,.761],[X,.251,.761],r,k,12,true);
 cyl(-.433,-.145,.046,[.393,.405,.413]);
 cyl(-.38,-.194,.047,[.52,.017,.006]);
 for(const x of [-.404,-.174])cyl(x-.009,x+.009,.049,ink);
 cyl(-.146,-.126,.019,[.13,.137,.146]);cyl(-.128,-.113,.012,[.58,.391,.12]);
 ckBox(b,[-.145,.279,.764],[.088,.009,.022],[.69,.023,.006]);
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
   cyl([417,248,2941],[418,248,3002],33,iron,12);
   cyl([418,248,2996],[418,248,3005],35,chrome,12);
   cyl([418,248,3005],[418,248,3007],29,ink,12);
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
 // Bonded inner skins and folded edges. Build from the same seam vertices
 // as the outer lid so that the hinge never leaves the lining behind.
 for(const [n,lo,hi] of [[1,-560,425],[2,2482,2954]])mount(n===1?'hoodInner':'deckInner',n,'',()=>{
   const inside=[0,20,1.38],felt=n===2?[.107,.121,.138]:[.009,.064,.171];
   const q=range(lo,hi),idx=n===1?[14,15,17,19,20]:[14,15,17,20];
   for(const s of sides){
     const v=(i,j,h=6)=>{const p=mirror(q[i].pts[idx[j]],s);return [p[0],p[1]-h,p[2]]};
     for(let i=1;i<q.length;i++)for(let j=1;j<idx.length;j++){
       const a=v(i-1,j-1),b=v(i,j-1),c=v(i,j),d=v(i-1,j);
       const border=j===1||i===1||i===q.length-1;
       plate([a,b,c,d],border?blue:felt,inside,'lining');
       if(j===1)plate([a,b,v(i,0,0),v(i-1,0,0)],rub,[0,.58,0.27],'hem');
       if(i===1)plate([a,d,v(0,j,0),v(0,j-1,0)],blue,[0,.58,n===1?1.46:-1.36],'hem');
       if(i===q.length-1)plate([b,c,v(i,j,0),v(i,j-1,0)],blue,[0,.58,n===1?1.46:-1.36],'hem');
     }
     const bolt=n===1?v(0,1,4):v(0,2,4);
     cyl([bolt[0]-17,bolt[1]-5,bolt[2]],[bolt[0]+17,bolt[1]-5,bolt[2]],7,alloy,7);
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
    // Blue moulded diagonal door pull and recessed black vinyl card.
    // All of the insert, crank and trim follow the door hinge.
    const surround=[[520,352],[572,717],[767,738],[1482,738],[1474,532],[1337,286],[623,281]];
    const lining=[.012,.014,.017],seatBlue=[.012,.082,.238];
    const card=(p,t,d)=>P(s*d,510+(p[1]-510)*t,991+(p[0]-991)*t);
    B.begin('innerCard',P(827*s,510,991),false);
    for(let i=0;i<surround.length;i++){
      const a=surround[i],b=surround[(i+1)%surround.length];
      B.quad(card(a,1,694),card(b,1,694),card(b,.922,650),card(a,.922,650),blue);
      B.tri(card(a,.922,650),card(b,.922,650),P(648*s,510,991),lining);
    }
    B.end();
    const brace=[[729,661,630],[776,624,628],[931,550,606],[1174,442,610],[1310,397,624],[1386,390,630]];
    for(let j=1;j<brace.length;j++){
      const [u,h,x]=brace[j-1],[v,k,w]=brace[j];
      plate([[x*s,h+19,u],[w*s,k+19,v],[w*s,k-24,v],[x*s,h-24,u]],seatBlue,outside);
      plate([[x*s,h+19,u],[w*s,k+19,v],[650*s,k+37,v],[650*s,h+37,u]],blue,up);
      plate([[x*s,h-24,u],[w*s,k-24,v],[650*s,k-42,v],[650*s,h-42,u]],seatBlue,P(646*s,800,(u+v)*.5));
    }
    box(642*s,682,816,21,51,93,ink);
    cyl([643*s,680,791],[614*s,680,791],18,alloy,8);
    cyl([614*s,680,791],[607*s,699,857],8,chrome);
    cyl([647*s,596,1156],[626*s,596,1156],17,iron,10);
    cyl([626*s,596,1156],[626*s,621,1246],7,alloy);
    cyl([630*s,621,1246],[600*s,621,1246],12,ink);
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

// Lugger 18 • 1973 type 844 installation. All point tables use mm in
// the body frame. Positive X is the driver's left, positive Z forward.
// Core castings ride in the normal body batch. Small fittings are built
// on demand into the same deformable workshop mesh as the other cars.
function luBay174(B,service,out){
 const prev=[B.tag,B.unit],part=k=>{B.tag=k;B.unit='lu174.'+k};
 const black=[.007,.009,.012],rub=[.018,.021,.026],wall=[.033,.039,.044],steel=[.115,.134,.149],
 zinc=[.248,.263,.282],alloy=[.412,.455,.465],bright=[.694,.7,.68],brass=[.575,.322,.083],
 blue=[.009,.129,.478],edge=[.015,.212,.654],navy=[.006,.031,.112],green=[.043,.211,.139],
 red=[.64,.024,.009],orange=[.86,.068,.015],ivory=[.69,.632,.454],ceramic=[.592,.588,.55];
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
 const ends=[-1,1],centres=[-1090,-1180,-1270,-1360],carbs=[-1135,-1315];
 const collect=[-253,337,-1327],down=[collect,[-237,317,-1381],[-225,301,-1430],[-221,213,-1496],[-221,205,-1523],[-221,220,-1552]];
 const tilt=.12,ca=Math.cos(tilt),sa=Math.sin(tilt);
 const tyre=(x,y,z)=>[x,438+y*ca-z*sa,1558+z*ca+y*sa],axis=[0,ca,sa];
 const rotor=(a,r,y)=>tyre(Math.cos(a)*r,y,Math.sin(a)*r);
 const bank=[275,468,1299],tank=[-285,463,1294];
 if(!service){
   part('front tray');
   box([0,312,1534],[680,10,544],wall,[.12,0,0]);
   box([0,401,1866],[588,253,50],black);
   box([0,535,1866],[602,24,61],steel);
   box([0,626,1197],[700,68,25],rub);
   box([0,519,1221],[387,201,10],wall);
   box([0,603,-937],[786,192,14],rub);
   for(const s of ends){
     box([s*334,442,1618],[26,171,435],rub);
     rod([s*418,468,1344],[s*418,586,1344],35,wall);
   }
   part('spare');
   // Dish, bead and iron well are separate rings so the wheel is hollow.
   const sec=[[171,-77],[228,-78],[256,-73],[268,-55],[268,57],[254,74],[228,80],[174,79],[171,68],[171,-77]];
   B.begin('carcass',null,true,true);
   for(let i=0;i<24;i++)for(let j=1;j<sec.length;j++){
     const P=(a,h)=>M(rotor(Math.PI*a/12,...sec[h]));
     B.quad(P(i,j-1),P(i,j),P(i+1,j),P(i+1,j-1),j===4?rub:black);
   }
   B.end();
   lathe(tyre(0,0,0),axis,[[-74,166,wall],[-69,175,steel],[81,175,zinc],[84,168,bright],[78,160,alloy],[51,152,zinc],[-32,147,steel],[-32,125,black]],24);
   part('battery');box(bank,[142,168,152],wall);box([275,555,1299],[152,17,154],rub);
   part('washer');casting(-285,1294,[[379,55,54,10,wall],[544,56,54,9,ivory],[561,42,40,7,ivory]]);
   cap([-285,560,1294],35,17,rub,10);
   part('rear frame');
   for(const s of ends){
     box([s*401,625,-756],[71,41,340],wall);
     rod([s*403,434,-756],[s*403,623,-756],48,rub);
     rod([s*368,243,-581],[s*413,604,-800],22,wall,7);
     box([s*407,435,-1202],[40,99,507],rub);
   }
   box([0,393,-1494],[742,46,55],wall);
   box([0,540,-1545],[776,158,24],rub);
   part('type 364');
   lathe([0,309,-995],Z,[[0,132,zinc],[35,132,alloy],[135,89,zinc],[204,85,steel],[345,93,zinc],[465,71,zinc],[519,42,steel]],10);
   part('type 844');
   casting(-19,-1224,[[259,82,177,25,steel],[296,105,208,12,zinc],[425,110,225,15,zinc],[433,116,227,12,steel],[518,116,227,12,alloy]]);
   casting(-35,-1224,[[518,96,220,11,black],[525,98,222,12,steel],[531,95,219,13,edge],[579,91,216,13,blue],[590,87,212,17,blue],[597,81,206,20,blue],[600,72,198,22,blue]]);
   part('intake');
   for(const z of carbs)casting(203,z,[[457,62,72,12,steel],[539,62,72,12,zinc],[552,53,65,12,alloy]]);
   for(const z of centres)rod([91,490,z],[155,490,z],27,alloy,7);
   part('primary');
   for(let i=0;i<4;i++){
     const z=centres[i],x=[-307,-267,-217,-176][i],d=[-38,-14,17,40][i];
     line([[-129,489,z],[x+31,488,z],[x+8,482,z],[x-8,462,z-2],[x-12,426,z+d*.2],[x-9,399,z+d*.54],[-260+d,359,-1286+d],collect],19,ceramic,8);
   }
   part('collector');
   // Two flanges seat on opposite faces of the sloping rear floor.
   // Intersect each generator with the actual faceted floor so the
   // silencer neck follows its bend even at the panel crease.
   const [a,b]=down.slice(2,4),normalDir=norm(sub(b,a)),U=norm(cross(normalDir,Y)),V=cross(normalDir,U),faces=[];
   for(const p of B.parts)if(p.kind==='shell')for(let n=p.start;n<p.end;n++){
     const tri=[0,3,6].map(j=>B.p.slice(9*n+j,9*n+j+3).map(x=>x*1000));
     if(tri.every(p=>p[1]<325&&p[0]<5)&&tri.some(p=>p[2]<-1400)&&tri.some(p=>p[2]>-1510))faces.push(tri)
   }
   const surface=(p)=>{
     for(const [o,h,k] of faces){
       const u=sub(h,o),v=sub(k,o),r=sub(p,o),q=cross(normalDir,v),l=cv3.dot(u,q);
       if(Math.abs(l)<1e-8)continue;
       const c=cv3.dot(r,q)/l,d=cv3.dot(normalDir,cross(r,u))/l;
       if(c>=-1e-6&&d>=-1e-6&&c+d<=1.000001)return madd(p,normalDir,cv3.dot(v,cross(r,u))/l);
     }
     throw Error('Lugger collector outside rear apron');
   };
   line(down.slice(0,3),27,steel,8);line(down.slice(3),27,steel,8);
   const sleeve=(p,r)=>Array.from({length:8},(_,i)=>madd(madd(p,U,r*Math.cos(i*Math.PI/4)),V,r*Math.sin(i*Math.PI/4)));
   for(const s of ends){
     const rings=[sleeve(s<0?a:b,27),...[27,32,32].map((r,i)=>sleeve(a,r).map(p=>madd(surface(p),normalDir,s*(i===2?1.9:10))))];
     if(s>0)rings.reverse();
     B.begin('flange',null,true,true);
     for(let j=1;j<rings.length;j++)for(let n=0;n<8;n++){const w=(n+1)%8;
       B.quad(M(rings[j-1][n]),M(rings[j-1][w]),M(rings[j][w]),M(rings[j][n]),j===2?alloy:steel);
     }
     const top=rings.at(-1),foot=rings[0];
     for(let j=1;j<7;j++){
       B.tri(M(foot[0]),M(foot[j+1]),M(foot[j]),steel);
       B.tri(M(top[0]),M(top[j]),M(top[j+1]),steel)
     }
     B.end();
   }
   const runs=down.slice(1).map((p,i)=>[M(down[i]),M(p)]),tip=[.418,.248,-1.663];
   out.exhaust={ends:[tip],tips:[tip],runs,boxes:[[-.358,.361,.175,.291,-1.539,-1.655]],seq:runs.map(r=>[2,...r])};
   out.rear.push('transaxle','twin carburettors','4 into 1');
   out.tops169=[{z0:1.344,xt:.399,yT:.586},{z0:-.756,xt:.403,yT:.624}];
   [B.tag,B.unit]=prev;
   return {x0:-.341,x1:.398,y0:.259,top:.65,z0:-.994,z1:-1.452,axis169:'z',gb:{x0:-.14,x1:.14,z0:-.476,z1:-.995,y0:.14,top:.42}};
 }
 // Spare wheel • 13-inch alloy with a sunken three-stud hub. The tyre
 // lies on its sloping tray, with two rear ties and a tensioned nose cord.
 part('spare rim');
 const at=(a,r,h)=>M(rotor(a,r,h));
 lathe(tyre(0,0,0),axis,[[-50,64,steel],[-13,62,alloy],[21,66,alloy],[27,58,bright],[29,33,zinc],[27,29,rub],[16,27,wall]],18);
 for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   B.begin('spoke',M(rotor(a,106,16)),true);
   const rows=[[48,.352,28,4],[81,.184,34,12],[143,.145,55,26],[158,.166,60,31]];
   const vv=rows.map(([r,s,h,b])=>[at(a-s,r,b),at(a-s,r,h-4),at(a-s*.82,r,h),at(a+s*.82,r,h),at(a+s,r,h-4),at(a+s,r,b)]);
   for(let j=1;j<vv.length;j++)for(let d=0;d<6;d++){
     const l=vv[j-1],t=vv[j],u=(d+1)%6;B.quad(l[d],l[u],t[u],t[d],d===2?alloy:d===1||d===3?bright:zinc)
   }
   B.end();
   if(!(i%2)){
     lathe(rotor(a+.524,45,26),axis,[[0,10,steel],[4,10,zinc],[4,7,black]],8)
   }
   for(let j=0;j<3;j++)cap(rotor(a+j*.349,162,80),3.2,3,steel,6,axis);
 }
 part('spare rubber');
 for(let i=0;i<48;i++){
   const a=i*Math.PI/24;
   for(let s of ends){
     const q=[at(a,269,-51),at(a+.025,269,-51),at(a+.042,269,50),at(a+.015,269,50)];
     if(s>0){B.begin('tread',M(tyre(0,0,0)),false);B.quad(...q,wall);B.end()}
     B.begin('tread',M(tyre(0,0,0)),false);
     B.quad(at(a,269,51*s),at(a+.034,269,51*s),at(a+.054,250,76*s),at(a+.02,250,76*s),wall);
     B.end()
   }
   if(i%12<8){
     B.begin('tyre stamp',M(tyre(0,0,0)),false);
     B.quad(at(a,201,81),at(a+.082,201,81),at(a+.072,222,81),at(a-.01,222,81),[.043,.045,.047]);B.end()
   }
 }
 for(const [r,y,k] of [[186,80,wall],[232,80,wall],[172,85,bright]]){
   const path=Array.from({length:37},(_,i)=>rotor(i*Math.PI/18,r,y));line(path,1.85,k,4);
 }
 part('retainers');
 const eye=[-7,540,1576];
 lathe(tyre(0,0,0),axis,[[18,24,zinc],[31,24,alloy],[33,13,brass],[78,6,steel],[100,7,alloy]],8);
 for(const s of ends){
   let path=[eye,[s*101,548,1435],[s*152,548,1363],[s*180,526,1314],[s*185,494,1225]];
   for(const [dx,c] of [[-4,navy],[0,bright],[4,red]])line(path.map(([x,y,z])=>[x+dx,y,z]),2.64,c,5);
   band(path[2],path[3],.63,14,8,alloy,8);
   cap(path.at(-1),11,7,alloy,8);
 }
 line([eye,[0,532,1665],[0,509,1802],[0,537,1852],[0,558,1881]],4,bright);
 rod([-27,542,1576],[21,542,1576],5,steel,8);
 part('radiator');
 for(let i=-16;i<=16;i++)box([i*16,414,1839],[4,213,4],steel);
 for(let s of ends){
   box([s*277,416,1836],[24,243,15],zinc);
   box([s*224,549,1866],[21,7,64],alloy);
   stud([s*224,553,1866],6);
   hose([[s*291,484,1866],[s*317,483,1866],[s*330,466,1845],[s*330,395,1823],[s*326,263,1805]],14);
   box([s*319,583,1198],[57,48,19],steel);
 }
 lathe([-179,545,1865],Y,[[0,27,black],[8,30,alloy],[11,29,bright],[12,18,green]]);
 box([-179,559,1865],[69,5,11],bright);
 hose([[-180,550,1842],[-239,555,1816],[-283,537,1771],[-307,479,1742]],5);
 part('fresh air');
 for(let s of ends){
   line([[s*322,641,1216],[s*322,628,1319],[s*322,615,1387],[s*316,587,1422],[s*316,584,1526]],26,black,10);
   for(let j=0;j<8;j++)rod([s*322,640-j*1.8,1229+j*13],[s*322,639-j*1.8,1234+j*13],28,wall,10,false);
   line([[s*316,584,1526],[s*317,582,1638],[s*318,571,1711],[s*318,550,1767],[s*317,519,1797]],26,black,10);
   for(let j=0;j<32;j++){
     const z=1309+j*14, y=584-Math.max(0,z-1622)*.135-Math.max(0,z-1700)*.24;
     if(z<1400)continue;
     rod([s*316,y,z],[s*316,y-.3,z+5],27.6,wall,10,false)
   }
   band([s*316,584,1400],[s*316,584,1510],.27,13,29,zinc);
   box([s*347,527,1642],[7,69,347],wall);
 }
 // Place the battery below the fresh-air take-off. Period relay bank
 // and brake fluid pots occupy the narrow space ahead of the battery.
 part('battery fittings');
 for(let s of ends){
   const t=[275+47*s,563,1256];
   cap(t,14,13,brass,10);cap([t[0],574,t[2]],8,3,zinc);
   hose([[t[0],573,t[2]],[t[0]+s*23,576,1249],[t[0]+s*32,582,1237],[t[0]+s*35,597,1210]],5,s<0?red:black);
   box([275+37*s,565,1333],[47,3,41],s<0?bright:ivory);
   for(let i=0;i<4;i++)box([275+37*s,567,1320+7*i],[32-i*4,1,3],i===0?blue:zinc);
 }
 box([274,569,1296],[13,8,168],black);box([274,489,1376],[13,165,5],black);
 box([291,438,1429],[54,59,99],steel);
 for(let z of [1405,1452]){
   lathe([284,464,z],Y,[[0,16,steel],[12,22,alloy],[46,22,ivory],[49,23,steel],[54,23,zinc],[57,18,bright],[58,10,zinc]],10);
   hose([[281,433,z],[271,405,z],[267,368,z],[289,327,z-31]],4);
 }
 part('fuse panel');
 box([297,465,1535],[44,32,100],black);
 for(let j=0;j<6;j++){
   const z=1500+13*j;
   box([299,484,z],[22,7,9],[red,ivory,blue,orange,ivory,red][j]);
   line([[306,477,z],[320,482,z],[331,468,z-13],[332,430,z-55]],2.6,[black,red,brass][j%3],5);
 }
 part('washer fittings');
 box([-282,515,1351],[101,15,8],steel);
 hose([[-286,576,1294],[-288,593,1284],[-267,606,1253],[-233,603,1223]],4,ivory);
 box([-284,577,1294],[42,3,7],zinc);
 for(const s of ends){
   box([s*149,676,1186],[111,5,42],alloy);
   box([s*149,680,1186],[107,4,38],navy);
   for(let i=0;i<3;i++)box([s*149,682.6,1177+8*i],[70+i*9,1.4,2],alloy);
   for(let j of ends)stud([s*149+j*47,682,1186],3);
 }
 // Roll the bends of the high-tension leads around the plug towers.
 const lead=(pts,r,k,n=6)=>{
   const rail=[pts[0]];
   for(let j=1;j<pts.length-1;j++){
     const u=pts[j-1],v=pts[j],w=pts[j+1];
     const left=lerp(v,u,.33),right=lerp(v,w,.33);
     for(let t of [0,.33,.67,1])rail.push(lerp(lerp(left,v,t),lerp(v,right,t),t));
   }
   rail.push(pts.at(-1));line(rail,r,k,n)
 };
 // Type 844. Centreline of each plug follows the same bore pitch as
 // its port. The HT leads fan out from a single distributor at the box.
 part('rocker fittings');
 for(let z of [-1045,-1225,-1405])stud([-38,600,z],8,brass);
 for(const s of ends){
   box([-35+s*93,527,-1223],[6,5,403],edge);
   box([-35+s*96,520,-1223],[4,3,410],black);
 }
 lathe([-76,600,-1306],Y,[[0,32,navy],[4,31,blue],[17,28,blue],[23,23,edge],[25,12,blue]]);
 hose([[-77,617,-1307],[-113,632,-1290],[-151,631,-1269],[-225,625,-1231],[-310,614,-1193],[-356,581,-1148],[-369,531,-1099]],11);
 rod([-87,623,-1303],[-132,638,-1281],13,blue,9);
 part('pressure cap');
 box([-29,497,-1463],[176,96,39],alloy);
 lathe([-34,542,-1453],Y,[[0,36,zinc],[13,37,steel],[21,40,rub],[23,40,alloy],[30,38,bright],[31,31,green]],18);
 box([-34,577,-1453],[90,6,12],bright);
 cap([-34,579,-1453],8,4,steel,8);
 for(const s of ends)box([-34+s*42,572,-1453],[8,9,12],alloy);
 part('ignition');
 lathe([72,493,-1007],Y,[[0,33,steel],[66,37,zinc],[78,39,black],[112,38,[.187,.054,.015]],[120,32,[.14,.032,.009]]],12);
 for(let i=0;i<4;i++){
   const z=centres[i],a=i*Math.PI*.5,px=72+24*Math.cos(a),pz=-1007+24*Math.sin(a),x=-39;
   lathe([x,600,z],Y,[[0,25,blue],[4,22,edge],[6,18,black],[12,17,rub],[16,11,wall],[35,10,black],[38,7,wall]],10);
   rod([x,626,z],[x+23,630,z+7],8,rub,8);
   cap([px,609,pz],8,18,black);
   const u=22+i*23;
   lead([[px,625,pz],[px,645,pz-5],[u,649,-1054],[u+4,650-i*3,z+59],[u-5,648-i*4,z+28],[u-24,643-i*4,z+7],[x+18,629,z+6]],4.5,orange,7);
 }
 lead([[72,611,-1007],[72,647,-1004],[110,665,-990],[170,666,-978],[265,622,-968],[313,533,-980]],5,red);
 part('coil');
 lathe([313,426,-980],Y,[[0,33,steel],[66,34,alloy],[73,36,zinc],[88,32,black],[95,11,wall],[110,9,rub]]);
 cap([292,498,-1015],12,65,brass,8);
 rod([291,515,-1016],[312,508,-982],6,steel,8);
 hose([[357,487,-1450],[374,501,-1438],[383,555,-1376],[360,589,-1301],[350,591,-1122],[321,516,-988]],5,wall);
 part('rear side liners');
 for(const s of ends){
   box([s*418,536,-1182],[21,194,489],wall);
   box([s*417,635,-1208],[24,12,482],black);
   box([s*432,526,-1482],[36,176,121],rub);
   box([s*438,617,-1372],[20,17,108],steel);
   for(const z of [-1120,-1245,-1358])stud([s*416,641,z],5);
 }
 part('water outlet');
 hose([[-123,437,-1424],[-153,427,-1441],[-198,421,-1451],[-271,416,-1455],[-327,407,-1438],[-364,370,-1303],[-369,329,-1126],[-307,255,-1000],[-225,207,-846]],16);
 hose([[125,431,-1135],[179,426,-1129],[209,397,-1107],[225,333,-1067],[214,264,-1017],[202,218,-902]],14);
 
 line([[106,331,-1319],[119,358,-1355],[120,461,-1399],[106,513,-1421]],4,steel);
 cap([107,513,-1421],9,19,red);rod([96,532,-1421],[118,532,-1421],6,red);
 // Side-draught Weber pairs. Each float chamber serves two separate
 // inlet runners. Rubber couplings, clamp rings and common fuel gallery.
 part('DCOE runners');
 for(const z of centres){
   lathe([92,491,z],X,[[0,34,steel],[9,34,zinc],[13,28,alloy],[41,27,zinc],[44,33,steel],[49,33,rub],[54,35,black],[59,34,alloy],[63,28,alloy]],10);
   lathe([256,490,z],X,[[0,34,zinc],[16,33,alloy],[21,31,steel],[26,31,black],[31,30,zinc],[54,32,alloy],[61,35,bright],[64,40,alloy],[70,42,bright],[70,36,zinc],[61,31,steel],[43,26,rub],[31,24,black]],12);
   for(let d of ends)rod([130,517,z+17*d],[159,517,z+17*d],4,brass,6);
 }
 part('foam socks');
 for(let z of centres){
   lathe([323,490,z],X,[[0,40,wall],[10,44,black],[53,44,rub],[62,41,black],[67,34,rub],[70,21,black]],10);
   rod([329,490,z],[335,490,z],45,zinc,12,false);
 }
 for(const z of carbs){
   part('DCOE covers');
   casting(204,z,[[548,52,67,12,steel],[555,55,69,13,alloy],[564,52,66,14,alloy],[567,46,59,15,zinc]]);
   casting(192,z,[[566,32,36,10,steel],[571,30,35,9,alloy]]);
   for(const a of ends)for(const b of ends)stud([203+a*40,565,z+b*49],4);
   lathe([205,571,z],Y,[[0,19,brass],[2,18,bright],[4,14,brass],[9,11,brass],[10,8,alloy]],10);
   cap([205,580,z],3.6,6,brass,6);
   cap([240,566,z-32],12,9,brass,6);
   for(let s of ends){
     rod([196,574,z+7*s],[171,571,z+39*s],4,alloy,7);
     cap([159,543,z+s*38],6,15,steel,6);
     cap([159,559,z+s*38],5,6,brass,6);
     cap([139,522,z+s*51],5,21,zinc,7);
   }
   part('throttle linkage');
   cap([114,523,z],12,8,zinc);
   rod([112,534,z],[118,541,z+33],7,alloy);
   cap([118,543,z+33],4,5,brass,6);
   rod([230,506,z-87],[230,548,z-87],5,brass,8);
   rod([231,548,z-87],[178,525,z-95],5,zinc,7);
   hose([[272,549,z],[251,549,z],[244,536,z-13]],6,brass);
   cap([259,546,z],8,14,brass,6);rod([272,550,z],[257,550,z],8,brass,8);
 }
 rod([136,530,-1393],[136,530,-1043],4.5,steel);
 for(let j=0;j<9;j++)rod([152,526,-1243+j*4],[152,526,-1241+j*4],6,brass,6,false);
 rod([152,526,-1264],[152,526,-1188],3,steel);
 part('fuel');
 hose([[346,473,-1444],[313,540,-1390],[272,550,-1356],[272,550,-1315],[272,550,-1135],[269,559,-1075],[292,558,-1015]],6.5);
 for(const z of carbs)for(const s of ends)rod([272,550,z+s*14],[272,550,z+s*22],8,zinc,8,false);
 part('exhaust seals');
 for(const z of centres)rod([-133,489,z],[-147,489,z],26,steel,9);
 for(const [a,b] of [[0,1],[2,3]])band(down[a],down[b],.44,13,29,zinc);
 part('engine mounting');
 for(const s of ends){
   box([s*348,420,-848],[27,42,14],steel);
   rod([s*348,423,-841],[s*385,510,-825],10,steel);
   rod([s*348,418,-836],[s*348,418,-857],8,brass,6);
   box([s*355,488,-1407],[25,8,76],black);
   box([s*390,546,-1448],[42,8,104],rub);
   for(let i=0;i<3;i++)stud([s*392,549,-1486+i*33],4);
 }

 for(const s of ends){
   box([s*221,424,-1496],[97,17,75],rub);
   cap([s*221,431,-1496],32,9,black,12);cap([s*221,441,-1496],24,5,alloy,12);stud([s*221,445,-1496],9);
   rod([s*120,382,-1434],[s*222,415,-1493],17,steel);
   rod([s*340,257,-1021],[s*331,363,-1488],19,wall);
   rod([s*330,363,-1481],[s*298,395,-1492],21,zinc);
 }
 part('pulleys');
 for(const [y,r] of [[359,61],[486,35]])lathe([-29,y,-1459],[0,0,-1],[[0,r-7,steel],[24,r,wall],[29,r,zinc],[35,r-4,rub],[42,r,steel],[48,r*.54,wall],[54,11,alloy]],12);
 for(let s of ends)rod([-29+s*57,358,-1495],[-29+s*33,493,-1495],5,rub);
 part('oil circuit');
 rod([-369,459,-1231],[-369,561,-1231],34,steel,12);
 lathe([-369,558,-1231],Y,[[0,33,zinc],[9,32,steel],[14,28,bright],[21,27,brass],[22,19,zinc]],10);
 hose([[-368,547,-1240],[-383,549,-1314],[-364,502,-1426],[-311,456,-1481],[-226,448,-1481]],8);
 hose([[-373,503,-1204],[-375,490,-1140],[-342,425,-1081],[-299,414,-1022],[-238,360,-1001],[-125,358,-1065]],9);
 part('loom');
 box([337,452,-1459],[75,31,56],wall);
 for(let j=0;j<5;j++){
   const x=313+j*12;
   box([x,469,-1459],[8,6,29],[red,zinc,brass,zinc,red][j]);
   line([[x,468,-1442],[x+3,466,-1427],[367,445,-1404],[378,424,-1309]],2.4,[red,brass,black][j%3],5)
 }
 // Ahead of the engine, a tapered finned gearbox joins the backbone.
 part('gearcase');
 for(let j=0;j<6;j++)rod([0,309,-653+31*j],[0,309,-647+31*j],96-j*4,alloy,12);
 for(let s of ends){
   for(let t of [-1,0,1])rod([s*90,309+t*34,-646],[s*59,309+t*30,-488],5,zinc);
   lathe([s*110,280,-756],[s,0,0],[[0,87,steel],[14,87,zinc],[19,79,alloy],[23,75,steel],[35,63,zinc]],12);
   for(let i=0;i<8;i++){
     const a=i*Math.PI/4;rod([s*126,280+71*Math.cos(a),-756+71*Math.sin(a)],[s*139,280+71*Math.cos(a),-756+71*Math.sin(a)],6,alloy,6)
   }
   for(let i=0;i<4;i++)box([-20+s*103,360,-1059-100*i],[17,119,9],alloy);
   rod([s*137,248,-458],[s*292,188,-618],25,wall);
   rod([s*295,202,-954],[s*295,261,-1393],27,wall);
 }
 box([0,394,-586],[84,21,149],zinc);
 rod([0,404,-642],[0,406,-465],9,steel);
 part('bellhousing');
 for(let j=0;j<11;j++){
   const a=j*2*Math.PI/11,p=(s,d)=>[s*Math.cos(a),309+s*Math.sin(a),d];
   rod(p(131,-984),p(131,-967),5.5,alloy,6);
   rod(p(130,-965),p(83,-852),6,zinc,5);
 }
 [B.tag,B.unit]=prev;
}
// Use the stock simulated hub poses. Each pre-Bis half axle carries a
// separate coil and two shock eyes on a broad saddle, not a rotating CV.
function luHalfAxle174({i,q,qn,qb,z,ht,tube,damper,spring,mix,along,C}){
 const inner=qb(.144,.28,z),outer=qn(.082,0,0),ax=t=>mix(inner,outer,t);
 const part=(name,a,b,r,k,n=9)=>tube(a,b,r,k,{n,cap:true,lu174:name,wheel:i});
 part('bell',inner,ax(.16),.063,C.up);
 part('trumpet',ax(.136),outer,.039,C.arm,12);
 for(let t of [.02,.11,.15,.84,.90])part('flange',ax(t),ax(t+.023),t<.2?.068:.05,C.hat,12);
 part('bearing',ax(.9),q(.04,0,0),.061,C.up,12);
 const mount=(y,d)=>qn(ht-.447,y,d),seat=mount(.043,0),top=qb(.403,.624,z);
 part('perch',mount(.014,0),seat,.079,C.arm,14);
 part('bridge',mount(-.017,-.111),mount(-.017,.111),.026,C.arm);
 part('stop',top,along(top,seat,.052),.03,C.bush);
 spring(seat,along(top,seat,.013),.056,.008,5.5);
 for(let sd of [-1,1]){
   const lower=mount(-.017,.108*sd),upper=qb(.404,.612,z+.124*sd);
   part('lower eye',qn(ht-.414,-.017,.108*sd),qn(ht-.483,-.017,.108*sd),.022,C.up);
   part('upper eye',qb(.376,.612,z+.124*sd),qb(.443,.612,z+.124*sd),.021,C.bush);
   damper(lower,upper,.024);
   part('damper cuff',along(lower,upper,.03),along(lower,upper,.049),.026,C.hat);
 }
 const pivot=qb(.263,.201,z+.444),eye=qn(.16,-.037,.042);
 part('radius rod',eye,pivot,.019,C.arm);
 part('adjuster',mix(eye,pivot,.75),mix(eye,pivot,.89),.022,C.disc,6);
 part('tie',ax(.48),mix(eye,pivot,.45),.013,C.arm);
 part('pivot',qb(.219,.201,z+.444),qb(.307,.201,z+.444),.031,C.bush);
 return eye;
}
