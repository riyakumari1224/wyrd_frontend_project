import StatusBadge from './StatusBadge';
import {
  PRIORITY_META,
  formatRelativeDue,
  formatShortDate,
  isDueTodayItem,
  isOverdueItem,
} from '../utils/triage';

export default function WorkRow({ item, todayIso, peopleByInitials, isSelected, onSelect }) {
  const isDone = item.status === 'done';
  const overdue = isOverdueItem(item, todayIso);
  const dueToday = isDueTodayItem(item, todayIso);
  const blocked = item.status === 'blocked';
  const urgent = item.priority === 'urgent';

  const rowClasses = [
    'work-row',
    overdue ? 'is-overdue' : '',
    blocked ? 'is-blocked' : '',
    dueToday ? 'is-today' : '',
    urgent ? 'is-urgent' : '',
    isDone ? 'is-done' : '',
    isSelected ? 'is-selected' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const relativeDue = formatRelativeDue(item.due, todayIso, isDone);
  const exactDue = formatShortDate(item.due);

  return (
    <button type="button" className={rowClasses} onClick={() => onSelect(item)}>
      <span className="row-mobile-top">
        <span className="row-primary">
          <span className="row-title">{item.title}</span>
          <span className="row-submeta">
            <span className="mono-id">{item.id}</span>
            <span className="type-tag">{item.type}</span>
          </span>
        </span>

        <span className="row-client-brand">
          <span className="client-name">{item.client}</span>
          <span className="brand-name">{item.brand}</span>
        </span>
      </span>

      <span className="row-mobile-footer">
        <StatusBadge status={item.status} />

        <span className={`priority-badge priority-${item.priority}`}>
          {PRIORITY_META[item.priority]?.label || item.priority}
        </span>

        <span className="owners-stack">
          {item.owners.map((initials) => {
            const person = peopleByInitials.get(initials);
            const title = person ? `${person.name} (${person.role})` : initials;
            return (
              <span key={initials} className="owner-chip" title={title}>
                {initials}
              </span>
            );
          })}
        </span>

        <span className="row-due">
          <span
            className={`due-relative ${overdue ? 'is-overdue' : dueToday ? 'is-today' : ''}`}
          >
            {relativeDue}
          </span>
          {relativeDue !== exactDue && <span className="due-exact">{exactDue}</span>}
        </span>
      </span>
    </button>
  );
}
