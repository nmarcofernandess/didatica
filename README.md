# Didática Minimalista

Plugin para Claude Code e Codex que monta páginas didáticas a partir de um JSON conferido por script. A página tem as abas Aula, Na tela, Dúvidas, Leis e Roadmap. O agente não escreve HTML: preenche campos curtos, o script confere cada limite e monta um HTML único, que abre em qualquer navegador, no claro e no escuro.

- **Aula:** o mínimo para entender. Abre em texto (onde estamos, a pergunta, o que se leva), segue com um bloco por ideia, cada um só com as regiões que pede, e fecha respondendo as perguntas do começo.
- **Na tela:** o protótipo idealizado da tela, na versão recomendada ou decidida, com os fatos ligados às Leis.
- **Dúvidas:** uma pergunta por card, com o caso real, as opções no mesmo caso e a recomendada. A pessoa escolhe, comenta e copia o resumo para o chat.
- **Leis** e **Roadmap:** o que já foi decidido e o que falta fazer.

A casca é o DS Didática Minimalista. O que representa o produto é montado com os componentes reais do DS do DietFlow: a figura `dietflow` e o protótipo de Na tela. Para outros assuntos, use as figuras didáticas: peças, passos, tabela, antes e depois, e print.

## Instalar

Claude Code:

```sh
claude plugin marketplace add nmarcofernandess/didatica
claude plugin install didatica@didatica
```

No Claude Code 2.1.275 ou mais novo também funciona em um passo: `/plugin install didatica --marketplace nmarcofernandess/didatica`.

Codex:

```sh
codex plugin marketplace add nmarcofernandess/didatica
codex plugin add didatica@didatica
```

## Usar

Peça ao agente uma aula, uma página de decisões ou o protótipo de uma tela nesse formato. A skill `didatica` conduz o caminho; por baixo, são três comandos (Node 18 ou mais novo, sem dependências):

```sh
node plugins/didatica/scripts/didatica.mjs novo assunto.json    # começa do molde, com todas as abas e formas
node plugins/didatica/scripts/didatica.mjs check assunto.json   # confere cada limite e aponta o texto do molde que sobrou
node plugins/didatica/scripts/didatica.mjs build assunto.json   # monta assunto.html
```

## O que tem aqui

| Caminho | O que é |
|---|---|
| `plugins/didatica/skills/` | `didatica` (o caminho e como reduzir um material grande), `aula`, `na-tela`, `decidir`, `leis-e-roadmap` |
| `plugins/didatica/references/contrato.md` | os campos e os limites |
| `plugins/didatica/references/molde.json` | o ponto de partida: todas as abas e formas, com um texto em cada campo dizendo o que vai ali |
| `plugins/didatica/references/exemplos/dia-do-registro/` | um caso real preenchido, com a página montada |
| `plugins/didatica/scripts/didatica.mjs` | `novo`, `check`, `build` e `icones` |
| `plugins/didatica/ds/` | o DS Didática Minimalista (`dist/` é o que a página usa) e o DS do DietFlow em `ds/dietflow/` |

## Terceiros

`plugins/didatica/ds/dietflow/` inclui React 18 e ReactDOM 18 (MIT), as fontes Inter e Fira Code (SIL Open Font License) e os componentes do DS do DietFlow, que montam as figuras do produto. A origem de cada peça está em `ds/dietflow/FONTE.md`.

## Manutenção

O plugin é mantido em outro repositório e copiado para cá por `scripts/sincronizar.sh`. A versão fica igual nos dois manifestos do plugin e nos dois marketplaces (`.claude-plugin/marketplace.json` e `.agents/plugins/marketplace.json`).

Licença MIT.
