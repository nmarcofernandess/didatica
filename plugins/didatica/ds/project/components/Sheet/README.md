# Sheet

Ficha: campos de um cadastro, com os vazios em fantasma, e a tabela de quem lê cada parte.

**Quando usar:** quando a aula termina em "como fica o registro" e importa mostrar o que é preenchido, o que fica vazio e onde cada campo aparece.

**O que você fornece:**
- `.dm-fields`: pares `<i>rótulo</i>` + valor; campo vazio é um `Skeleton` curto, nunca a palavra "vazio".
- `.dm-dots-table` com `--cols`: primeira linha de cabeçalhos (`.h`), depois rótulo (`.l`) e um `.dm-o` por coluna (`--y` aparece, `--h` acha mas não aparece, vazio não aparece).
- Dentro de `Window` (`__body--flush`), separe zonas de papel com uma `StatusPill` à esquerda.

**Faça:** legenda dos três pontos embaixo da tabela, uma vez.
**Evite:** mais de cinco colunas no celular.
