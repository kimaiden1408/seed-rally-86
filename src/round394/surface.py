import numpy as np,json,sys,os,csv,math
from pathlib import Path as P
from collections import Counter,defaultdict
def load(f):
 a=json.loads(f.read_text())
 p=np.fromfile(f.with_suffix('.bin'),'<f').reshape(-1,3,3).astype('float64')*1000
 own=np.fromfile(f.with_suffix('.ch'),'<u2')
 assert len(p)==len(own)and np.isfinite(p).all()
 components=np.full(len(p),-1,np.int32);kind=np.full(len(p),'',dtype=object);cat=np.full(len(p),'',dtype=object);material=np.full(len(p),-1,np.int32)
 for j,(s,e,m,g,k,t,u,c,d,b) in enumerate(a['parts']):
    components[s:e]=j;kind[s:e]=k;cat[s:e]=g;material[s:e]=m
 cover=np.full(len(p),-1,np.int32)
 for j,(t,u,k,centre,lamps,spans) in enumerate(a['fits']):
    for s,e in spans:cover[s:e]=j
    if lamps:
      for x,y,t,g,h,b,l,*_ in a['parts']:
        if t==4 and l in lamps:cover[x:y]=j
 def tag(i):
    j=components[i]
    if j<0:return 'unassigned'
    _,_,m,g,k,t,u,c,d,b=a['parts'][j]
    return str(m)+'/'+str(g)+'/'+str(k)+'/'+str(t)+'/'+str(u)
 return a,p,own,components,kind,cat,material,cover,tag
def surface(f):
 a,p,own,components,kind,cat,material,cover,tag=load(f)
 valid=(cat!='wheel')&(cat!='bay')&(material>=0)
 ids=np.flatnonzero(valid)
 v=p[valid]
 nor=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0])
 area=np.linalg.norm(nor,axis=1)*.5
 edges=(np.diff(v[:,[0,1,2,0]],axis=1)**2).sum(2)
 h=2*area/np.sqrt(np.maximum(1e-25,edges.max(1)))
 q=np.round(v*1e3).astype(np.int64)
 code=np.unique(q.reshape(-1,3).view('V24').ravel(),return_inverse=True)[1].reshape(-1,3)
 faces=np.sort(code,axis=1)
 order=np.lexsort(faces.T)
 idx=np.nonzero((faces[order[1:]]==faces[order[:-1]]).all(1))[0]
 same=order[idx];other=order[idx+1]
 dot=(nor[same]*nor[other]).sum(1)
 collapsed=np.flatnonzero(area<1e-6);non=[i for i in collapsed if material[ids[i]]!=4]
 extreme=np.flatnonzero((h<.005)&(area>=1e-6))
 slivers=np.flatnonzero((h<.05)&(area>=.1))
 rows=[a['num'],a['id'],a['level'],int(a['night']),len(v),a['shell']['triangles'],a['shell']['boundaryEdges'],a['shell']['nonManifoldEdges'],a['shell']['windingConflicts'],int((material<0).sum()),len(collapsed),len(non),int((dot>0).sum()),int((dot<0).sum()),len(extreme),len(slivers)]
 defects=[]
 def record(i,j,d):
    k=ids[i]
    return [int(k),int(ids[j])if j!=None else -1,tag(k),tag(ids[j])if j!=None else '',d,round(area[i],7),round(h[i],7),int(own[k]),int(cover[k]),p[k].round(4).tolist()]
 for i in collapsed:defects.append(record(i,None,'flat'))
 for i in extreme:defects.append(record(i,None,'thin'))
 for x,y,d in zip(same,other,dot):
    defects.append(record(x,y,'dup' if d>0 else'back'))
 return dict(id=a['id'],rows=rows,errors=defects)
def main(root,out):
 dest=P(out);dest.mkdir(exist_ok=True)
 for f in sorted(P(root).glob('*.json')):
  try:q=surface(f)
  except Exception as e:
    print(f,e);raise
  (dest/f.name).write_text(json.dumps(q))
  print(*q['rows'][:3],*q['rows'][9:],flush=True)
if __name__=='__main__':main(*sys.argv[1:])
