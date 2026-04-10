import React, { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketTicker from './components/MarketTicker';
import WasteAssistant from './components/WasteAssistant';
import TransformationResult from './components/TransformationResult';
import MarketTrends from './components/MarketTrends';
import BlueprintDetail from './components/BlueprintDetail';
import SustainabilityMentor from './components/SustainabilityMentor';
import CircularEconomyMap from './components/CircularEconomyMap';
import ImpactDashboard from './components/ImpactDashboard';
import { processConversation } from './AIProcessor';
import { exportToPDF } from './services/PDFExportService';

function App() {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeMaterial, setActiveMaterial] = useState('');
  const [fallbackMessage, setFallbackMessage] = useState('');
  
  // Phase 4: Modal State
  const [selectedBlueprint, setSelectedBlueprint] = useState(null);
  const [isExporting, setIsExporting] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en', 'hi'

  const handleAnalyze = async (userInput, explicitLocation) => {
    setIsLoading(true);
    setResults(null);
    setFallbackMessage('');

    // Scroll to results/loader
    setTimeout(() => {
      const el = document.getElementById('results-section');
      if (el) {
        const yOffset = -100;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 100);

    try {
      const response = await processConversation(userInput, explicitLocation);
      if (response.type === 'fallback') {
        setFallbackMessage(response.message);
      }
      setResults(response.data);
      setActiveMaterial(response.material || 'Material Analysis');
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async (blueprint) => {
    setIsExporting(true);
    try {
      await exportToPDF(blueprint);
    } catch (err) {
      console.error("PDF Export failed:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleStart = () => {
    const el = document.getElementById('analyze');
    if (el) {
      const yOffset = -100;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <Navbar language={language} setLanguage={setLanguage} />
      <MarketTicker />
      <main style={{marginTop: '80px'}}>
        <Hero onStart={handleStart} />
        <div style={{maxWidth: '1200px', margin: '0 auto', padding: '0 24px'}}>
          <div className="slide-up" style={{animationDelay: '0.1s'}}><ImpactDashboard /></div>
          <div className="slide-up" style={{animationDelay: '0.2s'}}><MarketTrends /></div>
          <div className="slide-up" style={{animationDelay: '0.3s'}}><CircularEconomyMap /></div>
        </div>

        <div className="slide-up" style={{animationDelay: '0.4s'}}>
          <WasteAssistant onAnalyze={handleAnalyze} isLoading={isLoading} language={language} />
        </div>
        
        <div id="results-section">
          {(isLoading || results) && (
            <TransformationResult 
              results={results} 
              isLoading={isLoading} 
              materialName={activeMaterial}
              fallbackMessage={fallbackMessage}
              onViewDetails={(blueprint) => setSelectedBlueprint(blueprint)}
            />
          )}
        </div>
      </main>

      {selectedBlueprint && (
        <BlueprintDetail 
          blueprint={selectedBlueprint} 
          onClose={() => setSelectedBlueprint(null)}
          onExport={handleExport}
        />
      )}

      {isExporting && (
        <div style={styles.exportOverlay}>
          <div className="spin" style={{marginRight: '15px'}}>⌛</div>
          Generating Professional PDF Blueprint...
        </div>
      )}

      <footer id="about" style={styles.footer}>
        <div style={styles.footerContent}>
          <p>© 2026 WasteToValue AI. All Rights Reserved.</p>
          <div style={styles.footerLinks}>
            <a href="#">Privacy Protocol</a>
            <a href="#">Sustainable Terms</a>
            <a href="#">AI Ethics</a>
          </div>
        </div>
      </footer>

      <SustainabilityMentor language={language} />
    </div>
  );
}

const styles = {
  footer: {
    padding: '4rem 2rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    background: 'var(--surface)',
    marginTop: '4rem',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: '#6B7280',
    fontSize: '0.9rem',
  },
  footerLinks: {
    display: 'flex',
    gap: '2rem',
  },
  exportOverlay: {
    position: 'fixed',
    bottom: '40px',
    right: '40px',
    background: 'var(--primary)',
    color: '#000',
    padding: '1rem 2rem',
    borderRadius: '100px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    zIndex: 3000,
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
    animation: 'slideInRight 0.3s ease',
  }
};

export default App;
