const fs=require("node:fs"),path=require("node:path"),{chromium}=require("playwright");
const root=path.resolve(__dirname,'../../..');
async function lab(src=path.join(root,'index.html'),setup=true){
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-angle=swiftshader','--js-flags=--expose-gc']});
 try{
 const p=await b.newPage({viewport:{width:1152,height:648}});
 const failures=[];
 await p.addInitScript(()=>{localStorage.setItem('sr86.gfx','"vlow"');window.requestAnimationFrame=()=>1;});
 p.on('pageerror',e=>{failures.push(e.message);console.error('ERR',e.stack?.slice(0,550))});
 p.on('console',m=>{if(m.type()==='error'&&!/WebSocket/.test(m.text()))console.error('console',m.text().slice(0,370))});
 let body=fs.readFileSync(src,'utf8');
 if(setup===true)body=body.replace('\ninit();\n</script>','\nCarLights.init();\n</script>');
 await p.route('**/*',r=>{const u=r.request().url();
 if(u==='http://localhost/')return r.fulfill({body,contentType:'text/html'});
 if(u.includes('three.r128.min.js'))return r.fulfill({path:root+'/vendor/three.r128.min.js',contentType:'application/javascript'});
 if(u.endsWith('config.js'))return r.fulfill({body:''});return r.fulfill({status:200,body:''})});
 await p.goto('http://localhost/',{waitUntil:'domcontentloaded',timeout:320000});
 await p.evaluate(()=>{frame=()=>{};Gfx.level='high';Damage.mode='real';G.shake=0;G.T=null;Debris.group=new THREE.Group();Particles.spawn=()=>{};});
 return {b,p,failures};
 }catch(e){await b.close();throw e}
}
module.exports=lab;
if(!module.parent)(async()=>{
 const [,,script,dir,src=path.join(root,'index.html'),filter='',modes='h',...extra]=process.argv;
 const {b,p,failures}=await lab(src,true);
 try{
 const code=fs.readFileSync(script,'utf8');
 fs.mkdirSync(dir,{recursive:true});
 const index=await p.evaluate(()=>CARS.map(({id,cls,name,num,wb})=>({id,cls,name,num,wb})));
 fs.writeFileSync(dir+'/cars.json',JSON.stringify(index,null,1));
 const f=new RegExp('^('+filter+')$');
 await p.evaluate('window.proc=('+code+')');
 for(let a of index){
 if(filter&&![a.cls,a.id,a.num+''].some(v=>f.test(v)))continue;
 for(let mode of modes.split(',')){
 const out=dir+'/'+a.id+(mode==='h'?'':'_'+mode);

 const r=await p.evaluate(async params=>{Gfx.level=params.level;G.spec=carById(params.id);return await window.proc(params);},{...a,level:({h:'high',v:'vlow',l:'low',m:'medium'})[mode[0]],night:mode.endsWith('n'),mode,extra});
 const {files,log,...data}=r;
 for(const [key,v] of Object.entries(files||{}))fs.writeFileSync(out+key,Buffer.from(v,'base64'));
 fs.writeFileSync(out+'.json',JSON.stringify(data));
 console.log(a.num,mode,a.id,log||'ok');
 }
 if(a.num%6===0)await p.evaluate(()=>window.gc?.());
 }
 if(failures.length)throw Error(failures.join(' '));
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack?.slice(-800));process.exitCode=1});
