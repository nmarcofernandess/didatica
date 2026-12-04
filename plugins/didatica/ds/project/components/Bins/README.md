# Bins

Gavetas: cada coisa vai para um lugar, e cada lugar tem um papel com cor fixa.

**Quando usar:** para classificar casos (a "prova real" de uma regra) ou para mostrar onde mora cada tipo de informação.

**O que você fornece:**
- `.dm-bins` (1 coluna → 2 a partir de `sm`; `--3` e `--4` para três ou quatro gavetas a partir de `md`; `--top` para alinhar pelo topo).
- `.dm-bin--a`, `--b`, `--c` (fundo soft do papel) e `--ghost` (tracejado: "não entra", "não se escreve").
- Dentro: uma `StatusPill` do papel no topo e os itens como `.dm-card` (termo + `<small>` de quem é) ou `.dm-tag` (chip de dado).
- `.dm-tag--a/b/c` pinta um chip com o papel; `--ghost` é um chip vazio ("não diz"); `--struck` risca o que não se escreve.

**Faça:** a mesma ordem e a mesma cor das gavetas em toda a aula; apresente a legenda (`.dm-legend`) uma vez, na cena que define os papéis.
**Evite:** `danger` para "não se escreve": fantasma é ausência, não erro.
