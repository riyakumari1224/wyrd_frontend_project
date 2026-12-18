import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import WorkRow from './WorkRow';
import { TRIAGE_BUCKETS, getTriageBucket } from '../utils/triage';

const OVERLOAD_PREVIEW_LIMIT = 15;

export default function WorkList({
  items,
  todayIso,
  groupBy,
  people,
  peopleByInitials,
  selectedId,
  onSelectItem,
  datasetMode,
}) {
  const [collapsedGroups, setCollapsedGroups] = useState(() => ({
    done: true,
  }));
  const [expandedLimits, setExpandedLimits] = useState({});

  useEffect(() => {
    setExpandedLimits({});
    if (datasetMode === 'overloaded') {
      setCollapsedGroups({
        done: true,
        upcoming: true,
        client_review: true,
      });
    } else {
      setCollapsedGroups({ done: true });
    }
  }, [datasetMode, groupBy]);

  const toggleGroup = (id) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showAllInGroup = (id) => {
    setExpandedLimits((prev) => ({ ...prev, [id]: true }));
  };

  if (groupBy === 'none') {
    const showAll = expandedLimits.__flat || items.length <= 50;
    const visible = showAll ? items : items.slice(0, 50);

    return (
      <section className="triage-group" aria-label="All matching work items">
        <div className="work-list">
          {visible.map((item) => (
            <WorkRow
              key={item.id}
              item={item}
              todayIso={todayIso}
              peopleByInitials={peopleByInitials}
              isSelected={selectedId === item.id}
              onSelect={onSelectItem}
            />
          ))}
        </div>
        {!showAll && (
          <button
            type="button"
            className="group-show-more"
            onClick={() => showAllInGroup('__flat')}
          >
            Show all {items.length} items ({items.length - visible.length} more)
          </button>
        )}
      </section>
    );
  }

  let groups = [];

  if (groupBy === 'urgency') {
    const bucketMap = new Map(TRIAGE_BUCKETS.map((b) => [b.id, []]));
    for (const item of items) {
      const b = getTriageBucket(item, todayIso);
      bucketMap.get(b)?.push(item);
    }
    groups = TRIAGE_BUCKETS.map((b) => ({
      id: b.id,
      title: b.title,
      subtitle: b.subtitle,
      isAttention: b.id === 'attention',
      items: bucketMap.get(b.id) || [],
    })).filter((g) => g.items.length > 0);
  } else if (groupBy === 'client') {
    const byClient = new Map();
    for (const item of items) {
      if (!byClient.has(item.client)) byClient.set(item.client, []);
      byClient.get(item.client).push(item);
    }
    groups = [...byClient.entries()]
      .map(([client, list]) => {
        const attention = list.filter(
          (i) => i.status !== 'done' && (i.status === 'blocked' || i.due < todayIso)
        ).length;
        return {
          id: `client:${client}`,
          title: client,
          subtitle: attention > 0 ? `${attention} overdue or blocked` : 'No overdue or blocked work',
          isAttention: attention > 0,
          attentionCount: attention,
          items: list,
        };
      })
      .sort((a, b) => b.attentionCount - a.attentionCount || b.items.length - a.items.length);
  } else if (groupBy === 'owner') {
    const byOwner = new Map();
    for (const item of items) {
      for (const initials of item.owners) {
        if (!byOwner.has(initials)) byOwner.set(initials, []);
        byOwner.get(initials).push(item);
      }
    }
    groups = [...byOwner.entries()]
      .map(([initials, list]) => {
        const person = people.find((p) => p.initials === initials);
        const attention = list.filter(
          (i) => i.status !== 'done' && (i.status === 'blocked' || i.due < todayIso)
        ).length;
        return {
          id: `owner:${initials}`,
          title: person ? `${person.name} (${initials})` : initials,
          subtitle: `${person?.role || 'Studio'} · ${
            attention > 0 ? `${attention} overdue or blocked` : 'on track'
          }`,
          isAttention: attention > 0,
          attentionCount: attention,
          items: list,
        };
      })
      .sort((a, b) => b.attentionCount - a.attentionCount || b.items.length - a.items.length);
  }

  return (
    <div className="groups-stack">
      {groups.map((group) => {
        const isCollapsed = !!collapsedGroups[group.id];
        const shouldPaginate =
          !expandedLimits[group.id] && group.items.length > OVERLOAD_PREVIEW_LIMIT && items.length > 60;
        const visibleItems = shouldPaginate
          ? group.items.slice(0, OVERLOAD_PREVIEW_LIMIT)
          : group.items;

        return (
          <section
            key={group.id}
            className={`triage-group ${group.isAttention ? 'is-attention' : ''}`}
          >
            <button
              type="button"
              className={`group-header ${!isCollapsed ? 'is-open' : ''}`}
              onClick={() => toggleGroup(group.id)}
              aria-expanded={!isCollapsed}
            >
              <span className="group-header-left">
                <span className="group-title">{group.title}</span>
                <span className="group-count">{group.items.length}</span>
                <span className="group-subtitle">{group.subtitle}</span>
              </span>
              <span className="group-chevron" aria-hidden="true">
                {isCollapsed ? <ChevronRight size={17} /> : <ChevronDown size={17} />}
              </span>
            </button>

            {!isCollapsed && (
              <>
                <div className="work-list">
                  {visibleItems.map((item) => (
                    <WorkRow
                      key={`${group.id}-${item.id}`}
                      item={item}
                      todayIso={todayIso}
                      peopleByInitials={peopleByInitials}
                      isSelected={selectedId === item.id}
                      onSelect={onSelectItem}
                    />
                  ))}
                </div>
                {shouldPaginate && (
                  <button
                    type="button"
                    className="group-show-more"
                    onClick={() => showAllInGroup(group.id)}
                  >
                    Show all {group.items.length} items in {group.title} (
                    {group.items.length - visibleItems.length} hidden for speed)
                  </button>
                )}
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
