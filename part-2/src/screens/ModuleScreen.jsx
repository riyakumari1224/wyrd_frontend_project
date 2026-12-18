import { useMemo, useState } from 'react';
import { Clock3, FolderOpen, PhoneCall, Search, UserCheck } from 'lucide-react';
import {
  CLIENTS_DATA,
  FINANCE_DATA,
  HIRING_DATA,
  PROJECTS_DATA,
  SALES_DATA,
} from '../data/studioData';
import { Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from '../ds';

const MODULE_META = {
  projects: {
    eyebrow: 'App 1 of 5 · Projects',
    title: 'Projects & Deliverables',
    subtitle: 'All active shoots, post-production cuts, and deliveries across clients',
  },
  clients: {
    eyebrow: 'App 2 of 5 · Clients',
    title: 'Client Accounts & Call Prep',
    subtitle: 'Latest client messages, retainers, and 1-click Before-Call briefs',
  },
  finance: {
    eyebrow: 'App 3 of 5 · Finance',
    title: 'Invoices & Payouts',
    subtitle: 'Retainers, reimbursements, and freelancer settlements',
  },
  hiring: {
    eyebrow: 'App 4 of 5 · Hiring',
    title: 'Crew & Talent Pipeline',
    subtitle: 'Open roles, freelance holds, and candidate offers linked to studio shoots',
  },
  sales: {
    eyebrow: 'App 5 of 5 · Sales',
    title: 'Pipeline & Renewals',
    subtitle: 'Retainer renewals, pitch decks, and SOW approvals',
  },
};

const STATUS_TONES = {
  urgent: { label: 'Urgent', tone: 'danger' },
  overdue: { label: 'Overdue', tone: 'danger' },
  blocked: { label: 'Blocked', tone: 'warning' },
  in_progress: { label: 'In progress', tone: 'purple' },
  on_track: { label: 'On track', tone: 'success' },
};

export default function ModuleScreen({ moduleId, onOpenClientCall }) {
  const [ownerTab, setOwnerTab] = useState('all');
  const [search, setSearch] = useState('');

  const meta = MODULE_META[moduleId] || MODULE_META.projects;

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (moduleId === 'clients') {
      return CLIENTS_DATA.filter((c) => {
        if (!q) return true;
        return `${c.name} ${c.brands.join(' ')} ${c.lastClientMessage.quote}`
          .toLowerCase()
          .includes(q);
      });
    }

    const source =
      moduleId === 'projects'
        ? PROJECTS_DATA
        : moduleId === 'finance'
        ? FINANCE_DATA
        : moduleId === 'hiring'
        ? HIRING_DATA
        : SALES_DATA;

    return source.filter((item) => {
      if (ownerTab !== 'all' && item.waitingOn !== ownerTab) return false;
      if (q) {
        const hay = `${item.id} ${item.clientName} ${item.title} ${item.waitingReason}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [moduleId, ownerTab, search]);

  return (
    <div className="stack-md">
      <Card
        eyebrow={meta.eyebrow}
        title={meta.title}
        subtitle={meta.subtitle}
        actions={
          moduleId !== 'clients' ? (
            <Tabs
              tabs={[
                { id: 'all', label: 'All' },
                { id: 'us', label: 'Waiting on Us' },
                { id: 'client', label: 'Waiting on Client' },
              ]}
              activeId={ownerTab}
              onChange={setOwnerTab}
            />
          ) : null
        }
      >
        <div style={{ marginBottom: '14px', maxWidth: '420px' }}>
          <Input
            icon={Search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${meta.title.toLowerCase()}...`}
            aria-label={`Search ${meta.title}`}
          />
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No matching records"
            description="Adjust your search or ownership filter to see items in this module."
            actionLabel="Reset filters"
            onAction={() => {
              setOwnerTab('all');
              setSearch('');
            }}
          />
        ) : moduleId === 'clients' ? (
          <div className="ds-table-list">
            {rows.map((c) => (
              <TableRow
                key={c.id}
                accent={c.nextCall.inMinutes <= 15 ? 'warning' : 'purple'}
                leading={<StatusTag tone="purple">{c.retainerMonthly}</StatusTag>}
                title={`${c.name} — ${c.brands.join(', ')}`}
                subtitle={`Last said (${c.lastClientMessage.timeAgo}): “${c.lastClientMessage.quote}”`}
                tags={
                  <StatusTag tone={c.health === 'needs_attention' ? 'warning' : 'success'}>
                    {c.nextCall.timeLabel}
                  </StatusTag>
                }
                trailing={
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={PhoneCall}
                    onClick={() => onOpenClientCall(c.id)}
                  >
                    Call Brief
                  </Button>
                }
              />
            ))}
          </div>
        ) : (
          <div className="ds-table-list">
            {rows.map((item) => {
              const st = STATUS_TONES[item.status] || { label: item.status, tone: 'neutral' };
              const accent =
                item.status === 'overdue' || item.status === 'urgent'
                  ? 'danger'
                  : item.status === 'blocked'
                  ? 'warning'
                  : 'purple';

              const extraSub =
                moduleId === 'projects'
                  ? `${item.stage} · ${item.owner}`
                  : moduleId === 'finance'
                  ? `${item.amount}`
                  : moduleId === 'hiring'
                  ? `${item.candidate} · ${item.stage}`
                  : `${item.value} · ${item.stage}`;

              return (
                <TableRow
                  key={item.id}
                  accent={accent}
                  onClick={() => onOpenClientCall(item.clientId)}
                  leading={<StatusTag tone="purple">{item.id}</StatusTag>}
                  title={item.title}
                  subtitle={`${item.clientName} · ${extraSub} — ${item.waitingReason}`}
                  tags={
                    <>
                      <StatusTag
                        tone={item.waitingOn === 'client' ? 'client' : 'us'}
                        icon={item.waitingOn === 'client' ? Clock3 : UserCheck}
                      >
                        {item.waitingLabelOverride ||
                          (item.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us')}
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
