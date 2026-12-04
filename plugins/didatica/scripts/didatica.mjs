#!/usr/bin/env node
// didatica: confere e monta uma página didática (Aula, Motor, Campo de batalha, Na tela, Na mesa, Dúvidas, Leis, Roadmap) a partir de um JSON.
//   node didatica.mjs novo <doc.json> --abas a,b   começa um documento a partir do molde, só com as abas aprovadas no bootstrap
//   node didatica.mjs check <doc.json>             confere o contrato; sai com 1 se algo passa do limite
//   node didatica.mjs build <doc.json> [-o saida]  confere e monta um HTML único (DS, dados e prints embutidos)
//   node didatica.mjs icones [--dietflow]          lista os ícones da casca (campo `icone`) ou, com --dietflow, os do DS do DietFlow
// Os limites abaixo são a fonte: os playbooks de cada aba (skills/didatica/playbooks/) e references/contrato.md os repetem.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(HERE, '..', 'ds', 'dist');
const DFDIR = path.join(HERE, '..', 'ds', 'dietflow');
const MOLDE = path.join(HERE, '..', 'references', 'molde.json');
const DFNOMES = new Set(JSON.parse(fs.readFileSync(path.join(DFDIR, 'componentes.json'), 'utf8')));
// Os ícones que o DS do DietFlow desenha: o mesmo dietflow.js que a página embute, lido uma vez e só se o documento usa ícone.
// Ícone fora da lista vira um círculo genérico na tela.
let dfIcones;
function iconesDietFlow() {
  if (!dfIcones) { const c = { console }; c.window = c; c.self = c; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(DFDIR, 'dietflow.js'), 'utf8'), c); dfIcones = new Set(c.DietFlow.ICON_NAMES); }
  return dfIcones;
}
const ICONS = (() => { const g = {}; new Function('window', fs.readFileSync(path.join(DIST, 'didatica.js'), 'utf8'))(g); return g.Didatica.icons; })();

const BANIDAS = ['incrível', 'revolucionário', 'revolucionária', 'simplesmente', 'basicamente', 'obviamente', 'perfeito', 'perfeita', 'poderoso', 'poderosa', 'robusto', 'robusta', 'mágica', 'mágico', 'claramente', 'certamente'];
const ABAS = ['aula', 'motor', 'campo', 'tela', 'mesa', 'duvidas', 'leis', 'roadmap'];
// Quanto a afirmação foi provada. Só dev e publicado ficam verdes; ler o código desenha, não prova.
const EVID = ['lido', 'candidata', 'dev', 'publicado'];
const TONS = ['neutro', 'accent', 'sucesso', 'aviso', 'perigo', 'solido', 'contorno', 'b', 'c'];
const errs = [];
const err = (p, m) => errs.push(`${p}: ${m}`);
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);

function txt(v, p, max, o = {}) {
  if (v === undefined || v === null || v === '') { if (!o.opt) err(p, 'obrigatório'); return 0; }
  if (typeof v !== 'string') { err(p, 'tem de ser texto'); return 0; }
  const n = words(v);
  if (n > max) err(p, `${n} palavras (máx. ${max}). Corte para o essencial.`);
  if (/[<>]/.test(v)) err(p, 'sem HTML: escreva só o texto');
  if (/\n/.test(v)) err(p, 'uma linha só');
  if (/!/.test(v)) err(p, 'sem exclamação');
  if (/\p{Extended_Pictographic}/u.test(v)) err(p, 'sem emoji');
  const low = v.toLowerCase();
  BANIDAS.forEach((b) => { if (new RegExp(`(^|[^\\p{L}])${b}([^\\p{L}]|$)`, 'u').test(low)) err(p, `palavra vazia: "${b}"`); });
  if (o.pergunta && !v.trim().endsWith('?')) err(p, 'é uma pergunta: termina em "?"');
  if (o.afirma && /[?.]$/.test(v.trim())) err(p, 'título afirma: sem "?" e sem ponto final');
  return n;
}
function lista(v, p, min, max) {
  if (!Array.isArray(v)) { err(p, 'tem de ser uma lista'); return []; }
  if (v.length < min || v.length > max) err(p, `${v.length} itens (de ${min} a ${max})`);
  return v;
}
function evid(o, q, obrig) {
  if (o.evidencia === undefined) { if (obrig) err(`${q}.evidencia`, `obrigatório: ${EVID.join(', ')}`); if (o.ref !== undefined) err(`${q}.ref`, 'a ref acompanha a evidencia'); return; }
  if (!EVID.includes(o.evidencia)) return err(`${q}.evidencia`, `um de ${EVID.join(', ')}`);
  txt(o.ref, `${q}.ref`, 4, { opt: true });
  if (o.evidencia !== 'lido' && (o.ref === undefined || o.ref === '')) err(`${q}.ref`, `${o.evidencia} pede a ref que prova: SHA, PR ou endereço`);
}
function so(o, p, chaves) { if (!isObj(o)) { err(p, 'tem de ser um objeto'); return false; } Object.keys(o).forEach((k) => { if (!chaves.includes(k)) err(`${p}.${k}`, 'campo que o contrato não tem'); }); return true; }

