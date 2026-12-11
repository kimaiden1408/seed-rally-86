# Round 86: the Shuto network from the region's motorways (work/r86/osm/motorways.json): the ways named for the Shuto
# Expressway, and every slip road joined to them through shared nodes that is not another operator's road. Writes
# work/r86/net/shuto.json: ways (id, tags, nodes, lat/lon), and the network's ends (a slip road's street end, a handover
# to another expressway). usage: python3 tools/shuto86_net.py
import json, collections, math, os, sys
d = json.load(open('work/r86/osm/motorways.json'))
W = {e['id']: e for e in d['elements'] if e['type'] == 'way' and e.get('geometry') and len(e['nodes']) == len(e['geometry'])}
OTHER = ('東名', '中央自動車道', '中央道', '関越', '東北自動車道', '常磐', '東関東', '京葉道路', '館山', '東京湾アクア', '第三京浜', '横浜横須賀', '保土ヶ谷', '東京外環', '首都圏中央', '横浜新道', '南本牧', '新湘南', '横浜港', '圏央', '外環', 'アクアライン', '京葉', '東京外かく', '北関東', '富津', '鴨川', '千葉東金', '狭山', '国道')
def shuto(t): n = t.get('name', '') + ' ' + t.get('official_name', ''); return '首都高速' in n or '首都高' in n
def other(t): n = t.get('name', '') + ' ' + t.get('ref', ''); return any(k in n for k in OTHER)
byNode = collections.defaultdict(list)
for w in W.values():
    for k, n in enumerate(w['nodes']): byNode[n].append((w['id'], k))
seed = [i for i, w in W.items() if shuto(w.get('tags', {}))]
keep = set(seed); q = list(seed)
while q:
    i = q.pop(); w = W[i]
    for n in w['nodes']:
        for j, k in byNode[n]:
            if j in keep: continue
            t = W[j].get('tags', {})
            if shuto(t) or (t.get('highway') == 'motorway_link' and not other(t)): keep.add(j); q.append(j)
print('seed', len(seed), 'kept', len(keep))
# (the ends: a node of a kept way at a way's end that meets no other kept way; its kind: 'other' if it meets another
# operator's motorway, 'street' if nothing in the motorway data, 'cut' if the data stops there)
ends = []
for i in keep:
    w = W[i]
    for k in (0, len(w['nodes']) - 1):
        n = w['nodes'][k]; ks = [j for j, kk in byNode[n] if j != i and j in keep]
        if ks: continue
        oth = [j for j, kk in byNode[n] if j != i and j not in keep]
        g = w['geometry'][k]
        edge = g['lat'] < 35.305 or g['lat'] > 35.945 or g['lon'] < 139.455 or g['lon'] > 140.015
        ends.append({'way': i, 'at': k, 'node': n, 'lat': g['lat'], 'lon': g['lon'], 'kind': 'cut' if edge else 'other' if oth else 'street', 'to': oth[:3]})
c = collections.Counter(e['kind'] for e in ends); print('ends', c)
km = collections.Counter(); kml = 0
def wlen(w):
    G = w['geometry']; s = 0
    for a, b in zip(G, G[1:]): s += math.hypot((b['lat'] - a['lat']) * 111320, (b['lon'] - a['lon']) * 111320 * math.cos(math.radians(a['lat'])))
    return s
for i in keep:
    w = W[i]; t = w.get('tags', {}); L = wlen(w)
    if t.get('highway') == 'motorway': km[t.get('ref', '?')] += L / 1000
    else: kml += L / 1000
print('motorway km by ref', sorted(((k, round(v, 1)) for k, v in km.items()), key=lambda a: -a[1]), 'links km', round(kml, 1), 'total', round(sum(km.values()) + kml, 1))
lat = [g['lat'] for i in keep for g in W[i]['geometry']]; lon = [g['lon'] for i in keep for g in W[i]['geometry']]
print('bbox', min(lat), max(lat), min(lon), max(lon))
os.makedirs('work/r86/net', exist_ok=True)
json.dump({'ways': [{'id': i, 'tags': W[i].get('tags', {}), 'nodes': W[i]['nodes'], 'g': [[round(g['lat'], 7), round(g['lon'], 7)] for g in W[i]['geometry']]} for i in sorted(keep)], 'ends': ends}, open('work/r86/net/shuto.json', 'w'))
print('written', os.path.getsize('work/r86/net/shuto.json'))
