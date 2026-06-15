import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Calendar as CalendarIcon, FileText, 
  CreditCard, CalendarDays, KanbanSquare, FolderOpen, 
  Clock, Bell, Menu, X, Sun, Moon, LogOut, Database, AlertCircle
} from 'lucide-react';
import { HAS_BACKEND } from '../config';

interface AppLayoutProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  demoDataEnabled: boolean;
  setDemoDataEnabled: (val: boolean) => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({ theme, toggleTheme, demoDataEnabled, setDemoDataEnabled }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDemoBanner, setShowDemoBanner] = useState(!HAS_BACKEND);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/app/crm', icon: Users, label: 'Clienti (CRM)' },
    { path: '/app/booking', icon: CalendarIcon, label: 'Prenotazioni' },
    { path: '/app/calendar', icon: CalendarDays, label: 'Agenda' },
    { path: '/app/kanban', icon: KanbanSquare, label: 'Task' },
    { path: '/app/billing', icon: CreditCard, label: 'Fatturazione' },
    { path: '/app/shifts', icon: Clock, label: 'Turni Staff' },
    { path: '/app/documents', icon: FolderOpen, label: 'Documenti' },
    { path: '/app/reports', icon: FileText, label: 'Report PDF' },
    { path: '/app/notifications', icon: Bell, label: 'Notifiche' },
  ];

  const currentRoute = navItems.find(item => item.path === location.pathname);
  const pageTitle = currentRoute ? currentRoute.label : 'Fitness Studio';

  return (
    <div className="app-layout">
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 35 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            FS
          </div>
          <span className="sidebar-title">Fitness Studio</span>
          <button className="btn-icon mobile-menu-btn" onClick={() => setSidebarOpen(false)} style={{ marginLeft: 'auto' }}>
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button 
              className="btn btn-secondary" 
              style={{ width: '100%', justifyContent: 'flex-start' }}
              onClick={() => setDemoDataEnabled(!demoDataEnabled)}
            >
              <Database size={16} />
              {demoDataEnabled ? 'Azzera Dati' : 'Carica Dati Demo'}
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--danger)' }}
              onClick={() => navigate('/')}
            >
              <LogOut size={16} />
              Esci
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {showDemoBanner && (
          <div className="demo-banner">
            <AlertCircle size={16} />
            <span>Modalità demo - i dati sono locali. Scarica il codice e segui il README per attivare backend e database reali.</span>
            <button className="btn-icon" onClick={() => setShowDemoBanner(false)} style={{ padding: '2px', marginLeft: 'auto' }}>
              <X size={14} />
            </button>
          </div>
        )}

        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn-icon mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <h1 className="header-title">{pageTitle}</h1>
          </div>

          <div className="header-actions">
            <button className="btn-icon" onClick={toggleTheme} title="Cambia tema">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
              AD
            </div>
          </div>
        </header>

        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;