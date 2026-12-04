/** Didática Minimalista — peças de cena em HTML + CSS (classes `dm-*` de bundle.css). Sem React. */
export type IconName =
  | 'check' | 'clock' | 'bolt' | 'lock' | 'ticket' | 'window' | 'bug' | 'flask' | 'cloud' | 'brush'
  | 'pencil' | 'file' | 'note' | 'terminal' | 'mail' | 'search' | 'chart' | 'card' | 'image' | 'layout'
  | 'store' | 'palette' | 'userplus' | 'user' | 'forbid' | 'merge' | 'hammer' | 'sun' | 'moon' | 'link' | 'chevron' | 'hourglass';

export interface Didatica {
  /** Devolve o SVG de traço do ícone como string, com a classe `dm-icon` (+ `extraClass`, ex.: `"c-blue dm-icon--sm"`). */
  icon(name: IconName, extraClass?: string): string;
  icons: IconName[];
  /** Classe raiz de cada peça. */
  classes: Record<string, string>;
}

export interface WindowProps { chrome?: boolean; title?: string; float?: boolean }
export interface NodeProps { actor: 'a' | 'b' | 'person'; label: string; size?: 'md' | 'lg' | 'stack' }
export interface TerminalProps { lines: string[] }
export interface GlyphProps { actor: 'a' | 'b'; size?: 'sm' | 'md' | 'lg' }
export interface SkeletonProps { widths: number[]; strongFirst?: boolean }
export interface TileGridProps { tiles: { icon: IconName; category: 'blue' | 'green' | 'amber' | 'purple' | 'coral' }[] }
export interface StatusPillProps { tone?: 'ok' | 'risk' | 'merge' | 'focus'; label: string; icon?: IconName }
export interface CheckProps { state: 'ok' | 'muted' | 'running' | 'pending' | 'blocked'; size?: 'md' | 'lg' }
export interface StepDotsProps { total: number; done: number }
export interface CompareBarProps { rows: { label: string; start: number; width: number; value?: string; unit?: string }[] }
export interface MetricProps { value: string; caption?: string }
export interface DialProps { degrees: number; label?: string }
export interface TimelineProps { lanes: { chips: { at: number; icon: IconName }[] }[]; now?: number }
export interface ConnectorProps { kind?: 'neutral' | 'a' | 'flow' | 'blocked' }
export interface BraceProps { kind?: 'range' | 'funnel'; label?: string }
export interface FocusProps { kind?: 'risk' | 'focus' | 'dim' }

/** Papéis categóricos: A = accent, B = actor-b, C = actor-c, ghost = não entra / não se escreve. */
export type Role = 'a' | 'b' | 'c' | 'ghost';
export interface RulerProps { cut: number; pin?: number; cutLabel?: string; pinLabel?: string; ends?: [string, string]; inverted?: boolean; mini?: boolean }
export interface WaffleProps { total: number; part: number; role?: 'a' | 'b'; label: string }
export interface PlateProps { base: string; mark?: string; noMarkReason?: string }
export interface BinsProps { columns?: 2 | 3 | 4; bins: { role: Role; label: string; items: { term: string; owner?: string }[] }[] }
export interface MatrixProps { cols: [string, string]; rows: { head: string; sub?: string; cells: [{ role: Role; label: string; tags: string[] }, { role: Role; label: string; tags: string[] }] }[] }
export interface ForkProps { from: string; to: string[] }
export interface FlowProps { input: string; steps: { question: string; yes: { role: Role; label: string } }[]; otherwise: string }
export interface StairsProps { steps: [StairStep, StairStep, StairStep] }
export interface StairStep { who: string; what: string; values: { label: string; role?: Role }[] }
export interface SheetProps { fields: { label: string; value?: string }[]; readers?: { cols: string[]; rows: { label: string; marks: ('y' | 'h' | '')[] }[] } }
export interface LessonProps { scenes: { question: string; take: string }[] }

