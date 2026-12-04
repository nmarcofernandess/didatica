"""Monta dist/previews/<Comp>.html com o CSS e o JS do DS embutidos, para conferir fora da vitrine.
Uso: python3 tools/previews.py [dark|light]"""
import pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
theme = sys.argv[1] if len(sys.argv) > 1 else 'light'
out = R / 'dist/previews'; out.mkdir(parents=True, exist_ok=True)
links = '<link rel="stylesheet" href="../didatica.css"><script src="../didatica.js"></script>'
idx = []
for p in sorted((R / 'project/components').glob('*/preview.html')):
    s = p.read_text().replace('<html lang="pt-BR">', f'<html lang="pt-BR" data-theme="{theme}">', 1).replace('</head>', links + '</head>', 1)
    (out / f'{p.parent.name}.html').write_text(s); idx.append(p.parent.name)
(out / 'index.html').write_text('<!doctype html><meta charset="utf-8"><title>Didática</title>' + ''.join(f'<p><a href="{n}.html">{n}</a></p>' for n in idx))
print(len(idx), 'previews', theme)
