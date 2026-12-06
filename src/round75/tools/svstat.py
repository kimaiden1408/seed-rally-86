import json,sys,numpy as np
def load(name):
    d=json.load(open(f'work/r75/survey/{name}.json'))
    f=lambda k: np.array([np.nan if v is None else v for v in d[k]],float)
    return d,f
def stat(name):
    d,f=load(name); hf=f('hf'); hq=f('hq'); xf=f('xf'); ho=f('ho'); prof=f('prof')+d['y0']
    n=min(len(hf),len(prof)); hf=hf[:n]; prof=prof[:n]; ok=~np.isnan(hf)
    dif=(hf-prof)[ok]
    # detail under 60 m: the height less its 60 m running mean (31 stations), on runs of valid stations
    def detail(y,win=31):
        yy=y.copy(); idx=np.where(~np.isnan(yy))[0]
        if len(idx)<win: return np.array([])
        yi=np.interp(np.arange(len(yy)),idx,yy[idx]); k=np.ones(win)/win; sm=np.convolve(yi,k,'same'); r=yi-sm; r[np.isnan(y)]=np.nan; return r[win:-win]
    dh=detail(hf); dp=detail(np.where(ok,prof,np.nan))
    g=np.diff(hf)/d['hd']; g=g[~np.isnan(g)]
    xs=f('xs') if d['xs'] else None
    print(f"{name:14s} z{d['hz']} read {ok.mean()*100:4.0f}% | survey-less-z14 on the line: median {np.median(dif):+.2f} m, p5 {np.percentile(dif,5):+.2f}, p95 {np.percentile(dif,95):+.2f} | found off the map's line: median |{np.nanmedian(np.abs(ho)):.2f}| m, p90 {np.nanpercentile(np.abs(ho),90):.1f} | unevenness hq median {np.nanmedian(hq):.3f} | detail under 60 m rms: survey {np.nanstd(dh):.3f} m, z14 {np.nanstd(dp):.3f} m | grade p99 {np.percentile(np.abs(g),99)*100:.1f}% max {np.abs(g).max()*100:.0f}% | crossfall |xf| median {np.nanmedian(np.abs(xf))*100:.1f}% p95 {np.nanpercentile(np.abs(xf),95)*100:.1f}%" + (f" (z14 xs median {np.nanmedian(np.abs(xs))*100:.1f}% p95 {np.nanpercentile(np.abs(xs),95)*100:.1f}%)" if xs is not None and np.isfinite(xs).any() else ''))
if __name__=='__main__':
    for nm in sys.argv[1:]: stat(nm)
