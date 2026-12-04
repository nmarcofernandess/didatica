Um sistema para explicar qualquer assunto com quase nenhum texto. Cada tela é uma **cena**: um palco, um sujeito em foco e o mínimo de palavras para que alguém, mesmo sem narração, entenda o que mudou desde a cena anterior. Serve para boards, HTMLs de estudo, slides e explicações em vídeo. A base visual é o **tema padrão do HeroUI v3**, com tema claro e escuro, e todas as peças se adaptam do celular ao desktop.

## A ideia em uma frase

> A forma explica, a cor dá significado, a palavra só dá nome.

Se uma cena precisa de uma frase para ser entendida, o desenho está errado. Antes de acrescentar texto, troque de comparação, de cor ou de cena.

## Princípios didáticos

1. **Uma ideia por cena.** Cada cena responde a uma pergunta só ("quem faz o quê?", "quanto custa?", "qual é mais rápido?"). Se surgir uma segunda pergunta, ela vira a próxima cena.
2. **Texto-fantasma no lugar de texto.** Conteúdo que não precisa ser lido vira barra cinza (`Skeleton`). O leitor entende "isto é uma tarefa, uma mensagem, um arquivo" sem gastar atenção lendo.
3. **Nomeie só o que importa.** Rótulos têm 1 a 3 palavras, em minúsculas: `você`, `coordenador`, `em equipe`. Nome próprio e sigla mantêm a grafia original.
4. **Mostre a diferença, não a descrição.** Duas linhas lado a lado (antes/depois, sozinho/em equipe) explicam melhor que um parágrafo. Use `CompareBar`, `Focus` e `Timeline`.
5. **Termine num veredito.** A comparação acaba num número grande (`Metric`: "≈2x", "3–5", "~1 h") ou num estado (`Check`, `StatusPill`). É o que fica na memória.
6. **O contexto recua, não some.** O que já foi explicado continua na tela com `opacity-dim` (e desfoque leve). O leitor sabe onde está sem precisar rever tudo.
7. **Revele em ordem.** Uma cena se monta em camadas: palco → atores → relação → estado → veredito. Em HTML, cada camada pode entrar com um passo do leitor (clique, rolagem); em board estático, a ordem de leitura é da esquerda para a direita, de cima para baixo.

A seção **Roteiro didático** mostra como encadear cenas numa explicação inteira.

## Conteúdo e voz

- Português do Brasil, minúsculas, sem ponto final em rótulo. Exemplos: `no prazo`, `construindo`, `feito`, `nada a lembrar`, `tarefa mais lenta`.
- Rótulo nomeia papel, não pessoa nem marca: `coordenador`, `agente`, `fila`, `você`.
- Números falam com unidade separada e menor: **26** `min`, **≈2x**, **3–5**. Use `~` para estimativa e `≈` para razão aproximada.
- A única frase permitida é a `note` de um estado vazio ou de um resultado, com no máximo cinco palavras ("nada a lembrar").
- Palavra riscada (`dm-struck`) mostra o que deixou de ser necessário ("~~quem faz o quê~~").
- Sem emoji, sem exclamação, sem adjetivo de venda ("incrível", "revolucionário").

## Base: HeroUI v3

As cores, raios, sombras, espaçamento, escala de texto e breakpoints são os do tema padrão do HeroUI v3 (que roda sobre Tailwind CSS v4), com os mesmos nomes de variável. Quem já usa HeroUI lê este sistema sem tradução, e uma cena pode conviver com componentes HeroUI reais na mesma página.

