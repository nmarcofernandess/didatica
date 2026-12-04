# Panel

Painel com a anatomia do Card do HeroUI v3: cabeçalho com título, descrição e ação à direita; conteúdo; rodapé de ações.

**Quando usar:** para agrupar um assunto que tem ações (uma dúvida, o resumo).

**O que você fornece:** `section.dm-panel` > `header.dm-panel__header` (`__title`, `__description`, `__action` à direita) + `.dm-panel__content` + `footer.dm-panel__footer` (ações alinhadas à direita). `--secondary` para fundo secundário sem sombra.

**Faça:** a ação do cabeçalho na região `__action`, nunca solta no texto.
**Evite:** painel dentro de painel; o nome é Panel porque `.dm-card` já é o item das gavetas (Bins).
