# Dúvidas: uma pergunta, um card

Uma pergunta por card, com o caso real, as opções no mesmo caso, a recomendada e um campo de comentário. A pessoa escolhe (clicar de novo desmarca), comenta e copia o Resumo para o chat. Só entra a escolha que está aberta e que o código espera; o que já foi decidido vai para Leis, e a investigação, a preocupação ou o conceito que não pedem escolha vão para a Na mesa.

O card é uma coluna: o caso, por que importa e cada opção, um embaixo do outro, na largura toda, para o componente de cada opção aparecer inteiro.

## Campos

`{titulo? (4), descricao? (25), itens: 1 a 12}`

| Campo do item | Limite |
|---|---|
| `id` | curto: `9`, `9.1`, `3b`. No modo Arquitetura, é o que a cena do Campo cita em `duvida` |
| `curto` | até 3 palavras: o nome da aba do item |
| `pergunta` | até 16 palavras, termina em "?" |
| `caso` | até 30 palavras: o caso real, com os nomes reais |
| `importa` | até 30 palavras: a consequência para quem usa |
| `figura` | opcional: a figura do caso |
| `opcoes` | 2 a 4 `{chave, titulo, figura, efeito, recomendada}`. `chave`: A, B, C, D em ordem. `titulo`: até 6. `figura`: obrigatória, no mesmo caso. `efeito`: até 22 |
| `recomendacao` | até 30 palavras, começa com a chave recomendada e dois-pontos: `"A: ..."` |

Exatamente uma opção tem `"recomendada": true`. Até 170 palavras por item.

## Como escrever

1. **A pergunta** traz o caso no próprio título, numa frase que a pessoa responde escolhendo.
2. **O caso** é o exemplo real, com os nomes da tela, tirado das fontes. Print do sistema entra aqui, quando mostra a tela de hoje. Quando a pergunta nasceu de uma investigação da Na mesa, o caso cita a resposta dela em uma frase, e o item da Na mesa aponta esta Dúvida com `duvida`; a evidência não se repete.
3. **Por que importa** é a consequência para quem usa, não para o código.
4. **As opções** ficam no mesmo caso: mesma tabela, mesma linha, mesmos nomes. A figura muda só no que a opção muda; destaque só isso. Quando a opção é uma tela, a figura é `dietflow`.
5. **A recomendação** começa com a chave e diz o porquê em uma frase. A opção recomendada é a que Na tela mostra quando `versao` é `"recomendada"`.

## O que não fazer

- Perguntar o que uma lei, decreto ou doc já responde.
- Inventar Dúvida quando nada está aberto: a aba não entra, e a entrega diz qual fonte fechou a questão.
- Juntar duas perguntas num item: viram dois (9.1 e 9.2).
- Pôr aqui o que não pede escolha: a investigação que só informa é da Na mesa.
- Pedir as opções lado a lado: cada uma ocupa a largura toda.

## O que volta para o chat

O Resumo copia uma linha por item: a dúvida, a opção escolhida (ou "sem resposta") e o comentário.

## Exemplo

O campo `duvidas` do molde: um item com duas opções no mesmo caso e a recomendada. O exemplo `dia-do-registro` não tem Dúvidas, porque a lei já fechou a questão.