const PECAS = { badge: 3, texto: 5, campo: 3, fantasma: 0, icone: 0, seta: 0, focal: 0, core: 1, gate: 2, artefato: 1, secao: 0 };
function peca(x, p) {
  if (!isObj(x)) return err(p, 'peça é um objeto com uma forma');
  const forma = Object.keys(x).filter((k) => k in PECAS);
  if (forma.length !== 1) return err(p, `uma forma por peça: ${Object.keys(PECAS).join(', ')}`);
  const k = forma[0];
  so(x, p, [k, 'tom', 'valor']);
  if (x.tom && !TONS.includes(x.tom)) err(`${p}.tom`, `um de ${TONS.join(', ')}`);
  if (k === 'campo') { txt(x.campo, `${p}.campo`, 3); txt(x.valor, `${p}.valor`, 4); return; }
  if (x.valor !== undefined) err(`${p}.valor`, 'só a peça campo tem valor');
  if (k === 'fantasma') { if (!(x.fantasma > 0 && x.fantasma <= 100)) err(`${p}.fantasma`, 'largura de 1 a 100'); return; }
  if (k === 'icone') { if (!ICONS.includes(x.icone)) err(`${p}.icone`, `um de: ${ICONS.join(', ')}`); return; }
  if (k === 'seta') { if (x.seta !== true) err(`${p}.seta`, 'use true'); return; }
  if (k === 'focal') { if (!/^[a-z0-9-]+\.[a-z0-9.-]+$/.test(x.focal || '')) err(`${p}.focal`, 'dono.função, em minúsculas'); return; }
  if (k === 'secao') { if (!Array.isArray(x.secao) || x.secao.length !== 2) return err(`${p}.secao`, '["Proof", "Parte"]'); txt(x.secao[0], `${p}.secao[0]`, 2); txt(x.secao[1], `${p}.secao[1]`, 2); return; }
  txt(x[k], `${p}.${k}`, PECAS[k]);
}
// Miolo: árvore de componentes do DS do DietFlow. Elemento = {"Nome": {props}}; filhos em props.children.
// Ações (on*) recebem true e viram função vazia. Sem className, style nem HTML: o DS se configura, não se redesenha.
const DFPROIBIDAS = ['className', 'style', 'dangerouslySetInnerHTML'];
const DFSO_EL = ['ref', 'key']; // a página põe a key; dentro de um dado (statusChips[].key) o nome é livre
const ehEl = (v) => isObj(v) && Object.keys(v).length === 1 && /^[A-Z]/.test(Object.keys(v)[0]) && isObj(Object.values(v)[0]);
function dfArvore(v, p, cont) {
  const els = Array.isArray(v) ? v : [v];
  if (!els.length) return err(p, 'pelo menos um componente');
  els.forEach((e, i) => { if (!ehEl(e)) err(Array.isArray(v) ? `${p}[${i}]` : p, 'componente do DS do DietFlow: {"Nome": {props}}'); else dfEl(e, Array.isArray(v) ? `${p}[${i}]` : p, cont); });
  if (cont.n > 40) err(p, `${cont.n} componentes (máx. 40): mostre só a parte da tela que importa`);
}
function dfEl(e, p, cont) {
  const nome = Object.keys(e)[0]; cont.n += 1;
  if (!DFNOMES.has(nome)) return err(`${p}.${nome}`, 'o DS do DietFlow não tem esse componente; os nomes estão em ds/dietflow/componentes.json');
  dfProps(e[nome], `${p}.${nome}`, cont, true);
}
function dfProps(o, p, cont, el = false) {
  Object.entries(o).forEach(([k, v]) => {
    const q = `${p}.${k}`;
    if (DFPROIBIDAS.includes(k)) return err(q, 'o miolo usa o DS do DietFlow como ele é: sem className, style ou HTML');
    if (el && DFSO_EL.includes(k)) return err(q, 'a página põe key e ref sozinha');
    if (/^on[A-Z]/.test(k)) { if (v !== true) err(q, 'ação: use true (vira uma função vazia)'); return; }
    dfValor(v, q, cont);
  });
}
function dfValor(v, q, cont) {
  if (typeof v === 'string') {
    const n = words(v);
    if (n > 24) err(q, `${n} palavras (máx. 24 por texto do protótipo)`);
    if (/[<>]/.test(v)) err(q, 'sem HTML: escreva só o texto');
    if (/\p{Extended_Pictographic}/u.test(v)) err(q, 'sem emoji');
    if (/^lucide:/.test(v) && !iconesDietFlow().has(v.slice(7))) err(q, `o DS do DietFlow não tem o ícone ${v}: a tela mostraria um círculo. Os nomes: node didatica.mjs icones --dietflow`);
    return;
  }
  if (Array.isArray(v)) return v.forEach((x, i) => dfValor(x, `${q}[${i}]`, cont));
  if (ehEl(v)) return dfEl(v, q, cont);
  if (isObj(v)) return dfProps(v, q, cont);
  if (v !== null && !['number', 'boolean'].includes(typeof v)) err(q, 'texto, número, booleano, lista, objeto ou componente');
}

