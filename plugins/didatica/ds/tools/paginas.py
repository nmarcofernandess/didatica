"""Guias e previews das peças da página didática (Concept, Figure, Tela, Laws, Page), a partir do exemplo do plugin.
Copia o miolo do DietFlow (ds/dietflow/) para project/dietflow/, que os previews carregam por caminho relativo."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
C = R / 'project' / 'components'
EX = json.loads((R.parent / 'references/exemplos/dia-do-registro/dia-do-registro.json').read_text())
DOC = EX
# O miolo do DietFlow vai junto com a vitrine (project/dietflow/), e os previews que o usam o carregam por caminho relativo.
DF_TAGS = '<link rel="stylesheet" href="../../dietflow/dietflow.css">\n<script src="../../dietflow/dietflow.js"></script>\n'
def doc(title, group, height, body, df=False):
    return (f'<!-- @dsCard group="{group}" height={height} -->\n<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
            f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n<style>html,body{{margin:0}}</style>\n{DF_TAGS if df else ""}</head>\n<body>\n{body}\n</body>\n</html>\n')
def mount(sub, keep):
    d = {k: v for k, v in DOC.items() if k in ('didatica', 'id', 'titulo', 'assets') or k in keep}
    d['id'] = 'preview-' + sub
    return f'<div id="r"></div>\n<script>Didatica.page(document.getElementById("r"), {json.dumps(d, ensure_ascii=False)});</script>'
FIGS = [
  {'legenda': 'dietflow: o produto, com o componente real', 'dietflow': {'RegistroCard': {'title': 'Anamnese inicial', 'clinicalDate': '2026-10-12', 'clinicalDateLabel': 'data da consulta', 'metadata': [{'icon': 'lucide:list', 'label': '14 blocos'}], 'createdAt': '12/10/2026', 'onEdit': True}}},
  {'legenda': 'pecas: notação', 'pecas': [{'icone': 'user'}, {'seta': True}, {'texto': 'ação de data'}, {'seta': True}, {'texto': 'dia novo'}]},
  {'legenda': 'passos', 'passos': ['Criar', 'Duplicar', 'Importar']},
  {'legenda': 'tabela', 'tabela': {'colunas': ['Data', 'Dia da consulta'], 'linhas': [['Data clínica', 'Sim'], ['Criado em', 'Não, é auditoria'], ['Editado em', 'Não, é auditoria']], 'destaque': [0]}},
  {'legenda': 'antes e depois', 'antes': {'pecas': [{'fantasma': 60}]}, 'depois': {'pecas': [{'fantasma': 30}]}, 'rotulos': ['Hoje', 'Proposta']},
]
COMPS = {
 'Concept': ('Página didática', 900, 'Bloco de uma ideia na Aula, com só as regiões que ela pede: cabeçalho, figura, rodapé, ou solto, sem moldura.',
   '**Quando usar:** na aba Aula, um bloco por ideia, na ordem em que uma depende da outra. A abertura e o fecho da Aula são texto, não blocos.\n\n**O que você fornece:** pelo plugin didatica, `aula.cards[]` com cabeçalho (`icone`, `rotulo`, `titulo`, `sub`), figura (`quadros`) e rodapé (`lead`, `rest`), todos opcionais; `solto: true` tira a moldura. Precisa de título ou figura; até 90 palavras; nenhum termo antes do bloco que o explica.\n\n**Faça:** cabeçalho, figura e rodapé; só figura e rodapé; cabeçalho e figura; cabeçalho e rodapé; figura solta.\n**Evite:** região vazia por obrigação; blocos em grade; parágrafo dentro do bloco; dois assuntos no mesmo bloco.', mount('concept', ['aula']), True),
 'Figure': ('Página didática', 560, 'O quadro onde a ideia se vê. O produto é `dietflow`, com os componentes reais do DS do DietFlow; o resto é notação: peças, passos, tabela, antes e depois, e o print da tela de hoje.',
   '**Quando usar:** dentro de um Concept, no caso de uma dúvida e em cada opção.\n\n**O que você fornece:** um objeto com uma forma só (contrato do plugin). `dietflow` é `{"Nome": {props}}` do DS do DietFlow, com ações em `true`; `print` é a tela de hoje, com `recorte` e `marcas`.\n\n**Evite:** desenhar o produto com peças ou à mão; `className` ou `style` no componente do DietFlow; texto corrido dentro da figura.',
   '<div class="dm-doc"><div class="dm-doc__in" id="r" style="max-width:720px"></div></div>\n<script>var A={};document.getElementById("r").innerHTML=' + json.dumps(FIGS, ensure_ascii=False) + '.map(function(f){return Didatica.figure(f,A)}).join("");Didatica.mount(document.getElementById("r"));</script>', True),
 'Tela': ('Página didática', 640, 'O protótipo idealizado: a tela na versão recomendada ou decidida, com os componentes reais do DS do DietFlow, e ao lado os fatos que ela cumpre, cada um com a lei.',
   '**Quando usar:** para mostrar como a tela fica quando o que foi recomendado ou decidido estiver pronto. Não é print de dev.\n\n**O que você fornece:** `tela` com `titulo`, `versao` (`recomendada` ou `decidida`), `descricao` e `quadros` (`titulo`, `prototipo` em componentes do DS do DietFlow, `fatos` com `titulo`, `texto` e o número da `lei`). Até 4 quadros e 10 fatos.\n\n**Evite:** print de dev nesta aba; misturar versões; mostrar regra que nenhuma lei ou recomendação sustenta.', mount('tela', ['tela', 'leis']), True),
 'Laws': ('Página didática', 560, 'O que já foi decidido: data, a regra em uma frase e de onde ela veio.',
   '**Quando usar:** na aba Leis, uma linha por decisão fechada, numerada; os fatos de Na tela citam a lei pelo número.\n\n**O que você fornece:** `leis[]` com `data` (dd/mm/aaaa), `lei` (até 20 palavras) e `fonte` (até 16).\n\n**Evite:** perguntar de novo, nas Dúvidas, o que já é lei.', mount('leis', ['leis'])),
 'Page': ('Página didática', 900, 'A página inteira montada de um JSON conferido: Aula, Na tela, Dúvidas, Leis e Roadmap, nessa ordem, só as que o documento tem.',
   '**Quando usar:** sempre que um agente for mostrar a alguém uma aula, uma decisão, leis ou um roadmap. A casca é este DS; o que representa o produto é o DS do DietFlow.\n\n**O que você fornece:** o JSON do plugin didatica; `node scripts/didatica.mjs build` confere e monta um HTML único. Em código: `Didatica.page(elemento, documento)`. As respostas das dúvidas ficam guardadas no navegador, por `id`.\n\n**Evite:** escrever HTML para a página; editar o HTML gerado.', mount('page', ['aula', 'tela', 'duvidas', 'leis', 'roadmap']), True),
}
for name, (group, height, summary, guide, body, *df) in COMPS.items():
    d = C / name; d.mkdir(exist_ok=True)
    (d / 'README.md').write_text(f'# {name}\n\n{summary}\n\n{guide}\n')
    (d / 'preview.html').write_text(doc(name, group, height, body, bool(df and df[0])))
# o miolo do DietFlow, servido ao lado dos componentes
(R / 'project' / 'dietflow').mkdir(exist_ok=True)
for f in ('dietflow.css', 'dietflow.js'):
    (R / 'project' / 'dietflow' / f).write_bytes((R / 'dietflow' / f).read_bytes())
print('ok', len(COMPS))
