# Decision

Uma série de perguntas para alguém responder: abas com marcador, a pergunta com o caso, as opções no mesmo caso, a recomendação, comentário e um Resumo para copiar.

**Quando usar:** sempre que um agente precisar de decisão de uma pessoa. É o formato obrigatório para perguntas, inclusive as que outro agente fizer.

**O que você fornece:** os itens (`id`, `short`, `q`, `ctx` em HTML de células de Bento, `rec`, `opts` com `key`, `title`, `fig`, `text`, `rec`) e um estado `{ans, com, at}`. `Didatica.decision(st, set, h, items)` devolve `{head, tabs, body, text}`; `h` pode ser `React.createElement` ou um construtor de DOM com as mesmas props (o preview mostra um de 15 linhas).

Composição: ScreenHeader + ProgressBar; Tabs com marcador; Panel com Badge, Bento, Choice, recomendação, Field; rodapé com Limpar (ghost) e Próxima (primary). Resumo: lista que volta para cada pergunta, o texto pronto e Copiar.

**Faça:** a pergunta com o caso no título; todas as opções no mesmo caso; uma recomendada.
**Evite:** perguntar o que uma lei, decreto ou doc já responde; opção sem consequência.
