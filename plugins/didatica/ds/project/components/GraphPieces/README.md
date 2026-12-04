# GraphPieces

As peças do grafo de testes: focal, core, gate, artefato e seção do proof. Forma é o tipo, cor é o domínio, nome é o lugar.

**Quando usar:** para desenhar o caminho de um teste até a prova.

**O que você fornece:** cada peça dentro de `.dm-g` com `--tone` (a cor do domínio, definida pelo consumidor):
- `.dm-g-focal` (`<b>dono</b>.<i>função</i>`): o teste com dono.
- `.dm-g-core`: placa contínua do núcleo de um módulo.
- `.dm-g-gate` com `__tab` (▶): reúne e executa os focais de um domínio.
- `.dm-g-artifact` (`__ball` + `__t`): o que a execução deixa (pdf, print, registro).
- `.dm-g-section`: casa › parte do proof.
- `.dm-g-wire`: fio com seta, só na direção da cadeia.
- `.dm-facts`: a gaveta de fatos de uma peça.

**Faça:** gate → artefato → seção.
**Evite:** fio de gate direto para proof; módulo como eixo.
