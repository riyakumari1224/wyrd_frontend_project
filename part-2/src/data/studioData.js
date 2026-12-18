export const STUDIO_TODAY = '2026-11-20';

export const ROLES = [
  {
    id: 'producer',
    name: 'Riya Menon',
    title: 'Producer · Full Studio',
    initials: 'RM',
    apps: ['projects', 'clients', 'finance', 'hiring', 'sales'],
    description: 'Full access across all 5 studio apps',
  },
  {
    id: 'editor',
    name: 'Pranav Shah',
    title: 'Editor · 2 Apps Only',
    initials: 'PS',
    apps: ['projects', 'clients'],
    description: 'Focused workspace: Projects & Clients only',
  },
  {
    id: 'account',
    name: 'Arjun Kale',
    title: 'Account Lead · 3 Apps',
    initials: 'AK',
    apps: ['clients', 'sales', 'finance'],
    description: 'Client relationships, deals & billing',
  },
];

export const APP_MODULES = [
  { id: 'projects', label: 'Projects', description: 'Active shoots, cuts & deliverables' },
  { id: 'clients', label: 'Clients', description: 'Accounts, comms & approvals' },
  { id: 'finance', label: 'Finance', description: 'Invoices, retainers & payouts' },
  { id: 'hiring', label: 'Hiring', description: 'Crew, freelancers & open roles' },
  { id: 'sales', label: 'Sales', description: 'Renewals, pitches & proposals' },
];

