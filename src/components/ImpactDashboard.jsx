import React from 'react';
import { Leaf, Award, Users, TrendingUp } from 'lucide-react';

const ImpactDashboard = () => {
  const stats = [
    { label: 'CO2 Offset', value: '45,200', unit: 'kg', icon: <Leaf size={24} color="#34D399" />, change: '+12% this month', color: '#34D399' },
    { label: 'Urban Employment', value: '1,240', unit: 'Jobs', icon: <Users size={24} color="#60A5FA" />, change: 'Tiruppur Lead: 240', color: '#60A5FA' },
    { label: 'Waste Diverted', value: '112.5', unit: 'Tons', icon: <Award size={24} color="#A78BFA" />, change: 'Delhi Region Top', color: '#A78BFA' },
    { label: 'Market Value Created', value: '₹14.2M', unit: 'INR', icon: <TrendingUp size={24} color="#FBBF24" />, change: 'Highest Growth: E-Waste', color: '#FBBF24' },
  ];

  return (
    <section style={styles.section} className="animate-fade">
      <div style={styles.card} className="impact-glow">
        <div style={styles.headerCont}>
          <div>
            <h2 style={styles.title}>Platform Sustainability Intelligence</h2>
            <p style={styles.subtitle}>Real-time market insights and environmental impact across India hubs.</p>
          </div>
          <div style={styles.badgeCont}>
            <div style={{...styles.badge, borderColor: 'rgba(52, 211, 153, 0.3)', backgroundColor: 'rgba(52, 211, 153, 0.1)', color: '#34D399'}}>
              ● Market Active: 28 States
            </div>
            <div style={{...styles.badge, borderColor: 'rgba(96, 165, 250, 0.3)', backgroundColor: 'rgba(96, 165, 250, 0.1)', color: '#60A5FA'}}>
              ● Top Hub: Dharavi
            </div>
          </div>
        </div>

        <div style={styles.grid}>
          {stats.map((stat, idx) => (
            <div key={idx} style={styles.statCard} className="hover-scale">
              <div style={styles.statHeader}>
                <div style={styles.iconBox}>
                  {stat.icon}
                </div>
                <span style={{...styles.statLabel, color: 'var(--secondary)'}}>{stat.label}</span>
              </div>
              <div style={styles.valueCont}>
                <span style={styles.value}>{stat.value}</span>
                <span style={styles.unit}>{stat.unit}</span>
              </div>
              <div style={styles.change}>
                <TrendingUp size={14} color="#34D399" />
                {stat.change}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    padding: '3rem',
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '32px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  headerCont: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '3rem',
    paddingBottom: '2rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    flexWrap: 'wrap',
    gap: '20px',
  },
  title: {
    fontSize: '2rem',
    color: '#fff',
    fontWeight: '700',
    marginBottom: '8px',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: '1.1rem',
  },
  badgeCont: {
    display: 'flex',
    gap: '12px',
  },
  badge: {
    padding: '8px 16px',
    borderRadius: '100px',
    border: '1px solid',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
  },
  statCard: {
    padding: '24px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s ease',
  },
  statHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
  },
  iconBox: {
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    fontWeight: '700',
  },
  valueCont: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '8px',
    marginBottom: '8px',
  },
  value: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '-1px',
  },
  unit: {
    fontSize: '1rem',
    color: '#9CA3AF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  change: {
    fontSize: '0.85rem',
    color: '#6B7280',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  }
};

export default ImpactDashboard;
