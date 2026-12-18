import { useMemo, useState } from 'react';
import {
  Clock3,
  MessageSquareQuote,
  PhoneCall,
  UserCheck,
} from 'lucide-react';
import {
  CLIENTS_DATA,
  FINANCE_DATA,
  HIRING_DATA,
  PROJECTS_DATA,
  SALES_DATA,
} from '../data/studioData';
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from '../ds';

export default function BeforeCallScreen({ clientId, onSelectClient, role }) {
  const [contextTab, setContextTab] = useState('projects');

  const client = useMemo(
    () => CLIENTS_DATA.find((c) => c.id === clientId) || CLIENTS_DATA[0],
    [clientId]
  );

  const projects = useMemo(
    () => PROJECTS_DATA.filter((p) => p.clientId === client.id),
    [client.id]
  );
  const finance = useMemo(
    () => FINANCE_DATA.filter((f) => f.clientId === client.id),
    [client.id]
  );
  const hiring = useMemo(
    () => HIRING_DATA.filter((h) => h.clientId === client.id),
    [client.id]
  );
  const sales = useMemo(
    () => SALES_DATA.filter((s) => s.clientId === client.id),
    [client.id]
  );

  // Unified "Waiting on Us" vs "Waiting on Client" across every app for this client
  const waitingItems = useMemo(() => {
    const all = [
      ...projects.map((p) => ({
        id: p.id,
        app: 'Projects',
        title: p.title,
        reason: `${p.owner} · ${p.waitingReason}`,
        due: p.dueLabel,
        waitingOn: p.waitingOn,
        status: p.status,
      })),
      ...finance.map((f) => ({
        id: f.id,
        app: 'Finance',
        title: `${f.title} (${f.amount})`,
        reason: f.waitingReason,
        due: f.dueLabel,
        waitingOn: f.waitingOn,
        status: f.status,
      })),
      ...sales.map((s) => ({
        id: s.id,
        app: 'Sales',
        title: `${s.title} (${s.value})`,
        reason: `${s.stage} · ${s.waitingReason}`,
        due: s.dueLabel,
        waitingOn: s.waitingOn,
        status: s.status,
      })),
      ...hiring
        .filter((h) => h.status !== 'on_track')
        .map((h) => ({
          id: h.id,
          app: 'Hiring',
          title: `${h.title} — ${h.candidate}`,
          reason: h.waitingReason,
          due: h.dueLabel,
          waitingOn: h.waitingOn,
          status: h.status,
        })),
    ];

    return {
      us: all.filter((x) => x.waitingOn === 'us'),
      client: all.filter((x) => x.waitingOn === 'client'),
    };
  }, [projects, finance, sales, hiring]);

  const moduleTabs = [
    { id: 'projects', label: 'Projects', count: projects.length },
    ...(role.apps.includes('finance')
      ? [{ id: 'finance', label: 'Finance', count: finance.length }]
      : []),
    ...(role.apps.includes('sales')
      ? [{ id: 'sales', label: 'Sales', count: sales.length }]
      : []),
    ...(role.apps.includes('hiring')
      ? [{ id: 'hiring', label: 'Hiring & Crew', count: hiring.length }]
      : []),
    { id: 'comms', label: 'Comms Log', count: client.recentComms.length },
  ];

  const activeContextTab = moduleTabs.some((t) => t.id === contextTab) ? contextTab : 'projects';

  return (
    <div className="stack-md">
      {/* ABOVE THE FOLD: Client Switcher + Call Alert + Last Thing Client Said + Ownership Split */}
      <Alert
        tone={client.nextCall.inMinutes <= 15 ? 'warning' : 'info'}
        icon={PhoneCall}
        title={`${client.name} · ${client.nextCall.timeLabel}`}
        description={`Agenda: ${client.nextCall.topic} · With: ${client.nextCall.attendees}`}
        actionLabel="Join Call Checklist Ready"
        onAction={() => {}}
      />

      <Card
        eyebrow="10-Minute Call Prep"
        title={client.name}
        subtitle={`Brands: ${client.brands.join(', ')} · Monthly retainer: ${client.retainerMonthly} · Account: ${client.accountOwner} · Producer: ${client.producer}`}
        actions={
          <div style={{ width: '230px' }}>
            <Input
              as="select"
              value={client.id}
              onChange={(e) => onSelectClient(e.target.value)}
              aria-label="Select client for call brief"
            >
              {CLIENTS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.nextCall.inMinutes <= 15 ? 'In 10 min' : c.nextCall.timeLabel})
                </option>
              ))}
            </Input>
          </div>
        }
      >
        {/* Last thing the client said — visible immediately without scrolling */}
        <div className="quote-callout" aria-label="Last message from client">
          <div className="quote-meta">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <MessageSquareQuote size={15} />
              LAST THING THE CLIENT SAID · {client.lastClientMessage.sender}
            </span>
            <span>
              {client.lastClientMessage.channel} · {client.lastClientMessage.timeAgo}
            </span>
          </div>
          <p className="quote-text">“{client.lastClientMessage.quote}”</p>
        </div>
      </Card>

      {/* Immediate Two-Column Ownership Split: Waiting on Us vs Waiting on Client */}
      <div className="grid-2">
        <Card
          eyebrow="Our Court · Bring / Finish Now"
          title={`Waiting on Us (${waitingItems.us.length})`}
          subtitle="Commitments our team owes before or on this call"
          accent="purple"
        >
          {waitingItems.us.length === 0 ? (
            <EmptyState
              icon={UserCheck}
              title="Nothing waiting on our team"
              description="All internal deliverables and invoices for this client are currently clear."
            />
          ) : (
            <div className="ds-table-list">
              {waitingItems.us.map((item) => (
                <TableRow
                  key={item.id}
                  accent={item.status === 'urgent' || item.status === 'blocked' ? 'danger' : 'purple'}
                  leading={<StatusTag tone="purple">{item.app}</StatusTag>}
                  title={item.title}
                  subtitle={item.reason}
                  tags={
                    <StatusTag tone="us" icon={UserCheck}>
                      Waiting on Us
                    </StatusTag>
                  }
                  trailing={item.due}
                />
              ))}
            </div>
          )}
        </Card>

        <Card
          eyebrow="Their Court · Ask On This Call"
          title={`Waiting on Client (${waitingItems.client.length})`}
          subtitle="Approvals, payments, or signatures to unblock live"
          accent="warning"
        >
          {waitingItems.client.length === 0 ? (
            <EmptyState
              icon={Clock3}
              title="Nothing pending from the client"
              description="No open client approvals or overdue invoices for this account."
            />
          ) : (
            <div className="ds-table-list">
              {waitingItems.client.map((item) => (
                <TableRow
                  key={item.id}
                  accent={item.status === 'overdue' || item.status === 'urgent' ? 'warning' : 'none'}
                  leading={<StatusTag tone="purple">{item.app}</StatusTag>}
                  title={item.title}
                  subtitle={item.reason}
                  tags={
                    <StatusTag tone="client" icon={Clock3}>
                      Waiting on Client
                    </StatusTag>
                  }
                  trailing={item.due}
                />
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Cross-App Deep Context Pulled Into One Client Page */}
      <Card
        eyebrow="Full Account Context Across Apps"
        title="Everything tied to this client"
        subtitle={
          role.apps.length < 5
            ? `Scoped to your ${role.apps.length} active apps (${role.title})`
            : 'Pulled live from Projects, Finance, Sales, Hiring, and Comms'
        }
        actions={
          <Tabs
            tabs={moduleTabs}
            activeId={activeContextTab}
            onChange={setContextTab}
            variant="pill"
          />
        }
      >
        {activeContextTab === 'projects' && (
          <div className="ds-table-list">
            {projects.map((p) => (
              <TableRow
                key={p.id}
                accent={p.status === 'overdue' || p.status === 'blocked' ? 'danger' : 'purple'}
                leading={<StatusTag tone="purple">{p.id}</StatusTag>}
                title={p.title}
                subtitle={`${p.stage} · ${p.owner} — ${p.waitingReason}`}
                tags={
                  <StatusTag tone={p.waitingOn === 'client' ? 'client' : 'us'}>
                    {p.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us'}
                  </StatusTag>
                }
                trailing={p.dueLabel}
              />
            ))}
          </div>
        )}

        {activeContextTab === 'finance' && (
          <div className="ds-table-list">
            {finance.map((f) => (
              <TableRow
                key={f.id}
                accent={f.status === 'overdue' ? 'danger' : 'purple'}
                leading={<StatusTag tone="purple">{f.id}</StatusTag>}
                title={`${f.title} · ${f.amount}`}
                subtitle={f.waitingReason}
                tags={
                  <StatusTag tone={f.waitingOn === 'client' ? 'client' : 'us'}>
                    {f.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us'}
                  </StatusTag>
                }
                trailing={f.dueLabel}
              />
            ))}
          </div>
        )}

        {activeContextTab === 'sales' && (
          <div className="ds-table-list">
            {sales.map((s) => (
              <TableRow
                key={s.id}
                accent={s.status === 'urgent' ? 'warning' : 'purple'}
                leading={<StatusTag tone="purple">{s.id}</StatusTag>}
                title={`${s.title} · ${s.value}`}
                subtitle={`${s.stage} · ${s.waitingReason}`}
                tags={
                  <StatusTag tone={s.waitingOn === 'client' ? 'client' : 'us'}>
                    {s.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us'}
                  </StatusTag>
                }
                trailing={s.dueLabel}
              />
            ))}
          </div>
        )}

        {activeContextTab === 'hiring' && (
          <div className="ds-table-list">
            {hiring.map((h) => (
              <TableRow
                key={h.id}
                accent={h.status === 'urgent' ? 'warning' : 'success'}
                leading={<StatusTag tone="purple">{h.id}</StatusTag>}
                title={`${h.title} — ${h.candidate}`}
                subtitle={`${h.stage} · ${h.waitingReason}`}
                tags={
                  <StatusTag tone={h.waitingOn === 'client' ? 'client' : 'us'}>
                    {h.waitingLabelOverride ||
                      (h.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us')}
                  </StatusTag>
                }
                trailing={h.dueLabel}
              />
            ))}
          </div>
        )}

        {activeContextTab === 'comms' && (
          <div className="stack-sm">
            {client.recentComms.length === 0 ? (
              <EmptyState
                icon={MessageSquareQuote}
                title="No recent messages logged"
                description="Incoming client updates from WhatsApp, Email, and Frame.io appear here."
              />
            ) : (
              client.recentComms.map((msg) => (
                <Card key={msg.id} padding="sm">
                  <div className="quote-meta">
                    <span>
                      {msg.sender} · {msg.channel}
                    </span>
                    <span>{msg.time}</span>
                  </div>
                  <div style={{ fontSize: '13.5px', color: 'var(--ds-text)' }}>“{msg.text}”</div>
                </Card>
              ))
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
