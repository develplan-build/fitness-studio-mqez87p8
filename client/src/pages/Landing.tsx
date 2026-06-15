import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, CheckCircle2, ArrowRight, Star, Shield, Zap, Mail, MessageSquare } from 'lucide-react';
import { HAS_BACKEND, HAS_INTERCOM } from '../config';

interface LandingProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Landing: React.FC<LandingProps> = ({ theme, toggleTheme }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Inizializza Intercom se configurato
    if (HAS_INTERCOM && window.Intercom) {
      window.Intercom('boot', {
        app_id: import.meta.env.VITE_INTERCOM_APP_ID
      });
    }
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogin = () => {
    navigate('/app');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', background: 'var(--bg-primary)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => window.scrollTo(0,0)}>
          <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--accent), #ff6b6b)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <Dumbbell size={24} />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>Fitness Studio</span>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <button onClick={() => scrollToSection('features')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>Funzionalità</button>
          <button onClick={() => scrollToSection('pricing')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>Prezzi</button>
          <button onClick={() => scrollToSection('contact')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 500 }}>Contatti</button>
          <button className="btn btn-primary" onClick={handleLogin}>Accedi all'App</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '6rem 2rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'radial-gradient(circle at center, var(--surface-hover) 0%, var(--bg-primary) 100%)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: '99px', fontWeight: 600, fontSize: '0.875rem', marginBottom: '2rem' }}>
          <Zap size={16} /> Il gestionale definitivo per il tuo centro fitness
        </div>
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', maxWidth: '800px', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Gestisci la tua palestra con <span style={{ color: 'var(--accent)' }}>un'unica piattaforma</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.6 }}>
          Dimentica fogli Excel e software obsoleti. Fitness Studio automatizza abbonamenti, prenotazioni, pagamenti e fatturazione.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }} onClick={handleLogin}>
            Inizia la prova gratuita <ArrowRight size={20} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }} onClick={() => scrollToSection('features')}>
            Scopri le funzionalità
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Tutto ciò che ti serve</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Progettato specificamente per le esigenze dei centri fitness moderni.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[ 
              { title: 'Gestione Iscritti (CRM)', desc: 'Anagrafiche complete, storico abbonamenti, certificati medici e scadenze in un unico posto.', icon: Star },
              { title: 'Prenotazioni Corsi', desc: 'App per i clienti per prenotare lezioni, gestire liste d\'attesa e cancellazioni automatiche.', icon: Zap },
              { title: 'Pagamenti Ricorrenti', desc: 'Integrazione nativa con Stripe per addebiti automatici SEPA e Carte di Credito.', icon: Shield }
            ].map((f, i) => (
              <div key={i} className="card" style={{ padding: '2rem' }}>
                <div style={{ width: '48px', height: '48px', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <f.icon size={24} />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Piani semplici e trasparenti</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Scegli il piano perfetto per le dimensioni del tuo centro.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            {/* Basic */}
            <div className="card" style={{ padding: '2.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Basic</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Per piccoli studi e personal trainer</p>
              <div style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '2rem' }}>
                19€<span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>/mese</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Fino a 100 iscritti', 'Gestione prenotazioni base', 'Supporto via email'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={20} color="var(--accent)" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn btn-secondary" style={{ width: '100%' }} onClick={handleLogin}>Inizia Gratis</button>
            </div>

            {/* Pro */}
            <div className="card" style={{ padding: '3rem', borderColor: 'var(--accent)', position: 'relative', transform: 'scale(1.05)', zIndex: 10, boxShadow: 'var(--shadow-glow)' }}>
              <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent)', color: 'white', padding: '4px 12px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600 }}>
                PIÙ POPOLARE
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Pro</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Per palestre in crescita</p>
              <div style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '2rem' }}>
                39€<span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>/mese</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Fino a 500 iscritti', 'Pagamenti Stripe integrati', 'Fatturazione automatica', 'Supporto prioritario'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={20} color="var(--accent)" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleLogin}>Inizia Gratis</button>
            </div>

            {/* Premium */}
            <div className="card" style={{ padding: '2.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Premium</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Per grandi centri e franchising</p>
              <div style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '2rem' }}>
                59€<span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>/mese</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Iscritti illimitati', 'Multi-sede', 'API Access', 'Account Manager dedicato'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={20} color="var(--accent)" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn btn-secondary" style={{ width: '100%' }} onClick={handleLogin}>Contatta Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Hai domande?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Il nostro team è pronto ad aiutarti a configurare il tuo centro.</p>
          
          <form className="card" style={{ textAlign: 'left' }} onSubmit={(e) => { e.preventDefault(); alert('Messaggio inviato! (Demo)'); }}>
            <div className="form-group">
              <label className="form-label">Nome completo</label>
              <input type="text" className="form-control" placeholder="Mario Rossi" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" placeholder="mario@palestra.it" required />
            </div>
            <div className="form-group">
              <label className="form-label">Messaggio</label>
              <textarea className="form-control" rows={4} placeholder="Come possiamo aiutarti?" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Invia Messaggio</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 2rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>© 2024 Fitness Studio SaaS. Tutti i diritti riservati.</p>
      </footer>
    </div>
  );
};

export default Landing;