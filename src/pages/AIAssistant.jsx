import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { streamAIResponse } from '../utils/ai';
import { Settings, Copy, X, Lightbulb, User, Bot } from 'lucide-react';
import './AIAssistant.css';

const suggestions = [
  'Explain Python list comprehensions with examples',
  'What is the difference between let and const in JavaScript?',
  'How does CSS Flexbox work?',
  'Explain React useEffect hook',
  'Write a SQL query to find duplicate records',
  'What is closure in JavaScript?'
];

export default function AIAssistant() {
  const [searchParams] = useSearchParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState(searchParams.get('q') || '');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Settings State
  const [showSettings, setShowSettings] = useState(false);
  const [aiProvider, setAiProvider] = useState(localStorage.getItem('ai_provider') || 'gemini');
  const [openRouterKey, setOpenRouterKey] = useState(localStorage.getItem('open_router_key') || '');
  const [geminiKey, setGeminiKey] = useState(localStorage.getItem('gemini_key') || '');

  useEffect(() => {
    localStorage.setItem('ai_provider', aiProvider);
    localStorage.setItem('open_router_key', openRouterKey);
    localStorage.setItem('gemini_key', geminiKey);
  }, [aiProvider, openRouterKey, geminiKey]);

  useEffect(() => {
    if (searchParams.get('q') && messages.length === 0) {
      handleSend(searchParams.get('q'));
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });
  }, [messages]);

  const handleSend = async (text) => {
    const q = text || input;
    if (!q.trim()) return;
    const userMsg = { role: 'user', content: q.trim() };
    const currentMsgs = [...messages];
    setMessages([...currentMsgs, userMsg]);
    setInput('');
    setLoading(true);

    let targetIdx = -1;
    setMessages(prev => {
      targetIdx = prev.length;
      return [...prev, { role: 'ai', content: '' }];
    });
    setLoading(false);

    await streamAIResponse(q, currentMsgs, aiProvider, { gemini: geminiKey, openRouter: openRouterKey }, (newText) => {
      setMessages(cm => {
        const updated = [...cm];
        if (updated[targetIdx]) {
           updated[targetIdx] = { ...updated[targetIdx], content: newText };
        }
        return updated;
      });
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderContent = (text) => {
    if (!text) return null;
    const parts = text.split('```');
    return parts.map((part, i) => {
      if (i % 2 !== 0) {
        // Inside a code block
        const lines = part.split('\n');
        const lang = lines[0].trim();
        const code = lines.slice(1).join('\n');
        return (
          <div key={i} className="ai-code-block">
            <div className="ai-code-header">
              <span>{lang || 'code'}</span>
              <button className="copy-btn" onClick={() => navigator.clipboard.writeText(code)} style={{display: 'flex', alignItems: 'center', gap: '4px'}}><Copy size={14}/> Copy</button>
            </div>
            <pre><code>{code}</code></pre>
          </div>
        );
      }
      return <div key={i} className="ai-text-content" dangerouslySetInnerHTML={{
        __html: part
          .replace(/^### (.*$)/gm, '<h4>$1</h4>')
          .replace(/^## (.*$)/gm, '<h3>$1</h3>')
          .replace(/^# (.*$)/gm, '<h2>$1</h2>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
          .replace(/`([^`\n]+)`/g, '<code>$1</code>') // Only match inline code that has no newlines
          .replace(/^- (.*$)/gm, '<li>$1</li>')
          .replace(/^(\d+)\. (.*$)/gm, '<li>$2</li>')
          .replace(/\n/g, '<br/>')
      }} />;
    });
  };

  return (
    <div className="ai-page">
      <div className="ai-settings-toggle" onClick={() => setShowSettings(true)} style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
        <Settings size={16} /> Settings
      </div>

      {showSettings && (
        <div className="settings-modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <div className="settings-header">
              <h2>AI Settings</h2>
              <button className="close-btn" onClick={() => setShowSettings(false)}>✕</button>
            </div>
            
            <div className="settings-body">
              <label className="settings-label">Select AI Provider</label>
              <select className="settings-select" value={aiProvider} onChange={e => setAiProvider(e.target.value)}>
                <option value="gemini">Google Gemini AI</option>
                <option value="openrouter">OpenRouter AI</option>
              </select>

              {aiProvider === 'gemini' && (
                <div className="settings-group">
                  <label className="settings-label">Gemini API Key</label>
                  <input type="password" placeholder="AIzaSy..." value={geminiKey} onChange={e => setGeminiKey(e.target.value)} className="settings-input" />
                  <p className="settings-hint">Get it from <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer">Google AI Studio</a></p>
                </div>
              )}

              {aiProvider === 'openrouter' && (
                <div className="settings-group">
                  <label className="settings-label">OpenRouter API Key</label>
                  <input type="password" placeholder="sk-or-v1-..." value={openRouterKey} onChange={e => setOpenRouterKey(e.target.value)} className="settings-input" />
                  <p className="settings-hint">Get it from <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer">OpenRouter</a></p>
                </div>
              )}
            </div>
            
            <div className="settings-footer">
              <button className="btn btn-primary" onClick={() => setShowSettings(false)}>Save & Close</button>
            </div>
          </div>
        </div>
      )}

      <div className="ai-container">
        {messages.length === 0 ? (
          <div className="ai-welcome">
            <div className="ai-welcome-glow"></div>
            <div className="ai-crown-icon">
              <svg viewBox="0 0 64 64" fill="none">
                <defs>
                  <linearGradient id="wMeanGrad" x1="12" y1="12" x2="52" y2="52">
                    <stop stopColor="#C4501A"/>
                    <stop offset="0.5" stopColor="#E8732A"/>
                    <stop offset="1" stopColor="#F5B731"/>
                  </linearGradient>
                  <radialGradient id="wMeanGlow" cx="32" cy="32" r="12">
                    <stop stopColor="#F5B731"/>
                    <stop offset="1" stopColor="#E8732A" stopOpacity="0"/>
                  </radialGradient>
                </defs>
                <circle cx="32" cy="32" r="22" fill="url(#wMeanGrad)" opacity="0.9"/>
                <circle cx="32" cy="32" r="8" fill="url(#wMeanGlow)" opacity="0.8"/>
                <path d="M18 32c5-14 9-18 14-18s9 4 14 18c-5 14-9 18-14 18s-9-4-14-18z" fill="url(#wMeanGrad)" opacity="0.3"/>
              </svg>
            </div>
            <h1>Ask <span className="gradient-text">Mean AI</span></h1>
            <p>Your AI-powered coding mentor. Connect Gemini or OpenRouter in settings, then ask any programming question.</p>
            <div className="ai-suggestions">
              {suggestions.map((s, i) => (
                <button key={i} className="suggestion-chip" onClick={() => handleSend(s)} style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                  <span className="suggestion-icon"><Lightbulb size={14}/></span>{s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="ai-messages" id="ai-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`ai-message ${msg.role}`}>
                <div className="ai-message-avatar">
                  {msg.role === 'user' ? (
                    <div className="avatar-user"><User size={20}/></div>
                  ) : (
                    <div className="avatar-ai"><Bot size={20}/></div>
                  )}
                </div>
                <div className="ai-message-body">
                  <div className="ai-message-role">{msg.role === 'user' ? 'You' : 'Mean AI'}</div>
                  <div className="ai-message-content">{renderContent(msg.content)}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="ai-message ai">
                <div className="ai-message-avatar"><div className="avatar-ai"><Bot size={20}/></div></div>
                <div className="ai-message-body">
                  <div className="ai-message-role">Mean AI</div>
                  <div className="ai-typing">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef}></div>
          </div>
        )}

        <div className="ai-input-area">
          <div className="ai-input-wrapper glass-strong">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Mean AI..."
              rows={1}
              id="ai-input"
            />
            <button className="ai-send-btn" onClick={() => handleSend()} disabled={!input.trim() || loading} id="ai-send-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
          <p className="ai-disclaimer">Mean AI can make mistakes. Verify important information.</p>
        </div>
      </div>
    </div>
  );
}
