// DietFlow Design System — tipos das recriações em window.DietFlow.
// Cada interface espelha a API real do componente no repositório (HeroUI 2.8); props marcadas "DS" existem só nas recriações.
import type { ReactNode, CSSProperties } from 'react';

type Color = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
type Density = 'comfortable' | 'compact' | 'dense';
type IconName = `lucide:${string}`;
interface MetaItem { icon?: IconName; label: string }
interface Action { key: string; label: string; icon?: IconName; color?: Color; onClick?: () => void; disabled?: boolean }

/* ---------- Primitivos ---------- */
export interface IconProps { icon: IconName; size?: number | string; className?: string; style?: CSSProperties; title?: string }
export interface ButtonProps {
  color?: Color; variant?: 'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'ghost'; size?: 'sm' | 'md' | 'lg';
  isIconOnly?: boolean; isDisabled?: boolean; isLoading?: boolean; startContent?: ReactNode; endContent?: ReactNode; fullWidth?: boolean;
  onPress?: () => void; children?: ReactNode; 'aria-label'?: string;
}
export interface ChipProps { color?: Color; variant?: 'solid' | 'flat' | 'bordered' | 'light' | 'dot'; size?: 'sm' | 'md' | 'lg'; radius?: 'sm' | 'md' | 'full'; startContent?: ReactNode; endContent?: ReactNode; onClose?: () => void; children?: ReactNode }
export interface TooltipProps { content: ReactNode; children: ReactNode; /** DS: largura máxima maior para motivos de desabilitado. */ wide?: boolean; isOpen?: boolean }
export interface InputProps {
  label?: string; placeholder?: string; value?: string; defaultValue?: string; onValueChange?: (v: string) => void;
  variant?: 'bordered' | 'flat' | 'underlined'; size?: 'sm' | 'md'; isRequired?: boolean; isReadOnly?: boolean; isDisabled?: boolean; isInvalid?: boolean;
  color?: 'default' | 'warning'; startContent?: ReactNode; endContent?: ReactNode; /** DS: atalho para FieldAdornment no fim. */ unit?: ReactNode;
  description?: ReactNode; errorMessage?: ReactNode; type?: string; inputMode?: string; maxLength?: number; onFocus?: () => void; onBlur?: () => void;
  multiline?: boolean; rows?: number; ariaLabel?: string;
}
export interface CheckboxProps { isSelected?: boolean; defaultSelected?: boolean; isIndeterminate?: boolean; onValueChange?: (v: boolean) => void; size?: 'sm' | 'md'; isDisabled?: boolean; ariaLabel?: string; children?: ReactNode }
export interface FieldAdornmentProps { children: ReactNode; size?: 'sm' | 'md' | 'lg'; className?: string }
export interface InputFieldProps {
  label?: string; ariaLabel?: string; value?: string; onValueChange?: (v: string) => void; mode?: 'edit' | 'preview'; emptyText?: string; inline?: boolean;
  placeholder?: string; type?: 'text' | 'number' | 'email' | 'tel' | 'url'; variant?: 'bordered' | 'underlined' | 'flat'; size?: 'sm' | 'md' | 'lg';
  startContent?: ReactNode; endContent?: ReactNode; isReadOnly?: boolean; isDisabled?: boolean; errorMessage?: string; isInvalid?: boolean; maxLength?: number; className?: string;
}
export interface NumericRange { valid: { min: number; max: number }; plausible?: { min: number; max: number }; maxFractionDigits?: number; allowZero?: boolean }
export interface NumericFieldChange { raw: string; parse: { kind: 'empty' } | { kind: 'invalid'; reason: string } | { kind: 'value'; value: number }; value: number | null; rangeStatus: 'ok' | 'implausible' | 'invalid' | null; isValid: boolean }
export interface NumericFieldProps {
  label?: string; ariaLabel?: string; value?: number | null; onValueChange?: (c: NumericFieldChange) => void; range?: NumericRange;
  unit?: ReactNode | { singular: string; plural: string }; integer?: boolean; allowNegative?: boolean; maxFractionDigits?: number; placeholder?: string;
  variant?: 'bordered' | 'underlined' | 'flat'; size?: 'sm' | 'md' | 'lg'; color?: 'default' | 'warning'; isRequired?: boolean; isReadOnly?: boolean; isDisabled?: boolean;
  isInvalid?: boolean; errorMessage?: string; description?: ReactNode; hintVisibility?: 'always' | 'on-message' | 'compact';
  startContent?: ReactNode; endContent?: ReactNode; legacyRaw?: string; className?: string;
}
export interface SwitchProps { isSelected?: boolean; defaultSelected?: boolean; onValueChange?: (v: boolean) => void; size?: 'sm' | 'md' | 'lg'; isDisabled?: boolean; ariaLabel?: string; children?: ReactNode }
export interface IdentityAvatarProps { name: string; src?: string; size?: 'inline' | 'xs' | 'sm' | 'md' | 'ml' | 'lg'; ring?: Color | 'none'; showTooltip?: boolean; tooltipContent?: ReactNode; iconFallback?: IconName; className?: string }
export interface ProgressProps { value: number; color?: Color; size?: 'sm' | 'md' | 'lg'; ariaLabel?: string; label?: ReactNode; valueLabel?: ReactNode; showValueLabel?: boolean }
export interface SkeletonProps { width?: number | string; height?: number | string; radius?: number }

/* ---------- Estrutura ---------- */
export interface HeadingProps { variant?: 'display' | 'page' | 'settings' | 'card' | 'section' | 'nested'; as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'span'; icon?: IconName | ReactNode; description?: ReactNode; action?: ReactNode; className?: string; children: ReactNode }
export interface SectionProps { label?: string; /** Rótulo longo quebra linha em vez de cortar. */ wrapLabel?: boolean; action?: ReactNode; showDivider?: boolean; children?: ReactNode }
/** Section.Grid columns 2|3|4 · Section.Body (empilha blocos) · Section.Popover · Section.Divider */
export interface SectionGridProps { columns?: 2 | 3 | 4; children: ReactNode }
export interface DensityProviderProps { density?: Density; children: ReactNode }

/* ---------- Feedback ---------- */
export interface EmptyAction { label: string; icon?: IconName; onPress?: () => void; variant?: string }
export interface UnifiedEmptyStateProps {
  type?: 'empty' | 'active-empty' | 'not-found' | 'archived-empty' | 'archived-not-found' | 'intermediate' | 'construction' | 'success';
  icon?: IconName; title?: string; description?: string; size?: 'xs' | 'small' | 'medium' | 'large';
  primaryAction?: EmptyAction; secondaryAction?: EmptyAction; actions?: EmptyAction[]; suggestions?: string[]; className?: string;
}
export interface SeverityBannerProps { color?: Color; title?: ReactNode; children?: ReactNode; className?: string }
export interface ToastProps { color?: 'success' | 'danger' | 'warning' | 'primary'; title: string; description?: string; onUndo?: () => void; actions?: { label: string; action: () => void; variant?: string }[] | ReactNode }

