import math,sys,collections,csv,base64,ctypes as ct,numpy as np,json,os
from scipy.spatial.transform import Rotation
from pathlib import Path
lib=ct.CDLL('./dual.so')
lib.makeTree.argtypes=[ct.c_void_p,ct.c_int]
lib.makeTree.restype=ct.c_void_p
lib.evalPose.argtypes=[ct.c_void_p,ct.c_void_p,ct.c_int,ct.c_void_p,ct.c_int]
lib.releaseTree.argtypes=[ct.c_void_p]
lib.releaseTree.restype=None
lib.atPose.argtypes=[ct.c_void_p,ct.c_void_p,ct.c_void_p,ct.c_void_p,ct.c_int]
pairs=np.zeros((65000,2),np.int32)
def test(rev,id,keys=None,detail=1):
 fn='qa/glass'+rev+'/'+id
 d=json.load(open(fn+'.json'))
 w=json.load(open('qa/fit'+rev+'/'+id+'.json'))['tests']
 T=np.fromfile(fn+'.bin','<f').reshape(-1,3,3).astype('d')*1000
 if not len(T):return
 J=np.zeros(len(T),'i');par=np.zeros(len(T),'i')
 labels={};bounds={}
 for a,b,k,p,g,m,i in d['parts']:
  labels[a]=(str(m)+'.'+(k+' '+p if k!=p else k))
  par[a:b]=a
  if g=='wheel' and m==0 and i and i in [1,2,3,4,7,8]:J[a:b]=i
  else:J[a:b]=-1
 qt=Path('qa/service'+rev+'/'+id+'.json')
 U=T[J<0];tags=par[J<0]
 if qt.exists() and "service" in json.load(qt.open()):
  r=json.load(qt.open());svc=np.frombuffer(base64.b64decode(r['service']),dtype='f').reshape(-1,3,3).astype('d')*1000
  names={k:j+len(T)for j,k in enumerate(sorted(set(r['names'])))}
  labels.update({n:'e.'+t for t,n in names.items()})
  U=np.concatenate((U,svc));tags=np.concatenate((tags,np.array([names[k]for k in r['names']])))
 if keys is None:keys=list(w)
 uniq=set();result=[];hits=collections.Counter();mm={};totals=collections.Counter()
 for key in keys:
  if key not in w:continue
  for n,m in enumerate(w[key]):
   state=n,str(m)
   if state in uniq:continue
   uniq.add(state)
   pc=np.array(m['pos'])*1000
   wheel=T[J==m.get('bone',n+1)]-pc
   if not len(wheel):
    print(id,'missing wheel',n);continue
   sx,sy,sz=m['scale'];bump=min(100,round((m['cap'] or pc[1]/1000+.1)*1000-pc[1]))
   off=np.array(m['offset'])*1000
   out=wheel*np.array([sx,sy,sz])+off
   r=max(520,np.linalg.norm(out.reshape(-1,3),axis=1).max()+85)
   t=((U.max(axis=1)>pc-[r,r+130,r])&(U.min(axis=1)<pc+[r,r+130,r])).all(axis=1)
   Q=U[t];names=tags[t]
   tree=lib.makeTree(Q.ctypes.data,len(Q))
   out=np.ascontiguousarray(out);moving=lib.makeTree(out.ctypes.data,len(out));matrix=np.zeros(12)
   for a,c,rot in m['trials']:
    for spin in [0,5]:
     mat=Rotation.from_quat(rot)*Rotation.from_euler('x',spin,degrees=True)
     matrix[:9]=mat.as_matrix().ravel();start=np.array(c)*1000
     for y in sorted(set([-60,0,25,50,70,80,90,bump])):
      if y>bump:continue
      B=out;matrix[9:]=start+[0,y,0]
      length=lib.atPose(tree,moving,matrix.ctypes.data,pairs.ctypes.data,len(pairs))
      result.append([key,n,round(sx,6),round(sy,6),round(-off[0]*np.sign(pc[0]),4),a,y,spin,len(B),len(Q),length])
      if length:
       for k in np.unique(names[pairs[:length,0]]):
        hits[k]+=1;totals[labels[k]]+=1
        if k not in mm or mm[k][3]>y:
         jj=pairs[:length,0];v=Q[jj[names[jj]==k]].reshape(-1,3)
         mm[k]=[key,n,a,y,*np.round(v.mean(0)).astype(int)]
   lib.releaseTree(tree);lib.releaseTree(moving)
 print(id,len(result),sum(r[-1]>0 for r in result),sum(r[-1]for r in result),totals.most_common(12),flush=True)
 if detail:
  for k,c in hits.most_common(64):
   pts=U[tags==k].reshape(-1,3)
   if pts[:,0].max()<0:continue
   print(' ',k,labels[k],c,mm[k][:4],*map(int,pts.min(0).round()),':',*map(int,pts.max(0).round()),flush=True)
 folder=Path('qa/twin'+rev);folder.mkdir(exist_ok=True)
 with open(folder/(id+'.csv'),'w')as f:
  wr=csv.writer(f,lineterminator='\n');wr.writerow(['tyre','wheel','width_scale','radius_scale','inset_mm','steer_rad','rise_mm','spin_deg','moving','fixed','crossings']);wr.writerows(result)
if __name__=='__main__':
 rev=sys.argv[1];ids=sys.argv[2:]
 if not ids:ids=[a['id']for a in json.load(open('qa/glass'+rev+'/cars.json'))]
 for id in ids:test(rev,id)
