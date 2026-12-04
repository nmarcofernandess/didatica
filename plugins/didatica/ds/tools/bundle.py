"""Injeta src/*.js no components/bundle.js, entre os marcadores <src> e </src>, e mantém o cabeçalho e a API em dia.
Depois roda tokens_css.py para regerar dist/. Uso: python3 tools/bundle.py"""
import pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
B = R / 'project/components/bundle.js'
s = B.read_text()
src = ''.join(p.read_text() for p in sorted((R / 'src').glob('*.js')))

# O protótipo do DS do DietFlow responde ao uso: para cada componente, os pares valor e evento que as props dele têm
# no index.d.ts (value e onValueChange, isSelected e onToggle...). O renderer guarda o valor e liga o evento.
# Modal fica de fora de propósito: fechar deixaria o quadro vazio.
import json
PARES = {'value': ['onValueChange', 'onChange', 'onInputChange', 'onNumericChange', 'onSelect'],
         'isSelected': ['onValueChange', 'onSelectionChange', 'onToggle'],
         'selectedKey': ['onSelectionChange', 'onSelectedKeyChange'], 'activeId': ['onSelectionChange'],
         'selected': ['onChange'], 'activeTab': ['onTabChange'], 'isOpen': ['onOpenChange'], 'isExpanded': ['onToggleExpanded']}
dts = re.sub(r'/\*.*?\*/', '', (R / 'dietflow/index.d.ts').read_text(), flags=re.S)
props, herda = {}, {}
for m in re.finditer(r'export interface (\w+)\s*(extends [^{]*)?\{', dts):
    i, d = m.end(), 1
    while d:
        d += {'{': 1, '}': -1}.get(dts[i], 0); i += 1
    corpo, antes = dts[m.end():i - 1], None
    while antes != corpo:
        antes, corpo = corpo, re.sub(r'\{[^{}]*\}', '', corpo)
    props[m.group(1)] = set(re.findall(r'(?:^|[;\n])\s*\'?([A-Za-z_]\w*)\'?\??\s*[:(]', corpo))
    herda[m.group(1)] = m.group(2) or ''
def todas(nome, vistos=()):
    if nome not in props or nome in vistos: return set()
    out = set(props[nome])
    for alvo, lista in re.findall(r'Pick<(\w+),([^>]*)>', herda[nome]):
        out |= set(re.findall(r"'(\w+)'", lista)) & todas(alvo, vistos + (nome,))
    for alvo, lista in re.findall(r'Omit<(\w+),([^>]*)>', herda[nome]):
        out |= todas(alvo, vistos + (nome,)) - set(re.findall(r"'(\w+)'", lista))
    for alvo in re.findall(r'(?:extends|,)\s*(\w+)\s*(?=,|$)', herda[nome].strip()):
        out |= todas(alvo, vistos + (nome,))
    return out
vivo = {}
for nome in json.loads((R / 'dietflow/componentes.json').read_text()):
    tem = todas(nome.replace('.', '') + 'Props')
    pares = [[v, h] for v, hs in PARES.items() if v in tem for h in hs if h in tem]
    if pares: vivo[nome] = pares
src = '  var VIVO = ' + json.dumps(vivo, separators=(',', ':')) + ';\n' + src
A, Z = '  /* <src> */\n', '  /* </src> */\n'
if A not in s:
    s = s.replace('  var classes = {', A + Z + '  var classes = {', 1)
s = s[:s.index(A) + len(A)] + src + s[s.index(Z):]
for name in ('Concept', 'Figure', 'Motor', 'Campo', 'Tela', 'Mesa', 'Laws', 'Goal', 'Page'):
    if '{"name":"%s"}' % name not in s:
        s = s.replace(']} */', ',{"name":"%s"}]} */' % name, 1)
add = {'Concept': 'dm-concept', 'Figure': 'dm-fig', 'Motor': 'dm-motor', 'Campo': 'dm-cena', 'Tela': 'dm-tela', 'Mesa': 'dm-mesa', 'Laws': 'dm-laws', 'Goal': 'dm-goal', 'Page': 'dm-doc'}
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
