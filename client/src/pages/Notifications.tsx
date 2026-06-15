import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, AlertTriangle, Info, Trash2 } from 'lucide-react';

interface NotificationsProps {
  demoDataEnabled: boolean;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info';
  time: string;
  read: boolean;
}

const Notifications: React.FC<NotificationsProps> = ({ demoDataEnabled }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const demoNotifs: Notification[] = [
    { id: '1', title: 'Nuovo Iscritto', message: 'Anna Neri si è appena iscritta al piano Pro.', type: 'success', time: '10 min fa', read: false },
    { id: '2', title: 'Pagamento Fallito', message: 'Il rinnovo di Luca Verdi (INV-2024-004) è fallito.', type: 'warning', time: '1 ora fa', read: false },
    { id: '3', title: 'Corso Completo', message: 'Il corso di CrossFit delle 18:00 ha raggiunto il limite massimo.', type: 'info', time: '3 ore fa', read: true },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setNotifications(demoNotifs);
    } else {
      setNotifications([]);
    }
  }, [demoDataEnabled]);

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'success': return <CheckCircle2 size={20} color="var(--success)" />;
      case 'warning': return <AlertTriangle size={20} color="var(--warning)" />;
      default: return <Info size={20} color="var(--info)" />;
    }
  };

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bell size={20} /> Centro Notifiche
        </h2>
        {notifications.length > 0 && (
          <button className="btn btn-secondary" onClick={clearAll} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            <Trash2 size={16} /> Svuota
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {notifications.map(notif => (
            <div 
              key={notif.id} 
              style={{ 
                display: 'flex', 
                gap: '1rem', 
                padding: '1rem', 
                background: notif.read ? 'transparent' : 'var(--bg-tertiary)', 
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onClick={() => markAsRead(notif.id)}
              className="hover-bg"
            >
              <div style={{ marginTop: '0.25rem' }}>{getIcon(notif.type)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: notif.read ? 500 : 600 }}>{notif.title}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notif.time}</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{notif.message}</p>
              </div>
              {!notif.read && (
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', alignSelf: 'center' }} />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state" style={{ border: 'none', background: 'transparent' }}>
          <div className="empty-state-icon">
            <Bell size={24} />
          </div>
          <h3 className="empty-state-title">Nessuna notifica</h3>
          <p className="empty-state-desc">Sei in pari! Non ci sono nuove notifiche da leggere.</p>
        </div>
      )}
    </div>
  );
};

export default Notifications;