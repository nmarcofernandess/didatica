# Button

Botão de ação, com a anatomia do Button do HeroUI v3: altura 36, cantos 3xl, texto 14 médio, encolhe 3% ao pressionar.

**Quando usar:** para uma ação. Uma `--primary` por região; `--secondary` e `--tertiary` para as outras; `--ghost` para ação discreta (Limpar); `--outline` quando precisa de borda sem peso; `--danger` só para apagar sem volta.

**O que você fornece:** `<button class="dm-btn dm-btn--primary">`; tamanhos `--sm` (32) e `--lg` (40); `--icon` para só ícone, com `aria-label`. Ícone em SVG de traço dentro do botão, antes do texto. Desabilitado: atributo `disabled`.

**Faça:** verbo no rótulo ("Copiar respostas").
**Evite:** Badge ou Chip fingindo botão; duas primárias lado a lado.
