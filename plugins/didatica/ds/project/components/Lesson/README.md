# Lesson

Aula rolável: uma pergunta por cena, a figura, uma frase de conclusão. O progresso fica fixo no topo.

**Quando usar:** em página HTML de estudo, sem narração, com 5 a 12 perguntas encadeadas.

**O que você fornece:**
- O palco da página é `.dm-stage`; dentro, `.dm-progress` (fixo no topo) com `.dm-steps` de links `a` (`.on` na cena atual, `.seen` nas anteriores) e o nome da cena atual em `.dm-q__n`.
- `.dm-lesson` empilha as cenas. Cada cena é `section.dm-q`: `.dm-q__n` ("3 / 12"), `h2.dm-q__title` (a pergunta), a figura com as peças e `p.dm-q__take` (a conclusão).
- Fontes, limites e evidências vão juntos numa última seção, não embaixo de cada figura.

**Faça:** a pergunta como título; a conclusão em uma ou duas frases curtas; a figura responde sozinha.
**Evite:** subtítulo que repete a conclusão, legenda de figura ("Fig. 3 —"), citação em destaque que repete a resposta.