function figura(f, p, ctx, nivel = 0) {
  if (!isObj(f)) return err(p, 'figura é um objeto');
  const formas = ['dietflow', 'print', 'pecas', 'tabela', 'passos', 'antes'].filter((k) => k in f);
  if (formas.length !== 1) return err(p, 'uma forma por figura: dietflow, print, pecas, tabela, passos ou antes/depois');
  if (f.legenda !== undefined) txt(f.legenda, `${p}.legenda`, 8);
  const k = formas[0];
  if (k === 'dietflow') { so(f, p, ['dietflow', 'legenda']); ctx.df = true; dfArvore(f.dietflow, `${p}.dietflow`, { n: 0 }); return; }
  if (k === 'print') {
    so(f, p, ['print', 'recorte', 'marcas', 'legenda', 'alt']);
    if (typeof f.print !== 'string') return err(`${p}.print`, 'caminho do print, relativo ao JSON');
    if (ctx.dir && !fs.existsSync(path.resolve(ctx.dir, f.print))) err(`${p}.print`, `arquivo não encontrado: ${f.print}`);
    if (!/\.(png|jpe?g|webp)$/i.test(f.print)) err(`${p}.print`, 'png, jpg ou webp');
    if (f.recorte !== undefined) {
      const r = f.recorte;
      if (!Array.isArray(r) || r.length !== 4 || r.some((n) => typeof n !== 'number' || n < 0 || n > 100) || r[0] + r[2] > 100 || r[1] + r[3] > 100 || r[2] < 5 || r[3] < 5) err(`${p}.recorte`, '[x, y, largura, altura] em % da imagem, dentro dela');
    }
    if (f.alt !== undefined) txt(f.alt, `${p}.alt`, 16);
    if (f.marcas !== undefined) lista(f.marcas, `${p}.marcas`, 1, 4).forEach((m, i) => { so(m, `${p}.marcas[${i}]`, ['x', 'y']); if (!(m.x >= 0 && m.x <= 100 && m.y >= 0 && m.y <= 100)) err(`${p}.marcas[${i}]`, 'x e y em % do quadro'); });
    return;
  }
  if (k === 'pecas') { so(f, p, ['pecas', 'legenda']); lista(f.pecas, `${p}.pecas`, 1, 8).forEach((x, i) => peca(x, `${p}.pecas[${i}]`)); return; }
  if (k === 'passos') { so(f, p, ['passos', 'legenda']); lista(f.passos, `${p}.passos`, 2, 5).forEach((s, i) => txt(s, `${p}.passos[${i}]`, 4)); return; }
  if (k === 'tabela') {
    so(f, p, ['tabela', 'legenda']); const t = f.tabela; if (!so(t, `${p}.tabela`, ['colunas', 'linhas', 'destaque'])) return;
    const cols = lista(t.colunas, `${p}.tabela.colunas`, 1, 4); cols.forEach((c, i) => txt(c, `${p}.tabela.colunas[${i}]`, 3));
    lista(t.linhas, `${p}.tabela.linhas`, 1, 5).forEach((l, i) => {
      if (!Array.isArray(l) || l.length !== cols.length) return err(`${p}.tabela.linhas[${i}]`, `${cols.length} células, uma por coluna`);
      l.forEach((c, j) => txt(c, `${p}.tabela.linhas[${i}][${j}]`, 4));
    });
    if (t.destaque !== undefined) lista(t.destaque, `${p}.tabela.destaque`, 1, 2).forEach((n) => { if (!(Number.isInteger(n) && n >= 0 && n < (t.linhas || []).length)) err(`${p}.tabela.destaque`, 'índice de linha existente'); });
    return;
  }
  if (k === 'antes') {
    so(f, p, ['antes', 'depois', 'rotulos', 'legenda', 'lado']);
    if (f.lado !== undefined && f.lado !== true) err(`${p}.lado`, 'use true para pôr lado a lado, ou não use o campo: o padrão é um embaixo do outro');
    if (nivel > 0) return err(p, 'antes/depois não se aninha');
    if (!f.depois) err(`${p}.depois`, 'obrigatório junto com antes');
    figura(f.antes, `${p}.antes`, ctx, 1); figura(f.depois, `${p}.depois`, ctx, 1);
    if (f.rotulos !== undefined) { lista(f.rotulos, `${p}.rotulos`, 2, 2).forEach((r, i) => txt(r, `${p}.rotulos[${i}]`, 3)); }
  }
}

