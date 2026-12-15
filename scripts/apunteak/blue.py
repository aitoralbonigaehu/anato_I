"""Which notes sentences are set in blue (not mentioned in class this year) for «Apunte bisualak».

The notes extractor marks blue only from topic 15 (BLUE_FROM); the visual notes of earlier topics need it
too, without changing what the other modes show. Writes content/apunteak/blue-<week>.json:
{ sentence id: share of its letters set in blue }, only for sentences with some blue.

    python -I -X utf8 scripts/apunteak/blue.py 13 "<path to the topic's notes PDF>" ["<second part PDF>" ...]

Give the same PDF(s) the notes text was extracted from (content/notes-text/manifest.json says which).
"""
import json
import pathlib
import sys

import fitz

ROOT = pathlib.Path(__file__).resolve().parents[2]
NOT_TAUGHT = {0x0000FF, 0x6FA8DC, 0x999999, 0xB7B7B7, 0x666666}
# Sentences the PDF lays out in another order (checked by eye in the PDF): share of blue.
OVERRIDES = {13: {'w13/3.1/p15/s3': 1.0}}


def main(week: int, pdfs: list[str]) -> None:
    chars, blue = [], []
    for page in (pg for pdf in pdfs for pg in fitz.open(pdf)):
        for b in page.get_text('dict')['blocks']:
            for line in b.get('lines', []):
                for span in line['spans']:
                    for ch in span['text'].replace('\u200b', ''):
                        if ch.isalnum():
                            chars.append(ch.lower())
                            blue.append(span['color'] in NOT_TAUGHT)
    full = ''.join(chars)
    src = (ROOT / f'content/notes-text/w{week}.ts').read_text(encoding='utf-8')
    blocks = json.loads(src[src.index('= [') + 2 : src.rindex('];') + 1])
    out, pos, lost = {}, 0, []
    for b in blocks:
        for s in b['sentences']:
            key = ''.join(c.lower() for c in ''.join(p['text'] for p in s['parts']) if c.isalnum())
            if not key:
                continue
            i, n = full.find(key, pos), len(key)
            if i < 0:  # laid out elsewhere in the PDF (a caption, a column): look in the whole text
                i = full.find(key)
            if i < 0:  # a few sentences differ by a stray character: match their first and last words
                head, tail = key[:24], key[-24:]
                i = full.find(head, pos)
                if i < 0:
                    i = full.find(head)
                j = full.find(tail, i) if i >= 0 else -1
                if i < 0:
                    lost.append(s['id'])
                    continue
                n = j + len(tail) - i if 0 <= j and j - i < 2 * n else n
            share = sum(blue[i : i + n]) / n
            pos = max(pos, i + n)
            if share > 0:
                out[s['id']] = round(share, 2)
    out.update(OVERRIDES.get(week, {}))
    lost = [x for x in lost if x not in OVERRIDES.get(week, {})]
    (ROOT / f'content/apunteak/blue-{week}.json').write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'{len(out)} sentences with blue; not matched: {lost}')


if __name__ == '__main__':
    main(int(sys.argv[1]), sys.argv[2:])
