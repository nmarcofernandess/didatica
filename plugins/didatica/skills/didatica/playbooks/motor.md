# Motor: o genérico em camadas

Só no modo Arquitetura que te pariu, e sempre junto com o Campo de batalha. O Motor mostra o mecanismo que serve a qualquer consumidor: as camadas, o que cada uma decide e os estados que ela trata, com a garantia de cada um. Ele não sabe se vai servir a uma clínica, a um supermercado ou a um laboratório. Os módulos aparecem só como exemplo; como o motor fica num módulo é Na tela, e o caso de cada módulo é o Campo.

## Campos

`{titulo (8), descricao (25), camadas: 1 a 6, fronteira?}`

| Peça | Forma | Limite |
|---|---|---|
| camada | `{nome, faz, estados, exemplo?, figura?}` | `nome` até 3 palavras; `faz` até 16; `exemplo` até 12; 1 a 5 estados |
| estado | `{id, nome, regra}` | `id` em minúsculas e hífen, único no Motor; `nome` até 4 palavras; `regra` até 20. Até 16 estados no Motor |
| fronteira | `{nome, faz}` | `nome` até 3 palavras; `faz` até 16 |

O `id` do estado é o endereço: as cenas do Campo apontam para ele em `estado`, e os fatos de Na tela também. A fronteira é onde a execução acontece fora da interface, como o servidor que revalida e grava; ela fica depois das camadas e não vira mais uma caixa de interface.

## Como escrever

1. **Parta dos casos, não do primeiro módulo.** Junte os casos do Campo que pedem o mesmo tratamento e nomeie o que eles têm em comum: isso é um estado. Dois módulos no mesmo estado são a prova de que o motor serve.
2. **Camada é quem decide.** Ordene de fora para dentro, do que a tela está olhando até a decisão que a pessoa toma. `faz` diz o que aquela camada decide, com o vocabulário do contrato.
3. **O estado é um fato; a regra é a garantia.** O nome diz o que a camada reconhece ("A prévia venceu", "Há trabalho local"); a regra diz o que o motor garante nesse estado, para qualquer consumidor.
4. **Nome de módulo entra como exemplo**, no campo `exemplo` da camada ou numa figura de peças, como o grafo de testes usa `anamnese.export` para mostrar um teste focal e continua valendo para qualquer módulo. A regra e o estado não dependem dele.
5. **Troque o domínio.** Se o exemplo fosse outro sistema com o mesmo contrato, o estado e a regra continuariam verdadeiros? Se não, o texto conta a história de um módulo: leve para o Campo ou para Na tela.
6. **Figura de camada é notação** (peças, passos, tabela). Como direção, a tela de produto fica em Na tela.

## O que não fazer

- Escrever a regra com o nome de uma tela ou com a frase que um módulo mostra ("A lista de favoritos mudou..."): o motor emite estados, e a frase é de quem apresenta.
- Criar um estado por módulo. Dois casos com o mesmo tratamento são um estado só.
- Pôr no Motor o que só um módulo precisa. Se um caso legítimo não cabe, primeiro amplie um estado que já tem a mesma regra; se a diferença é real, a cena vai decidir nas Dúvidas.

## Exemplo

O campo `motor` do molde: duas camadas, três estados, um exemplo, uma figura de peças e a fronteira.
