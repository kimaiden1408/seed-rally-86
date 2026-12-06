import json,sys,numpy as np,matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
d=json.load(open(sys.argv[1])); n=len(d['on']); s=d['s0']+np.arange(n)*2
f=lambda k: np.array([np.nan if v is None else v for v in d[k]],float)
on=f('on'); off=f('off'); hf=f('hf'); tr=np.polyval(np.polyfit(s,on,2),s)
fig,ax=plt.subplots(3,1,figsize=(11,7.5),sharex=True)
ax[0].plot(s,off-tr,label='laid before (zoom 14, smoothed)',lw=1); ax[0].plot(s,hf-tr,'.',ms=2.5,label='survey reading',color='k'); ax[0].plot(s,on-tr,label='laid now',lw=1.2,color='C3')
br=f('tag')>0
for i in np.where(br)[0]: ax[0].axvspan(s[i]-1,s[i]+1,color='y',alpha=.25,lw=0)
ax[0].set_ylabel('height less trend, m'); ax[0].legend(fontsize=8); ax[0].grid(alpha=.3)
ax[1].plot(s,f('bankOff')*100,lw=1,label='crossfall before'); ax[1].plot(s,f('xf')*100,'.',ms=2,color='k',label='survey'); ax[1].plot(s,f('bankOn')*100,lw=1.2,color='C3',label='now'); ax[1].set_ylabel('crossfall, %'); ax[1].legend(fontsize=8); ax[1].grid(alpha=.3)
ax[2].plot(s,f('kap')*1000,lw=1); ax[2].set_ylabel('curvature, 1/km'); ax[2].grid(alpha=.3); ax[2].set_xlabel(d['name']+': m from the start')
plt.tight_layout(); plt.savefig(sys.argv[2],dpi=70)
