# Round 61: the English strings the Tyres tab shows (from patches/r61_ty.js), for the translations
import re, json, sys
s = open('patches/r61_ty.js', encoding='utf-8').read()
keys = []
def add(k):
    if k not in keys: keys.append(k)
def block(name):
    i = s.index('const ' + name); j = s.index('\n};', i); return s[i:j]
for nm in ['TY61_CON', 'TY61_PAT', 'TY61_RUB', 'TY61_WHL']:
    for m in re.finditer(r"\bn: '([^']+)'", block(nm)): add(m.group(1))
i = s.index('const TY61_PRE'); j = s.index('\n];', i)
for m in re.finditer(r"\[\s*'([^']+)', ty61A", s[i:j]): add(m.group(1))
i = s.index('const TY61_NOTE'); j = s.index('\n};', i)
for m in re.finditer(r"\w+: '([^']+)'", s[i:j]): add(m.group(1))
i = s.index('function ws61Tab')
for m in re.finditer(r"text: '([^']+)'|W\.sec\('([^']+)'\)|W\.row\('([^']+)'|el2\('([^']+)'|aria-label': '([^']+)'|\[\d, '([^']+)'\]|\['\w+', '([^']+)'\]|opt\('', '([^']+)'\)|, '([A-Z][^']+[.:])'\)", s[i:]):
    for g in m.groups():
        if g: add(g)
for k in ["Your own tyres", "It runs on tyres and wheels of your own design: see Tyres."]: add(k)
# the patterns with numbers in them
pats = ['{0} mm ({1} in)', '{0}% of its width', '{0}, {1} mm across', 'tyre {0} kg, wheel {1} kg', '{0} kg at {1} bar', '{0}-{1} bar cold, {2} hot',
        '{0} N per degree; grip peaks at {1}°', '{0} kg per tonne', '{0}× a rally tarmac tyre’s',
        'They stand {0}% taller than the body’s own: the car rides higher, and they fill its arches.',
        'Front and rear differ in diameter by {0} mm: each turns at its own speed.']
json.dump({'keys': keys, 'pats': pats}, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(keys), 'keys,', len(pats), 'patterns')
