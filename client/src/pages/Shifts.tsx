import React, { useState, useEffect } from 'react';
import { Clock, Users, Plus, Calendar as CalendarIcon } from 'lucide-react';

interface ShiftsProps {
  demoDataEnabled: boolean;
}

interface Shift {
  id: string;
  staff: string;
  role: string;
  day: string;
  time: string;
}

const Shifts: React.FC<ShiftsProps> = ({ demoDataEnabled }) => {
  const [shifts, setShifts] = useState<Shift[]>([]);

  const demoShifts: Shift[] = [
    { id: '1', staff: 'Marco R.', role: 'Personal Trainer', day: 'Lunedì', time: '08:00 - 14:00' },
    { id: '2', staff: 'Elena S.', role: 'Istruttore Corsi', day: 'Lunedì', time: '14:00 - 20:00' },
    { id: '3', staff: 'Giulia B.', role: 'Reception', day: 'Lunedì', time: '07:30 - 15:30' },
    { id: '4', staff: 'Luca V.', role: 'Reception', day: 'Lunedì', time: '15:30 - 22:30' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setShifts(demoShifts);
    } else {
      setShifts([]);
    }
  }, [demoDataEnabled]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem' }}>Turni di Oggi</h2>
        <button className="btn btn-primary" onClick={() => alert('Aggiungi turno...')}>
          <Plus size={20} /> Assegna Turno
        </button>
      </div>

      {shifts.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {shifts.map(shift => (
            <div key={shift.id} className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {shift.staff.split(' ')[0][0]}
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem' }}>{shift.staff}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{shift.role}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <Clock size={16} /> {shift.time}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Clock size={24} />
          </div>
          <h3 className="empty-state-title">Nessun turno assegnato</h3>
          <p className="empty-state-desc">Non ci sono turni programmati per lo staff nella giornata odierna.</p>
        </div>
      )}
    </div>
  );
};

export default Shifts;