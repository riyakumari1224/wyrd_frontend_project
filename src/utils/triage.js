export const STATUS_META = {
  blocked: { label: 'Blocked', order: 0 },
  client_review: { label: 'Client review', order: 1 },
  in_progress: { label: 'In progress', order: 2 },
  todo: { label: 'To do', order: 3 },
  done: { label: 'Done', order: 4 },
};

export const PRIORITY_META = {
  urgent: { label: 'Urgent', rank: 4 },
  high: { label: 'High', rank: 3 },
  normal: { label: 'Normal', rank: 2 },
  low: { label: 'Low', rank: 1 },
};

export const PRODUCTION_STAGES = [
  { id: 'all', label: 'All work', types: null },
  { id: 'shoots', label: 'Shoots & Pre-prod', types: ['Script', 'Storyboard', 'Shoot Prep'] },
  {
    id: 'post',
    label: 'Post-production',
    types: ['Offline Cut', 'Online Cut', 'Edit Feedback', 'Colour Grade', 'Sound Mix'],
  },
  {
    id: 'deliveries',
    label: 'Deliveries & Social',
    types: ['Final Delivery', 'Thumbnail', 'Caption Copy'],
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function parseIsoDateUTC(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function diffDays(dueIso, todayIso) {
  return Math.round((parseIsoDateUTC(dueIso) - parseIsoDateUTC(todayIso)) / 86400000);
}

export function formatShortDate(iso) {
  const [, month, day] = iso.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function formatRelativeDue(dueIso, todayIso, isDone) {
  const diff = diffDays(dueIso, todayIso);
  if (isDone) return formatShortDate(dueIso);
  if (diff < 0) return `${Math.abs(diff)}d late`;
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Tomorrow';
  if (diff <= 7) return `In ${diff}d`;
  return formatShortDate(dueIso);
}

export function isOverdueItem(item, todayIso) {
  return item.status !== 'done' && item.due < todayIso;
}

export function isDueTodayItem(item, todayIso) {
  return item.status !== 'done' && item.due === todayIso;
}

export function getTriageBucket(item, todayIso) {
  if (item.status === 'done') return 'done';
  if (item.status === 'blocked' || item.due < todayIso) return 'attention';
  if (item.due === todayIso || item.priority === 'urgent') return 'today_urgent';
  if (item.status === 'client_review') return 'client_review';
  return 'upcoming';
}

export const TRIAGE_BUCKETS = [
  {
    id: 'attention',
    title: 'Needs attention now',
    subtitle: 'Overdue or blocked deliverables requiring immediate intervention',
    defaultExpanded: true,
  },
  {
    id: 'today_urgent',
    title: 'Due today & urgent',
    subtitle: 'Due on today’s schedule or flagged urgent',
    defaultExpanded: true,
  },
  {
    id: 'upcoming',
    title: 'Active pipeline',
    subtitle: 'Upcoming scheduled production work',
    defaultExpanded: true,
  },
  {
    id: 'client_review',
    title: 'Waiting on client',
    subtitle: 'On track externally — awaiting client feedback or sign-off',
    defaultExpanded: true,
  },
  {
    id: 'done',
    title: 'Completed',
    subtitle: 'Finished deliverables (collapsed to reduce morning noise)',
    defaultExpanded: false,
  },
];

const BUCKET_RANK = {
  attention: 0,
  today_urgent: 1,
  upcoming: 2,
  client_review: 3,
  done: 4,
};

export function compareItems(a, b, todayIso, sortBy = 'urgency') {
  if (sortBy === 'due_asc') {
    if (a.status === 'done' && b.status !== 'done') return 1;
    if (b.status === 'done' && a.status !== 'done') return -1;
    if (a.due !== b.due) return a.due.localeCompare(b.due);
    return (PRIORITY_META[b.priority]?.rank || 0) - (PRIORITY_META[a.priority]?.rank || 0);
  }

  if (sortBy === 'priority_desc') {
    if (a.status === 'done' && b.status !== 'done') return 1;
    if (b.status === 'done' && a.status !== 'done') return -1;
    const pDiff = (PRIORITY_META[b.priority]?.rank || 0) - (PRIORITY_META[a.priority]?.rank || 0);
    if (pDiff !== 0) return pDiff;
    return a.due.localeCompare(b.due);
  }

  if (sortBy === 'id_asc') {
    return a.id.localeCompare(b.id, undefined, { numeric: true });
  }

  // Default: urgency triage order
  const bucketA = getTriageBucket(a, todayIso);
  const bucketB = getTriageBucket(b, todayIso);
  if (bucketA !== bucketB) {
    return BUCKET_RANK[bucketA] - BUCKET_RANK[bucketB];
  }

  if (bucketA === 'attention') {
    const aBlocked = a.status === 'blocked' ? 1 : 0;
    const bBlocked = b.status === 'blocked' ? 1 : 0;
    const aOverdue = a.due < todayIso ? 1 : 0;
    const bOverdue = b.due < todayIso ? 1 : 0;
    const aSeverity = aBlocked + aOverdue;
    const bSeverity = bBlocked + bOverdue;
    if (aSeverity !== bSeverity) return bSeverity - aSeverity;
    if (a.due !== b.due) return a.due.localeCompare(b.due);
    const pDiff = (PRIORITY_META[b.priority]?.rank || 0) - (PRIORITY_META[a.priority]?.rank || 0);
    if (pDiff !== 0) return pDiff;
    return a.id.localeCompare(b.id, undefined, { numeric: true });
  }

  if (a.due !== b.due) return a.due.localeCompare(b.due);
  const pDiff = (PRIORITY_META[b.priority]?.rank || 0) - (PRIORITY_META[a.priority]?.rank || 0);
  if (pDiff !== 0) return pDiff;
  return a.id.localeCompare(b.id, undefined, { numeric: true });
}

export function computeSummaryStats(items, todayIso, people = [], clients = []) {
  let activeCount = 0;
  let doneCount = 0;
  let overdueCount = 0;
  let blockedCount = 0;
  let attentionCount = 0;
  let dueTodayCount = 0;
  let urgentActiveCount = 0;
  let todayUrgentCount = 0;
  let clientReviewCount = 0;
  let overdueClientReviewCount = 0;

  const clientMap = new Map();
  for (const c of clients) {
    clientMap.set(c.name, {
      name: c.name,
      brands: c.brands || [],
      totalActive: 0,
      doneCount: 0,
      overdueCount: 0,
      blockedCount: 0,
      attentionCount: 0,
      dueTodayCount: 0,
      clientReviewCount: 0,
    });
  }

  const personMap = new Map();
  for (const p of people) {
    personMap.set(p.initials, {
      initials: p.initials,
      name: p.name,
      role: p.role,
      activeCount: 0,
      attentionCount: 0,
      dueTodayCount: 0,
    });
  }

  for (const item of items) {
    if (!clientMap.has(item.client)) {
      clientMap.set(item.client, {
        name: item.client,
        brands: [item.brand].filter(Boolean),
        totalActive: 0,
        doneCount: 0,
        overdueCount: 0,
        blockedCount: 0,
        attentionCount: 0,
        dueTodayCount: 0,
        clientReviewCount: 0,
      });
    }
    const cStat = clientMap.get(item.client);

    if (item.status === 'done') {
      doneCount += 1;
      cStat.doneCount += 1;
      continue;
    }

    activeCount += 1;
    cStat.totalActive += 1;

    const overdue = item.due < todayIso;
    const blocked = item.status === 'blocked';
    const dueToday = item.due === todayIso;
    const urgent = item.priority === 'urgent';
    const inReview = item.status === 'client_review';

    if (overdue) {
      overdueCount += 1;
      cStat.overdueCount += 1;
    }
    if (blocked) {
      blockedCount += 1;
      cStat.blockedCount += 1;
    }
    if (overdue || blocked) {
      attentionCount += 1;
      cStat.attentionCount += 1;
    }
    if (dueToday) {
      dueTodayCount += 1;
      cStat.dueTodayCount += 1;
    }
    if (urgent) urgentActiveCount += 1;
    if (!overdue && !blocked && (dueToday || urgent)) {
      todayUrgentCount += 1;
    }
    if (inReview) {
      clientReviewCount += 1;
      cStat.clientReviewCount += 1;
      if (overdue) overdueClientReviewCount += 1;
    }

    for (const initials of item.owners || []) {
      if (!personMap.has(initials)) {
        personMap.set(initials, {
          initials,
          name: initials,
          role: 'Team',
          activeCount: 0,
          attentionCount: 0,
          dueTodayCount: 0,
        });
      }
      const pStat = personMap.get(initials);
      pStat.activeCount += 1;
      if (overdue || blocked) pStat.attentionCount += 1;
      if (dueToday) pStat.dueTodayCount += 1;
    }
  }

  const clientHealth = [...clientMap.values()].sort(
    (a, b) =>
      b.attentionCount - a.attentionCount ||
      b.overdueCount - a.overdueCount ||
      b.totalActive - a.totalActive
  );

  const ownerLoad = [...personMap.values()].sort(
    (a, b) => b.attentionCount - a.attentionCount || b.activeCount - a.activeCount
  );

  return {
    total: items.length,
    activeCount,
    doneCount,
    overdueCount,
    blockedCount,
    attentionCount,
    dueTodayCount,
    urgentActiveCount,
    todayUrgentCount,
    clientReviewCount,
    overdueClientReviewCount,
    clientHealth,
    ownerLoad,
  };
}

function addDaysIso(iso, offsetDays) {
  const utc = parseIsoDateUTC(iso) + offsetDays * 86400000;
  const d = new Date(utc);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Generates a deterministic 5x overloaded dataset (250 items from 50 base items)
 * to stress-test filtering, grouping, and visual hierarchy under heavy studio load.
 */
export function generateOverloadedItems(baseItems) {
  const statuses = ['todo', 'in_progress', 'client_review', 'blocked', 'done'];
  const priorities = ['low', 'normal', 'high', 'urgent'];
  const batchTags = ['', 'Phase 2', 'Cutdown', 'Localization', 'Retainer'];
  const expanded = [];

  for (let copy = 0; copy < 5; copy += 1) {
    for (let idx = 0; idx < baseItems.length; idx += 1) {
      const item = baseItems[idx];
      if (copy === 0) {
        expanded.push(item);
        continue;
      }
      const numId = 100 + copy * baseItems.length + idx + 1;
      const dayShift = ((copy * 7 + idx * 3) % 19) - 6; // -6 to +12 days
      const status =
        (idx + copy) % 11 === 0
          ? 'blocked'
          : (idx + copy) % 7 === 0
          ? 'done'
          : statuses[(statuses.indexOf(item.status) + copy) % 4];
      const priority = priorities[(priorities.indexOf(item.priority) + copy) % priorities.length];

      expanded.push({
        ...item,
        id: `WRD-${numId}`,
        title: `${item.title} (${batchTags[copy]})`,
        status,
        priority,
        due: addDaysIso(item.due, dayShift),
      });
    }
  }

  return expanded;
}