- **Cores com os nomes do HeroUI:** `background`, `surface`, `surface-secondary`, `surface-tertiary`, `overlay`, `default`, `foreground`, `muted`, `border`, `separator`, `accent`, `success`, `warning`, `danger`, cada uma com seu `-foreground`. Os valores são os oficiais, em `oklch()`.
- **Variantes soft:** `*-soft` é a cor a 15% (a fórmula do HeroUI). `*-soft-foreground` é a cor misturada ao `foreground` (o modo acessível do HeroUI), ajustada para 4,5:1 sobre o próprio soft, `surface` e `background`.
- **Derivadas didáticas:** `track`, `skeleton`, `skeleton-strong` e `line-strong` usam a fórmula de separator do HeroUI (`surface` misturado com `foreground` em 12%, 19%, 38% e no mínimo para 3:1).
- **Extras fora do HeroUI:** só o necessário, no mesmo padrão "cor + foreground + soft": `actor-b` (o segundo ator, com `actor-b-soft`), `merge` (integrado) e `actor-c` (o terceiro papel, alias de `merge`). `focus` é o `accent`, como no HeroUI.
- **Tema:** `data-theme="dark"` ou `data-theme="light"` no `<html>`, exatamente como o HeroUI. O escuro é o padrão das cenas; o claro serve para páginas de estudo e impressão.
- **Anatomia emprestada:**
  - `Window` segue o Card (header / content, `radius-2xl`, `shadow-surface`).
  - `StatusPill` segue o Chip soft.
  - `Check --running` segue o Spinner.
  - O anel de foco é `focus` com 2px de offset.
  - Numa página com React, use os componentes HeroUI de verdade (Button, Tabs, Disclosure) para o que for controle. Numa página ou board sem React, use os **controles** deste sistema (`Button`, `Badge`, `Tabs`, `Choice`, `Field`, `ProgressBar`, `Panel`): são a anatomia do HeroUI v3 (`@heroui/styles`) reescrita em CSS puro, com as mesmas medidas, estados e curvas. As peças de cena continuam sendo a ilustração.

## Controles e features

Peças de interface para páginas e boards interativos sem React. Copiam a anatomia do HeroUI v3: altura, raio, peso de texto, foco, hover e a escala ao pressionar.

- **Controles:**
  - `Button`: primary, secondary, tertiary, ghost, outline, danger; sm, md, lg; só ícone.
  - `Badge`: o Chip do HeroUI. Diz a natureza ou o estado e nunca é clicável.
  - `Tabs`: com marcador opcional, que fica verde quando o item está resolvido.
  - `Choice`: uma opção por vez, e pode ficar vazia (`aria-pressed`, porque rádio não desmarca).
  - `Field` com `TextArea`.
  - `ProgressBar`.
  - `Panel`: o Card do HeroUI, com a ação no cabeçalho.
  - `Bento`.
- **Features**, conjuntos de controles com regra de uso:
  - `ScreenHeader`: título, Badge, descrição e ação.
  - `Decision`: perguntas para uma pessoa decidir, com marcador, opção que desmarca, comentário e Resumo para copiar. Formato obrigatório para qualquer pergunta que um agente faça. Comportamento em `Didatica.decision`, que roda com React ou com um construtor de DOM.
- **Grafo de testes:** `GraphPieces`.
  - Peças: focal, core, gate, artefato, seção do proof e gaveta de fatos.
  - A cor de domínio entra por `--tone` e vem do consumidor.

- **Página didática:** `Concept` (um bloco por ideia, com cabeçalho, figura e rodapé opcionais, ou solto), `Figure` (print, peças, tabela, passos, antes e depois, e a figura `dietflow`), `Motor` (o mecanismo genérico em camadas, com os estados e a garantia de cada um) e `Campo` (os casos reais que atacam o motor, agrupados pela camada), que formam o modo Arquitetura que te pariu, `Tela` (só o protótipo idealizado da versão recomendada ou decidida, sem texto, que a pessoa usa: campos, chaves, abas e seleção respondem), `Mesa` (a pergunta que não é escolha, com a resposta e a evidência), `Laws` (numeradas), `Goal` (a etapa do Roadmap que abre e fecha, com o fio de atualizações e as fontes) e `Page`, que monta tudo de um documento. A evidência (Só leitura, Candidata, Em dev, Publicado) marca quanto cada afirmação foi provada; só Em dev e Publicado ficam verdes. Este DS é a casca; o miolo, tudo o que representa o produto, é o DS do DietFlow, montado com os componentes reais (`ds/dietflow/` no plugin). Ninguém escreve HTML para elas: o plugin `didatica` confere os limites de cada campo e monta.

Regras:
- Uma ação primária por região.
- A ação fica sempre num Button, na região de ação do Panel ou do ScreenHeader.
- Badge nunca finge botão.
- O rótulo do campo fica fora e acima, e é o nome do campo.

## Fonte e consumo

