import React, { useState, useEffect } from 'react';
import { CreditCard, Download, Plus, Search, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { HAS_BACKEND, API_URL } from '../config';

interface BillingProps {
  demoDataEnabled: boolean;
}

interface Invoice {
  id: string;
  member: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'failed';
  plan: string;
}

const Billing: React.FC<BillingProps> = ({ demoDataEnabled }) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const demoInvoices: Invoice[] = [
    { id: 'INV-2024-001', member: 'Marco Rossi', amount: 39, date: '2024-02-01', status: 'paid', plan: 'Pro' },
    { id: 'INV-2024-002', member: 'Giulia Bianchi', amount: 59, date: '2024-02-02', status: 'paid', plan: 'Premium' },
    { id: 'INV-2024-003', member: 'Luca Verdi', amount: 19, date: '2024-02-05', status: 'pending', plan: 'Basic' },
    { id: 'INV-2024-004', member: 'Anna Neri', amount: 39, date: '2024-02-10', status: 'failed', plan: 'Pro' },
  ];

  useEffect(() => {
    if (demoDataEnabled) {
      setInvoices(demoInvoices);
    } else {
      setInvoices([]);
    }
  }, [demoDataEnabled]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleCheckout = async () => {
    if (!HAS_BACKEND) {
      showToast('Questa funzione richiede la configurazione del backend Stripe (vedi README).');
      return;
    }
    try {
      const res = await fetch(`${API_URL}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: 'price_demo', customerEmail: 'demo@example.com' })
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else showToast('Errore Stripe: ' + (data.error || 'Sconosciuto'));
    } catch (e) {
      showToast('Errore di connessione al backend.');
    }
  };

  const handleDownloadPDF = (id: string) => {
    if (!HAS_BACKEND) {
      showToast(`Download fattura ${id} simulato (richiede backend).`);
    } else {
      showToast(`Scaricamento fattura ${id} in corso...`);
    }
  };

  const filteredInvoices = invoices.filter(i => i.member.toLowerCase().includes(searchTerm.toLowerCase()) || i.id.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <CheckCircle2 size={20} color="var(--accent)" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-control" 
            placeholder="Cerca per nome o numero fattura..." 
            style={{ paddingLeft: '3rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={handleCheckout}>
            <CreditCard size={20} /> Test Checkout Stripe
          </button>
          <button className="btn btn-primary" onClick={() => showToast('Apertura modale nuova fattura...')}>
            <Plus size={20} /> Nuova Fattura
          </button>
        </div>
      </div>

      {filteredInvoices.length > 0 ? (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Fattura</th>
                <th>Cliente</th>
                <th>Piano</th>
                <th>Data</th>
                <th>Importo</th>
                <th>Stato</th>
                <th style={{ textAlign: 'right' }}>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(invoice => (
                <tr key={invoice.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{invoice.id}</td>
                  <td style={{ fontWeight: 500 }}>{invoice.member}</td>
                  <td>{invoice.plan}</td>
                  <td>{new Date(invoice.date).toLocaleDateString('it-IT')}</td>
                  <td style={{ fontWeight: 600 }}>€ {invoice.amount.toFixed(2)}</td>
                  <td>
                    <span className={`badge badge-${invoice.status === 'paid' ? 'success' : invoice.status === 'failed' ? 'danger' : 'warning'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      {invoice.status === 'paid' && <CheckCircle2 size={12} />}
                      {invoice.status === 'failed' && <XCircle size={12} />}
                      {invoice.status === 'pending' && <Clock size={12} />}
                      {invoice.status === 'paid' ? 'Pagata' : invoice.status === 'failed' ? 'Fallita' : 'In attesa'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-icon" title="Scarica PDF" onClick={() => handleDownloadPDF(invoice.id)}>
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <CreditCard size={24} />
          </div>
          <h3 className="empty-state-title">Nessuna fattura presente</h3>
          <p className="empty-state-desc">
            {searchTerm ? 'Nessun risultato per la tua ricerca.' : 'Le fatture generate automaticamente o manualmente appariranno qui.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Billing;