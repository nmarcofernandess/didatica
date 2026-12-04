# didatica

Páginas didáticas no formato Didática Minimalista: o agente escreve um JSON com campos curtos, o script confere cada limite e monta a página. Ninguém escreve HTML.

A casca (abas, abertura, blocos, Motor, Campo, Dúvidas, Leis, Roadmap) é o DS Didática Minimalista deste plugin. O miolo, tudo o que representa o produto, é o DS do DietFlow: a figura `dietflow` e o protótipo de Na tela montam os componentes reais dele.

- `skills/didatica/SKILL.md`: a porta. O bootstrap devolve a proposta de abas para a pessoa aprovar antes de qualquer arquivo; depois vêm o caminho, o modo Arquitetura que te pariu e como reduzir um material grande.
- `skills/didatica/playbooks/`: um playbook por aba, completo, com os campos, os limites e como escrever: `aula`, `motor`, `campo`, `na-tela`, `duvidas`, `leis`, `roadmap`.
- `references/contrato.md`: o que é comum às abas: o documento, a evidência, as figuras e o texto.
- `references/molde.json`: o ponto de partida, com todas as abas e todas as formas e um texto em cada campo que diz o que vai ali. É também o teste do plugin: ele tem de passar no check e montar.
- `references/exemplos/dia-do-registro/`: um caso real preenchido, tirado da lei `dia-do-registro` do DietFlow (Aula, Na tela e Leis).
- `scripts/didatica.mjs`: `novo --abas` copia do molde só as abas aprovadas; `check` confere o JSON e recusa texto do molde que sobrou; `build` monta um HTML único, com o DS e os prints embutidos. Node, sem dependências.
- `ds/`: a fonte do DS Didática Minimalista. `project/` espelha a vitrine do DS no Claude Design; `src/` tem o código de montagem da página; `tools/bundle.py` junta tudo em `dist/didatica.css` e `dist/didatica.js`.
- `ds/dietflow/`: o miolo, gerado por `ds/tools/dietflow.py` a partir do DS do DietFlow (https://claude.ai/artifact/T9rFqZfSNdxXtk9iHNVhrm). `componentes.json` são os nomes válidos, `index.d.ts` as props, `FONTE.md` a origem de cada peça.

## Mudar o DS

1. Edite `ds/project/components/bundle.css`, `ds/src/*.js` ou `ds/project/tokens.json`.
2. `python3 ds/tools/bundle.py` regera `dist/`.
3. Monte o molde (`node scripts/didatica.mjs build references/molde.json -o /tmp/molde.html`), que tem todas as abas e formas, e o exemplo (`build references/exemplos/dia-do-registro/dia-do-registro.json`). Confira os dois nos dois temas e a 390 px.
4. Publique os arquivos mudados de `ds/project/` na vitrine.

## Atualizar o DS do DietFlow

Quando o DS do DietFlow mudar, traga a versão nova para uma pasta com `components/bundle.js`, `components/bundle.css`, `components/index.d.ts` e `tokens.json` e rode:

```sh
python3 ds/tools/dietflow.py --ds <pasta> --react <dc-runtime.js do Claude Design> --fontes <pasta com inter-latin-wght-normal.woff2 e fira-code-latin-wght-normal.woff2>
```

O `FONTE.md` gerado registra a origem e o md5 de cada peça. Depois monte o molde e o exemplo e confira.

## Publicar

A fonte é esta pasta. O repositório público `nmarcofernandess/didatica` (marketplace do Claude Code e do Codex) recebe uma cópia dos arquivos versionados daqui: depois do commit, rode `scripts/sincronizar.sh` naquele repositório, confira, faça commit, tag `vX.Y.Z` e push. Mantenha a mesma versão em `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json` e nos dois marketplaces de lá.
