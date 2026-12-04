---
name: decidir
description: Escreve as Dúvidas de uma página Didática Minimalista, em que a pessoa escolhe uma opção por pergunta (com uma recomendada), pode desmarcar, comenta e copia as respostas para o chat. Use quando um agente precisar de uma decisão de alguém em HTML, ou quando pedirem dúvidas, decisões em passos ou board de decisões nesse formato.
---

# Dúvidas: uma pergunta, um card

Leia antes a skill `didatica` (o caminho e o script) e a seção Dúvidas de `references/contrato.md`.

Cada item tem sempre as mesmas partes, nesta ordem, e a pessoa decide olhando só o card:

1. **A pergunta**, com o caso no próprio título, numa frase que a pessoa responde escolhendo. Termina em "?".
2. **O caso**: o exemplo real, com os nomes que aparecem na tela, tirado das fontes.
3. **Por que importa**: a consequência para quem usa, não para o código.
4. **As opções, no mesmo caso**: 2 a 4. Cada uma com um título curto, a figura do mesmo caso e o efeito em uma frase. A figura muda só no que a opção muda. Quando a opção é uma tela, a figura é `dietflow`, com os componentes reais do DS do DietFlow.
5. **A recomendação**: começa com a chave ("A: ...") e diz o porquê em uma frase.

## Regras

- Só entra o que está aberto. O que já foi decidido vai para Leis.
- Nada aberto, mesmo que tenham pedido para escolher: não há aba Dúvidas. Diga isso na entrega, com a fonte que fechou a questão.
- Uma pergunta por item. Duas perguntas no mesmo tema viram dois itens (9.1 e 9.2).
- A figura das opções é do mesmo caso: mesma tabela, mesma linha, mesmos nomes. Destaque (`destaque` na tabela, `tom` na peça) só o que muda.
- Print do sistema entra no caso, quando mostra a tela de hoje. A tela de cada opção se mostra com `dietflow`, nunca desenhada à mão nem com peças didáticas imitando o produto.
- A opção recomendada é a que a aba Na tela mostra quando `versao` é `"recomendada"`.
- Não pergunte o que uma lei, decreto ou doc já responde.

## O que a pessoa faz na página

Escolhe uma opção (clicar de novo desmarca), escreve um comentário se quiser, e a aba fica verde. No Resumo, copia o texto de todas as respostas com os comentários e cola no chat. Quando receber esse texto, cada linha diz a dúvida, a opção escolhida (ou "sem resposta") e o comentário.

## Exemplo

`references/exemplos/dia-do-registro/dia-do-registro.json` não tem Dúvidas: a lei já fechou a questão. É o caso em que a aba não entra. A forma de um item, com as duas opções no mesmo caso e a recomendada, está no campo `duvidas` de `references/molde.json`.
