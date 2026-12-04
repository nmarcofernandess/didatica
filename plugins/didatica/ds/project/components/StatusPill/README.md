# StatusPill

Pílula de status: o estado de algo em uma ou duas palavras, com ponto ou ícone.

**Quando usar:** à direita de uma linha, no cabeçalho de uma janela ou ao lado de uma barra comparada.

**O que você fornece:** `.dm-pill` + tom: `--ok` (no prazo, construindo, feito), `--merge` (integrado), `--risk` (trocando, travado), `--focus` (mais rápido, destaque), sem tom para neutro (aguardando). Comece com `.dm-dot` ou um `dm-icon--sm`. `.dm-pill--lg` para a pílula que é o assunto. `--a` usa o par soft do ator A. Em linhas de lista, `.dm-pill--compact` com o texto em `.dm-pill__text` vira só ícone no celular (o texto fica para leitores de tela).

**Faça:** sempre ponto ou ícone + palavra; a cor sozinha não basta.
**Evite:** frases; mais de um tom de pílula diferente por linha.

**Papéis (v3):** `--b` (ator B), `--c` (ator C) e `--ghost` (contorno, sem fundo: "não entra", "não se escreve", "sem consenso") nomeiam gavetas e saídas de regra. Use a mesma pílula do papel em todas as cenas da aula.
