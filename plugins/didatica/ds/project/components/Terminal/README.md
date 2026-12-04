# Terminal

Terminal: uma janela de linha de comando com prompt, saídas e estado em andamento.

**Quando usar:** quando o assunto é uma ferramenta de texto e o leitor precisa reconhecer "isto é digitado".

**O que você fornece:** dentro de `.dm-term`, linhas `<span>`: prompt com `.p` (`>`), saídas concluídas com `.b-ok`, andamento com `.b-run` (em `actor-b`), detalhes com `.dim`. Feche com `.dm-term__input` e `.dm-caret`.

**Faça:** no máximo três comandos visíveis; o resto vira `Skeleton`.
**Evite:** logs longos, cores de sintaxe, nomes de ferramentas reais sem necessidade.
