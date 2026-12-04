# Aula: o mínimo para entender

A Aula ensina o mínimo para alguém entender ou decidir. Abre em texto (onde estamos, a pergunta, o que se leva), segue com um bloco por ideia e fecha respondendo as perguntas do começo. A abertura e o fecho são texto em uma coluna; não viram cards.

## Campos

| Campo | Limite |
|---|---|
| `tema` | até 10 palavras, uma afirmação |
| `onde` | até 30 palavras: o contexto, sem jargão |
| `pergunta` | até 25 palavras: o que a aula responde |
| `perguntas` | 1 a 3 `{p, r}`. `p`: até 10 palavras, termina em "?". `r`: a resposta, até 25 palavras, aparece só no fecho |
| `objetivos` | 2 a 4, até 14 palavras cada, começando por um verbo: o que a pessoa consegue fazer no fim |
| `cards` | 3 a 12 blocos; mire em 3 a 7 |

Bloco: `{icone?, rotulo?, titulo?, sub?, quadros?, lead?, rest?, solto?, evidencia?, ref?}`. Tem três regiões, todas opcionais, e mostra só as que a ideia pede:

| Região | Campos | Limite |
|---|---|---|
| cabeçalho | `icone`, `rotulo`, `titulo`, `sub` | `rotulo` até 3 palavras; `titulo` até 10, sem "?" e sem ponto; `sub` até 16 |
| figura | `quadros`: 1 a 3 `{titulo?, figura, texto?}` | `titulo` até 6; `texto` até 20 |
| rodapé | `lead`, `rest` | `lead` até 10; `rest` até 22 |

- O bloco precisa de título ou de figura. Título sozinho não é bloco.
- `icone` e `sub` só com `titulo`; `rest` só com `lead`. `node <plugin>/scripts/didatica.mjs icones` lista os ícones.
- `solto: true` tira a moldura: a figura ou a frase ficam na própria página.
- `evidencia` e `ref` marcam o bloco que afirma como o sistema se comporta hoje (contrato, seção Evidência).
- Até 90 palavras por bloco. Nenhum `rotulo` aparece no texto de um bloco anterior ao que o apresenta: o check procura o rótulo inteiro, sem diferenciar maiúscula, em `titulo`, `sub`, `lead`, `rest` e no `titulo` e `texto` dos quadros anteriores (as figuras não contam).

## As formas do bloco

- cabeçalho, figura e rodapé, quando há termo novo, algo para ver e uma frase que fica;
- figura e rodapé, quando a figura já diz tudo e só falta a frase;
- cabeçalho e figura, quando a afirmação do título basta;
- cabeçalho e rodapé, quando a ideia é uma frase e não há o que mostrar;
- solto, quando a figura ou a frase não precisam de caixa.

## Como escrever

- Fundamento antes de detalhe: o que a coisa é, depois como funciona, depois o que muda. Um bloco por ideia, na ordem em que uma depende da outra.
- O `rotulo` é o nome que a pessoa vê na tela ou usa na conversa. Se o título já começa pelo termo, dispense o rótulo.
- A figura mostra; o texto só nomeia. Se o bloco precisa de parágrafo, a figura está errada.
- O que é do produto (card, campo, chip, lista, tela) é figura `dietflow`, com o componente real. A tela de hoje, como está em dev, é `print`. Peças, passos e tabela são notação para o que não é tela.
- O exemplo é real e o mesmo do começo ao fim: os mesmos nomes, a mesma linha, o mesmo caso.
- Passou de 7 blocos, junte ideias vizinhas ou mande o detalhe para a spec.

## Exemplo

O campo `aula` do molde tem as cinco formas, uma embaixo da outra. Um caso real está em `references/exemplos/dia-do-registro/dia-do-registro.json`: quatro blocos em quatro formas, todos tirados do texto da lei `dia-do-registro`.
