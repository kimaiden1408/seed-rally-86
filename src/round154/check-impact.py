from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, csv, os, tempfile
base=Path(__file__).resolve().parent
os.chdir(base)
src=(base/'Seed-Rally-86-154-Impact-Solo.html').read_text(encoding='utf-8')
assert src.count('\ninit();\n</script>')==1
with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
 tmp=Path(folder)/'index.html'
 tmp.write_text(src.replace('\ninit();\n</script>','\n</script>'),encoding='utf-8')
 browser=pw.chromium.launch(headless=True,executable_path=os.environ.get('CHROMIUM') or None,args=['--enable-unsafe-swiftshader'])
 page=browser.new_page()
 page.route('https://**/*',lambda r:r.abort())
 page.goto(tmp.as_uri(),wait_until='load')
 sys.argv=['check-impact.py','impact154.js','local']
 import csv
 page.evaluate("()=>{CarLights.init();return true}")
 js=Path('impact154.js').read_text()
 with open(sys.argv[2]+'-crashes.csv','w') as fh:
  w=csv.writer(fh);w.writerow('id,kit,case,dents,first_dent_mm,lost,panels,broken_lamps,debris_triangles,restored,result'.split(','))
  for i in (32,33):
   for kit in ['day','night']:
    tests=sys.argv[3:] or ('off scuff nose frontLeft frontRight rearLeft rearRight head rearLamp mirrorL mirrorR wing roof flap exhaust hoodRip tailRip doorRip hood tail doorFL doorFR sideGlass openGlass legacy repeat '+('doorRL doorRR' if i==32 else 'fixedGlass')).split()
    for case in tests:
     r=page.evaluate(js,[i,case,kit]);w.writerow(r);fh.flush()
     if r[-1]!='pass':print(r,flush=True)
 browser.close()
 with open('local-crashes.csv') as f:
  rows=list(csv.DictReader(f))
  assert len(rows)==110 and all(r['result']=='pass' for r in rows)
 print('110 checks passed')
