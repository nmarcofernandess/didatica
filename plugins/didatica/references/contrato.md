# Contrato do documento didático

Uma página didática é um JSON. O script monta a página a partir dele. Você não escreve HTML, CSS nem JS: escreve os campos abaixo, dentro dos limites.

```sh
node <plugin>/scripts/didatica.mjs novo assunto.json    # começa do molde; o id sai do nome do arquivo
node <plugin>/scripts/didatica.mjs check assunto.json   # confere; repita até sair "ok"
node <plugin>/scripts/didatica.mjs build assunto.json   # monta assunto.html, com os DS e os prints embutidos
```

**Comece pelo molde.** `references/molde.json` tem todas as abas e as cinco formas de bloco, com um texto em cada campo que diz o que vai ali e o limite. O `novo` copia o molde para o seu arquivo. Tire as abas e os blocos que o assunto não pede e troque cada texto pelo conteúdo das suas fontes. O check recusa o texto do molde que sobrar, em qualquer campo e também no miolo, a partir de duas palavras. Recusa também o id `molde`. Um caso real preenchido está em `references/exemplos/dia-do-registro/`.

`<plugin>` é a raiz deste plugin (`$CLAUDE_PLUGIN_ROOT` no Claude Code). Quando o check acusar um limite, corte o texto. Não troque de campo para caber, não divida uma frase em duas peças e não peça para subir o limite.

Os limites contam toda palavra separada por espaço, inclusive "e", "o", números e siglas. Deixe o check contar.

## Casca e miolo

A página tem dois DS, cada um no seu lugar:

- **Casca**: o DS Didática Minimalista deste plugin. Abas, abertura, cards, Dúvidas, Leis, Roadmap e as figuras didáticas (`pecas`, `passos`, `tabela`, `antes`/`depois`, `print`).
- **Miolo**: o DS do DietFlow, com os componentes reais do produto. Tudo o que representa o produto (um card de registro, um campo, um chip de estado, um modal, uma lista) é a figura `dietflow`, e o protótipo de Na tela também.

Uma figura didática nunca imita o produto. Se a figura mostra algo que a pessoa vê no DietFlow, ela é `dietflow`.

## O documento

| Campo | Regra |
|---|---|
| `didatica` | `1` |
| `id` | minúsculas e hífen; é a chave das respostas guardadas no navegador |
| `titulo` | até 6 palavras |
| `aula`, `tela`, `duvidas`, `leis`, `roadmap` | as abas; use só as que o assunto pede. A ordem na página é sempre esta |

## Aula

Ensina o mínimo para alguém decidir ou entender. Abre em texto (onde estamos, a pergunta, o que se leva), segue com um bloco por ideia e fecha respondendo as perguntas do começo. A abertura e o fecho são texto em uma coluna; não viram cards.

| Campo | Limite |
|---|---|
| `tema` | até 10 palavras, afirmação |
| `onde` | até 30 palavras: o contexto, sem jargão |
| `pergunta` | até 25 palavras: o que a aula responde |
| `perguntas` | 1 a 3 `{p, r}`. `p`: até 10 palavras, termina em "?". `r`: a resposta, até 25 palavras, aparece só no fecho |
| `objetivos` | 2 a 4, até 14 palavras cada: o que o leitor consegue fazer no fim |
| `cards` | 3 a 12 blocos; mire em 3 a 7 |

Card: `{icone?, rotulo?, titulo?, sub?, quadros?, lead?, rest?, solto?}`. Tem três regiões, todas opcionais, e mostra só as que a ideia pede:

| Região | Campos | Limite |
|---|---|---|
| cabeçalho | `icone`, `rotulo`, `titulo`, `sub` | `rotulo` até 3 palavras; `titulo` até 10, sem "?" e sem ponto; `sub` até 16 |
| figura | `quadros`: 1 a 3 `{titulo?, figura, texto?}` | `titulo` até 6; `texto` até 20 |
| rodapé | `lead`, `rest` | `lead` até 10; `rest` até 22 |

- O card precisa de título ou de figura. Título sozinho não é card.
- `icone` e `sub` só com `titulo`; `rest` só com `lead`.
- `icone`: um nome do DS. `node <plugin>/scripts/didatica.mjs icones` lista os válidos.
- `rotulo`: o termo que o card apresenta, com o nome que a pessoa vê na tela. Se o título já começa pelo termo, dispense o rótulo.
- `solto: true` tira a moldura: a figura ou a frase ficam na própria página. Use quando a ideia não precisa de caixa.

Formas comuns: cabeçalho, figura e rodapé; só figura e rodapé; cabeçalho e figura; cabeçalho e rodapé (a ideia é a frase); figura solta com legenda.

Total do card: até 90 palavras. Nenhum `rotulo` aparece no texto de um card anterior ao que o apresenta: o check procura o rótulo inteiro, sem diferenciar maiúscula, em `titulo`, `sub`, `lead`, `rest` e no `titulo` e `texto` dos quadros dos cards anteriores (as figuras não contam) e recusa.

## Na tela

O protótipo idealizado: a tela na versão recomendada nas Dúvidas ou na versão já decidida, montada com o DS do DietFlow e obedecendo às Leis. Não é print de dev: o print de hoje, quando ajuda, vai numa figura da Aula.

`{titulo (8), versao, descricao (25), quadros: 1 a 4}`

