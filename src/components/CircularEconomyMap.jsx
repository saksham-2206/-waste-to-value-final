import React, { useState } from 'react';
import { MapPin, Zap, TrendingUp, Info, Package } from 'lucide-react';

const CircularEconomyMap = () => {
  const [activeHub, setActiveHub] = useState(null);

  const hubs = [
    {
      id: 'jk',
      name: 'Jammu & Kashmir',
      type: 'Agro-Waste & Biomass Hub',
      specialty: 'Saffron & Apple Residue Upcycling',
      impact: '₹400 Cr+ local economy boost',
      description: "Pioneering high-altitude composting and bio-briquette production from extensive apple orchard waste, providing winter heating fuel and sustainable organic fertilizers.",
      keyMaterials: ['Apple Pomace', 'Walnut Shells', 'Biomass'],
      coord: { x: '29%', y: '16%' },
      color: '#F472B6'
    },
    {
      id: 'mumbai',
      name: 'Mumbai (Dharavi)',
      type: 'Mega-Recycling Cluster',
      specialty: 'Plastics & E-Waste Urban Mining',
      impact: '₹1,200 Cr+ annual value',
      description: "Asia's largest informal recycling sector handles millions of tons of daily municipal solid waste, transforming plastics and e-waste into premium secondary raw materials.",
      keyMaterials: ['PET Plastics', 'E-Waste', 'Rubber'],
      coord: { x: '25%', y: '58%' },
      color: '#10B981'
    },
    {
      id: 'delhi',
      name: 'Delhi (NCR Hub)',
      type: 'Integrated Tech Recovery',
      specialty: 'Circuit Board & Precision Metal Refinement',
      impact: '₹850 Cr+ market capacity',
      description: "Advanced technological recovery units specializing in extracting precious metals and rare-earth components from discarded electronics and heavy automotive scrap.",
      keyMaterials: ['Circuit Boards', 'Auto Scrap', 'Metal Alloys'],
      coord: { x: '35%', y: '28%' },
      color: '#3B82F6'
    },
    {
      id: 'tiruppur',
      name: 'Tiruppur (TN)',
      type: 'Textile Circular Hub',
      specialty: 'Global leader in Recycled Cotton & Yarn',
      impact: '₹2,400 Cr+ export potential',
      description: "The knitwear capital of India leads global textile circularity by processing post-consumer garments and factory off-cuts into high-quality recycled yarns.",
      keyMaterials: ['Cotton Scraps', 'Polyester Blends', 'Denim'],
      coord: { x: '35%', y: '82%' },
      color: '#F59E0B'
    },
    {
      id: 'alang',
      name: 'Alang (Gujarat)',
      type: 'Industrial Metal Recovery',
      specialty: 'Heavy Machinery & Nautical Scrap Upcycling',
      impact: "World's largest ship-breaking yard",
      description: "Global epicenter for ship recycling, salvaging massive quantities of industrial-grade steel, machinery components, and marine equipment for downstream manufacturing.",
      keyMaterials: ['Industrial Steel', 'Copper Cables', 'Heavy Machinery'],
      coord: { x: '18%', y: '48%' },
      color: '#EF4444'
    },
    {
      id: 'indore',
      name: 'Indore (MP)',
      type: 'Organic Waste Model',
      specialty: 'City-wide Bio-CNG & Composting Excellence',
      impact: "India's #1 Cleanest City Model",
      description: "India's cleanest city demonstrates perfect circularity with its massive bio-methanation plants converting municipal wet waste directly into Bio-CNG to run public buses.",
      keyMaterials: ['Wet Municipal Waste', 'Food Scraps', 'Organic Matter'],
      coord: { x: '30%', y: '45%' },
      color: '#8B5CF6'
    }
  ];

  return (
    <section style={styles.section} className="animate-fade">
      <div style={styles.container}>
        <div style={styles.header}>
          <div className="badge-glow" style={styles.badge}>Live Market Intelligence</div>
          <h2 style={styles.title}>Circular Economy <span style={styles.highlight}>Hubs of India</span></h2>
          <p style={styles.subtitle}>Discover the regional centers driving the next industrial revolution.</p>
        </div>

        <div style={styles.mapLayout}>
          {/* Map Visualization */}
          <div style={styles.mapContainer}>
            <div className="india-map-bg" style={styles.indiaMap}>
              {/* Pulse Points */}
              {hubs.map((hub) => (
                <div 
                  key={hub.id}
                  style={{...styles.pulsePoint, left: hub.coord.x, top: hub.coord.y}}
                  onMouseEnter={() => setActiveHub(hub)}
                  onMouseLeave={() => setActiveHub(null)}
                >
                  <div className="pulse" style={{backgroundColor: hub.color}} />
                  <div style={{...styles.dot, backgroundColor: hub.color}} />
                </div>
              ))}
            </div>
          </div>

          {/* Hub Insight Panel */}
          <div style={styles.insightPanel}>
            {activeHub ? (
              <div style={styles.card} className="glass-card animate-fade">
                <div style={styles.cardHeader}>
                  <div style={{...styles.iconBg, backgroundColor: `${activeHub.color}20`}}>
                    <MapPin size={24} color={activeHub.color} />
                  </div>
                  <div>
                    <h3 style={styles.hubName}>{activeHub.name}</h3>
                    <span style={styles.hubType}>{activeHub.type}</span>
                  </div>
                </div>

                <div style={styles.cardBody}>
                  <p style={{color: '#D1D5DB', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1rem'}}>
                    {activeHub.description}
                  </p>

                  <div style={styles.dataItem}>
                    <Zap size={16} color="#9CA3AF" />
                    <div>
                      <label>Domain specialty</label>
                      <p>{activeHub.specialty}</p>
                    </div>
                  </div>

                  <div style={styles.dataItem}>
                    <Package size={16} color="#F59E0B" />
                    <div>
                      <label>Key Materials</label>
                      <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px'}}>
                        {activeHub.keyMaterials.map(m => (
                          <span key={m} style={{padding: '4px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', fontSize: '0.75rem', color: '#9CA3AF'}}>{m}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={styles.dataItem}>
                    <TrendingUp size={16} color="#10B981" />
                    <div>
                      <label>Economic Impact</label>
                      <p style={{color: '#10B981', fontWeight: '700'}}>{activeHub.impact}</p>
                    </div>
                  </div>
                </div>
                
                <div style={styles.cardFooter}>
                  <Info size={14} color="#6B7280" />
                  <span>Hover over pulses for regional market data</span>
                </div>
              </div>
            ) : (
              <div style={styles.placeholder} className="glass-card">
                <MapPin size={48} color="#374151" />
                <h3>Select a Regional Hub</h3>
                <p>Hover over the interactive markers on the map to see real-world waste-to-value intelligence.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '100px 20px',
    background: 'radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.03) 0%, transparent 40%)',
    borderTop: '1px solid rgba(255,255,255,0.05)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  badge: {
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: '100px',
    background: 'rgba(59, 130, 246, 0.1)',
    color: '#60A5FA',
    fontSize: '0.8rem',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  highlight: {
    color: '#10B981',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: '1.1rem',
  },
  mapLayout: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: '4rem',
    alignItems: 'center',
  },
  mapContainer: {
    position: 'relative',
    height: '600px',
    background: 'rgba(255,255,255,0.01)',
    borderRadius: '32px',
    border: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
  },
  indiaMap: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/b/b4/Blank_Map_of_India.svg')",
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    filter: 'invert(1) opacity(0.35)',
  },
  pulsePoint: {
    position: 'absolute',
    width: '24px',
    height: '24px',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    boxShadow: '0 0 10px rgba(0,0,0,0.5)',
  },
  insightPanel: {
    height: '400px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  card: {
    padding: '2.5rem',
    borderRadius: '24px',
  },
  placeholder: {
    padding: '3rem',
    textAlign: 'center',
    borderRadius: '24px',
    color: '#4B5563',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    '& h3': { color: '#6B7280' },
    '& p': { color: '#4B5563', fontSize: '0.9rem' }
  },
  cardHeader: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  iconBg: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hubName: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '4px',
  },
  hubType: {
    fontSize: '0.8rem',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '600',
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  dataItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    '& label': {
      display: 'block',
      fontSize: '0.75rem',
      color: '#4B5563',
      textTransform: 'uppercase',
      marginBottom: '4px',
    },
    '& p': {
      fontSize: '0.95rem',
      color: '#D1D5DB',
      lineHeight: '1.4',
    }
  },
  cardFooter: {
    paddingTop: '1.5rem',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.75rem',
    color: '#4B5563',
    fontStyle: 'italic',
  }
};

export default CircularEconomyMap;
