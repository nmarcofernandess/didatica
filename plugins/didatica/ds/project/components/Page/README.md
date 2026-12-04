# Page

A página inteira montada de um JSON conferido, numa coluna: Aula, Motor, Campo de batalha, Na tela, Na mesa, Dúvidas, Leis e Roadmap, nessa ordem, só as que o documento tem.

**Quando usar:** sempre que um agente for mostrar a alguém uma aula, uma investigação, uma decisão, leis ou um roadmap. A casca é este DS; o que representa o produto é o DS do DietFlow.

**O que você fornece:** o JSON do plugin didatica, começado pela proposta de abas e pelo molde; `node scripts/didatica.mjs build` confere e monta um HTML único. Em código: `Didatica.page(elemento, documento)`. As respostas das dúvidas ficam guardadas no navegador, por `id`.

**Evite:** escrever HTML para a página; editar o HTML gerado.
