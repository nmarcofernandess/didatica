---
name: na-tela
description: Escreve a aba Na tela de uma página Didática Minimalista, o protótipo idealizado da tela na versão recomendada ou decidida, montado com os componentes reais do DS do DietFlow e obedecendo às Leis, com os fatos ao lado. Use quando pedirem para mostrar como a tela fica, o protótipo ou a versão idealizada, nesse formato.
---

# Na tela: o protótipo idealizado

Leia antes a skill `didatica` e as seções Na tela e "A figura `dietflow`" de `references/contrato.md`.

Na tela mostra como a tela fica quando o que foi recomendado ou decidido estiver pronto. Não é o print de hoje nem a tela de dev com marcas: é o protótipo idealizado, com os componentes reais do DS do DietFlow.

## Qual versão

- `"decidida"`: o que as Leis já fecharam. Cada regra que a tela mostra tem a lei na aba Leis.
- `"recomendada"`: a opção recomendada de cada Dúvida aberta, aplicada. Quando a pessoa escolher outra, a tela muda; diga isso na entrega.
- Nunca misture versões num quadro, nem mostre o que nenhuma lei ou recomendação sustenta.

## Como montar

1. Leia as Leis e as recomendações que a tela precisa obedecer. Cada uma vira um fato com `lei` quando a tela a cumpre.
2. Escolha os componentes no DS do DietFlow: o mais específico que existe (`RegistroCard`, `Section`, `InputField`, `UnifiedEmptyState`), com as props de `<plugin>/ds/dietflow/index.d.ts` e o uso do README do DS. Não monte com `BaseCard` o que já tem componente próprio.
3. Use dados reais ou do preview do componente, com a copy do produto. Ação recebe `true`.
4. Mostre só a parte da tela em que a decisão aparece: um quadro por estado que importa (lista, vazio, leitura). Até 4 quadros.
5. Ao lado, até 4 fatos por quadro: o que a pessoa vê (título, até 6 palavras) e a regra que isso cumpre (texto, até 20), com o número da lei.

## O que não fazer

- Print de dev nesta aba. O print de hoje, quando ajuda, vai numa figura da Aula ou no caso de uma Dúvida.
- Desenhar o produto com peças didáticas (`badge`, `campo`) ou com HTML: o produto é sempre o DS do DietFlow.
- `className` ou `style` para ajustar o componente: se o DS não tem o que a tela precisa, isso é uma lacuna do DS, para levar a quem cuida dele, não para contornar.

## Exemplo

O molde (`references/molde.json`, campo `tela`) mostra a versão recomendada: a opção A da Dúvida aplicada ao `RegistroCard`. Um caso real, na versão decidida, está em `references/exemplos/dia-do-registro/dia-do-registro.json`, campo `tela`: a lista de registros do paciente na forma que a lei do dia do registro fechou, com três fatos ligados à Lei 1.
