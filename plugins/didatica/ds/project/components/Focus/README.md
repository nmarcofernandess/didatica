# Focus

Foco e atenção: zona tingida sobre o trecho que importa, e recuo do que não importa.

**Quando usar:** para apontar onde está o custo, o gargalo ou o momento crítico sem escrever "veja aqui".

**O que você fornece:**
- Zona: dentro do SVG de cada linha, um `rect.dm-zone-svg` (`danger-soft`) cobrindo o trecho, com o ícone de risco na primeira linha. Por estar no SVG, a zona escala junto com os dados. Em HTML, `.dm-zone` faz o mesmo papel.
- Dados em pontos: neutros em `skeleton-strong`, do ator em `accent`, os do trecho crítico em `danger`.
- `.dm-dim` aplica `opacity-dim` + desfoque no contexto; `.dm-ghost` para fantasmas de fundo; `.dm-tilt-l`/`-r` para algo que está saindo de cena.

**Faça:** uma zona por cena; o resto em cinza.
**Evite:** zona sem ícone ou sem dados dentro; vermelho em mais de um lugar.
