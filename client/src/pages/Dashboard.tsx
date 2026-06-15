import React from 'react';
import { Users, CreditCard, Calendar as CalendarIcon, TrendingUp, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface DashboardProps {
  demoDataEnabled: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ demoDataEnabled }) => {
  // Dati vuoti di default (SaaS pulita)
  const emptyChartData = [
    { name: 'Lun', value: 0 }, { name: 'Mar', value: 0 }, { name: 'Mer', value: 0 },
    { name: 'Gio', value: 0 }, { name: 'Ven', value: 0 }, { name: 'Sab', value: 0 }, { name: 'Dom', value: 0 }
  ];

  // Dati demo
  const demoChartData = [
    { name: 'Lun', value: 45 }, { name: 'Mar', value: 52 }, { name: 'Mer', value: 38 },
    { name: 'Gio', value: 65 }, { name: 'Ven', value: 48 }, { name: 'Sab', value: 85 }, { name: 'Dom', value: 30 }
  ];

  const demoRevenueData = [
    { name: 'Gen', value: 4000 }, { name: 'Feb', value: 4500 }, { name: 'Mar', value: 5200 },
    { name: 'Apr', value: 4800 }, { name: 'Mag', value: 6100 }, { name: 'Giu', value: 6800 }
  ];

  const chartData = demoDataEnabled ? demoChartData : emptyChartData;
  const revenueData = demoDataEnabled ? demoRevenueData : emptyChartData.slice(0, 6).map(d => ({ name: d.name, value: 0 }));

  const kpis = [
    { title: 'Iscritti Attivi', value: demoDataEnabled ? '342' : '0', trend: '+12%', isUp: true, icon: Users },
    { title: 'Entrate Mensili', value: demoDataEnabled ? '€ 12.450' : '€ 0', trend: '+8%', isUp: true, icon: CreditCard },
    { title: 'Prenotazioni Oggi', value: demoDataEnabled ? '86' : '0', trend: '-3%', isUp: false, icon: CalendarIcon },
    { title: 'Tasso di Rinnovo', value: demoDataEnabled ? '94%' : '0%', trend: '+2%', isUp: true, icon: Activity },
  ];

  return (
    <div>
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <div key={i} className="card kpi-card">
            <div className="kpi-header">
              <span>{kpi.title}</span>
              <kpi.icon size={20} color="var(--accent)" />
            </div>
            <div className="kpi-value">{kpi.value}</div>
            {demoDataEnabled && (
              <div className={`kpi-trend ${kpi.isUp ? 'up' : 'down'}`}>
                {kpi.isUp ? '↑' : '↓'} {kpi.trend} rispetto al mese scorso
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Frequenza Settimanale</h3>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Andamento Fatturato</h3>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  cursor={{ fill: 'var(--surface-hover)' }}
                />
                <Bar dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;