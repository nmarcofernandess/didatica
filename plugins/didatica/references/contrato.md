# Contrato do documento didático

Uma página didática é um JSON. O script monta a página a partir dele. Você não escreve HTML, CSS nem JS: escreve os campos, dentro dos limites. Os campos de cada aba estão no playbook dela (`skills/didatica/playbooks/`); aqui fica o que é comum a todas.

```sh
node <plugin>/scripts/didatica.mjs novo assunto.json --abas aula,leis   # começa do molde, só com as abas aprovadas
node <plugin>/scripts/didatica.mjs check assunto.json                   # confere; repita até sair "ok"
node <plugin>/scripts/didatica.mjs build assunto.json                   # monta assunto.html, com os DS e os prints embutidos
```

**Comece pela proposta e pelo molde.** A skill `didatica` devolve à pessoa a proposta de abas antes de qualquer arquivo. Aprovada, o `novo` copia de `references/molde.json` só as abas pedidas, com um texto em cada campo que diz o que vai ali, e tira o que ligava uma aba a outra que ficou de fora. O check recusa o texto do molde que sobrar, em qualquer campo e também no miolo, a partir de duas palavras, e recusa o id `molde`. Um caso real preenchido está em `references/exemplos/dia-do-registro/`.

`<plugin>` é a raiz deste plugin (`$CLAUDE_PLUGIN_ROOT` no Claude Code). Quando o check acusar um limite, corte o texto. Não troque de campo para caber, não divida uma frase em duas peças e não peça para subir o limite. Os limites contam toda palavra separada por espaço, inclusive "e", "o", números e siglas. Deixe o check contar.

## Casca e miolo

A página tem dois DS, cada um no seu lugar:

- **Casca**: o DS Didática Minimalista deste plugin. Abas, abertura, blocos, Motor, Campo, Na mesa, Dúvidas, Leis, Roadmap e as figuras didáticas (`pecas`, `passos`, `tabela`, `antes`/`depois`, `print`).
- **Miolo**: o DS do DietFlow, com os componentes reais do produto. Tudo o que representa o produto (um card de registro, um campo, um chip de estado, um modal, uma lista) é a figura `dietflow`, e o protótipo de Na tela também.

Uma figura didática nunca imita o produto. Se a figura mostra algo que a pessoa vê no DietFlow, ela é `dietflow`.

## O documento

| Campo | Regra |
|---|---|
| `didatica` | `1` |
| `id` | minúsculas e hífen; é a chave das respostas guardadas no navegador |
| `titulo` | até 6 palavras |
| abas | `aula`, `motor`, `campo`, `tela`, `mesa`, `duvidas`, `leis`, `roadmap`; só as que o assunto pede. A ordem na página é sempre esta |

`motor` e `campo` são o modo Arquitetura que te pariu e andam juntos. Cada aba tem o seu playbook: `aula`, `motor`, `campo`, `na-tela`, `na-mesa`, `duvidas`, `leis`, `roadmap`. O check recusa campo que o contrato não tem, em qualquer nível.

Um assunto, um JSON. Conteúdo novo do mesmo assunto entra no documento que já existe, e a página se monta de novo; a ordem dos itens é a do JSON. Edite por trecho, nunca reescrevendo o arquivo inteiro. O `novo` não escreve por cima de um arquivo que existe.

A página é uma coluna: blocos, quadros, opções e células ficam um embaixo do outro, cada um na largura toda, para o componente aparecer inteiro.

## Evidência

Diz quanto uma afirmação foi provada. Vale no bloco da Aula que descreve o comportamento de hoje (opcional), na cena do Campo (obrigatória) e na etapa do Roadmap (opcional; `feito` exige `dev` ou `publicado`).

| `evidencia` | Quer dizer | `ref` |
|---|---|---|
| `lido` | desenhado a partir do código ou do documento, sem prova de uso | opcional: o arquivo lido |
| `candidata` | provado numa candidata que ainda não foi integrada | obrigatória: SHA ou PR |
| `dev` | integrado em dev | obrigatória: SHA ou PR do merge |
| `publicado` | no ar | obrigatória: SHA ou endereço |

`ref` tem até 4 palavras. No Roadmap a evidência aparece como frase, em Prova, e não como chip. Só `dev` e `publicado` ficam verdes: ler o código basta para desenhar, não para pintar de verde. Merge de documento, prova na candidata, integração e deploy são níveis diferentes.

## Figuras

Toda figura tem uma forma só, e `legenda` opcional (até 8 palavras).

| Forma | Campos | Use para |
|---|---|---|
| `dietflow` | um componente ou uma lista deles, do DS do DietFlow | qualquer coisa do produto: card, campo, chip, lista, modal |
| `print` | caminho relativo ao JSON; `recorte: [x, y, largura, altura]` em % da imagem; `marcas: [{x, y}]` (até 4); `alt` | a tela de hoje, como está em dev |
| `pecas` | 1 a 8 peças | notação: termos, setas, peças do grafo |
| `tabela` | `colunas` (1 a 4, até 3 palavras), `linhas` (1 a 5, até 4 palavras por célula), `destaque` (índices) | poucas linhas reais, lado a lado |
| `passos` | 2 a 5, até 4 palavras cada | uma sequência |
| `antes` + `depois` | duas figuras (sem aninhar), `rotulos` opcionais (2, até 3 palavras) e `lado` opcional | a mesma coisa antes e depois, ou o gatilho e o resultado. Uma embaixo da outra; `"lado": true` as põe lado a lado, só quando a pessoa pedir |

### A figura `dietflow`

Um componente é `{"Nome": {props}}`; filhos vão em `props.children` (texto, componente ou lista). Os nomes válidos estão em `<plugin>/ds/dietflow/componentes.json` (inclui `Section.Grid`, `Section.Body`); as props de cada um, em `<plugin>/ds/dietflow/index.d.ts`. Quando usar cada componente: o README do DS do DietFlow (https://claude.ai/artifact/T9rFqZfSNdxXtk9iHNVhrm).

```json
{"dietflow": {"RegistroCard": {"title": "Anamnese inicial", "clinicalDate": "2026-10-12", "clinicalDateLabel": "data da consulta", "onEdit": true}}}
{"dietflow": {"Section": {"label": "Dados", "children": {"InputField": {"label": "Peso", "value": "68,4 kg", "mode": "preview"}}}}}
```

- O componente que tem par de valor e evento (`value` e `onValueChange`, `isSelected`, `selectedKey`...) responde ao uso sozinho: digitar, marcar, trocar de aba, selecionar. Escreva só o valor de partida. A lista está no playbook `na-tela`.
- Ação (`onEdit`, `onPress`, qualquer outro `on*`) recebe `true`: o botão aparece e não faz nada. O modal fica aberto.
- Sem `className`, `style` ou HTML: o DS do DietFlow se configura pelas props, não se redesenha.
- Ícone é `lucide:nome`, dos que o DS do DietFlow tem (`node <plugin>/scripts/didatica.mjs icones --dietflow`). O check recusa os outros, que viram um círculo na tela.
- A figura não rouba o foco da página: o modal que foca um botão ao montar não rola a página até ele.
- Até 40 componentes por figura e 24 palavras por texto. Use o componente mais específico do DS (o `RegistroCard`, não um `BaseCard` montado à mão) e a copy do produto.

### Peças

Uma forma por peça; `tom` opcional: `neutro`, `accent`, `sucesso`, `aviso`, `perigo`, `solido`, `contorno`, `b`, `c`.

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
