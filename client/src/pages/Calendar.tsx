import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

interface CalendarProps {
  demoDataEnabled: boolean;
}

interface Event {
  id: string;
  title: string;
  time: string;
  type: 'class' | 'pt' | 'maintenance';
  location: string;
}

const Calendar: React.FC<CalendarProps> = ({ demoDataEnabled }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<Event[]>([]);

  const demoEvents: Event[] = [
    { id: '1', title: 'Personal Training - Marco', time: '09:00', type: 'pt', location: 'Area Pesi' },
    { id: '2', title: 'Manutenzione Tapis Roulant', time: '11:30', type: 'maintenance', location: 'Area Cardio' },
    { id: '3', title: 'Corso Funzionale', time: '18:00', type: 'class', location: 'Sala 1' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setEvents(demoEvents);
    } else {
      setEvents([]);
    }
  }, [demoDataEnabled]);

  const nextDay = () => {
    const next = new Date(currentDate);
    next.setDate(currentDate.getDate() + 1);
    setCurrentDate(next);
  };

  const prevDay = () => {
    const prev = new Date(currentDate);
    prev.setDate(currentDate.getDate() - 1);
    setCurrentDate(prev);
  };

  const getEventColor = (type: string) => {
    switch(type) {
      case 'pt': return 'var(--info)';
      case 'class': return 'var(--accent)';
      case 'maintenance': return 'var(--warning)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div className="card" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="btn-icon" onClick={prevDay}><ChevronLeft size={20} /></button>
          <h2 style={{ fontSize: '1.25rem', minWidth: '200px', textAlign: 'center' }}>
            {currentDate.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </h2>
          <button className="btn-icon" onClick={nextDay}><ChevronRight size={20} /></button>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Apertura modale nuovo evento...')}>
          <Plus size={20} /> Nuovo Evento
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {events.length > 0 ? (
          events.map(event => (
            <div key={event.id} style={{ display: 'flex', gap: '1.5rem', padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', borderLeft: `4px solid ${getEventColor(event.type)}` }}>
              <div style={{ fontWeight: 600, fontSize: '1.125rem', minWidth: '80px' }}>{event.time}</div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{event.title}</h4>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} /> {event.location}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', textTransform: 'capitalize' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: getEventColor(event.type) }} />
                    {event.type === 'pt' ? 'Personal Training' : event.type === 'class' ? 'Corso' : 'Manutenzione'}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state" style={{ flex: 1, border: 'none', background: 'transparent' }}>
            <div className="empty-state-icon">
              <CalendarIcon size={24} />
            </div>
            <h3 className="empty-state-title">Nessun evento in agenda</h3>
            <p className="empty-state-desc">Non ci sono appuntamenti programmati per questa giornata.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;