# Execute with the project's Playwright harness. Load the Solo file
# without its final init() call, then provide page and Path.
import csv, math, numpy as np,ctypes as c,subprocess,json,base64
from pathlib import Path
subprocess.run(['g++','-std=c++17','-fPIC','-O3','-shared','touch168.cpp','-o','touch168.so'],check=True)
touch=c.CDLL('./touch168.so').touch
touch.argtypes=[c.c_void_p,c.c_int,c.c_void_p,c.c_int,c.c_void_p,c.c_int]
def arr(x):return np.frombuffer(base64.b64decode(x),dtype=np.float32).astype(np.float64).reshape(-1,3,3)*1000
pairs=np.zeros((30000,2),np.int32)
def crossings(a,b):
 return touch(a.ctypes.data,len(a),b.ctypes.data,len(b),pairs.ctypes.data,len(pairs))
with open('travel168.csv','w',newline='') as f:
 w=csv.writer(f,lineterminator='\n')
 w.writerow(['kit','cover','radians','intersections_bay_and_exhaust','tyres_droop60','tyres_rest','tyres_bump50','tyres_bump100'])
 for night in [False,True]:
  exec(Path('extract168.py').read_text().replace('page.evaluate(\'CarLights.init();true\')','' if night else 'page.evaluate(\'CarLights.init();true\')'))
  v=arr(res['v'])
  fixed=v[[q.startswith('xe168.') and 'Lining' not in q or q=='exhaust_tip' for q in res['uid']]]
  tyres=v[[q.startswith('wheel_') for q in res['uid']]]
  for name in ['hood','boot']:
   sets=[r for r in res['sets'] if r[0]==name]
   _,H,stay,high,_,_=sets[0];b=np.concatenate([arr(q[4]) for q in sets]);h=np.array(H['p'])*1000
   for t in sorted([k*high/40 for k in range(41)]+[stay]):
    g=t*H['a'][0];S,C=math.sin(g),math.cos(g)
    R=np.ascontiguousarray(b@np.array([[1,0,0],[0,C,S],[0,-S,C]])+h)
    row=[crossings(fixed,R)]+[crossings(tyres+[0,z,0],R) for z in [-60,0,50,100]]
    w.writerow(['night' if night else 'day',name,round(t,6),*row])
    if any(row): print(name,t,row,flush=True)
   f.flush()
print('Hinge checks complete')
