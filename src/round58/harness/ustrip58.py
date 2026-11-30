# Round 58 (harness/ustrip58.py): # unrolled strips of the RLP orthophoto (DOP20 2023) and surface/terrain models (DOM1/DGM1 2025) along a line, in the
# working frame U: ETRS89/UTM32 metres less (E0, N0) = UTM of (50.3384, 6.95)
import json, sys, math
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import map_coordinates
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from utm58 import fwd, inv
from dopgeo58 import utm2px, px2utm
E0,N0=fwd(50.3384,6.95)
W58='/home/claude/sr86/work/r58/'
DOP=np.asarray(Image.open(W58+'dop_t13b.png').convert('RGB')).astype(np.float32)
DOM=np.load(W58+'dom_win.npy'); DGM=np.load(W58+'dgm_win.npy'); OE,ON=353972.5,5578416.5
OSM=json.load(open(W58+'osm/t13_all.json'))
def U(lat,lon): E,N=fwd(lat,lon); return (E-E0,N-N0)
def ways(): return {e['id']:e for e in OSM['elements'] if e['type']=='way'}
def lineU(ids):
    W=ways(); P=[]
    for i in ids:
        g=[U(q['lat'],q['lon']) for q in W[i]['geometry']]
        if P and math.hypot(P[-1][0]-g[0][0],P[-1][1]-g[0][1])<0.5: g=g[1:]
        P+=g
    return np.array(P)
def hs(A,e,n):  # height model sample at U coords
    col=E0+np.asarray(e)-OE; row=ON-(N0+np.asarray(n))
    return map_coordinates(A,[row,col],order=1,mode='nearest')
def dop(e,n):
    x,y=utm2px(E0+np.asarray(e),N0+np.asarray(n))
    return np.stack([map_coordinates(DOP[...,c],[y,x],order=1,mode='nearest') for c in range(3)],-1)
