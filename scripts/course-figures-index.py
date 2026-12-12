"""
Builds content/course-figures-index.json for the "Irudi nagusiak" deck (components/shell/CourseFigureDeck.tsx):
every figure (panel) of the course PDFs on the Irudiak page, which figures are the same drawing printed again in
another document (an image hash of the crop, confirmed by the OCR'd labels), and which structures each figure
names (Belortzioak structures from content/belortzioak-links.json, else atlas structures from registry-meta.json).

Run from the project root after adding PDF pages or panels:  python scripts/course-figures-index.py
"""
import itertools
import json
import os
import re
import unicodedata

from PIL import Image

ROOT = os.getcwd()
PDF = os.path.join(ROOT, 'public', 'irudiak-pdf')

# The documents, in the order and with the file prefixes of components/shell/CourseFigures.tsx.
src = open(os.path.join(ROOT, 'components', 'shell', 'CourseFigures.tsx'), encoding='utf-8').read()
docs = []
for m in re.finditer(r"\{ title: '([^']+)', pages: (\d+)(?:, file: '([^']+)')? \}", src):
    docs.append({'title': m.group(1), 'pages': int(m.group(2)), 'file': m.group(3)})
assert docs, 'documents list not found in CourseFigures.tsx'

panels = {}
for f in ['course-figure-panels-legacy.json', 'course-figure-panels-recent.json']:
    panels.update(json.load(open(os.path.join(ROOT, 'content', f), encoding='utf-8')))


def norm(s):
    s = unicodedata.normalize('NFD', s)
    s = ''.join(ch for ch in s if unicodedata.category(ch) != 'Mn').lower()
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()


def dhash(im, n=12):
    g = im.convert('L').resize((n + 1, n), Image.LANCZOS)
    px = list(g.getdata())
    bits = 0
    for r in range(n):
        for c in range(n):
            bits = (bits << 1) | (px[r * (n + 1) + c] > px[r * (n + 1) + c + 1])
    return bits


# Structure names to find in the labels: the Belortzioak structures (linked to the by-structure view), then the
# atlas (registry) names not among them.
bel = json.load(open(os.path.join(ROOT, 'content', 'belortzioak-links.json'), encoding='utf-8'))
meta = json.load(open(os.path.join(ROOT, 'content', 'registry-meta.json'), encoding='utf-8'))
names = []
seen = set()
for k, v in bel.items():
    names.append((k, {'k': k, 'n': v['name'], **({'id': v['id']} if v.get('id') else {})}))
    seen.add(k)
# One-word atlas names that mean another structure on other pages: the ovary's "Kortexa" is read only in the
# genital system's figures, never as the brain's cortex.
ONLY_IN = {'kortexa': {'hautaketa-15-3', 'hautaketa-15-4'}}
for s in meta['structures']:
    k = norm(s['name'])
    if k and k not in seen and len(k) >= 5:
        names.append((k, {'n': s['name'], 'id': s['id']}))
        seen.add(k)


def carries_on(above, ln):
    """A line carries on the label above it: lower case or "(" first, a hyphen above, or the two centred on each
    other (a capital line aligned with the one above on its left or right edge is the next label of a column)."""
    up = above['text'].strip()
    # Two arrows in Mesonefrosa, and a time caption below the deferent duct.
    if (above['text'], ln['text']) in {
        ('Atzeko z. kardinala', 'Hodi mesonefrikoa'),
        ('(hodi deferentea)', 'hilabeterako: Sertoli-ren euspen-zelulak'),
    }:
        return False
    if re.match(r'[a-zñç(]', ln['text'].strip()) or up.endswith('-'):
        return True
    # "Hasierako / Hozi-zelulak": a word that needs its noun; "EPIPLOI / TXIKIA": one capital word, then more
    if ' ' not in up and re.search(r'(ko|ren|en)$', up, re.I):
        return True
    if ' ' not in up and up.isupper() and ln['text'].strip().isupper():
        return True
    tol = 0.4 * ln['h']
    centred = abs(above['x'] + above['w'] / 2 - ln['x'] - ln['w'] / 2) < 0.6 * ln['h']
    return centred and abs(above['x'] - ln['x']) > tol and abs(above['x'] + above['w'] - ln['x'] - ln['w']) > tol


def group(lines):
    """A label printed on two or three lines is one label (as CourseFigureDeck.tsx groups them)."""
    out = []
    last = []
    for ln in sorted(lines, key=lambda a: (a['y'], a['x'])):
        gi = None if ln.get('startsLabel') else next((i for i, o in enumerate(out) if min(o['x'] + o['w'], ln['x'] + ln['w']) - max(o['x'], ln['x']) > 0.4 * min(o['w'], ln['w'])
                   and ln['y'] - (o['y'] + o['h']) < 0.8 * ln['h'] and ln['y'] >= o['y'] and carries_on(last[i], ln)), None)
        if gi is None:
            out.append(dict(ln))
            last.append(ln)
            continue
        g = out[gi]
        last[gi] = ln
        x1 = max(g['x'] + g['w'], ln['x'] + ln['w'])
        y1 = max(g['y'] + g['h'], ln['y'] + ln['h'])
        g['x'], g['y'] = min(g['x'], ln['x']), min(g['y'], ln['y'])
        g['w'], g['h'] = x1 - g['x'], y1 - g['y']
        g['text'] = g['text'] + ' ' + ln['text']
    return out


