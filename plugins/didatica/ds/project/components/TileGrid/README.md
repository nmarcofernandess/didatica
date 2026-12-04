# TileGrid

Grade de tiles: uma coleção de coisas do mesmo tipo (tarefas, recursos, ferramentas), cada uma um ícone de categoria e duas linhas-fantasma.

**Quando usar:** para mostrar volume ("são 12 tarefas") e, em seguida, como esse volume se divide em grupos.

**O que você fornece:** `.dm-tiles` (2 colunas no celular, 4 a partir de `breakpoint-md`) com `.dm-tile`; o ícone recebe a cor da categoria (`.c-blue`, `.c-green`, `.c-amber`, `.c-purple`, `.c-coral`). Para agrupar, envolva os tiles em `.dm-cluster` com `--blue`, `--green` ou `--amber`, dentro de `.dm-clusters` (grupos empilhados no celular, três em linha a partir de `breakpoint-md`). As cores de ícone são os `*-soft-foreground` do HeroUI.

**Faça:** primeira cena com todos os tiles em azul neutro; a seguinte já agrupada por cor. A mudança de cor É a explicação.
**Evite:** rótulos nos tiles; mais de três grupos.
