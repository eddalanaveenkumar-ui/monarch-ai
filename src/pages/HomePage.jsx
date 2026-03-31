import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Sparkles, BookOpen, Rocket, Bot, MessageSquare } from 'lucide-react';
import { courses, stats, features, testimonials } from '../data/courses.jsx';
import './HomePage.css';

export default function HomePage() {
  const [typedText, setTypedText] = useState('');
  const fullText = "Master Programming\nwith Monarch AI";

  useEffect(() => {
    let timeout;
    if (typedText === fullText) {
      timeout = setTimeout(() => setTypedText(''), 3000); // Pause for 3s, then clear instantly
    } else {
      timeout = setTimeout(() => {
        setTypedText(fullText.substring(0, typedText.length + 1));
      }, 100); // Typing speed
    }

    return () => clearTimeout(timeout);
  }, [typedText]);

  const lines = typedText.split('\n');
  const line1 = lines[0];
  const line2 = lines.length > 1 ? lines[1] : null;

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
          <div className="hero-grid-pattern"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-badge animate-fade-in">
            <span className="badge-dot"></span>
            <span>AI-Powered Learning Platform</span>
          </div>
          <h1 className="hero-title animate-fade-in-up" style={{ minHeight: '120px' }}>
            {line1}
            {line2 === null && <span className="blinking-cursor">|</span>}
            {line2 !== null && (
              <>
                <br />
                {line2.length <= 5 ? (
                  line2
                ) : (
                  <>with <span className="gradient-text">{line2.substring(5)}</span></>
                )}
                <span className="blinking-cursor">|</span>
              </>
            )}
          </h1>
          <p className="hero-subtitle animate-fade-in-up stagger-2">
            Interactive tutorials, AI-powered explanations, and hands-on projects. 
            Learn Python, JavaScript, React, SQL and more — the smart way.
          </p>
          <div className="hero-actions animate-fade-in-up stagger-3">
            <Link to="/tutorials" className="btn btn-primary btn-lg" id="hero-start-btn">
              Start Learning Free
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
            <Link to="/ai-assistant" className="btn btn-secondary btn-lg" id="hero-ai-btn" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Sparkles size={18} /> Try AI Assistant
            </Link>
          </div>
          <div className="hero-stats animate-fade-in-up stagger-4">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-code-preview animate-fade-in-up stagger-5">
          <div className="code-window glass">
            <div className="code-header">
              <div className="code-dots"><span></span><span></span><span></span></div>
              <span className="code-filename">hello_monarch.py</span>
            </div>
            <pre className="code-body"><code>{`# Welcome to Monarch AI
class MonarchAI:
    def __init__(self):
        self.name = "Monarch AI"
        self.mission = "Make coding accessible"
    
    def greet(self, student):
        return f"Welcome {student}! Let's learn together"

ai = MonarchAI()
print(ai.greet("Developer"))`}</code></pre>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section section" id="courses-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag" style={{display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center'}}><BookOpen size={16} /> Learning Paths</span>
            <h2 className="section-title">Choose Your <span className="gradient-text">Learning Path</span></h2>
            <p className="section-desc">Comprehensive, structured courses designed by experts. From beginner to advanced, we've got you covered.</p>
          </div>
          <div className="courses-grid">
            {courses.map((course, i) => (
              <Link to={`/tutorials/${course.id}`} key={course.id} className="course-card glass" id={`course-card-${course.id}`} style={{'--card-color': course.color, '--card-light': course.colorLight, animationDelay: `${i * 0.1}s`}}>
                <div className="course-icon-wrap">
                  <span className="course-icon">{course.icon}</span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-tagline">{course.tagline}</p>
                <div className="course-modules">
                  <span className="module-count">{course.modules.length} Modules</span>
                  <span className="topic-count">{course.modules.reduce((a, m) => a + m.topics.length, 0)} Topics</span>
                </div>
                <div className="course-arrow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section" id="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag" style={{display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center'}}><Rocket size={16} /> Features</span>
            <h2 className="section-title">Why Learn with <span className="gradient-text-gold">Monarch AI</span>?</h2>
            <p className="section-desc">We combine the best of interactive tutorials with cutting-edge AI to create the ultimate learning experience.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card glass" style={{animationDelay: `${i * 0.1}s`}}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="ai-section section" id="ai-section">
        <div className="container">
          <div className="ai-showcase glass-strong">
            <div className="ai-text">
              <span className="section-tag" style={{display: 'flex', alignItems: 'center', gap: '6px'}}><Bot size={16} /> AI Assistant</span>
              <h2>Your Personal <span className="gradient-text">Coding Mentor</span></h2>
              <p>Ask any programming question and get instant, detailed explanations with code examples. Monarch AI understands context and helps you learn, not just copy.</p>
              <ul className="ai-features-list">
                <li><span className="check">✓</span> Instant code explanations</li>
                <li><span className="check">✓</span> Debug your code</li>
                <li><span className="check">✓</span> Generate practice exercises</li>
                <li><span className="check">✓</span> Learn concepts step-by-step</li>
              </ul>
              <Link to="/ai-assistant" className="btn btn-gold" id="ai-section-cta">Try AI Assistant →</Link>
            </div>
            <div className="ai-demo">
              <div className="chat-preview">
                <div className="chat-msg user-msg">
                  <div className="msg-avatar user-avatar">You</div>
                  <div className="msg-content">How do I reverse a string in Python?</div>
                </div>
                <div className="chat-msg ai-msg">
                  <div className="msg-avatar ai-avatar">AI</div>
                  <div className="msg-content">
                    <p>There are several ways to reverse a string in Python:</p>
                    <div className="msg-code">
                      <code>{`# Method 1: Slicing (Most Pythonic)
text = "Monarch"
reversed_text = text[::-1]
print(reversed_text)  # "hcranoM"

# Method 2: reversed() + join
reversed_text = ''.join(reversed(text))`}</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section section" id="testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag" style={{display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center'}}><MessageSquare size={16} /> Testimonials</span>
            <h2 className="section-title">Loved by <span className="gradient-text">Developers</span></h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card glass">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar" style={{background: `hsl(${i * 120}, 60%, 50%)`}}>{t.avatar}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section" id="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Start Your <span className="gradient-text">Coding Journey</span>?</h2>
            <p>Join thousands of learners mastering programming with Monarch AI. Free to start, powerful to finish.</p>
            <div className="cta-actions">
              <Link to="/tutorials" className="btn btn-primary btn-lg">Explore Tutorials</Link>
              <Link to="/ai-assistant" className="btn btn-secondary btn-lg">Talk to AI</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
