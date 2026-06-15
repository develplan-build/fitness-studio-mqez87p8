import React, { useState, useEffect } from 'react';
import { FolderOpen, File, Upload, Search, MoreVertical, Download, Trash2 } from 'lucide-react';

interface DocumentsProps {
  demoDataEnabled: boolean;
}

interface Doc {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  owner: string;
}

const Documents: React.FC<DocumentsProps> = ({ demoDataEnabled }) => {
  const [documents, setDocuments] = useState<Doc[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const demoDocs: Doc[] = [
    { id: '1', name: 'Regolamento_Palestra_2024.pdf', type: 'pdf', size: '2.4 MB', date: '2024-01-15', owner: 'Admin' },
    { id: '2', name: 'Certificati_Medici_Scadenza_Feb.xlsx', type: 'excel', size: '1.1 MB', date: '2024-02-01', owner: 'Segreteria' },
    { id: '3', name: 'Contratto_Assunzione_Marco.pdf', type: 'pdf', size: '850 KB', date: '2023-11-20', owner: 'HR' },
    { id: '4', name: 'Logo_Vettoriale.svg', type: 'image', size: '45 KB', date: '2023-05-10', owner: 'Marketing' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setDocuments(demoDocs);
    } else {
      setDocuments([]);
    }
  }, [demoDataEnabled]);

  const handleDelete = (id: string) => {
    if (window.confirm('Eliminare questo documento?')) {
      setDocuments(documents.filter(d => d.id !== id));
    }
  };

  const filteredDocs = documents.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-control" 
            placeholder="Cerca documenti..." 
            style={{ paddingLeft: '3rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => alert('Simulazione upload file...')}>
          <Upload size={20} /> Carica Documento
        </button>
      </div>

      {filteredDocs.length > 0 ? (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Nome File</th>
                <th>Proprietario</th>
                <th>Data Caricamento</th>
                <th>Dimensione</th>
                <th style={{ textAlign: 'right' }}>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map(doc => (
                <tr key={doc.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <File size={18} color="var(--accent)" />
                      <span style={{ fontWeight: 500 }}>{doc.name}</span>
                    </div>
                  </td>
                  <td>{doc.owner}</td>
                  <td>{new Date(doc.date).toLocaleDateString('it-IT')}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{doc.size}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-icon" title="Scarica" onClick={() => alert(`Download ${doc.name}`)}><Download size={16} /></button>
                    <button className="btn-icon" style={{ color: 'var(--danger)' }} title="Elimina" onClick={() => handleDelete(doc.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <FolderOpen size={24} />
          </div>
          <h3 className="empty-state-title">Nessun documento</h3>
          <p className="empty-state-desc">
            {searchTerm ? 'Nessun file corrisponde alla ricerca.' : 'Carica contratti, certificati e regolamenti per averli sempre a portata di mano.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Documents;