import React from 'react';
import { X, CheckCircle2, ChevronRight, Wrench, DollarSign, Award, Download, ArrowUpRight } from 'lucide-react';

const BlueprintDetail = ({ blueprint, onClose, onExport }) => {
  if (!blueprint) return null;

  return (
    <div style={styles.overlay} className="animate-fade">
      <div className="glass-card" style={styles.modal}>
        <button onClick={onClose} style={styles.closeBtn}>
          <X size={20} />
        </button>

        <div style={styles.content}>
          <header style={styles.header}>
            <div style={styles.badge}>{blueprint.difficulty} Difficulty</div>
            <h2 style={styles.title}>{blueprint.product}</h2>
            <div style={styles.valueRow}>
              <span style={styles.valueLabel}>Estimated Retail Value:</span>
              <span style={styles.valueText}>{blueprint.adjustedValue || blueprint.value}</span>
            </div>
          </header>

          {blueprint.image && (
            <div style={styles.heroImageContainer}>
              <img src={blueprint.image} alt={blueprint.product} style={styles.heroImage} />
              <div style={styles.heroOverlay}>
                <span>Final Output Visualization</span>
              </div>
            </div>
          )}

          <div style={styles.grid}>
            <div style={styles.leftCol}>
              <section style={styles.section}>
                <h3 style={styles.subTitle}><CheckCircle2 size={18} color="#10B981" /> Transformation Steps</h3>
                <div style={styles.steps}>
                  {blueprint.steps.map((step, i) => (
                    <div key={i} style={styles.stepItem}>
                      <div style={styles.stepNumber}>{i + 1}</div>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section style={styles.section}>
                <h3 style={styles.subTitle}><Award size={18} color="#F59E0B" /> Scaling to Business</h3>
                <div style={styles.scalingBox}>
                  <p>{blueprint.scaling}</p>
                </div>
              </section>
            </div>

            <div style={styles.rightCol}>
              <section style={styles.section}>
                <h3 style={styles.subTitle}>Required Tools</h3>
                <ul style={styles.toolList}>
                  {blueprint.tools.map((tool, i) => (
                    <li key={i} style={styles.toolItem}><ChevronRight size={14} /> {tool}</li>
                  ))}
                </ul>
              </section>

              <section style={styles.section}>
                <h3 style={styles.subTitle}>Business Model</h3>
                <p style={styles.modelDetail}>{blueprint.business_model || "Specialized Upcycling Venture"}</p>
              </section>

              <button onClick={() => onExport(blueprint)} style={styles.exportBtn}>
                <Download size={18} /> Export Full PDF Blueprint
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.8)',
    backdropFilter: 'blur(12px)',
    zIndex: 2000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  modal: {
    width: '100%',
    maxWidth: '1000px',
    maxHeight: '90vh',
    overflowY: 'auto',
    padding: '4rem',
    position: 'relative',
    borderRadius: '32px',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  closeBtn: {
    position: 'absolute',
    top: '24px',
    right: '24px',
    width: '44px',
    height: '44px',
    borderRadius: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'var(--transition)',
    '&:hover': {
      background: 'rgba(255,255,255,0.1)',
    }
  },
  header: {
    marginBottom: '3rem',
    textAlign: 'center',
  },
  badge: {
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: '100px',
    background: 'rgba(16, 185, 129, 0.1)',
    color: '#10B981',
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '3rem',
    color: '#fff',
    marginBottom: '0.5rem',
  },
  valueRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    alignItems: 'center',
    fontSize: '1.2rem',
  },
  valueLabel: {
    color: '#9CA3AF',
  },
  valueText: {
    color: '#F59E0B',
    fontWeight: '700',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: '4rem',
  },
  section: {
    marginBottom: '2.5rem',
  },
  subTitle: {
    fontSize: '1.2rem',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '1.5rem',
    fontWeight: '600',
  },
  steps: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  stepItem: {
    display: 'flex',
    gap: '20px',
    background: 'rgba(255,255,255,0.03)',
    padding: '1.25rem',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.05)',
    color: '#D1D5DB',
    lineHeight: '1.6',
  },
  stepNumber: {
    width: '28px',
    height: '28px',
    minWidth: '28px',
    borderRadius: '100%',
    background: 'var(--primary)',
    color: '#000',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '0.8rem',
    fontWeight: '700',
  },
  toolList: {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  toolItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#9CA3AF',
    fontSize: '1rem',
  },
  scalingBox: {
    padding: '1.5rem',
    background: 'rgba(16, 185, 129, 0.05)',
    border: '1px solid rgba(16, 185, 129, 0.1)',
    borderRadius: '16px',
    color: '#D1D5DB',
  },
  modelDetail: {
    color: '#9CA3AF',
    lineHeight: '1.6',
  },
  exportBtn: {
    width: '100%',
    padding: '1rem',
    borderRadius: '16px',
    background: '#fff',
    color: '#000',
    fontWeight: '700',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    marginTop: '1rem',
    transition: 'var(--transition)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    }
  },
  heroImageContainer: {
    width: '100%',
    height: '400px',
    borderRadius: '24px',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: '3rem',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: '20px',
    right: '20px',
    padding: '8px 16px',
    background: 'rgba(0,0,0,0.6)',
    backdropFilter: 'blur(10px)',
    borderRadius: '100px',
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  }
};

export default BlueprintDetail;
