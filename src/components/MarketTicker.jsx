import React from 'react';
import { ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';

const MarketTicker = () => {
  const materials = [
    { name: "PET Plastic", price: "₹119/kg", change: "+4.2%", up: true },
    { name: "Aluminum 6061", price: "₹230/kg", change: "-1.5%", up: false },
    { name: "Copper Scrap", price: "₹853/kg", change: "+0.8%", up: true },
    { name: "HDPE", price: "₹86/kg", change: "+2.1%", up: true },
    { name: "E-Waste Gold", price: "₹5,984/g", change: "-0.3%", up: false },
    { name: "Steel Shred", price: "₹29,824/ton", change: "+5.6%", up: true },
    { name: "Cardboard", price: "₹7,922/ton", change: "+1.2%", up: true },
  ];

  // Triplicate for seamless loop
  const tickerItems = [...materials, ...materials, ...materials];

  return (
    <div style={styles.tickerWrapper}>
      <div style={styles.liveTag}>
        <Zap size={20} fill="#000" /> LIVE MARKET
      </div>
      <div style={styles.marquee}>
        <div style={styles.track}>
          {tickerItems.map((item, index) => (
            <div key={index} style={styles.item}>
              <span style={styles.name}>{item.name}</span>
              <span style={styles.price}>{item.price}</span>
              <span style={{
                ...styles.change,
                color: item.up ? '#10B981' : '#EF4444'
              }}>
                {item.up ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  tickerWrapper: {
    height: '60px',
    background: 'rgba(16, 185, 129, 0.05)',
    borderBottom: '1px solid rgba(16, 185, 129, 0.1)',
    display: 'flex',
    alignItems: 'center',
    position: 'fixed',
    top: '80px', // Below navbar height
    left: 0,
    width: '100%',
    zIndex: 900,
    overflow: 'hidden',
    backdropFilter: 'blur(10px)',
  },
  liveTag: {
    background: 'var(--primary)',
    color: '#000',
    padding: '0 24px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '1.1rem',
    fontWeight: '800',
    letterSpacing: '0.05em',
    whiteSpace: 'nowrap',
    zIndex: 2,
    boxShadow: '10px 0 20px rgba(0,0,0,0.5)',
  },
  marquee: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  track: {
    display: 'flex',
    width: 'max-content',
    animation: 'marquee 60s linear infinite',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '0 60px',
    fontSize: '1.25rem',
    fontWeight: '500',
    color: '#D1D5DB',
  },
  name: {
    color: '#9CA3AF',
    textTransform: 'uppercase',
    fontSize: '1.1rem',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  price: {
    color: '#F9FAFB',
    fontFamily: 'monospace',
    fontWeight: '600',
    fontSize: '1.3rem',
  },
  change: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontWeight: '700',
    fontSize: '1.1rem',
  }
};

export default MarketTicker;
