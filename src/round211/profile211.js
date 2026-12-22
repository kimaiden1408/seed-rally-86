// Polacca profile guides. Source pixels measured in the same crops as
// the point checks. Both builds use a single scale fixed by the axles.
const poGuides211=[
 [363.5,160,257.5,'#54f6ec',[
  [[274,87],[281,81],[294,76],[316,72],[333,70],[365,68],[397,68],[413,64],[467,25],[475,23],[493,21],[518,21],[546,22],[563,24],[575,27],[580,32],[620,74],[632,73],[657,75],[690,81],[707,86],[709,88],[709,103],[706,116],[697,129],[683,140],[666,139]],
  [[441,70],[474,31],[484,30],[520,30],[556,33],[570,35],[579,40],[607,72],[441,70]],
  [[466,70],[484,30]],[[556,33],[555,71]],[[276,87],[436,88],[565,89],[673,92],[708,95]],
  [[281,117],[289,134],[322,130],[330,109],[339,98],[350,94],[363,93],[376,94],[388,99],[395,108],[407,138],[579,140],[588,114],[600,102],[609,98],[621,97],[636,100],[649,110],[662,139]]
 ]],
 [172,310,350,'#ffdc76',[
  [[70,208],[79,202],[99,195],[136,189],[172,184],[218,181],[241,178],[257,167],[294,137],[311,125],[318,122],[337,119],[382,118],[412,119],[438,120],[454,122],[466,127],[479,139],[520,184],[539,181],[580,186],[621,192],[640,197],[640,210],[636,231],[629,246],[611,260],[591,266]],
  [[284,182],[321,135],[331,129],[355,128],[404,128],[437,131],[451,133],[460,136],[469,143],[506,182],[284,182]],
  [[310,182],[336,129]],[[437,131],[435,182]],[[71,209],[155,205],[287,204],[435,205],[583,208],[640,211]],
  [[80,239],[88,263],[112,266],[120,244],[130,227],[150,215],[172,211],[192,215],[209,226],[220,241],[230,276],[377,276],[464,275],[475,241],[488,223],[502,216],[522,212],[543,216],[561,228],[573,251],[582,267]]
 ]]
];
function poOverlay211(renderer,car,index,k,z,y){
 const [x0,y0,span,colour,lines]=poGuides211[index];
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 const W=canvas.width=renderer.domElement.width,H=canvas.height=renderer.domElement.height;
 const factor=W/(2*k),px=2.33*factor/span,axle=car.wheels[0].piv.position.z;
 const X=x=>W/2+(z-axle)*factor+(x-x0)*px,Y=h=>H/2+y*factor+(h-y0)*px;
 const ratio=Math.max(1,W/980);
 c.lineJoin='round';c.lineCap='round';
 c.beginPath();
 for(const pts of lines){
   for(const [i,[x,h]] of pts.entries())i?c.lineTo(X(x),Y(h)):c.moveTo(X(x),Y(h));
 }
 for(const x of [x0,x0+span]){
   c.moveTo(X(x)-7*ratio,Y(y0));c.lineTo(X(x)+7*ratio,Y(y0));
   c.moveTo(X(x),Y(y0)-5*ratio);c.lineTo(X(x),Y(y0)+5*ratio);
 }
 for(const [ink,d] of [['#0f293bd9',3.4],[colour,1.7]]){
   c.strokeStyle=ink;c.lineWidth=d*ratio;c.stroke();
 }
 const map=new THREE.CanvasTexture(canvas);map.encoding=THREE.sRGBEncoding;
 const overlay=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,2);
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false}));
 camera.position.z=1;overlay.add(plane);renderer.autoClear=false;renderer.render(overlay,camera);renderer.autoClear=true;
 map.dispose();plane.material.dispose();plane.geometry.dispose();
}