export const CLIENTS_DATA = [
  {
    id: 'sunrise-foods',
    name: 'Sunrise Foods',
    brands: ['Sunrise Chai', 'Sunrise Oats'],
    accountOwner: 'Arjun Kale',
    producer: 'Riya Menon',
    retainerMonthly: '₹4,50,000',
    health: 'needs_attention',
    nextCall: {
      inMinutes: 10,
      timeLabel: 'Today · 10:10 AM (in 10 min)',
      topic: 'Chai 30s Final Cut & Q1 Retainer Sign-off',
      attendees: 'Rhea Kapoor (Brand Head), Kabir Nair (Media)',
    },
    lastClientMessage: {
      sender: 'Rhea Kapoor (Brand Head)',
      channel: 'WhatsApp',
      timeAgo: '42m ago',
      quote:
        'Loved the Chai 30s pacing! Just swap the end-slate price tag before tomorrow’s reel drop, and please resend the November retainer PDF so our finance team can clear it today.',
    },
    recentComms: [
      {
        id: 'MSG-1',
        sender: 'Rhea Kapoor',
        channel: 'WhatsApp',
        time: 'Today, 9:18 AM',
        text: 'Loved the Chai 30s pacing! Just swap the end-slate price tag before tomorrow’s reel drop, and please resend the November retainer PDF so our finance team can clear it today.',
      },
      {
        id: 'MSG-2',
        sender: 'Kabir Nair',
        channel: 'Frame.io',
        time: 'Yesterday, 6:40 PM',
        text: 'Left 3 timestamp notes on Oats Storyboard v2 — holding approval until product shot duration is extended by 2s.',
      },
    ],
  },
  {
    id: 'bloom-skincare',
    name: 'Bloom Skincare',
    brands: ['Bloom Glow', 'Bloom Men'],
    accountOwner: 'Arjun Kale',
    producer: 'Riya Menon',
    retainerMonthly: '₹3,80,000',
    health: 'needs_attention',
    nextCall: {
      inMinutes: 270,
      timeLabel: 'Today · 2:30 PM',
      topic: 'Bloom Men Shoot Blocking & Colour Grade Sign-off',
      attendees: 'Meera Joshi (CMO)',
    },
    lastClientMessage: {
      sender: 'Meera Joshi (CMO)',
      channel: 'Email',
      timeAgo: '3h ago',
      quote:
        'We still haven’t locked the bungalow location for Bloom Men shoot — can your team send two backup indoor options before our 2:30 PM call?',
    },
    recentComms: [
      {
        id: 'MSG-3',
        sender: 'Meera Joshi',
        channel: 'Email',
        time: 'Today, 7:05 AM',
        text: 'We still haven’t locked the bungalow location for Bloom Men shoot — can your team send two backup indoor options before our 2:30 PM call?',
      },
    ],
  },
  {
    id: 'kestrel-motors',
    name: 'Kestrel Motors',
    brands: ['Kestrel EV'],
    accountOwner: 'Arjun Kale',
    producer: 'Riya Menon',
    retainerMonthly: '₹6,00,000',
    health: 'on_track',
    nextCall: {
      inMinutes: 1440,
      timeLabel: 'Tomorrow · 11:00 AM',
      topic: 'Kestrel EV 60s Online Cut Review',
      attendees: 'Dev Malhotra (VP Marketing)',
    },
    lastClientMessage: {
      sender: 'Dev Malhotra (VP Marketing)',
      channel: 'Email',
      timeAgo: 'Yesterday',
      quote:
        'Legal is reviewing the battery range disclaimer copy for the 30s script; will share greenlight by tomorrow noon.',
    },
    recentComms: [
      {
        id: 'MSG-4',
        sender: 'Dev Malhotra',
        channel: 'Email',
        time: 'Yesterday, 4:15 PM',
        text: 'Legal is reviewing the battery range disclaimer copy for the 30s script; will share greenlight by tomorrow noon.',
      },
    ],
  },
  {
    id: 'northwind-telecom',
    name: 'Northwind Telecom',
    brands: ['Northwind 5G'],
    accountOwner: 'Arjun Kale',
    producer: 'Riya Menon',
    retainerMonthly: '₹5,20,000',
    health: 'needs_attention',
    nextCall: {
      inMinutes: 2880,
      timeLabel: 'Mon · 4:00 PM',
      topic: 'Northwind 5G Launch Sprint Check-in',
      attendees: 'Ananya Rao (Growth Lead)',
    },
    lastClientMessage: {
      sender: 'Ananya Rao (Growth Lead)',
      channel: 'WhatsApp',
      timeAgo: '5h ago',
      quote:
        'Please prioritize the Northwind 5G cut feedback today — our paid media team needs the 9:16 exports locked for Monday launch.',
    },
    recentComms: [
      {
        id: 'MSG-5',
        sender: 'Ananya Rao',
        channel: 'WhatsApp',
        time: 'Today, 5:10 AM',
        text: 'Please prioritize the Northwind 5G cut feedback today — our paid media team needs the 9:16 exports locked for Monday launch.',
      },
    ],
  },
  {
    id: 'halo-jewellers',
    name: 'Halo Jewellers',
    brands: ['Halo Bridal'],
    accountOwner: 'Arjun Kale',
    producer: 'Riya Menon',
    retainerMonthly: '₹2,90,000',
    health: 'on_track',
    nextCall: {
      inMinutes: 4320,
      timeLabel: 'Tue · 12:30 PM',
      topic: 'Halo Bridal Festive Reel Slate',
      attendees: 'Tara Singhania (Founder)',
    },
    lastClientMessage: {
      sender: 'Tara Singhania (Founder)',
      channel: 'Email',
      timeAgo: '1d ago',
      quote:
        'Shoot prep checklist looks great! Confirming our heritage necklace piece is insured and ready for Tuesday pickup.',
    },
    recentComms: [],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'PRJ-101',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'Swap end-slate price tag on Sunrise Chai 30s cut',
    stage: 'Post-production',
    owner: 'Pranav Shah (PS)',
    dueLabel: 'Today · 12:00 PM',
    status: 'urgent',
    waitingOn: 'us',
    waitingReason: 'Editor export pending before 10:10 AM client call',
  },
  {
    id: 'PRJ-102',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'Instagram captions for Sunrise Oats reels',
    stage: 'Deliveries',
    owner: 'Mihir Kapoor (MK)',
    dueLabel: '3d overdue',
    status: 'overdue',
    waitingOn: 'client',
    waitingReason: 'Awaiting Rhea’s final compliance sign-off on nutrition claim',
  },
  {
    id: 'PRJ-103',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'Storyboard v2 approval — Sunrise Oats launch film',
    stage: 'Pre-prod',
    owner: 'Neha Verma (NV)',
    dueLabel: 'Tomorrow',
    status: 'in_progress',
    waitingOn: 'us',
    waitingReason: 'Extending product hero shot by 2s per Kabir’s Frame.io note',
  },
  {
    id: 'PRJ-104',
    clientId: 'bloom-skincare',
    clientName: 'Bloom Skincare',
    title: 'Backup indoor bungalow options for Bloom Men shoot',
    stage: 'Shoots',
    owner: 'Riya Menon (RM)',
    dueLabel: 'Today · 2:00 PM',
    status: 'blocked',
    waitingOn: 'us',
    waitingReason: 'Blocked on location scout deck before 2:30 PM client call',
  },
  {
    id: 'PRJ-105',
    clientId: 'bloom-skincare',
    clientName: 'Bloom Skincare',
    title: 'Colour grade pass — Bloom Glow hero film',
    stage: 'Post-production',
    owner: 'Sana Dutt (SD)',
    dueLabel: '1d overdue',
    status: 'overdue',
    waitingOn: 'client',
    waitingReason: 'Waiting on Meera’s review link sign-off',
  },
  {
    id: 'PRJ-106',
    clientId: 'kestrel-motors',
    clientName: 'Kestrel Motors',
    title: 'Battery disclaimer legal approval — Kestrel EV 30s script',
    stage: 'Pre-prod',
    owner: 'Mihir Kapoor (MK)',
    dueLabel: 'Nov 25',
    status: 'blocked',
    waitingOn: 'client',
    waitingReason: 'Waiting on Kestrel Legal team wording',
  },
  {
    id: 'PRJ-107',
    clientId: 'northwind-telecom',
    clientName: 'Northwind Telecom',
    title: 'Apply 9:16 paid-media cut feedback — Northwind 5G',
    stage: 'Post-production',
    owner: 'Pranav Shah (PS)',
    dueLabel: '2d overdue',
    status: 'overdue',
    waitingOn: 'us',
    waitingReason: 'Re-exporting 9:16 master cut for Monday launch',
  },
  {
    id: 'PRJ-108',
    clientId: 'halo-jewellers',
    clientName: 'Halo Jewellers',
    title: 'Location + props checklist — Halo Bridal shoot',
    stage: 'Shoots',
    owner: 'Sana Dutt (SD)',
    dueLabel: 'Today',
    status: 'in_progress',
    waitingOn: 'client',
    waitingReason: 'Awaiting final call sheet confirmation from Tara',
  },
];