/* ---------- Cards ---------- */
export interface CardStatusChip { key: string; label: string; color: Color; icon?: IconName }
export interface BaseCardProps {
  title?: string; description?: string; icon?: IconName | ReactNode; prefix?: ReactNode; suffix?: ReactNode; actions?: ReactNode; header?: ReactNode;
  isCollapsible?: boolean; isExpanded?: boolean; onToggleExpanded?: () => void; collapsedSummary?: ReactNode;
  /** Título: settings 20 · module 18 · list/widget 16. O BaseCard não troca o título por profundidade; card aninhado informa o próprio tipo. */
  surfaceKind?: 'settings' | 'module' | 'list' | 'widget';
  /** Sobrescreve a densidade do provider só neste card. */ density?: Density;
  bodyPadding?: 'auto' | 'none' | 'sm' | 'md'; footer?: ReactNode; footerPadding?: 'auto' | 'none' | 'sm' | 'md';
  /** preview (export) tira actions e chevron. */ mode?: 'edit' | 'preview';
  /** DS: simula PAPER_SURFACE (no app vem do contexto de export). */ paper?: boolean; className?: string; style?: CSSProperties; children?: ReactNode;
}
export interface BaseContentCardProps {
  title: string; titleContent?: ReactNode; titleMaxLines?: 1 | 2 | 'full'; titleSize?: 'normal' | 'compact'; titleTag?: { label: string; color?: Color };
  description?: ReactNode; metadata?: (MetaItem & { value?: string; color?: string; noWrap?: boolean })[]; metadataMaxItems?: number;
  /** icon: cores como valor CSS na recriação (no app, classes Tailwind). */
  visual?: { type: 'icon'; icon?: IconName; iconBgColor?: string; iconTextColor?: string; badge?: { label: string } } | { type: 'color-dot'; color: string; dotSize?: 'sm' | 'md' | 'lg' } | { type: 'date-block'; date: string };
  customIcon?: ReactNode; visualLayout?: 'side' | 'stacked'; contentLayout?: 'inline' | 'full-width-body';
  ownership?: 'SYSTEM' | 'PROFESSIONAL'; showContentOrigin?: boolean; isIncomplete?: boolean; suppressIncompleteChip?: boolean; statusChips?: CardStatusChip[];
  footerPrefix?: ReactNode; createdAt?: string; modifiedAt?: string; tags?: string[]; /** Substitui o rodapé canônico. */ footer?: ReactNode;
  onClick?: () => void; onAccess?: () => void; accessLabel?: string; onEdit?: () => void; editLabel?: string; editAriaLabel?: string; editIcon?: IconName;
  dropdownActions?: Action[]; customActionsSlot?: ReactNode; dateAction?: { label: string; onPress: () => void; isDisabled?: boolean; disabledReason?: string };
  accessIndicator?: ReactNode; actionsVisibility?: 'always' | 'hover';
  showSelection?: boolean; selectionMode?: 'multiple' | 'single'; selectionPlacement?: 'trailing' | 'leading'; isSelected?: boolean;
  onSelectionChange?: (selected: boolean) => void; selectionDisabled?: boolean;
  isInTrash?: boolean; onViewArchived?: () => void; onRestore?: () => void; onPermanentDelete?: () => void; permanentDeleteLabel?: string;
  density?: Density; level?: 1 | 2 | 3 | 4; surfaceKind?: 'settings' | 'module' | 'list' | 'widget'; isHoverable?: boolean; ariaLabel?: string; paper?: boolean; className?: string; children?: ReactNode;
}
export interface RegistroCardProps extends Omit<BaseContentCardProps, 'visual' | 'onClick' | 'onEdit' | 'dateAction' | 'dropdownActions' | 'footerPrefix' | 'ownership' | 'showContentOrigin'> {
  clinicalDate: string; /** Rótulo da ação de data: "Alterar" + rótulo em minúsculas. */ clinicalDateLabel?: string; createdAt?: string; editedAt?: string;
  onEdit?: () => void; onDuplicate?: () => void; onDelete?: () => void; onPrint?: () => void; onAlterarData?: () => void; dateActionDisabled?: boolean; extraDropdownActions?: Action[];
}
export interface DateBlockVisualProps { date: string; presentation?: 'record' | 'selector'; showDivider?: boolean; isSelected?: boolean; className?: string }
export interface SelectableDateBlockProps { date: string; ariaLabel: string; isSelected?: boolean; onPress?: () => void; isDisabled?: boolean; className?: string }
export interface BaseEditableCardMutationActionState { isDisabled: boolean; disabledReason?: string; withDisabledTooltip: (control: ReactNode) => ReactNode }
export interface BaseEditableCardProps {
  title?: string; onTitleChange?: (v: string) => void; titleControl?: (state: { isReadOnly: boolean }) => ReactNode; titlePlaceholder?: string; description?: string;
  /** readonly trava só o título (identidade espelhada); não congela o corpo. */ titleMode?: 'editable' | 'readonly';
  icon?: IconName | ReactNode; prefix?: ReactNode; headerPrefix?: ReactNode; suffix?: ReactNode;
  /** Slot misto: some em readonly. */ actions?: ReactNode; /** Fica ativo em readonly. */ readActions?: ReactNode; mutationActions?: (state: BaseEditableCardMutationActionState) => ReactNode;
  /** Substitui a identidade inteira (sem título, ações nem suffix). */ headerContent?: ReactNode; accessibleLabel?: string;
  isCollapsible?: boolean; isExpanded?: boolean; onToggleExpanded?: () => void; expandedPersistence?: 'callback' | 'ephemeral'; onVisualExpandedChange?: (next: boolean) => void;
  collapsedSummary?: ReactNode; onDelete?: () => void; /** Truthy mostra o grip (o SmartGrid entrega a prop). */ dragHandleProps?: Record<string, unknown>;
  /** Título pelo tipo; dentro de outro card cai para 16px sozinho (CardHeader lê a profundidade). */ surfaceKind?: 'settings' | 'module' | 'list' | 'widget'; density?: Density;
  isReadOnly?: boolean; mutationDisabledReason?: string; mode?: 'edit' | 'preview'; cardFooter?: ReactNode; className?: string; children?: ReactNode;
}
export interface WidgetCardProps {
  widget: { type?: string; label: string; icon: IconName; description?: string }; variant?: 'card' | 'accordion'; suffix?: ReactNode; actions?: ReactNode; prefix?: ReactNode; selectionControl?: ReactNode;
  isCollapsible?: boolean; isExpanded?: boolean; onToggleExpanded?: () => void; collapsedSummary?: ReactNode; onDelete?: () => void; dragHandleProps?: Record<string, unknown>;
  mode?: 'edit' | 'preview'; isReadOnly?: boolean; mutationDisabledReason?: string; className?: string; children?: ReactNode;
}
export type DataCardStatus = 'optimal' | 'adequate' | 'attention' | 'critical';
export interface DataCardProps {
  icon?: IconName; title: string; subtitle?: string; value?: number | string | null; unit?: string; secondary?: string; status?: DataCardStatus; statusLabel?: string;
  /** O controle define o layout; dropdown, input e numeric não têm chip de status. */ control?: 'none' | 'increment' | 'dropdown' | 'input' | 'numeric';
  onIncrement?: () => void; onDecrement?: () => void; min?: number; max?: number;
  options?: { value: string | number; label: string; subtitle?: string; icon?: IconName }[]; onSelect?: (value: string | number) => void;
  placeholder?: string; onInputChange?: (value: string) => void;
  onNumericChange?: NumericFieldProps['onValueChange']; numericRange?: NumericFieldProps['range']; integer?: boolean; maxFractionDigits?: number; legacyRaw?: string;
  footer?: ReactNode; mode?: 'edit' | 'preview'; isReadOnly?: boolean; mutationDisabledReason?: string; fullWidth?: boolean; className?: string; /** 1 = content1 com sombra; 2 (padrão) = content2 com borda. */ level?: 1 | 2;
}
export interface CollapsibleGroupCardProps {
  label: string; prefix?: ReactNode; suffix?: ReactNode; actions?: ReactNode; labelClassName?: string; headerContent?: ReactNode;
  isExpanded?: boolean; onToggleExpanded?: () => void; bodyClassName?: string; className?: string; headerClassName?: string; ariaLabel?: string;
  children?: ReactNode;
}
export interface IdentityCardProps {
  name: string; src?: string | null; size?: 'inline' | 'xs' | 'sm' | 'md' | 'ml' | 'lg'; ring?: IdentityAvatarProps['ring']; detail?: ReactNode; subtitle?: ReactNode; meta?: ReactNode;
  actions?: ReactNode; /** Corta e mostra o nome inteiro no tooltip; 0 desliga. Padrão 35. */ maxChars?: number; onClick?: () => void; className?: string;
}

