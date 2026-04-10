import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, ChevronDown, Trash2 } from 'lucide-react';
import { getMentorResponse } from '../AIProcessor';

const SustainabilityMentor = ({ language = 'en' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const content = {
    en: {
      aiName: "Eco-Mentor AI",
      thinking: "Mentor is thinking...",
      online: "Local Expert Online",
      welcome: "I can help you identify materials, estimate scrap values, or even build a business plan for upcycling. What's on your mind?",
      placeholder: "Ask about upcycling, cleaning, selling...",
      clear: "Conversation cleared. How can I help you start fresh?",
      initial: "Namaste! I'm your Eco-Mentor. Ready to turn some Indian waste into global value today?",
      quickActions: [
        "Tell me about old tires",
        "Current scrap rates in India?",
        "How to scale my business?",
        "Clean PET bottles"
      ]
    },
    hi: {
      aiName: "इको-मेंटर AI",
      thinking: "मेंटर सोच रहा है...",
      online: "स्थानीय विशेषज्ञ ऑनलाइन",
      welcome: "मैं आपको सामग्री पहचानने, कबाड़ का मूल्य आंकने, या अपसाइकिलिंग का बिज़नेस प्लान बनाने में मदद कर सकता हूँ। आप क्या जानना चाहते हैं?",
      placeholder: "अपसाइकिलिंग, सफाई या बेचने के बारे में पूछें...",
      clear: "बातचीत साफ कर दी गई है। मैं नई शुरुआत में आपकी कैसे मदद कर सकता हूँ?",
      initial: "नमस्ते! मैं आपका इको-मेंटर हूँ। क्या आप आज भारतीय कचरे को वैश्विक मूल्य में बदलने के लिए तैयार हैं?",
      quickActions: [
        "पुराने टायरों के बारे में बताएं",
        "भारत में वर्तमान कबाड़ रेट?",
        "बिज़नेस को कैसे बढ़ाएं?",
        "PET बोतलों को साफ करें"
      ]
    }
  };

  const t = content[language];

  const [messages, setMessages] = useState([
    { role: 'ai', text: t.initial } // We'll update this in a useEffect if needed
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasWelcomed, setHasWelcomed] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !hasWelcomed) {
      setHasWelcomed(true);
      setTimeout(() => {
        handleAiResponse(t.welcome);
      }, 1000);
    }
  }, [isOpen, t.welcome, hasWelcomed]);

  const handleAiResponse = (text) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text }]);
      setIsTyping(false);
    }, 800);
  };

  const handleSend = async (text) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const newMessages = [...messages, { role: 'user', text: messageText }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    const response = await getMentorResponse(messageText);
    
    setIsTyping(false);
    setMessages([...newMessages, { role: 'ai', text: response }]);
  };

  const clearChat = () => {
    setMessages([{ role: 'ai', text: t.clear }]);
  };

  return (
    <div style={styles.container}>
      {/* Trigger Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          style={styles.trigger}
          className="hover-scale"
        >
          <div style={styles.badge}>ECO-AI</div>
          <Sparkles size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div style={styles.window} className="animate-fade">
          <div style={styles.header}>
            <div style={styles.headerTitle}>
              <Sparkles size={18} color="var(--primary)" />
              <div>
                <h4 style={{margin: 0, fontSize: '1rem'}}>{isTyping ? t.thinking : t.aiName}</h4>
                <span style={styles.onlineStatus}><span className="pulse" /> {t.online}</span>
              </div>
            </div>
            <div style={{display: 'flex', gap: '10px'}}>
              <button onClick={clearChat} style={styles.iconBtn} title="Clear Conversation">
                <Trash2 size={18} />
              </button>
              <button onClick={() => setIsOpen(false)} style={styles.closeBtn}>
                <ChevronDown size={22} />
              </button>
            </div>
          </div>

          <div style={styles.chatArea} ref={scrollRef}>
            {messages.map((msg, i) => (
              <div 
                key={i} 
                style={{
                  ...styles.message,
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  color: msg.role === 'user' ? '#000' : '#F3F4F6',
                  borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  border: msg.role === 'ai' ? '1px solid rgba(255,255,255,0.05)' : 'none'
                }}
              >
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div style={{...styles.message, alignSelf: 'flex-start', background: 'rgba(255,255,255,0.03)'}}>
                <div className="typing-dots">
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            )}
          </div>

          <div style={styles.footer}>
            <div style={styles.quickActions}>
              {t.quickActions.map((action, i) => (
                <button key={i} onClick={() => handleSend(action)} style={styles.actionBtn}>
                  {action}
                </button>
              ))}
            </div>
            <div style={styles.inputContainer}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.placeholder}
                style={styles.input}
              />
              <button onClick={() => handleSend()} style={styles.sendBtn}>
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    zIndex: 2000,
  },
  trigger: {
    width: '64px',
    height: '64px',
    borderRadius: '20px',
    background: 'var(--primary)',
    color: '#000',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
    cursor: 'pointer',
    position: 'relative',
    transition: 'var(--transition)',
  },
  badge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: '#F59E0B',
    color: '#000',
    fontSize: '0.65rem',
    fontWeight: '800',
    padding: '2px 6px',
    borderRadius: '4px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
  },
  window: {
    width: '380px',
    height: '560px',
    background: 'rgba(15, 15, 15, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
  },
  header: {
    padding: '1.25rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  onlineStatus: {
    fontSize: '0.7rem',
    color: '#10B981',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  closeBtn: {
    background: 'none',
    color: '#6B7280',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
  },
  iconBtn: {
    background: 'none',
    border: 'none',
    color: '#6B7280',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    transition: 'color 0.2s ease',
    '&:hover': {
      color: '#EF4444',
    }
  },
  chatArea: {
    flex: 1,
    padding: '1.25rem',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    scrollBehavior: 'smooth',
  },
  message: {
    maxWidth: '85%',
    padding: '12px 16px',
    fontSize: '0.9rem',
    lineHeight: '1.5',
  },
  footer: {
    padding: '1.25rem',
    background: 'rgba(5, 5, 5, 0.5)',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  quickActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '1rem',
  },
  actionBtn: {
    fontSize: '0.75rem',
    padding: '6px 12px',
    borderRadius: '100px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    color: '#9CA3AF',
    cursor: 'pointer',
    transition: 'var(--transition)',
    '&:hover': {
      borderColor: 'var(--primary)',
      color: 'var(--primary)',
    }
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
  },
  input: {
    flex: 1,
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '12px 16px',
    color: '#fff',
    fontSize: '0.9rem',
    outline: 'none',
  },
  sendBtn: {
    width: '45px',
    height: '45px',
    borderRadius: '12px',
    background: 'var(--primary)',
    color: '#000',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  }
};

export default SustainabilityMentor;
