# Na tela: o protótipo idealizado

Na tela mostra como a tela fica quando o que foi recomendado ou decidido estiver pronto, montada com os componentes reais do DS do DietFlow e obedecendo às Leis. Não é o print de hoje nem a tela de dev com marcas: o print de hoje, quando ajuda, vai numa figura da Aula ou numa cena do Campo. No modo Arquitetura que te pariu, Na tela é o motor aplicado num módulo: a tela daquele módulo mostrando como ele apresenta os estados do Motor. Continua uma aba só.

## Campos

`{titulo (8), versao, descricao (25), quadros: 1 a 4}`

| Campo | Regra |
|---|---|
| `versao` | `"recomendada"`: a opção recomendada de cada Dúvida, aplicada (exige a aba Dúvidas). `"decidida"`: o que as Leis já fecharam |
| quadro | `{titulo (6), prototipo, fatos?}`. `prototipo` é uma árvore do DS do DietFlow, como na figura `dietflow` (contrato) |
| fato | `{titulo (6), texto (20), lei?, estado?}`, 1 a 4 por quadro e até 10 na aba. `lei` é o número de uma lei (1 é a primeira); `estado` é o `id` de um estado do Motor que a tela apresenta |

## Como montar

1. Leia as Leis, as recomendações e, no modo Arquitetura, os estados do Motor que a tela precisa obedecer. Cada um vira um fato com `lei` ou `estado` quando a tela o cumpre.
2. Escolha os componentes no DS do DietFlow: o mais específico que existe (`RegistroCard`, `Section`, `InputField`, `UnifiedEmptyState`), com as props de `<plugin>/ds/dietflow/index.d.ts`. Não monte com `BaseCard` o que já tem componente próprio.
3. Use dados reais ou do preview do componente, com a copy do produto. Ação recebe `true`.
4. Mostre só a parte da tela em que a decisão aparece: um quadro por estado que importa (lista, vazio, leitura, travado).
5. Ao lado, os fatos: o que a pessoa vê (título) e a regra que isso cumpre (texto), com a lei ou o estado.

## O que não fazer

- Misturar versões num quadro, ou mostrar o que nenhuma lei, recomendação ou estado sustenta.
- Desenhar o produto com peças didáticas ou com HTML.
- Usar `className` ou `style` para ajustar o componente: o que o DS não tem é lacuna do DS, para levar a quem cuida dele.
- Na versão recomendada, esquecer de dizer na entrega que a tela muda se a pessoa escolher outra opção.

## Exemplo

O campo `tela` do molde mostra a versão recomendada, com fatos ligados a uma lei e a um estado do Motor. Um caso real, na versão decidida, está em `references/exemplos/dia-do-registro/dia-do-registro.json`: a lista de registros do paciente com três fatos ligados à Lei 1.
