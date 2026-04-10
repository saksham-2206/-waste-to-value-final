import React from 'react';
import { DollarSign, Wrench, TrendingUp, Lightbulb, CheckCircle2, AlertCircle, ArrowRight, Building2, TreePine } from 'lucide-react';

const TransformationResult = ({ results, isLoading, materialName, fallbackMessage, onViewDetails }) => {
  if (isLoading) {
    return (
      <div style={styles.loadingContainer} className="animate-fade">
        <div style={styles.spinner} />
        <p style={{marginTop: '20px', color: '#9CA3AF'}}>AI Engine is generating 6 high-value suggestions for your input...</p>
      </div>
    );
  }

  if (!results) return null;

  return (
    <div style={styles.container} className="animate-fade">
      {fallbackMessage && (
        <div style={styles.fallbackAlert}>
          <AlertCircle size={20} color="#3B82F6" />
          <p>{fallbackMessage}</p>
        </div>
      )}

      {results.length > 0 && (
        <>
          <div style={styles.header}>
            <Lightbulb size={40} color="#F59E0B" />
            <h2 style={styles.title}>AI Analysis for <span style={{color: '#10B981'}}>{materialName}</span></h2>
            <p style={styles.subtitle}>Our engine identified {results.length} unique transformation pathways.</p>
          </div>

          <div style={styles.grid}>
            {results.map((res, index) => (
              <div key={index} className="glass-card result-card" style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.titleArea}>
                    <h3 style={styles.productName}>{res.product}</h3>
                    <div style={styles.locationBadge}>
                      {res.locationContext === 'urban' ? <Building2 size={12} /> : <TreePine size={12} />}
                      {res.locationContext === 'urban' ? "Urban Strategy" : "Rural Strategy"}
                    </div>
                  </div>
                  <div style={styles.valueBadge}>
                    {res.adjustedValue || res.value}
                  </div>
                </div>

                {res.image && (
                  <div style={styles.imageContainer}>
                    <img src={res.image} alt={res.product} style={styles.productImage} />
                    <div style={styles.imageOverlay} />
                  </div>
                )}

                <p style={styles.description}>{res.description}</p>

                <div style={styles.statsGrid}>
                  <div style={styles.statItem}>
                    <TrendingUp size={16} color="#10B981" />
                    <div>
                      <label>Difficulty</label>
                      <span>{res.difficulty}</span>
                    </div>
                  </div>
                  <div style={styles.statItem}>
                    <DollarSign size={16} color="#F59E0B" />
                    <div>
                      <label>Business Model</label>
                      <span>{res.business_model || "Specialized Upcycling Venture"}</span>
                    </div>
                  </div>
                </div>

                <button onClick={() => onViewDetails(res)} className="blueprint-btn" style={styles.viewBtn}>
                  Show Full Blueprint <ArrowRight size={14} />
                </button>

                {res.aiInsight && (
                  <div style={{...styles.insightBox, background: res.locationContext === 'urban' ? 'rgba(59, 130, 246, 0.05)' : 'rgba(16, 185, 129, 0.05)'}}>
                    <CheckCircle2 size={16} color={res.locationContext === 'urban' ? '#3B82F6' : '#10B981'} />
                    <p style={{color: res.locationContext === 'urban' ? '#93C5FD' : '#10B981'}}>{res.aiInsight}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px 120px',
    maxWidth: '1300px',
    margin: '0 auto',
  },
  fallbackAlert: {
    padding: '1.25rem',
    borderRadius: '16px',
    background: 'rgba(59, 130, 246, 0.1)',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    color: '#93C5FD',
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    marginBottom: '2rem',
    fontSize: '0.95rem',
  },
  loadingContainer: {
    height: '400px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '3px solid rgba(16, 185, 129, 0.1)',
    borderTop: '3px solid #10B981',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: '1.1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
    gap: '2rem',
  },
  card: {
    padding: '2.5rem',
    transition: 'transform 0.3s ease',
    borderRadius: '24px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.5rem',
  },
  titleArea: {
    maxWidth: '70%',
  },
  productName: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '8px',
  },
  locationBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.75rem',
    color: '#6B7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  valueBadge: {
    padding: '6px 14px',
    borderRadius: '8px',
    background: 'rgba(245, 158, 11, 0.1)',
    color: '#F59E0B',
    fontWeight: '700',
    fontSize: '0.85rem',
    border: '1px solid rgba(245, 158, 11, 0.2)',
  },
  description: {
    color: '#9CA3AF',
    marginBottom: '2rem',
    lineHeight: '1.6',
    fontSize: '0.95rem',
    minHeight: '4.8em',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    '& label': {
      display: 'block',
      fontSize: '0.75rem',
      color: '#4B5563',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '4px',
    },
    '& span': {
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#D1D5DB',
    }
  },
  viewBtn: {
    width: '100%',
    padding: '12px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontWeight: '600',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '1.5rem',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  insightBox: {
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    padding: '1rem',
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    '& p': {
      fontSize: '0.85rem',
      lineHeight: '1.5',
    }
  },
  imageContainer: {
    width: '100%',
    height: '200px',
    borderRadius: '16px',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100%)',
    pointerEvents: 'none',
  }
};

export default TransformationResult;