A fonte deste sistema é a pasta `plugins/didatica/ds/` do repositório `devkit` (`project/` espelha os arquivos daqui). Mude lá e publique aqui. Não edite só nesta página, ou as duas divergem.

O plugin `didatica` usa este sistema para montar páginas inteiras a partir de um JSON conferido (veja `Page`). Fora desta vitrine, carregue `dist/didatica.css` (tokens mais componentes; o claro segue o sistema, e `data-theme` força) e `dist/didatica.js` (o `window.Didatica`). O comando `tools/tokens_css.py` gera os dois.

## Fundamentos visuais

### Palco e superfícies

- O fundo de toda cena é `background`. Sobre ele ficam `surface` (janelas, nós, tiles); dentro deles, `surface-secondary` (linhas, chips).
- O sujeito da cena usa `overlay` com `shadow-overlay` (`.dm-window--float`). No tema escuro o HeroUI não usa sombra: o destaque vem do fundo um pouco mais claro e de um contorno interno de 1px.
- Separe superfícies com `border` em `stroke-hairline`. Divisórias internas usam `separator`.
- Uma `Window` com os três pontos (`chrome-close`, `chrome-min`, `chrome-max`) diz "isto é um app ou programa". Sem os pontos, é um conceito ou um painel.

### Cor = significado

A cor nunca é decoração. Cada matiz tem um papel fixo, e um papel nunca troca de cor dentro de uma explicação.

| Token | Significa | Forma que acompanha |
| --- | --- | --- |
| `accent` | o protagonista (a solução, o agente principal) | disco |
| `actor-b` | o coadjuvante (o trabalhador, o processo) e o "agora" no tempo | quadrado arredondado |
| `muted` + `skeleton` | neutro, o jeito antigo, o que não importa | — |
| `success` | feito, aprovado, no prazo | check ou palavra |
| `danger` | custo, gargalo, bloqueio | proibido, cronômetro ou palavra |
| `merge` | integrado, combinado, experimento | ícone de merge |
| `actor-c` | o terceiro papel, quando a aula tem três gavetas (alias de `merge`: use um ou outro na mesma aula) | pílula, gaveta |
| contorno tracejado (`--ghost`) | não existe, não entra, não se escreve | gaveta vazia, chip riscado |
| `warning` | faixa, intervalo, quantidade em destaque | chave (`Brace`) |
| `*-soft-foreground` | categorias de coisas (azul: tela; verde: dados; âmbar: segurança; roxo: teste; coral: erro) | ícone de traço |

- Nunca use só a cor para dizer algo. Todo sinal leva também um ícone ou uma palavra, e cada ator tem uma forma própria (disco × quadrado). Assim a cena funciona para quem não distingue cores.
- Use no máximo três matizes de significado por cena, além do neutro. Mais que isso vira confete.
- Texto em cima de preenchimento usa o `-foreground` da cor (`accent-foreground`, `actor-b-foreground`, `success-foreground`). Texto colorido sobre fundo neutro ou soft usa o `-soft-foreground`, nunca a cor base: `success` e `warning` puros não têm contraste para texto no tema claro.
- **Contraste:** todos os pares de texto atingem 4,5:1 nos dois temas, exceto dois valores originais do HeroUI, mantidos exatos e sinalizados na nota de uso:
  - `muted` fica em 4,2–4,4:1 sobre `surface-secondary` e `background` no tema claro.
  - `accent-foreground` sobre `accent` fica em 3,6:1, então vale só para texto grande.

### Tipografia

Uma família, Geist, com Geist Mono para terminal e comandos, na escala de tamanhos do Tailwind. A hierarquia vem do tamanho e do peso, nunca de cor extra.

| Estilo | Desktop | Celular | Uso |
| --- | --- | --- | --- |
| `display` | `text-6xl` 60/60, 700 | `text-4xl` 36/40 | o veredito; um por cena |
| `metric` | `text-3xl` 30/36, 700 | `text-2xl` 24/32 | valor numa barra |
| `label-lg` | `text-xl` 20/28, 600 | `text-lg` 18/28 | rótulo de linha, título da janela principal |
| `label` | `text-base` 16/24, 600 | igual | nome de nó, título de janela secundária |
| `caption` | `text-sm` 14/20, 500, `muted` | igual | cabeçalho de coluna, unidade, eixo |
| `note` | `text-sm` 14/20, 400, `muted` | igual | a frase curta de um estado |
| `mono` | `text-sm` 14/20 | 13/20 | terminal e caminhos |

