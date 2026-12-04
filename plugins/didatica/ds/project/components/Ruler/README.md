# Ruler

Régua: a faixa que diz se um número está bom, com o corte e o valor marcados.

**Quando usar:** quando a lição é "o mesmo número muda de leitura conforme a régua". Duas réguas, um alfinete no mesmo valor, vereditos diferentes.

**O que você fornece:**
- `.dm-ruler` com `--cut` (onde a faixa boa termina, em %) e `--pin` (o valor, em %). `--inv` inverte as faixas (ruim antes do corte, bom depois).
- `.dm-ruler__cut > b` com o valor do corte (embaixo) e `.dm-ruler__pin > b` com o valor medido (em cima).
- `.dm-ruler__ends` com o início e o fim da escala e a unidade.
- `--mini` é o símbolo de "uma régua", sem rótulos (8px).
- Dentro de `CompareBar`, envolva em `.dm-ruler-wrap`: no celular a régua desce para baixo do rótulo.

**Faça:** mesma escala em todas as réguas da cena; o veredito em `StatusPill` (`--ok` / `--risk`) no fim da linha.
**Evite:** mais de dois alfinetes; faixas intermediárias sem nome.
