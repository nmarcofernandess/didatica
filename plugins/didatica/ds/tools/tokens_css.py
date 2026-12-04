"""tokens.json -> dist/tokens.css para consumidores fora da vitrine (board, página solta).
Claro em :root; escuro pelo sistema (prefers-color-scheme) ou por data-theme="dark"; data-theme="light" força o claro."""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
t = json.loads((R / 'project/tokens.json').read_text())
themes = [x['id'] for x in t['color']['themes']]
def val(v, th):
    if isinstance(v, str): return v
    return v.get(th, v.get(themes[0]))
def ref(x): return re.sub(r'^\{(.+)\}$', r'var(--\1)', x)
def block(th, kinds=('color', 'shadow')):
    out = []
    for k in kinds:
        for tok in t.get(k, {}).get('tokens', []):
            out.append(f'  --{tok["name"]}: {ref(val(tok["value"], th))};')
    return '\n'.join(out)
flat = []
for k, fam in t.items():
    if k in ('color', 'shadow', 'type', 'name', 'version', 'meta') or not isinstance(fam, dict) or 'tokens' not in fam: continue
    for tok in fam['tokens']: flat.append(f'  --{tok["name"]}: {tok["value"]};')
for key, stack in t['type']['families'].items(): flat.append(f'  --font-{key}: {stack};')
css = (f'/* Didática Minimalista — gerado de tokens.json por tools/tokens_css.py */\n'
       f':root, [data-theme="light"] {{\n  color-scheme: light;\n{block("light")}\n}}\n'
       f'@media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{\n  color-scheme: dark;\n{block("dark")}\n}} }}\n'
       f'[data-theme="dark"] {{\n  color-scheme: dark;\n{block("dark")}\n}}\n'
       f':root {{\n' + '\n'.join(flat) + '\n}\n')
(R / 'dist').mkdir(exist_ok=True)
(R / 'dist/tokens.css').write_text(css)
(R / 'dist/didatica.css').write_text(css + '\n' + (R / 'project/components/bundle.css').read_text())
(R / 'dist/didatica.js').write_text((R / 'project/components/bundle.js').read_text())
print('themes', themes, 'linhas', css.count('\n'))
