import { X } from 'lucide-react';
import { PRODUCTION_STAGES, formatShortDate } from '../utils/triage';

export default function Sidebar({
  isOpen,
  onClose,
  todayIso,
  stageFilter,
  onStageChange,
  clientFilter,
  onClientChange,
  ownerFilter,
  onOwnerChange,
  stageCounts,
  clientHealth,
  ownerLoad,
}) {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-label="Studio navigation">
        <div className="sidebar-brand-row">
          <div className="brand">Workspace</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {todayIso && <span className="today-chip">{formatShortDate(todayIso)}</span>}
            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Close navigation"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <nav className="sidebar-section" aria-label="Production stages">
          <p className="nav-label">Production</p>
          {PRODUCTION_STAGES.map((stage) => {
            const active = stageFilter === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                className={`nav-btn ${active ? 'is-active' : ''}`}
                onClick={() => {
                  onStageChange(stage.id);
                  onClose();
                }}
              >
                <span className="nav-btn-text">{stage.label}</span>
                <span className="nav-count">{stageCounts[stage.id] ?? 0}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-section" aria-label="Clients">
          <p className="nav-label">Clients</p>
          <button
            type="button"
            className={`nav-btn ${clientFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => {
              onClientChange('all');
              onClose();
            }}
          >
            <span className="nav-btn-text">All clients</span>
            <span className="nav-count">{clientHealth.length}</span>
          </button>
          {clientHealth.map((client) => {
            const active = clientFilter === client.name;
            return (
              <button
                key={client.name}
                type="button"
                className={`nav-btn ${active ? 'is-active' : ''}`}
                onClick={() => {
                  onClientChange(active ? 'all' : client.name);
                  onClose();
                }}
              >
                <span className="nav-btn-text">{client.name}</span>
                <span className="nav-meta">
                  {client.attentionCount > 0 && (
                    <span
                      className="nav-alert-pill"
                      title={`${client.attentionCount} overdue or blocked`}
                    >
                      {client.attentionCount}!
                    </span>
                  )}
                  <span className="nav-count">{client.totalActive}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-section" aria-label="Team workload">
          <p className="nav-label">Team (10 AM Load)</p>
          <button
            type="button"
            className={`nav-btn ${ownerFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => {
              onOwnerChange('all');
              onClose();
            }}
          >
            <span className="nav-btn-text">Everyone</span>
            <span className="nav-count">{ownerLoad.length}</span>
          </button>
          {ownerLoad.map((person) => {
            const active = ownerFilter === person.initials;
            return (
              <button
                key={person.initials}
                type="button"
                className={`nav-btn ${active ? 'is-active' : ''}`}
                onClick={() => {
                  onOwnerChange(active ? 'all' : person.initials);
                  onClose();
                }}
                title={`${person.name} — ${person.role}`}
              >
                <span className="nav-btn-left">
                  <span className="owner-initials-dot">{person.initials}</span>
                  <span className="nav-btn-text">
                    {person.name}
                    <span className="owner-role-sub">{person.role}</span>
                  </span>
                </span>
                <span className="nav-meta">
                  {person.attentionCount > 0 && (
                    <span
                      className="nav-alert-pill"
                      title={`${person.attentionCount} overdue or blocked`}
                    >
                      {person.attentionCount}!
                    </span>
                  )}
                  <span className="nav-count">{person.activeCount}</span>
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
