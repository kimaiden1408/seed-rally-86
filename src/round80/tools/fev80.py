# Round 80: cross-reference an FMOD Studio bank's chunks by GUID (format 0x50), to map events -> sheets -> instruments -> waves
import struct, sys, re
sys.path.insert(0, '/home/claude/sr86/tools')
from fev78 import Bank
def g(b, o=0): return b[o:o+16].hex()
class XB(Bank):
    def __init__(self, fn, fsb_names):
        super().__init__(fn)
        self.names = fsb_names
        self.own = {}   # guid -> (cid, idx, bytes)
        self.list_ = []
        for k, (p, c, o, s) in enumerate(self.ch):
            b = self.d[o:o+s]; self.list_.append((p, c, b))
            if s >= 16 and c not in ('PROP', 'PMEF', 'CTRO', 'LCNT', 'PLST', 'INST', 'MAP ', 'BUS ', 'SND ', 'FMT ', 'SNDH', 'STDT', 'STBL'):
                self.own.setdefault(g(b), (c, k, b))
        # INST chunks belong to the following WAIB/MUIB (same LIST)
    def refs(self, b, skip=16):
        out = []
        for o in range(skip, len(b) - 15):
            h = g(b, o)
            if h in self.own: out.append((o, h, self.own[h][0]))
        return out

def decode(bank_fn, fsb_fn, guids_txt=None):
    import fsb5
    f = fsb5.FSB5(open(fsb_fn, 'rb').read()); names = [s.name for s in f.samples]
    B = XB(bank_fn, names)
    W = {g(b): names[struct.unpack_from('<H', b, 22)[0]] for p, b in B.chunks('WAV ')}
    O = {}   # guid -> description
    for p, b in B.chunks('WAIB'): O[g(b)] = 'wave:' + W.get(g(b, 16), '?')
    # MUIB + PLST share a LIST (MUIT); walk lists in order
    cur = None
    for p, c, b in B.list_:
        if c == 'MUIB': cur = g(b)
        if c == 'PLST' and cur:
            n = (len(b) - 12) // 20
            O[cur] = 'multi[' + ', '.join(O.get(g(b, 12 + 20 * k), '?').replace('wave:', '') for k in range(n)) + ']'
            cur = None
    for p, b in B.chunks('PEFB'):
        n = struct.unpack_from('<H', b, 20)[0]; O[g(b)] = 'fx:' + b[22:22 + n - 1].decode('latin1')
    for p, b in B.chunks('BEFB'):
        O[g(b)] = 'bfx:%d' % struct.unpack_from('<I', b, 20)[0]
    for p, b in B.chunks('GBSB'): O[g(b)] = 'track'
    for p, b in B.chunks('MBSB'): O[g(b)] = 'master'
    for p, b in B.chunks('IBSB'): O[g(b)] = 'input'
    P = {}
    for pp, b in B.chunks('PRMB'):
        n = struct.unpack_from('<H', b, 21)[0]; P[g(b)] = b[23:23 + n].split(b'\0')[0].decode('latin1')
    C = {}
    for pp, b in B.chunks('CURV'):
        st = struct.unpack_from('<H', b, 34)[0]; pts = []
        for k in range((len(b) - 36) // st):
            x, y, sh = struct.unpack_from('<fff', b, 36 + k * st); pts.append((round(x, 3), round(y, 3), round(sh, 3)))
        C[g(b)] = pts
    EV = {}
    if guids_txt:
        for line in open(guids_txt):
            m = re.match(r'\{([0-9a-f-]+)\}\s+event:/(.+)', line.strip())
            if m:
                u = m.group(1).replace('-', ''); bb = bytes.fromhex(u)
                le = bb[3::-1] + bb[5:3:-1] + bb[7:5:-1] + bb[8:]
                EV[le.hex()] = m.group(2)
    ctrls = []
    for p, b in B.chunks('CTRL'):
        ctrls.append((g(b), g(b, 16), g(b, 32), g(b, 48), struct.unpack_from('<I', b, 64)[0]))
    mods = []
    for p, b in B.chunks('MODU'):
        mods.append((g(b), g(b, 16), b[32:].hex()))
    out = []
    for p, b in B.chunks('EVTB'):
        e = g(b); out.append('EVENT %s' % EV.get(e, e[:8]))
        for pp, lb in B.chunks('PMLB'):
            if g(lb, 32) != e: continue
            pg = g(lb); ents = []
            st = struct.unpack_from('<H', lb, 50)[0] if len(lb) >= 52 else 24
            n = (len(lb) - 52) // st if len(lb) >= 52 else 0
            for k in range(n):
                o = 52 + k * st; ig = g(lb, o); s0, ln = struct.unpack_from('<ff', lb, o + 16)
                ents.append('%s @%.3f+%.3f' % (O.get(ig, ig[:8]), s0, ln))
            out.append('  param %-10s sheet: %s' % (P.get(pg, pg[:8]), '; '.join(ents) if ents else '-'))
            for cg, tg, prm, cv, prop in ctrls:
                if prm != pg: continue
                out.append('     ctrl -> %-40s prop %d curve %s' % (O.get(tg, tg[:8]), prop, C.get(cv, C.get(cg, '?'))))
    out.append('MODULATORS')
    for mg, tg, rest in mods: out.append('  %s on %s: %s' % (mg[:8], O.get(tg, tg[:8]), rest))
    return B, O, P, C, out
if __name__ == '__main__':
    B, O, P, C, out = decode(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
    print('\n'.join(out))
