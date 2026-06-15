import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HAS_BACKEND } from './config';

// Layouts
import AppLayout from './components/AppLayout';

// Pages (Placeholder per ora, le implementerò nei prossimi step)
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Booking from './pages/Booking';
import Reports from './pages/Reports';
import Billing from './pages/Billing';
import Calendar from './pages/Calendar';
import Kanban from './pages/Kanban';
import Documents from './pages/Documents';
import Shifts from './pages/Shifts';
import Notifications from './pages/Notifications';

// Componente per scrollare in cima al cambio rotta
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [demoDataEnabled, setDemoDataEnabled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing theme={theme} toggleTheme={toggleTheme} />} />
        
        {/* Protected App Routes */}
        <Route path="/app" element={<AppLayout theme={theme} toggleTheme={toggleTheme} demoDataEnabled={demoDataEnabled} setDemoDataEnabled={setDemoDataEnabled} />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard demoDataEnabled={demoDataEnabled} />} />
          <Route path="crm" element={<CRM demoDataEnabled={demoDataEnabled} />} />
          <Route path="booking" element={<Booking demoDataEnabled={demoDataEnabled} />} />
          <Route path="reports" element={<Reports demoDataEnabled={demoDataEnabled} />} />
          <Route path="billing" element={<Billing demoDataEnabled={demoDataEnabled} />} />
          <Route path="calendar" element={<Calendar demoDataEnabled={demoDataEnabled} />} />
          <Route path="kanban" element={<Kanban demoDataEnabled={demoDataEnabled} />} />
          <Route path="documents" element={<Documents demoDataEnabled={demoDataEnabled} />} />
          <Route path="shifts" element={<Shifts demoDataEnabled={demoDataEnabled} />} />
          <Route path="notifications" element={<Notifications demoDataEnabled={demoDataEnabled} />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;