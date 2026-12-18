import { useEffect } from 'react';
import { X } from 'lucide-react';
import StatusBadge from './StatusBadge';
import {
  PRIORITY_META,
  STATUS_META,
  formatRelativeDue,
  formatShortDate,
  isOverdueItem,
} from '../utils/triage';

export default function WorkDetailDrawer({
  item,
  todayIso,
  peopleByInitials,
  onClose,
  onUpdateItem,
}) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const isDone = item.status === 'done';
  const overdue = isOverdueItem(item, todayIso);
  const relativeDue = formatRelativeDue(item.due, todayIso, isDone);

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-item-title"
    >
      <div className="drawer-panel">
        <div className="drawer-head">
          <div>
            <span className="mono-id">{item.id}</span>
            <h2 id="drawer-item-title" className="drawer-title">
              {item.title}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close details">
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <StatusBadge status={item.status} />
          <span className={`priority-badge priority-${item.priority}`}>
            {PRIORITY_META[item.priority]?.label || item.priority} priority
          </span>
          <span
            className={`due-relative ${overdue ? 'is-overdue' : ''}`}
            style={{ marginLeft: 'auto' }}
          >
            {relativeDue} ({formatShortDate(item.due)})
          </span>
        </div>

        <div className="drawer-grid">
          <div className="drawer-field">
            <span className="drawer-label">Client</span>
            <span className="drawer-value">{item.client}</span>
          </div>
          <div className="drawer-field">
            <span className="drawer-label">Brand</span>
            <span className="drawer-value">{item.brand}</span>
          </div>
          <div className="drawer-field">
            <span className="drawer-label">Deliverable type</span>
            <span className="drawer-value">{item.type}</span>
          </div>
          <div className="drawer-field">
            <span className="drawer-label">Due date</span>
            <span className="drawer-value">
              {item.due} ({formatShortDate(item.due)})
            </span>
          </div>
        </div>

        <div className="drawer-field">
          <span className="drawer-label">Assigned team</span>
          <div className="drawer-owners-list">
            {item.owners.map((initials) => {
              const person = peopleByInitials.get(initials);
              return (
                <div key={initials} className="drawer-owner-card">
                  <div className="drawer-owner-left">
                    <span className="owner-initials-dot">{initials}</span>
                    <div>
                      <div style={{ fontWeight: 500 }}>
                        {person ? person.name : initials}
                      </div>
                      <div className="owner-role-sub">
                        {person ? person.role : 'Team member'}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="drawer-triage-box">
          <span className="drawer-label">10 AM Triage Actions (Session)</span>
          <div className="drawer-select-row">
            <label className="drawer-field">
              <span className="owner-role-sub">Update status</span>
              <select
                value={item.status}
                onChange={(e) => onUpdateItem(item.id, { status: e.target.value })}
              >
                {Object.entries(STATUS_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="drawer-field">
              <span className="owner-role-sub">Update priority</span>
              <select
                value={item.priority}
                onChange={(e) => onUpdateItem(item.id, { priority: e.target.value })}
              >
                {Object.entries(PRIORITY_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
