import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, MoreVertical, Mail, Phone, Edit, Trash2 } from 'lucide-react';

interface CRMProps {
  demoDataEnabled: boolean;
}

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  plan: string;
  joinDate: string;
}

const CRM: React.FC<CRMProps> = ({ demoDataEnabled }) => {
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', phone: '', plan: 'Basic' });

  // Dati demo
  const demoMembers: Member[] = [
    { id: '1', name: 'Marco Rossi', email: 'marco@example.com', phone: '+39 333 1234567', status: 'active', plan: 'Pro', joinDate: '2023-10-15' },
    { id: '2', name: 'Giulia Bianchi', email: 'giulia@example.com', phone: '+39 333 7654321', status: 'active', plan: 'Premium', joinDate: '2023-11-02' },
    { id: '3', name: 'Luca Verdi', email: 'luca@example.com', phone: '+39 333 9876543', status: 'inactive', plan: 'Basic', joinDate: '2023-08-20' },
    { id: '4', name: 'Anna Neri', email: 'anna@example.com', phone: '+39 333 4567890', status: 'pending', plan: 'Pro', joinDate: '2024-01-10' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setMembers(demoMembers);
    } else {
      setMembers([]);
    }
  }, [demoDataEnabled]);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    const member: Member = {
      id: Date.now().toString(),
      ...newMember,
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0]
    };
    setMembers([member, ...members]);
    setShowAddModal(false);
    setNewMember({ name: '', email: '', phone: '', plan: 'Basic' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Sei sicuro di voler eliminare questo iscritto?')) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flex: 1, minWidth: '300px' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="form-control" 
              placeholder="Cerca iscritti..." 
              style={{ paddingLeft: '3rem' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary">
            <Filter size={20} /> Filtra
          </button>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={20} /> Nuovo Iscritto
        </button>
      </div>

      {filteredMembers.length > 0 ? (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Contatti</th>
                <th>Piano</th>
                <th>Stato</th>
                <th>Iscrizione</th>
                <th style={{ textAlign: 'right' }}>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id}>
                  <td style={{ fontWeight: 500 }}>{member.name}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Mail size={12} /> {member.email}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={12} /> {member.phone}</span>
                    </div>
                  </td>
                  <td>{member.plan}</td>
                  <td>
                    <span className={`badge badge-${member.status === 'active' ? 'success' : member.status === 'inactive' ? 'danger' : 'warning'}`}>
                      {member.status === 'active' ? 'Attivo' : member.status === 'inactive' ? 'Inattivo' : 'In attesa'}
                    </span>
                  </td>
                  <td>{new Date(member.joinDate).toLocaleDateString('it-IT')}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-icon" title="Modifica"><Edit size={16} /></button>
                    <button className="btn-icon" style={{ color: 'var(--danger)' }} title="Elimina" onClick={() => handleDelete(member.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Users size={24} />
          </div>
          <h3 className="empty-state-title">Nessun iscritto trovato</h3>
          <p className="empty-state-desc">
            {searchTerm ? 'Nessun risultato per la tua ricerca.' : 'Inizia ad aggiungere i tuoi clienti per gestire i loro abbonamenti.'}
          </p>
          {!searchTerm && (
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <Plus size={20} /> Aggiungi il primo iscritto
            </button>
          )}
        </div>
      )}

      {/* Modal Aggiungi Iscritto */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', background: 'var(--bg-secondary)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Nuovo Iscritto</h2>
            <form onSubmit={handleAddMember}>
              <div className="form-group">
                <label className="form-label">Nome Completo</label>
                <input type="text" className="form-control" required value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required value={newMember.email} onChange={e => setNewMember({...newMember, email: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Telefono</label>
                <input type="tel" className="form-control" required value={newMember.phone} onChange={e => setNewMember({...newMember, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Piano Abbonamento</label>
                <select className="form-control" value={newMember.plan} onChange={e => setNewMember({...newMember, plan: e.target.value})}>
                  <option value="Basic">Basic</option>
                  <option value="Pro">Pro</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Annulla</button>
                <button type="submit" className="btn btn-primary">Salva Iscritto</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CRM;