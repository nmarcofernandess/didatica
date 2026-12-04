# Na tela: o protótipo que a pessoa usa

Na tela é só a tela: como ela fica quando o que foi recomendado ou decidido estiver pronto, montada com os componentes reais do DS do DietFlow. Não tem título, descrição nem legenda. A pessoa usa o protótipo: digita nos campos, liga e desliga, marca, troca de aba, seleciona o card, abre o filtro. O que explica a tela mora nas outras abas: a regra nas Leis, a mecânica no Motor, o porquê na Aula.

Não é o print de hoje nem a tela de dev com marcas: o print de hoje, quando ajuda, vai numa figura da Aula ou numa cena do Campo. No modo Arquitetura que te pariu, Na tela é o motor aplicado num módulo: a tela daquele módulo apresentando os estados do Motor. Continua uma aba só.

## Campos

`{versao, quadros: 1 a 4}`

| Campo | Regra |
|---|---|
| `versao` | `"recomendada"`: a opção recomendada de cada Dúvida, aplicada (exige a aba Dúvidas). `"decidida"`: o que as Leis já fecharam. A página mostra só esse selo |
| quadro | `{prototipo}`: uma árvore do DS do DietFlow, como na figura `dietflow` (contrato) |

O check recusa `titulo`, `descricao` e `fatos` nesta aba.

## O que responde ao uso

O componente que tem par de valor e evento nas props do DS responde sozinho, sem declarar a ação: `InputField`, `Input`, `NumericField`, `SearchField`, `Checkbox`, `Switch`, `SelectableChip`, `Tabs`, `NavTabs`, `CareTabs`, `BaseTabbedModal`, a seleção do `RegistroCard` e do `BaseContentCard`, `FilterPopover`, `RadioFilterPopover`, `DataCard` e os cards recolhíveis. Escreva o valor de partida (`value`, `isSelected`, `selectedKey`, `isExpanded`), e o resto acontece no uso. O card recolhível só responde com `isExpanded` declarado.

Botões e ações (`onPress`, `onEdit`) aparecem e não fazem nada. O modal fica aberto: o X não o fecha, porque o quadro ficaria vazio.

## Como montar

1. Leia as Leis, as recomendações e, no modo Arquitetura, os estados do Motor que a tela apresenta. A tela obedece a todos; nenhum vira texto nela.
2. Escolha os componentes no DS do DietFlow: o mais específico que existe (`RegistroCard`, `Section`, `InputField`, `UnifiedEmptyState`), com as props de `<plugin>/ds/dietflow/index.d.ts`. Não monte com `BaseCard` o que já tem componente próprio.
3. Use dados reais ou do preview do componente, com a copy do produto.
4. Mostre só a parte da tela em que a decisão aparece. Um quadro por estado que o uso não alcança sozinho (lista e vazio, edição e leitura, livre e travado). O que o uso alcança, como marcar ou trocar de aba, fica num quadro só.

## O que não fazer

- Misturar versões num quadro, ou mostrar o que nenhuma lei, recomendação ou estado sustenta.
- Explicar a tela dentro dela: sem título, legenda, seta ou peça didática. Se precisa de explicação, ela vai para a Aula.
- Desenhar o produto com peças didáticas ou com HTML.
- Usar `className` ou `style` para ajustar o componente: o que o DS não tem é lacuna do DS, para levar a quem cuida dele.
- Na versão recomendada, esquecer de dizer na entrega que a tela muda se a pessoa escolher outra opção.

## Exemplo

O campo `tela` do molde: uma seção com campo de texto, campo numérico, chave e caixa, e um card de registro que se seleciona. Um caso real, na versão decidida, está em `references/exemplos/dia-do-registro/dia-do-registro.json`: a lista de registros do paciente.
