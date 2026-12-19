from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, csv, os, tempfile
base=Path(__file__).resolve().parent
os.chdir(base)
src=(base/'Seed-Rally-86-155-Separation-Solo.html').read_text(encoding='utf-8')
assert src.count('\ninit();\n</script>')==1
with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
 tmp=Path(folder)/'index.html'
 tmp.write_text(src.replace('\ninit();\n</script>','\n</script>'),encoding='utf-8')
 browser=pw.chromium.launch(headless=True,executable_path=os.environ.get('CHROMIUM') or None,args=['--enable-unsafe-swiftshader'])
 page=browser.new_page()
 page.route('https://**/*',lambda r:r.abort())
 page.goto(tmp.as_uri(),wait_until='load')
 sys.argv=['check-separation.py','separation155.js','local-damage','hinges','corner','fittings','lamp','rip','off','scrape']
 import csv
 page.evaluate("()=>{CarLights.init();return true}")
 js=Path('separation155.js').read_text()
 with open(sys.argv[2]+'.csv','w') as fh:
  w=csv.writer(fh);w.writerow('class,id,kit,quality,scenario,actions,dents,lost_fittings,panels,broken_lamps,debris_triangles,legacy_slots,restore,result'.split(','))
  for i in range(32):
   for kit in ['day','night']:
    for case in sys.argv[3:]:
     r=page.evaluate(js,[i,case,kit]);w.writerow(r);fh.flush()
     if r[-1]!='pass':print(i,kit,case,r[-1],flush=True)
 import csv
 page.evaluate('()=>{CarLights.init();Damage.current=()=>"real"}')
 with open('local-garage.csv','w') as fp:
  w=csv.writer(fp);w.writerow('class,id,engine_panel,door_panel,main_lamps,legacy_slots,night_fittings,day_fittings,restore_lamps,result'.split(','))
  for i in range(32):
   row=page.evaluate("""i=>{
     const S=G.spec=CARS[i],errors=[],test=(r,s)=>{if(!r)errors.push(s)};
     Gfx.level='high';const m=buildCarMesh(S,false,true);CarLights.glowFor(m);CarDmg.prep(m,S);const H=m.dv;
     const headlights=m.lamps.filter(l=>l.kind==='head'),home=headlights.map(l=>l.p.slice());
     const old=m.oldFits155,indices=old.map((n,i)=>i).filter(i=>H.fits[old[i]]?.tag==='bumperF');
     test(indices.length>0&&r2Saved154(m,{fits:indices}).length===1&&H.fits[r2Saved154(m,{fits:indices})[0]].tag==='bumperF','old bumper mapping');
     ws36Panel.cur={};for(let t=0;t<20;t++){ws36Panel(m,'engine',true,.05);ws36Panel(m,'door',true,.05)}
     const engine=m._p36.engine?.Q,door=m._p36.door?.Q;
     test(engine?.g&&engine.th>.01&&door?.g&&door.th>.01,'opening');
     for(let t=0;t<32;t++){ws36Panel(m,'engine',false,.05);ws36Panel(m,'door',false,.05)}
     test(!m.lamps.some(l=>l.broken)&&headlights.every((l,k)=>l.p.every((v,j)=>v===home[k][j])),'lost lamp');
     test(engine?.th===0&&door?.th===0,'closure');
     const lamp=headlights.find(l=>l.p[0]>0);
     CarDmg.breakLamp(m,lamp,true);CarDmg.detach(m,H.fits.find(f=>f.tag==='bumperR'),null,true);
     const snapshot=JSON.parse(JSON.stringify(CarDmg.save(m)));
     Gfx.level='vlow';const d=buildCarMesh(S,false,false);CarLights.glowFor(d);CarDmg.prep(d,S);
     CarDmg.restore(d,snapshot,newDamage('real'),true);
     test(d.dv.fits.filter(f=>f.gone).map(f=>f.tag).join()==='bumperR','cross-kit bumper');
     const broken=d.lamps.filter(l=>l.broken);
     test(broken.filter(l=>l.kind==='head').length===1&&broken.some(l=>l.key155===lamp.key155),'cross-kit light');
     const row=[S.cls,S.id,engine?.P.id,door?.P.id,headlights.length,indices.length,H.fits.length,d.dv.fits.length,broken.map(l=>l.key155).join(' '),errors.join(' / ')||'pass'];
     dropCarMesh(m);dropCarMesh(d);return row;
   }""",i)
   w.writerow(row);fp.flush()
   if row[-1]!='pass':print(row,flush=True)
 browser.close()
 for name,count in [('local-damage.csv',448),('local-garage.csv',32)]:
  with open(name) as fp:
   rows=list(csv.DictReader(fp))
   assert len(rows)==count and all(r['result']=='pass' for r in rows)
  print(name,count,'passed')