/* ---------- Modais ---------- */
export interface InlineConfirmation { icon?: IconName; iconColor?: Color; title: string; description?: string; cancelLabel?: string; confirmLabel: string; hideConfirm?: boolean; confirmColor?: Color; isLoading?: boolean; onCancel: () => void; onConfirm: () => void | Promise<void>; tertiaryAction?: { label: string; onPress: () => void; isDisabled?: boolean } }
export interface BaseModalProps {
  isOpen?: boolean; onClose?: () => void; icon?: IconName; /** DS: nome da cor; no código é a classe `text-*`. */ iconColor?: Color; title: string; description?: string;
  /** Botões `sm` à direita do título; quebram de linha quando não cabem. */ headerActions?: ReactNode;
  spacing?: 'sm' | 'md' | 'lg'; size?: 'compact' | 'default' | 'wide' | 'cover' | 'fullscreen'; footer?: ReactNode; footerStart?: ReactNode;
  cancelLabel?: string; confirmLabel?: string; confirmColor?: Color; onConfirm?: () => void | Promise<void>; isConfirmDisabled?: boolean; isConfirmLoading?: boolean;
  hideCloseButton?: boolean; isDismissable?: boolean; isKeyboardDismissDisabled?: boolean; inlineConfirmation?: InlineConfirmation;
  warnOnClose?: boolean; warnOnCloseMessage?: string;
  /** DS: desenha o modal no fluxo da página (previews). */ contained?: boolean; height?: number; children?: ReactNode;
}
export interface DecisionSummaryChip { label: string; color?: Color; icon?: IconName }
export interface DecisionItem {
  id: string | number; title: string; titleQualifier?: string; subtitle?: ReactNode; description?: ReactNode; details?: ReactNode; leading?: ReactNode;
  chips?: DecisionSummaryChip[]; trailing?: ReactNode; tone?: Color; disabled?: boolean; detailRows?: { count: string; label: string; tone?: 'default' | 'warning' | 'danger' }[];
}
export interface DecisionSecondaryAction { label: string; icon?: IconName; color?: Color; variant?: 'flat' | 'bordered' | 'light' | 'solid'; onPress?: () => void | Promise<void>; isDisabled?: boolean; isLoading?: boolean }
export type FooterLeftSlot =
  | { kind: 'empty' }
  | { kind: 'destructive'; label: string; icon?: IconName; onPress?: () => void | Promise<void>; isDisabled?: boolean; isLoading?: boolean }
  | { kind: 'info-text'; text: ReactNode }
  | { kind: 'info-chip'; label: string; color?: Color; icon?: IconName }
  | { kind: 'info-status'; node: ReactNode };
