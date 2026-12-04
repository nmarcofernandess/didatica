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
