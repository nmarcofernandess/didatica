# Flow

Fluxo de decisão: perguntas em ordem; a primeira com "sim" decide.

**Quando usar:** na cena da regra, quando a aula termina num algoritmo curto (até quatro perguntas).

**O que você fornece:** `.dm-flow` com: a entrada (`StatusPill --ghost`), depois `.dm-flow__step` (`.dm-flow__q` com o número em `<b>` e a pergunta; `.dm-flow__yes` com "sim"; `.dm-flow__out` com a pílula do papel), separados por `.dm-flow__no` ("não"), e o fim (`--ghost`). O fio vertical é desenhado sozinho.

**Faça:** pergunta curta, terminada em "?"; as saídas com as mesmas cores das gavetas da aula.
**Evite:** ramos que voltam; proporções inventadas ("90%") como barra.
