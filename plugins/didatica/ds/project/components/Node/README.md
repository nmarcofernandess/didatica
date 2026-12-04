# Node

Nó: uma entidade com nome (pessoa, agente, serviço, fila) que pode ser ligada a outras por fios.

**Quando usar:** em diagramas de relação (`Connector`), no centro de um `Dial` ou como legenda de um ator.

**O que você fornece:** um `Glyph` (ou `.dm-person`) e o nome em 1–2 palavras. Opcionalmente um `Check` no fim para o estado.
- `.dm-node` padrão (16px), `.dm-node--lg` para o nó principal (22px), `.dm-node--stack` para glifo grande em cima, nome e um estado (`dm-dot` + `caption`).

**Faça:** mantenha o mesmo nó no mesmo lugar entre cenas.
**Evite:** descrições dentro do nó; se precisa explicar, abra uma `Window`.