export const FINANCE_DATA = [
  {
    id: 'INV-2041',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'November Retainer Invoice (Resend PDF + Payment)',
    amount: '₹4,50,000',
    dueLabel: 'Due today',
    status: 'urgent',
    waitingOn: 'us',
    waitingReason: 'Rhea asked us to resend the PDF before their finance clears it today',
  },
  {
    id: 'INV-2034',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'Sunrise Chai Shoot Expenses Reimbursement',
    amount: '₹68,500',
    dueLabel: '4d overdue',
    status: 'overdue',
    waitingOn: 'client',
    waitingReason: 'Sent Nov 10 — awaiting Sunrise AP wire transfer',
  },
  {
    id: 'INV-2039',
    clientId: 'bloom-skincare',
    clientName: 'Bloom Skincare',
    title: 'Bloom Glow Hero Film — 50% Delivery Milestone',
    amount: '₹1,90,000',
    dueLabel: '2d overdue',
    status: 'overdue',
    waitingOn: 'client',
    waitingReason: 'Awaiting payment after final grade delivery',
  },
  {
    id: 'PAY-881',
    clientId: 'northwind-telecom',
    clientName: 'Northwind Telecom',
    title: 'Freelance Sound Mix Payout — K. Deshmukh',
    amount: '₹35,000',
    dueLabel: 'Today',
    status: 'in_progress',
    waitingOn: 'us',
    waitingReason: 'Producer approval needed to release NEFT batch',
  },
  {
    id: 'INV-2045',
    clientId: 'kestrel-motors',
    clientName: 'Kestrel Motors',
    title: 'December Production Retainer',
    amount: '₹6,00,000',
    dueLabel: 'Nov 30',
    status: 'on_track',
    waitingOn: 'client',
    waitingReason: 'PO approved, scheduled for month-end settlement',
  },
];