class Strip:
    def __init__(s,P,h=2.5):
        s.P=np.asarray(P,float); seg=np.hypot(*(s.P[1:]-s.P[:-1]).T); s.S=np.concatenate([[0],np.cumsum(seg)]); s.h=h
    def frame(s,ss):
        X=np.interp(ss,s.S,s.P[:,0]); Y=np.interp(ss,s.S,s.P[:,1]); h=s.h
        tx=np.interp(ss+h,s.S,s.P[:,0])-np.interp(ss-h,s.S,s.P[:,0]); ty=np.interp(ss+h,s.S,s.P[:,1])-np.interp(ss-h,s.S,s.P[:,1]); n=np.hypot(tx,ty); tx/=n; ty/=n
        return X,Y,-ty,tx   # left normal (east,north): rotate (tx,ty) by +90
    def at(s,sv,ov):
        X,Y,lx,ly=s.frame(np.atleast_1d(np.asarray(sv,float))); return X+lx*ov, Y+ly*ov
    def proj(s,q):
        best=(1e18,0,0); P=s.P
        for k in range(len(P)-1):
            a=P[k]; b=P[k+1]; ab=b-a; L2=ab@ab; t=max(0,min(1,((q-a)@ab)/L2)); c=a+ab*t; dd=((q-c)**2).sum()
            if dd<best[0]: ln=np.array([-ab[1],ab[0]])/math.sqrt(L2); best=(dd,s.S[k]+math.sqrt(L2)*t,(q-c)@ln)
        return best[1],best[2]
    def image(s,s0,s1,oL,oR,res=0.1,what='dop',osm=True,marks=()):
        ss=np.arange(s0,s1,res); oo=np.arange(oR,oL,-res)  # rows: top = +oR (left side)... we put + (left) at top
        X,Y,lx,ly=s.frame(ss)
        E=X[None,:]+lx[None,:]*oo[:,None]; N=Y[None,:]+ly[None,:]*oo[:,None]
        if what=='dop': img=dop(E,N).astype(np.uint8)
        else:
            A=DOM if what=='dom' else DGM; v=hs(A,E,N)
            if what=='nd': v=hs(DOM,E,N)-hs(DGM,E,N); img=np.clip(v/12*255,0,255).astype(np.uint8)
            else: img=np.clip((v-v.min())/(max(1e-3,v.max()-v.min()))*255,0,255).astype(np.uint8)
            img=np.stack([img]*3,-1)
        im=Image.fromarray(img); dr=ImageDraw.Draw(im); Hh,Ww=img.shape[:2]
        for o in range(int(math.floor(oL)),int(math.ceil(oR))+1):
            y=(oR-o)/res
            if o%5==0: dr.line([(0,y),(Ww,y)],fill=(255,255,255) if o else (255,0,0),width=1); dr.text((2,y+1),'%+d'%o,fill=(255,255,0))
            else: dr.line([(0,y),(8,y)],fill=(255,255,0),width=1)
        for sv in range(int(s0)//5*5,int(s1)+1,5):
            x=(sv-s0)/res
            if 0<=x<Ww: dr.line([(x,0),(x,14 if sv%10==0 else 7)],fill=(255,255,0),width=2); 
            if sv%10==0 and 0<=x<Ww: dr.text((x+2,14),'%d'%sv,fill=(255,255,0))
        if osm:
            for e in OSM['elements']:
                if e['type']!='way': continue
                t=e.get('tags',{})
                if t.get('highway')=='raceway': c=(255,60,60) if ('Boxengasse' in t.get('name','') or t.get('raceway')=='pitlane') else (255,255,0)
                elif 'barrier' in t: c={'wall':(0,255,255),'guard_rail':(60,140,255),'fence':(0,255,0)}.get(t['barrier'],(255,0,255))
                elif t.get('leisure')=='bleachers' or t.get('amenity')=='parking' or 'building' in t: c=(255,170,0)
                else: continue
                pts=[]
                for q in e['geometry']:
                    sv,ov=s.proj(np.array(U(q['lat'],q['lon'])))
                    if s0-20<sv<s1+20 and oL-5<ov<oR+5: pts.append(((sv-s0)/res,(oR-ov)/res))
                    else:
                        if len(pts)>1: dr.line(pts,fill=c,width=1)
                        pts=[]
                if len(pts)>1: dr.line(pts,fill=c,width=1)
        for (sv,ov,c) in marks:
            x=(sv-s0)/res; y=(oR-ov)/res; dr.ellipse([x-4,y-4,x+4,y+4],outline=c,width=2)
        return im
def fine(S,s0,s1,oL,oR,res=0.08,what='dop',osm=False):
    im=S.image(s0,s1,oL,oR,res,what,osm=osm); dr=ImageDraw.Draw(im); Ww,Hh=im.size
    for o in range(int(math.floor(oL)),int(math.ceil(oR))+1):
        y=(oR-o)/res
        if o%5: dr.line([(0,y),(Ww,y)],fill=(255,255,255,90),width=1)
    for sv in range(int(s0),int(s1)+1):
        x=(sv-s0)/res
        if sv%5: dr.line([(x,0),(x,Hh)],fill=(200,200,200),width=1)
        else: dr.line([(x,0),(x,Hh)],fill=(255,255,0),width=1); dr.text((x+2,Hh-12),'%d'%sv,fill=(255,255,0))
    for o in range(int(math.floor(oL)),int(math.ceil(oR))+1):
        if o%5==0: y=(oR-o)/res; dr.text((Ww-28,y+1),'%+d'%o,fill=(255,255,0))
    return im
def fine2(S,s0,s1,oL,oR,res=0.05,what='dop'):
    im=S.image(s0,s1,oL,oR,res,what,osm=False); dr=ImageDraw.Draw(im); Ww,Hh=im.size
    for o in range(int(math.floor(oL)),int(math.ceil(oR))+1):
        y=(oR-o)/res
        L=14 if o%5==0 else 7
        dr.line([(0,y),(L,y)],fill=(255,255,0),width=1); dr.line([(Ww-L,y),(Ww,y)],fill=(255,255,0),width=1)
        if o%5==0:
            for x in range(0,Ww,8): dr.point((x,y),fill=(255,255,0))
            dr.text((Ww-30,y+1),'%+d'%o,fill=(255,255,0))
    for sv in range(int(s0),int(s1)+1):
        x=(sv-s0)/res; L=14 if sv%5==0 else 7
        dr.line([(x,0),(x,L)],fill=(255,255,0),width=1); dr.line([(x,Hh-L),(x,Hh)],fill=(255,255,0),width=1)
        if sv%5==0:
            for y in range(0,Hh,8): dr.point((x,y),fill=(255,255,0))
            dr.text((x+2,Hh-26),'%d'%sv,fill=(255,255,0))
    return im
def north(e0,e1,n0,n1,res=0.05,grid=5,osm=True):
    ee=np.arange(e0,e1,res); nn=np.arange(n1,n0,-res)
    E=ee[None,:]+0*nn[:,None]; N=nn[:,None]+0*ee[None,:]
    img=dop(E,N).astype(np.uint8); im=Image.fromarray(img); dr=ImageDraw.Draw(im); Ww,Hh=im.size
    for e in range(int(math.ceil(e0)),int(e1)+1):
        x=(e-e0)/res
        if e%grid==0:
            for y in range(0,Hh,6): dr.point((x,y),fill=(255,255,0))
            dr.text((x+2,2),'%d'%e,fill=(255,255,0))
        else: dr.line([(x,0),(x,6)],fill=(255,255,0))
    for n in range(int(math.ceil(n0)),int(n1)+1):
        y=(n1-n)/res
        if n%grid==0:
            for x in range(0,Ww,6): dr.point((x,y),fill=(255,255,0))
            dr.text((2,y+2),'%d'%n,fill=(255,255,0))
        else: dr.line([(0,y),(6,y)],fill=(255,255,0))
    if osm:
        for e in OSM['elements']:
            if e['type']!='way': continue
            t=e.get('tags',{})
            if t.get('highway')=='raceway': c=(255,60,60) if ('Boxengasse' in t.get('name','') or t.get('raceway')=='pitlane') else (255,255,0)
            elif 'barrier' in t: c={'wall':(0,255,255),'guard_rail':(60,140,255),'fence':(0,255,0)}.get(t['barrier'],(255,0,255))
            elif t.get('leisure')=='bleachers' or t.get('amenity')=='parking' or 'building' in t: c=(255,170,0)
            else: continue
            pts=[U(q['lat'],q['lon']) for q in e['geometry']]
            dr.line([((x-e0)/res,(n1-y)/res) for x,y in pts],fill=c,width=1)
    return im
