# Na mesa: o que a pessoa trouxe para a conversa

Na mesa responde a pergunta que a pessoa fez e que não é uma escolha: uma investigação ("é assim que está em main?"), uma preocupação ("o rascunho se perde?"), um conceito ("o que quer dizer frescor?"). Cada item é um cartão: a pergunta como ela fez, a resposta em uma linha, a evidência em até três quadros, o que preocupa e para onde o assunto vai. O que trava o código e pede escolha é Dúvida; o que já foi decidido é Lei.

## Campos

`{titulo? (4), descricao? (25), itens: 1 a 12}`

| Campo do item | Limite |
|---|---|
| `id` | curto: `1`, `1.1`, `2b` |
| `pergunta` | até 16 palavras, termina em "?": a pergunta do jeito que a pessoa fez |
| `resposta` | até 25 palavras, afirma, sem "?": o que a investigação encontrou |
| `quadros` | 1 a 3 `{titulo?, figura, texto?}`: a evidência. `titulo` até 6; `texto` até 20 |
| `preocupa` | opcional, até 30 palavras: o risco que a resposta revela para quem usa |
| `duvida` | opcional: o `id` da Dúvida que decide o que fazer com isso |
| `lei` | opcional: o número da Lei que já responde |
| `evidencia`, `ref` | opcionais: quanto a resposta foi provada (contrato, seção Evidência) |

Um destino só: `duvida`, `lei` ou nenhum. Até 140 palavras por item.

## Como escrever

1. **A pergunta** é a da pessoa, com as palavras dela. Se ela fez três perguntas numa mensagem, são três itens.
2. **A resposta** vem antes da evidência e cabe numa linha. Quem lê só a resposta já sabe o que foi encontrado.
3. **Os quadros** mostram a evidência no mesmo caso, na ordem em que se lê: a tela de hoje (`print`), a tela do produto (`dietflow`), as mensagens comparadas numa `tabela`, a sequência em `passos`. Cada quadro prova uma frase da resposta; o `texto` diz qual.
4. **O que preocupa** é a consequência para quem usa, não para o código. Se não há risco, o campo não entra.
5. **O destino**: quando a resposta termina numa escolha, crie a Dúvida e aponte com `duvida`; o card ganha "Decide na Dúvida 1". Quando uma lei já responde, aponte com `lei`. Investigação que só informa não tem destino.

Uma coluna, na ordem do JSON. Os quadros vêm um embaixo do outro, cada um na largura toda, para o componente aparecer inteiro.

## Na mesa e Dúvidas

| A pessoa pergunta | Vai para |
|---|---|
| "É assim que está?", "por que isso acontece?", "o que é X?" | Na mesa |
| "Qual das duas fazemos?", e o código espera a resposta | Dúvidas |
| Algo que uma lei, decreto ou doc já responde | Leis, e o item da Na mesa aponta com `lei` quando a pessoa perguntou |

Uma investigação que termina numa escolha ocupa as duas abas: a evidência fica na Na mesa, a escolha na Dúvida, ligadas por `duvida`. A Dúvida não repete a evidência; o caso dela cita a resposta em uma frase.

## O mesmo assunto, o mesmo documento

Pergunta nova sobre um assunto que já tem página entra no documento dele, como mais um item, e a página se monta de novo. Não abra outro HTML para o mesmo assunto. Edite o JSON por trecho (o item novo, o campo que mudou), nunca reescrevendo o arquivo inteiro: outra pessoa pode estar mexendo no mesmo documento, e o check acusa o que ficar fora do contrato.

## O que não fazer

- Transformar a investigação em decisão para ela caber nas Dúvidas.
- Responder com "talvez" ou com uma pergunta: a resposta afirma o que se sabe, e a evidência diz quanto foi provado.
- Pôr dois quadros lado a lado para economizar altura.
- Repetir a mesma evidência na Aula: o que é base para entender vai para a Aula; o que responde a pergunta da pessoa fica aqui.

## Exemplo

O campo `mesa` do molde: um item que termina numa Dúvida, com a tela de hoje e uma tabela como evidência, e outro que uma Lei já responde.
