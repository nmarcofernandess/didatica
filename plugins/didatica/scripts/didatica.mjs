#!/usr/bin/env node
// didatica: confere e monta uma página didática (Aula, Na tela, Dúvidas, Leis, Roadmap) a partir de um JSON.
//   node didatica.mjs novo <doc.json>              começa um documento a partir do molde (references/molde.json)
//   node didatica.mjs check <doc.json>             confere o contrato; sai com 1 se algo passa do limite
//   node didatica.mjs build <doc.json> [-o saida]  confere e monta um HTML único (DS, dados e prints embutidos)
//   node didatica.mjs icones                       lista os nomes de ícone que o campo `icone` aceita
// O contrato está em references/contrato.md. Os limites abaixo são a fonte: o texto do contrato os repete.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(HERE, '..', 'ds', 'dist');
const DFDIR = path.join(HERE, '..', 'ds', 'dietflow');
const MOLDE = path.join(HERE, '..', 'references', 'molde.json');
const DFNOMES = new Set(JSON.parse(fs.readFileSync(path.join(DFDIR, 'componentes.json'), 'utf8')));
const ICONS = (() => { const g = {}; new Function('window', fs.readFileSync(path.join(DIST, 'didatica.js'), 'utf8'))(g); return g.Didatica.icons; })();

const BANIDAS = ['incrível', 'revolucionário', 'revolucionária', 'simplesmente', 'basicamente', 'obviamente', 'perfeito', 'perfeita', 'poderoso', 'poderosa', 'robusto', 'robusta', 'mágica', 'mágico', 'claramente', 'certamente'];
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
    so(f, p, ['antes', 'depois', 'rotulos', 'legenda']);
    if (nivel > 0) return err(p, 'antes/depois não se aninha');
    if (!f.depois) err(`${p}.depois`, 'obrigatório junto com antes');
    figura(f.antes, `${p}.antes`, ctx, 1); figura(f.depois, `${p}.depois`, ctx, 1);
    if (f.rotulos !== undefined) { lista(f.rotulos, `${p}.rotulos`, 2, 2).forEach((r, i) => txt(r, `${p}.rotulos[${i}]`, 3)); }
  }
}

