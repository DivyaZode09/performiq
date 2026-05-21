import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import api from '../services/api';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Hi there! I am the PerformIQ AI Assistant. How can I help you with your performance reviews or goals today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      api.get('/ai/suggestions').then(res => setSuggestions(res.data.data.suggestions)).catch(console.error);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text) => {
    const userMsg = text || input;
    if (!userMsg.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      const data = res.data.data;
      
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: data.reply,
        title: data.title 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-widget">
      {!isOpen && (
        <button className="ai-toggle" onClick={() => setIsOpen(true)}>
          <Sparkles size={28} />
        </button>
      )}

      {isOpen && (
        <div className="ai-panel">
          <div className="ai-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bot size={20} />
              <span style={{ fontWeight: 600 }}>PerformIQ Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>

          <div className="ai-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>
                {m.title && <strong style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-teal)' }}>{m.title}</strong>}
                <div style={{ whiteSpace: 'pre-line' }}>{m.content}</div>
              </div>
            ))}
            
            {isLoading && (
              <div className="ai-msg bot" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span className="dot-anim" style={{ animationDelay: '0s' }}>.</span>
                <span className="dot-anim" style={{ animationDelay: '0.2s' }}>.</span>
                <span className="dot-anim" style={{ animationDelay: '0.4s' }}>.</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && suggestions.length > 0 && (
            <div style={{ padding: '0 1rem 0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', background: '#f8fafc' }}>
              {suggestions.slice(0, 3).map((s, i) => (
                <button 
                  key={i} 
                  onClick={() => handleSend(s.prompt)}
                  style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '1rem', padding: '0.4rem 0.8rem', fontSize: '0.75rem', cursor: 'pointer', color: 'var(--accent-teal)' }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}

          <div className="ai-input-area">
            <input 
              type="text" 
              placeholder="Ask anything..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={() => handleSend()} disabled={isLoading || !input.trim()}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
      
      <style>{`
        .dot-anim { font-size: 1.5rem; line-height: 1; animation: blink 1.4s infinite both; }
        @keyframes blink { 0% { opacity: 0.2; } 20% { opacity: 1; } 100% { opacity: 0.2; } }
      `}</style>
    </div>
  );
}