export interface ActionDecisionModalBaseProps extends Pick<BaseModalProps, 'isOpen' | 'onClose' | 'icon' | 'iconColor' | 'title' | 'description' | 'spacing' | 'size' | 'hideCloseButton' | 'warnOnClose' | 'warnOnCloseMessage' | 'contained' | 'height' | 'footer' | 'footerStart' | 'cancelLabel'> {
  mode?: 'confirm' | 'options'; context?: { level?: Color; title?: string; message?: ReactNode; chips?: DecisionSummaryChip[] };
  controlsSection?: { content: ReactNode; title?: string; icon?: IconName; iconColor?: Color }; extraSection?: { content: ReactNode; title?: string; icon?: IconName; iconColor?: Color };
  optionsSection?: { optionCards: { id: string; title: string; description?: ReactNode; icon: IconName; iconColor?: Color; trailing?: ReactNode; onPress?: () => void | Promise<void>; isDisabled?: boolean }[]; title?: string; icon?: IconName; iconColor?: Color };
  selectedTitle?: string; selectedChips?: DecisionSummaryChip[]; items?: DecisionItem[]; renderItem?: (item: DecisionItem, i: number) => ReactNode; maxVisibleItems?: number;
  confirmLabel?: string; confirmColor?: Color; onConfirm?: () => void | Promise<void>; isConfirmDisabled?: boolean; isConfirmLoading?: boolean;
  secondaryActions?: DecisionSecondaryAction[]; footerLeftSlot?: FooterLeftSlot;
}
export interface BaseConfirmationModalProps {
  isOpen?: boolean; onClose?: () => void; onConfirm?: () => void | Promise<void>; title: string; icon: IconName; iconColor?: 'default' | 'success' | 'warning' | 'danger'; size?: BaseModalProps['size'];
  messageTitle?: string; message?: string; scrollAreaTitle?: string;
  items?: { id: string | number; name: string; description?: string; details?: string; chips?: DecisionSummaryChip[]; leading?: { kind: 'identity'; name: string; ring?: string } | { kind: 'icon'; icon: IconName } }[];
  confirmLabel?: string; confirmColor?: Color; cancelLabel?: string; isLoading?: boolean; isConfirmDisabled?: boolean;
  secondaryAction?: DecisionSecondaryAction; secondaryActions?: DecisionSecondaryAction[]; footerLeftSlot?: FooterLeftSlot; contained?: boolean; height?: number;
}
export interface DeleteConfirmationModalProps {
  isOpen?: boolean; onClose?: () => void; onConfirm?: () => void | Promise<void>; isPermanent?: boolean;
  /** `in-document`: a linha sai de um documento que continua existindo ("Remover?"). */ removal?: 'archive' | 'in-document';
  /** `{ to: 'deleted' }` com `isPermanent`: "Excluir da carteira?". */ decision?: { to: string };
  isLoading?: boolean; isConfirmDisabled?: boolean; items?: { id: string | number; title?: string; name?: string }[] | { id: string | number; title?: string; name?: string };
  messageTitle?: string; message?: string; secondaryAction?: DecisionSecondaryAction; contained?: boolean; height?: number;
}
export interface HardDeleteConfirmationModalProps { isOpen?: boolean; onClose?: () => void; onConfirm?: () => void | Promise<void>; isLoading?: boolean; isConfirmDisabled?: boolean; itemLabel?: string; contained?: boolean; height?: number }
export interface BulkActionModalBaseProps {
  isOpen?: boolean; onClose?: () => void; icon: IconName; title: string; size?: BaseModalProps['size']; spacing?: 'sm' | 'md' | 'lg'; contained?: boolean; height?: number;
  context?: ActionDecisionModalBaseProps['context']; controls?: ReactNode; controlsTitle?: string; controlsTitleIcon?: IconName; controlsTitleIconColor?: Color;
  extraSection?: ReactNode; extraSectionTitle?: string; extraSectionTitleIcon?: IconName; extraSectionTitleIconColor?: Color;
  selectedTitle?: string; selectedChips?: DecisionSummaryChip[]; items?: DecisionItem[]; renderItem?: (item: DecisionItem) => ReactNode; maxVisibleItems?: number;
  confirmLabel: string; confirmColor?: Color; onConfirm?: () => void | Promise<void>; isConfirmDisabled?: boolean; isConfirmLoading?: boolean; cancelLabel?: string; secondaryActions?: DecisionSecondaryAction[];
}
export interface DuplicateDetectionModalProps {
  isOpen?: boolean; onClose?: () => void; onConfirm?: (action: 'replace' | 'keep-both' | 'skip') => void | Promise<void>;
  duplicates: { originalKey: string; count?: number; description?: string }[]; totalUnique?: number; title?: string; customMessage?: string; itemLabelPlural?: string;
  isLoading?: boolean; size?: BaseModalProps['size']; availableActions?: ('replace' | 'keep-both' | 'skip')[]; footerLeftSlot?: FooterLeftSlot; contained?: boolean; height?: number;
}
export interface UnsavedChangesModalProps { isOpen?: boolean; hasSaveHandler?: boolean; saveHandlerIntent?: 'save' | 'catalog-resolution'; isSaving?: boolean; onClose?: () => void; onDiscard?: () => void; onSave?: () => void; contained?: boolean; height?: number }
export interface FavoritarModalProps {
  isOpen?: boolean; onClose?: () => void; onConfirm?: () => void; defaultTitle?: string;
  /** DS: favoritos do módulo, para simular o conflito de nome. */ existingTitles?: string[]; /** DS: simula "Não foi possível verificar o nome". */ isNameCheckUnavailable?: boolean;
  tags?: string[]; isBusy?: boolean; contained?: boolean; height?: number;
}
export interface ImportarFavoritosModalProps {
  isOpen?: boolean; onClose?: () => void; onConfirm?: () => void; contained?: boolean; height?: number;
  tabs?: { id: string; label: string }[]; tagFacets?: { id: string; label: string; count: number }[]; sources?: { id: string; label: string }[]; showSidebar?: boolean;
  items: { id: string | number; title: string; description?: string; icon?: IconName; tab?: string; tags?: string[]; metadata?: MetaItem[]; usageCount?: number; isDisabled?: boolean }[];
  searchPlaceholder?: string; allowMultiple?: boolean; isLoading?: boolean; emptyDescriptionEmpty?: string;
  /** `prescricao` põe a seleção à esquerda; os demais módulos, no canto superior direito. */ modulo?: string;
}
export interface BaseSearchModalProps extends BaseModalProps {
  searchPlaceholder?: string; searchValue?: string; onSearchChange?: (v: string) => void; searchEndContent?: ReactNode; toolbarSlot?: ReactNode;
  groups?: { id: string; label: string }[]; selectedGroupId?: string | null; onGroupChange?: (id: string | null) => void; groupLabel?: string;
  leftContent?: ReactNode; rightContent?: ReactNode; leftWidth?: string; rightWidth?: string; mobileRightLabel?: string; mobileRightCount?: number;
  leftEmptyState?: ReactNode; rightEmptyState?: ReactNode; isEmpty?: boolean; isLoading?: boolean; bodyOverride?: ReactNode; footerOverride?: ReactNode;
}
export interface BaseTabbedModalProps extends Pick<BaseModalProps, 'isOpen' | 'onClose' | 'icon' | 'iconColor' | 'title' | 'description' | 'size' | 'spacing' | 'warnOnClose' | 'warnOnCloseMessage' | 'contained' | 'height'> {
  tabs: { key: string; title: string; icon?: IconName; titleContent?: ReactNode; content: ReactNode; footer?: ReactNode; hasIssues?: boolean; issues?: string[]; issuesSeverity?: 'warning' | 'danger' }[];
  defaultTab?: string; selectedKey?: string; onSelectedKeyChange?: (key: string) => void; onTabChange?: (key: string) => void;
  /** Rodapé quando a aba não tem o seu; o casco não desenha Cancelar/Confirmar nesta base. */ defaultFooter?: ReactNode; footerStart?: ReactNode; issuesListTitle?: string;
}

