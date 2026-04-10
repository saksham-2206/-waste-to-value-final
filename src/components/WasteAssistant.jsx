import React, { useState } from 'react';
import { Send, Sparkles, MessageCircle, RefreshCw, Camera, Upload, MapPin, Building2, TreePine } from 'lucide-react';
import { getQuickSuggestions, analyzeImage } from '../AIProcessor';
import ImageUploader from './ImageUploader';
import CameraStream from './CameraStream';

const WasteAssistant = ({ onAnalyze, isLoading, language }) => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('text'); // 'text', 'upload', 'camera'
  const [location, setLocation] = useState('urban'); // 'urban', 'rural'
  const [isScanning, setIsScanning] = useState(false);
  const suggestions = getQuickSuggestions();

  const content = {
    en: {
      title: 'Waste Valuation Assistant',
      subtitle: 'Upload, snap a photo, or chat with our AI to unlock value.',
      envLabel: 'Select Your Environment:',
      urban: 'Urban City',
      rural: 'Rural / Farm',
      modes: { chat: 'Chat', upload: 'Upload', camera: 'Live Cam' },
      placeholder: 'Tell me about your waste...',
      processing: 'Processing your image...',
      scanning: 'AI Vision Scanning Surface Materials...'
    },
    hi: {
      title: 'कचरा मूल्यांकन सहायक',
      subtitle: 'वैल्यू अनलॉक करने के लिए फोटो अपलोड करें या AI से चैट करें।',
      envLabel: 'अपना वातावरण चुनें:',
      urban: 'शहरी शहर',
      rural: 'ग्रामीण / फार्म',
      modes: { chat: 'चैट', upload: 'अपलोड', camera: 'लाइव कैमरा' },
      placeholder: 'अपने कचरे के बारे में बताएं...',
      processing: 'आपकी इमेज प्रोसेस हो रही है...',
      scanning: 'AI विजन सतह सामग्री को स्कैन कर रहा है...'
    }
  };

  const t = content[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onAnalyze(input, location);
      setInput('');
      setMode('text');
    }
  };

  const handleVisionData = async (data) => {
    setIsScanning(true);
    try {
      const result = await analyzeImage(data);
      const autoPrompt = `I have some ${result.material}. (AI Vision Confidence: ${result.confidence})`;
      onAnalyze(autoPrompt, location);
      setMode('text');
    } catch (err) {
      console.error("Vision error:", err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <section id="analyze" style={styles.section} className="animate-fade">
      <div className="glass-card" style={styles.card}>
        <div style={styles.header}>
          <div style={styles.iconRing}>
            <Sparkles size={24} color="#10B981" />
          </div>
          <h2 style={styles.title}>{t.title}</h2>
          <p style={styles.subtitle}>{t.subtitle}</p>
        </div>

        <div style={styles.locationToggleContainer}>
          <p style={styles.locationLabel}>{t.envLabel}</p>
          <div style={styles.toggleWrapper}>
            <button 
              onClick={() => setLocation('urban')}
              style={{...styles.toggleBtn, ...(location === 'urban' ? styles.activeToggle : {})}}
            >
              <Building2 size={16} /> {t.urban}
            </button>
            <button 
              onClick={() => setLocation('rural')}
              style={{...styles.toggleBtn, ...(location === 'rural' ? styles.activeToggle : {})}}
            >
              <TreePine size={16} /> {t.rural}
            </button>
            <div style={{...styles.toggleIndicator, left: location === 'urban' ? '4px' : 'calc(50% + 2px)'}} />
          </div>
        </div>

        <div style={styles.modeTabs}>
          <button 
            onClick={() => setMode('text')} 
            style={{...styles.tab, ...(mode === 'text' ? styles.activeTab : {})}}
          >
            <MessageCircle size={16} /> {t.modes.chat}
          </button>
          <button 
            onClick={() => setMode('upload')} 
            style={{...styles.tab, ...(mode === 'upload' ? styles.activeTab : {})}}
          >
            <Upload size={16} /> {t.modes.upload}
          </button>
          <button 
            onClick={() => setMode('camera')} 
            style={{...styles.tab, ...(mode === 'camera' ? styles.activeTab : {})}}
          >
            <Camera size={16} /> {t.modes.camera}
          </button>
        </div>

        <div style={styles.toolArea}>
          {mode === 'upload' && <ImageUploader onUpload={handleVisionData} onClear={() => {}} />}
          {mode === 'camera' && <CameraStream onCapture={handleVisionData} onClear={() => {}} />}
          
          {isScanning && (
            <div style={styles.scanningOverlay} className="scan-container">
              <div className="scan-line"></div>
              <div className="scan-nodes"></div>
              <div style={styles.scanInner}>
                <div style={styles.scanIconRing}>
                  <RefreshCw size={48} style={{color: 'var(--primary)', animation: 'spin 1s linear infinite'}} />
                </div>
                <div style={{textAlign: 'center'}}>
                  <h3 style={styles.scanTitle}>CRYPTO-SURFACE ANALYSIS</h3>
                  <p style={styles.scanSubtitle}>{t.scanning}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputWrapper}>
            <input 
              type="text" 
              placeholder={isScanning ? t.processing : t.placeholder} 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={styles.input}
              disabled={isLoading || isScanning}
            />
            <button 
              type="submit" 
              style={styles.sendBtn}
              disabled={isLoading || isScanning || !input.trim()}
            >
              {isLoading ? <RefreshCw className="spin" size={20} /> : <Send size={20} />}
            </button>
          </div>
        </form>

        <div style={styles.suggestions}>
          {suggestions.map((s, i) => (
            <button 
              key={i} 
              onClick={() => { setInput(`I have some ${s}`); }}
              style={styles.chip}
              disabled={isLoading || isScanning}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 20px',
    maxWidth: '960px',
    margin: '0 auto',
  },
  card: {
    padding: '3.5rem',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '40px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  iconRing: {
    padding: '12px',
    borderRadius: '100%',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    marginBottom: '8px',
  },
  title: {
    fontSize: '2.2rem',
    color: '#fff',
    fontWeight: '700',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: '1rem',
  },
  locationToggleContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '2.5rem',
  },
  locationLabel: {
    fontSize: '0.85rem',
    color: '#4B5563',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  toggleWrapper: {
    display: 'flex',
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '100px',
    padding: '4px',
    position: 'relative',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    width: '320px',
  },
  toggleBtn: {
    flex: 1,
    padding: '10px 20px',
    borderRadius: '100px',
    border: 'none',
    background: 'transparent',
    color: '#6B7280',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    transition: 'color 0.3s ease',
  },
  activeToggle: {
    color: '#000',
  },
  toggleIndicator: {
    position: 'absolute',
    top: '4px',
    bottom: '4px',
    width: 'calc(50% - 6px)',
    background: 'var(--primary)',
    borderRadius: '100px',
    transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 1,
  },
  modeTabs: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'center',
    marginBottom: '2rem',
  },
  tab: {
    padding: '8px 20px',
    borderRadius: '100px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#9CA3AF',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'var(--transition)',
  },
  activeTab: {
    background: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'var(--primary)',
    color: 'var(--primary)',
  },
  toolArea: {
    position: 'relative',
    marginBottom: '2rem',
  },
  scanningOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(5, 5, 5, 0.8)',
    backdropFilter: 'blur(8px)',
    borderRadius: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    zIndex: 10,
    color: '#10B981',
    fontWeight: '700',
  },
  scanInner: {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
  },
  scanIconRing: {
    padding: '16px',
    borderRadius: '100%',
    background: 'rgba(16, 185, 129, 0.15)',
    border: '1px solid rgba(16, 185, 129, 0.35)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanTitle: {
    fontSize: '1.2rem',
    fontWeight: '800',
    color: '#fff',
    marginBottom: '4px',
    letterSpacing: '-0.025em',
  },
  scanSubtitle: {
    color: 'rgba(16, 185, 129, 0.75)',
    fontSize: '0.75rem',
    fontFamily: 'monospace',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
  },
  form: {
    marginBottom: '1.5rem',
  },
  inputWrapper: {
    display: 'flex',
    gap: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '8px',
    borderRadius: '100px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'border-color 0.2s ease',
  },
  input: {
    flex: 1,
    padding: '1rem 1.5rem',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#fff',
    fontSize: '1.1rem',
  },
  sendBtn: {
    width: '48px',
    height: '48px',
    borderRadius: '100%',
    background: 'var(--primary)',
    color: '#000',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'transform 0.2s ease',
  },
  suggestions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
  },
  chip: {
    padding: '6px 16px',
    borderRadius: '100px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#9CA3AF',
    fontSize: '0.85rem',
    fontWeight: '500',
    transition: 'var(--transition)',
  }
};

export default WasteAssistant;
