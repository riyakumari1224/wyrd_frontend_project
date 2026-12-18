import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, RotateCcw, Sun } from 'lucide-react';
import FilterBar from './components/FilterBar';
import Sidebar from './components/Sidebar';
import StateEmpty from './components/StateEmpty';
import TriageStrip from './components/TriageStrip';
import WorkDetailDrawer from './components/WorkDetailDrawer';
import WorkList from './components/WorkList';
import {
  PRODUCTION_STAGES,
  compareItems,
  computeSummaryStats,
  formatShortDate,
  generateOverloadedItems,
  getTriageBucket,
  isOverdueItem,
} from './utils/triage';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('wyrd-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [datasetMode, setDatasetMode] = useState('normal'); // 'normal' | 'empty' | 'overloaded'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [todayIso, setTodayIso] = useState('');
  const [baseItems, setBaseItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);
  const [sessionEdits, setSessionEdits] = useState({});

  // Navigation & Filter state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stageFilter, setStageFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [quickView, setQuickView] = useState('all'); // 'all' | 'attention' | 'today_urgent'
  const [search, setSearch] = useState('');
  const [groupBy, setGroupBy] = useState('urgency');
  const [sortBy, setSortBy] = useState('urgency');
  const [selectedItemId, setSelectedItemId] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('wyrd-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        setLoading(true);
        const [workRes, metaRes] = await Promise.all([
          fetch('./data/work-items.json'),
          fetch('./data/people-and-clients.json'),
        ]);
        if (!workRes.ok || !metaRes.ok) {
          throw new Error('Failed to load workspace data files');
        }
        const workData = await workRes.json();
        const metaData = await metaRes.json();
        if (!active) return;

        setTodayIso(workData.today);
        setBaseItems(workData.items || []);
        setPeople(metaData.people || []);
        setClients(metaData.clients || []);
        setError(null);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load data');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  const peopleByInitials = useMemo(() => {
    const map = new Map();
    for (const p of people) {
      map.set(p.initials, p);
    }
    return map;
  }, [people]);

  const rawDatasetItems = useMemo(() => {
    if (datasetMode === 'empty') return [];
    const list =
      datasetMode === 'overloaded' ? generateOverloadedItems(baseItems) : baseItems;
    return list.map((item) =>
      sessionEdits[item.id] ? { ...item, ...sessionEdits[item.id] } : item
    );
  }, [baseItems, datasetMode, sessionEdits]);

  const stats = useMemo(
    () => computeSummaryStats(rawDatasetItems, todayIso, people, clients),
    [rawDatasetItems, todayIso, people, clients]
  );

  const stageCounts = useMemo(() => {
    const counts = {};
    for (const stage of PRODUCTION_STAGES) {
      if (!stage.types) {
        counts[stage.id] = rawDatasetItems.length;
      } else {
        counts[stage.id] = rawDatasetItems.filter((i) => stage.types.includes(i.type)).length;
      }
    }
    return counts;
  }, [rawDatasetItems]);

  const filteredItems = useMemo(() => {
    const activeStage = PRODUCTION_STAGES.find((s) => s.id === stageFilter);
    const query = search.trim().toLowerCase();

    return rawDatasetItems
      .filter((item) => {
        if (activeStage?.types && !activeStage.types.includes(item.type)) return false;
        if (clientFilter !== 'all' && item.client !== clientFilter) return false;
        if (ownerFilter !== 'all' && !item.owners.includes(ownerFilter)) return false;

        if (quickView === 'attention') {
          if (getTriageBucket(item, todayIso) !== 'attention') return false;
        } else if (quickView === 'today_urgent') {
          if (getTriageBucket(item, todayIso) !== 'today_urgent') return false;
        }

        if (statusFilter === 'overdue') {
          if (!isOverdueItem(item, todayIso)) return false;
        } else if (statusFilter !== 'all' && item.status !== statusFilter) {
          return false;
        }

        if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;

        if (query) {
          const ownerNames = item.owners
            .map((init) => peopleByInitials.get(init)?.name || '')
            .join(' ');
          const haystack = `${item.id} ${item.title} ${item.client} ${item.brand} ${item.type} ${item.owners.join(
            ' '
          )} ${ownerNames}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }

        return true;
      })
      .sort((a, b) => compareItems(a, b, todayIso, sortBy));
  }, [
    rawDatasetItems,
    stageFilter,
    clientFilter,
    ownerFilter,
    quickView,
    statusFilter,
    priorityFilter,
    search,
    sortBy,
    todayIso,
    peopleByInitials,
  ]);

  const selectedItem = useMemo(
    () => rawDatasetItems.find((i) => i.id === selectedItemId) || null,
    [rawDatasetItems, selectedItemId]
  );

  const clearAllFilters = () => {
    setStageFilter('all');
    setClientFilter('all');
    setOwnerFilter('all');
    setStatusFilter('all');
    setPriorityFilter('all');
    setQuickView('all');
    setSearch('');
  };

  const handleUpdateItem = (id, patch) => {
    setSessionEdits((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), ...patch },
    }));
  };

  const activeStageLabel =
    PRODUCTION_STAGES.find((s) => s.id === stageFilter)?.label || 'All work';
  const editCount = Object.keys(sessionEdits).length;

  return (
    <div className="app-shell">
      <header className="mobile-topbar">
        <div className="mobile-topbar-left">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={16} />
          </button>
          <span className="brand">Workspace</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {todayIso && <span className="today-chip">{formatShortDate(todayIso)}</span>}
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </header>

      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        todayIso={todayIso}
        stageFilter={stageFilter}
        onStageChange={setStageFilter}
        clientFilter={clientFilter}
        onClientChange={setClientFilter}
        ownerFilter={ownerFilter}
        onOwnerChange={setOwnerFilter}
        stageCounts={stageCounts}
        clientHealth={stats.clientHealth}
        ownerLoad={stats.ownerLoad}
      />

      <main className="main">
        <header className="page-head">
          <div>
            <p className="eyebrow">
              Production {todayIso ? `· Studio Date ${formatShortDate(todayIso)}` : ''}
            </p>
            <div className="page-title-row">
              <h1>{clientFilter !== 'all' ? clientFilter : activeStageLabel}</h1>
            </div>
            <p className="subtitle">
              {datasetMode === 'empty'
                ? '0 items in workspace'
                : `${stats.activeCount} active · ${stats.attentionCount} need attention · ${stats.doneCount} completed across ${stats.clientHealth.length} clients`}
            </p>
          </div>

          <div className="header-controls">
            <div className="segmented" role="group" aria-label="Dataset load state">
              <button
                type="button"
                className={`segmented-btn ${datasetMode === 'normal' ? 'is-active' : ''}`}
                onClick={() => setDatasetMode('normal')}
              >
                Normal (50)
              </button>
              <button
                type="button"
                className={`segmented-btn ${datasetMode === 'empty' ? 'is-active' : ''}`}
                onClick={() => setDatasetMode('empty')}
              >
                Empty (0)
              </button>
              <button
                type="button"
                className={`segmented-btn ${datasetMode === 'overloaded' ? 'is-active' : ''}`}
                onClick={() => setDatasetMode('overloaded')}
              >
                Overloaded (5×)
              </button>
            </div>

            {editCount > 0 && (
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSessionEdits({})}
                title="Reset triage edits made in this session"
              >
                <RotateCcw size={14} />
                <span>Reset edits ({editCount})</span>
              </button>
            )}

            <button
              type="button"
              className="icon-btn hide-on-mobile"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </header>

        {loading ? (
          <div className="empty-state">
            <p className="empty-desc">Loading studio deliverables...</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <h2 className="empty-title">Could not load work items</h2>
            <p className="empty-desc">{error}</p>
          </div>
        ) : (
          <>
            <TriageStrip
              stats={stats}
              quickView={quickView}
              onQuickViewChange={setQuickView}
              clientFilter={clientFilter}
              onClientChange={setClientFilter}
            />

            <FilterBar
              search={search}
              onSearchChange={setSearch}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              priorityFilter={priorityFilter}
              onPriorityChange={setPriorityFilter}
              ownerFilter={ownerFilter}
              onOwnerChange={setOwnerFilter}
              clientFilter={clientFilter}
              onClientChange={setClientFilter}
              stageFilter={stageFilter}
              onStageChange={setStageFilter}
              quickView={quickView}
              onQuickViewChange={setQuickView}
              groupBy={groupBy}
              onGroupByChange={setGroupBy}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              people={people}
              filteredCount={filteredItems.length}
              totalCount={rawDatasetItems.length}
              onClearAll={clearAllFilters}
            />

            {rawDatasetItems.length === 0 ? (
              <StateEmpty
                mode="no-data"
                onSwitchToNormal={() => setDatasetMode('normal')}
                onClearFilters={clearAllFilters}
              />
            ) : filteredItems.length === 0 ? (
              <StateEmpty
                mode="no-matches"
                onSwitchToNormal={() => setDatasetMode('normal')}
                onClearFilters={clearAllFilters}
              />
            ) : (
              <WorkList
                items={filteredItems}
                todayIso={todayIso}
                groupBy={groupBy}
                people={people}
                peopleByInitials={peopleByInitials}
                selectedId={selectedItemId}
                onSelectItem={(item) => setSelectedItemId(item.id)}
                datasetMode={datasetMode}
              />
            )}
          </>
        )}
      </main>

      <WorkDetailDrawer
        item={selectedItem}
        todayIso={todayIso}
        peopleByInitials={peopleByInitials}
        onClose={() => setSelectedItemId(null)}
        onUpdateItem={handleUpdateItem}
      />
    </div>
  );
}
