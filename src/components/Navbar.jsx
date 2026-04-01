import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Sparkles } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const navLinks = [
    { to: '/tutorials', label: 'Tutorials' },
    { to: '/tutorials/python', label: 'Python' },
    { to: '/tutorials/javascript', label: 'JavaScript' },
    { to: '/tutorials/html-css', label: 'HTML & CSS' },
    { to: '/tutorials/react', label: 'React' },
    { to: '/tutorials/sql', label: 'SQL' },
    { to: '/ai-assistant', label: 'AI Assistant', special: true }
  ];

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" id="navbar-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="navMeanGrad" x1="8" y1="8" x2="24" y2="24">
                  <stop stopColor="#C4501A"/>
                  <stop offset="0.5" stopColor="#E8732A"/>
                  <stop offset="1" stopColor="#F5B731"/>
                </linearGradient>
                <radialGradient id="navMeanGlow" cx="16" cy="16" r="8">
                  <stop stopColor="#F5B731"/>
                  <stop offset="1" stopColor="#E8732A" stopOpacity="0"/>
                </radialGradient>
              </defs>
              <circle cx="16" cy="16" r="10" fill="url(#navMeanGrad)" opacity="0.9"/>
              <circle cx="16" cy="16" r="4" fill="url(#navMeanGlow)" opacity="0.8"/>
            </svg>
          </div>
          <span className="brand-text">Mean<span className="brand-ai">AI</span></span>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${link.special ? 'nav-link-special' : ''} ${location.pathname.startsWith(link.to) ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.special && <span className="ai-dot"></span>}
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} aria-label="Toggle Theme" style={{ background: 'transparent', border: 'none', fontSize: '1.2rem', cursor: 'pointer', padding: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="search-toggle" id="search-toggle" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          <Link to="/ai-assistant" className="btn btn-primary btn-sm navbar-cta" id="navbar-ai-btn" style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
            <Sparkles size={16} /> Ask AI
          </Link>
          <button className={`hamburger ${mobileOpen ? 'active' : ''}`} id="hamburger-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="search-overlay animate-fade-in" id="search-overlay">
          <div className="search-container">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Search tutorials, topics, or ask AI..." className="search-input" id="search-input" autoFocus />
            <kbd>ESC</kbd>
          </div>
        </div>
      )}
    </nav>
  );
}
