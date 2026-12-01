import sys,json
for f in sys.argv[1:]:
    try: o=json.loads(open('/home/claude/sr86/work/r64/results/heat_%s.txt'%f).readline())
    except Exception as e: print(f, 'unreadable', open('/home/claude/sr86/work/r64/results/heat_%s.txt'%f).read()[:300]); continue
    sp=o.get('spec') or {}
    print(f, o['build'], sp.get('tyres'), [c[1:3] for c in sp.get('comp',[])], 'blanket', sp.get('blanket'), 't0', (o.get('t0') or [0])[0], 'latRef', o.get('latRef'), 'km', o.get('km'))
    for k in ('first','mid','last'):
        r=o.get(k) or {}; print('   ',k, 'straight',r.get('straight'),'bend',r.get('bend'),'lat',r.get('lat'),'w',r.get('w'),'gr',r.get('gr'),'bl',r.get('bl'),'p',r.get('p'),'kmh',r.get('kmh'))
    print('    gk', o.get('gk'), o.get('nan') or '', (o.get('err') or '')[:200], o.get('errors') or '')
