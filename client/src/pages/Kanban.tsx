import React, { useState, useEffect } from 'react';
import { Plus, MoreHorizontal, Clock, CheckCircle2 } from 'lucide-react';

interface KanbanProps {
  demoDataEnabled: boolean;
}

interface Task {
  id: string;
  title: string;
  status: 'todo' | 'in-progress' | 'done';
  assignee: string;
  dueDate: string;
}

const Kanban: React.FC<KanbanProps> = ({ demoDataEnabled }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const demoTasks: Task[] = [
    { id: '1', title: 'Riparare doccia spogliatoio uomini', status: 'todo', assignee: 'Manutenzione', dueDate: 'Oggi' },
    { id: '2', title: 'Ordine integratori mensile', status: 'todo', assignee: 'Admin', dueDate: 'Domani' },
    { id: '3', title: 'Preparare schede nuovi iscritti', status: 'in-progress', assignee: 'Marco (PT)', dueDate: 'Oggi' },
    { id: '4', title: 'Pulizia filtri aria condizionata', status: 'done', assignee: 'Manutenzione', dueDate: 'Ieri' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setTasks(demoTasks);
    } else {
      setTasks([]);
    }
  }, [demoDataEnabled]);

  const moveTask = (id: string, newStatus: Task['status']) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const columns: { id: Task['status']; title: string; color: string }[] = [
    { id: 'todo', title: 'Da Fare', color: 'var(--text-secondary)' },
    { id: 'in-progress', title: 'In Corso', color: 'var(--warning)' },
    { id: 'done', title: 'Completati', color: 'var(--success)' },
  ];

  return (
    <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem', minHeight: 'calc(100vh - 200px)' }}>
      {columns.map(col => (
        <div key={col.id} style={{ flex: '1', minWidth: '300px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', padding: '1rem', display: 'flex', flexDirection: 'column', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: col.color }} />
              {col.title} <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 'normal' }}>({tasks.filter(t => t.status === col.id).length})</span>
            </h3>
            <button className="btn-icon"><MoreHorizontal size={16} /></button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
            {tasks.filter(t => t.status === col.id).map(task => (
              <div key={task.id} className="card" style={{ padding: '1rem', cursor: 'grab' }}>
                <h4 style={{ fontSize: '0.875rem', marginBottom: '0.75rem', lineHeight: 1.4 }}>{task.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={12} /> {task.dueDate}</span>
                  <span style={{ background: 'var(--bg-tertiary)', padding: '2px 6px', borderRadius: '4px' }}>{task.assignee}</span>
                </div>
                
                {/* Azioni rapide per spostare i task (simula drag&drop) */}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                  {col.id !== 'todo' && <button className="btn-icon" style={{ padding: '4px', fontSize: '0.75rem' }} onClick={() => moveTask(task.id, 'todo')}>←</button>}
                  {col.id !== 'in-progress' && <button className="btn-icon" style={{ padding: '4px', fontSize: '0.75rem', flex: 1 }} onClick={() => moveTask(task.id, 'in-progress')}>In Corso</button>}
                  {col.id !== 'done' && <button className="btn-icon" style={{ padding: '4px', fontSize: '0.75rem', color: 'var(--success)' }} onClick={() => moveTask(task.id, 'done')}><CheckCircle2 size={14} /></button>}
                </div>
              </div>
            ))}
            
            {col.id === 'todo' && (
              <button className="btn btn-secondary" style={{ width: '100%', borderStyle: 'dashed' }} onClick={() => alert('Nuovo task...')}>
                <Plus size={16} /> Aggiungi Task
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Kanban;