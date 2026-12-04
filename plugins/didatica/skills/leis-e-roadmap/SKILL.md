---
name: leis-e-roadmap
description: Escreve as abas Leis (o que já foi decidido, com data e fonte) e Roadmap (as etapas, quem faz, estado, entrega e quando está pronto) de uma página Didática Minimalista. Use quando pedirem leis, decisões registradas, roadmap ou próximos passos nesse formato.
---

# Leis e Roadmap

Leia antes a skill `didatica` e as seções Leis e Roadmap de `references/contrato.md`.

## Leis

- Uma lei é uma decisão fechada, dita como regra em uma frase: "O dia do registro nasce hoje no fuso da clínica e só a ação humana de data o move."
- A data é a do dia em que foi decidida, no fuso de Brasília, tirada da fonte (nunca de cabeça). Se a decisão não traz data própria, use a do documento que a registrou: o cabeçalho dele ou `git log -1 --format=%cs -- <arquivo>`. Sem nenhuma data verificável, a lei fica de fora.
- A fonte diz de onde veio: a decisão, a fala, o decreto.
- O que está na Lei não volta como Dúvida.
- As leis ficam numeradas na ordem em que aparecem; os fatos de Na tela citam a lei pelo número (`"lei": 1`).

## Roadmap

- Uma etapa por entrega que destrava a próxima. Até 12.
- `quem` é quem faz: uma pessoa, um agente ou "Executor" quando ainda não está atribuído. Não invente responsável.
- `estado`: `feito`, `agora` (no máximo uma ou duas), `proximo`, `depois`.
- `pronto` é verificável: "Causa nova sem tipo não compila", e não "tudo funcionando".

## Exemplo

`references/exemplos/dia-do-registro/dia-do-registro.json`, campo `leis`: uma lei, com a data do commit que a registrou em `.context/leis.yaml` (`git log -1 --format=%cs`). A forma do Roadmap, com uma etapa em cada estado, está no campo `roadmap` de `references/molde.json`.
