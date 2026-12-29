import os,sys,collections,json,csv,math,base64,ctypes as ct
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation
from dualwell import lib,pairs
def surfaces(rev,id):
 root='qa/glass'+rev+'/'+id
 d=json.load(open(root+'.json'))
 T=np.fromfile(root+'.bin','<f').reshape(-1,3,3).astype('d')*1000
 labels={};ids=np.full(len(T),-1,'i');bones=np.full(len(T),0,'i')
 for a,b,k,p,g,m,i in d['parts']:
  if g=='wheel' and m==0 and i in (1,2,3,4,7,8):bones[a:b]=i
  else:
   ids[a:b]=a
   labels[a]=str(m)+'.'+(k+' '+p if k!=p else k)
 U=T[ids>=0];tags=ids[ids>=0]
 q=Path('qa/service'+rev+'/'+id+'.json')
 if q.exists():
  o=json.load(q.open())
  if 'service'in o:
   svc=np.frombuffer(base64.b64decode(o['service']),'f').reshape(-1,3,3).astype('d')*1000
   names={k:j+len(T)for j,k in enumerate(sorted(set(o['names'])))}
   labels.update({n:'e.'+k for k,n in names.items()})
   U=np.concatenate((U,svc));tags=np.concatenate((tags,[names[k]for k in o['names']]))
 return U,tags,labels,{i:T[bones==i]for i in set(bones)if i}
def ground(rev,id,layers=('base','live'),spins=(0,4),mode=0):
 root='qa/live'+rev+'/'+id
 d=json.load(open(root+'.json'))
 U,tags,labels,bones=surfaces(rev,id)
 meshes={}
 def mesh(k):
  if k not in meshes:
   a=np.fromfile(root+'_'+str(k)+'.buf','<u4')
   n=int(a[0]);mesh=a[1:1+n].view('f').reshape(-1,3)
   meshes[k]=mesh[a[n+1:].reshape(-1,3)].astype('d')*1000
  return meshes[k]
 hits=collections.Counter();stored={};result=[];totals=collections.Counter();maxH=0
 for S in d['all']:
  tyre=S['surface'][:1]+S['key']
  for n,w in enumerate(S['wheels']):
   pc=1000*np.array(w['pos'])
   opts={}
   if 'base'in layers:
    opts['base']=(bones[w['bone']]-pc)*w['base']+[w['offset']*1000,0,0]
   if 'live'in layers and w['tread']>=0:
    opts['live']=np.vstack((mesh(w['tread']),mesh(w['rim'])))*[w['sign'],1,1]+[w['shift']*1000,0,0]
   if not opts:continue
   r=max(np.linalg.norm(a.reshape(-1,3),axis=1).max()for a in opts.values())+100
   test=((U.max(1)>pc-[r,r+150,r])&(U.min(1)<pc+[r,r+150,r])).all(1)
   T=np.ascontiguousarray(U[test]);nums=tags[test]
   tree=lib.makeTree(T.ctypes.data,len(T))
   opts={k:np.ascontiguousarray(v)for k,v in opts.items()}
   trees={k:lib.makeTree(v.ctypes.data,len(v))for k,v in opts.items()}
   matrix=np.zeros(12)
   for y,steer,c,R,delta,camber in w['poses']:
    if mode and not mode(w,y,steer):continue
    centre=1000*np.array(c)+[0,0,1000*w['dist']]
    for spin in spins:
     mat=(Rotation.from_quat(R)*Rotation.from_euler('x',spin,degrees=True)).as_matrix()
     matrix[:9]=mat.ravel();matrix[9:]=centre
     for kind,B in opts.items():
      m=lib.atPose(tree,trees[kind],matrix.ctypes.data,pairs.ctypes.data,len(pairs))
      maxH=max(maxH,m)
      result.append([tyre,n,kind,round(steer,4),round(delta,5),round(camber,5),y,round(centre[1]-pc[1],2),spin,len(B),len(T),m])
      if m:
       jj=pairs[:m,0]
       for k in np.unique(nums[jj]):
        key=(kind,k);hits[key]+=1;totals[kind+' '+labels[k]]+=1
        if key not in stored or abs(stored[key][-1])+abs(stored[key][-2])>abs(y)+abs(steer):
         pts=T[jj[nums[jj]==k]].mean(1)
         stored[key]=[tyre,n,*map(int,np.round(pts.mean(0))),round(steer,2),y]
   lib.releaseTree(tree)
   for a in trees.values():lib.releaseTree(a)
 print(id,len(result),sum(r[-1]>0 for r in result),sum(r[-1]for r in result),totals.most_common(9),flush=True)
 assert maxH<len(pairs)
 for key,n in hits.most_common(86):
  typ,k=key
  if stored[key][1]%2 and d['num']!=51:continue
  print(' ',k,typ,labels[k],n,stored[key],flush=True)
 path=Path('qa/duo'+rev);path.mkdir(exist_ok=True)
 with path.joinpath(id+'.csv').open('w')as f:
  w=csv.writer(f,lineterminator='\n');w.writerow(['tyre','wheel','mesh','steer_input','delta_rad','camber_rad','compression_mm','height_delta_mm','spin_deg','rotating','fixed','crossings']);w.writerows(result)
 return result
if __name__=='__main__':
 rev=sys.argv[1]
 for id in (sys.argv[2:]or [q['id']for q in json.load(open('qa/live'+rev+'/cars.json'))]):ground(rev,id)
