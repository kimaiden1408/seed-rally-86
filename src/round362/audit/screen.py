"""Scan the rigid interior and the crew frames captured by capture.js."""
import csv
import ctypes as c
import json
import os
from pathlib import Path
import sys

import numpy as np

touch = c.CDLL(os.getenv("TOUCH", "./touch168.so")).touch
touch.argtypes = [c.c_void_p, c.c_int] * 3
pairs = np.empty((120000, 2), dtype=np.int32)


def contacts(a, b):
    if not len(a) or not len(b):
        return pairs[:0]
    assert a.flags.c_contiguous and b.flags.c_contiguous
    n = touch(a.ctypes.data, len(a), b.ctypes.data, len(b), pairs.ctypes.data, len(pairs))
    if n >= len(pairs):
        raise RuntimeError("overflow")
    return pairs[:n]


def vehicle(path):
    meta = json.loads(path.read_text())
    data = meta["data"]
    whole = np.fromfile(path.with_suffix(".bin"), "<f").reshape(-1, 3, 3).astype(float) * 1000
    assert np.isfinite(whole).all()
    body = whole[meta["offset"]:]
    tag, kind, start, end, panel = map(np.array, zip(*meta["items"]))
    assert len(body) == end[-1]
    tag, kind, panel = [np.repeat(col, end-start) for col in (tag, kind, panel)]
    cage = tag == "cage"
    fixed = tag != "@control"
    seat = (kind == "Seat") & ~fixed
    stick = np.isin(kind, ["Lever", "HB"]) & ~fixed
    pieces = np.array(["Pedal0", "Pedal1", "Pedal2"])
    # Door furniture vs bars, bucket shell vs bars, column and controls vs trim.
    trim = (np.isin(kind, ["footwell", "footrest", "footrest return", "fascia",
           "foot plate", "instrument", "heel plate", "centre tunnel",
           "switch tower", "lower bulkhead"]) & fixed) | cage
    moving = (~fixed) & np.isin(kind, ["Lever", "Wheel", "HB"])
    result = dict(num=meta["num"], id=meta["id"], level=meta["level"],
                  crew="coarse" if meta["low"] else "full", poses=len(data),
                  door_pairs=len(contacts(body[(panel > 0) & fixed], body[cage])),
                  seat_pairs=len(contacts(body[seat], body[cage])),
                  control_pairs=len(contacts(body[moving], body[trim])))
    # Sample one complete stroke of each individual pedal. Only the top end
    # of the shank is allowed to pass through the shaft and bearing block.
    low, high = body.min(1), body.max(1)
    failures = {}
    counts = dict(strokes=0, pedal_hits=0, leg_frames=0, shoe_frames=0,
                  rim_frames=0, head_pairs=0, navigator_pairs=0)

    def near(tris, test):
        start, end = tris.min((0, 1)), tris.max((0, 1))
        return np.flatnonzero(test & (high > start).all(1) & (low < end).all(1))

    for j, phase in enumerate(["clutch", "rightBrake", "throttle"]):
        hinge = np.array(meta["pedals"][j]["hinge"]) * 1000
        for frame in data:
            if frame["i"] != phase:
                continue
            counts["strokes"] += 1
            a, b = frame["parts"][pieces[j]]
            p = whole[a:b]
            assert len(p) > 0
            active = near(p, fixed)
            overlap = contacts(p, body[active])
            if not len(overlap):
                continue
            pt = p[overlap[:, 0]]
            idx = active[overlap[:, 1]]
            shaft = (tag[idx] == "hold") & np.isin(kind[idx], ["box", "cylinder"])
            shaft &= np.linalg.norm(pt - hinge, axis=2).min(1) < 25
            if not shaft.all():
                counts["pedal_hits"] += 1
                failures.setdefault(phase, (frame["t"], kind[idx[~shaft][0]]))

    # Test both skinned boots and legs against rigid surfaces at every pose.
    # The cloth and foam of the seat and belts are intentionally in contact.
    test = fixed | stick
    for frame in data:
        parts = {k: whole[a:b] for k, (a, b) in frame["parts"].items()}
        assert all(len(v) > 0 for v in parts.values())
        hits = set()
        for name, group in parts.items():
            if name.endswith("Head"):
                counts["head_pairs"] += len(contacts(group, body[cage]))
                continue
            if name.startswith("CFoot"):
                active = near(group, test)
                counts["navigator_pairs"] += len(contacts(group, body[active]))
                continue
            if not name.startswith(("DShin", "DFoot", "DThigh")):
                continue
            active = near(group, test)
            cross = contacts(group, body[active])
            if len(cross):
                hits.add("leg_frames")
                failures.setdefault(name, (frame["i"], frame["t"], kind[active[cross[0,1]]]))
            for opponent in ["Wheel", *pieces] + (["DFootR"] if name == "DFootL" else []):
                if len(contacts(group, parts[opponent])):
                    hits.add("rim_frames" if opponent == "Wheel" else "shoe_frames")
                    failures.setdefault(name + "/" + opponent, (frame["i"], frame["t"]))
        for key in hits:
            counts[key] += 1
    if failures:
        print(path.stem, failures, file=sys.stderr)
    return dict(**result, **counts)


if __name__ == "__main__":
    paths = [p for p in Path(sys.argv[1]).glob("*.json") if p.stem != "cars"]
    if not paths:
        raise SystemExit("no crew captures")
    rows = [vehicle(p) for p in sorted(paths)]
    w = csv.DictWriter(sys.stdout, fieldnames=rows[0], lineterminator="\n")
    w.writeheader()
    w.writerows(sorted(rows, key=lambda r: (r["num"], r["level"])))
