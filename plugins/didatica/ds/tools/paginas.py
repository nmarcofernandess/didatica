"""Guias e previews das peças da página didática (Concept, Figure, Motor, Campo, Tela, Mesa, Laws, Page), a partir do exemplo do plugin.
Motor, Campo e Mesa ainda não têm caso real no plugin: montam do molde, que mostra a forma de cada campo.
Copia o miolo do DietFlow (ds/dietflow/) para project/dietflow/, que os previews carregam por caminho relativo."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
C = R / 'project' / 'components'
EX = json.loads((R.parent / 'references/exemplos/dia-do-registro/dia-do-registro.json').read_text())
DOC = EX
MOLDE = json.loads((R.parent / 'references/molde.json').read_text())
# O miolo do DietFlow vai junto com a vitrine (project/dietflow/), e os previews que o usam o carregam por caminho relativo.
DF_TAGS = '<link rel="stylesheet" href="../../dietflow/dietflow.css">\n<script src="../../dietflow/dietflow.js"></script>\n'
def doc(title, group, height, body, df=False):
    return (f'<!-- @dsCard group="{group}" height={height} -->\n<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
            f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n<style>html,body{{margin:0}}</style>\n{DF_TAGS if df else ""}</head>\n<body>\n{body}\n</body>\n</html>\n')
def mount(sub, keep, fonte=None):
    d = {k: v for k, v in (fonte or DOC).items() if k in ('didatica', 'id', 'titulo', 'assets') or k in keep}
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
 'Motor': ('Página didática', 760, 'O mecanismo genérico em camadas: o que cada camada decide, os estados que ela trata com a garantia de cada um, e a fronteira onde a execução acontece.',
   '**Quando usar:** no modo Arquitetura que te pariu, sempre com o Campo de batalha, quando a intenção é um mecanismo que serve a vários consumidores. Nomes de módulo entram só como exemplo.\n\n**O que você fornece:** `motor` com `titulo`, `descricao`, `camadas` (`nome`, `faz`, `estados` com `id`, `nome` e `regra`, `exemplo` e `figura` opcionais) e `fronteira` opcional. Até 6 camadas e 16 estados.\n\n**Evite:** regra escrita com o nome de uma tela; um estado por módulo; tela de produto no motor, que é de Na tela.', mount('motor', ['motor', 'campo'], MOLDE), True),
 'Campo': ('Página didática', 900, 'O campo de batalha: cada caso real de um módulo ataca o motor, com o gatilho, o resultado, o estado que o trata e quanto foi provado. As cenas se agrupam pela camada.',
   '**Quando usar:** no modo Arquitetura que te pariu, junto com o Motor. Uma cena por pergunta, com os nomes reais da tela.\n\n**O que você fornece:** `campo.cenas[]` com `id`, `titulo`, `gatilho`, `resultado`, `figura` opcional, `estado` (um estado do Motor) ou `duvida` (o item das Dúvidas que decide a cena que não cabe), `evidencia` e `ref`.\n\n**Evite:** repetir a regra do estado na cena; dar à cena texto, janela ou estado próprios; verde sem ref.', mount('campo', ['motor', 'campo', 'duvidas'], MOLDE), True),
 'Tela': ('Página didática', 640, 'Só a tela: o protótipo idealizado, na versão recomendada ou decidida, com os componentes reais do DS do DietFlow. A pessoa usa: digita, marca, troca de aba.',
   '**Quando usar:** para mostrar como a tela fica quando o que foi recomendado ou decidido estiver pronto. Não é print de dev.\n\n**O que você fornece:** `tela` com `versao` (`recomendada` ou `decidida`) e `quadros`, até 4, cada um só com o `prototipo` em componentes do DS do DietFlow. Campo, chave, caixa, aba, seleção e filtro respondem ao uso sem declarar a ação; botões não fazem nada e o modal fica aberto.\n\n**Evite:** título, legenda ou texto explicando a tela (vão para a Aula); print de dev nesta aba; misturar versões; mostrar regra que nenhuma lei ou recomendação sustenta.', mount('tela', ['tela', 'leis']), True),
 'Mesa': ('Página didática', 900, 'A pergunta que a pessoa fez e não é escolha: investigação, preocupação ou conceito. A resposta em uma linha, a evidência em até três quadros, o que preocupa e para onde vai.',
   '**Quando usar:** na aba Na mesa, um item por pergunta da pessoa, com as palavras dela. O que pede escolha vai para Dúvidas; o que já foi decidido, para Leis.\n\n**O que você fornece:** `mesa.itens[]` com `id`, `pergunta` (termina em "?"), `resposta` (afirma, numa linha), `quadros` (1 a 3, cada um com `figura` e `titulo` e `texto` opcionais), `preocupa` opcional e um destino opcional: `duvida` (o id da Dúvida que decide) ou `lei` (o número da Lei que já responde).\n\n**Evite:** forçar a investigação a virar decisão; resposta com "talvez"; quadros lado a lado; abrir outro HTML para o mesmo assunto.', mount('mesa', ['mesa', 'duvidas', 'leis'], MOLDE), True),
 'Laws': ('Página didática', 560, 'O que já foi decidido: data, a regra em uma frase e de onde ela veio.',
   '**Quando usar:** na aba Leis, uma linha por decisão fechada, numerada; o protótipo de Na tela obedece a todas.\n\n**O que você fornece:** `leis[]` com `data` (dd/mm/aaaa), `lei` (até 20 palavras) e `fonte` (até 16).\n\n**Evite:** perguntar de novo, nas Dúvidas, o que já é lei.', mount('leis', ['leis'])),
 'Goal': ('Página didática', 900, 'Uma etapa do Roadmap como goal que abre e fecha: fechada, diz o que entrega e quando mexeu por último; aberta, traz quando está pronta, de quem depende, a prova, o fio de atualizações e as fontes.',
   '**Quando usar:** na aba Roadmap, uma etapa por entrega verificável. As etapas se agrupam pelo estado (Agora, Próximas, Depois) e as feitas ficam recolhidas no fim; a barra do topo conta as feitas.\n\n**O que você fornece:** `roadmap` com `titulo`, `descricao`, `repo` opcional (a pasta do repositório onde os caminhos das fontes começam) e `etapas[]` com `id`, `titulo`, `estado`, `entrega`, `pronto`, `depende` opcional (ids de outras etapas, que viram links), `evidencia` e `ref` opcionais, `atualizacoes` opcionais (`data` e `texto`, a mais nova primeiro) e `fontes` opcionais (`rotulo` e `link`: endereço https ou caminho no repositório).\n\n**Evite:** dizer quem executa; estado ou prova como chip; inventar atualização ou fonte que não existe.', mount('roadmap', ['roadmap'], MOLDE)),
 'Page': ('Página didática', 900, 'A página inteira montada de um JSON conferido, numa coluna: Aula, Motor, Campo de batalha, Na tela, Na mesa, Dúvidas, Leis e Roadmap, nessa ordem, só as que o documento tem.',
   '**Quando usar:** sempre que um agente for mostrar a alguém uma aula, uma investigação, uma decisão, leis ou um roadmap. A casca é este DS; o que representa o produto é o DS do DietFlow.\n\n**O que você fornece:** o JSON do plugin didatica, começado pela proposta de abas e pelo molde; `node scripts/didatica.mjs build` confere e monta um HTML único. Em código: `Didatica.page(elemento, documento)`. As respostas das dúvidas ficam guardadas no navegador, por `id`.\n\n**Evite:** escrever HTML para a página; editar o HTML gerado.', mount('page', ['aula', 'tela', 'mesa', 'duvidas', 'leis', 'roadmap']), True),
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