def pattern(key):
    words = key.split()
    last = words.pop()
    cut = re.sub(r'(ak|a|k)$', '', last)
    stem = cut if len(last) >= 6 or len(cut) >= 3 else last
    return re.compile(r'\b' + ' '.join(words + [stem + '[a-z]{0,9}']) + r'\b')


patterns = [(pattern(k), v, len(k.split())) for k, v in names]
GENERAL = {'nerbioa', 'gongoila', 'dortsala', 'baraila', 'bentrala', 'erraiak', 'mesoa', 'sudura', 'hezurra', 'arteria', 'muskulua'}

recs = []
for d, doc in enumerate(docs):
    for page in range(1, doc['pages'] + 1):
        pid = f"{doc['file'] or d + 1}-{page}"
        path = os.path.join(PDF, pid + '.jpg')
        if not os.path.exists(path):
            continue
        im = Image.open(path)
        W, H = im.size
        try:
            lines = json.load(open(path + '.json', encoding='utf-8-sig'))
        except Exception:
            lines = []
        if isinstance(lines, dict):
            lines = lines.get('lines', [])
        for i, (l, t, r, b) in enumerate(panels.get(pid, [[0, 0, 1, 1]])):
            crop = im.crop((int(l * W), int(t * H), int(r * W), int(b * H)))
            inside = group([ln for ln in lines if l <= ln['x'] + ln['w'] / 2 <= r and t <= ln['y'] + ln['h'] / 2 <= b])
            # "N. bagoa" is "nerbio bagoa"; a label's lines are read as one phrase
            text = ' | '.join(re.sub(r'n', 'nerbio', norm(ln['text'])) for ln in inside)
            words = {w for w in text.replace('|', ' ').split() if len(w) > 3}
            found = []
            for rx, v, nw in sorted(patterns, key=lambda p: -p[2]):
                only = ONLY_IN.get(norm(v['n']))
                if only and pid not in only:
                    continue
                if rx.search(text) and v not in found:
                    found.append(v)
            # a name inside a longer one found ("gongoila" in "trigeminoaren gongoila"), and short or general
            # one-word names unless a label is that word alone, say nothing about the figure
            keys = [norm(v['n']) for v in found]
            label_set = {re.sub(r'n', 'nerbio', norm(ln['text'])) for ln in inside}
            found = [v for v, k in zip(found, keys)
                     if not any(k != o and re.search(r'' + re.escape(k) + r'', o) for o in keys)
                     and (' ' in k or (len(k) >= 7 and k not in GENERAL) or k in label_set)]
            once = set()
            found = [v for v in found if not (re.sub(r'k$', '', norm(v['n'])) in once or once.add(re.sub(r'k$', '', norm(v['n']))))]
            recs.append({'id': f'{pid}#{i}', 'page': pid, 'doc': d, 'p': page, 'i': i, 'crop': [l, t, r, b],
                         'labels': len(inside), 'hash': dhash(crop), 'words': words, 'names': found[:10]})

# Same drawing printed again: a close image hash with labels mostly shared, or a near-identical image.
parent = list(range(len(recs)))


def find(a):
    while parent[a] != a:
        parent[a] = parent[parent[a]]
        a = parent[a]
    return a


for a, b in itertools.combinations(range(len(recs)), 2):
    ra, rb = recs[a], recs[b]
    if ra['page'] == rb['page']:
        continue
    dist = bin(ra['hash'] ^ rb['hash']).count('1')
    wa, wb = ra['words'], rb['words']
    jac = len(wa & wb) / max(1, len(wa | wb))
    if (dist <= 30 and jac >= 0.5) or dist <= 12 or (dist <= 50 and jac >= 0.8 and min(len(wa), len(wb)) >= 5):
        parent[find(a)] = find(b)

groups = {}
for i, r in enumerate(recs):
    groups.setdefault(find(i), []).append(r['id'])

out = {
    'docs': [{'title': d['title'], 'file': d['file']} for d in docs],
    'figures': [
        {k: r[k] for k in ('id', 'page', 'doc', 'p', 'i', 'crop', 'labels', 'names')}
        | {'copies': [x for x in groups[find(n)] if x != r['id']]}
        for n, r in enumerate(recs)
    ],
}
with open(os.path.join(ROOT, 'content', 'course-figures-index.json'), 'w', encoding='utf-8', newline='\n') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    f.write('\n')
rep = [g for g in groups.values() if len(g) > 1]
print(len(recs), 'figures;', len(rep), 'drawn more than once:', sorted(rep, key=len, reverse=True)[:8])
print('with structure names:', sum(1 for r in recs if r['names']))