- `versao`: `"recomendada"` (a opção recomendada das Dúvidas; exige a aba Dúvidas) ou `"decidida"` (o que as Leis já fecharam).
- Quadro: `{titulo (6), prototipo, fatos?}`. `prototipo` é uma árvore do DS do DietFlow, como na figura `dietflow`.
- Fato: `{titulo (6), texto (20), lei?}`, 1 a 4 por quadro e até 10 na aba. `lei` é o número de uma lei da aba Leis (1 é a primeira) que o fato cumpre.

## Dúvidas

Uma pergunta por card, com o caso, as opções no mesmo caso, a recomendada e um campo de comentário. A pessoa escolhe (clicar de novo desmarca), comenta e copia o Resumo para o chat.

`{titulo? (4), descricao? (25), itens: 1 a 12}`

| Campo do item | Limite |
|---|---|
| `id` | curto: `9`, `9.1`, `3b` |
| `curto` | até 3 palavras: o nome da aba |
| `pergunta` | até 16 palavras, termina em "?" |
| `caso` | até 30 palavras: o caso real, com nomes reais |
| `importa` | até 30 palavras: a consequência para quem usa |
| `figura` | opcional: a figura do caso |
| `opcoes` | 2 a 4 `{chave, titulo, figura, efeito, recomendada}`. `chave`: A, B, C, D em ordem. `titulo`: até 6. `figura`: obrigatória, no mesmo caso nas opções. `efeito`: até 22 |
| `recomendacao` | até 30 palavras, começa com a chave recomendada e dois-pontos: `"A: ..."` |

Exatamente uma opção tem `"recomendada": true`. Total do item: até 170 palavras.

## Leis

O que já foi decidido. `[{data: "dd/mm/aaaa", lei (20), fonte (16)}]`, 1 a 30, numeradas na ordem em que aparecem. A lei é a regra em uma frase; a fonte diz de onde ela veio (a decisão, a fala, o decreto).

## Roadmap

`{titulo (6), descricao (16), etapas: 1 a 12}`. Etapa: `{id (até 4 caracteres), titulo (6), quem (1 a 3 nomes de até 2 palavras), estado, entrega (30), depende? (10), pronto (20)}`. `estado`: `feito`, `agora`, `proximo` ou `depois`.

## Figuras

Toda figura tem uma forma só, e `legenda` opcional (até 8 palavras).

| Forma | Campos | Use para |
|---|---|---|
| `dietflow` | um componente ou uma lista deles, do DS do DietFlow | qualquer coisa do produto: card, campo, chip, lista, modal |
| `print` | caminho relativo ao JSON; `recorte: [x, y, largura, altura]` em % da imagem; `marcas: [{x, y}]` (até 4); `alt` | a tela de hoje, como está em dev |
| `pecas` | 1 a 8 peças | notação: termos, setas, peças do grafo |
| `tabela` | `colunas` (1 a 4, até 3 palavras), `linhas` (1 a 5, até 4 palavras por célula), `destaque` (índices) | poucas linhas reais, lado a lado |
| `passos` | 2 a 5, até 4 palavras cada | uma sequência |
| `antes` + `depois` | duas figuras (sem aninhar) e `rotulos` opcionais (2, até 3 palavras) | a mesma coisa antes e depois |

### A figura `dietflow`

Um componente é `{"Nome": {props}}`; filhos vão em `props.children` (texto, componente ou lista). Os nomes válidos estão em `<plugin>/ds/dietflow/componentes.json` (inclui `Section.Grid`, `Section.Body`); as props de cada um, em `<plugin>/ds/dietflow/index.d.ts`. Quando usar cada componente: o README do DS do DietFlow (https://claude.ai/artifact/T9rFqZfSNdxXtk9iHNVhrm).

```json
{"dietflow": {"RegistroCard": {"title": "Anamnese inicial", "clinicalDate": "2026-10-12", "clinicalDateLabel": "data da consulta", "onEdit": true}}}
{"dietflow": {"Section": {"label": "Dados", "children": {"InputField": {"label": "Peso", "value": "68,4 kg", "mode": "preview"}}}}}
```

- Ação (`onEdit`, `onPress`, qualquer `on*`) recebe `true`: o botão aparece e não faz nada.
- Sem `className`, `style` ou HTML: o DS do DietFlow se configura pelas props, não se redesenha.
- Até 40 componentes por figura e 24 palavras por texto. Use o componente mais específico do DS (o `RegistroCard`, não um `BaseCard` montado à mão) e a copy do produto.

Peças (uma forma por peça; `tom` opcional: `neutro`, `accent`, `sucesso`, `aviso`, `perigo`, `solido`, `contorno`, `b`, `c`):

| Peça | Exemplo |
|---|---|
| `badge` (3) | `{"badge": "legado"}` |
| `texto` (5) | `{"texto": "sem fio"}` |
| `campo` (3) + `valor` (4) | `{"campo": "chave", "valor": "valor"}` |
| `fantasma` (1 a 100) | `{"fantasma": 60}`: texto que não precisa ser lido |
| `icone` | `{"icone": "lock"}` |
| `seta` | `{"seta": true}` |
| `focal`, `core`, `gate`, `artefato`, `secao` | as peças do grafo de testes: `{"focal": "anamnese.export", "tom": "accent"}`, `{"secao": ["Anamnese", "Exportar"]}` |

## Texto

- Uma linha por campo. Sem HTML, sem exclamação, sem emoji.
- Palavras vazias são recusadas: incrível, revolucionário, simplesmente, basicamente, obviamente, perfeito, poderoso, robusto, mágico, claramente, certamente.
- Título afirma. Pergunta termina em "?". Nome do que está na tela, igual ao da tela.