### Espaço, forma e linha

- Espaço na escala do HeroUI (`--spacing` = 4px): `space-2` entre linhas-fantasma, `space-3`/`space-4` no padding de nó e tile, `space-6` no padding de janela, `space-4` → `space-8` → `space-12` como margem do palco conforme a largura.
- Raios do HeroUI com `--radius` = 8px:
  - `radius-lg` (8): chips.
  - `radius-xl` (12, o raio de campo do HeroUI): nós, tiles, linhas, barras.
  - `radius-2xl` (16): janelas e grupos.
  - `radius-full`: pílulas, trilhos e discos.
- Linhas: `stroke-hairline` (o `--border-width` do HeroUI) para contornos, `stroke-wire` para fios, `stroke-emphasis` para o que está ativo e para o anel de foco.
- Fio curvo liga entidades; fio tracejado em `danger`, com o ícone de proibido no meio, significa "este caminho não acontece mais".

### Atenção

- **Zona:** um retângulo `danger-soft` atrás do trecho problemático, com um ícone no canto (`Focus`).
- **Destaque de quantidade:** itens em `warning-soft` com contorno `warning-soft-foreground` (`.dm-item--focus`), mais uma chave embaixo com o número (`Brace`).
- **Recuo:** o que está fora de foco recebe `opacity-dim` e desfoque leve; elementos que saem de cena podem inclinar (`dm-tilt-l`, `dm-tilt-r`).
- **Sujeito:** só ele recebe `overlay` + `shadow-overlay`.

### Movimento

O movimento conta a história; não decora. Use as curvas do HeroUI: `ease-out-fluid` (`cubic-bezier(0.32, 0.72, 0, 1)`) para entradas e `ease-out-quart` para barras.

- **Entrada:** fade e subida de 8px, 200–300 ms, em ordem de leitura (palco → atores → fios → estados → veredito).
- **Progresso:** barras crescem da esquerda; o check aparece só quando a barra chega ao fim.
- **Troca:** o elemento que deixa de importar recua para `opacity-dim`, não desaparece.
- **Movimento reduzido:** respeite `prefers-reduced-motion`. Sem animação, mostre o estado final de cada passo.

## Responsividade

Os breakpoints são os do Tailwind v4 usados pelo HeroUI (`breakpoint-sm` 640px, `breakpoint-md` 768px, `breakpoint-lg` 1024px, `breakpoint-xl` 1280px). As peças reagem à largura da **cena** (container query no `.dm-stage`), não só da tela. A mesma cena funciona numa coluna estreita de board, num celular ou em tela cheia.

- **Estrutura:** toda cena é `.dm-stage` (o palco, com `container-type`) > `.dm-scene` (o arranjo). O palco tem padding `space-4` no celular, `space-8` a partir de `sm` e `space-12` a partir de `md`.
- **Abaixo de `sm`, o modo celular:**
  - Elementos lado a lado empilham.
  - `CompareBar` mostra cada linha com rótulo e final em cima e a raia embaixo.
  - `display`/`metric`/`label-lg` descem um degrau.
  - Os chips da linha do tempo mostram só o ícone.
  - Pílulas `--compact` viram só ícone, com o texto mantido para leitores de tela.
  - `.dm-hide-sm` esconde o que é secundário.
- **A partir de `md`:** tiles em 4 colunas, grupos de tiles em linha, duas janelas lado a lado.
- **Diagramas** (`Connector`): posições horizontais em %, traço com espessura constante. Desenhe-os pensando em 340px de largura mínima.
- **Larguras:** nunca fixe largura em px numa peça; use `max-width` e `flex` (por exemplo, `flex: 1 1 280px; max-width: 480px`).

## Iconografia

