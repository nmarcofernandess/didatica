# Dial

Mostrador: uma volta de relógio que mostra duração ou quanto de um ciclo já passou.

**Quando usar:** para "quanto tempo leva" ou "quanto já foi feito" quando o tempo é circular (um ciclo, uma hora, um sprint). Combine com uma janela de tarefas ao lado.

**O que você fornece:** SVG com `.dm-dial-track` (anel completo), `.dm-dial-arc` (trecho decorrido, por `stroke-dasharray`), `.dm-dial-tick` (12 marcas, as 4 principais mais longas), pontos `.dm-dial-dot--b` (agora) e `--ok` (marco atingido); um `Node --stack` no centro; o rótulo do ciclo ("~1 h") acima em `muted`.

**Faça:** o arco na cor do ator que está trabalhando.
**Evite:** números no mostrador; ponteiros.