export const HIRING_DATA = [
  {
    id: 'HIR-301',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'Food Stylist (Contract) — Sunrise Chai Shoot',
    candidate: 'Anjali Sengupta',
    stage: 'Final rate confirmation',
    dueLabel: 'Today · 1:00 PM',
    status: 'urgent',
    waitingOn: 'us',
    waitingReason: 'Confirm 2-day shoot hold & send contract before shoot locks',
  },
  {
    id: 'HIR-302',
    clientId: 'bloom-skincare',
    clientName: 'Bloom Skincare',
    title: 'Senior Motion Designer (Full-time)',
    candidate: 'Rohan Malhotra',
    stage: 'Portfolio debrief',
    dueLabel: 'Today · 4:00 PM',
    status: 'in_progress',
    waitingOn: 'us',
    waitingReason: 'Riya & Jia to submit interview scorecard',
  },
  {
    id: 'HIR-303',
    clientId: 'northwind-telecom',
    clientName: 'Northwind Telecom',
    title: 'Assistant Offline Editor (Freelance)',
    candidate: 'Vikram Bose',
    stage: 'Offer sent',
    dueLabel: 'Tomorrow',
    status: 'in_progress',
    waitingOn: 'client',
    waitingReason: 'Waiting on candidate to sign freelance NDA & start Monday',
    waitingLabelOverride: 'Waiting on Candidate',
  },
  {
    id: 'HIR-304',
    clientId: 'halo-jewellers',
    clientName: 'Halo Jewellers',
    title: 'Macro Product DOP — Halo Bridal Shoot',
    candidate: 'Farhan Merchant',
    stage: 'Booked & confirmed',
    dueLabel: 'Nov 24',
    status: 'on_track',
    waitingOn: 'us',
    waitingReason: 'Gear list synced with studio rental',
  },
];

export const SALES_DATA = [
  {
    id: 'SAL-401',
    clientId: 'sunrise-foods',
    clientName: 'Sunrise Foods',
    title: 'Q1 2027 Retainer Renewal + Oats Launch Add-on',
    value: '₹16,50,000',
    stage: 'Proposal sent',
    dueLabel: 'Call today',
    status: 'urgent',
    waitingOn: 'client',
    waitingReason: 'Ask Rhea to confirm Q1 scope & sign SOW on 10:10 AM call',
  },
  {
    id: 'SAL-402',
    clientId: 'bloom-skincare',
    clientName: 'Bloom Skincare',
    title: 'Bloom Men Q1 YouTube Shorts Pack (12 reels)',
    value: '₹4,20,000',
    stage: 'Pricing revision',
    dueLabel: 'Tomorrow',
    status: 'in_progress',
    waitingOn: 'us',
    waitingReason: 'Arjun to send revised 12-reel bundle quote after 2:30 PM call',
  },
  {
    id: 'SAL-403',
    clientId: 'kestrel-motors',
    clientName: 'Kestrel Motors',
    title: 'Auto Expo Teaser Film Pitch',
    value: '₹11,00,000',
    stage: 'Discovery',
    dueLabel: 'Nov 26',
    status: 'on_track',
    waitingOn: 'us',
    waitingReason: 'Preparing moodboard & treatment deck',
  },
  {
    id: 'SAL-404',
    clientId: 'northwind-telecom',
    clientName: 'Northwind Telecom',
    title: 'Northwind 5G Regional Language Cutdowns (6 langs)',
    value: '₹3,60,000',
    stage: 'Verbal yes · SOW pending',
    dueLabel: '1d overdue',
    status: 'overdue',
    waitingOn: 'client',
    waitingReason: 'Waiting on Ananya to return signed SOW',
  },
];

