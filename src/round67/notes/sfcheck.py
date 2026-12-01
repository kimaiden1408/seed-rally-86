import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import time
from ovp import overpass
C = {'suzuka': (34.8431,136.5410), 'fuji': (35.3714,138.9271), 'tsukuba': (36.1503,139.9200), 'monza': (45.6156,9.2811),
 'silverstone': (52.0733,-1.0147), 'bathurst': (-33.4469,149.5571), 'laguna': (36.5843,-121.7535), 'imola': (44.3439,11.7167),
 'brands': (51.3569,0.2631), 'zandvoort': (52.3888,4.5409), 'inje': (38.0035, 128.2905), 'monaco': (43.7347,7.4206),
 'nring': (50.3330,6.9420), 'spa': (50.4372,5.9714), 'lydden': (51.1782,1.1988), 'loheac': (47.864,-1.8935), 'holjes': (60.917,12.554),
 'montalegre': (41.846,-7.757), 'hell': (63.406,10.919), 'interlagos': (-23.7036,-46.6997), 'redbull': (47.2197,14.7647)}
for k in sys.argv[1:] or C:
    la, lo = C[k]
    q = f'[out:json][timeout:60];(node[raceway](around:2500,{la},{lo});node["name"~"start|finish|ziel|grid|ligne|départ|arrivée|partenza|traguardo|スタート|ゴール|フィニッシュ|コントロール|출발|결승|control line|timing",i](around:2500,{la},{lo});node[highway=checkpoint](around:2500,{la},{lo});way[raceway~"start|finish|grid|line"](around:2500,{la},{lo}););out tags center;'
    try: J = overpass(q)
    except Exception as e: print(k, 'FAILED', e); continue
    print('==', k, len(J['elements']))
    for e in J['elements'][:12]:
        c = e.get('center') or {'lat': e.get('lat'), 'lon': e.get('lon')}
        print('   ', e['type'], e['id'], '%.6f,%.6f' % (c['lat'], c['lon']), e.get('tags'))
    time.sleep(1)
