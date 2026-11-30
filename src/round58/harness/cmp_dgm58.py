# Round 58: the pack's heights against the terrain model round T13 (work/r58/rlp DGM1 tiles), by course point. python3 -I harness/cmp_dgm58.py
import json, sys, math
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
sys.path.insert(0,'/home/claude/sr86/harness')
from geo57 import Frame
from utm58 import fwd
K=json.load(open('/home/claude/sr86/work/r57/packs/nordschleife.json'))
F=Frame(*K['o']); Y0=K['y0']
tiles={}
def tile(kind,e,n):
    k=(kind,e,n)
    if k not in tiles:
        try: tiles[k]=np.asarray(Image.open('/home/claude/sr86/work/r58/rlp/%s_%d_%d.tif'%(kind,e,n)),dtype=np.float32)
        except Exception: tiles[k]=None
    return tiles[k]
def H(kind,x,z):
    lat,lon=F.ll(x,z); E,N=fwd(lat,lon); e=int(E//1000); n=int(N//1000); A=tile(kind,e,n)
    if A is None: return float('nan')
    col=E-(e*1000+0.5); row=(n*1000+999.5)-N
    return float(map_coordinates(A,[[row],[col]],order=1,mode='nearest')[0])
if __name__=='__main__':
    D=json.load(open(sys.argv[1]))
    print('y0',Y0)
    dd=[]
    for p in D['pts']:
        g=H('dgm1',p['x'],p['z']); dd.append(p['y']+Y0-g)
        if p['i']%4==0: print('pt %5d x%8.1f z%8.1f y+y0 %7.2f dgm %7.2f d %+5.2f w %.1f'%(p['i'],p['x'],p['z'],p['y']+Y0,g,p['y']+Y0-g,p['w']))
    dd=np.array([v for v in dd if v==v]); print('course: n',len(dd),'mean %+.2f sd %.2f min %+.2f max %+.2f'%(dd.mean(),dd.std(),dd.min(),dd.max()))
    for J in D['lanes']:
        d2=[]
        for q in J['pts']:
            g=H('dgm1',q['x'],q['z'])
            if g==g: d2.append(q['y']+Y0-g)
        d2=np.array(d2); 
        if len(d2): print('lane',J['ids'][:2],'n',len(d2),'mean %+.2f sd %.2f min %+.2f max %+.2f'%(d2.mean(),d2.std(),d2.min(),d2.max()))
