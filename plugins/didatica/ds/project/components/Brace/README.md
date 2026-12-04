# Brace

Chave: agrupa um trecho de itens e diz quantos, ou faz muitos convergirem em um.

**Quando usar:** "cabem 3–5 por vez", "estas 4 tarefas vão para esta janela".

**O que você fornece:**
- Faixa: os itens destacados recebem `.dm-item--focus`; abaixo deles, um `.dm-bracket` (HTML, posicionado pela mesma fração da largura) e o número em `.dm-brace-label` (`warning-soft-foreground`).
- Funil: `.dm-funnel` com `.dm-funnel__arms` e `.dm-funnel__stem`, apontando para a `Window` de destino. Tudo em HTML, então acompanha a largura.

**Faça:** a chave cobre exatamente os itens que conta.
**Evite:** chave sem número ou sem destino; ela sempre conclui algo.
