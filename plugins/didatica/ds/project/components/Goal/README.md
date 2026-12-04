# Goal

Uma etapa do Roadmap como goal que abre e fecha: fechada, diz o que entrega e quando mexeu por último; aberta, traz quando está pronta, de quem depende, a prova, o fio de atualizações e as fontes.

**Quando usar:** na aba Roadmap, uma etapa por entrega verificável. As etapas se agrupam pelo estado (Agora, Próximas, Depois) e as feitas ficam recolhidas no fim; a barra do topo conta as feitas.

**O que você fornece:** `roadmap` com `titulo`, `descricao`, `repo` opcional (a pasta do repositório onde os caminhos das fontes começam) e `etapas[]` com `id`, `titulo`, `estado`, `entrega`, `pronto`, `depende` opcional (ids de outras etapas, que viram links), `evidencia` e `ref` opcionais, `atualizacoes` opcionais (`data` e `texto`, a mais nova primeiro) e `fontes` opcionais (`rotulo` e `link`: endereço https ou caminho no repositório).

**Evite:** dizer quem executa; estado ou prova como chip; inventar atualização ou fonte que não existe.
