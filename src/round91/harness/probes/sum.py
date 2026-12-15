import sys, json, glob, os
for f in sorted(glob.glob(sys.argv[1] + '/*.txt')):
    t = open(f).read(); name = os.path.basename(f)[:-4]; row = name.ljust(14)
    st = None; d = None
    for line in t.splitlines():
        if line.startswith('start'):
            try: st = json.loads(line[6:])
            except: st = {'ok': False, 'err': line[:200]}
        elif line.startswith('{"waited"'): d = json.loads(line)
    if not st: print(row, 'no start', t[-300:].replace('\n', ' ')); continue
    if not st.get('ok'): print(row, 'START FAILED', str(st.get('err'))[:200]); continue
    if not d: print(row, 'no audit', t[-300:].replace('\n', ' ')); continue
    r = d['roads']; j = d['junctions']; dr = d['draw'] if isinstance(d['draw'], dict) else {}
    print('%s start %4.1fs | km %5.1f holes %4d bumps %4d (>0.2 %4d, max %4.1f) walls %4d land %3d off %4d | junc pairs %4d bad %3d | %4.2fM tri %4d calls | %4d ms/sq' % (row, st['ms']/1000, r['km'], r['holes'], r['bumps'], r['bigBumps'], r['maxBump'], r['walls'], r['landOver'], r['offModel'], j['pairs'], j['bad'], dr.get('tri', 0)/1e6, dr.get('calls', 0), d['workerMsPerSquare']))
