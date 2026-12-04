# Tabs

Abas com a anatomia do Tabs do HeroUI v3, com marcador de estado opcional em cada aba.

**Quando usar:** para trocar de vista dentro da mesma página, ou para andar por uma série de itens com estado (o marcador fica verde quando o item está resolvido).

**O que você fornece:** `.dm-tabs[role=tablist]` com `.dm-tab[role=tab][aria-selected]`. Marcador: `.dm-tab__mk` dentro da aba e `.dm-tab--done` quando resolvido. `.dm-tab__aux` para um sinal extra (tem comentário).

**Faça:** rótulos curtos e na mesma ordem sempre.
**Evite:** marcador em abas que não têm estado; mais de seis abas.
