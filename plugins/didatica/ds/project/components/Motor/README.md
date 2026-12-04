# Motor

O mecanismo genérico em camadas: o que cada camada decide, os estados que ela trata com a garantia de cada um, e a fronteira onde a execução acontece.

**Quando usar:** no modo Arquitetura que te pariu, sempre com o Campo de batalha, quando a intenção é um mecanismo que serve a vários consumidores. Nomes de módulo entram só como exemplo.

**O que você fornece:** `motor` com `titulo`, `descricao`, `camadas` (`nome`, `faz`, `estados` com `id`, `nome` e `regra`, `exemplo` e `figura` opcionais) e `fronteira` opcional. Até 6 camadas e 16 estados.

**Evite:** regra escrita com o nome de uma tela; um estado por módulo; tela de produto no motor, que é de Na tela.