// Quadro: a figura com título e texto opcionais. Aula e Na mesa usam o mesmo, um embaixo do outro.
function quadros(v, p, ctx) {
  let n = 0;
  lista(v, p, 1, 3).forEach((f, j) => { const q = `${p}[${j}]`; so(f, q, ['titulo', 'figura', 'texto']); n += txt(f.titulo, `${q}.titulo`, 6, { opt: true }) + txt(f.texto, `${q}.texto`, 20, { opt: true }); figura(f.figura, `${q}.figura`, ctx); });
  return n;
}
function checkAula(a, p, ctx) {
  so(a, p, ['tema', 'onde', 'pergunta', 'perguntas', 'objetivos', 'cards']);
  txt(a.tema, `${p}.tema`, 10, { afirma: true }); txt(a.onde, `${p}.onde`, 30); txt(a.pergunta, `${p}.pergunta`, 25);
  lista(a.perguntas, `${p}.perguntas`, 1, 3).forEach((q, i) => { so(q, `${p}.perguntas[${i}]`, ['p', 'r']); txt(q.p, `${p}.perguntas[${i}].p`, 10, { pergunta: true }); txt(q.r, `${p}.perguntas[${i}].r`, 25); });
  lista(a.objetivos, `${p}.objetivos`, 2, 4).forEach((o, i) => txt(o, `${p}.objetivos[${i}]`, 14));
  const cards = lista(a.cards, `${p}.cards`, 3, 12);
  cards.forEach((c, i) => {
    const q = `${p}.cards[${i}]`; if (!so(c, q, ['icone', 'rotulo', 'titulo', 'sub', 'quadros', 'lead', 'rest', 'solto', 'evidencia', 'ref'])) return;
    evid(c, q, false);
    // Regiões opcionais: cabeçalho (rotulo, titulo, sub), quadros, rodapé (lead, rest). O card tem só as que precisa.
    if (c.icone !== undefined && !ICONS.includes(c.icone)) err(`${q}.icone`, `um de: ${ICONS.join(', ')}`);
    if (c.icone !== undefined && !c.titulo) err(`${q}.icone`, 'o ícone acompanha o título; sem título, tire o ícone');
    if (c.sub !== undefined && !c.titulo) err(`${q}.sub`, 'o subtítulo complementa o título; sem título, não há subtítulo');
    if (c.rest !== undefined && !c.lead) err(`${q}.rest`, 'o rest complementa o lead; sem lead, não há rest');
    if (c.solto !== undefined && c.solto !== true) err(`${q}.solto`, 'use true para tirar a moldura, ou não use o campo');
    const temQ = Array.isArray(c.quadros) && c.quadros.length > 0;
    if (!c.titulo && !temQ) err(q, 'o card precisa de título ou de figura');
    if (c.titulo && !temQ && !c.lead) err(q, 'título sozinho não é card: junte com a ideia vizinha ou mostre a figura');
    let n = txt(c.rotulo, `${q}.rotulo`, 3, { opt: true }) + txt(c.titulo, `${q}.titulo`, 10, { afirma: true, opt: true }) + txt(c.sub, `${q}.sub`, 16, { opt: true });
    if (c.quadros !== undefined) n += quadros(c.quadros, `${q}.quadros`, ctx);
    n += txt(c.lead, `${q}.lead`, 10, { opt: true }) + txt(c.rest, `${q}.rest`, 22, { opt: true });
    if (n > 90) err(q, `${n} palavras no card (máx. 90). Um card, uma ideia.`);
  });
  // nenhum termo aparece antes do card que o explica
  cards.forEach((c, j) => {
    if (!c || !c.rotulo) return; const termo = c.rotulo.toLowerCase();
    const re = new RegExp(`(^|[^\\p{L}])${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'u');
    cards.slice(0, j).forEach((b, i) => {
      const s = [b.titulo, b.sub, b.lead, b.rest, ...(b.quadros || []).map((f) => `${f.titulo || ''} ${f.texto || ''}`)].join(' ').toLowerCase();
      if (re.test(s)) err(`${p}.cards[${i}]`, `usa "${c.rotulo}" antes do card ${j + 1}, que o explica`);
    });
  });
}
function checkTela(t, p, ctx) {
  // Na tela é só a tela: o protótipo idealizado, com o DS do DietFlow, que responde ao uso. Sem texto da casca.
  ['titulo', 'descricao'].filter((k) => k in t).forEach((k) => err(`${p}.${k}`, 'Na tela não tem texto: o que explica a tela vai na Aula, no Motor ou nas Leis'));
  so(t, p, ['versao', 'quadros', 'titulo', 'descricao']);
  if (!['recomendada', 'decidida'].includes(t.versao)) err(`${p}.versao`, '"recomendada" (a opção recomendada nas Dúvidas) ou "decidida" (o que as Leis já fecharam)');
  if (t.versao === 'recomendada' && !ctx.duvidas) err(`${p}.versao`, 'recomendada pede as Dúvidas com a opção recomendada; sem Dúvidas, a versão é a decidida');
  lista(t.quadros, `${p}.quadros`, 1, 4).forEach((q, i) => {
    const r = `${p}.quadros[${i}]`; if (!isObj(q)) return err(r, 'tem de ser um objeto');
    ['titulo', 'fatos'].filter((k) => k in q).forEach((k) => err(`${r}.${k}`, 'Na tela não tem texto: o quadro é só o protótipo; a regra vai nas Leis ou no Motor'));
    so(q, r, ['prototipo', 'titulo', 'fatos']);
    ctx.df = true; dfArvore(q.prototipo, `${r}.prototipo`, { n: 0 });
  });
}
// Na mesa: o que a pessoa trouxe para a conversa e não é decisão. Uma pergunta dela por item, a resposta numa linha,
// a evidência em quadros e o que preocupa. Quando termina numa escolha, o item aponta a Dúvida que a decide.
function checkMesa(m, p, ctx, duvidas, nLeis) {
  so(m, p, ['titulo', 'descricao', 'itens']);
  txt(m.titulo, `${p}.titulo`, 4, { opt: true }); txt(m.descricao, `${p}.descricao`, 25, { opt: true });
  const ids = new Set();
  lista(m.itens, `${p}.itens`, 1, 12).forEach((x, i) => {
    const q = `${p}.itens[${i}]`; if (!so(x, q, ['id', 'pergunta', 'resposta', 'quadros', 'preocupa', 'duvida', 'lei', 'evidencia', 'ref'])) return;
    if (!/^[0-9A-Za-z.]{1,6}$/.test(String(x.id || ''))) err(`${q}.id`, 'curto: 1, 1.1, 2b'); if (ids.has(x.id)) err(`${q}.id`, 'repetido'); ids.add(x.id);
    let n = txt(x.pergunta, `${q}.pergunta`, 16, { pergunta: true }) + txt(x.resposta, `${q}.resposta`, 25);
    if (typeof x.resposta === 'string' && x.resposta.trim().endsWith('?')) err(`${q}.resposta`, 'a resposta afirma: sem "?"');
    n += quadros(x.quadros, `${q}.quadros`, ctx);
    n += txt(x.preocupa, `${q}.preocupa`, 30, { opt: true });
    if (x.duvida !== undefined && !(duvidas && duvidas.has(String(x.duvida)))) err(`${q}.duvida`, duvidas ? 'id de um item das Dúvidas' : 'o item que termina numa escolha aponta a Dúvida que a decide: crie a aba Dúvidas');
    if (x.lei !== undefined && !(Number.isInteger(x.lei) && x.lei >= 1 && x.lei <= nLeis)) err(`${q}.lei`, nLeis ? `o número de uma Lei, de 1 a ${nLeis}` : 'o item que uma lei já responde aponta a Lei: crie a aba Leis');
    if (x.duvida !== undefined && x.lei !== undefined) err(q, 'um destino só: a Dúvida que decide, a Lei que já responde, ou nenhum');
    evid(x, q, false);
    if (n > 140) err(q, `${n} palavras no item (máx. 140). Uma pergunta, uma resposta; o assunto inteiro vai para a Aula.`);
  });
}
function checkDuvidas(d, p, ctx) {
  so(d, p, ['titulo', 'descricao', 'itens']);
  txt(d.titulo, `${p}.titulo`, 4, { opt: true }); txt(d.descricao, `${p}.descricao`, 25, { opt: true });
  const ids = new Set();
  lista(d.itens, `${p}.itens`, 1, 12).forEach((x, i) => {
    const q = `${p}.itens[${i}]`; if (!so(x, q, ['id', 'curto', 'pergunta', 'caso', 'importa', 'figura', 'opcoes', 'recomendacao'])) return;
    if (!/^[0-9A-Za-z.]{1,6}$/.test(String(x.id || ''))) err(`${q}.id`, 'curto: 9, 9.1, 3b'); if (ids.has(x.id)) err(`${q}.id`, 'repetido'); ids.add(x.id);
    let n = txt(x.curto, `${q}.curto`, 3) + txt(x.pergunta, `${q}.pergunta`, 16, { pergunta: true }) + txt(x.caso, `${q}.caso`, 30) + txt(x.importa, `${q}.importa`, 30);
    if (x.figura !== undefined) figura(x.figura, `${q}.figura`, ctx);
    const ops = lista(x.opcoes, `${q}.opcoes`, 2, 4);
    ops.forEach((o, j) => {
      const r = `${q}.opcoes[${j}]`; so(o, r, ['chave', 'titulo', 'figura', 'efeito', 'recomendada']);
      if (o.chave !== 'ABCD'[j]) err(`${r}.chave`, `"${'ABCD'[j]}" (em ordem)`);
      n += txt(o.titulo, `${r}.titulo`, 6, { afirma: true }) + txt(o.efeito, `${r}.efeito`, 22);
      figura(o.figura, `${r}.figura`, ctx);
      if (o.recomendada !== undefined && typeof o.recomendada !== 'boolean') err(`${r}.recomendada`, 'true ou false');
    });
    const rec = ops.filter((o) => o && o.recomendada === true);
    if (rec.length !== 1) err(`${q}.opcoes`, `exatamente uma recomendada (tem ${rec.length})`);
    n += txt(x.recomendacao, `${q}.recomendacao`, 30);
    if (rec.length === 1 && typeof x.recomendacao === 'string' && !x.recomendacao.startsWith(`${rec[0].chave}:`)) err(`${q}.recomendacao`, `começa com "${rec[0].chave}:", a opção recomendada`);
    if (n > 170) err(q, `${n} palavras na dúvida (máx. 170). Leve o contexto para a Aula.`);
  });
}
// Motor: o genérico em camadas, o que cada uma faz e os estados que trata. Nomes de módulo entram como exemplo.
function checkMotor(m, p, ctx) {
  const estados = new Map();
  if (!so(m, p, ['titulo', 'descricao', 'camadas', 'fronteira'])) return estados;
  txt(m.titulo, `${p}.titulo`, 8, { afirma: true }); txt(m.descricao, `${p}.descricao`, 25);
  lista(m.camadas, `${p}.camadas`, 1, 6).forEach((c, i) => {
    const q = `${p}.camadas[${i}]`; if (!so(c, q, ['nome', 'faz', 'estados', 'exemplo', 'figura'])) return;
    txt(c.nome, `${q}.nome`, 3, { afirma: true }); txt(c.faz, `${q}.faz`, 16); txt(c.exemplo, `${q}.exemplo`, 12, { opt: true });
    if (c.figura !== undefined) figura(c.figura, `${q}.figura`, ctx);
    lista(c.estados, `${q}.estados`, 1, 5).forEach((e, j) => {
      const r = `${q}.estados[${j}]`; if (!so(e, r, ['id', 'nome', 'regra'])) return;
      if (!/^[a-z0-9-]{2,30}$/.test(e.id || '')) err(`${r}.id`, 'minúsculas e hífen: lista-mudou');
      else if (estados.has(e.id)) err(`${r}.id`, 'repetido no Motor');
      else estados.set(e.id, { camada: i, nome: e.nome, regra: e.regra });
      txt(e.nome, `${r}.nome`, 4, { afirma: true }); txt(e.regra, `${r}.regra`, 20);
    });
  });
  if (estados.size > 16) err(`${p}.camadas`, `${estados.size} estados (máx. 16): o motor que precisa de mais está fazendo o trabalho dos módulos`);
  if (m.fronteira !== undefined && so(m.fronteira, `${p}.fronteira`, ['nome', 'faz'])) { txt(m.fronteira.nome, `${p}.fronteira.nome`, 3, { afirma: true }); txt(m.fronteira.faz, `${p}.fronteira.faz`, 16); }
  return estados;
}
// Campo de batalha: cada cena é um caso real que ataca o motor e cai num estado dele, ou vai decidir nas Dúvidas.
function checkCampo(c, p, ctx, estados, duvidas) {
  if (!so(c, p, ['titulo', 'descricao', 'cenas'])) return;
  txt(c.titulo, `${p}.titulo`, 6, { afirma: true, opt: true }); txt(c.descricao, `${p}.descricao`, 25, { opt: true });
  const ids = new Set();
  lista(c.cenas, `${p}.cenas`, 1, 16).forEach((x, i) => {
    const q = `${p}.cenas[${i}]`; if (!so(x, q, ['id', 'titulo', 'gatilho', 'resultado', 'figura', 'estado', 'duvida', 'evidencia', 'ref'])) return;
    if (!/^[0-9A-Za-z.]{1,6}$/.test(String(x.id || ''))) err(`${q}.id`, 'curto: 3, 3.1, 4b'); if (ids.has(x.id)) err(`${q}.id`, 'repetido'); ids.add(x.id);
    txt(x.titulo, `${q}.titulo`, 8, { afirma: true }); txt(x.gatilho, `${q}.gatilho`, 16); txt(x.resultado, `${q}.resultado`, 20);
    if (x.figura !== undefined) figura(x.figura, `${q}.figura`, ctx);
    if ((x.estado === undefined) === (x.duvida === undefined)) err(q, 'a cena cai num estado do Motor (estado) ou, se nenhum serve, é um rio novo e vai decidir nas Dúvidas (duvida)');
    else if (x.estado !== undefined && !(estados && estados.has(x.estado))) err(`${q}.estado`, 'id de um estado declarado no Motor. Se nenhum serve, amplie o Motor ou leve a cena às Dúvidas');
    else if (x.duvida !== undefined && !(duvidas && duvidas.has(String(x.duvida)))) err(`${q}.duvida`, duvidas ? 'id de um item das Dúvidas' : 'a cena que não cabe no Motor vai decidir nas Dúvidas: crie a aba');
    evid(x, q, true);
  });
}
function checkLeis(l, p) {
  lista(l, p, 1, 30).forEach((x, i) => {
    const q = `${p}[${i}]`; so(x, q, ['data', 'lei', 'fonte']);
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(x.data || '')) err(`${q}.data`, 'dd/mm/aaaa');
    txt(x.lei, `${q}.lei`, 20); txt(x.fonte, `${q}.fonte`, 16);
  });
}
const dataNum = (d) => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d || ''); return m ? Number(m[3] + m[2] + m[1]) : null; };
function link(v, q) {
  if (typeof v !== 'string' || !v) return err(q, 'obrigatório: endereço https ou caminho no repositório');
  if (/\s/.test(v)) return err(q, 'sem espaços');
  if (/^https:\/\/[^/\s]+\.[^/\s]+/.test(v)) return;
  if (/^[a-z]+:/i.test(v)) return err(q, 'endereço começa com https://');
  if (v.startsWith('/') || v.split('/').includes('..')) err(q, 'caminho relativo à raiz do repositório, sem "/" no começo e sem ".."');
}
function checkRoadmap(r, p) {
  so(r, p, ['titulo', 'descricao', 'repo', 'etapas']); txt(r.titulo, `${p}.titulo`, 6, { afirma: true }); txt(r.descricao, `${p}.descricao`, 16);
  if (r.repo !== undefined && !/^https:\/\/[^/\s]+\.[^\s]+$/.test(r.repo)) err(`${p}.repo`, 'endereço https da pasta do repositório onde os caminhos das fontes começam: https://github.com/dono/repo/blob/dev');
  const etapas = lista(r.etapas, `${p}.etapas`, 1, 12), ids = etapas.map((e) => isObj(e) && e.id);
  etapas.forEach((e, i) => {
    const q = `${p}.etapas[${i}]`; if (!so(e, q, ['id', 'titulo', 'estado', 'entrega', 'depende', 'pronto', 'evidencia', 'ref', 'atualizacoes', 'fontes'])) return;
    evid(e, q, false);
    if (e.estado === 'feito' && !['dev', 'publicado'].includes(e.evidencia)) err(`${q}.evidencia`, 'feito pede a entrega integrada: dev ou publicado, com a ref. Provado só na candidata ainda é agora');
    if (!/^[A-Za-z0-9.]{1,4}$/.test(e.id || '')) err(`${q}.id`, 'até 4 caracteres: E1, E2b');
    else if (ids.indexOf(e.id) !== i) err(`${q}.id`, `repete o id ${e.id}`);
    txt(e.titulo, `${q}.titulo`, 6, { afirma: true });
    if (!['feito', 'agora', 'proximo', 'depois'].includes(e.estado)) err(`${q}.estado`, 'feito, agora, proximo ou depois');
    txt(e.entrega, `${q}.entrega`, 30); txt(e.pronto, `${q}.pronto`, 20);
    if (e.depende !== undefined) lista(e.depende, `${q}.depende`, 1, 6).forEach((d, j) => {
      if (d === e.id) err(`${q}.depende[${j}]`, 'a etapa não depende de si mesma');
      else if (!ids.includes(d)) err(`${q}.depende[${j}]`, `o id de outra etapa deste roadmap (${[...new Set(ids.filter(Boolean))].join(', ')})`);
    });
    if (e.atualizacoes !== undefined) {
      let antes = null;
      lista(e.atualizacoes, `${q}.atualizacoes`, 1, 20).forEach((u, j) => {
        const w = `${q}.atualizacoes[${j}]`; if (!so(u, w, ['data', 'texto'])) return;
        const n = dataNum(u.data);
        if (n === null) err(`${w}.data`, 'dd/mm/aaaa');
        else if (antes !== null && n > antes) err(`${w}.data`, 'a mais nova vem primeiro');
        if (n !== null) antes = n;
        txt(u.texto, `${w}.texto`, 40);
      });
    }
    if (e.fontes !== undefined) lista(e.fontes, `${q}.fontes`, 1, 8).forEach((f, j) => {
      const w = `${q}.fontes[${j}]`; if (!so(f, w, ['rotulo', 'link'])) return;
      txt(f.rotulo, `${w}.rotulo`, 4); link(f.link, `${w}.link`);
    });
  });
}
// O molde ensina a forma com textos que descrevem cada campo. Um documento que ainda tem um desses textos
// (de duas palavras para cima, ou um link e um caminho do molde, em qualquer campo, inclusive no miolo) não foi escrito: o check aponta onde.
let moldeTextos;
function textosDoMolde() {
  if (!moldeTextos) {
    moldeTextos = new Set();
    const walk = (v) => { if (typeof v === 'string') { if (words(v) >= 2 || /^https:\/\//.test(v) || /^[a-z][\w-]*\/\S*\.[a-z]+$/i.test(v)) moldeTextos.add(v.trim().toLowerCase()); } else if (Array.isArray(v)) v.forEach(walk); else if (isObj(v)) Object.values(v).forEach(walk); };
    walk(JSON.parse(fs.readFileSync(MOLDE, 'utf8')));
  }
  return moldeTextos;
}
function sobrasDoMolde(doc) {
  const molde = textosDoMolde();
  const walk = (v, p) => {
    if (typeof v === 'string') { if (molde.has(v.trim().toLowerCase())) err(p, 'texto do molde: escreva o conteúdo deste documento'); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
    else if (isObj(v)) Object.entries(v).forEach(([k, x]) => walk(x, p ? `${p}.${k}` : typeof x === 'string' ? `doc.${k}` : k));
  };
  walk(doc, '');
  if (doc.id === 'molde') err('doc.id', 'o id do molde: dê o id deste documento');
}
export function check(doc, dir, ctx = { dir }) {
  errs.length = 0;
  if (!so(doc, 'doc', ['didatica', 'molde', 'id', 'titulo', ...ABAS])) return errs.slice();
  const ehMolde = !!ctx.arquivo && path.resolve(ctx.arquivo) === MOLDE;
  if (doc.molde !== undefined && !(doc.molde === true && ehMolde)) err('doc.molde', 'campo só do molde do plugin; o comando novo já o tira');
  if (!ehMolde) sobrasDoMolde(doc);
  if (doc.didatica !== 1) err('doc.didatica', 'use 1 (versão do contrato)');
  if (!/^[a-z0-9-]{3,40}$/.test(doc.id || '')) err('doc.id', 'minúsculas e hífen, 3 a 40 caracteres');
  txt(doc.titulo, 'doc.titulo', 6, { afirma: true });
  if (!ABAS.some((k) => doc[k])) err('doc', `pelo menos uma aba: ${ABAS.join(', ')}`);
  if (!!doc.motor !== !!doc.campo) err(doc.motor ? 'doc.campo' : 'doc.motor', 'Motor e Campo de batalha andam juntos: o motor se prova no campo, e o campo ataca um motor');
  if (doc.aula) checkAula(doc.aula, 'aula', ctx);
  ctx.duvidas = !!doc.duvidas;
  const estados = doc.motor ? checkMotor(doc.motor, 'motor', ctx) : null;
  const duvidaIds = doc.duvidas && Array.isArray(doc.duvidas.itens) ? new Set(doc.duvidas.itens.map((x) => String(x && x.id))) : null;
  if (doc.campo) checkCampo(doc.campo, 'campo', ctx, estados, duvidaIds);
  if (doc.tela) checkTela(doc.tela, 'tela', ctx);
  if (doc.mesa) checkMesa(doc.mesa, 'mesa', ctx, duvidaIds, Array.isArray(doc.leis) ? doc.leis.length : 0);
  if (doc.duvidas) checkDuvidas(doc.duvidas, 'duvidas', ctx);
  if (doc.leis) checkLeis(doc.leis, 'leis');
  if (doc.roadmap) checkRoadmap(doc.roadmap, 'roadmap');
  return errs.slice();
}

function prints(doc) {
  const out = new Set(); const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (isObj(v)) { if (typeof v.print === 'string') out.add(v.print); Object.values(v).forEach(walk); } };
  walk(doc); return [...out];
}
function build(file, outFile) {
  const dir = path.dirname(path.resolve(file)); const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
  const ctx = { dir, arquivo: file }; const e = check(doc, dir, ctx); if (e.length) { report(e); process.exit(1); }
  const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };
  doc.assets = Object.fromEntries(prints(doc).map((p) => [p, `data:${MIME[p.split('.').pop().toLowerCase()]};base64,${fs.readFileSync(path.resolve(dir, p)).toString('base64')}`]));
  const css = fs.readFileSync(path.join(DIST, 'didatica.css'), 'utf8').replace(/<\/style/gi, '<\\/style');
  const js = fs.readFileSync(path.join(DIST, 'didatica.js'), 'utf8');
  // O miolo do DietFlow (React 18, componentes, tokens e fontes) só entra quando o documento o usa.
  const dfCss = ctx.df ? `<style>${fs.readFileSync(path.join(DFDIR, 'dietflow.css'), 'utf8').replace(/<\/style/gi, '<\\/style')}</style>\n` : '';
  const dfJs = ctx.df ? `<script>${fs.readFileSync(path.join(DFDIR, 'dietflow.js'), 'utf8')}</script>\n` : '';
  const data = JSON.stringify(doc).replace(/</g, '\\u003c');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const html = `<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${esc(doc.titulo)}</title>\n<style>${css}</style>\n${dfCss}</head>\n<body style="margin:0">\n<div id="didatica"></div>\n${dfJs}<script>${js}</script>\n<script>Didatica.page(document.getElementById('didatica'), ${data});</script>\n</body>\n</html>\n`;
  const out = outFile || path.join(dir, `${doc.id}.html`);
  fs.writeFileSync(out, html);
  console.log(`ok: ${out} (${Math.round(html.length / 1024)} KB, ${Object.keys(doc.assets).length} prints${ctx.df ? ', DS do DietFlow embutido' : ''})`);
}
// Copia o molde com as abas que o bootstrap aprovou: o id sai do nome do arquivo. Nunca escreve por cima.
function novo(file, abasArg) {
  if (!abasArg) { console.error(`o novo pede as abas aprovadas na proposta: --abas ${ABAS.join(',')} (só as que o assunto pede)`); process.exit(2); }
  const abas = abasArg.split(',').map((x) => x.trim()).filter(Boolean);
  const fora = abas.filter((x) => !ABAS.includes(x));
  if (fora.length) { console.error(`aba que o contrato não tem: ${fora.join(', ')}. As abas são ${ABAS.join(', ')}`); process.exit(2); }
  if (abas.includes('motor') !== abas.includes('campo')) { console.error('motor e campo andam juntos: são o modo Arquitetura que te pariu'); process.exit(2); }
  if (fs.existsSync(file)) { console.error(`já existe: ${file}. O novo não escreve por cima.`); process.exit(1); }
  const id = path.basename(file, '.json').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  if (id.length < 3 || id === 'molde') { console.error('dê ao arquivo o nome do assunto, com 3 letras ou mais (vira o id)'); process.exit(1); }
  const doc = JSON.parse(fs.readFileSync(MOLDE, 'utf8')); delete doc.molde; doc.id = id;
  ABAS.filter((k) => !abas.includes(k)).forEach((k) => delete doc[k]);
  // O que o molde liga entre abas sai junto com a aba que saiu.
  if (doc.tela && !doc.duvidas) doc.tela.versao = 'decidida';
  if (doc.campo && !doc.duvidas) doc.campo.cenas = doc.campo.cenas.filter((c) => c.duvida === undefined);
  if (doc.mesa) doc.mesa.itens.forEach((x) => { if (!doc.duvidas) delete x.duvida; if (!doc.leis) delete x.lei; });
  fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(doc, null, 2)}\n`);
  console.log(`ok: ${file} (id ${id}), do molde, com ${ABAS.filter((k) => doc[k]).join(', ')}.
  1. Tire os blocos e as formas que o assunto não pede; o playbook de cada aba diz o que vai em cada campo.
  2. Troque cada texto pelo conteúdo real. O check aponta todo texto que ainda é do molde.
  3. node <plugin>/scripts/didatica.mjs check ${file}`);
}
function report(e) { console.error(`${e.length} ${e.length === 1 ? 'problema' : 'problemas'} no contrato:`); e.forEach((x) => console.error(`  - ${x}`)); }

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, file, ...rest] = process.argv.slice(2);
  if (cmd === 'icones') { console.log((file === '--dietflow' ? [...iconesDietFlow()].map((n) => `lucide:${n}`) : ICONS).join('\n')); process.exit(0); }
  if (!['novo', 'check', 'build'].includes(cmd) || !file) { console.error('uso: didatica.mjs novo <doc.json> --abas aula,leis  |  check|build <doc.json> [-o saida.html]  |  icones [--dietflow]'); process.exit(2); }
  if (cmd === 'novo') novo(file, rest[0] === '--abas' ? rest[1] : undefined);
  else if (cmd === 'check') { const e = check(JSON.parse(fs.readFileSync(file, 'utf8')), path.dirname(path.resolve(file)), { dir: path.dirname(path.resolve(file)), arquivo: file }); if (e.length) { report(e); process.exit(1); } console.log('ok: o documento cumpre o contrato'); }
  else build(file, rest[0] === '-o' ? rest[1] : undefined);
}
