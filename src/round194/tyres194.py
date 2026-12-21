exec(open('travel194.py').read().split("with open('travel")[0])
import collections
D=json.load(open('sweepNight194.json'))
V=arr(D['v']);tags=np.array(D['uid']);W=V[tags=='wheel_tyre']
with open('geom/high45.bin','rb') as f:
 nums=list(map(int,f.readline().split()))
 for j,k in enumerate(nums[:4]):
  y=np.frombuffer(f.read(k*36),'<f4').astype(np.float64).reshape((-1,3,3))*1000
  f.read(k)
a=np.concatenate([V[tags=='_shell'],y])
n=crossings(a,a);print("self",n)
for i,j in pairs[:min(4,n)]:print(i,j,a[i].round(1).tolist(),a[j].round(1).tolist())
print('Wheel',W.max((0,1)),W.min((0,1)))
fixed=V[[v.startswith(('bay_','headlamps_','rearLights_','bumperF_','bumperR_','exhaust_','lightPod_','quarter_','silencer_')) for v in tags]]
fixed=np.concatenate([fixed,arr(D['fine'])])
with open('clearance.csv','w',newline='') as f:
 out=csv.writer(f)
 out.writerow(['kit','side','axle','steer_deg','travel_mm','shell_crossings','bay_trim_crossings'])
 for name,fr,rr,fw,rw in [('standard',.31,.31,.205,.205),('gravel',.324,.324,.205,.205),('tarmac',.3025,.3025,.230,.230),('wide',.326,.326,.230,.230)]:
  for side in (1,-1):
   for x,z in [(732.5,1009.6),(751,-1514.4)]:
    r,w,w0=(fr,fw,.205) if z>0 else (rr,rw,.205)
    wheel=W[(W[:,0,0]*side>0)&(W[:,0,2]*z>0)]
    base=[side*x,310,z];wh=(wheel-base)*np.array([w/w0,r/.31,r/.31])
    for d in (range(-40,41,5) if z>0 else [0]):
     S,C=math.sin(d*math.pi/180),math.cos(d*math.pi/180)
     T=wh@np.array([[C,0,S],[0,1,0],[-S,0,C]])+base
     for h in [-60,-30,0,40,75,100]:
      tire=np.ascontiguousarray(T+[0,h,0])
      row=[name,'L' if side==1 else 'R','front' if z>0 else 'rear',d,h,crossings(a,tire),crossings(fixed,tire)]
      out.writerow(row)
      if any(row[-2:]):print(row)
