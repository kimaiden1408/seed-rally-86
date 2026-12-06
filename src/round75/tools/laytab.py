import json,sys
for l in open(sys.argv[1]):
    if not l.startswith('{'):
        if l.strip(): print(l[:300])
        continue
    d=json.loads(l)
    if 'error' in d: print(d.get('name'), d['error'][:300]); continue
    o,n,v=d['off'],d['on'],d['vsSurvey']
    print(f"{d['name']:13s} {n['km']:5.1f} km read {n['fineShare']*100:3.0f}% | grade p99 {o['gradeP99']:4.1f}->{n['gradeP99']:4.1f} max {o['gradeMax']:4.1f}->{n['gradeMax']:4.1f} | detail {o['detail62m_cm']:4.1f}->{n['detail62m_cm']:4.1f} cm | R<150 crests {n['crestR150']} dips {n['dipR150']}, tightest {n['tightestCrestR']}/{n['tightestDipR']} m | bank p50 {o['bankP50']}->{n['bankP50']} p95 {o['bankP95']}->{n['bankP95']} | off survey rms {v['rms_cm']} cm max {v['max_m']} m")
