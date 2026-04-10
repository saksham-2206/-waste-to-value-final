import React from 'react';
import { TrendingUp, BarChart, PieChart, Activity, DollarSign, Globe } from 'lucide-react';

const MarketTrends = () => {
  const trends = [
    { name: "Plastic rPET", growth: "+12.5%", value: "High", color: "#10B981" },
    { name: "Rubber Mulch", growth: "+8.2%", value: "Medium", color: "#F59E0B" },
    { name: "Textile Denim", growth: "+15.8%", value: "Extreme", color: "#3B82F6" },
    { name: "Organic Compost", growth: "+22.1%", value: "Critical", color: "#10B981" },
    { name: "E-Waste Metals", growth: "+18.4%", value: "High", color: "#6366F1" },
  ];

  return (
    <section id="trends" style={styles.section} className="animate-fade">
      <div style={styles.header}>
        <Activity size={32} color="#10B981" />
        <h2 style={styles.title}>Global Waste-to-Value Hub</h2>
        <p style={styles.subtitle}>Real-time ROI analysis and global market demand for upcycled materials.</p>
      </div>

      <div style={styles.grid}>
        <div className="glass-card" style={styles.mainChart}>
          <div style={styles.chartHeader}>
            <h3>Material Profitability Index</h3>
            <span style={styles.liveBadge}><span className="pulse" /> Live Market Data</span>
          </div>
          <div style={styles.bars}>
            {trends.map((t, i) => (
              <div key={i} style={styles.barItem}>
                <div style={styles.barLabel}>
                  <span>{t.name}</span>
                  <span style={{color: t.color}}>{t.growth}</span>
                </div>
                <div style={styles.barBg}>
                  <div style={{...styles.barFill, width: t.growth.replace('+', ''), background: t.color}} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.sideStats}>
          <div className="glass-card" style={styles.statCard}>
            <Globe size={24} color="#10B981" />
            <div style={styles.statInfo}>
              <h4>Global Impact</h4>
              <p>24 Lakh Tons Diverted</p>
            </div>
          </div>
          <div className="glass-card" style={styles.statCard}>
            <DollarSign size={24} color="#F59E0B" />
            <div style={styles.statInfo}>
              <h4>Market Cap</h4>
              <p>₹1.72 Lakh Crore</p>
            </div>
          </div>
          <div className="glass-card" style={styles.statCard}>
            <TrendingUp size={24} color="#3B82F6" />
            <div style={styles.statInfo}>
              <h4>ROI Potential</h4>
              <p>Avg. 320% per unit</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '120px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: '1.1rem',
    maxWidth: '600px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: '2rem',
  },
  mainChart: {
    padding: '2.5rem',
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2.5rem',
  },
  liveBadge: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#10B981',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: '700',
  },
  bars: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  barItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  barLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#D1D5DB',
  },
  barBg: {
    height: '8px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '100px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: '100px',
    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  sideStats: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  statCard: {
    padding: '1.5rem 2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  statInfo: {
    '& h4': {
      fontSize: '0.8rem',
      color: '#6B7280',
      textTransform: 'uppercase',
      marginBottom: '4px',
    },
    '& p': {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: '#fff',
    }
  }
};

export default MarketTrends;
