---
name: didatica
description: Monta páginas didáticas no formato Didática Minimalista a partir de um JSON conferido por script, com as abas Aula, Na tela, Na mesa, Dúvidas, Leis e Roadmap e, no modo Arquitetura que te pariu, Motor e Campo de batalha. Antes de escrever, devolve a proposta de abas para a pessoa aprovar. A casca é o DS do plugin; o que representa o produto usa os componentes reais do DS do DietFlow. Use quando pedirem uma aula, uma investigação ou preocupação para pôr na mesa, dúvidas ou decisões para escolher, leis, roadmap, o protótipo idealizado de uma tela ou a arquitetura de um motor genérico testada contra os módulos, em HTML, artifact ou board; e quando um agente precisar levar a alguém uma decisão que já foi escrita longa demais.
---

# Didática Minimalista

A página não se escreve: se preenche. Você escreve um JSON com campos curtos; o script confere cada campo e monta a página. Por isso ela sai igual, curta e no mesmo design, qualquer que seja o assunto.

A casca (abas, abertura, blocos, Motor, Campo, Na mesa, Dúvidas, Leis, Roadmap) é o DS Didática Minimalista deste plugin. O miolo, tudo o que representa o produto, é o DS do DietFlow: a figura `dietflow` e o protótipo de Na tela usam os componentes reais dele.

`<plugin>` é a raiz deste plugin: `$CLAUDE_PLUGIN_ROOT` no Claude Code, ou a pasta dois níveis acima deste SKILL.md.

## 1. Bootstrap: devolva a proposta antes de escrever

Leia as fontes até saber o que está decidido, o que está aberto e o que a pessoa precisa ver. **Confira se cada fonte ainda vale**: procure "superado", "substituído" e a decisão mais recente sobre o mesmo assunto, e fique com a data mais nova. A página mostra só o vigente.

Depois devolva à pessoa, no chat, a proposta neste formato, e pare até ela responder:

```text
Proposta de página didática
Assunto: <título, até 6 palavras>. <A pergunta que a página responde.>
Modo: padrão | Arquitetura que te pariu. <Por quê, em uma linha.>
Abas:
- <Aba>: <o que ela mostra, em uma linha> (fonte: <arquivo, decisão ou fala>)
Fora:
- <Aba>: <por que não entra>
Lacunas: <o que as fontes não respondem e quem responde, ou "nenhuma">
Comando: node <plugin>/scripts/didatica.mjs novo <assunto>.json --abas <abas>
```

- Uma linha por aba proposta, na ordem da página: Aula, Motor, Campo de batalha, Na tela, Na mesa, Dúvidas, Leis, Roadmap.
- Só proponha a aba que tem conteúdo nas fontes. Dúvidas só com escolha realmente aberta: pediram para escolher e nada está aberto, diga isso em Fora, com a fonte que fechou. A pergunta que a pessoa fez e que não é escolha (investigação, preocupação, conceito) é Na mesa, não Dúvida.
- **O assunto já tem página?** Procure o JSON dele antes de propor. Conteúdo novo do mesmo assunto entra nesse documento, como mais um item ou bloco; a proposta diz quais abas ganham o quê. Não abra outro HTML para o mesmo assunto.
- O modo Arquitetura que te pariu entra quando a intenção é um mecanismo genérico, que serve a vários consumidores. Não entra por padrão.
- Se o pedido já disse as abas e o modo, a proposta vira uma linha de confirmação e você segue.
- A pessoa pode trocar abas, modo ou fontes. Siga com o que ela aprovou.

## 2. O caminho depois da aprovação

1. **Comece pelo molde**, com as abas aprovadas: `node <plugin>/scripts/didatica.mjs novo <assunto>.json --abas aula,leis`. O molde (`references/molde.json`) tem todas as formas, com um texto em cada campo que diz o que vai ali.
2. **Escreva cada aba pelo playbook dela**, trocando cada texto do molde pelo conteúdo das fontes:

   | Aba | Playbook | O que mostra |
   |---|---|---|
   | Aula | [aula](playbooks/aula.md) | o mínimo para entender, um bloco por ideia |
   | Motor | [motor](playbooks/motor.md) | o mecanismo genérico em camadas e os estados que ele trata |
   | Campo de batalha | [campo](playbooks/campo.md) | os casos reais que atacam o motor |
   | Na tela | [na-tela](playbooks/na-tela.md) | só a tela idealizada, com o DS do DietFlow, que a pessoa usa como protótipo |
   | Na mesa | [na-mesa](playbooks/na-mesa.md) | a pergunta que a pessoa fez e não é escolha: a resposta em uma linha e a evidência |
   | Dúvidas | [duvidas](playbooks/duvidas.md) | só a escolha aberta que o código espera, uma pergunta por card |
   | Leis | [leis](playbooks/leis.md) | o que já foi decidido, com data e fonte |
   | Roadmap | [roadmap](playbooks/roadmap.md) | as etapas, o que cada uma entrega, quando está pronta, as atualizações e as fontes |

   Os campos comuns (figuras, evidência, texto) estão em `references/contrato.md`. Num documento que já existe, edite por trecho (o item novo, o campo que mudou), nunca reescrevendo o arquivo inteiro: outra pessoa pode estar no mesmo documento.
