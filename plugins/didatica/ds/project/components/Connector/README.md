# Connector

Fios de conexão: quem fala com quem, quem delega para quem e qual caminho foi cortado.

**Quando usar:** em diagramas de estrutura: um coordenador e seus agentes, entradas que convergem numa sessão, um caminho que deixou de existir.

**O que você fornece:** `.dm-diagram` com altura fixa; dentro, um SVG com `viewBox="0 0 100 H"` e `preserveAspectRatio="none"` (x em % da largura, y em px) e os `Node` com `.dm-at`, posicionados por `left` em % e `top` em px. O desenho acompanha a largura sem distorcer o traço (`vector-effect: non-scaling-stroke`). No celular, esconda o texto dos nós secundários com `.dm-hide-sm`.
- `.dm-wire` (neutro, `stroke-wire`), `.dm-wire--a` (fluxo do ator A), `.dm-wire--flow` (fluxo com seta, `danger`; ponta em `.dm-arrowhead`), `.dm-wire--blocked` (tracejado). 
- Caminho bloqueado: fio tracejado + `Check --blocked` no meio, com fundo `background`.
- Use curvas bezier (`C`) que saem verticais dos nós; leque de 1 → N sai do mesmo ponto.

**Faça:** fios finos e discretos; quem chama atenção é o estado do nó.
**Evite:** fios cruzados; setas em todos os fios (só no fluxo que é o assunto).
