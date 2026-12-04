# CompareBar

Comparação em barras: duas ou mais formas de fazer a mesma coisa, no mesmo eixo, para o leitor ver qual é maior.

**Quando usar:** sempre que a pergunta for "quanto?" ou "qual é mais rápido?".

**O que você fornece:** `.dm-compare` com uma `.dm-compare__row` por linha, cada uma com `.dm-compare__label`, a raia e `.dm-compare__end`. A partir de `breakpoint-sm` vira grade de três colunas (rótulo | raia | final); abaixo disso cada linha mostra rótulo e final em cima e a raia embaixo, na largura toda.
- Rótulo: `Glyph` (repetido para indicar quantidade) + `dm-t-label-lg`.
- Raia `.dm-lane` com uma ou mais `.dm-bar` posicionadas por `left` e `width` em %. O valor dentro da barra em `metric` e a unidade em `.dm-unit`. Tons: neutro, `--a`, `--a-tint`, `--b`; `--thin` vira trilho fino; `--center` centraliza o número.
- `.dm-marker` tracejado marca onde algo começa ou termina; `--solid` marca um limite.
- Final: `Check`, `StatusPill` ou `Metric`.
- Eixo: `.dm-axis` com `.dm-tick` e um `caption` da unidade.

**Faça:** mesma escala para todas as linhas; barras que começam depois de outra mostram dependência.
**Evite:** mais de quatro linhas; valores fora da barra.
