import React from 'react';
import { ArrowRight, Sparkles, Recycle, DollarSign } from 'lucide-react';

const Hero = ({ onStart }) => {
  return (
    <section style={styles.hero} className="animate-fade">
      <div style={styles.content}>
        <div style={styles.badge}>
          <Sparkles size={14} color="#10B981" />
          <span>Powered by Sustainability AI</span>
        </div>
        
        <h1 style={styles.title}>
          Turn Every <span className="gradient-text">Scrap</span> into <span className="gradient-text">Value</span>
        </h1>
        
        <p style={styles.subtitle}>
          The world's first AI-powered transformation engine that converts your household waste into profitable business ideas, artisanal products, and sustainable wealth.
        </p>
        
        <div id="trends" style={styles.ctaGroup}>
          <button style={styles.primaryBtn} onClick={onStart}>
            Get Started <ArrowRight size={18} />
          </button>
          <button style={styles.secondaryBtn}>
            View Market Trends
          </button>
        </div>

        <div style={styles.impactContainer}>
          <div style={styles.impactCard} className="glass-card">
            <Recycle color="#10B981" size={24} />
            <div style={styles.impactText}>
              <h3>1.2M+</h3>
              <p>Tons Repurposed</p>
            </div>
          </div>
          <div style={styles.impactCard} className="glass-card">
            <DollarSign color="#F59E0B" size={24} />
            <div style={styles.impactText}>
              <h3>₹419 Cr+</h3>
              <p>Value Created</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div style={styles.glow} />
    </section>
  );
};

const styles = {
  hero: {
    minHeight: '100vh',
    padding: '160px 20px 80px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    maxWidth: '1000px',
    zIndex: 2,
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 16px',
    borderRadius: '100px',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#10B981',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '5rem',
    lineHeight: '1.1',
    marginBottom: '1.5rem',
    letterSpacing: '-0.04em',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#9CA3AF',
    maxWidth: '700px',
    margin: '0 auto 3rem',
    lineHeight: '1.6',
  },
  ctaGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginBottom: '5rem',
  },
  primaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '100px',
    background: 'var(--primary)',
    color: '#000',
    fontWeight: '700',
    fontSize: '1.1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'transform 0.2s ease',
  },
  secondaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '100px',
    background: 'transparent',
    color: '#fff',
    fontWeight: '600',
    fontSize: '1.1rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'background 0.2s ease',
  },
  impactContainer: {
    display: 'flex',
    gap: '2rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  impactCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '1.5rem 3rem',
    textAlign: 'left',
  },
  impactText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  glow: {
    position: 'absolute',
    top: '20%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
    zIndex: 1,
    pointerEvents: 'none',
  }
};

export default Hero;
