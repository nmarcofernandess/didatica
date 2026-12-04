# Roadmap: o caminho até a entrega

Cada etapa é um goal que abre e fecha. Fechada, ela diz o que entrega, de quem depende e quando mexeu por último; aberta, traz quando está pronta, a prova, o fio de atualizações e as fontes (spec, plano, PR). As etapas se agrupam pelo estado: Agora, Próximas e Depois, e as feitas ficam recolhidas no fim. A barra do topo conta as feitas.

## Campos

`{titulo (6), descricao (16), repo?, etapas: 1 a 12}`

`repo` é o endereço https da pasta do repositório onde os caminhos das fontes começam, como `https://github.com/dono/repo/blob/dev`. Com ele, um caminho vira link para o arquivo; sem ele, o caminho aparece como texto.

| Campo da etapa | Limite |
|---|---|
| `id` | até 4 caracteres, sem repetir: `E1`, `B0` |
| `titulo` | até 6 palavras, afirma |
| `estado` | `feito`, `agora`, `proximo` ou `depois` |
| `entrega` | até 30 palavras: o que a etapa entrega |
| `depende` | opcional: 1 a 6 `id` de outras etapas deste roadmap. Vira link para a etapa |
| `pronto` | até 20 palavras: como se sabe que ficou pronta |
| `evidencia`, `ref` | opcionais: quanto a etapa foi provada (contrato, seção Evidência). Aparece como frase, em Prova |
| `atualizacoes` | opcional: 1 a 20 `{data, texto}`. `data` em dd/mm/aaaa, a mais nova primeiro; `texto` até 40 palavras |
| `fontes` | opcional: 1 a 8 `{rotulo, link}`. `rotulo` até 4 palavras; `link` é um endereço https ou um caminho a partir da raiz do repositório |

`feito` exige evidência `dev` ou `publicado`, com a ref: a entrega integrada. Provado só na candidata ainda é `agora`.

## Como escrever

- `pronto` é verificável: "Causa nova sem tipo não compila", e não "tudo funcionando".
- No máximo uma ou duas etapas `agora`. Elas abrem sozinhas; as outras ficam fechadas.
- A etapa não diz quem executa. O estado e a prova não viram chip: o estado é o grupo e o marcador, a prova é uma frase.
- Uma atualização é um fato com data: o que mudou, o que foi integrado, o que ficou provado. Tire do commit, do PR ou do registro da entrega. Não escreva atualização sem fonte.
- Fontes são os arquivos e endereços que existem: a SPEC, o PLAN, o registro de execução, o PR, o commit da candidata. Confira que o caminho existe na base que o `repo` aponta antes de citar.
- Conteúdo novo da etapa entra no mesmo JSON, por trecho: a atualização nova no começo da lista, a fonte nova no fim.

## Exemplo

O campo `roadmap` do molde tem uma etapa em cada estado: a feita com a evidência de `dev`, uma atualização e o PR; a que está em andamento com duas atualizações, a SPEC e o PLAN; as próximas com `depende`.
