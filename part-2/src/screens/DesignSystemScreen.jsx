import { useState } from 'react';
import { Clock3, Inbox, Plus, Search, Sparkles, UserCheck } from 'lucide-react';
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from '../ds';

const PALETTE = [
  { name: 'Primary Purple', token: '--ds-purple', hex: '#6C3BCE' },
  { name: 'Dark Purple', token: '--ds-purple-dark', hex: '#49218C' },
  { name: 'Light Purple', token: '--ds-purple-light', hex: '#F3EDFF' },
  { name: 'Background', token: '--ds-bg', hex: '#FFFFFF' },
  { name: 'Sidebar Surface', token: '--ds-sidebar', hex: '#F8F6FC' },
  { name: 'Border', token: '--ds-border', hex: '#E6DDF2' },
  { name: 'Primary Text', token: '--ds-text', hex: '#29213A' },
  { name: 'Secondary Text', token: '--ds-text-muted', hex: '#827A90' },
  { name: 'Success', token: '--ds-success', hex: '#269B68' },
  { name: 'Warning', token: '--ds-warning', hex: '#E99A32' },
  { name: 'Danger', token: '--ds-danger', hex: '#D94355' },
];

const TYPE_SCALE = [
  { name: 'Display', spec: '34px / 1.1 · Newsreader 500', style: { fontFamily: 'var(--ds-font-serif)', fontSize: '34px', fontWeight: 500, lineHeight: 1.1 } },
  { name: 'Heading 1', spec: '26px / 1.15 · Newsreader 500', style: { fontFamily: 'var(--ds-font-serif)', fontSize: '26px', fontWeight: 500, lineHeight: 1.15 } },
  { name: 'Heading 2', spec: '18px / 1.25 · Inter 600', style: { fontSize: '18px', fontWeight: 600, lineHeight: 1.25 } },
  { name: 'Heading 3', spec: '15px / 1.3 · Inter 600', style: { fontSize: '15px', fontWeight: 600, lineHeight: 1.3 } },
  { name: 'Body', spec: '14px / 1.5 · Inter 400', style: { fontSize: '14px', fontWeight: 400, lineHeight: 1.5 } },
  { name: 'Caption', spec: '12px / 1.4 · Inter 500', style: { fontSize: '12px', fontWeight: 500, color: 'var(--ds-text-muted)' } },
  { name: 'Mono Token', spec: '11.5px / 1.3 · JetBrains Mono', style: { fontFamily: 'var(--ds-font-mono)', fontSize: '11.5px', color: 'var(--ds-purple-dark)' } },
];

const SPACING = [
  { label: 'space-1', px: 4 },
  { label: 'space-2', px: 8 },
  { label: 'space-3', px: 12 },
  { label: 'space-4', px: 16 },
  { label: 'space-6', px: 24 },
  { label: 'space-8', px: 32 },
  { label: 'space-12', px: 48 },
];