/* ---------- Navegação e casca ---------- */
export interface TabsProps { items: { key: string; label: string; icon?: IconName; count?: number; badge?: ReactNode; signal?: string; isDisabled?: boolean; disabledReason?: string }[]; selectedKey?: string; defaultSelectedKey?: string; onSelectionChange?: (k: string) => void; variant?: 'underlined' | 'solid' | 'bordered'; size?: 'sm' | 'md' | 'lg'; color?: 'primary' | 'default'; radius?: 'full'; fullWidth?: boolean; showCounts?: boolean; ariaLabel?: string; className?: string }
export interface NavTabsProps { items: { id: string; label: string; icon?: IconName; count?: number; isDisabled?: boolean; disabledReason?: string }[]; activeId: string; onSelectionChange?: (id: string) => void }
export interface ClinicalMutationActionProps { isReadOnly?: boolean; reason?: string; localDisabled?: boolean; localReason?: string; children: (s: { isDisabled: boolean; reason?: string }) => ReactNode }
export interface TopbarProps { logoSrc?: string; active?: string; items?: { key: string; label: string; icon: IconName; dropdown?: boolean; children?: { key: string; label: string; icon: IconName }[] }[]; userName?: string; inboxCount?: number; supportCount?: number; openPanel?: 'central' | 'suporte'; theme?: 'light' | 'dark'; compact?: boolean; menuOpen?: boolean; sidebarToggle?: boolean }
export interface SidebarItem { key: string; title: string; icon: IconName; description?: string; disabled?: boolean; disabledReason?: string; featureStatus?: 'dev' | 'beta' | 'stable'; sectionKey?: string }
export interface SidebarProps { title?: string; avatarName?: string; icon?: IconName; primaryAction?: { label: string; icon: IconName; color?: Color }; secondaryAction?: { label: string; icon: IconName }; items: SidebarItem[]; sections?: { key: string; label: string }[]; collapsed?: boolean; collapsible?: boolean; activeKey?: string; /** Gaveta do celular, sem recolher. */ mobile?: boolean }
export interface BreadcrumbsProps { items: { label: string; icon?: IconName }[]; showBack?: boolean; actions?: ReactNode }
export interface AppShellProps { topbar?: ReactNode; sidebar?: ReactNode; sidebarSize?: 'sm' | 'md' | 'lg'; sidebarCollapsed?: boolean; breadcrumbs?: ReactNode; /** DS: estático, sem position:fixed. */ contained?: boolean; minHeight?: number; children: ReactNode }

/* ---------- CRUD ---------- */
type Sz = 'sm' | 'md' | 'lg';
export interface SearchFieldProps { value?: string; onChange?(v: string): void; placeholder?: string; size?: Sz; ariaLabel?: string; isDisabled?: boolean; className?: string }
export interface FilterPopoverProps { buttonText?: string; buttonIcon?: string; buttonMode?: 'label' | 'icon'; buttonAriaLabel?: string; buttonVariant?: 'flat' | 'bordered' | 'light' | 'solid'; buttonSize?: Sz; isActive?: boolean; activeColor?: string; isDisabled?: boolean; buttonMaxWidth?: number; title?: string; children?: ReactNode; showFooter?: boolean; onSelectAll?(): void; onSelectNone?(): void; onClear?(): void; noneActive?: boolean; noneDisabled?: boolean; clearDisabled?: boolean; selectAllLabel?: string; noneLabel?: string; clearLabel?: string; minWidth?: number; maxWidth?: number; maxHeight?: number; defaultOpen?: boolean; isOpen?: boolean; onOpenChange?(o: boolean): void }
export interface RadioFilterPopoverProps { value?: string; options: { value: string; label: string; description?: string }[]; onValueChange?(v: string): void; title?: string; buttonPrefix?: string; buttonIcon?: string; activeValue?: string; defaultOpen?: boolean; buttonVariant?: string; buttonSize?: Sz; buttonMaxWidth?: number; minWidth?: number }
export interface CRUDHeaderProps { mode?: 'title' | 'tabs' | 'actions-only'; title?: ReactNode; description?: ReactNode; actions?: ReactNode; tabs?: { key: string; label: string; icon?: string }[]; activeTab?: string; onTabChange?(k: string): void; tabCounts?: Record<string, number>; tabSignals?: Record<string, string>; showIcons?: boolean; showArchived?: boolean; searchConfig?: { placeholder?: string; value?: string; onValueChange?(v: string): void }; searchSlot?: ReactNode; filterRow?: ReactNode }
export interface CRUDForDashboardProps { items: any[]; /** DS: no app é um array com isActive. */ archivedItems?: any[]; renderCard(item: any, a: { isInTrash: boolean }, sel: { showSelection: boolean; isSelected: boolean; onSelectionChange(): void }): ReactNode; /** DS: no app é `contentTableConfig`/`tableComponent`. */ tableColumns?: HeroUITableProps['columns']; tableContextActions?: any[]; itemName?: string; itemNamePlural?: string; itemGender?: 'masculine' | 'feminine'; searchPlaceholder?: string; toolbarFilters?: ReactNode; customFilters?: ReactNode; /** DS. */ activeFiltersCount?: number; bulkActions?: BulkActionBarProps['actions']; enableBulkActions?: boolean; enableBuiltInDelete?: boolean; removal?: 'in-document'; emptyState?: ReactNode; /** DS. */ emptyCopy?: { title?: string; description?: string; icon?: string }; gridColumns?: 1 | 2 | 3; defaultViewMode?: 'cards' | 'table'; showViewToggle?: boolean; customViewModes?: any; showArchiveButton?: boolean; showFiltersButton?: boolean; showSortDropdown?: boolean; defaultFiltersExpanded?: boolean; readOnly?: boolean; isLoading?: boolean; paginationComponent?: ReactNode; density?: 'comfortable' | 'compact' | 'dense'; bulkBarInline?: boolean; defaultSelectionMode?: boolean; defaultSelected?: (string | number)[] }
export interface BulkActionBarProps { selectedCount: number; totalCount: number; noun?: { singular: string; plural: string }; isSelected?: boolean; isIndeterminate?: boolean; onToggleAll?(): void; onCancel?(): void; showArchived?: boolean; removal?: 'in-document'; allowRestore?: boolean; enableBuiltInDelete?: boolean; archivedDeleteLabel?: string; actions?: { key?: string; label: string; icon: string; color?: string; variant?: string }[]; inline?: boolean }

