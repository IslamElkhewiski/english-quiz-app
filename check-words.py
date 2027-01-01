#!/usr/bin/env python3
"""Run after adding a PDF:  python3 check-words.py 
Checks (0) every sentence has a WORDS entry [word, Arabic meaning], (1) every word of every sentence has an Arabic meaning (no "كلمة (...)"),
(2) each LIBRARY entry has equal numbers of sentences and translations (no audio recordings are needed),
(3) sentence numbers continue without gaps,
(4) no single key word is repeated."""
import sys, subprocess, tempfile, os
here = os.path.dirname(os.path.abspath(__file__))
p = os.path.join(here, 'data.js')
text = open(p, encoding='utf-8').read() + '\n' + open(os.path.join(here, 'app.js'), encoding='utf-8').read()
L = text.split('\n')
def find(prefix): return next(i for i, l in enumerate(L) if l.startswith(prefix))
a = find('const LIBRARY')
b = next(i for i in range(a, len(L)) if L[i] == '];') + 1
w = find('const WORDS')
we = next(i for i in range(w, len(L)) if L[i] == '};')
c, d = find('const WORD_DICT'), find('const CONTRACTIONS')
e = next(i for i in range(d, len(L)) if L[i] == '};')
h, f, g = find('const plain'), find('function stdWord'), find('function renderClickableSentence')
js = "\n".join(L[a:b] + L[w:we+1] + L[c:e+1] + L[h:h+2] + L[f:g]) + r"""
let bad = 0, prev = 0, tokens = 0; const missing = {};
LIBRARY.forEach((e, k) => {
  const n = e.sentences.length;
  if (e.tr.length !== n) { console.log('COUNT MISMATCH in entry', k + 1, e.name); bad++; }
  e.sentences.forEach(s => {
    if (!WORDS[s.n] || !WORDS[s.n][0] || !WORDS[s.n][1]) { console.log('NO WORD ENTRY (add to WORDS):', s.n); bad++; }
    if (s.n !== prev + 1) { console.log('NUMBERING gap/jump at', s.n, 'after', prev); bad++; } prev = s.n;
    s.t.split(/(\s+|\u2014)/).forEach(tok => {
      const w = tok.replace(/^[^\p{L}\p{N}'\u2019]+|[^\p{L}\p{N}'\u2019]+$/gu, '').replace(/\u2019/g, "'"); if (!w) return; tokens++;
      if (lookupWordAr(w, s.n).startsWith('كلمة (')) (missing[w] = missing[w] || []).push(s.n);
    });
  });
});
// (4) a single key word may appear only once; phrases of two words or more are allowed to repeat
const seen = {};
LIBRARY.forEach(e => e.sentences.forEach(s => String((WORDS[s.n] || [''])[0]).split(/\s*\/\s*/).forEach(p => {
  const k = p.toLowerCase().replace(/[^a-z0-9' ]/g, '').trim();
  if (!k || k.includes(' ')) return;
  if (seen[k] && seen[k] !== s.n) { console.log('REPEATED KEY WORD: ' + p + ' -> sentence ' + s.n + ' (already in ' + seen[k] + '). Pick another word from sentence ' + s.n + ': ' + s.t); bad++; }
  else seen[k] = s.n;
})));
const m = Object.keys(missing);
if (m.length) { bad++; console.log('WORDS WITHOUT MEANING (add to WORD_DICT):'); m.forEach(w => console.log('  ' + w + '  -> sentence(s) ' + missing[w].join(','))); }
console.log(bad ? 'PROBLEMS FOUND' : 'ALL GOOD', '| entries:', LIBRARY.length, '| sentences:', prev, '| words checked:', tokens);
process.exit(bad ? 1 : 0);
"""
t = os.path.join(tempfile.gettempdir(), 'sq_check.js')
open(t, 'w', encoding='utf-8').write(js)
rc = subprocess.call(['node', t])
import re
base = os.path.dirname(os.path.abspath(p))
nums = re.findall(r"name: ['\"](\d+) \u00b7", open(p, encoding='utf-8').read())
miss = [n for n in nums if not os.path.exists(os.path.join(base, 'pdf', n + '.pdf'))]
pd = os.path.join(base, 'pdf')
extra = sorted(f[:-4] for f in (os.listdir(pd) if os.path.isdir(pd) else []) if f.endswith('.pdf') and f[:-4] not in nums)
if extra:
    print('PROBLEM: PDF files that are not in the app (add them to data.js): ' + ', '.join(extra)); rc = 1
if miss: print('NOTE: original PDF not found (Settings > Original PDF will say so): ' + ', '.join('pdf/%s.pdf' % n for n in miss))
missimg = [n for n in nums if not os.path.exists(os.path.join(base, 'pdf', n + '-1.png'))]
if missimg: print('NOTE: page image not found (viewer will show the plain PDF, no zoom): ' + ', '.join('pdf/%s-1.png' % n for n in missimg))
sys.exit(rc)
