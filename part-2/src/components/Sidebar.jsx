import {
  Briefcase,
  Building2,
  FolderKanban,
  Home,
  Layers,
  PhoneCall,
  ReceiptIndianRupee,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { APP_MODULES, ROLES } from '../data/studioData';
import { Button, Input } from '../ds';

const APP_ICONS = {
  projects: FolderKanban,
  clients: Building2,
  finance: ReceiptIndianRupee,
  hiring: Users,
  sales: TrendingUp,
};

export default function Sidebar({
  isOpen,
  onClose,
  activePage,
  onNavigate,
  role,
  onRoleChange,
  appCounts,
  attentionTotal,
}) {
  const visibleApps = APP_MODULES.filter((m) => role.apps.includes(m.id));

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-label="Unified workspace navigation">
        <div className="brand-row">
          <div>
            <div className="brand-title">Wyrd One</div>
            <div className="brand-sub">Five apps, one home</div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            icon={X}
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          />
        </div>

        {/* Role Persona Switcher (Demonstrates 5-app vs 2-app navigation) */}
        <div className="role-box">
          <div className="role-pill-row">
            <span className="avatar-circle">{role.initials}</span>
            <div>
              <div className="role-name">{role.name}</div>
              <div className="role-desc">{role.description}</div>
            </div>
          </div>
          <Input
            as="select"
            aria-label="Switch workspace role view"
            value={role.id}
            onChange={(e) => onRoleChange(e.target.value)}
          >
            {ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </Input>
        </div>

        {/* Core Unified Screens */}
        <nav className="nav-group" aria-label="Core workspace">
          <p className="nav-section-label">Workspace</p>
          <button
            type="button"
            className={`nav-item ${activePage === 'home' ? 'is-active' : ''}`}
            onClick={() => {
              onNavigate('home');
              onClose();
            }}
          >
            <span className="nav-item-left">
              <Home size={16} />
              <span>Home</span>
            </span>
            <span className="nav-badge nav-badge-alert">{attentionTotal}</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activePage === 'before-call' ? 'is-active' : ''}`}
            onClick={() => {
              onNavigate('before-call');
              onClose();
            }}
          >
            <span className="nav-item-left">
              <PhoneCall size={16} />
              <span>Before Client Call</span>
            </span>
            <span className="nav-badge">10m</span>
          </button>
        </nav>

        {/* Adaptive App Navigation (5 apps for Producer, 2 apps for Editor) */}
        <nav className="nav-group" aria-label="Studio apps">
          <p className="nav-section-label">
            Apps ({visibleApps.length} of {APP_MODULES.length})
          </p>
          {visibleApps.map((mod) => {
            const Icon = APP_ICONS[mod.id] || Briefcase;
            return (
              <button
                key={mod.id}
                type="button"
                className={`nav-item ${activePage === mod.id ? 'is-active' : ''}`}
                onClick={() => {
                  onNavigate(mod.id);
                  onClose();
                }}
              >
                <span className="nav-item-left">
                  <Icon size={16} />
                  <span>{mod.label}</span>
                </span>
                <span className="nav-badge">{appCounts[mod.id] ?? 0}</span>
              </button>
            );
          })}
        </nav>

        {/* Design System */}
        <nav className="nav-group" aria-label="Design system" style={{ marginTop: 'auto' }}>
          <p className="nav-section-label">Foundation</p>
          <button
            type="button"
            className={`nav-item ${activePage === 'design-system' ? 'is-active' : ''}`}
            onClick={() => {
              onNavigate('design-system');
              onClose();
            }}
          >
            <span className="nav-item-left">
              <Layers size={16} />
              <span>Design System</span>
            </span>
            <span className="nav-badge">8</span>
          </button>
        </nav>
      </aside>
    </>
  );
}
