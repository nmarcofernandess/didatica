# Leis: o que já foi decidido

Uma lei é uma decisão fechada, dita como regra em uma frase, com a data e de onde veio. As leis ficam numeradas na ordem em que aparecem; os fatos de Na tela citam a lei pelo número.

## Campos

`[{data, lei, fonte}]`, 1 a 30.

| Campo | Limite |
|---|---|
| `data` | `dd/mm/aaaa`: o dia em que foi decidida, no fuso de Brasília |
| `lei` | até 20 palavras: a regra |
| `fonte` | até 16 palavras: a decisão, a fala ou o decreto de onde veio |

## Como escrever

- A regra cabe numa frase: "O dia do registro nasce hoje no fuso da clínica e só a ação humana de data o move."
- A data sai da fonte, nunca de cabeça. Se a decisão não traz data própria, use a do documento que a registrou: o cabeçalho dele ou `git log -1 --format=%cs -- <arquivo>`. Sem nenhuma data verificável, a lei fica de fora.
- Decisão superada não entra; a lei é a vigente.
- O que está na Lei não volta como Dúvida.

## Exemplo

O campo `leis` do molde. Um caso real está em `references/exemplos/dia-do-registro/dia-do-registro.json`: uma lei, com a data do commit que a registrou.
