import json,sys,os
from pathlib import Path
import concurrent.futures
sys.path.insert(0,'.')
import dualive,dualwell
rev=sys.argv[1];root=Path('qa/glass'+rev)
spec=json.load(open(root/'cars.json'))
def prepare(id):
 f=root/(id+'.json')
 if not f.exists():return
 o=json.load(f.open())
 if 'glass'in o:
  for p in ['live','fit','service','glass']:
   d=Path('qa/'+p+rev);d.mkdir(exist_ok=True)
   if p=='live':
    for q in root.glob(id+'_*.buf'):
     to=d/q.name
     if not to.exists():to.symlink_to(q.absolute())
   (d/f.name).write_text(json.dumps(o[p],separators=(',',':')))
  print(id,o['glass'].get('issues'),flush=True)
 return id
cars=[p for d in spec if(p:=prepare(d['id']))]
def drive(id):
 dualwell.test(rev,id)
 dualive.ground(rev,id)
if not cars:raise SystemExit("No vehicles in export")
for id in cars:drive(id)
