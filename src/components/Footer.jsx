import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-glow"></div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="brand-text">Monarch<span className="brand-ai">AI</span></span>
            </Link>
            <p className="footer-desc">Master programming with AI-powered interactive tutorials. Learn by doing, powered by intelligence.</p>
            <div className="footer-social">
              <a href="#" aria-label="Twitter" className="social-link">𝕏</a>
              <a href="#" aria-label="GitHub" className="social-link">⌂</a>
              <a href="#" aria-label="Discord" className="social-link">◈</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Tutorials</h4>
            <Link to="/tutorials/python">Python</Link>
            <Link to="/tutorials/javascript">JavaScript</Link>
            <Link to="/tutorials/html-css">HTML & CSS</Link>
            <Link to="/tutorials/react">React</Link>
            <Link to="/tutorials/sql">SQL & Databases</Link>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <Link to="/ai-assistant">AI Assistant</Link>
            <a href="#">Code Playground</a>
            <a href="#">Documentation</a>
            <a href="#">Community</a>
            <a href="#">Blog</a>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Monarch AI. All rights reserved.</p>
          <p className="footer-tagline">Built with 💜 for developers worldwide</p>
        </div>
      </div>
    </footer>
  );
}