- Ícones de traço, 24×24, traço 1.75, pontas e junções arredondadas (classe `dm-icon`), no mesmo estilo de traço usado nos exemplos do HeroUI. O conjunto foi desenhado para este sistema: janela, bug, frasco, nuvem, pincel, lápis, arquivo, nota, terminal, carta, lupa, gráfico, cartão, imagem, layout, loja, paleta, pessoa, pessoa+, cadeado, ingresso, cronômetro, ampulheta, raio, merge, martelo, sol, lua, proibido, check.
- Em HTML, gere o SVG com `Didatica.icon('check', 'c-green')` (de `components/bundle.js`); a lista completa está em `Didatica.icons`.
- Ícone colorido só quando representa uma categoria (`c-blue`, `c-green`, `c-amber`, `c-purple`, `c-coral`, que usam os `*-soft-foreground`) ou um sinal. Ícone neutro usa `muted`.
- Os atores não são ícones nem mascotes: são formas geométricas (`Glyph`). Disco para o ator A, quadrado arredondado para o ator B, silhueta para "você". Se a explicação precisar de um logo real, use o arquivo oficial da marca, nunca um desenho aproximado.

## Como montar uma cena

1. Escreva a pergunta da cena (fica fora da tela, no roteiro).
2. Abra o palco: `<div class="dm-stage"><div class="dm-scene">…</div></div>`, com `data-theme` no `<html>`.
3. Escolha **um** padrão: comparação (`CompareBar`, `Ruler`, `Focus`), fluxo (`Connector`, `Fork`, `Brace`), regra (`Flow`, `Stairs`), classificação (`Bins`, `Matrix`, `Plate`), contagem (`Waffle`, `Metric`), tempo (`Timeline`, `Dial`), estado (`Window` com lista, `Check`), registro (`Sheet`), coleção (`TileGrid`).
4. Ponha os atores com `Glyph` ou `Node` e dê nome em 1–3 palavras.
5. Substitua todo conteúdo secundário por `Skeleton`.
6. Pinte só o que tem significado (tabela acima).
7. Feche com um veredito: `Metric`, `Check` ou `StatusPill`.
8. Confira em 375px e em 1280px, nos dois temas.
9. Teste sem som: alguém que nunca viu o assunto consegue dizer o que mudou? Se não, simplifique; não acrescente texto.

## Aula longa

A primeira aula montada com o sistema, **O que é um exame** (12 perguntas), fixou estas regras para páginas de estudo sem narração. A peça `Lesson` dá a casca.

- **A pergunta é o título da cena.** Embaixo, a figura; depois, uma conclusão de uma ou duas frases (`.dm-q__take`). Nada de subtítulo que antecipa a resposta, legenda "Fig. n" nem citação que repete a conclusão: são três textos dizendo a mesma coisa.
- **Papéis com cor fixa, do começo ao fim.** Quando a aula classifica coisas em lugares (gavetas), cada lugar recebe um papel: A (`accent`), B (`actor-b`), C (`actor-c`) e fantasma (tracejado). A legenda aparece uma vez, na cena que define os papéis; depois a cor fala sozinha.
- **Fantasma não é erro.** "Não se escreve", "não diz", "nada foge" usam contorno tracejado e `muted`, nunca `danger`. `danger` fica para leitura ruim (acima da régua, risco).
- **Semeie e resolva.** Uma cor pode aparecer antes da explicação (o "jejum" azul no código e coral no laboratório, na cena 1) desde que uma cena posterior explique por quê (cena 7).
- **Número que não foi medido não vira gráfico.** Proporção dita na conversa ("90/10") não ganha barra; vira, no máximo, uma frase.
- **Fontes, limites e evidências vão para o fim**, numa seção única com pílulas de tipo (relato, inferência, fonte secundária, lacuna).
- **Tela de produto é o componente real.** Na página didática, o produto entra pela figura `dietflow`, com os componentes do DS do DietFlow, e o DS Didática fica só na casca. `Window` com tabela simples serve ao produto que não tem DS à mão, e a cena diz que é esquema.

## Faça e evite

- **Faça:**
  - Uma comparação por cena, sempre com as duas linhas no mesmo eixo e na mesma escala.
  - Repita os mesmos atores, cores e posições de uma cena para a outra; a continuidade ensina.
- **Evite:**
  - Parágrafos, listas com marcadores e títulos longos dentro da cena.
  - Gradientes, sombras em tudo, cartões com borda colorida à esquerda, emoji.
  - Mais de um número grande por cena.
  - Cor sem papel. Se não sabe dizer o que a cor significa, ela é cinza.
  - Valores fixos de cor ou px no lugar dos tokens. A troca de tema e a responsividade dependem deles.
