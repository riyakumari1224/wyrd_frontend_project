import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTION_STAGES, STATUS_META } from '../utils/triage';

export default function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  ownerFilter,
  onOwnerChange,
  clientFilter,
  onClientChange,
  stageFilter,
  onStageChange,
  quickView,
  onQuickViewChange,
  groupBy,
  onGroupByChange,
  sortBy,
  onSortByChange,
  people,
  filteredCount,
  totalCount,
  onClearAll,
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const activeChips = [];
  if (quickView !== 'all') {
    activeChips.push({
      key: 'quickView',
      label: quickView === 'attention' ? 'Focus: Late & Blocked' : 'Focus: Today & Urgent',
      clear: () => onQuickViewChange('all'),
    });
  }
  if (stageFilter !== 'all') {
    const stage = PRODUCTION_STAGES.find((s) => s.id === stageFilter);
    activeChips.push({
      key: 'stage',
      label: `Stage: ${stage?.label || stageFilter}`,
      clear: () => onStageChange('all'),
    });
  }
  if (clientFilter !== 'all') {
    activeChips.push({
      key: 'client',
      label: `Client: ${clientFilter}`,
      clear: () => onClientChange('all'),
    });
  }
  if (statusFilter !== 'all') {
    const label =
      statusFilter === 'overdue'
        ? 'Overdue'
        : STATUS_META[statusFilter]?.label || statusFilter;
    activeChips.push({
      key: 'status',
      label: `Status: ${label}`,
      clear: () => onStatusChange('all'),
    });
  }
  if (priorityFilter !== 'all') {
    activeChips.push({
      key: 'priority',
      label: `Priority: ${priorityFilter}`,
      clear: () => onPriorityChange('all'),
    });
  }
  if (ownerFilter !== 'all') {
    const person = people.find((p) => p.initials === ownerFilter);
    activeChips.push({
      key: 'owner',
      label: `Owner: ${person ? person.name : ownerFilter}`,
      clear: () => onOwnerChange('all'),
    });
  }
  if (search.trim()) {
    activeChips.push({
      key: 'search',
      label: `Search: “${search.trim()}”`,
      clear: () => onSearchChange(''),
    });
  }

  return (
    <div className="filter-bar" role="region" aria-label="Filter and view controls">
      <div className="filter-top-row">
        <div className="search-wrap">
          <Search size={14} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search title, WRD-ID, brand, type, or owner..."
            aria-label="Search work items"
          />
          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="icon-btn mobile-filter-toggle"
          onClick={() => setMobileExpanded((v) => !v)}
          aria-expanded={mobileExpanded}
        >
          <SlidersHorizontal size={14} />
          <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
        </button>

        <div className={`filter-selects ${mobileExpanded ? '' : 'is-collapsed-mobile'}`}>
          <select
            className="select-control"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="overdue">Overdue (active)</option>
            <option value="blocked">Blocked</option>
            <option value="client_review">Client review</option>
            <option value="in_progress">In progress</option>
            <option value="todo">To do</option>
            <option value="done">Done</option>
          </select>

          <select
            className="select-control"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="all">All priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>

          <select
            className="select-control"
            value={ownerFilter}
            onChange={(e) => onOwnerChange(e.target.value)}
            aria-label="Filter by owner"
          >
            <option value="all">All owners</option>
            {people.map((p) => (
              <option key={p.initials} value={p.initials}>
                {p.name} ({p.initials})
              </option>
            ))}
          </select>

          <select
            className="select-control"
            value={groupBy}
            onChange={(e) => onGroupByChange(e.target.value)}
            aria-label="Group work items"
          >
            <option value="urgency">Group: Triage urgency</option>
            <option value="client">Group: Client</option>
            <option value="owner">Group: Owner</option>
            <option value="none">Flat list</option>
          </select>

          <select
            className="select-control"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            aria-label="Sort work items"
          >
            <option value="urgency">Sort: Urgency first</option>
            <option value="due_asc">Sort: Due soonest</option>
            <option value="priority_desc">Sort: Priority</option>
            <option value="id_asc">Sort: ID</option>
          </select>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="active-filters-row">
          <span className="group-subtitle">
            Showing {filteredCount} of {totalCount}:
          </span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              className="active-filter-chip"
              onClick={chip.clear}
              title="Click to remove filter"
            >
              <span>{chip.label}</span>
              <X size={12} aria-hidden="true" />
            </button>
          ))}
          <button type="button" className="clear-all-btn" onClick={onClearAll}>
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
