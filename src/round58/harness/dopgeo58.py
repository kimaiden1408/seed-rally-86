# Round 58 (harness/dopgeo58.py): # the T13 orthophoto crop (RLP DOP20 2023): pixel <-> ETRS89/UTM32
DOP_E0, DOP_N1, DOP_RES = 354000.0, 5578460.0, 0.2
def utm2px(E, N): return ((E - DOP_E0) / DOP_RES - 0.5, (DOP_N1 - N) / DOP_RES - 0.5)
def px2utm(x, y): return (DOP_E0 + (x + 0.5) * DOP_RES, DOP_N1 - (y + 0.5) * DOP_RES)
