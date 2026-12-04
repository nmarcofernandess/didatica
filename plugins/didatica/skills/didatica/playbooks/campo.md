# Campo de batalha: os casos reais atacam o motor

Só no modo Arquitetura que te pariu, e sempre junto com o Motor. Cada cena é um caso real de um módulo (uma tela, um modal, um gesto, uma aba aberta em outro lugar) que tenta quebrar o motor. A cena mostra o gatilho, o resultado, o estado do motor que a trata e quanto isso foi provado. O Campo guarda os exemplos; o Motor guarda só a capacidade que sobra depois de tirar o nome do caso.

## Campos

`{titulo? (6), descricao? (25), cenas: 1 a 16}`

Cena: `{id, titulo, gatilho, resultado, figura?, estado | duvida, evidencia, ref?}`

| Campo | Limite |
|---|---|
| `id` | curto: `3`, `3.1`, `4b` |
| `titulo` | até 8 palavras, afirma: "Ficha aberta recebe uma trava" |
| `gatilho` | até 16 palavras: o que acontece, com os nomes reais |
| `resultado` | até 20 palavras: o que a pessoa vê e o que fica gravado |
| `figura` | opcional: a tela do caso (contrato, seção Figuras) |
| `estado` | o `id` de um estado do Motor que trata a cena |
| `duvida` | no lugar de `estado`, o `id` do item das Dúvidas que decide a cena que não cabe no motor |
| `evidencia`, `ref` | obrigatória: quanto a cena foi provada (contrato, seção Evidência) |

A página agrupa as cenas pela camada do estado que as trata; as que vão às Dúvidas ficam em "Não cabe no motor".

## Como escrever

1. **Uma cena por pergunta**, com os nomes reais da tela: "a ficha aberta recebe uma trava", "a lista vence antes do clique", "a outra aba libera a trava".
2. **Gatilho e resultado** contam o caso. A figura mostra a tela: `print` para como está em dev, `dietflow` com o componente real, `antes`/`depois` com os rótulos "Gatilho" e "Resultado".
3. **Aponte o estado.** A cena não inventa tratamento: cai num estado do Motor. Se nenhum serve, primeiro tente eliminar a causa ou ampliar um estado que já tem a mesma regra. Só quando a diferença é real a cena vai às Dúvidas, como rio novo, com `duvida`.
4. **Marque a evidência** do que a cena afirma. Desenhar a partir do código é `lido`; o verde é de `dev` e `publicado`, com a ref.
5. **Procure o segundo módulo.** Um estado com casos de dois módulos diferentes mostra que o motor serve aos dois; um estado com um caso só pode ser do módulo.

## O que não fazer

- Repetir na cena a regra do estado: a página mostra o estado ao lado; a cena conta o caso.
- Dar à cena um texto, uma janela ou um estado só dela.
- Marcar `candidata`, `dev` ou `publicado` sem a ref.

## Exemplo

O campo `campo` do molde: uma cena com figura e evidência de candidata, uma segunda cena de outro módulo no mesmo estado e uma cena que não cabe e vai às Dúvidas.
