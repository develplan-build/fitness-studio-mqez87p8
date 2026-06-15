import React, { useState } from 'react';
import { FileText, Download, BarChart2, PieChart as PieChartIcon, Calendar } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { HAS_BACKEND } from '../config';

interface ReportsProps {
  demoDataEnabled: boolean;
}

const Reports: React.FC<ReportsProps> = ({ demoDataEnabled }) => {
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleExport = (type: string) => {
    if (!HAS_BACKEND) {
      showToast(`Esportazione ${type} simulata. Richiede backend per generazione PDF/Excel reale.`);
    } else {
      showToast(`Generazione ${type} in corso...`);
    }
  };

  const emptyPieData = [{ name: 'Nessun dato', value: 1 }];
  const demoPieData = [
    { name: 'Pro', value: 45 },
    { name: 'Basic', value: 35 },
    { name: 'Premium', value: 20 },
  ];

  const pieData = demoDataEnabled ? demoPieData : emptyPieData;
  const COLORS = ['var(--accent)', '#3b82f6', '#10b981'];

  const reportsList = [
    { id: 1, title: 'Riepilogo Finanziario Mensile', desc: 'Fatturato, incassi e insoluti del mese corrente.', icon: BarChart2 },
    { id: 2, title: 'Presenze e Frequenza Corsi', desc: 'Statistiche di partecipazione ai corsi e orari di punta.', icon: Calendar },
    { id: 3, title: 'Anagrafica Iscritti Completa', desc: 'Esportazione Excel di tutti i membri attivi e inattivi.', icon: FileText },
  ];

  return (
    <div>
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <FileText size={20} color="var(--accent)" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PieChartIcon size={20} color="var(--accent)" /> Distribuzione Piani
          </h3>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={demoDataEnabled ? COLORS[index % COLORS.length] : 'var(--surface-hover)'} />
                  ))}
                </Pie>
                {demoDataEnabled && <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', borderRadius: '8px' }} />}
              </PieChart>
            </ResponsiveContainer>
          </div>
          {demoDataEnabled && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              {demoPieData.map((entry, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: COLORS[index] }} />
                  {entry.name} ({entry.value}%)
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Esportazioni Rapide</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
            {reportsList.map(report => (
              <div key={report.id} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.2s ease' }} className="hover-bg">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.5rem', background: 'var(--bg-tertiary)', borderRadius: '8px', color: 'var(--accent)' }}>
                    <report.icon size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>{report.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{report.desc}</p>
                  </div>
                </div>
                <button className="btn-icon" onClick={() => handleExport(report.title)} title="Scarica">
                  <Download size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;