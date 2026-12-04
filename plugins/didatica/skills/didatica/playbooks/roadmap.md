# Roadmap: o caminho até a entrega

As etapas na ordem, com quem faz, o estado, o que cada uma entrega e como se sabe que ficou pronta. Uma etapa por entrega que destrava a próxima.

## Campos

`{titulo (6), descricao (16), etapas: 1 a 12}`

| Campo da etapa | Limite |
|---|---|
| `id` | até 4 caracteres: `E1`, `B0` |
| `titulo` | até 6 palavras |
| `quem` | 1 a 3 nomes de até 2 palavras: uma pessoa, um agente ou "Executor" quando ainda não há responsável |
| `estado` | `feito`, `agora`, `proximo` ou `depois` |
| `entrega` | até 30 palavras: o que a etapa entrega |
| `depende` | opcional, até 10 palavras: a etapa da qual esta depende |
| `pronto` | até 20 palavras: como se sabe que ficou pronta |
| `evidencia`, `ref` | opcional: quanto a etapa foi provada (contrato, seção Evidência) |

`feito` exige evidência `dev` ou `publicado`, com a ref: a entrega integrada. Provado só na candidata ainda é `agora`.

## Como escrever

- `pronto` é verificável: "Causa nova sem tipo não compila", e não "tudo funcionando".
- No máximo uma ou duas etapas `agora`.
- Não invente responsável nem prazo que as fontes não têm.
- A etapa que está em andamento pode mostrar a evidência que já tem, como a candidata com a ref.

## Exemplo

O campo `roadmap` do molde tem uma etapa em cada estado, com a evidência de `dev` na feita e a de candidata na que está em andamento.
