import json, sys
def load(p):
    R = []
    for l in open(p):
        l = l.strip()
        if not l.startswith('{"type"'): continue
        try: R.append(json.loads(l))
        except Exception: pass
    return R
for p in sys.argv[1:]:
    R = load(p)
    if not R: print(p, 'no runs'); continue
    ej = [r['eJump'] for r in R if r.get('eJump') is not None]
    fz = [r['fzKN'] for r in R if r.get('fzKN') is not None]
    wm = [r['wMax'] for r in R if r.get('wMax') is not None]
    bad = [r for r in R if r.get('bad')]
    nf = [r for r in R if any(x is None for x in [r.get('eJump'), r.get('fzKN')])]
    print(f"{p}: runs {len(R)}; energy jump >3 J/kg: {sum(e>3 for e in ej)}, >10: {sum(e>10 for e in ej)}, largest {max(ej):.1f}; heaviest wheel load {max(fz):.0f} kN; spin >10 rad/s: {sum(w>10 for w in wm)}, fastest {max(wm):.1f}; bad {len(bad)}")
