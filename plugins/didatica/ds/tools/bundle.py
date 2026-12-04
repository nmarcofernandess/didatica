"""Injeta src/*.js no components/bundle.js, entre os marcadores <src> e </src>, e mantém o cabeçalho e a API em dia.
Depois roda tokens_css.py para regerar dist/. Uso: python3 tools/bundle.py"""
import pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
B = R / 'project/components/bundle.js'
s = B.read_text()
src = ''.join(p.read_text() for p in sorted((R / 'src').glob('*.js')))
A, Z = '  /* <src> */\n', '  /* </src> */\n'
if A not in s:
    s = s.replace('  var classes = {', A + Z + '  var classes = {', 1)
s = s[:s.index(A) + len(A)] + src + s[s.index(Z):]
for name in ('Concept', 'Figure', 'Motor', 'Campo', 'Tela', 'Laws', 'Page'):
    if '{"name":"%s"}' % name not in s:
        s = s.replace(']} */', ',{"name":"%s"}]} */' % name, 1)
add = {'Concept': 'dm-concept', 'Figure': 'dm-fig', 'Motor': 'dm-motor', 'Campo': 'dm-cena', 'Tela': 'dm-tela', 'Laws': 'dm-laws', 'Page': 'dm-doc'}
import re as _re
m = _re.search(r'var classes = \{(.*?)\};', s)
cur = m.group(1)
for k, v in add.items():
    if '"%s":' % k not in cur:
        cur += ', "%s": "%s"' % (k, v)
s = s[:m.start(1)] + cur + s[m.end(1):]
s = re.sub(r'var api = \{[^}]*\};', 'var api = { icon: icon, icons: Object.keys(PATHS), classes: classes, decision: decision, page: page, figure: fig, mount: mountDf };', s, count=1)
assert '</script' not in s and '<!--' not in s
B.write_text(s)
subprocess.run([sys.executable, str(R / 'tools/tokens_css.py')], check=True)
