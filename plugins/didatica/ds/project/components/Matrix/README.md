# Matrix

Matriz 2 × 2: dois critérios cruzados decidem a gaveta.

**Quando usar:** quando a pergunta é "depende de quem e de quando" e cada combinação cai num papel diferente.

**O que você fornece:** `.dm-matrix` com uma célula vazia, dois cabeçalhos de coluna (`.dm-matrix__h--col`, com o critério em `<b>`), e para cada linha um cabeçalho `.dm-matrix__h` seguido de duas `Bins` (`.dm-bin--*`). Em cada gaveta, um `.dm-matrix__tag` com "linha · coluna": ele só aparece no celular, quando os cabeçalhos somem e as células empilham.

**Faça:** células vizinhas com o mesmo papel podem repetir a cor; é isso que mostra o padrão.
**Evite:** 3 × 3; texto corrido dentro das células.