/* ---------- Tabelas ---------- */
export interface HeroUITableProps { columns: { id: string; header: ReactNode | { label?: string; icon?: string; tooltip?: string; supportingText?: string }; cell?(r: any): ReactNode; width?: number; minWidth?: number; maxWidth?: number; align?: 'left' | 'center' | 'right'; sortable?: boolean; getValue?(r: any): any; total?: any; showTotal?: 'count' }[]; rows: any[]; selectable?: boolean; selected?: Set<any>; onToggle?(id: any): void; disabledKeys?: Set<any>; contextActions?: { key: string; label: string; icon?: string; color?: string }[]; enableSoftDelete?: boolean; /** Prop → provider → compact; dense do provider vira compact. */ density?: 'comfortable' | 'compact'; columnTotals?: Record<string, ReactNode>; emptyTitle?: string; emptyMessage?: string; emptyIcon?: string; onRowClick?(r: any): void; stickyFirstColumn?: boolean; sortConfig?: { column: string; direction: 'asc' | 'desc' }; onSortChange?(s: any): void }
export interface UniversalTableProps { /** + sticky?, stickyEnd? por coluna. */ columns: HeroUITableProps['columns']; /** Inclui linhas { isGroupHeader, groupName, count }. */ rows: any[]; enableDnD?: boolean; isReadOnly?: boolean; mutationDisabledReason?: string; density?: 'comfortable' | 'compact'; cardless?: boolean; /** Só com cardless: sangra com margem negativa (padrão true), como no repo. */ cardlessBleed?: boolean; /** Só com cardless: padding que compensa o sangra (padrão 'default'). */ cardlessPadding?: 'default' | 'none'; /** DS. */ showDelete?: boolean; contextActions?: any[]; emptyTitle?: string; emptyIcon?: string; emptyDescription?: string }

/* ---------- SmartGrid, Composer, Editor ---------- */
export interface SmartGridGroupDef<T> {
  key: string; label: string; items: T[]; icon?: IconName; prefix?: ReactNode; chipColor?: Color; chipSize?: 'sm' | 'md' | 'lg'; suffix?: ReactNode; actions?: ReactNode;
  labelClassName?: string; isExpanded?: boolean; onToggleExpanded?: () => void; hideHeader?: boolean; /** DS: realça o grupo como alvo de soltura. */ isOver?: boolean;
}
export interface SmartGridProps<T extends { id: string | number }> {
  items?: T[]; groups?: SmartGridGroupDef<T>[]; layout?: 'list' | 'grid' | 'table'; /** Substitui as colunas responsivas (1·2·3) da grade. */ gridClassName?: string;
  renderItem: (item: T, ctx: { dragHandleProps?: Record<string, unknown>; onDelete?: () => void; selection?: { isSelected: boolean; onToggle: () => void; showSelection: boolean } }) => ReactNode;
  dndEnabled?: boolean; isReadOnly?: boolean; mutationDisabledReason?: string; onReorder?: (activeId: T['id'], overId: T['id']) => void;
  onCrossGroupMove?: (e: { activeId: T['id']; fromGroupKey: string; toGroupKey: string; overItemId?: T['id']; position: 'before' | 'after' | 'end' }) => void; onDeleteItem?: (id: T['id']) => void;
  selectionEnabled?: boolean; selectedIds?: Set<T['id']>; onToggleSelect?: (id: T['id']) => void; expandAllSignal?: number; collapseAllSignal?: number;
  isLoading?: boolean; loadingCount?: number; emptyState?: ReactNode;
  tableColumns?: HeroUITableProps['columns']; tableDensity?: HeroUITableProps['density']; tableContextActions?: Action[]; onRowClick?: (row: T) => void;
  /** DS: estado estático do arraste para documentação. */ demoDraggingId?: T['id']; demoMarkerAfterId?: T['id'];
}
export interface ComposerItem { id: string; type: string; /** DS: corpo do widget (no app vem do Component da palette). */ content?: ReactNode; summary?: string; expanded?: boolean }
export interface ComposerUniversalProps {
  items: ComposerItem[]; palette: Record<string, { label: string; icon: IconName; description?: string }>; renderItem?: SmartGridProps<ComposerItem>['renderItem'];
  renderAddDrawer?: (p: { isOpen: boolean; onClose: () => void; palette: ComposerUniversalProps['palette'] }) => ReactNode; onDeleteItem?: (index: number) => void;
  /** Esconde o botão de adicionar e os controles do card. Nunca junto de isReadOnly. */ disabled?: boolean; isReadOnly?: boolean; mutationDisabledReason?: string;
  structureOnly?: boolean; mode?: 'edit' | 'preview'; emptyState?: { icon?: IconName; title?: string; description?: string; primaryAction?: { label: string; icon?: IconName; onPress: () => void } };
  demoDraggingId?: string; demoMarkerAfterId?: string;
}
export interface ComposerAddButtonProps { label?: string; onPress?: () => void; isReadOnly?: boolean; mutationDisabledReason?: string }
export interface MainGenericEditorProps {
  title?: string; titlePlaceholder?: string; hideTitle?: boolean; moduleLabel?: string; gender?: 'masculine' | 'feminine'; isNew?: boolean;
  showBack?: boolean; showHelp?: boolean; helpOpen?: boolean; showFavorite?: boolean; showImport?: boolean; importLabel?: string;
  catalogLock?: boolean; isDirty?: boolean; isSaving?: boolean; saved?: boolean;
  readOnlyCause?: 'catalog-access-lock' | 'policy-patient-limit' | 'policy-blocked' | 'system-owner-template' | 'admin-readonly' | 'legacy-readonly-prop' | 'archived' | 'decision-unavailable' | 'read-denied' | 'export-denied' | 'system-published-recipe' | 'system-catalog-item' | 'domain-not-ready';
  menuActions?: ReactNode | ((ctx: { isReadOnly: boolean; reason: string }) => ReactNode); showMenuActionsInReadOnly?: boolean; menuActionsEnd?: ReactNode;
  headerSection?: ReactNode; customActions?: ReactNode; isTemplate?: boolean; tags?: string[]; tagsOpen?: boolean;
  clinicalDate?: { label: string }; clinicalContext?: boolean; titleError?: string; nameAdvisory?: 'conflict' | 'unknown';
  hasContent?: boolean; emptyIcon?: IconName; onEmptyAction?: () => void; emptyActionLabel?: string; children?: ReactNode;
}