/* ---------- Controles (anatomia HeroUI v3, CSS puro) ---------- */
export interface ButtonProps { variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline' | 'danger'; size?: 'sm' | 'md' | 'lg'; iconOnly?: boolean; disabled?: boolean }
export interface BadgeProps { tone?: 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'solid'; outline?: boolean; size?: 'md' | 'lg'; label: string }
export interface TabsProps { tabs: { id: string; label: string; done?: boolean; aux?: IconName }[]; selected: string }
export interface ChoiceProps { options: { key: string; title: string; fig?: string; text: string; recommended?: boolean }[]; value?: string /* vazio é permitido */ }
export interface FieldProps { label: string; description?: string; control: 'textarea' }
export interface ProgressBarProps { label: string; value: number; max: number; tone?: 'accent' | 'success' }
export interface PanelProps { title: string; description?: string; action?: unknown; footer?: unknown; variant?: 'default' | 'secondary' }
export interface BentoProps { columns?: 2 | 3; cells: { overline?: string; body: string; span2?: boolean }[] }

/* ---------- Features ---------- */
export interface ScreenHeaderProps { title: string; badge?: string; description: string; actions?: unknown }
export interface DecisionItem { id: string; short: string; q: string; ctx?: string; rec?: string; opts: { key: string; title: string; fig?: string; text: string; rec?: boolean }[] }
export interface DecisionState { ans?: Record<string, string | undefined>; com?: Record<string, string>; at?: string; copied?: number }
export interface DecisionProps { items: DecisionItem[]; title?: string; desc?: string; label?: string }
export interface GoalProps { id: string; title: string; state: 'feito' | 'agora' | 'proximo' | 'depois'; delivers: string; kv: [string, string][]; updates?: { date: string; text: string }[]; sources?: { label: string; link: string }[] }
export interface GraphPiecesProps { focal?: string; core?: string; gate?: string; artifact?: 'pdf' | 'print' | 'registro'; section?: [string, string]; tone?: string }

/* ---------- Página didática (plugin didatica) ---------- */
export type Tom = 'neutro' | 'accent' | 'sucesso' | 'aviso' | 'perigo' | 'solido' | 'contorno' | 'b' | 'c';
export type Peca = ({ badge: string } | { texto: string } | { campo: string; valor: string } | { fantasma: number } | { icone: IconName } | { seta: true } | { focal: string } | { core: string } | { gate: string } | { artefato: 'pdf' | 'print' | 'registro' } | { secao: [string, string] }) & { tom?: Tom };
export type Figura = ({ print: string; recorte?: [number, number, number, number]; marcas?: { x: number; y: number }[]; alt?: string } | { pecas: Peca[] } | { tabela: { colunas: string[]; linhas: string[][]; destaque?: number[] } } | { passos: string[] } | { antes: Figura; depois: Figura; rotulos?: [string, string] }) & { legenda?: string };
export interface ConceptProps { icone: IconName; rotulo: string; titulo: string; sub?: string; quadros: { titulo?: string; figura: Figura; texto?: string }[]; lead: string; rest?: string }
export interface TelaProps { titulo: string; natureza?: string; descricao: string; quadros: { titulo: string; print: string; recorte?: [number, number, number, number]; marcas: { x: number; y: number; titulo: string; texto: string }[] }[] }
export interface LawsProps { leis: { data: string; lei: string; fonte: string }[] }
export interface DidaticaDoc {
  didatica: 1; id: string; titulo: string;
  aula?: { tema: string; onde: string; pergunta: string; perguntas: { p: string; r: string }[]; objetivos: string[]; cards: ConceptProps[] };
  tela?: TelaProps;
  duvidas?: { titulo?: string; descricao?: string; itens: { id: string; curto: string; pergunta: string; caso: string; importa: string; figura?: Figura; opcoes: { chave: string; titulo: string; figura: Figura; efeito: string; recomendada?: boolean }[]; recomendacao: string }[] };
  leis?: LawsProps['leis'];
  roadmap?: { titulo: string; descricao: string; repo?: string; etapas: { id: string; titulo: string; estado: 'feito' | 'agora' | 'proximo' | 'depois'; entrega: string; depende?: string[]; pronto: string; evidencia?: 'lido' | 'candidata' | 'dev' | 'publicado'; ref?: string; atualizacoes?: { data: string; texto: string }[]; fontes?: { rotulo: string; link: string }[] }[] };
  /** Preenchido pelo build: caminho do print → data URI. */
  assets?: Record<string, string>;
}

export interface Didatica {
  /** Feature Decision: devolve {head, tabs, body, text}. `h` = React.createElement ou equivalente de DOM. */
  decision(st: DecisionState, set: (patch: DecisionState) => void, h: (...a: unknown[]) => unknown, items: DecisionItem[], o?: { title?: string; desc?: string; label?: string; header?: string }): { head: unknown; tabs: unknown; body: unknown; text: string };
  /** Página didática inteira a partir do JSON do plugin `didatica` (contrato em references/contrato.md). Guarda aba e respostas em localStorage `didatica:<id>`. */
  page(root: HTMLElement, doc: DidaticaDoc): void;
  /** Uma figura do vocabulário fechado, como HTML. `assets` traduz o caminho do print para a imagem embutida. */
  figure(f: Figura, assets?: Record<string, string>): string;
}
