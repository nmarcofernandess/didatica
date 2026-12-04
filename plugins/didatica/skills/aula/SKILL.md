---
name: aula
description: Escreve a aba Aula de uma página Didática Minimalista, com abertura em texto (onde estamos, a pergunta, o que se leva), um bloco por ideia com só as regiões que ela pede e o fecho que responde as perguntas do começo. Use quando pedirem uma aula, um explicativo ou a base que alguém precisa para decidir, nesse formato.
---

# Aula: o mínimo para entender

Leia antes a skill `didatica` e a seção Aula de `references/contrato.md`.

## A forma

- **Abertura**: o tema (uma afirmação), onde estamos (o contexto em 30 palavras), a pergunta que a aula responde e até três perguntas menores. Depois, o que a pessoa consegue fazer no fim (2 a 4 objetivos, cada um com um verbo). A página monta a abertura como texto em uma coluna, sem caixas nem grade.
- **Blocos**: um por ideia, na ordem em que uma depende da outra. Cada bloco tem só as regiões que a ideia pede:
  - cabeçalho, figura e rodapé, quando há termo novo, algo para ver e uma frase que fica;
  - figura e rodapé, quando a figura já diz tudo e só falta a frase;
  - cabeçalho e figura, quando a afirmação do título basta;
  - cabeçalho e rodapé, quando a ideia é uma frase e não há o que mostrar;
  - solto (`solto: true`), quando a figura ou a frase não precisam de caixa.
- **Fecho**: as perguntas da abertura, respondidas. A página monta sozinha a partir de `perguntas[].r`.

## Regras

- Nenhum termo antes do bloco que o explica. O script confere pelos `rotulo`.
- O `rotulo` é o nome que a pessoa vê na tela ou usa na conversa, nunca o nome interno da spec, do laboratório ou do código. Se o título já começa pelo termo, dispense o rótulo.
- Mire em 3 a 7 blocos. Passou disso, junte ideias vizinhas ou mande o detalhe para a spec.
- A figura mostra; o texto só nomeia. Se o bloco precisa de parágrafo, a figura está errada.
- O que é do produto (card, campo, chip, lista, tela) é figura `dietflow`, com o componente real do DS do DietFlow. Peças, passos e tabelas são notação para o que não é tela.
- Um bloco, uma ideia, até 90 palavras.
- O exemplo é real e o mesmo do começo ao fim: os mesmos nomes, a mesma linha, o mesmo caso.
- Fundamento antes de detalhe: o que a coisa é, depois como funciona, depois o que muda.

## Exemplo

O molde (`references/molde.json`, campo `aula`) tem as cinco formas lado a lado, com um texto em cada campo dizendo o que vai ali. Um caso real está em `references/exemplos/dia-do-registro/dia-do-registro.json`, campo `aula`: quatro blocos em quatro formas (completo com o `RegistroCard` real, passos soltos, cabeçalho e figura, cabeçalho e rodapé), todos tirados do texto da lei `dia-do-registro`.