/**
 * Normalizes attention items across all 5 apps into one unified feed for Home.
 */
export function buildUnifiedAttentionFeed(allowedApps) {
  const feed = [];

  if (allowedApps.includes('projects')) {
    for (const p of PROJECTS_DATA) {
      feed.push({
        uid: p.id,
        app: 'projects',
        appLabel: 'Projects',
        clientId: p.clientId,
        clientName: p.clientName,
        title: p.title,
        subtitle: `${p.stage} · ${p.owner} — ${p.waitingReason}`,
        dueLabel: p.dueLabel,
        status: p.status,
        waitingOn: p.waitingOn,
        waitingLabel: p.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us',
      });
    }
  }

  if (allowedApps.includes('clients')) {
    for (const c of CLIENTS_DATA) {
      if (c.nextCall.inMinutes <= 300) {
        feed.push({
          uid: `CALL-${c.id}`,
          app: 'clients',
          appLabel: 'Clients',
          clientId: c.id,
          clientName: c.name,
          title: `Client call ${c.nextCall.timeLabel}: ${c.nextCall.topic}`,
          subtitle: `Last said (${c.lastClientMessage.timeAgo}): “${c.lastClientMessage.quote}”`,
          dueLabel: c.nextCall.inMinutes <= 15 ? 'In 10 min' : c.nextCall.timeLabel,
          status: c.nextCall.inMinutes <= 15 ? 'urgent' : 'in_progress',
          waitingOn: 'us',
          waitingLabel: 'Waiting on Us',
          isCallPrep: true,
        });
      }
    }
  }

  if (allowedApps.includes('finance')) {
    for (const f of FINANCE_DATA) {
      if (f.status === 'on_track') continue;
      feed.push({
        uid: f.id,
        app: 'finance',
        appLabel: 'Finance',
        clientId: f.clientId,
        clientName: f.clientName,
        title: `${f.title} (${f.amount})`,
        subtitle: f.waitingReason,
        dueLabel: f.dueLabel,
        status: f.status,
        waitingOn: f.waitingOn,
        waitingLabel: f.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us',
      });
    }
  }

  if (allowedApps.includes('hiring')) {
    for (const h of HIRING_DATA) {
      if (h.status === 'on_track') continue;
      feed.push({
        uid: h.id,
        app: 'hiring',
        appLabel: 'Hiring',
        clientId: h.clientId,
        clientName: h.clientName,
        title: `${h.title} — ${h.candidate}`,
        subtitle: `${h.stage} · ${h.waitingReason}`,
        dueLabel: h.dueLabel,
        status: h.status,
        waitingOn: h.waitingOn,
        waitingLabel:
          h.waitingLabelOverride || (h.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us'),
      });
    }
  }

  if (allowedApps.includes('sales')) {
    for (const s of SALES_DATA) {
      if (s.status === 'on_track') continue;
      feed.push({
        uid: s.id,
        app: 'sales',
        appLabel: 'Sales',
        clientId: s.clientId,
        clientName: s.clientName,
        title: `${s.title} (${s.value})`,
        subtitle: `${s.stage} · ${s.waitingReason}`,
        dueLabel: s.dueLabel,
        status: s.status,
        waitingOn: s.waitingOn,
        waitingLabel: s.waitingOn === 'client' ? 'Waiting on Client' : 'Waiting on Us',
      });
    }
  }

  const rank = { urgent: 0, overdue: 1, blocked: 2, in_progress: 3, on_track: 4 };
  return feed.sort((a, b) => (rank[a.status] ?? 9) - (rank[b.status] ?? 9));
}
