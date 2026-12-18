import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

/**
 * 1. Button
 */
export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  icon: Icon,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
  title,
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      title={title}
      className={`ds-btn ds-btn-${variant} ds-btn-${size} ${className}`.trim()}
    >
      {Icon && <Icon size={size === 'sm' ? 13 : 15} aria-hidden="true" />}
      {children && <span>{children}</span>}
    </button>
  );
}

/**
 * 2. Input (text, search, or select using the same design language)
 */
export function Input({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
  as = 'input',
  type = 'text',
  error,
  children,
  className = '',
  'aria-label': ariaLabel,
}) {
  return (
    <label className={`ds-field ${className}`.trim()}>
      {label && <span className="ds-field-label">{label}</span>}
      <span className={`ds-input-wrap ${error ? 'is-error' : ''}`}>
        {Icon && <Icon size={14} className="ds-input-icon" aria-hidden="true" />}
        {as === 'select' ? (
          <select
            className={`ds-input ${Icon ? 'has-icon' : ''}`}
            value={value}
            onChange={onChange}
            aria-label={ariaLabel || label}
          >
            {children}
          </select>
        ) : (
          <input
            type={type}
            className={`ds-input ${Icon ? 'has-icon' : ''}`}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            aria-label={ariaLabel || label}
          />
        )}
      </span>
      {error && <span className="ds-field-error">{error}</span>}
    </label>
  );
}

/**
 * 3. StatusTag (semantic pills + explicit Waiting on Client / Waiting on Us markers)
 */
export function StatusTag({ tone = 'neutral', icon: Icon, children, className = '' }) {
  return (
    <span className={`ds-tag ds-tag-${tone} ${className}`.trim()}>
      {Icon && <Icon size={12} strokeWidth={2.2} aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

/**
 * 4. Card (consistent container across Home, Before-Call, Modules, and Design System)
 */
export function Card({
  eyebrow,
  title,
  subtitle,
  actions,
  accent = 'none',
  padding = 'md',
  className = '',
  children,
}) {
  return (
    <section className={`ds-card ds-card-pad-${padding} ds-card-accent-${accent} ${className}`.trim()}>
      {(eyebrow || title || subtitle || actions) && (
        <header className="ds-card-head">
          <div className="ds-card-head-text">
            {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
            {title && <h2 className="ds-card-title">{title}</h2>}
            {subtitle && <p className="ds-card-sub">{subtitle}</p>}
          </div>
          {actions && <div className="ds-card-actions">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

/**
 * 5. TableRow (unified scannable row across Projects, Finance, Hiring, Sales, and Home)
 */
export function TableRow({
  leading,
  title,
  subtitle,
  tags,
  trailing,
  accent = 'none',
  onClick,
  selected = false,
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`ds-row ds-row-accent-${accent} ${onClick ? 'is-interactive' : ''} ${
        selected ? 'is-selected' : ''
      }`.trim()}
    >
      <div className="ds-row-main">
        {leading && <div className="ds-row-leading">{leading}</div>}
        <div className="ds-row-text">
          <div className="ds-row-title">{title}</div>
          {subtitle && <div className="ds-row-sub">{subtitle}</div>}
        </div>
      </div>
      {tags && <div className="ds-row-tags">{tags}</div>}
      {trailing && <div className="ds-row-trailing">{trailing}</div>}
    </Tag>
  );
}

/**
 * 6. Tabs (pill or underline switcher)
 */
export function Tabs({ tabs, activeId, onChange, variant = 'pill', className = '' }) {
  return (
    <div className={`ds-tabs ds-tabs-${variant} ${className}`.trim()} role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`ds-tab ${active ? 'is-active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && <span className="ds-tab-count">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 7. EmptyState
 */
export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="ds-empty">
      {Icon && (
        <div className="ds-empty-icon" aria-hidden="true">
          <Icon size={20} />
        </div>
      )}
      <h3 className="ds-empty-title">{title}</h3>
      <p className="ds-empty-desc">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

const ALERT_ICONS = {
  info: Info,
  warning: AlertTriangle,
  danger: XCircle,
  success: CheckCircle2,
};

/**
 * 8. Alert
 */
export function Alert({ tone = 'info', title, description, actionLabel, onAction, icon }) {
  const Icon = icon || ALERT_ICONS[tone] || Info;
  return (
    <div className={`ds-alert ds-alert-${tone}`} role="status">
      <div className="ds-alert-icon" aria-hidden="true">
        <Icon size={17} />
      </div>
      <div className="ds-alert-body">
        {title && <div className="ds-alert-title">{title}</div>}
        {description && <div className="ds-alert-desc">{description}</div>}
      </div>
      {actionLabel && onAction && (
        <Button variant={tone === 'danger' ? 'danger' : 'secondary'} size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
