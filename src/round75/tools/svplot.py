import json,sys,numpy as np,matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
name=sys.argv[1]; a=float(sys.argv[2]); b=float(sys.argv[3])
d=json.load(open(f'work/r75/survey/{name}.json')); f=lambda k: np.array([np.nan if v is None else v for v in d[k]],float)
hf=f('hf'); prof=f('prof')+d['y0']; n=min(len(hf),len(prof)); s=np.arange(n)*d['hd']; m=(s>=a)&(s<=b)
fig,ax=plt.subplots(3,1,figsize=(11,7),sharex=True)
tr=np.polyval(np.polyfit(s[m][~np.isnan(hf[:n][m])],hf[:n][m][~np.isnan(hf[:n][m])],3),s[m])
ax[0].plot(s[m],prof[:n][m]-tr,label='zoom 14 on the map line',lw=1); ax[0].plot(s[m],hf[:n][m]-tr,label=f'survey z{d["hz"]} on the road',lw=1.2); ax[0].set_ylabel('height less trend, m'); ax[0].legend(); ax[0].grid(alpha=.3)
ax[1].plot(s[m],f('xf')[:n][m]*100,lw=1,label='survey'); 
if d['xs']:
    xs=f('xs'); sx=np.arange(len(xs))*d['xd']; mm=(sx>=a)&(sx<=b); ax[1].plot(sx[mm],xs[mm]*100,lw=.7,alpha=.6,label='zoom 14')
ax[1].set_ylim(-20,20); ax[1].set_ylabel('crossfall, %'); ax[1].legend(); ax[1].grid(alpha=.3)
ax[2].plot(s[m],f('ho')[:n][m],lw=1); ax[2].set_ylabel('road found left of line, m'); ax[2].grid(alpha=.3); ax[2].set_xlabel('m along the map line')
plt.tight_layout(); plt.savefig(f'work/r75/survey/{name}_{int(a)}.png',dpi=70)