/* ---------- Drawers ---------- */
export interface BaseDrawerProps {
  isOpen?: boolean; indicator?: string | ReactNode; title: string | ReactNode; subtitle?: string; actions?: ReactNode; onBack?: () => void;
  patient?: { name: string; age?: number; src?: string; subtitle?: string; actions?: ReactNode } | null; patientPlaceholder?: string; patientSearch?: ReactNode; subHeader?: ReactNode;
  footer?: ReactNode; footerPadding?: 'none' | 'default'; footerHeight?: number | 'auto'; bodyPadding?: string;
  cancelLabel?: string; confirmLabel?: string; confirmColor?: Color; onConfirm?: () => void; isConfirmDisabled?: boolean; isConfirmLoading?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'; placement?: 'right' | 'left'; showCloseConfirmation?: boolean; closeConfirmationMessage?: string; /** DS */ contained?: boolean; height?: number; children?: ReactNode;
}
export interface SelectionDrawerProps { title?: string; sections: { label: string; icon?: IconName; items: { id: string; title: string; description?: string; icon?: IconName; isDisabled?: boolean; disabledReason?: string; disabledChip?: string }[] }[]; defaultSelected?: string[]; applyLabel?: string; applyIcon?: IconName; countLabel?: string; searchPlaceholder?: string; height?: number }
export interface UnifiedAgendaDrawerProps { type?: 'atendimento' | 'task' | 'compromisso' | 'bloqueio' | 'evento'; mode?: 'create' | 'edit'; patient?: { name: string; age?: number } | null; scheduled?: boolean; status?: 'AGENDADA' | 'CONFIRMADA' | 'CONCLUIDA' | 'FALTOU' | 'CANCELADA'; planName?: string; avisosCount?: number; tasksCount?: number; disabledTypes?: Partial<Record<'atendimento' | 'task' | 'compromisso' | 'bloqueio' | 'evento', string>>; typeMenuOpen?: boolean; isToday?: boolean; canProduceWork?: boolean; height?: number }

/* ---------- Agenda, tarefas e planejamento ---------- */
export interface AgendaHeaderBarProps { mode?: 'calendar' | 'list' | 'planning'; view?: 'month' | 'week' | 'day'; title?: string; isTodayInView?: boolean; loading?: boolean; statusTab?: 'AGENDADA' | 'CONCLUIDA' | 'FALTOU' | 'CANCELADA'; counts?: Record<'flow' | 'ativo' | 'inativo' | 'novo', number>; semPlano?: number; activeKpi?: 'flow' | 'ativo' | 'inativo' | 'novo' | null; showSugerir?: boolean; patient?: string | null; filtersCount?: number; filtersExpanded?: boolean; newDisabled?: boolean; newDisabledReason?: string }
export interface AgendaWeekProps { events?: { id: string; day: number; start: string; end: string; title: string; status?: 'AGENDADA' | 'CONFIRMADA' | 'CONCLUIDA' | 'FALTOU' | 'CANCELADA'; type?: 'task' | 'compromisso'; modality?: 'PRESENCIAL' | 'ONLINE' | 'HIBRIDO'; tipo?: 'CONSULTA' | 'RETORNO'; cobranca?: 'PACOTE' | 'PERMUTA'; done?: boolean; overdue?: boolean }[]; blocks?: { day: number | 'all'; start: string; end: string; kind: 'bloqueio' | 'intervalo' | 'fora' | 'expande' }[]; allDay?: { day: number; kind: 'task' | 'evento' | 'bloqueio' | 'aggregate'; title: string; count?: number }[]; today?: number; weekends?: boolean; slotMinutes?: 15 | 30; startHour?: number; endHour?: number }
export interface AgendaEventPopoverProps { type?: 'atendimento' | 'task' | 'compromisso' | 'evento' | 'bloqueio'; title?: string; when?: string; note?: string | null; status?: 'AGENDADA' | 'CONFIRMADA' | 'CONCLUIDA' | 'FALTOU' | 'CANCELADA'; modality?: 'PRESENCIAL' | 'ONLINE' | 'HIBRIDO'; tipo?: 'CONSULTA' | 'RETORNO'; suggested?: boolean; recurrence?: string; patient?: string; flagged?: boolean; done?: boolean; overdue?: boolean; canEdit?: boolean }
export interface AgendaRowCompactProps { tipo?: 'atendimento' | 'task' | 'evento' | 'bloqueio'; time?: string; name?: string; kind?: string; status?: 'AGENDADA' | 'CONFIRMADA' | 'CONCLUIDA' | 'FALTOU' | 'CANCELADA'; title?: string; secondary?: string; groupMode?: 'by-date' | 'by-patient'; date?: string; relative?: string; hasPhone?: boolean; past?: boolean; conflict?: boolean; outOfHours?: boolean }
export interface MiniCalendarProps { month?: string; firstWeekday?: number; days?: number; prevMonthDays?: number; today?: number; selected?: number | null; counts?: Record<number, number>; dropTarget?: number; traffic?: Record<number, 'success' | 'warning' | 'danger'>; variant?: 'tarefas' | 'picker' }
export interface TasksForecastSidebarProps { active?: 'hoje' | 'atrasado' | 'programado' | 'todos' | 'dia'; selectedDay?: number; counts?: Record<'hoje' | 'atrasado' | 'programado' | 'todos', number | null>; dropTarget?: number; dropTodos?: boolean }
export interface TaskItemRowProps { title?: string; notes?: string; date?: string | null; urgency?: 'overdue' | 'today' | 'normal'; patient?: string | null; done?: boolean; flagged?: boolean; recurring?: boolean; expanded?: boolean; borderless?: boolean; selectionMode?: boolean; isSelected?: boolean; reviewMode?: boolean; showEdit?: boolean }
export interface PlanejamentoGroupHeaderProps { momento: 'sem_plano' | 'novo' | 'flow' | 'ativo' | 'inativo'; count: number }
export interface PatientAcompanhamentoCardProps { next?: { tipo: 'Consulta' | 'Retorno'; when: string } | null; momento?: PlanejamentoGroupHeaderProps['momento']; step?: number; comRetorno?: boolean; plan?: string | null; reference?: string; recommended?: string; referenceLabel?: 'Consulta de referência' | 'Referência do ciclo'; coverage?: string; canProduceWork?: boolean; loading?: boolean }

/* ---------- Busca ---------- */
export interface SelectionRender { title: string; subtitle?: string; icon?: string; iconColor?: string; avatar?: string; avatarFallback?: string; chipLabel?: string; chipColor?: string; chipVariant?: string; inlineTags?: { kind: string; label: string }[] }
export interface SmartSearchProps { sections: { key: string; title: string; items: { key: string; textValue?: string; render: SelectionRender }[] }[]; inputValue?: string; placeholder?: string; ariaLabel?: string; label?: string; size?: Sz; isLoading?: boolean; /** DS. */ isOpen?: boolean; popoverMinWidth?: number; maxListboxHeight?: number; emptyContent?: ReactNode }
export interface SmartAutocompleteProps { items: any[]; renderItem(x: any): SelectionRender; inputValue?: string; label?: string; ariaLabel?: string; placeholder?: string; allowCreateNew?: boolean; createNewLabel?(v: string): string; /** DS. */ isOpen?: boolean; showSearchIcon?: boolean; hideSelectorIcon?: boolean; isClearable?: boolean; isDisabled?: boolean; isReadOnly?: boolean; isLoading?: boolean; isError?: boolean; isRequired?: boolean; errorMessage?: string; size?: Sz; maxListboxHeight?: number }
export interface GlobalSearchPanelProps { tab?: 'patient' | 'module' | 'advanced'; activeModule?: string; query?: string; height?: number; selectedPatients?: { id: string; name: string; age?: number }[]; tagsAnd?: string[]; tagsOr?: string[]; periodActive?: boolean; indexError?: boolean; empty?: 'no-query' | 'no-results' }

