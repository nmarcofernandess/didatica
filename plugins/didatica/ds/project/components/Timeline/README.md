# Timeline

Linha do tempo em raias: quem fez o quê, quando, ao longo de um dia ou de um processo.

**Quando usar:** para mostrar trabalho em paralelo e o momento atual.

**O que você fornece:**
- `.dm-timeline` (grade de duas colunas: ator | tempo), com `.dm-timeline__axis` (eixo `.dm-axis` com `.dm-tick` e o ícone de fim) e `.dm-lanes`.
- Uma `.dm-lanes__row` por ator: `Glyph` em `.dm-lanes__who` e chips `.dm-chip` posicionados por `left` em % dentro de `.dm-lanes__track`. No celular os chips mostram só o ícone.
- `.dm-now` em `actor-b` marca o "agora"; `.dm-now--dot` põe o ponto sobre o eixo.

**Faça:** de 3 a 5 raias; chips do mesmo tamanho.
**Evite:** horários escritos; o eixo e o "agora" bastam.
