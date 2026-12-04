"""Gera README.md e preview.html dos controles, features e peças do grafo (fonte: este arquivo)."""
import pathlib
C = pathlib.Path(__file__).resolve().parent.parent / 'project' / 'components'
SVG = {
 'reset': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/></svg>',
 'copy': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/></svg>',
 'check': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 'chat': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15a2 2 0 0 1-2 2H8l-4.5 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/></svg>',
 'play': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
 'house': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
 'file': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>',
}
def doc(title, group, height, body, script=''):
    return (f'<!-- @dsCard group="{group}" height={height} -->\n<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
            f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n'
            '<style>html,body{margin:0;height:100%}.dm-stage{height:100%}.demo{display:flex;flex-direction:column;gap:16px;width:100%;max-width:880px}.r{display:flex;flex-wrap:wrap;gap:10px;align-items:center}</style>\n'
            f'</head>\n<body>\n<div class="dm-stage"><div class="dm-scene dm-scene--top">\n<div class="demo">\n{body}\n</div>\n</div></div>\n{script}</body>\n</html>\n')
def tab(label, sel=False, done=False, aux=False, mk=True):
    m = f'<span class="dm-tab__mk">{SVG["check"] if done else ""}</span>' if mk else ''
    a = f'<span class="dm-tab__aux">{SVG["chat"]}</span>' if aux else ''
    return f'<button type="button" role="tab" aria-selected="{str(sel).lower()}" class="dm-tab{" dm-tab--done" if done else ""}">{m}{label}{a}</button>'
def choice(key, title, text, on=False, rec=False, fig='<span class="dm-skel dm-skel--strong dm-skel--thin" style="width:60%"></span>'):
    r = '<span class="dm-badge dm-badge--outline">Recomendada</span>' if rec else ''
    return (f'<button type="button" class="dm-choice" aria-pressed="{str(on).lower()}"><span class="dm-choice__head"><span class="dm-choice__ind"></span>'
            f'<span class="dm-choice__key">{key}</span><span class="dm-choice__title">{title}</span>{r}</span>'
            f'<span class="dm-choice__fig">{fig}</span><span class="dm-choice__text">{text}</span></button>')
