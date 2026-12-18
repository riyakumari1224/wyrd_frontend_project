import { useMemo, useState } from 'react';
import { CheckCircle2, Clock3, PhoneCall, Search, UserCheck } from 'lucide-react';
import { APP_MODULES, CLIENTS_DATA, buildUnifiedAttentionFeed } from '../data/studioData';
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from '../ds';

const STATUS_DISPLAY = {
  urgent: { label: 'Urgent', tone: 'danger' },
  overdue: { label: 'Overdue', tone: 'danger' },
  blocked: { label: 'Blocked', tone: 'warning' },
  in_progress: { label: 'In progress', tone: 'purple' },
  on_track: { label: 'On track', tone: 'success' },
};

export default function HomeScreen({ role, onOpenClientCall, onOpenModule }) {
  const [ownerTab, setOwnerTab] = useState('all'); // 'all' | 'us' | 'client'
  const [appFilter, setAppFilter] = useState('all');
  const [search, setSearch] = useState('');

  const feed = useMemo(() => buildUnifiedAttentionFeed(role.apps), [role.apps]);

  const waitingOnUsCount = useMemo(
    () => feed.filter((item) => item.waitingOn === 'us').length,
    [feed]
  );
  const waitingOnClientCount = useMemo(
    () => feed.filter((item) => item.waitingOn === 'client').length,
    [feed]
  );

  const urgentCallClient = useMemo(
    () => CLIENTS_DATA.find((c) => c.nextCall.inMinutes <= 15),
    []
  );

  const filteredFeed = useMemo(() => {
    const q = search.trim().toLowerCase();
    return feed.filter((item) => {
      if (ownerTab !== 'all' && item.waitingOn !== ownerTab) return false;
      if (appFilter !== 'all' && item.app !== appFilter) return false;
      if (q) {
        const hay = `${item.uid} ${item.appLabel} ${item.clientName} ${item.title} ${item.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [feed, ownerTab, appFilter, search]);

  const visibleAppMeta = APP_MODULES.filter((m) => role.apps.includes(m.id));

  return (
    <div className="stack-md">
      {urgentCallClient && (
        <Alert
          tone="warning"
          icon={PhoneCall}
          title={`Client call in ${urgentCallClient.nextCall.inMinutes} minutes: ${urgentCallClient.name}`}
          description={`Last said (${urgentCallClient.lastClientMessage.timeAgo}): “${urgentCallClient.lastClientMessage.quote}”`}
          actionLabel="Open Before-Call Brief"
          onAction={() => onOpenClientCall(urgentCallClient.id)}
        />
      )}

      {/* 3 At-a-glance Summary Cards */}
      <div className="grid-3">
        <Card eyebrow="Our Court" accent="purple" padding="md">
          <div className="metric-num">{waitingOnUsCount}</div>
          <div className="ds-card-sub">
            Items <strong>waiting on us</strong> across {visibleAppMeta.length} active apps
          </div>
          <div style={{ marginTop: '10px' }}>
            <Button
              variant={ownerTab === 'us' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setOwnerTab(ownerTab === 'us' ? 'all' : 'us')}
            >
              {ownerTab === 'us' ? 'Showing Waiting on Us' : 'Filter Waiting on Us'}
            </Button>
          </div>
        </Card>

        <Card eyebrow="Their Court" accent="warning" padding="md">
          <div className="metric-num is-warning">{waitingOnClientCount}</div>
          <div className="ds-card-sub">
            Items <strong>waiting on client</strong> (approvals, SOWs, payments)
          </div>
          <div style={{ marginTop: '10px' }}>
            <Button
              variant={ownerTab === 'client' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setOwnerTab(ownerTab === 'client' ? 'all' : 'client')}
            >
              {ownerTab === 'client' ? 'Showing Waiting on Client' : 'Filter Waiting on Client'}
            </Button>
          </div>
        </Card>

        <Card eyebrow="Role Workspace" accent="success" padding="md">
          <div className="metric-num is-success">
            {visibleAppMeta.length} / {APP_MODULES.length}
          </div>
          <div className="ds-card-sub">
            Signed in as <strong>{role.name}</strong> ({visibleAppMeta.map((a) => a.label).join(', ')})
          </div>
          <div style={{ marginTop: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {visibleAppMeta.map((m) => (
              <Button key={m.id} variant="ghost" size="sm" onClick={() => onOpenModule(m.id)}>
                {m.label}
              </Button>
            ))}
          </div>
        </Card>
      </div>

      {/* Unified Attention Feed */}
      <Card
        eyebrow="Today's Cross-App Triage"
        title="What needs attention today"
        subtitle={`Scoped to ${role.title} · ${filteredFeed.length} action items`}
        actions={
          <Tabs
            tabs={[
              { id: 'all', label: 'All attention', count: feed.length },
              { id: 'us', label: 'Waiting on Us', count: waitingOnUsCount },
              { id: 'client', label: 'Waiting on Client', count: waitingOnClientCount },
            ]}
            activeId={ownerTab}
            onChange={setOwnerTab}
          />
        }
      >
        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '14px',
          }}
        >
          <div style={{ flex: '1 1 260px' }}>
            <Input
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search across Projects, Clients, Finance, Hiring, Sales..."
              aria-label="Search attention items"
            />
          </div>
          <div style={{ width: '190px' }}>
            <Input
              as="select"
              value={appFilter}
              onChange={(e) => setAppFilter(e.target.value)}
              aria-label="Filter by app"
            >
              <option value="all">All visible apps ({visibleAppMeta.length})</option>
              {visibleAppMeta.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </Input>
          </div>
        </div>

        {filteredFeed.length === 0 ? (
          <EmptyState
            icon={CheckCircle2}
            title="Nothing matches this attention filter"
            description="Clear your search or ownership filter to see all active cross-app items."
            actionLabel="Show all attention"
            onAction={() => {
              setOwnerTab('all');
              setAppFilter('all');
              setSearch('');
            }}
          />
        ) : (
          <div className="ds-table-list">
            {filteredFeed.map((item) => {
              const st = STATUS_DISPLAY[item.status] || { label: item.status, tone: 'neutral' };
              const accent =
                item.status === 'urgent' || item.status === 'overdue'
                  ? 'danger'
                  : item.status === 'blocked'
                  ? 'warning'
                  : 'purple';

              return (
                <TableRow
                  key={item.uid}
                  accent={accent}
                  onClick={() =>
                    item.isCallPrep ? onOpenClientCall(item.clientId) : onOpenModule(item.app)
                  }
                  leading={<StatusTag tone="purple">{item.appLabel}</StatusTag>}
                  title={
                    <span>
                      {item.title}{' '}
                      <span
                        style={{
                          fontFamily: 'var(--ds-font-mono)',
                          fontSize: '11px',
                          color: 'var(--ds-text-muted)',
                          marginLeft: '6px',
                        }}
                      >
                        {item.uid}
                      </span>
                    </span>
                  }
                  subtitle={`${item.clientName} · ${item.subtitle}`}
                  tags={
                    <>
                      <StatusTag
                        tone={item.waitingOn === 'client' ? 'client' : 'us'}
                        icon={item.waitingOn === 'client' ? Clock3 : UserCheck}
                      >
                        {item.waitingLabel}
                      </StatusTag>
                      <StatusTag tone={st.tone}>{st.label}</StatusTag>
                    </>
                  }
                  trailing={item.dueLabel}
                />
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
