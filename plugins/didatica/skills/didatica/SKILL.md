---
name: didatica
description: Monta páginas didáticas no formato Didática Minimalista a partir de um JSON conferido por script, com as abas Aula, Na tela, Dúvidas, Leis e Roadmap; a casca é o DS do plugin e tudo o que representa o produto usa os componentes reais do DS do DietFlow. Use quando pedirem dúvidas ou decisões para escolher (opção recomendada, comentário e resumo para copiar), uma aula, leis, roadmap ou o protótipo idealizado de uma tela, em HTML, artifact ou board; e quando um agente precisar levar a alguém uma decisão que já foi escrita longa demais.
---

# Didática Minimalista

A página não se escreve: se preenche. Você escreve um JSON com campos curtos; o script confere cada campo e monta a página. Por isso a página sai igual, curta e no mesmo design, qualquer que seja o assunto.

A casca (abas, abertura, blocos, Dúvidas, Leis, Roadmap) é o DS Didática Minimalista deste plugin. O miolo, tudo o que representa o produto, é o DS do DietFlow: a figura `dietflow` e o protótipo de Na tela usam os componentes reais dele.

## O caminho

1. **Junte o material.** Fontes, código, decisões, prints. Leia até saber o que está decidido, o que está aberto e o que a pessoa precisa ver para decidir.
   **Confira se cada fonte ainda vale** antes de usar: procure "superado", "substituído" e a decisão mais recente sobre o mesmo assunto, e fique com a data mais nova. A página mostra só o vigente. O que foi superado entra no máximo como uma frase em `onde`, quando a pessoa precisa saber que mudou.
2. **Separe por aba**, antes de escrever uma linha:
   - o que a pessoa precisa entender → **Aula** (skill `aula`);
   - como a tela fica na versão recomendada ou decidida → **Na tela** (skill `na-tela`): o protótipo idealizado, com o DS do DietFlow;
   - só o que ainda está aberto → **Dúvidas** (skill `decidir`);
   - o que já foi decidido → **Leis**; o que falta fazer → **Roadmap** (skill `leis-e-roadmap`).
   Use só as abas que o assunto pede. Pediram para escolher e nada está aberto: não invente Dúvida. Monte o que existe e diga na entrega que não há escolha aberta, com a fonte que fechou.
3. **Comece pelo molde**: `node <plugin>/scripts/didatica.mjs novo <assunto>.json` copia `references/molde.json`, que tem todas as abas e todas as formas. Tire as abas e os blocos que o assunto não pede e troque cada texto seguindo `references/contrato.md`. O check aponta cada texto do molde que ainda sobrou. Um caso real preenchido está em `references/exemplos/dia-do-registro/`; o conteúdo vem só das suas fontes.
4. **Confira**: `node <plugin>/scripts/didatica.mjs check doc.json`. Repita até sair "ok". Um limite estourado se resolve cortando, nunca mudando de campo.
5. **Monte**: `node <plugin>/scripts/didatica.mjs build doc.json`. Sai um HTML único, com os dois DS e os prints embutidos (o do DietFlow só quando o documento o usa).
6. **Olhe antes de entregar.** Abra o HTML no navegador (por um servidor local quando `file://` for recusado) e veja cada aba, no claro e no escuro: as figuras cabem, os componentes do DietFlow montaram (sem "O protótipo não montou"), nada se repete entre blocos. Se não puder abrir, diga na entrega que não viu a página.
7. **Entregue**: publique o HTML como artifact e diga em uma linha o que a pessoa vai decidir, ou que não há decisão aberta.

`<plugin>` é a raiz deste plugin: `$CLAUDE_PLUGIN_ROOT` no Claude Code, ou a pasta dois níveis acima deste SKILL.md.

## Como reduzir um material grande

O material de uma decisão costuma vir como dossiê: base, histórico, matriz de causas, tabelas de arquivos, premissas testadas, proposta, perguntas. A página não carrega o dossiê. Ela carrega o que a pessoa precisa para decidir:

| No dossiê | Na página |
|---|---|
| A base que explica o assunto | 3 a 7 blocos na Aula, um conceito por bloco, cada um só com as regiões que pede (o check aceita até 12) |
| A tela de hoje | um print numa figura da Aula, quando ajuda a entender |
| A tela como vai ficar | o protótipo de Na tela, na versão recomendada ou decidida, com o DS do DietFlow |
| As perguntas em aberto | um item por pergunta nas Dúvidas, com o caso real |
| Decisões já fechadas | uma linha cada nas Leis |
| O que muda depois | as etapas do Roadmap |
| Matrizes, listas de arquivos, contagens, histórico | ficam na spec. A página não repete |

Se uma pergunta precisa de mais de 170 palavras para ser entendida, o que sobra é Aula. Se a Aula precisa de mais de 12 cards, o assunto é grande demais para uma página: divida em duas.

## O que nunca fazer

- Escrever HTML, CSS ou JS para a página, ou editar o HTML gerado.
- Desenhar o produto à mão ou com peças didáticas. O que é do produto é figura `dietflow` (componentes reais do DS do DietFlow); a tela de hoje é `print`; `pecas`, `tabela` e `passos` são notação para o que não é tela.
- Pôr os blocos em grade ou em caixas por obrigação: a abertura e o fecho são texto, e cada bloco tem só as regiões que a ideia pede.
- Usar `className` ou `style` no DS do DietFlow. O que ele não tem é lacuna do DS, para levar a quem cuida dele.
- Mudar os limites do script para caber.
- Perguntar na Dúvida o que uma lei, decreto ou doc já responde: isso é Lei.
- Usar nome interno como rótulo ou título. O card usa o nome que a pessoa vê na tela ou diz na conversa; "Edição B", "gap", "FOC-E1" e nomes de função ficam na spec.
