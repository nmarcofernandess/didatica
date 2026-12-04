# Window

Janela: a superfície que diz "isto é um programa, um painel ou uma pessoa", com cabeçalho e corpo.

**Quando usar:** para mostrar um app, uma sessão, a visão de uma pessoa ou um painel de estado. Duas janelas lado a lado comparam pontos de vista ("você" × "coordenador"); dentro de `.dm-scene` elas empilham sozinhas abaixo de `breakpoint-md`.

**O que você fornece:**
- Cabeçalho `.dm-window__head`: pontos de janela (`.dm-chrome`) se for um app; depois um `Glyph` ou `Person` e o título em `dm-t-label-lg`. Uma `StatusPill` à direita após `.dm-spacer`.
- `.dm-window__head--center` centraliza o título (útil quando o título é a pergunta da cena: "tarefa mais lenta").
- Corpo `.dm-window__body` com linhas `.dm-item` (fundo `surface-secondary`) ou `.dm-item--row` (divididas por hairline, com `.dm-window__body--flush`).
- `.dm-window--float` usa o fundo `overlay` e a `shadow-overlay` do HeroUI: só no sujeito da cena. A janela segue a anatomia do Card do HeroUI (header / content) e ocupa 100% da largura disponível; limite com `max-width` e `flex` no consumidor.

**Faça:** use `.dm-item--zone` para a linha problemática e `.dm-item--done` para a concluída. Coloque o estado vazio no centro com `Check` grande e uma `note`.
**Evite:** títulos com mais de três palavras; mais de cinco linhas; janela dentro de janela.