export default function DesignSystemScreen() {
  const [demoTab, setDemoTab] = useState('pill-a');
  const [demoUnderlineTab, setDemoUnderlineTab] = useState('u-a');
  const [demoInput, setDemoInput] = useState('');
  const [showEmptyDemo, setShowEmptyDemo] = useState(false);

  return (
    <div className="stack-md">
      <Alert
        tone="info"
        icon={Sparkles}
        title="One shared design system powering all 5 studio apps"
        description="Home, Before Client Call, and all 5 module views are composed strictly from these tokens and 8 core components."
      />

      {/* 1. Colours */}
      <Card eyebrow="Foundations · 01" title="Colour Palette" subtitle="Modern Purple & White SaaS palette with semantic ownership tokens">
        <div className="swatch-grid">
          {PALETTE.map((c) => (
            <div key={c.name} className="swatch-card">
              <div className="swatch-color" style={{ background: c.hex }} />
              <div className="swatch-info">
                <div className="swatch-name">{c.name}</div>
                <div className="swatch-hex">
                  {c.hex} · {c.token}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 2. Type Scale & 3. Spacing */}
      <div className="grid-2">
        <Card eyebrow="Foundations · 02" title="Type Scale" subtitle="Editorial serif headers paired with crisp geometric UI sans and monospace IDs">
          {TYPE_SCALE.map((t) => (
            <div key={t.name} className="type-row">
              <span style={t.style}>{t.name} — Five apps, one home</span>
              <span style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '11px', color: 'var(--ds-text-muted)' }}>
                {t.spec}
              </span>
            </div>
          ))}
        </Card>

        <Card eyebrow="Foundations · 03" title="Spacing Scale (4px Base)" subtitle="Consistent rhythm across cards, table rows, and responsive stacks">
          <div className="stack-sm">
            {SPACING.map((s) => (
              <div key={s.label} className="spacing-bar-row">
                <span style={{ width: '74px', fontFamily: 'var(--ds-font-mono)', fontSize: '12px', color: 'var(--ds-text-soft)' }}>
                  {s.label}
                </span>
                <div className="spacing-bar" style={{ width: `${s.px * 4}px`, maxWidth: '65%' }} />
                <span style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '11.5px', color: 'var(--ds-text-muted)' }}>
                  {s.px}px
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Core Components (8 of 8) */}
      <div className="grid-2">
        {/* Component 1: Button */}
        <Card eyebrow="Component 1 of 8" title="Button" subtitle="Primary, secondary, ghost, and danger actions">
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary" icon={Plus}>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="secondary" disabled>Disabled</Button>
          </div>
        </Card>

        {/* Component 2: Input */}
        <Card eyebrow="Component 2 of 8" title="Input & Select" subtitle="White surface, light-purple border, purple focus ring">
          <div className="grid-2">
            <Input
              label="Search field"
              icon={Search}
              value={demoInput}
              onChange={(e) => setDemoInput(e.target.value)}
              placeholder="Search deliverables..."
            />
            <Input label="Validation example" value="Invalid value" onChange={() => {}} error="Required before client call" />
          </div>
        </Card>

        {/* Component 3: StatusTag */}
        <Card eyebrow="Component 3 of 8" title="StatusTag" subtitle="Semantic states + explicit Waiting on Client vs Waiting on Us tags">
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <StatusTag tone="us" icon={UserCheck}>Waiting on Us</StatusTag>
            <StatusTag tone="client" icon={Clock3}>Waiting on Client</StatusTag>
            <StatusTag tone="purple">In progress</StatusTag>
            <StatusTag tone="success">On track</StatusTag>
            <StatusTag tone="warning">Blocked</StatusTag>
            <StatusTag tone="danger">Overdue</StatusTag>
            <StatusTag tone="neutral">Draft</StatusTag>
          </div>
        </Card>

        {/* Component 4: Tabs */}
        <Card eyebrow="Component 4 of 8" title="Tabs" subtitle="Pill & underline navigation controls">
          <div className="stack-md">
            <Tabs
              variant="pill"
              tabs={[
                { id: 'pill-a', label: 'All items', count: 14 },
                { id: 'pill-b', label: 'Waiting on Us', count: 8 },
                { id: 'pill-c', label: 'Waiting on Client', count: 6 },
              ]}
              activeId={demoTab}
              onChange={setDemoTab}
            />
            <Tabs
              variant="underline"
              tabs={[
                { id: 'u-a', label: 'Projects', count: 3 },
                { id: 'u-b', label: 'Finance', count: 2 },
                { id: 'u-c', label: 'Sales', count: 1 },
              ]}
              activeId={demoUnderlineTab}
              onChange={setDemoUnderlineTab}
            />
          </div>
        </Card>
      </div>

      {/* Component 5: TableRow & Component 6: Card */}
      <Card
        eyebrow="Components 5 & 6 of 8"
        title="Card & TableRow"
        subtitle="Unified row anatomy shared across Projects, Finance, Hiring, Sales, and Home"
        accent="purple"
      >
        <div className="ds-table-list">
          <TableRow
            accent="danger"
            leading={<StatusTag tone="purple">Projects</StatusTag>}
            title="Swap end-slate price tag on Sunrise Chai 30s cut"
            subtitle="Sunrise Foods · Post-production · Pranav Shah (PS)"
            tags={
              <>
                <StatusTag tone="us" icon={UserCheck}>Waiting on Us</StatusTag>
                <StatusTag tone="danger">Urgent</StatusTag>
              </>
            }
            trailing="Today 12:00 PM"
            onClick={() => {}}
          />
          <TableRow
            accent="warning"
            leading={<StatusTag tone="purple">Finance</StatusTag>}
            title="Sunrise Chai Shoot Expenses Reimbursement (₹68,500)"
            subtitle="Sunrise Foods · Sent Nov 10 — awaiting AP wire transfer"
            tags={
              <>
                <StatusTag tone="client" icon={Clock3}>Waiting on Client</StatusTag>
                <StatusTag tone="danger">Overdue</StatusTag>
              </>
            }
            trailing="4d overdue"
            onClick={() => {}}
          />
        </div>
      </Card>

      {/* Component 7: Alert & Component 8: EmptyState */}
      <div className="grid-2">
        <Card eyebrow="Component 7 of 8" title="Alert" subtitle="High-signal callouts across severity levels">
          <div className="stack-sm">
            <Alert tone="warning" title="Call in 10 minutes: Sunrise Foods" description="Review Chai 30s edit + November retainer PDF." />
            <Alert tone="danger" title="2 invoices overdue" description="₹2,58,500 awaiting client wire settlement." />
            <Alert tone="success" title="All deliverables synced" description="Zero missing assets for tomorrow's shoot." />
          </div>
        </Card>

        <Card
          eyebrow="Component 8 of 8"
          title="EmptyState"
          subtitle="Clear zero-state guidance with recovery CTA"
          actions={
            <Button variant="secondary" size="sm" onClick={() => setShowEmptyDemo((v) => !v)}>
              {showEmptyDemo ? 'Reset demo' : 'Trigger action'}
            </Button>
          }
        >
          <EmptyState
            icon={Inbox}
            title={showEmptyDemo ? 'Action triggered cleanly' : 'No overdue items in this queue'}
            description="Every module uses this exact empty state pattern whenever filters or queues are clear."
            actionLabel="View all active work"
            onAction={() => setShowEmptyDemo((v) => !v)}
          />
        </Card>
      </div>
    </div>
  );
}
