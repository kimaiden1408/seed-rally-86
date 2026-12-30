"""Read the optical projection records emitted by capture.cjs."""
import argparse,csv,json,sys
from pathlib import Path
from collections import Counter

def project(folder,level):
    suffix={'high':'','low':'_l','vlow':'_v','medium':'_m'}[level]
    ids=sorted((r for r in json.loads((folder/'cars.json').read_text()) if 17<=r['num']<=32),key=lambda c:c['num'])
    assert len(ids)==16
    for car in ids:
        data=json.loads((folder/(car['id']+suffix+'.json')).read_text())
        assert data['level']==level and data['id']==car['id'] and not data['night']
        remaining={(end,side,k)for end in ('front','rear')for side in 'LR' for k in (0,20,38,50,68)}
        for x in data['out']:
            view=x['end'],x['side'],x['deg']
            remaining.remove(view)
            assert x['triangles']>=3 and x['area']>500
            conflicts=Counter()
            items=[]
            for kind,stats in x['groups'].items():
                if not stats['pairs']:
                    continue
                which='backing' if kind in ('lens','gate lamp') else 'panels'
                conflicts[which]+=stats['pairs']
                conflicts['area']+=stats['overlap']
                conflicts['depth']=max(conflicts['depth'],stats['worst'])
                items.append(kind)
            yield [car['num'],car['id'],level,*view,x['triangles'],round(x['area'],2),
                conflicts['backing'],conflicts['panels'],round(conflicts['area'],5),
                round(conflicts['depth'],4),' / '.join(sorted(items))]
        assert not remaining

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder',type=Path)
    p.add_argument('csv',type=Path)
    p.add_argument('--baseline',action='store_true',help='Read High only and allow crossings in older revisions')
    args=p.parse_args()
    levels=('high',) if args.baseline else ('high','low','vlow')
    rows=[r for level in levels for r in project(args.folder,level)]
    with args.csv.open('w') as h:
        w=csv.writer(h,lineterminator='\n')
        w.writerow(['number','car','level','end','side','degrees','cover_triangles','projected_mm2',
            'backing_pairs','panel_pairs','overlap_pair_sum_mm2','peak_lead_mm','parts'])
        w.writerows(rows)
    print(len(rows),'projections')
    bad=0
    for i,label in ((8,'backing'),(9,'panels')):
        fail=[r for r in rows if r[i]]
        bad+=len(fail)
        print(label,len(fail),'projections with overlap in',len({r[0]for r in fail}),'cars')
    if bad and not args.baseline:
        sys.exit(1)
