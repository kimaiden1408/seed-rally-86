import sys, json, glob, os
def load(d):
    out = {}
    for f in glob.glob(d + '/*.txt'):
        t = open(f).read(); name = os.path.basename(f)[:-4]; st = None; dd = None
        for line in t.splitlines():
            if line.startswith('start'):
                try: st = json.loads(line[6:])
                except: st = {'ok': False}
            elif line.startswith('{"waited"'): dd = json.loads(line)
        if dd: r = dd['roads']; j = dd['junctions']; out[name] = (r['holes'], r['bigBumps'], r['maxBump'], r['walls'], r['landOver'], r['offModel'], j['bad'], r['km'])
    return out
dirs = sys.argv[1:]; D = [load(d) for d in dirs]
names = sorted(set().union(*[set(x) for x in D]))
print('place'.ljust(14) + ''.join(('| ' + os.path.basename(d)).ljust(34) for d in dirs))
print(' ' * 14 + ('| hol  big  max  wal lnd  off bad ').ljust(34) * len(dirs))
for n in names:
    row = n.ljust(14)
    for x in D:
        v = x.get(n)
        row += ('| %4d %4d %4.1f %4d %3d %4d %3d ' % v[:7] if v else '| -').ljust(34)
    print(row)
