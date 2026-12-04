# Roteiro didático

Uma explicação é uma sequência curta de cenas, e cada uma muda **uma** coisa em relação à anterior. O leitor aprende pela diferença entre cenas, não pelo texto dentro delas.

## O arco padrão (5 a 9 cenas)

| # | Cena | Pergunta que responde | Peças típicas |
| --- | --- | --- | --- |
| 1 | **Quem está em cena** | quem são os atores? | `Node`, `Glyph`, `Window` |
| 2 | **Como é hoje** | como funciona sem a ideia nova? | `Window` com lista, `Terminal`, `Skeleton` |
| 3 | **Onde dói** | qual é o custo ou o gargalo? | `Focus` (zona de risco), `Dial`, `StatusPill` risco |
| 4 | **A ideia** | o que muda na estrutura? | `Connector`, `Brace`, `TileGrid` em grupos |
| 5 | **Como roda** | como a nova estrutura trabalha no tempo? | `Timeline`, `Window` com progresso, `StepDots` |
| 6 | **Comparação** | é melhor mesmo? quanto? | `CompareBar`, `Focus` |
| 7 | **Veredito** | qual é o número que fica? | `Metric`, `Check` |
| 8 | **Limite** (opcional) | quando não usar? | `Brace` com faixa, `Connector` bloqueado |
| 9 | **O que você leva** (opcional) | o que muda para o leitor? | `Window` "você" com estado vazio |

Não é preciso usar todas. Uma explicação curta pode ser 2 → 4 → 6 → 7.

## Regras de continuidade

- **Mesmos atores, mesmo lugar.** Se o coordenador estava no topo na cena 4, continua no topo na 5. Mudar de posição sugere mudança de papel.
- **Uma diferença por vez.** Entre duas cenas, mude um só elemento: um ator a mais, uma barra mais longa, um fio cortado. O olho encontra a diferença sozinho.
- **O que saiu de foco recua.** O elemento da cena anterior que não importa mais fica com `opacity-dim`; não o apague de uma vez.
- **A cor herda o papel.** Se `danger` marcou o gargalo na cena 3, ele marca o mesmo gargalo na cena 6.
- **O veredito repete a forma da pergunta.** Se a cena 3 mostrou tempo num cronômetro, o veredito fala em tempo ("≈2x", "~1 h").

## Aula de classificação (quando a resposta é "onde mora cada coisa")

Arco usado em **O que é um exame**: o problema (onde mora?) → o critério (a régua) → o que entra no nome → o que não entra → quem cumpre → a regra (`Flow`) → a prova real (`Bins` com todos os casos) → o registro (`Sheet`) → a tela.

- A cena 1 mostra o objeto final com as vagas vazias (`.dm-slot`); a última mostra as vagas preenchidas. O leitor sabe para onde está indo.
- A regra vem só depois que cada gaveta já apareceu sozinha numa cena.
- A prova real usa os mesmos casos das cenas anteriores; caso novo ali parece truque.

## Com e sem voz

- **Com narração:** a cena pode ter só formas e nenhum rótulo além dos atores; a voz dá o resto. Cada cena dura o tempo de uma frase falada.
- **Sem narração (HTML, board):** acrescente no máximo um `caption` de contexto por cena (por exemplo, o cabeçalho de coluna "tempo total") e garanta o veredito em `Metric`. A sequência continua levando o leitor até o fim.
- **Em página HTML rolável:** cada cena ocupa uma tela; `StepDots` no topo diz em que passo o leitor está; a cena seguinte entra quando a anterior sai da vista.

## Exemplo de esqueleto (qualquer assunto)

1. `Node` "você" + `Window` com uma lista de 4 itens-fantasma, todos `aguardando`.
2. A mesma janela; os itens mudam para `construindo` um de cada vez, com uma `Timeline` embaixo.
3. `Focus`: as duas formas de fazer lado a lado; a zona de risco cobre o trecho lento.
4. `Metric` "≈2x" com `caption` "mais rápido".
5. `Window` "você" com `Check` grande e a `note` "nada a lembrar".
