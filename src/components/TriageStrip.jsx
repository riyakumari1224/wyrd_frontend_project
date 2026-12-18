import { AlertTriangle, CalendarClock, Users } from 'lucide-react';

export default function TriageStrip({
  stats,
  quickView,
  onQuickViewChange,
  clientFilter,
  onClientChange,
}) {
  const attentionSelected = quickView === 'attention';
  const todaySelected = quickView === 'today_urgent';

  return (
    <section className="triage-grid" aria-label="10 AM Studio Triage">
      <button
        type="button"
        className={`triage-card is-danger is-clickable ${attentionSelected ? 'is-selected' : ''}`}
        onClick={() => onQuickViewChange(attentionSelected ? 'all' : 'attention')}
      >
        <div className="triage-q">
          <span>1. What’s broken or late?</span>
          <AlertTriangle size={14} aria-hidden="true" />
        </div>
        <div className="triage-metric-row">
          <span className="triage-big">{stats.attentionCount}</span>
          <span className="triage-breakdown">
            {stats.overdueCount} overdue · {stats.blockedCount} blocked
          </span>
        </div>
        <span className="triage-foot">
          {attentionSelected ? 'Showing only late & blocked (click to show all)' : 'Click to isolate late & blocked work'}
        </span>
      </button>

      <button
        type="button"
        className={`triage-card is-warning is-clickable ${todaySelected ? 'is-selected' : ''}`}
        onClick={() => onQuickViewChange(todaySelected ? 'all' : 'today_urgent')}
      >
        <div className="triage-q">
          <span>2. What needs action today?</span>
          <CalendarClock size={14} aria-hidden="true" />
        </div>
        <div className="triage-metric-row">
          <span className="triage-big">{stats.todayUrgentCount}</span>
          <span className="triage-breakdown">
            {stats.dueTodayCount} due today · {stats.urgentActiveCount} urgent · {stats.clientReviewCount} in client review
          </span>
        </div>
        <span className="triage-foot">
          {todaySelected ? 'Showing today & urgent (click to show all)' : 'Click to focus on today’s schedule & urgent'}
        </span>
      </button>

      <div className="triage-card is-clients">
        <div className="triage-q">
          <span>3. Which client is slipping?</span>
          <Users size={14} aria-hidden="true" />
        </div>
        <div className="client-health-list">
          {stats.clientHealth.length === 0 ? (
            <span className="triage-breakdown">No active client work</span>
          ) : (
            stats.clientHealth.map((c) => {
              const isSelected = clientFilter === c.name;
              const shortName = c.name.split(' ')[0];
              return (
                <button
                  key={c.name}
                  type="button"
                  className={`client-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => onClientChange(isSelected ? 'all' : c.name)}
                  title={`${c.name}: ${c.totalActive} active, ${c.attentionCount} overdue/blocked`}
                >
                  <span>{shortName}</span>
                  {c.attentionCount > 0 ? (
                    <span className="client-pill-alert">{c.attentionCount} late/blk</span>
                  ) : (
                    <span className="client-pill-ok">on track</span>
                  )}
                </button>
              );
            })
          )}
        </div>
        <span className="triage-foot">Click a client pill to filter its deliverables</span>
      </div>
    </section>
  );
}
