/* @ds-bundle: {"format":4,"namespace":"Didatica","components":[{"name":"Window"},{"name":"Node"},{"name":"Terminal"},{"name":"Glyph"},{"name":"Skeleton"},{"name":"TileGrid"},{"name":"StatusPill"},{"name":"Check"},{"name":"StepDots"},{"name":"CompareBar"},{"name":"Metric"},{"name":"Dial"},{"name":"Timeline"},{"name":"Connector"},{"name":"Brace"},{"name":"Focus"},{"name":"Ruler"},{"name":"Waffle"},{"name":"Plate"},{"name":"Bins"},{"name":"Matrix"},{"name":"Fork"},{"name":"Flow"},{"name":"Stairs"},{"name":"Sheet"},{"name":"Lesson"},{"name":"Button"},{"name":"Badge"},{"name":"Tabs"},{"name":"Choice"},{"name":"Field"},{"name":"ProgressBar"},{"name":"Panel"},{"name":"Bento"},{"name":"ScreenHeader"},{"name":"Decision"},{"name":"Goal"},{"name":"GraphPieces"},{"name":"Concept"},{"name":"Figure"},{"name":"Tela"},{"name":"Laws"},{"name":"Page"},{"name":"Motor"},{"name":"Campo"},{"name":"Mesa"}]} */
(function () {
  var PATHS = {"check": "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>", "clock": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M12 13.5V10\"/><path d=\"M10 3h4\"/>", "bolt": "<path d=\"M13.5 2L4.5 13.5h6.5l-1 8.5 9-11.5h-6.5z\"/>", "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7.5a4 4 0 0 1 8 0V11\"/>", "ticket": "<path d=\"M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z\"/><path d=\"M9 7v10\"/>", "window": "<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"15\" rx=\"2\"/><path d=\"M3 9h18\"/>", "bug": "<rect x=\"7.5\" y=\"8\" width=\"9\" height=\"11\" rx=\"4.5\"/><path d=\"M12 11v8M7.5 13H3.5M20.5 13h-4M8.5 9 6 6.5M15.5 9 18 6.5M7.5 17l-3 2M16.5 17l3 2\"/>", "flask": "<path d=\"M9 3h6M10 3v6.5L4.8 18.6A1.6 1.6 0 0 0 6.2 21h11.6a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3\"/><path d=\"M7.5 15h9\"/>", "cloud": "<path d=\"M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10.5a4 4 0 0 1-.5 8\"/><path d=\"M12 13v7M9.5 15.5 12 13l2.5 2.5\"/>", "brush": "<path d=\"M14.5 4.5l5 5L11 18l-5-5z\"/><path d=\"M6 13l-2.5 6.5L10 17\"/>", "pencil": "<path d=\"M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z\"/><path d=\"M14 7l3 3\"/>", "file": "<path d=\"M6 3h8l4 4v14H6z\"/><path d=\"M14 3v4h4M9 13h6M9 17h6\"/>", "note": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 2.5v3M15 2.5v3M9 11h6M9 15h6\"/>", "terminal": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M7 10l3 2.5L7 15M12.5 15h4.5\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3.5 6.5 12 13l8.5-6.5\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M20 20l-4.4-4.4\"/>", "chart": "<path d=\"M4 20h16M6.5 20v-6M11 20V9M15.5 20V5\"/>", "card": "<rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M3 10h18M14 15h3\"/>", "image": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><circle cx=\"9\" cy=\"9.5\" r=\"1.5\"/><path d=\"M20.5 16l-5-5L5 19.5\"/>", "layout": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 9.5h17M10 9.5v10\"/>", "store": "<path d=\"M4 9.5 5.5 4.5h13L20 9.5M4 9.5h16v10H4z\"/><path d=\"M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M9.5 19.5v-5h5v5\"/>", "palette": "<path d=\"M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 1.9-1.2 1.2-2.3-.8-1.2 0-2.7 1.4-2.7H17a3.5 3.5 0 0 0 3.5-3.5c0-4.7-3.8-8.5-8.5-8.5z\"/><circle cx=\"8\" cy=\"11\" r=\"1\"/><circle cx=\"11\" cy=\"7.5\" r=\"1\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1\"/>", "userplus": "<circle cx=\"10\" cy=\"8\" r=\"4\"/><path d=\"M3 20.5a7 7 0 0 1 12.5-4.3M18.5 14v6M15.5 17h6\"/>", "user": "<circle cx=\"12\" cy=\"8.5\" r=\"4\"/><path d=\"M4.5 21a7.5 7.5 0 0 1 15 0\"/>", "forbid": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.8 5.8l12.4 12.4\"/>", "merge": "<circle cx=\"6.5\" cy=\"5\" r=\"2\"/><circle cx=\"6.5\" cy=\"19\" r=\"2\"/><circle cx=\"17.5\" cy=\"12\" r=\"2\"/><path d=\"M6.5 7v10M6.5 8.5c0 2.5 3 3.5 9 3.5\"/>", "hammer": "<path d=\"M13 6.5 17.5 11l-9 9L4 15.5z\"/><path d=\"M14.5 3.5 20.5 9.5l-2 2-6-6z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4\"/>", "moon": "<path d=\"M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z\"/>", "chat": "<path d=\"M20.5 15a2 2 0 0 1-2 2H8l-4.5 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z\"/>", "play": "<path d=\"M7 4.5v15l13-7.5z\"/>", "house": "<path d=\"M3.5 11 12 4l8.5 7\"/><path d=\"M5.5 9.5V20h13V9.5\"/>", "reset": "<path d=\"M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5\"/><path d=\"M3.5 3.5v5h5\"/>", "copy": "<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8\"/>", "link": "<path d=\"M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.6 1.6\"/><path d=\"M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.6-1.6\"/>", "chevron": "<path d=\"M9.5 6l6 6-6 6\"/>", "hourglass": "<path d=\"M6.5 3h11M6.5 21h11M7.5 3c0 5 9 5 9 9s-9 4-9 9M16.5 3c0 5-9 5-9 9\"/>"};
  var FILLED = { bolt: true, play: true };
  function icon(name, extraClass) {
    var d = PATHS[name]; if (!d) throw new Error("Didatica.icon: unknown icon " + name);
    var cls = "dm-icon" + (FILLED[name] ? " dm-icon--fill" : "") + (extraClass ? " " + extraClass : "");
    return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>";
  }

  /* Decision: uma série de perguntas. h é o construtor de elementos (React.createElement ou um
     equivalente de DOM com as mesmas props: className, onClick, onKeyDown, onChange, value,
     dangerouslySetInnerHTML, style, aria-*, data-*). st/set guardam {ans, com, at, copied}.
     items: [{id, short, q, ctx (html), rec (texto), opts: [{key, title, fig (html), text, rec}]}].
     Clicar de novo na opção escolhida desmarca (aria-pressed, não radio). */
  function decision(st, set, h, items, o) {
    o = o || {};
    var ans = st.ans || {}, com = st.com || {}, at = st.at || items[0].id;
    var done = items.filter(function (d) { return ans[d.id]; }).length, total = items.length;
    var raw = function (html, cls) { return h('div', { className: cls, dangerouslySetInnerHTML: { __html: html } }); };
    var svg = function (name) { return h('span', { 'aria-hidden': 'true', style: { display: 'inline-flex' }, dangerouslySetInnerHTML: { __html: icon(name) } }); };
    var pick = function (id, key) { var a = Object.assign({}, ans); a[id] = ans[id] === key ? undefined : key; set({ ans: a }); };
    var line = function (d) {
      var op = d.opts.filter(function (x) { return x.key === ans[d.id]; })[0];
      var t = (o.label || 'Dúvida') + ' ' + d.id + ' · ' + d.q + ' Resposta: ' + (op ? op.key + ' · ' + op.title : 'sem resposta') + '.';
      if ((com[d.id] || '').trim()) t += ' Comentário: ' + com[d.id].trim();
      return t;
    };
    var all = (o.header ? o.header + '\n' : '') + items.map(line).join('\n');
    var tab = function (key, label, isDone, hasCom) {
      return h('button', { key: key, type: 'button', role: 'tab', 'aria-selected': String(at === key),
        className: 'dm-tab' + (isDone ? ' dm-tab--done' : ''), onClick: function () { set({ at: key }); } },
        h('span', { className: 'dm-tab__mk', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: isDone ? icon('check') : '' } }),
        label, hasCom ? h('span', { className: 'dm-tab__aux', title: 'tem comentário', dangerouslySetInnerHTML: { __html: icon('chat') } }) : null);
    };
    var head = h('div', { className: 'dm-screenhead' },
      h('div', { className: 'dm-screenhead__main' },
        h('h2', { className: 'dm-screenhead__title' }, o.title || 'Dúvidas'),
        h('p', { className: 'dm-screenhead__desc' }, o.desc || 'Escolha uma opção em cada dúvida. Clicar de novo desmarca. O comentário é opcional e vai junto no Resumo.')),
      h('div', { className: 'dm-progressbar' + (done === total ? ' dm-progressbar--success' : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(done) },
        h('span', { className: 'dm-progressbar__label' }, 'Respondidas'),
        h('span', { className: 'dm-progressbar__out' }, done + ' de ' + total),
        h('span', { className: 'dm-progressbar__track' }, h('span', { className: 'dm-progressbar__fill', style: { width: (100 * done / total) + '%' } }))));
    var bar = h('div', { className: 'dm-tabs', role: 'tablist', 'aria-label': o.title || 'Dúvidas' },
      items.map(function (d) { return tab(d.id, d.id + ' · ' + d.short, !!ans[d.id], !!(com[d.id] || '').trim()); }),
      tab('summary', 'Resumo', done === total, false));
    var body;
    if (at === 'summary') {
      body = h('section', { className: 'dm-panel' },
        h('header', { className: 'dm-panel__header' },
          h('h3', { className: 'dm-panel__title' }, 'Suas respostas'),
          h('p', { className: 'dm-panel__description' }, 'Copie e cole no chat. As que faltam aparecem como “sem resposta”.')),
        h('div', { className: 'dm-panel__content dm-summary' }, items.map(function (d) {
          var op = d.opts.filter(function (x) { return x.key === ans[d.id]; })[0];
          return h('button', { key: d.id, type: 'button', className: 'dm-summary__row dm-ring', onClick: function () { set({ at: d.id }); } },
            h('span', { className: 'dm-badge' + (op ? ' dm-badge--success' : '') }, (o.label || 'Dúvida') + ' ' + d.id),
            h('span', { className: 'dm-summary__q' }, d.q),
            h('span', { className: 'dm-summary__a' + (op ? '' : ' dm-summary__a--empty') }, op ? op.key + ' · ' + op.title : 'sem resposta'),
            (com[d.id] || '').trim() ? h('span', { className: 'dm-summary__c' }, '“' + com[d.id].trim() + '”') : null);
        })),
        h('footer', { className: 'dm-panel__footer' },
          h('pre', { className: 'dm-summary__text' }, all),
          h('button', { type: 'button', className: 'dm-btn dm-btn--primary', onClick: function () {
            try { navigator.clipboard.writeText(all); } catch (e) {}
            set({ copied: Date.now() }); } }, svg('copy'), st.copied ? 'Copiado' : 'Copiar respostas')));
    } else {
      var d = items.filter(function (x) { return x.id === at; })[0] || items[0];
      var i = items.indexOf(d), next = i < total - 1 ? items[i + 1].id : 'summary';
      body = h('section', { className: 'dm-panel dm-decision' },
        h('header', { className: 'dm-panel__header' },
          h('div', { className: 'dm-screenhead__row' },
            h('span', { className: 'dm-badge' }, (o.label || 'Dúvida') + ' ' + d.id),
            ans[d.id] ? h('span', { className: 'dm-badge dm-badge--success' }, 'Respondida: ' + ans[d.id]) : h('span', { className: 'dm-badge dm-badge--outline' }, 'Sem resposta')),
          h('h3', { className: 'dm-decision__q' }, d.q)),
        h('div', { className: 'dm-panel__content' },
          d.ctx ? raw(d.ctx, 'dm-bento') : null,
          h('p', { className: 'dm-overline' }, 'As opções, no mesmo caso'),
          h('div', { className: 'dm-choices', role: 'group', 'aria-label': d.q }, d.opts.map(function (op) {
            var on = ans[d.id] === op.key;
            return h('button', { key: op.key, type: 'button', 'aria-pressed': String(on), className: 'dm-choice', onClick: function () { pick(d.id, op.key); } },
              h('span', { className: 'dm-choice__head' },
                h('span', { className: 'dm-choice__ind', 'aria-hidden': 'true' }),
                h('span', { className: 'dm-choice__key' }, op.key),
                h('span', { className: 'dm-choice__title' }, op.title),
                op.rec ? h('span', { className: 'dm-badge dm-badge--outline' }, 'Recomendada') : null),
              op.fig ? raw(op.fig, 'dm-choice__fig') : null,
              h('span', { className: 'dm-choice__text' }, op.text));
          })),
          d.rec ? h('div', { className: 'dm-decision__rec' }, h('p', { className: 'dm-overline' }, 'Recomendação'), h('p', null, d.rec)) : null,
          h('label', { className: 'dm-field' }, h('span', { className: 'dm-label' }, 'Comentário'),
            h('textarea', { className: 'dm-textarea', rows: 3, value: com[d.id] || '', 'data-decision': d.id,
              onChange: function (e) { var c = Object.assign({}, com); c[d.id] = e.target.value; set({ com: c }); } }))),
        h('footer', { className: 'dm-panel__footer' },
          h('button', { type: 'button', className: 'dm-btn dm-btn--ghost', disabled: !ans[d.id] && !(com[d.id] || '').trim(),
            onClick: function () { var a = Object.assign({}, ans), c = Object.assign({}, com); a[d.id] = undefined; c[d.id] = ''; set({ ans: a, com: c }); } }, 'Limpar'),
          h('button', { type: 'button', className: 'dm-btn dm-btn--primary', onClick: function () { set({ at: next }); } }, next === 'summary' ? 'Ver resumo' : 'Próxima')));
    }
    return { head: head, tabs: bar, body: body, text: all };
  }
  /* <src> */
  var VIVO = {"BaseCard":[["isExpanded","onToggleExpanded"]],"BaseContentCard":[["isSelected","onSelectionChange"]],"BaseEditableCard":[["isExpanded","onToggleExpanded"]],"BaseTabbedModal":[["selectedKey","onSelectedKeyChange"]],"CareTabs":[["selected","onChange"]],"Checkbox":[["isSelected","onValueChange"]],"CollapsibleGroupCard":[["isExpanded","onToggleExpanded"]],"DataCard":[["value","onInputChange"],["value","onNumericChange"],["value","onSelect"]],"FilterPopover":[["isOpen","onOpenChange"]],"Input":[["value","onValueChange"]],"InputField":[["value","onValueChange"]],"NavTabs":[["activeId","onSelectionChange"]],"NumericField":[["value","onValueChange"]],"RadioFilterPopover":[["value","onValueChange"]],"RegistroCard":[["isSelected","onSelectionChange"]],"SearchField":[["value","onChange"]],"SelectableChip":[["isSelected","onToggle"]],"Switch":[["isSelected","onValueChange"]],"Tabs":[["selectedKey","onSelectionChange"]],"WidgetCard":[["isExpanded","onToggleExpanded"]]};
  /* page: monta uma página didática a partir de um documento validado pelo plugin didatica.
     Abas fixas, na ordem: Aula, Motor, Campo de batalha, Na tela, Na mesa, Dúvidas, Leis, Roadmap (só as que o documento tem).
     Tudo corre numa coluna: lado a lado só quando o documento pede (antes/depois com `lado`).
     Motor e Campo são o modo Arquitetura que te pariu: o genérico em camadas e os casos reais que o atacam.
     A casca (abas, abertura, cards, Na mesa, Dúvidas, Leis, Roadmap) é deste DS. O miolo que representa o produto,
     a figura `dietflow` e o protótipo de Na tela, é montado com os componentes reais do DS do DietFlow
     (window.DietFlow, React 18), que o script embute só quando o documento os usa.
     Nenhum texto do documento vira HTML: tudo passa por esc() ou vira prop de componente. */
  var TONE = { neutro: '', accent: ' dm-badge--accent', sucesso: ' dm-badge--success', aviso: ' dm-badge--warning', perigo: ' dm-badge--danger', solido: ' dm-badge--solid', contorno: ' dm-badge--outline' };
  var GTONE = { neutro: 'var(--muted)', accent: 'var(--accent)', sucesso: 'var(--success)', aviso: 'var(--warning)', perigo: 'var(--danger)', b: 'var(--actor-b)', c: 'var(--actor-c)' };
  var TABS = [['aula', 'Aula'], ['motor', 'Motor'], ['campo', 'Campo de batalha'], ['tela', 'Na tela'], ['mesa', 'Na mesa'], ['duvidas', 'Dúvidas'], ['leis', 'Leis'], ['roadmap', 'Roadmap']];
  var EVID = { lido: ['Só leitura', ''], candidata: ['Candidata', ' dm-badge--outline'], dev: ['Em dev', ' dm-badge--success'], publicado: ['Publicado', ' dm-badge--success'] };
  var VERSAO = { recomendada: 'Versão recomendada', decidida: 'Versão decidida' };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function gt(t) { return GTONE[t] || GTONE.accent; }
  function ev(o) { var e = EVID[o && o.evidencia]; return e ? '<span class="dm-badge' + e[1] + '">' + e[0] + (o.ref ? ' · <span class="dm-ev__ref">' + esc(o.ref) + '</span>' : '') + '</span>' : ''; }
  function estados(m) { var o = {}; (m ? m.camadas : []).forEach(function (c, i) { c.estados.forEach(function (e) { o[e.id] = { camada: i, nome: e.nome, regra: e.regra }; }); }); return o; }
  function chipEstado(e) { return '<span class="dm-badge dm-badge--accent" title="' + esc(e.regra) + '">' + esc(e.nome) + '</span>'; }

  /* ---------- miolo: DS do DietFlow ---------- */
  var DF = [];
  function dfSlot(tree, cls) { DF.push(tree); return '<div class="dm-df df-root' + (cls || '') + '" data-df="' + (DF.length - 1) + '"></div>'; }
  function dfTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function noop() {}
  function isEl(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
    var k = Object.keys(v); return k.length === 1 && /^[A-Z]/.test(k[0]) && !!v[k[0]] && typeof v[k[0]] === 'object' && !Array.isArray(v[k[0]]);
  }
  function dfVal(v) {
    if (Array.isArray(v)) return v.map(function (x, i) { return isEl(x) ? dfNode(x, i) : dfVal(x); });
    if (isEl(v)) return dfNode(v);
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[k] = /^on[A-Z]/.test(k) && v[k] === true ? noop : dfVal(v[k]); }); return o; }
    return v;
  }
  function dfNode(n, key) {
    if (n == null || typeof n !== 'object') return n;
    if (Array.isArray(n)) return n.map(function (x, i) { return dfNode(x, i); });
    var name = Object.keys(n)[0], src = n[name], props = {}, R = window.React;
    var C = name.split('.').reduce(function (o, k) { return o && o[k]; }, window.DietFlow);
    if (!C) throw new Error('componente que o DS do DietFlow não tem: ' + name);
    Object.keys(src).forEach(function (k) { props[k] = /^on[A-Z]/.test(k) && src[k] === true ? noop : dfVal(src[k]); });
    if (VIVO[name]) return R.createElement(vivo(), { key: key, C: C, init: props, pares: VIVO[name] });
    if (key != null) props.key = key;
    return R.createElement(C, props);
  }
  /* O protótipo responde ao uso: o componente que tem par valor e evento (VIVO, tirado do index.d.ts do DS do DietFlow)
     guarda o valor e o evento o troca. Digitar, marcar, trocar de aba e abrir o filtro funcionam; o resto das ações não faz nada. */
  var Vivo = null;
  function vivo() {
    if (Vivo) return Vivo;
    var R = window.React;
    Vivo = function (p) {
      var s = R.useState(p.init), cur = s[0], set = s[1], props = Object.assign({}, cur);
      p.pares.forEach(function (par) {
        var vira = /^onToggle/.test(par[1]);
        if (vira && !(par[0] in p.init)) return; // sem o valor declarado, o componente decide o começo e cuida dele
        props[par[1]] = function (x) {
          set(function (c) { var o = Object.assign({}, c); o[par[0]] = vira ? !c[par[0]] : x && typeof x === 'object' && 'raw' in x ? x.value : x; return o; });
        };
      });
      return R.createElement(p.C, props);
    };
    return Vivo;
  }
  var Guard = null;
  function guard() {
    if (Guard) return Guard;
    var R = window.React;
    Guard = function (p) { R.Component.call(this, p); this.state = { e: null }; };
    Guard.prototype = Object.create(R.Component.prototype); Guard.prototype.constructor = Guard;
    Guard.getDerivedStateFromError = function (e) { return { e: e }; };
    Guard.prototype.render = function () { return this.state.e ? R.createElement('p', { className: 'dm-df__err' }, 'O protótipo não montou: ' + this.state.e.message) : this.props.children; };
    return Guard;
  }
  /* Figura não rouba foco. O modal do DS do DietFlow foca um botão quando monta e prende o foco dentro dele: a página abria
     rolada até o modal e, depois de usar o modal, o foco voltava para ele. Um miolo só recebe foco programático logo depois
     de um gesto da pessoa (clique ou tecla há menos de 600 ms) dentro dele mesmo. O foco que o navegador dá no clique e no
     Tab não passa por aqui. */
  var guarda = false;
  function semRoubo() {
    if (guarda) return; guarda = true;
    var gesto = 0, alvo = null, y = window.scrollY, x = window.scrollX;
    function miolo(el) { return el && el.closest ? el.closest('[data-df]') : null; }
    function pode(el) { var m = miolo(el); return !m || (m === alvo && Date.now() - gesto < 600); }
    ['pointerdown', 'keydown'].forEach(function (t) {
      document.addEventListener(t, function (e) { gesto = Date.now(); alvo = miolo(t === 'keydown' ? document.activeElement : e.target); }, true);
    });
    var focar = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function () { if (pode(this)) return focar.apply(this, arguments); };
    window.addEventListener('scroll', function () { y = window.scrollY; x = window.scrollX; }, { passive: true });
    document.addEventListener('focusin', function (e) {
      if (Date.now() - gesto < 600 || !miolo(e.target)) return;
      e.target.blur(); window.scrollTo(x, y);
    }, true);
  }
  function mountDf(scope) {
    var els = scope.querySelectorAll('[data-df]:not([data-on])');
    if (!els.length) return;
    semRoubo();
    if (!window.DietFlow || !window.ReactDOM) { [].forEach.call(els, function (el) { el.textContent = 'Falta o DS do DietFlow nesta página.'; }); return; }
    [].forEach.call(els, function (el) {
      el.setAttribute('data-on', ''); el.setAttribute('data-theme', dfTheme());
      var t = DF[+el.getAttribute('data-df')], kids;
      try { kids = Array.isArray(t) ? t.map(function (x, i) { return dfNode(x, i); }) : dfNode(t); }
      catch (e) { el.textContent = 'O protótipo não montou: ' + e.message; return; }
      window.ReactDOM.createRoot(el).render(window.React.createElement(guard(), null, kids));
    });
  }
  function followTheme(scope) {
    function sync() { [].forEach.call(scope.querySelectorAll('[data-df]'), function (el) { el.setAttribute('data-theme', dfTheme()); }); }
    if (window.matchMedia) { var mq = window.matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', sync); }
    if (window.MutationObserver) new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------- casca: figuras didáticas ---------- */
  function piece(p) {
    if (p.badge) return '<span class="dm-badge' + (TONE[p.tom] || '') + '">' + esc(p.badge) + '</span>';
    if (p.texto) return '<span class="dm-fig__txt">' + esc(p.texto) + '</span>';
    if (p.campo) return '<span class="dm-fig__kv"><b>' + esc(p.valor) + '</b><small>' + esc(p.campo) + '</small></span>';
    if (p.fantasma) return '<span class="dm-fig__skel" style="width:' + Math.max(8, Math.min(100, +p.fantasma)) + '%"></span>';
    if (p.icone) return icon(p.icone, 'c-muted');
    if (p.seta) return '<span class="dm-g-wire" aria-hidden="true"></span>';
    if (p.focal) { var d = String(p.focal).split('.'); return '<span class="dm-g dm-g-focal" style="--tone:' + gt(p.tom) + '"><b>' + esc(d[0]) + '</b>.<i>' + esc(d.slice(1).join('.')) + '</i></span>'; }
    if (p.core) return '<span class="dm-g dm-g-core" style="--tone:' + gt(p.tom || 'c') + '">' + esc(p.core) + '<i>.core</i></span>';
    if (p.gate) return '<span class="dm-g dm-g-gate" style="--tone:' + gt(p.tom) + '"><span class="dm-g-gate__tab">' + icon('play') + '</span>' + esc(p.gate) + '</span>';
    if (p.artefato) return '<span class="dm-g dm-g-artifact" style="--tone:' + gt(p.tom) + '"><span class="dm-g-artifact__ball">' + icon('file') + '</span><span class="dm-g-artifact__t">' + esc(p.artefato) + '</span></span>';
    if (p.secao) return '<span class="dm-g dm-g-section" style="--tone:' + gt(p.tom) + '">' + icon('house') + esc(p.secao[0]) + '<span class="dm-g-section__sep">›</span><i>' + esc(p.secao[1]) + '</i></span>';
    return '';
  }
  function fig(f, assets) {
    if (!f) return '';
    var cap = f.legenda ? '<span class="dm-fig__cap">' + esc(f.legenda) + '</span>' : '';
    if (f.dietflow) return '<div class="dm-fig dm-fig--df">' + cap + dfSlot(f.dietflow) + '</div>';
    if (f.print) {
      var src = (assets && assets[f.print]) || f.print, r = f.recorte;
      var marks = (f.marcas || []).map(function (m, i) { return '<span class="dm-print__mk" style="left:' + m.x + '%;top:' + m.y + '%">' + (i + 1) + '</span>'; }).join('');
      return '<div class="dm-fig">' + cap + '<div class="dm-print' + (r ? ' dm-print--crop" data-crop="' + r.join(',') : '') + '"><img src="' + esc(src) + '" alt="' + esc(f.alt || f.legenda || '') + '" loading="lazy">' + marks + '</div></div>';
    }
    if (f.pecas) return '<div class="dm-fig">' + cap + '<div class="dm-fig__row">' + f.pecas.map(piece).join('') + '</div></div>';
    if (f.passos) return '<div class="dm-fig">' + cap + '<div class="dm-fig__steps">' + f.passos.map(function (s) { return '<span class="dm-fig__step">' + esc(s) + '</span>'; }).join('<span class="dm-fig__arrow">›</span>') + '</div></div>';
    if (f.tabela) {
      var t = f.tabela, hi = t.destaque || [];
      return '<div class="dm-fig">' + cap + '<table class="dm-fig__table"><thead><tr>' + t.colunas.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        t.linhas.map(function (l, i) { return '<tr' + (hi.indexOf(i) >= 0 ? ' class="is-mark"' : '') + '>' + l.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }
    if (f.antes) {
      var rl = f.rotulos || ['Hoje', 'Proposta'];
      return '<div class="dm-fig">' + cap + '<div class="dm-fig__pair' + (f.lado ? ' dm-fig__pair--lado' : '') + '"><div><span class="dm-fig__cap">' + esc(rl[0]) + '</span>' + fig(f.antes, assets) + '</div><div><span class="dm-fig__cap">' + esc(rl[1]) + '</span>' + fig(f.depois, assets) + '</div></div></div>';
    }
    return '';
  }
  function cropPrints(root) {
    [].forEach.call(root.querySelectorAll('.dm-print--crop'), function (box) {
      var img = box.querySelector('img'), c = box.getAttribute('data-crop').split(',').map(Number);
      function fit() {
        var nw = img.naturalWidth, nh = img.naturalHeight; if (!nw) return;
        box.style.aspectRatio = (nw * c[2]) / (nh * c[3]);
        img.style.width = (10000 / c[2]) + '%'; img.style.left = (-100 * c[0] / c[2]) + '%'; img.style.top = (-100 * c[1] / c[3]) + '%';
      }
      if (img.complete) fit(); else img.addEventListener('load', fit);
    });
  }

  /* ---------- casca: o card e suas regiões, todas opcionais ---------- */
  function quadros(qs, assets) {
    return (qs || []).map(function (q) {
      return '<div class="dm-concept__frame">' + (q.titulo ? '<span class="dm-concept__ft">' + esc(q.titulo) + '</span>' : '') + fig(q.figura, assets) + (q.texto ? '<p class="dm-concept__fx">' + esc(q.texto) + '</p>' : '') + '</div>';
    }).join('');
  }
  function concept(c, assets) {
    var head = (c.titulo || c.rotulo) ? '<header class="dm-concept__head' + (c.icone ? '' : ' dm-concept__head--plain') + '">' + (c.icone ? '<span class="dm-concept__icon">' + icon(c.icone) + '</span>' : '') + '<div>' +
      (c.rotulo ? '<span class="dm-concept__kicker">' + esc(c.rotulo) + '</span>' : '') + (c.titulo ? '<h3 class="dm-concept__t">' + esc(c.titulo) + '</h3>' : '') +
      (c.sub ? '<p class="dm-concept__sub">' + esc(c.sub) + '</p>' : '') + '</div></header>' : '';
    var frames = quadros(c.quadros, assets);
    var foot = c.lead ? '<footer class="dm-concept__foot"><p class="dm-concept__lead">' + esc(c.lead) + '</p>' + (c.rest ? '<p class="dm-concept__rest">' + esc(c.rest) + '</p>' : '') + '</footer>' : '';
    var evRow = c.evidencia ? '<div class="dm-concept__ev">' + ev(c) + '</div>' : '';
    return '<article class="dm-concept' + (c.solto ? ' dm-concept--solto' : '') + '">' + evRow + head + frames + foot + '</article>';
  }
  function head(title, badge, desc) {
    return '<header class="dm-screenhead"><div class="dm-screenhead__main"><div class="dm-screenhead__row"><h2 class="dm-screenhead__title">' + esc(title) + '</h2>' +
      (badge ? '<span class="dm-badge">' + esc(badge) + '</span>' : '') + '</div>' + (desc ? '<p class="dm-screenhead__desc">' + esc(desc) + '</p>' : '') + '</div></header>';
  }

  /* ---------- abas ---------- */
  function aulaHtml(a, assets) {
    var open = '<header class="dm-open"><h1 class="dm-open__t">' + esc(a.tema) + '</h1>' +
      '<div class="dm-open__b"><p class="dm-overline">Onde estamos</p><p class="dm-open__p">' + esc(a.onde) + '</p></div>' +
      '<div class="dm-open__b"><p class="dm-overline">A pergunta</p><p class="dm-open__p dm-open__p--q">' + esc(a.pergunta) + '</p><ul class="dm-open__qs">' + a.perguntas.map(function (q) { return '<li>' + esc(q.p) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="dm-open__b"><p class="dm-overline">Ao fim, você consegue</p><ol class="dm-open__os">' + a.objetivos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol></div></header>';
    var cards = '<div class="dm-concepts">' + a.cards.map(function (c) { return concept(c, assets); }).join('') + '</div>';
    var close = '<section class="dm-close"><p class="dm-overline">As perguntas do começo</p><dl class="dm-close__l">' +
      a.perguntas.map(function (q) { return '<div><dt>' + esc(q.p) + '</dt><dd>' + esc(q.r) + '</dd></div>'; }).join('') + '</dl></section>';
    return '<div class="dm-aula">' + open + cards + close + '</div>';
  }
  /* Na tela é só a tela: o protótipo, que responde ao uso, e a versão. A explicação mora nas outras abas. */
  function telaHtml(t) {
    return '<div class="dm-tela"><span class="dm-badge dm-tela__v">' + VERSAO[t.versao] + '</span>' +
      t.quadros.map(function (q) { return dfSlot(q.prototipo, ' dm-df--tela'); }).join('') + '</div>';
  }
  function motorHtml(m, assets) {
    var layers = m.camadas.map(function (c, i) {
      return '<li class="dm-motor__layer"><div class="dm-motor__h"><span class="dm-motor__n">' + (i + 1) + '</span><div><h3 class="dm-motor__t">' + esc(c.nome) + '</h3><p class="dm-motor__faz">' + esc(c.faz) + '</p></div></div>' +
        '<ul class="dm-motor__states">' + c.estados.map(function (e) { return '<li class="dm-motor__state"><span class="dm-badge dm-badge--accent">' + esc(e.nome) + '</span><p>' + esc(e.regra) + '</p></li>'; }).join('') + '</ul>' +
        (c.figura ? fig(c.figura, assets) : '') + (c.exemplo ? '<p class="dm-motor__ex"><span class="dm-overline">Exemplo</span>' + esc(c.exemplo) + '</p>' : '') + '</li>';
    }).join('');
    var edge = m.fronteira ? '<div class="dm-motor__edge"><span class="dm-overline">Fronteira</span><h3 class="dm-motor__t">' + esc(m.fronteira.nome) + '</h3><p class="dm-motor__faz">' + esc(m.fronteira.faz) + '</p></div>' : '';
    return head(m.titulo, null, m.descricao) + '<div class="dm-motor"><ol class="dm-motor__layers">' + layers + '</ol>' + edge + '</div>';
  }
  function cena(x, est, assets) {
    var e = x.estado ? est[x.estado] : null;
    var tag = e ? chipEstado(e) : '<span class="dm-badge dm-badge--warning">Dúvida ' + esc(x.duvida) + '</span>';
    return '<article class="dm-concept dm-cena"><header class="dm-concept__head dm-concept__head--plain"><div><span class="dm-concept__kicker">Cena ' + esc(x.id) + '</span><h3 class="dm-concept__t">' + esc(x.titulo) + '</h3></div></header>' +
      '<div class="dm-concept__frame"><dl class="dm-step__kv"><dt>Gatilho</dt><dd>' + esc(x.gatilho) + '</dd><dt>Resultado</dt><dd>' + esc(x.resultado) + '</dd></dl>' + (x.figura ? fig(x.figura, assets) : '') + '</div>' +
      '<footer class="dm-concept__foot dm-cena__foot">' + tag + ev(x) + '</footer></article>';
  }
  function campoHtml(c, m, est, assets) {
    var groups = m.camadas.map(function (cam, i) { return { t: 'Camada ' + (i + 1) + ' · ' + cam.nome, cenas: c.cenas.filter(function (x) { return x.estado && est[x.estado] && est[x.estado].camada === i; }) }; });
    groups.push({ t: 'Não cabe no motor', cenas: c.cenas.filter(function (x) { return x.duvida != null; }) });
    return head(c.titulo || 'Campo de batalha', null, c.descricao) + groups.filter(function (g) { return g.cenas.length; }).map(function (g) {
      return '<section class="dm-campo__g"><p class="dm-overline">' + esc(g.t) + '</p><div class="dm-concepts">' + g.cenas.map(function (x) { return cena(x, est, assets); }).join('') + '</div></section>';
    }).join('');
  }
  /* Na mesa: o que a pessoa trouxe e não é decisão. A pergunta dela, a resposta logo no começo, a evidência em quadros,
     o que preocupa e, se terminar numa escolha, a Dúvida que a decide. Um item embaixo do outro, como os cards da Aula. */
  function mesaHtml(m, assets) {
    return head(m.titulo || 'Na mesa', null, m.descricao || 'O que você trouxe para a conversa: cada pergunta, a resposta e a evidência.') + '<div class="dm-concepts dm-mesa">' + m.itens.map(function (x) {
      var tags = ev(x) + (x.duvida != null ? '<span class="dm-badge dm-badge--warning">Decide na Dúvida ' + esc(x.duvida) + '</span>' : '') +
        (x.lei != null ? '<span class="dm-badge dm-badge--success">Já é a Lei ' + esc(x.lei) + '</span>' : '');
      return '<article class="dm-concept dm-mesa__item" id="mesa-' + esc(x.id) + '"><header class="dm-concept__head dm-concept__head--plain"><div><span class="dm-concept__kicker">Na mesa ' + esc(x.id) + '</span>' +
        '<h3 class="dm-concept__t">' + esc(x.pergunta) + '</h3><p class="dm-mesa__r">' + esc(x.resposta) + '</p></div></header>' + quadros(x.quadros, assets) +
        (x.preocupa || tags ? '<footer class="dm-concept__foot">' + (x.preocupa ? '<p class="dm-overline">O que preocupa</p><p class="dm-concept__rest">' + esc(x.preocupa) + '</p>' : '') +
          (tags ? '<div class="dm-cena__foot">' + tags + '</div>' : '') + '</footer>' : '') + '</article>';
    }).join('') + '</div>';
  }
  function leisHtml(l) {
    return head('Leis', null, 'O que já foi decidido, com a data e de onde veio.') + '<ol class="dm-laws">' + l.map(function (x, i) {
      return '<li class="dm-law"><span class="dm-law__d"><b class="dm-law__n">' + (i + 1) + '</b>' + esc(x.data) + '</span><p class="dm-law__r">' + esc(x.lei) + '</p><p class="dm-law__s">' + esc(x.fonte) + '</p></li>';
    }).join('') + '</ol>';
  }
  /* Roadmap: cada etapa é um goal que abre e fecha. Fechada, diz o que entrega e quando mexeu por último;
     aberta, traz quando está pronta, de quem depende, a prova, o fio de atualizações e as fontes (spec, plano, PR).
     Sem chips: o estado é o grupo e o marcador da etapa, a prova é uma frase. As feitas ficam recolhidas no fim. */
  var GRUPO = [['agora', 'Agora'], ['proximo', 'Próximas'], ['depois', 'Depois'], ['feito', 'Feitas']];
  var PROVA = { lido: 'Desenhado pela leitura, sem prova de uso', candidata: 'Provado numa candidata, ainda fora de dev', dev: 'Integrado em dev', publicado: 'No ar' };
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function fonteHtml(f, repo) {
    var ext = /^https:\/\//.test(f.link), href = ext ? f.link : (repo ? repo.replace(/\/+$/, '') + '/' + f.link : '');
    var corpo = icon(ext ? 'link' : 'file', 'dm-fonte__i') + '<span class="dm-fonte__t">' + esc(f.rotulo) + '</span><span class="dm-fonte__h">' + esc(ext ? f.link.replace(/^https:\/\/(www\.)?/, '') : f.link) + '</span>';
    return '<li>' + (href ? '<a class="dm-fonte" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + corpo + '</a>' : '<span class="dm-fonte">' + corpo + '</span>') + '</li>';
  }
  function fioHtml(us) {
    var item = function (u) { return '<li class="dm-fio__i"><time class="dm-fio__d">' + esc(u.data) + '</time><p class="dm-fio__t">' + esc(u.texto) + '</p></li>'; };
    var mais = us.slice(3);
    return '<ol class="dm-fio">' + us.slice(0, 3).map(item).join('') + '</ol>' + (mais.length ? '<details class="dm-fio__mais"><summary>' + (mais.length === 1 ? 'Mostrar a anterior' : 'Mostrar as ' + mais.length + ' anteriores') + '</summary><ol class="dm-fio">' + mais.map(item).join('') + '</ol></details>' : '');
  }
  function goalHtml(e, porId, repo) {
    var us = e.atualizacoes || [], fs = e.fontes || [], dep = e.depende || [];
    var meta = [dep.length ? 'Depende de ' + dep.join(', ') : '', us.length ? 'Atualizada em ' + us[0].data.slice(0, 5) : '', fs.length ? plural(fs.length, 'fonte', 'fontes') : ''].filter(Boolean).join(' · ');
    var kv = '<dt>Pronto quando</dt><dd>' + esc(e.pronto) + '</dd>' +
      (dep.length ? '<dt>Depende de</dt><dd class="dm-goal__deps">' + dep.map(function (d) { return '<a href="#etapa-' + esc(d) + '">' + esc(d) + (porId[d] ? ' · ' + esc(porId[d].titulo) : '') + '</a>'; }).join('') + '</dd>' : '') +
      (e.evidencia ? '<dt>Prova</dt><dd>' + PROVA[e.evidencia] + (e.ref ? ' · <span class="dm-ev__ref">' + esc(e.ref) + '</span>' : '') + '</dd>' : '');
    return '<details class="dm-goal dm-goal--' + esc(e.estado) + '" id="etapa-' + esc(e.id) + '"' + (e.estado === 'agora' ? ' open' : '') + '>' +
      '<summary class="dm-goal__sum"><span class="dm-goal__mk" aria-hidden="true">' + (e.estado === 'feito' ? icon('check') : '') + '</span>' +
      '<span class="dm-goal__main"><span class="dm-goal__top"><span class="dm-goal__id">' + esc(e.id) + '</span><span class="dm-goal__t">' + esc(e.titulo) + '</span></span>' +
      '<span class="dm-goal__e">' + esc(e.entrega) + '</span>' + (meta ? '<span class="dm-goal__meta">' + esc(meta) + '</span>' : '') + '</span>' + icon('chevron', 'dm-goal__chev') + '</summary>' +
      '<div class="dm-goal__body"><dl class="dm-step__kv">' + kv + '</dl>' +
      (us.length ? '<section class="dm-goal__sec"><p class="dm-overline">Atualizações</p>' + fioHtml(us) + '</section>' : '') +
      (fs.length ? '<section class="dm-goal__sec"><p class="dm-overline">Fontes</p><ul class="dm-fontes">' + fs.map(function (f) { return fonteHtml(f, repo); }).join('') + '</ul></section>' : '') + '</div></details>';
  }
  function roadHtml(r) {
    var porId = {}, feitas = 0, n = r.etapas.length;
    r.etapas.forEach(function (e) { porId[e.id] = e; if (e.estado === 'feito') feitas++; });
    var pct = Math.round(feitas / n * 100);
    var barra = '<div class="dm-progressbar dm-road__bar' + (feitas === n ? ' dm-progressbar--success' : '') + '" role="progressbar" aria-label="Etapas feitas" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + feitas + '">' +
      '<span class="dm-progressbar__label">Feitas</span><span class="dm-progressbar__out">' + feitas + ' de ' + n + '</span><span class="dm-progressbar__track"><span class="dm-progressbar__fill" style="width:' + pct + '%"></span></span></div>';
    return head(r.titulo, null, r.descricao) + barra + GRUPO.map(function (g) {
      var es = r.etapas.filter(function (e) { return e.estado === g[0]; });
      if (!es.length) return '';
      var lista = '<div class="dm-goals">' + es.map(function (e) { return goalHtml(e, porId, r.repo); }).join('') + '</div>';
      return g[0] === 'feito' ? '<details class="dm-road__g dm-road__feitas"><summary class="dm-overline">' + g[1] + ' · ' + es.length + '</summary>' + lista + '</details>'
        : '<section class="dm-road__g"><p class="dm-overline">' + g[1] + ' · ' + es.length + '</p>' + lista + '</section>';
    }).join('');
  }
  /* Um link para outra etapa abre a etapa (e o grupo das feitas, se for o caso) antes de rolar até ela. */
  function abreEtapa(root) {
    root.addEventListener('click', function (evt) {
      var a = evt.target.closest && evt.target.closest('a[href^="#etapa-"]'); if (!a) return;
      var alvo = document.getElementById(a.getAttribute('href').slice(1)); if (!alvo) return;
      evt.preventDefault();
      for (var n = alvo; n && n !== root; n = n.parentElement) if (n.tagName === 'DETAILS') n.open = true;
      alvo.scrollIntoView({ block: 'start', behavior: 'smooth' });
      var s = alvo.querySelector('summary'); if (s) s.focus({ preventScroll: true });
    });
  }

  function domH(tag, props) {
    var el = document.createElement(tag), kids = [].slice.call(arguments, 2); props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k]; if (v === null || v === undefined || v === false || k === 'key') return;
      if (k === 'className') el.className = v; else if (k === 'style') Object.assign(el.style, v);
      else if (k === 'dangerouslySetInnerHTML') el.innerHTML = v.__html; else if (k === 'onClick') el.addEventListener('click', v);
      else if (k === 'onChange') el.addEventListener('input', v); else if (k === 'value') el.value = v;
      else if (k === 'rows') el.rows = v; else if (k === 'disabled') { if (v) el.disabled = true; } else el.setAttribute(k, v === true ? '' : v);
    });
    (function add(c) { c.forEach(function (x) { if (x == null || x === false) return; if (Array.isArray(x)) add(x); else el.appendChild(typeof x === 'object' ? x : document.createTextNode(String(x))); }); })(kids);
    return el;
  }

  function page(root, doc) {
    var assets = doc.assets || {}, KEY = 'didatica:' + doc.id, est = estados(doc.motor);
    DF = [];
    var tabs = TABS.filter(function (t) { return doc[t[0]]; });
    var st = { tab: tabs[0][0] };
    try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
    if (!doc[st.tab]) st.tab = tabs[0][0];
    if (!st.ans && doc.duvidas) st.ans = {};
    var items = doc.duvidas ? doc.duvidas.itens.map(function (d) {
      return { id: d.id, short: d.curto, q: d.pergunta, rec: d.recomendacao,
        ctx: '<div class="dm-bento__cell"><p class="dm-overline">O caso</p><p>' + esc(d.caso) + '</p>' + fig(d.figura, assets) + '</div><div class="dm-bento__cell"><p class="dm-overline">Por que importa</p><p>' + esc(d.importa) + '</p></div>',
        opts: d.opcoes.map(function (o) { return { key: o.chave, title: o.titulo, fig: fig(o.figura, assets), text: o.efeito, rec: !!o.recomendada }; }) };
    }) : [];
    root.className = 'dm-doc';
    root.innerHTML = '<div class="dm-doc__in"><div class="dm-doc__top"><p class="dm-doc__title">' + esc(doc.titulo) + '</p><div class="dm-tabs" role="tablist" data-tabs></div></div>' +
      (doc.aula ? '<section class="dm-doc__sec" data-sec="aula">' + aulaHtml(doc.aula, assets) + '</section>' : '') +
      (doc.motor ? '<section class="dm-doc__sec" data-sec="motor">' + motorHtml(doc.motor, assets) + '</section>' : '') +
      (doc.campo && doc.motor ? '<section class="dm-doc__sec" data-sec="campo">' + campoHtml(doc.campo, doc.motor, est, assets) + '</section>' : '') +
      (doc.tela ? '<section class="dm-doc__sec" data-sec="tela">' + telaHtml(doc.tela) + '</section>' : '') +
      (doc.mesa ? '<section class="dm-doc__sec" data-sec="mesa">' + mesaHtml(doc.mesa, assets) + '</section>' : '') +
      (doc.duvidas ? '<section class="dm-doc__sec dm-decision-host" data-sec="duvidas"><div data-d="head"></div><div data-d="tabs"></div><div data-d="body"></div></section>' : '') +
      (doc.leis ? '<section class="dm-doc__sec" data-sec="leis">' + leisHtml(doc.leis) + '</section>' : '') +
      (doc.roadmap ? '<section class="dm-doc__sec" data-sec="roadmap">' + roadHtml(doc.roadmap) + '</section>' : '') + '</div>';
    cropPrints(root); mountDf(root); followTheme(root); if (doc.roadmap) abreEtapa(root);
    function save() { try { localStorage.setItem(KEY, JSON.stringify({ tab: st.tab, ans: st.ans, com: st.com, at: st.at })); } catch (e) {} }
    function set(p) { var moved = p.tab && p.tab !== st.tab; Object.assign(st, p); save(); draw(); if (moved) window.scrollTo(0, 0); }
    function draw() {
      var bar = root.querySelector('[data-tabs]'); bar.hidden = tabs.length < 2;
      bar.replaceChildren.apply(bar, tabs.map(function (t) { return domH('button', { type: 'button', role: 'tab', 'aria-selected': String(st.tab === t[0]), className: 'dm-tab', onClick: function () { set({ tab: t[0] }); } }, t[1]); }));
      [].forEach.call(root.querySelectorAll('[data-sec]'), function (s) { s.hidden = s.getAttribute('data-sec') !== st.tab; });
      if (doc.duvidas) {
        var a = document.activeElement, keep = a && a.getAttribute && a.getAttribute('data-decision') === String(st.at || items[0].id) ? a.selectionStart : null;
        var r = decision(st, set, domH, items, { title: doc.duvidas.titulo || 'Dúvidas', desc: doc.duvidas.descricao, header: doc.titulo });
        var sec = root.querySelector('[data-sec="duvidas"]');
        sec.querySelector('[data-d="head"]').replaceChildren(r.head);
        sec.querySelector('[data-d="tabs"]').replaceChildren(r.tabs);
        sec.querySelector('[data-d="body"]').replaceChildren(r.body);
        cropPrints(sec); mountDf(sec);
        if (keep !== null) { var ta = root.querySelector('[data-decision]'); if (ta) { ta.focus(); ta.setSelectionRange(keep, keep); } }
      }
    }
    draw();
    return { state: st, set: set };
  }
  /* </src> */
  var classes = {"Window": "dm-window", "Node": "dm-node", "Terminal": "dm-term", "Glyph": "dm-glyph", "Skeleton": "dm-skel", "TileGrid": "dm-tiles", "StatusPill": "dm-pill", "Check": "dm-check", "StepDots": "dm-steps", "CompareBar": "dm-compare", "Metric": "dm-t-display", "Dial": "dm-dial-arc", "Timeline": "dm-lanes", "Connector": "dm-wire", "Brace": "dm-brace", "Focus": "dm-zone", "Ruler": "dm-ruler", "Waffle": "dm-waffle", "Plate": "dm-plate", "Bins": "dm-bins", "Matrix": "dm-matrix", "Fork": "dm-fork", "Flow": "dm-flow", "Stairs": "dm-stairs", "Sheet": "dm-fields", "Lesson": "dm-lesson", "Button": "dm-btn", "Badge": "dm-badge", "Tabs": "dm-tabs", "Choice": "dm-choices", "Field": "dm-field", "ProgressBar": "dm-progressbar", "Panel": "dm-panel", "Bento": "dm-bento", "ScreenHeader": "dm-screenhead", "Decision": "dm-decision", "Goal": "dm-goal", "GraphPieces": "dm-g", "Concept": "dm-concept", "Figure": "dm-fig", "Tela": "dm-tela", "Laws": "dm-laws", "Page": "dm-doc", "Motor": "dm-motor", "Campo": "dm-cena", "Mesa": "dm-mesa"};
  var api = { icon: icon, icons: Object.keys(PATHS), classes: classes, decision: decision, page: page, figure: fig, mount: mountDf };
  Object.keys(classes).forEach(function (k) { api[k] = { className: classes[k] }; });
  window.Didatica = api;
})();
