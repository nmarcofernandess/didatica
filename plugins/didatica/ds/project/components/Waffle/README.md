# Waffle

Grade de pontos: uma parte de um todo contável, um ponto por item.

**Quando usar:** quando o total é pequeno o bastante para contar (até ~400) e a proporção é o veredito ("79 de 273").

**O que você fornece:** `.dm-waffle` com um `<i>` por item; `i.b` (ator B) ou `i.a` (ator A) para a parte; os demais ficam `skeleton`. Ponha `role="img"` e um `aria-label` com os dois números. Ao lado, dois `Metric` com a cor da parte e `muted` para o resto.

**Faça:** a parte colorida primeiro, em ordem de leitura.
**Evite:** três ou mais cores na grade; usar para porcentagem que não veio de contagem.