3. **Confira**: `node <plugin>/scripts/didatica.mjs check <assunto>.json`. Repita até sair "ok". Um limite estourado se resolve cortando, nunca mudando de campo. O check aponta todo texto que ainda é do molde.
4. **Monte**: `node <plugin>/scripts/didatica.mjs build <assunto>.json`. Sai um HTML único, com os DS e os prints embutidos (o do DietFlow só quando o documento o usa).
5. **Olhe antes de entregar.** Abra o HTML no navegador (por um servidor local quando `file://` for recusado) e veja cada aba, no claro e no escuro: as figuras cabem, os componentes do DietFlow montaram (sem "O protótipo não montou"), nada se repete entre blocos. Se não puder abrir, diga na entrega que não viu a página.
6. **Entregue**: publique o HTML como artifact e diga em uma linha o que a pessoa vai decidir, ou que não há decisão aberta.

## O modo Arquitetura que te pariu

É o manifesto contra hardcode e string safada: o mecanismo se desenha sem saber se vai servir a uma clínica, a um supermercado ou a um laboratório, e os módulos entram como campo de batalha para derrubar o ego da arquitetura até ela virar o rio que serve a todos. O modo acrescenta duas abas, sempre juntas, e não tira nenhuma das outras:

| Aba | Mostra | Nomes de módulo |
|---|---|---|
| Motor | o genérico: camadas, o que cada uma decide, os estados e a garantia de cada um, desenhado com a casca | só como exemplo, como no grafo de testes, em que `anamnese.export` exemplifica um teste focal |
| Campo de batalha | cada caso real de um módulo, o gatilho, o resultado, o estado do motor que o trata e a prova | são o assunto da cena |
| Na tela | o motor aplicado num módulo: a tela idealizada daquele módulo, com o DS do DietFlow, sem texto, que a pessoa usa | são a tela |

Na tela continua uma aba só. O Motor nunca vira uma segunda Na tela: o que é tela de módulo vai para Na tela, e o que é caso vai para o Campo.

## Como reduzir um material grande

O material de uma decisão costuma vir como dossiê: base, histórico, matriz de causas, tabelas de arquivos, premissas testadas, proposta, perguntas. A página carrega o que a pessoa precisa para entender e decidir:

| No dossiê | Na página |
|---|---|
| A base que explica o assunto | 3 a 7 blocos na Aula (o check aceita até 12) |
| A tela de hoje | um print numa figura da Aula ou na cena do Campo |
| O mecanismo genérico | as camadas e os estados do Motor |
| Os casos de módulo que testam o mecanismo | uma cena por caso no Campo de batalha |
| A tela como vai ficar | o protótipo de Na tela, na versão recomendada ou decidida; a explicação dela vai para a Aula |
| A investigação, a preocupação ou o conceito que a pessoa perguntou | um item na Na mesa: a resposta em uma linha e a evidência |
| As perguntas em aberto | um item por pergunta nas Dúvidas, com o caso real |
| Decisões já fechadas | uma linha cada nas Leis |
| O que muda depois | as etapas do Roadmap |
| Matrizes, listas de arquivos, contagens, histórico | ficam na spec; a página não repete |

Se uma pergunta precisa de mais de 170 palavras para ser entendida, o que sobra é Aula. Se a Aula precisa de mais de 12 blocos, o assunto é grande demais para uma página: divida em duas.

## O que nunca fazer

- Escrever HTML, CSS ou JS para a página, ou editar o HTML gerado. Isso inclui casca própria em volta dela: abas, iframe, botão de tema, página que junta duas páginas, protótipo montado fora de Na tela. Se uma aba não comporta o que o assunto pede, pare e diga a lacuna na entrega; ela é do plugin, não se resolve por fora.
- Rodar `novo` antes de a pessoa aprovar a proposta, quando o pedido não disse as abas.
- Desenhar o produto à mão ou com peças didáticas. O que é do produto é figura `dietflow`; a tela de hoje é `print`; `pecas`, `tabela` e `passos` são notação para o que não é tela.
- Pôr os blocos em grade ou em caixas por obrigação: a abertura e o fecho são texto, e cada bloco tem só as regiões que a ideia pede.
- Usar `className` ou `style` no DS do DietFlow. O que ele não tem é lacuna do DS, para levar a quem cuida dele.
- Mudar os limites do script para caber.
- Perguntar na Dúvida o que uma lei, decreto ou doc já responde: isso é Lei.
- Forçar uma investigação a virar decisão para caber nas Dúvidas: ela é Na mesa.
- Pôr figuras, opções ou células lado a lado por padrão. A página é uma coluna; antes e depois lado a lado só quando a pessoa pedir (`lado: true`).
- Abrir um segundo HTML para um assunto que já tem documento.
- Pintar de verde o que só foi lido: a evidência diz quanto cada afirmação foi provada.
- Usar nome interno como rótulo ou título. O card usa o nome que a pessoa vê na tela ou diz na conversa; "Edição B", "gap", "FOC-E1" e nomes de função ficam na spec.
- Simular com rótulo e subtítulo o que o plugin já tem: "Campo de batalha" como rótulo de card no lugar da aba Campo, SHA no subtítulo no lugar da `evidencia`. Confira a versão do plugin antes de começar; a que você tem pode ser antiga.
