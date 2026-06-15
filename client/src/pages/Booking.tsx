import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Users, Plus, Check, X } from 'lucide-react';

interface BookingProps {
  demoDataEnabled: boolean;
}

interface ClassSession {
  id: string;
  name: string;
  instructor: string;
  time: string;
  duration: number;
  capacity: number;
  enrolled: number;
  room: string;
}

const Booking: React.FC<BookingProps> = ({ demoDataEnabled }) => {
  const [sessions, setSessions] = useState<ClassSession[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const demoSessions: ClassSession[] = [
    { id: '1', name: 'CrossFit WOD', instructor: 'Marco R.', time: '08:00', duration: 60, capacity: 15, enrolled: 12, room: 'Box 1' },
    { id: '2', name: 'Yoga Flow', instructor: 'Elena S.', time: '10:00', duration: 45, capacity: 20, enrolled: 20, room: 'Studio A' },
    { id: '3', name: 'Spinning', instructor: 'Luca V.', time: '13:00', duration: 45, capacity: 25, enrolled: 18, room: 'Sala Bike' },
    { id: '4', name: 'Pilates', instructor: 'Elena S.', time: '17:30', duration: 60, capacity: 15, enrolled: 8, room: 'Studio A' },
    { id: '5', name: 'Zumba', instructor: 'Sara M.', time: '19:00', duration: 60, capacity: 30, enrolled: 28, room: 'Sala Grande' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setSessions(demoSessions);
    } else {
      setSessions([]);
    }
  }, [demoDataEnabled]);

  const handleBook = (id: string) => {
    setSessions(sessions.map(s => {
      if (s.id === id && s.enrolled < s.capacity) {
        return { ...s, enrolled: s.enrolled + 1 };
      }
      return s;
    }));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CalendarIcon size={20} color="var(--accent)" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontFamily: 'Inter' }}
            />
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Funzione "Nuovo Corso" in arrivo!')}>
          <Plus size={20} /> Programma Corso
        </button>
      </div>

      {sessions.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {sessions.map(session => {
            const isFull = session.enrolled >= session.capacity;
            const fillPercentage = (session.enrolled / session.capacity) * 100;
            
            return (
              <div key={session.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{session.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>con {session.instructor}</p>
                  </div>
                  <span className={`badge badge-${isFull ? 'danger' : 'success'}`}>
                    {isFull ? 'COMPLETO' : 'DISPONIBILE'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <Clock size={16} /> {session.time} ({session.duration} min)
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <Users size={16} /> {session.enrolled} / {session.capacity} iscritti
                  </div>
                  
                  {/* Progress Bar */}
                  <div style={{ width: '100%', height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', marginTop: '0.5rem', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${fillPercentage}%`, 
                        background: isFull ? 'var(--danger)' : fillPercentage > 80 ? 'var(--warning)' : 'var(--success)',
                        transition: 'width 0.3s ease'
                      }} 
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className="btn btn-secondary" 
                    style={{ flex: 1 }}
                    onClick={() => alert(`Lista iscritti per ${session.name}`)}
                  >
                    Lista
                  </button>
                  <button 
                    className="btn btn-primary" 
                    style={{ flex: 1 }}
                    disabled={isFull}
                    onClick={() => handleBook(session.id)}
                  >
                    {isFull ? 'Attesa' : 'Prenota'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <CalendarIcon size={24} />
          </div>
          <h3 className="empty-state-title">Nessun corso in programma</h3>
          <p className="empty-state-desc">
            Non ci sono lezioni programmate per la data selezionata.
          </p>
          <button className="btn btn-primary" onClick={() => alert('Apertura modale nuovo corso...')}>
            <Plus size={20} /> Programma il primo corso
          </button>
        </div>
      )}
    </div>
  );
};

export default Booking;