G = 'Controles'; F = 'Features'; P = 'Grafo de testes'
focal = lambda d, f, tone: f'<span class="dm-g dm-g-focal" style="--tone:var({tone})"><b>{d}</b>.<i>{f}</i></span>'
COMPS = {
 'Button': (G, 150,
  'Botão de ação, com a anatomia do Button do HeroUI v3: altura 36, cantos 3xl, texto 14 médio, encolhe 3% ao pressionar.',
  '**Quando usar:** para uma ação. Uma `--primary` por região; `--secondary` e `--tertiary` para as outras; `--ghost` para ação discreta (Limpar); `--outline` quando precisa de borda sem peso; `--danger` só para apagar sem volta.\n\n'
  '**O que você fornece:** `<button class="dm-btn dm-btn--primary">`; tamanhos `--sm` (32) e `--lg` (40); `--icon` para só ícone, com `aria-label`. Ícone em SVG de traço dentro do botão, antes do texto. Desabilitado: atributo `disabled`.\n\n'
  '**Faça:** verbo no rótulo ("Copiar respostas").\n**Evite:** Badge ou Chip fingindo botão; duas primárias lado a lado.',
  '<div class="r"><button class="dm-btn dm-btn--primary">' + SVG['copy'] + 'Copiar respostas</button><button class="dm-btn dm-btn--secondary">Secundário</button><button class="dm-btn dm-btn--tertiary">' + SVG['reset'] + 'Recomeçar</button><button class="dm-btn dm-btn--outline">Contorno</button><button class="dm-btn dm-btn--ghost">Limpar</button><button class="dm-btn dm-btn--danger">Apagar</button></div>'
  '<div class="r"><button class="dm-btn dm-btn--primary dm-btn--sm">Pequeno</button><button class="dm-btn dm-btn--primary dm-btn--lg">Grande</button><button class="dm-btn dm-btn--tertiary dm-btn--icon" aria-label="Recomeçar">' + SVG['reset'] + '</button><button class="dm-btn dm-btn--primary" disabled>Desabilitado</button></div>'),
 'Badge': (G, 120,
  'Etiqueta curta de natureza ou estado, com a anatomia do Chip do HeroUI v3. Nunca é clicável.',
  '**Quando usar:** para dizer o que uma coisa é ou em que estado está: "Exemplo idealizado", "Dúvida 3", "Respondida: B", "Recomendada", quem faz uma etapa.\n\n'
  '**O que você fornece:** `.dm-badge` neutro; tons `--accent`, `--success`, `--warning`, `--danger` (fundo soft, texto soft-foreground); `--solid` (inverte); `--outline` (sem fundo); `--lg`.\n\n'
  '**Faça:** uma ou duas palavras.\n**Evite:** usar como botão; Badge é rótulo de controle, o estado de uma cena continua em `StatusPill`.',
  '<div class="r"><span class="dm-badge">Exemplo idealizado</span><span class="dm-badge dm-badge--accent">Dúvida 3</span><span class="dm-badge dm-badge--success">Respondida: B</span><span class="dm-badge dm-badge--warning">Em andamento</span><span class="dm-badge dm-badge--danger">Bloqueado</span><span class="dm-badge dm-badge--solid">Agora</span><span class="dm-badge dm-badge--outline">Recomendada</span><span class="dm-badge dm-badge--lg">Grande</span></div>'),
 'Tabs': (G, 150,
  'Abas com a anatomia do Tabs do HeroUI v3, com marcador de estado opcional em cada aba.',
  '**Quando usar:** para trocar de vista dentro da mesma página, ou para andar por uma série de itens com estado (o marcador fica verde quando o item está resolvido).\n\n'
  '**O que você fornece:** `.dm-tabs[role=tablist]` com `.dm-tab[role=tab][aria-selected]`. Marcador: `.dm-tab__mk` dentro da aba e `.dm-tab--done` quando resolvido. `.dm-tab__aux` para um sinal extra (tem comentário).\n\n'
  '**Faça:** rótulos curtos e na mesma ordem sempre.\n**Evite:** marcador em abas que não têm estado; mais de seis abas.',
  '<div class="dm-tabs" role="tablist">' + tab('Aula', True, mk=False) + tab('Na tela', mk=False) + tab('Dúvidas', mk=False) + tab('Leis', mk=False) + '</div>'
  '<div class="dm-tabs" role="tablist">' + tab('1 · Estado', done=True) + tab('2 · Caso', done=True, aux=True) + tab('3 · Consulta', sel=True) + tab('4 · Core') + tab('Resumo') + '</div>'),
 'Choice': (G, 300,
  'Escolha de uma opção entre poucas, em cartões, com a semântica do ToggleButtonGroup do HeroUI v3: uma por vez e pode ficar vazia.',
  '**Quando usar:** para responder uma pergunta com 2 a 4 opções, cada uma com figura e consequência.\n\n'
  '**O que você fornece:** `.dm-choices[role=group]` com `button.dm-choice[aria-pressed]`; dentro, `__head` (`__ind`, `__key`, `__title` e um Badge opcional), `__fig` e `__text`. Clicar de novo na escolhida desmarca: por isso `aria-pressed`, não `role=radio` (rádio não desmarca).\n\n'
  '**Faça:** todas as opções no mesmo caso, uma embaixo da outra, cada uma na largura toda, com a figura inteira; consequência em uma frase.\n**Evite:** lista longa (use Select); figura diferente de caso para caso; opções em colunas.',
  '<div class="dm-choices" role="group" aria-label="Exemplo">' + choice('A', 'Sem escolha', 'Borda neutra.') + choice('B', 'Escolhida', 'Fundo soft e anel do accent.', on=True) + choice('C', 'Recomendada', 'Badge de contorno.', rec=True) + '</div>'),
 'Field': (G, 170,
  'Campo com rótulo fora e acima, controle e descrição, com a anatomia do TextArea do HeroUI v3.',
  '**Quando usar:** para texto livre ligado a um item (o comentário de uma dúvida).\n\n'
  '**O que você fornece:** `label.dm-field` com `.dm-label`, `textarea.dm-textarea` e `.dm-description` opcional.\n\n'
  '**Faça:** o rótulo é o nome do campo.\n**Evite:** rótulo como instrução; placeholder no lugar do rótulo.',
  '<label class="dm-field" style="max-width:520px"><span class="dm-label">Comentário</span><textarea class="dm-textarea" rows="3">Concordo, mas quero ver no Agora depois.</textarea><span class="dm-description">Vai junto no Resumo.</span></label>'),
 'ProgressBar': (G, 120,
  'Quanto de uma série já foi resolvido, com a anatomia do ProgressBar do HeroUI v3.',
  '**Quando usar:** para "3 de 4 respondidas".\n\n**O que você fornece:** `.dm-progressbar[role=progressbar]` com `__label`, `__out`, `__track` e `__fill` (largura em %). `--success` quando completa.\n\n**Evite:** usar como carregamento.',
  '<div class="dm-progressbar" style="max-width:320px"><span class="dm-progressbar__label">Respondidas</span><span class="dm-progressbar__out">3 de 4</span><span class="dm-progressbar__track"><span class="dm-progressbar__fill" style="width:75%"></span></span></div>'
  '<div class="dm-progressbar dm-progressbar--success" style="max-width:320px"><span class="dm-progressbar__label">Respondidas</span><span class="dm-progressbar__out">4 de 4</span><span class="dm-progressbar__track"><span class="dm-progressbar__fill" style="width:100%"></span></span></div>'),
 'Panel': (G, 260,
  'Painel com a anatomia do Card do HeroUI v3: cabeçalho com título, descrição e ação à direita; conteúdo; rodapé de ações.',
  '**Quando usar:** para agrupar um assunto que tem ações (uma dúvida, o resumo).\n\n'
  '**O que você fornece:** `section.dm-panel` > `header.dm-panel__header` (`__title`, `__description`, `__action` à direita) + `.dm-panel__content` + `footer.dm-panel__footer` (ações alinhadas à direita). `--secondary` para fundo secundário sem sombra.\n\n'
  '**Faça:** a ação do cabeçalho na região `__action`, nunca solta no texto.\n**Evite:** painel dentro de painel; o nome é Panel porque `.dm-card` já é o item das gavetas (Bins).',
  '<section class="dm-panel"><header class="dm-panel__header"><h3 class="dm-panel__title">Título</h3><p class="dm-panel__description">Descrição em uma linha.</p><div class="dm-panel__action"><button class="dm-btn dm-btn--tertiary dm-btn--sm">' + SVG['reset'] + 'Recomeçar</button></div></header>'
  '<div class="dm-panel__content"><span class="dm-skel dm-skel--strong" style="width:70%"></span><span class="dm-skel" style="width:45%"></span></div>'
  '<footer class="dm-panel__footer"><button class="dm-btn dm-btn--ghost">Limpar</button><button class="dm-btn dm-btn--primary">Próxima</button></footer></section>'),
 'Bento': (G, 170,
  'Células de altura livre, uma embaixo da outra, para o contexto de uma pergunta.',
  '**Quando usar:** "o caso" e "por que importa" de uma Dúvida, cada um na largura toda.\n\n**O que você fornece:** `.dm-bento` com `.dm-bento__cell` (cada uma com `.dm-overline` e um parágrafo). Lado a lado só por pedido: `--2` ou `--3`, a partir de 640px, e `__cell--span2` ocupa duas.\n\n**Evite:** dado tabular (use tabela); colunas por padrão, que espremem a figura da célula.',
  '<div class="dm-bento"><div class="dm-bento__cell"><p class="dm-overline">O caso</p><p>Uma frase com o caso real.</p></div><div class="dm-bento__cell"><p class="dm-overline">Por que importa</p><p>A consequência para quem lê.</p></div></div>'),
 'ScreenHeader': (F, 150,
  'Cabeçalho de uma tela: título com Badge de natureza, descrição embaixo e as ações à direita.',
  '**Quando usar:** no topo de uma aba ou vista interativa.\n\n**O que você fornece:** `.dm-screenhead` > `__main` (`__row` com `__title` e um Badge; `__desc`) + `__actions` com Buttons.\n\n'
  '**Faça:** Badge diz a natureza ("Exemplo idealizado"); a ação é sempre Button.\n**Evite:** Badge fingindo botão; ação solta no meio do texto.',
  '<header class="dm-screenhead"><div class="dm-screenhead__main"><div class="dm-screenhead__row"><h2 class="dm-screenhead__title">Do focal à seção do proof</h2><span class="dm-badge">Exemplo idealizado</span></div>'
  '<p class="dm-screenhead__desc">Uma linha que diz o que a tela mostra e o que dá para fazer.</p></div><div class="dm-screenhead__actions"><button class="dm-btn dm-btn--tertiary">' + SVG['reset'] + 'Recomeçar</button></div></header>'),
 'Step': (F, 300,
  'Um passo de roadmap: número, título, quem faz, estado, entrega e quando está pronto.',
  '**Quando usar:** em sequência de etapas com dono.\n\n**O que você fornece:** `ol.dm-steps-list` > `li.dm-step` (`--done`, `--now` ou nada para próximo) com `.dm-step__n` e `.dm-step__body` (`__head` com `__title` e `__chips` de Badge; `dl.dm-step__kv`).\n\n**Evite:** etapa sem dono ou sem "pronto quando".',
  '<ol class="dm-steps-list"><li class="dm-step dm-step--done"><span class="dm-step__n">E1</span><div class="dm-step__body"><div class="dm-step__head"><h4 class="dm-step__title">Aula montada</h4><div class="dm-step__chips"><span class="dm-badge">Claude</span><span class="dm-badge dm-badge--success">Feito</span></div></div></div></li>'
  '<li class="dm-step dm-step--now"><span class="dm-step__n">E2</span><div class="dm-step__body"><div class="dm-step__head"><h4 class="dm-step__title">Design system publicado</h4><div class="dm-step__chips"><span class="dm-badge">Claude</span><span class="dm-badge dm-badge--solid">Agora</span></div></div>'
  '<dl class="dm-step__kv"><dt>Entrega</dt><dd>Fonte versionada e vitrine sincronizada.</dd><dt>Pronto quando</dt><dd>O board carrega o DS em vez de cópia.</dd></dl></div></li>'
  '<li class="dm-step"><span class="dm-step__n">E3</span><div class="dm-step__body"><div class="dm-step__head"><h4 class="dm-step__title">Codex usa o pacote</h4><div class="dm-step__chips"><span class="dm-badge">Codex</span><span class="dm-badge dm-badge--outline">Próximo</span></div></div></div></li></ol>'),
 'GraphPieces': (P, 200,
  'As peças do grafo de testes: focal, core, gate, artefato e seção do proof. Forma é o tipo, cor é o domínio, nome é o lugar.',
  '**Quando usar:** para desenhar o caminho de um teste até a prova.\n\n**O que você fornece:** cada peça dentro de `.dm-g` com `--tone` (a cor do domínio, definida pelo consumidor):\n'
  '- `.dm-g-focal` (`<b>dono</b>.<i>função</i>`): o teste com dono.\n- `.dm-g-core`: placa contínua do núcleo de um módulo.\n- `.dm-g-gate` com `__tab` (▶): reúne e executa os focais de um domínio.\n'
  '- `.dm-g-artifact` (`__ball` + `__t`): o que a execução deixa (pdf, print, registro).\n- `.dm-g-section`: casa › parte do proof.\n- `.dm-g-wire`: fio com seta, só na direção da cadeia.\n- `.dm-facts`: a gaveta de fatos de uma peça.\n\n'
  '**Faça:** gate → artefato → seção.\n**Evite:** fio de gate direto para proof; módulo como eixo.',
  '<div class="r">' + focal('anamnese', 'export', '--accent') + focal('anamnese', 'salvar', '--success') + '<span class="dm-g dm-g-core" style="--tone:var(--actor-c)">anamnese<i>.core</i></span>'
  '<span class="dm-g dm-g-gate" style="--tone:var(--accent)"><span class="dm-g-gate__tab">' + SVG['play'] + '</span>exportar</span></div>'
  '<div class="r"><span class="dm-g dm-g-gate" style="--tone:var(--accent)"><span class="dm-g-gate__tab">' + SVG['play'] + '</span>exportar</span><span class="dm-g-wire"></span>'
  '<span class="dm-g dm-g-artifact" style="--tone:var(--accent)"><span class="dm-g-artifact__ball">' + SVG['file'] + '</span><span class="dm-g-artifact__t">pdf</span></span><span class="dm-g-wire"></span>'
  '<span class="dm-g dm-g-section" style="--tone:var(--accent)">' + SVG['house'] + 'Anamnese<span class="dm-g-section__sep">›</span><i>Exportar</i></span></div>'),
}
DEC_ITEMS = '''[{id:"1",short:"Estado",q:"Pausado e legado são o mesmo tipo de estado?",ctx:'<div class="dm-bento__cell"><p class="dm-overline">O caso</p><p>Uma peça mora no arquivo e não roda mais.</p></div><div class="dm-bento__cell"><p class="dm-overline">Por que importa</p><p>O grafo precisa mostrar onde a peça mora e como foi a última execução.</p></div>',rec:"B: dois eixos, um para a estrutura e outro para a operação.",opts:[{key:"A",title:"Um estado só",text:"Cada peça ganha uma palavra."},{key:"B",title:"Dois eixos",text:"Estrutura vira vista; operação vira glifo.",rec:true}]},{id:"2",short:"Caso",q:"Onde mora o caso?",rec:"A: etiqueta no próprio focal.",opts:[{key:"A",title:"No focal",text:"Etiqueta como hipótese.",rec:true},{key:"B",title:"Peça própria",text:"Um nó a mais no grafo."}]}]'''
DEC_JS = '''<script>
(function(){
  var root=document.getElementById('dec'), st={ans:{"1":"B"}};
  function h(t,p){var e=document.createElement(t),k,kids=[].slice.call(arguments,2);p=p||{};
    for(k in p){var v=p[k];if(v==null)continue;if(k==='className')e.className=v;else if(k==='style')Object.assign(e.style,v);
      else if(k==='dangerouslySetInnerHTML')e.innerHTML=v.__html;else if(k==='onClick')e.addEventListener('click',v);
      else if(k==='onChange')e.addEventListener('input',v);else if(k==='value')e.value=v;else if(k==='disabled'){if(v)e.disabled=true;}
      else if(k==='key'||k==='rows')e[k]=v;else e.setAttribute(k,v);}
    (function add(c){c.forEach(function(x){if(x==null||x===false)return;if(Array.isArray(x))add(x);else if(typeof x==='object')e.appendChild(x);else e.appendChild(document.createTextNode(x));});})(kids);return e;}
  function set(p){Object.assign(st,p);draw();}
  function draw(){var f=document.activeElement,id=f&&f.dataset&&f.dataset.decision,pos=f&&f.selectionStart;
    var r=Didatica.decision(st,set,h,ITEMS);root.replaceChildren(r.head,r.tabs,r.body);
    if(id){var t=root.querySelector('[data-decision="'+id+'"]');if(t){t.focus();t.setSelectionRange(pos,pos);}}}
  var ITEMS=%s; draw();
})();
</script>
''' % DEC_ITEMS
COMPS['Decision'] = (F, 720,
  'Uma série de perguntas para alguém responder: abas com marcador, a pergunta com o caso, as opções no mesmo caso, a recomendação, comentário e um Resumo para copiar.',
  '**Quando usar:** sempre que um agente precisar de decisão de uma pessoa. É o formato obrigatório para perguntas, inclusive as que outro agente fizer.\n\n'
  '**O que você fornece:** os itens (`id`, `short`, `q`, `ctx` em HTML de células de Bento, `rec`, `opts` com `key`, `title`, `fig`, `text`, `rec`) e um estado `{ans, com, at}`. `Didatica.decision(st, set, h, items)` devolve `{head, tabs, body, text}`; `h` pode ser `React.createElement` ou um construtor de DOM com as mesmas props (o preview mostra um de 15 linhas).\n\n'
  'Composição: ScreenHeader + ProgressBar; Tabs com marcador; Panel com Badge, Bento, Choice, recomendação, Field; rodapé com Limpar (ghost) e Próxima (primary). Resumo: lista que volta para cada pergunta, o texto pronto e Copiar.\n\n'
  '**Faça:** a pergunta com o caso no título; todas as opções no mesmo caso; uma recomendada.\n**Evite:** perguntar o que uma lei, decreto ou doc já responde; opção sem consequência.',
  '<div id="dec" class="dm-decision"></div>')
for name, (group, height, summary, guide, body) in COMPS.items():
    d = C / name; d.mkdir(exist_ok=True)
    (d / 'README.md').write_text(f'# {name}\n\n{summary}\n\n{guide}\n')
    (d / 'preview.html').write_text(doc(name, group, height, body, DEC_JS if name == 'Decision' else ''))
print('ok', len(COMPS))