/* ---------- Gráficos e métricas ---------- */
export interface ChartSeries { key: string; name: string; stroke?: Color | string; /** Alias de stroke. */ color?: Color | string; styleVariant?: 'primary' | 'secondary' | 'tertiary' | 'quaternary'; unit?: string }
export interface ReferenceLine { value: number; color?: Color | string; label?: string }
export interface ReferenceArea { y1: number; y2: number; color?: Color | string; label?: string }
export interface LineChartCardProps { title?: string; icon?: IconName; data: Record<string, any>[]; xKey: string; series: ChartSeries[]; referenceLines?: ReferenceLine[]; referenceAreas?: ReferenceArea[]; height?: 130 | 220 | 300 | 350 | number; showLegend?: boolean; headerAction?: ReactNode; clinicalHeader?: ReactNode; mode?: 'edit' | 'preview'; showDots?: boolean; showValueLabels?: boolean; showYAxis?: boolean; xAxisInterval?: 'preserveStartEnd' | 'equidistantPreserveStart' | 'preserveStart' | number; xAxis?: { kind?: 'number'; label?: string; unit?: string; tickFormatter?: (v: number) => string }; maxValueLabels?: number; valueLabelFormatter?: (v: number) => string; valueLabelPlacement?: 'top' | 'staggeredEndpoints' | 'outwardEndpoints'; connectNulls?: boolean; emptyMessage?: string; emptyIcon?: IconName; wrapInCard?: boolean; variant?: 'solid' | 'glass'; presentation?: 'standard' | 'sparkline'; plotLayout?: 'default' | 'compact'; footer?: ReactNode; className?: string }
export interface ClinicalMetric { title: string; icon?: IconName; value: string; unit?: string; subline?: string; chip?: { label: string; tone: 'success' | 'warning' | 'danger' | 'neutral' | 'info' } }
export interface ClinicalChartHeaderProps { mode?: 'single' | 'dual'; metrics: [ClinicalMetric] | [ClinicalMetric, ClinicalMetric]; singleLayout?: 'stacked-mobile' | 'inline' }
export interface ChartHoverTooltipProps { label?: string; icon?: IconName; rows: { name: string; value: string; color?: Color | string }[] }
export interface KPICardProps { title: string; value: string | number; icon?: IconName; color?: Color; showIconBackground?: boolean; change?: string; changeType?: 'positive' | 'negative' | 'neutral'; trendType?: 'up' | 'down' | 'neutral'; deltaLabel?: string; inverseDelta?: boolean; subtitle?: string; chipPosition?: 'top' | 'inline'; chipVariant?: 'flat' | 'solid' | 'bordered'; endContent?: ReactNode; footer?: ReactNode; size?: 'default' | 'compact'; mode?: 'edit' | 'preview'; className?: string }
export interface MacroCardProps { type?: 'kcal' | 'proteina' | 'carboidrato' | 'gordura' | 'fibra'; value: number; target?: number; unit?: string; label?: string; color?: Color; showProgress?: boolean; showPercentage?: boolean; size?: 'sm' | 'md' | 'lg'; className?: string }
export interface CircleChartCardProps { title?: string; icon?: IconName; color?: Color; data: { name: string; value: number; color?: Color | string }[]; height?: number; showTotal?: boolean; totalLabel?: string; headerAction?: ReactNode; variant?: 'solid' | 'glass'; wrapInCard?: boolean; mode?: 'edit' | 'preview'; emptyMessage?: string; emptyIcon?: IconName; className?: string }

/* ---------- Export V2 (papel) ---------- */
export interface ExportDocumentProps { runningTitle?: string; runningPatient?: string; footerBrand?: string; gap?: number; children: ReactNode }
export interface SelectableChipProps { label: string; isSelected?: boolean; isSpecial?: boolean; badges?: { icon?: IconName; count: number }[]; disabled?: boolean; size?: 'sm' | 'md' | 'lg'; onToggle?: () => void }
export interface EvolucaoHeaderActionsProps { mode?: 'edit' | 'preview'; showDetails?: boolean; period?: string; showRecordFilter?: boolean; showExport?: boolean }
export interface MetricBandProps { items: { label: string; value: string; unit?: string; accentColor?: string; delta?: { txt: string; dir: 'up' | 'down' | 'neutral'; tone?: 'neutral' | 'pos' | 'neg' } }[] }
export interface ExportModalUnifiedProps { title?: string; patient?: string; subtitle?: string; options?: { title: string; description?: string; on?: boolean }[]; preview?: ReactNode; height?: number }

/* ---------- Care (paciente) ---------- */
export interface CareShellProps { device?: 'mobile' | 'desktop'; active?: 'home' | 'saude' | 'prescricoes' | 'dieta'; theme?: 'dark' | 'light'; logoSrc?: string; patient?: string; identity?: string; notifications?: number; height?: number; children: ReactNode }
export interface CareCardProps { variant?: 'list' | 'hero' | 'kpi'; eyebrow?: string; title: string; meta?: string; facts?: MetaItem[]; date?: string; icon?: IconName; value?: ReactNode; chip?: ReactNode; chevron?: boolean; body?: ReactNode; tone?: 'default' | 'warning'; color?: Color; subtitle?: string; footer?: ReactNode }
export interface CareTabsProps { items: { key: string; title: ReactNode }[]; selected?: string; onChange?: (key: string) => void; ariaLabel?: string }
export interface CareTableProps { columns: string[]; rows: string[][]; density?: 'card' | 'inline'; minWidth?: number; emphasis?: boolean; stickyFirst?: boolean; ariaLabel?: string }

declare global {
  interface Window {
    DietFlow: Record<string, any> & {
      MODAL_SIZES: { compact: 384; default: 512; wide: 768; cover: 'cover'; fullscreen: 'full' };
      CHART_HEIGHT: { COMPACT: 130; SIMPLE: 220; CLINICAL: 300; DUAL_AXIS: 350 };
      DENSITY: Record<Density, { inputSize: string; buttonSize: string; gap: number; section: number; list: number; sectionGap: number; cardPad: number; cardStack: number }>;
    };
  }
}
