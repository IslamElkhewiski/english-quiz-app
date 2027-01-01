#!/usr/bin/env python3
"""Filter repeated key words in a new PDF.   python3 filter-pdf.py NEW.pdf NN [data.js] [ROW=Word:meaning ...]
NN = the number of this PDF in the app (24, 25 ...). Writes pdf/NN.pdf, pdf/NN-1.png and new-words-NN.txt.
A replacement is chosen from the same sentence; override it with e.g.  3=Review:يراجع
Needs:  pip install pymupdf pdfplumber arabic-reshaper python-bidi   (and node)"""
import sys, os, re, json, html, subprocess, logging, unicodedata
import fitz, pdfplumber, arabic_reshaper
from bidi.algorithm import get_display
logging.disable(logging.CRITICAL)
args = [a for a in sys.argv[1:] if not re.match(r'\d+=', a)]
if len(args) < 2: sys.exit(__doc__)
src, num, app = args[0], int(args[1]), args[2] if len(args) > 2 else 'data.js'
over = {int(a.split('=')[0]): a.split('=', 1)[1].split(':', 1) for a in sys.argv[1:] if re.match(r'\d+=', a)}
FONT = next((f for f in ['C:/Windows/Fonts/arialbd.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
             '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if os.path.exists(f)), None)
if not FONT: sys.exit('No Arabic bold font found (Arial or DejaVu).')
LATIN = next((f for f in ['C:/Windows/Fonts/arialbd.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
              '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'] if os.path.exists(f)), FONT)
# the sentence must use a real TTF, the built-in font loses "ff" (off, traffic)
REG = LATIN.replace('arialbd', 'arial').replace('Arial Bold', 'Arial').replace('LiberationSans-Bold', 'LiberationSans-Regular')
CSS = '@font-face{font-family:a;src:url(%s)}@font-face{font-family:a;src:url(%s);font-weight:bold}*{margin:0;padding:0;font-family:a}' % (os.path.basename(REG), os.path.basename(LATIN))
ARCH = fitz.Archive(os.path.dirname(LATIN))
L = open(app, encoding='utf-8').read().split('\n')
def block(name):
    i = next(i for i, l in enumerate(L) if l.startswith('const ' + name))
    j = next(k for k in range(i, len(L)) if L[k] == '};')
    return '\n'.join(L[i:j + 1])
js = block('WORDS') + '\n' + block('WORD_DICT') + '\nprocess.stdout.write(JSON.stringify([WORDS, WORD_DICT]))'
WORDS, DICT = json.loads(subprocess.run(['node'], input=js, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
singles = lambda w: [k for k in (re.sub(r"[^a-z0-9' ]", '', p.lower()).strip() for p in re.split(r'\s*/\s*', w)) if k and ' ' not in k]
first = (num - 1) * 10 + 1
used = {k: int(n) for n, v in WORDS.items() if not first <= int(n) < first + 10 for k in singles(v[0])}
STOP = set("about after again before because being could every from have just make sure that their them then there they this when with will your what which would right gotta gonna wanna sorry great good nice sure quick really always still much more also over into onto around down only even well thing things".split())

with pdfplumber.open(src) as p:
    table = p.pages[0].find_tables()[0]
    rows, cells = table.extract()[1:], [r.cells for r in table.rows][1:]
doc = fitz.open(src); pg = doc[0]
spans = [s for b in pg.get_text('dict')['blocks'] for l in b.get('lines', []) for s in l['spans'] if s['text'].strip()]
inside = lambda c: [s for s in spans if fitz.Rect(c).contains(fitz.Point((s['bbox'][0] + s['bbox'][2]) / 2, (s['bbox'][1] + s['bbox'][3]) / 2))]
union = lambda ss: fitz.Rect(min(s['bbox'][0] for s in ss), min(s['bbox'][1] for s in ss), max(s['bbox'][2] for s in ss), max(s['bbox'][3] for s in ss))
common = lambda ss: max({s['color'] for s in ss}, key=lambda v: sum(len(s['text']) for s in ss if s['color'] == v))
rgb = lambda c: tuple(((c >> q) & 255) / 255 for q in (16, 8, 0))

jobs, report, failed = [], [], 0
for k, (row, cell) in enumerate(zip(rows, cells), 1):
    word = unicodedata.normalize('NFKC', re.sub(r'^\s*\d+\.\s*', '', row[0].replace('\n', ' '))).strip()
    sent = unicodedata.normalize('NFKC', ' '.join(row[1].split()))   # NFKC splits ligatures such as ff, ffi
    n = first + k - 1
    dup = [s for s in singles(word) if s in used]
    if not dup and k not in over:
        for s in singles(word): used[s] = n
        continue
    if k in over:
        new, mean = over[k]
    else:
        cand = [w for w in re.findall(r"[A-Za-z][A-Za-z-]{3,}", sent) if w.lower() not in used and w.lower() not in STOP and w.lower() in DICT]
        cand.sort(key=len, reverse=True)
        new, mean = (cand[0].capitalize(), DICT[cand[0].lower()]) if cand else (None, None)
    m = new and re.search(r'\b' + re.escape(new) + r'\b', sent, re.I)
    if not m or any(s in used for s in singles(new)):
        report.append('NOT CHANGED row %d "%s": choose a word yourself, add  %d=Word:meaning   sentence: %s' % (k, word, k, sent)); failed += 1; continue
    for s in singles(new): used[s] = n
    a, b, c = (inside(cell[i]) for i in (0, 1, 2))
    dark = common(b); blue = next((s['color'] for s in b if s['color'] != dark), a[-1]['color'])
    top = min(s['origin'][1] for s in c); old = [s for s in c if s['origin'][1] < top + 2]
    ys = sorted({round(s['origin'][1], 1) for s in b}); size = b[0]['size']
    lh = ys[1] - ys[0] if len(ys) > 1 else size * 1.55
    body = html.escape(sent[:m.start()]) + '<b style="color:#%06x">%s</b>' % (blue, html.escape(m[0])) + html.escape(sent[m.end():])
    rb = union(b)
    box = fitz.Rect(rb.x0 - 1.4, ys[0] - size * .905 - (lh - size * 1.15) / 2, cell[1][2] - 6, cell[1][3] - 1)
    for r in (union(a), rb, union(old)): pg.add_redact_annot(r + (0, 1, 0, -1), fill=False)
    jobs.append((a, old, new, mean, body, box, size, lh, dark, cell[2][2]))
    report.append('row %d (sentence %d): %s -> %s (%s)   [repeats sentence %s]' % (k, n, word, new, mean, ', '.join(str(used[s]) for s in dup) or '-'))

pg.apply_redactions(images=0, graphics=0)
for a, old, new, mean, body, box, size, lh, dark, right in jobs:
    s0 = a[0]; head = re.match(r'\s*\d+\.', ''.join(s['text'] for s in a))[0].strip() + ' '
    f, lat = fitz.Font(fontfile=FONT), fitz.Font(fontfile=LATIN)
    pg.insert_text(s0['origin'], head, fontsize=s0['size'], fontname='LB', fontfile=LATIN, color=rgb(s0['color']))
    pg.insert_text((s0['origin'][0] + lat.text_length(head, s0['size']), s0['origin'][1]), new, fontsize=s0['size'], fontname='LB', fontfile=LATIN, color=rgb(a[-1]['color']))
    pg.insert_htmlbox(box, '<div style="font-size:%spx;line-height:%.2f;color:#%06x">%s</div>' % (size, lh / size, dark, body), css=CSS, archive=ARCH)
    vis = get_display(arabic_reshaper.reshape(mean)); sz = old[0]['size'] * .92
    pg.insert_text((right - 8 - f.text_length(vis, sz), old[0]['origin'][1]), vis, fontsize=sz, fontname='AB', fontfile=FONT, color=rgb(old[0]['color']))
os.makedirs('pdf', exist_ok=True)
out = 'pdf/%02d.pdf' % num
if os.path.abspath(out) == os.path.abspath(src): sys.exit('Keep the input PDF outside the pdf/ folder.')
doc.subset_fonts(); doc.save(out, garbage=4, deflate=True)
for i, page in enumerate(fitz.open(out), 1): page.get_pixmap(dpi=200).save('pdf/%02d-%d.png' % (num, i))
open('new-words-%02d.txt' % num, 'w', encoding='utf-8').write('\n'.join(report) + '\n')
print('\n'.join(report) or 'No repeated key words.'); print('Saved', out)
sys.exit(1 if failed else 0)
