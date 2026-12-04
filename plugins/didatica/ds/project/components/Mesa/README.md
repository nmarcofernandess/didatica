# Mesa

A pergunta que a pessoa fez e não é escolha: investigação, preocupação ou conceito. A resposta em uma linha, a evidência em até três quadros, o que preocupa e para onde vai.

**Quando usar:** na aba Na mesa, um item por pergunta da pessoa, com as palavras dela. O que pede escolha vai para Dúvidas; o que já foi decidido, para Leis.

**O que você fornece:** `mesa.itens[]` com `id`, `pergunta` (termina em "?"), `resposta` (afirma, numa linha), `quadros` (1 a 3, cada um com `figura` e `titulo` e `texto` opcionais), `preocupa` opcional e um destino opcional: `duvida` (o id da Dúvida que decide) ou `lei` (o número da Lei que já responde).

**Evite:** forçar a investigação a virar decisão; resposta com "talvez"; quadros lado a lado; abrir outro HTML para o mesmo assunto.
