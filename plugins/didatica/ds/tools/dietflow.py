"""Traz o DS do DietFlow para o miolo das páginas didáticas: ds/dietflow/{dietflow.css, dietflow.js, componentes.json, FONTE.md}.

A casca (abas, cards, Dúvidas, Leis, Roadmap) é o DS Didática Minimalista. Tudo o que representa o produto
(figuras do produto e o protótipo de Na tela) é montado com os componentes reais do DS do DietFlow.

Uso:
  python3 tools/dietflow.py --ds <pasta com components/bundle.js, components/bundle.css e tokens.json> \
      --react <dc-runtime.js com React 18 e ReactDOM 18 UMD no começo> --fontes <pasta com os woff2 de Inter e Fira Code>

Os tokens ficam presos a .df-root (tema claro) e .df-root[data-theme="dark"] (escuro), para não colidir com os
tokens da casca, que usam os mesmos nomes do HeroUI. A regra body do bundle.css sai: o body é da casca."""
import argparse, base64, datetime, hashlib, json, pathlib, re, subprocess

R = pathlib.Path(__file__).resolve().parent.parent
OUT = R / 'dietflow'
ap = argparse.ArgumentParser()
ap.add_argument('--ds', required=True)
ap.add_argument('--react', required=True)
ap.add_argument('--fontes', required=True)
ap.add_argument('--origem', default='https://claude.ai/artifact/T9rFqZfSNdxXtk9iHNVhrm')
a = ap.parse_args()
ds, fontes = pathlib.Path(a.ds), pathlib.Path(a.fontes)
bjs = (ds / 'components/bundle.js').read_text()
bcss = (ds / 'components/bundle.css').read_text()
t = json.loads((ds / 'tokens.json').read_text())
rt = pathlib.Path(a.react).read_text()

# React 18 + ReactDOM 18 (UMD de produção): o começo do dc-runtime, até o código próprio do runtime.
cut = rt.index('\n// GENERATED from dc-runtime')
react = rt[:cut].rstrip().rstrip(';') + ';\n'
assert 'react.production.min.js' in react and 'react-dom.production.min.js' in react, 'React/ReactDOM 18 não encontrados'

def val(v, th): return v if isinstance(v, str) else v.get(th, v.get('light'))
def tok(fam, th): return [f'--{x["name"]}:{val(x["value"], th)}' for x in t[fam]['tokens']]
flat = [f'--{x["name"]}:{x["value"]}' for k in ('spacing', 'radius', 'size', 'zIndex', 'opacity', 'borderWidth') for x in t[k]['tokens']]
flat += [f'--font-{k}:{v}' for k, v in t['type']['families'].items()]
ts = [f'.{s["name"]}{{font-size:{s["fontSize"]};line-height:{s["lineHeight"]};font-weight:{s["fontWeight"]}}}' for g in t['type']['groups'] for s in g['styles']]
faces = []
for f in t['type']['fonts']:
    p = fontes / pathlib.Path(f['file']).name
    b64 = base64.b64encode(p.read_bytes()).decode()
    faces.append(f'@font-face{{font-family:"{f["family"]}";src:url(data:font/woff2;base64,{b64}) format("woff2");font-weight:{f["weight"]};font-style:{f["style"]};font-display:swap}}')
body = re.compile(r'^body \{[^}]*\}\n', re.M)
assert len(body.findall(bcss)) == 1, 'a regra body do bundle.css mudou: confira antes de tirar'
css = ('/* DS do DietFlow no miolo da página didática. Gerado por ds/tools/dietflow.py; não edite à mão. */\n'
       + '\n'.join(faces) + '\n'
       + '.df-root{color-scheme:light;' + ';'.join(tok('color', 'light') + tok('shadow', 'light') + flat) + '}\n'
       + '.df-root[data-theme="dark"]{color-scheme:dark;' + ';'.join(tok('color', 'dark') + tok('shadow', 'dark')) + '}\n'
       + '\n'.join(ts) + '\n' + body.sub('', bcss))
js = react + bjs.rstrip() + '\n'
assert '</script' not in js and '</style' not in css

usados = set(re.findall(r'var\((--[a-z0-9-]+)', bcss))
definidos = set(re.findall(r'(--[a-z0-9-]+):', css))
faltam = sorted(usados - definidos)

OUT.mkdir(exist_ok=True)
(OUT / 'dietflow.css').write_text(css)
(OUT / 'dietflow.js').write_text(js)
# Os nomes que o JSON pode usar: o que window.DietFlow exporta com inicial maiúscula, mais os subcomponentes (Section.Grid).
LISTA = r'''const vm=require("vm"),fs=require("fs");const c={console};c.window=c;c.self=c;vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[1],"utf8"),c);const D=c.DietFlow,o=[];
const comp=(v)=>typeof v==="function"||!!(v&&v.$$typeof);
for(const k of Object.keys(D).sort()){if(!/^[A-Z][a-z]/.test(k)||!comp(D[k]))continue;o.push(k);for(const s of Object.keys(D[k]))if(/^[A-Z]/.test(s)&&comp(D[k][s]))o.push(k+"."+s);}
console.log(JSON.stringify(o));'''
nomes = json.loads(subprocess.run(['node', '-e', LISTA, str(OUT / 'dietflow.js')], capture_output=True, text=True, check=True).stdout)
(OUT / 'componentes.json').write_text(json.dumps(nomes, ensure_ascii=False, indent=0) + '\n')
tipos = ds / 'components/index.d.ts'
assert tipos.exists(), 'falta components/index.d.ts: são as props que quem escreve o JSON consulta'
(OUT / 'index.d.ts').write_text(tipos.read_text())
md5 = lambda p: hashlib.md5(p.read_bytes()).hexdigest()
hoje = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).strftime('%d/%m/%Y')
(OUT / 'FONTE.md').write_text(f'''# DS do DietFlow no miolo

Gerado por `ds/tools/dietflow.py` em {hoje}. Não edite à mão: troque a fonte e gere de novo.

| Peça | Origem | md5 |
|---|---|---|
| `components/bundle.js` ({len(bjs.encode())} B) | DietFlow Design System, {a.origem} | `{md5(ds / 'components/bundle.js')}` |
| `components/bundle.css` ({len(bcss.encode())} B) | idem | `{md5(ds / 'components/bundle.css')}` |
| `tokens.json` | idem; temas claro e escuro | `{md5(ds / 'tokens.json')}` |
| React 18.3.1 e ReactDOM 18.3.1 (UMD, produção) | começo do `dc-runtime.js` do Claude Design | `{hashlib.md5(react.encode()).hexdigest()}` |
| `components/index.d.ts` | idem; copiado como `index.d.ts`, as props de cada componente | `{md5(tipos)}` |
| Inter e Fira Code (latin, variável, OFL) | `@fontsource-variable` do DietFlow-app | |

{len(nomes)} nomes em `componentes.json` (componentes de `window.DietFlow` e subcomponentes como `Section.Grid`). Variáveis usadas pelo CSS e não definidas pelos tokens: {", ".join(faltam) if faltam else "nenhuma"}.
''')
print(f'ok: {len(nomes)} componentes; css {len(css)//1024} KB; js {len(js)//1024} KB; sem token: {faltam}')
