# Round 78: read an FMOD Studio bank's metadata (format 0x50): parameters, curves, controllers, instruments and samples
import struct, sys
def guid(b): return b[:16].hex()
class Bank:
    def __init__(self, fn):
        d = self.d = open(fn, 'rb').read(); self.ch = []
        def walk(off, end, path):
            while off + 8 <= end:
                cid = d[off:off+4]; size = struct.unpack_from('<I', d, off + 4)[0]
                if cid == b'LIST': walk(off + 12, off + 8 + size, path + [d[off+8:off+12].decode('latin1')])
                else: self.ch.append((tuple(path), cid.decode('latin1'), off + 8, size))
                off += 8 + size + (size & 1)
        walk(12, 8 + struct.unpack_from('<I', d, 4)[0], [])
    def chunks(self, cid): return [(p, self.d[o:o+s]) for p, c, o, s in self.ch if c == cid]
    def params(self):
        P = {}
        for p, b in self.chunks('PRMB'):
            g = guid(b); n = struct.unpack_from('<H', b, 21)[0]; name = b[23:23+n-1].decode(); o = 23 + n
            mn, mx = struct.unpack_from('<2f', b, o); P[g] = (name, mn, mx, b[o+8:].hex())
        return P
    def curves(self):
        C = {}
        for p, b in self.chunks('CURV'):
            g = guid(b); n, st = struct.unpack_from('<HH', b, 16); pts = []
            for k in range((len(b) - 20) // st): x, y, s, t = struct.unpack_from('<fffI', b, 20 + k * st); pts.append((round(x, 3), round(y, 3), round(s, 3), t))
            C[g] = pts
        return C
if __name__ == '__main__':
    B = Bank(sys.argv[1])
    for g, v in B.params().items(): print('PARM', g[:8], v[:3])
    for g, v in B.curves().items(): print('CURV', g[:8], v)
