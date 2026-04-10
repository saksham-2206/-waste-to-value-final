import React from 'react';
import { Leaf, Award, BarChart3, Info } from 'lucide-react';

const Navbar = ({ language, setLanguage }) => {
  const content = {
    en: { solutions: 'Solutions', market: 'Market Hub', about: 'About', cta: 'Join the Movement' },
    hi: { solutions: 'समाधान', market: 'बाज़ार हब', about: 'बारे में', cta: 'अभियान से जुड़ें' }
  };

  const t = content[language];

  return (
    <nav style={styles.nav} className="animate-fade">
      <div style={styles.container}>
        <div style={styles.logo}>
          <Leaf size={28} color="#10B981" />
          <span style={styles.logoText}>Waste<span style={{color: '#10B981'}}>To</span>Value</span>
        </div>
        
        <div style={styles.links}>
          <a href="#analyze" style={styles.link}><Award size={18} /> {t.solutions}</a>
          <a href="#trends" style={styles.link}><BarChart3 size={18} /> {t.market}</a>
          <a href="#about" style={styles.link}><Info size={18} /> {t.about}</a>
          
          <div style={styles.langToggle}>
            <button 
              onClick={() => setLanguage('en')}
              style={{...styles.langBtn, ...(language === 'en' ? styles.langBtnActive : {})}}
            >
              ENG
            </button>
            <button 
              onClick={() => setLanguage('hi')}
              style={{...styles.langBtn, ...(language === 'hi' ? styles.langBtnActive : {})}}
            >
              हिन्दी
            </button>
          </div>

          <button onClick={() => document.getElementById('analyze').scrollIntoView({behavior: 'smooth'})} style={styles.cta}>{t.cta}</button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    padding: '1.5rem 2rem',
    background: 'rgba(5, 5, 5, 0.8)',
    backdropFilter: 'blur(12px)',
    zIndex: 1000,
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: '700',
    letterSpacing: '-0.025em',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '2.5rem',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.95rem',
    fontWeight: '500',
    color: '#9CA3AF',
    transition: 'color 0.2s ease',
  },
  cta: {
    padding: '0.75rem 1.75rem',
    borderRadius: '100px',
    background: 'var(--primary)',
    color: '#000',
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: 'transform 0.2s ease, opacity 0.2s ease',
  },
  langToggle: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '4px',
    borderRadius: '100px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    marginLeft: '16px',
  },
  langBtn: {
    padding: '6px 14px',
    borderRadius: '100px',
    fontSize: '0.75rem',
    fontWeight: '700',
    border: 'none',
    background: 'transparent',
    color: '#9CA3AF',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  langBtnActive: {
    background: 'var(--primary)',
    color: '#000',
  }
};

export default Navbar;
