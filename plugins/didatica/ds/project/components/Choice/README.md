# Choice

Escolha de uma opção entre poucas, em cartões, com a semântica do ToggleButtonGroup do HeroUI v3: uma por vez e pode ficar vazia.

**Quando usar:** para responder uma pergunta com 2 a 4 opções, cada uma com figura e consequência.

**O que você fornece:** `.dm-choices[role=group]` com `button.dm-choice[aria-pressed]`; dentro, `__head` (`__ind`, `__key`, `__title` e um Badge opcional), `__fig` e `__text`. Clicar de novo na escolhida desmarca: por isso `aria-pressed`, não `role=radio` (rádio não desmarca).

**Faça:** todas as opções no mesmo caso, uma embaixo da outra, cada uma na largura toda, com a figura inteira; consequência em uma frase.
**Evite:** lista longa (use Select); figura diferente de caso para caso; opções em colunas.