function checkAula(a, p, ctx) {
  so(a, p, ['tema', 'onde', 'pergunta', 'perguntas', 'objetivos', 'cards']);
  txt(a.tema, `${p}.tema`, 10, { afirma: true }); txt(a.onde, `${p}.onde`, 30); txt(a.pergunta, `${p}.pergunta`, 25);
  lista(a.perguntas, `${p}.perguntas`, 1, 3).forEach((q, i) => { so(q, `${p}.perguntas[${i}]`, ['p', 'r']); txt(q.p, `${p}.perguntas[${i}].p`, 10, { pergunta: true }); txt(q.r, `${p}.perguntas[${i}].r`, 25); });
  lista(a.objetivos, `${p}.objetivos`, 2, 4).forEach((o, i) => txt(o, `${p}.objetivos[${i}]`, 14));
  const cards = lista(a.cards, `${p}.cards`, 3, 12);
  cards.forEach((c, i) => {
    const q = `${p}.cards[${i}]`; if (!so(c, q, ['icone', 'rotulo', 'titulo', 'sub', 'quadros', 'lead', 'rest', 'solto'])) return;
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
    if (c.quadros !== undefined) lista(c.quadros, `${q}.quadros`, 1, 3).forEach((f, j) => { so(f, `${q}.quadros[${j}]`, ['titulo', 'figura', 'texto']); n += txt(f.titulo, `${q}.quadros[${j}].titulo`, 6, { opt: true }) + txt(f.texto, `${q}.quadros[${j}].texto`, 20, { opt: true }); figura(f.figura, `${q}.quadros[${j}].figura`, ctx); });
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
function checkTela(t, p, ctx, leis) {
  // O protótipo idealizado: a versão recomendada ou decidida, com o DS do DietFlow, obedecendo às Leis.
  so(t, p, ['titulo', 'versao', 'descricao', 'quadros']);
  txt(t.titulo, `${p}.titulo`, 8, { afirma: true }); txt(t.descricao, `${p}.descricao`, 25);
  if (!['recomendada', 'decidida'].includes(t.versao)) err(`${p}.versao`, '"recomendada" (a opção recomendada nas Dúvidas) ou "decidida" (o que as Leis já fecharam)');
  if (t.versao === 'recomendada' && !ctx.duvidas) err(`${p}.versao`, 'recomendada pede as Dúvidas com a opção recomendada; sem Dúvidas, a versão é a decidida');
  let total = 0;
  lista(t.quadros, `${p}.quadros`, 1, 4).forEach((q, i) => {
    const r = `${p}.quadros[${i}]`; if (!so(q, r, ['titulo', 'prototipo', 'fatos'])) return; txt(q.titulo, `${r}.titulo`, 6);
    ctx.df = true; dfArvore(q.prototipo, `${r}.prototipo`, { n: 0 });
    if (q.fatos !== undefined) lista(q.fatos, `${r}.fatos`, 1, 4).forEach((f, j) => {
      total += 1; const s = `${r}.fatos[${j}]`; so(f, s, ['titulo', 'texto', 'lei']);
      txt(f.titulo, `${s}.titulo`, 6); txt(f.texto, `${s}.texto`, 20);
      if (f.lei !== undefined && !(Number.isInteger(f.lei) && Array.isArray(leis) && f.lei >= 1 && f.lei <= leis.length)) err(`${s}.lei`, 'número de uma lei da aba Leis (1 é a primeira)');
    });
  });
  if (total > 10) err(p, `${total} fatos (máx. 10 na aba)`);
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
function checkLeis(l, p) {
  lista(l, p, 1, 30).forEach((x, i) => {
    const q = `${p}[${i}]`; so(x, q, ['data', 'lei', 'fonte']);
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(x.data || '')) err(`${q}.data`, 'dd/mm/aaaa');
    txt(x.lei, `${q}.lei`, 20); txt(x.fonte, `${q}.fonte`, 16);
  });
}
function checkRoadmap(r, p) {
  so(r, p, ['titulo', 'descricao', 'etapas']); txt(r.titulo, `${p}.titulo`, 6, { afirma: true }); txt(r.descricao, `${p}.descricao`, 16);
  lista(r.etapas, `${p}.etapas`, 1, 12).forEach((e, i) => {
    const q = `${p}.etapas[${i}]`; so(e, q, ['id', 'titulo', 'quem', 'estado', 'entrega', 'depende', 'pronto']);
    if (!/^[A-Za-z0-9.]{1,4}$/.test(e.id || '')) err(`${q}.id`, 'até 4 caracteres: E1, E2b');
    txt(e.titulo, `${q}.titulo`, 6, { afirma: true });
    lista(e.quem, `${q}.quem`, 1, 3).forEach((w, j) => txt(w, `${q}.quem[${j}]`, 2));
    if (!['feito', 'agora', 'proximo', 'depois'].includes(e.estado)) err(`${q}.estado`, 'feito, agora, proximo ou depois');
    txt(e.entrega, `${q}.entrega`, 30); txt(e.depende, `${q}.depende`, 10, { opt: true }); txt(e.pronto, `${q}.pronto`, 20);
  });
}
// O molde ensina a forma com textos que descrevem cada campo. Um documento que ainda tem um desses textos
// (de duas palavras para cima, em qualquer campo, inclusive no miolo) não foi escrito: o check aponta onde.
let moldeTextos;
function textosDoMolde() {
  if (!moldeTextos) {
    moldeTextos = new Set();
    const walk = (v) => { if (typeof v === 'string') { if (words(v) >= 2) moldeTextos.add(v.trim().toLowerCase()); } else if (Array.isArray(v)) v.forEach(walk); else if (isObj(v)) Object.values(v).forEach(walk); };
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
  if (!so(doc, 'doc', ['didatica', 'molde', 'id', 'titulo', 'aula', 'tela', 'duvidas', 'leis', 'roadmap'])) return errs.slice();
  const ehMolde = !!ctx.arquivo && path.resolve(ctx.arquivo) === MOLDE;
  if (doc.molde !== undefined && !(doc.molde === true && ehMolde)) err('doc.molde', 'campo só do molde do plugin; o comando novo já o tira');
  if (!ehMolde) sobrasDoMolde(doc);
  if (doc.didatica !== 1) err('doc.didatica', 'use 1 (versão do contrato)');
  if (!/^[a-z0-9-]{3,40}$/.test(doc.id || '')) err('doc.id', 'minúsculas e hífen, 3 a 40 caracteres');
  txt(doc.titulo, 'doc.titulo', 6, { afirma: true });
  if (!['aula', 'tela', 'duvidas', 'leis', 'roadmap'].some((k) => doc[k])) err('doc', 'pelo menos uma aba: aula, tela, duvidas, leis ou roadmap');
  if (doc.aula) checkAula(doc.aula, 'aula', ctx);
  ctx.duvidas = !!doc.duvidas;
  if (doc.tela) checkTela(doc.tela, 'tela', ctx, doc.leis);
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
// Copia o molde para começar um documento: o id sai do nome do arquivo. Nunca escreve por cima.
function novo(file) {
  if (fs.existsSync(file)) { console.error(`já existe: ${file}. O novo não escreve por cima.`); process.exit(1); }
  const id = path.basename(file, '.json').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  if (id.length < 3 || id === 'molde') { console.error('dê ao arquivo o nome do assunto, com 3 letras ou mais (vira o id)'); process.exit(1); }
  const doc = JSON.parse(fs.readFileSync(MOLDE, 'utf8')); delete doc.molde; doc.id = id;
  fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(doc, null, 2)}\n`);
  console.log(`ok: ${file} (id ${id}), copiado do molde com todas as abas.
  1. Tire as abas e os blocos que o assunto não pede. Sem a aba duvidas, Na tela usa "versao": "decidida".
  2. Troque cada texto pelo conteúdo real. O check aponta todo texto que ainda é do molde.
  3. node <plugin>/scripts/didatica.mjs check ${file}`);
}
function report(e) { console.error(`${e.length} ${e.length === 1 ? 'problema' : 'problemas'} no contrato:`); e.forEach((x) => console.error(`  - ${x}`)); }

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, file, ...rest] = process.argv.slice(2);
  if (cmd === 'icones') { console.log(ICONS.join('\n')); process.exit(0); }
  if (!['novo', 'check', 'build'].includes(cmd) || !file) { console.error('uso: didatica.mjs novo|check|build <doc.json> [-o saida.html]  |  didatica.mjs icones'); process.exit(2); }
  if (cmd === 'novo') novo(file);
  else if (cmd === 'check') { const e = check(JSON.parse(fs.readFileSync(file, 'utf8')), path.dirname(path.resolve(file)), { dir: path.dirname(path.resolve(file)), arquivo: file }); if (e.length) { report(e); process.exit(1); } console.log('ok: o documento cumpre o contrato'); }
  else build(file, rest[0] === '-o' ? rest[1] : undefined);
}
