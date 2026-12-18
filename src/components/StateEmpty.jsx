import { Inbox, SearchX } from 'lucide-react';

export default function StateEmpty({ mode, onSwitchToNormal, onClearFilters }) {
  if (mode === 'no-data') {
    return (
      <section className="empty-state" aria-label="Empty workspace">
        <span className="empty-icon" aria-hidden="true">
          <Inbox size={20} />
        </span>
        <h2 className="empty-title">All caught up — no jobs in queue</h2>
        <p className="empty-desc">
          There are currently 0 work items loaded for this workspace. New shoots, post-production
          passes, and client deliverables will appear here as soon as they are scheduled.
        </p>
        <button type="button" className="primary-btn" onClick={onSwitchToNormal}>
          Load normal dataset (50 items)
        </button>
      </section>
    );
  }

  return (
    <section className="empty-state" aria-label="No matching work items">
      <span className="empty-icon" aria-hidden="true">
        <SearchX size={20} />
      </span>
      <h2 className="empty-title">No deliverables match your filters</h2>
      <p className="empty-desc">
        Try clearing one of your active filters or widening your search query to bring back the
        rest of the production queue.
      </p>
      <button type="button" className="primary-btn" onClick={onClearFilters}>
        Clear all filters
      </button>
    </section>
  );
}
