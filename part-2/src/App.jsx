import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, PhoneCall, Sun } from 'lucide-react';
import Sidebar from './components/Sidebar';
import {
  CLIENTS_DATA,
  FINANCE_DATA,
  HIRING_DATA,
  PROJECTS_DATA,
  ROLES,
  SALES_DATA,
  buildUnifiedAttentionFeed,
} from './data/studioData';
import { Button } from './ds';
import BeforeCallScreen from './screens/BeforeCallScreen';
import DesignSystemScreen from './screens/DesignSystemScreen';
import HomeScreen from './screens/HomeScreen';
import ModuleScreen from './screens/ModuleScreen';

const PAGE_TITLES = {
  home: {
    eyebrow: 'Unified Studio Home',
    title: 'What needs my attention today',
    sub: 'Cross-app triage showing what is waiting on us vs waiting on the client',
  },
  'before-call': {
    eyebrow: 'Client Call Brief · 10-Minute Prep',
    title: 'Before the client call',
    sub: 'Everything needed from Projects, Finance, Sales, Hiring, and Comms — no hunting',
  },
  'design-system': {
    eyebrow: 'Design System · Purple & White',
    title: 'Wyrd One Design System',
    sub: 'Colours, type scale, spacing, and the 8 core components used across every screen',
  },
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('wyrd-one-theme') || 'light';
    } catch {
      return 'light';
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleId, setRoleId] = useState('producer');
  const [activePage, setActivePage] = useState('home');
  const [selectedClientId, setSelectedClientId] = useState('sunrise-foods');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('wyrd-one-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const role = useMemo(
    () => ROLES.find((r) => r.id === roleId) || ROLES[0],
    [roleId]
  );

  // If user switches to Editor (2 apps) while on Finance/Hiring/Sales, redirect cleanly to Home
  const handleRoleChange = (nextRoleId) => {
    setRoleId(nextRoleId);
    const nextRole = ROLES.find((r) => r.id === nextRoleId);
    const modulePages = ['projects', 'clients', 'finance', 'hiring', 'sales'];
    if (nextRole && modulePages.includes(activePage) && !nextRole.apps.includes(activePage)) {
      setActivePage('home');
    }
  };

  const openClientCall = (clientId) => {
    setSelectedClientId(clientId);
    setActivePage('before-call');
  };

  const appCounts = {
    projects: PROJECTS_DATA.length,
    clients: CLIENTS_DATA.length,
    finance: FINANCE_DATA.length,
    hiring: HIRING_DATA.length,
    sales: SALES_DATA.length,
  };

  const attentionTotal = useMemo(
    () => buildUnifiedAttentionFeed(role.apps).length,
    [role.apps]
  );

  const headerMeta = PAGE_TITLES[activePage] || {
    eyebrow: `Studio App · ${activePage.toUpperCase()}`,
    title: activePage.charAt(0).toUpperCase() + activePage.slice(1),
    sub: `Unified module view inside Wyrd One (${role.title})`,
  };

  return (
    <div className="shell">
      <header className="mobile-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Button
            variant="secondary"
            size="sm"
            icon={Menu}
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          />
          <span className="brand-title">Wyrd One</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Button
            variant="primary"
            size="sm"
            icon={PhoneCall}
            onClick={() => openClientCall('sunrise-foods')}
          >
            10m Call
          </Button>
          <Button
            variant="secondary"
            size="sm"
            icon={theme === 'light' ? Moon : Sun}
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label="Toggle theme"
          />
        </div>
      </header>

      <Sidebar
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activePage={activePage}
        onNavigate={setActivePage}
        role={role}
        onRoleChange={handleRoleChange}
        appCounts={appCounts}
        attentionTotal={attentionTotal}
      />

      <main className="main-area">
        <header className="page-header">
          <div>
            <p className="ds-eyebrow">{headerMeta.eyebrow}</p>
            <h1 className="page-h1">{headerMeta.title}</h1>
            <p className="page-sub">{headerMeta.sub}</p>
          </div>

          <div className="header-actions">
            {activePage !== 'before-call' && (
              <Button
                variant="primary"
                size="sm"
                icon={PhoneCall}
                onClick={() => openClientCall('sunrise-foods')}
              >
                Call in 10m: Sunrise Foods
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                handleRoleChange(role.id === 'editor' ? 'producer' : 'editor')
              }
            >
              {role.id === 'editor' ? 'Preview All 5 Apps' : 'Preview Editor (2 Apps)'}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={theme === 'light' ? Moon : Sun}
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </Button>
          </div>
        </header>

        {activePage === 'home' && (
          <HomeScreen
            role={role}
            onOpenClientCall={openClientCall}
            onOpenModule={(mod) => setActivePage(mod)}
          />
        )}

        {activePage === 'before-call' && (
          <BeforeCallScreen
            clientId={selectedClientId}
            onSelectClient={setSelectedClientId}
            role={role}
          />
        )}

        {activePage === 'design-system' && <DesignSystemScreen />}

        {['projects', 'clients', 'finance', 'hiring', 'sales'].includes(activePage) && (
          <ModuleScreen moduleId={activePage} onOpenClientCall={openClientCall} />
        )}
      </main>
    </div>
  );
}
