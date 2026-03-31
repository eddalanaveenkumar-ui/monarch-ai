import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { 
  Play, BookOpen, Headphones, Square, MessageCircle, 
  Copy, X, CheckCircle, XCircle, CheckSquare, Monitor, Loader2
} from 'lucide-react';
import { courses } from '../data/courses.jsx';
import tutorialContent from '../data/tutorials';
import { streamAIResponse } from '../utils/ai';
import './CoursePage.css';

export default function CoursePage() {
  const { courseId, topicSlug } = useParams();
  const navigate = useNavigate();
  const doubtMessagesEndRef = useRef(null);
  const course = courses.find(c => c.id === courseId);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [speaking, setSpeaking] = useState(false);
  
  // Playground & AI States
  const [selectedProblem, setSelectedProblem] = useState('');
  const [editorCode, setEditorCode] = useState('');
  const [aiMode, setAiMode] = useState(false);
  const [aiTeachingLoading, setAiTeachingLoading] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [doubtOpen, setDoubtOpen] = useState(false);
  const [doubtInput, setDoubtInput] = useState('');
  const [doubtMessages, setDoubtMessages] = useState([]);
  const [doubtLoading, setDoubtLoading] = useState(false);

  const allTopics = course ? course.modules.flatMap(m => m.topics.map(t => ({ module: m.name, topic: t }))) : [];
  const currentTopic = topicSlug ? decodeURIComponent(topicSlug) : allTopics[0]?.topic;
  const currentIdx = allTopics.findIndex(t => t.topic === currentTopic);
  const content = tutorialContent[courseId]?.[currentTopic];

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
          <div key={i} className="code-block">
            <div className="code-block-header">
              <span>{lang || 'code'}</span>
              <button className="copy-btn" onClick={() => navigator.clipboard.writeText(code)} style={{display: 'flex', alignItems: 'center', gap: '4px'}}><Copy size={14}/> Copy</button>
            </div>
            <pre><code>{code}</code></pre>
          </div>
        );
      }
      // Normal text
      return <div key={i} className="ai-text-content" dangerouslySetInnerHTML={{
        __html: part
          .replace(/^### (.*$)/gm, '<h4>$1</h4>')
          .replace(/^## (.*$)/gm, '<h3>$1</h3>')
          .replace(/^# (.*$)/gm, '<h2>$1</h2>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
          .replace(/`([^`\n]+)`/g, '<code>$1</code>') // Only match inline code that has no newlines to prevent errors
          .replace(/^- (.*$)/gm, '<li>$1</li>')
          .replace(/^(\d+)\. (.*$)/gm, '<li>$2</li>')
          .replace(/\n/g, '<br/>')
      }} />;
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setSidebarOpen(false);
    setQuizAnswers({});
    setAiMode(false);
    setAiContent('');
    setSelectedProblem('');
    setEditorCode(content?.tryIt || '');
    setDoubtMessages([]);
    setDoubtOpen(false);
  }, [topicSlug, content]);

  const handleAITeach = async (mode) => {
    setAiMode(true);
    setAiTeachingLoading(true);
    setAiContent('');
    
    // Stop any existing TTS
    window.speechSynthesis.cancel();
    setSpeaking(false);
    
    const provider = localStorage.getItem('ai_provider') || 'gemini';
    const keys = { gemini: localStorage.getItem('gemini_key'), openRouter: localStorage.getItem('open_router_key') };
    
    let prompt = mode === 'listen' 
      ? `You are Monarch AI, an expert coding tutor. I clicked 'Audio Teach'. Teach me about "${currentTopic}" in ${course.title}. Output EXACTLY two markers: 'SPOKEN:' followed by your highly conversational conversational spoken audio script, then 'VISUAL:' followed by a very short concise bulleted cheat sheet for the screen.`
      : `You are Monarch AI, an expert coding tutor. I clicked 'Read Full'. Teach me about "${currentTopic}" in ${course.title}. Write a comprehensive, step-by-step written tutorial with multiple code blocks and detailed markdown.`;
    
    setAiTeachingLoading(false);
    
    await streamAIResponse(prompt, [], provider, keys, (newText) => {
      if (mode === 'listen' && newText.includes('VISUAL:')) {
        const parts = newText.split('VISUAL:');
        setAiContent(parts[1].trim());
        
        // Start TTS only once when VISUAL appears (crude boundary implementation)
        if (!speaking) {
          const spokenText = parts[0].replace('SPOKEN:', '').trim();
          if (spokenText) {
            setSpeaking(true);
            const utterance = new SpeechSynthesisUtterance(spokenText);
            utterance.rate = 0.95;
            utterance.onend = () => setSpeaking(false);
            window.speechSynthesis.speak(utterance);
          }
        }
      } else if (mode === 'read') {
        setAiContent(newText);
      }
    });
  };

  const handleAskDoubt = async () => {
    if (!doubtInput.trim()) return;
    const userMsg = { role: 'user', content: doubtInput.trim() };
    const currentMsgs = [...doubtMessages, userMsg];
    setDoubtMessages(currentMsgs);
    setDoubtInput('');
    setDoubtLoading(true);

    const provider = localStorage.getItem('ai_provider') || 'gemini';
    const keys = { gemini: localStorage.getItem('gemini_key'), openRouter: localStorage.getItem('open_router_key') };
    
    const contextPrompt = `I am learning "${currentTopic}" in ${course.title}. Here is my doubt: ${userMsg.content}`;
    
    let targetIdx = -1;
    setDoubtMessages(prev => {
      targetIdx = prev.length;
      return [...prev, { role: 'ai', content: '' }];
    });
    setDoubtLoading(false);

    await streamAIResponse(contextPrompt, currentMsgs.slice(0, -1), provider, keys, (newText) => {
      setDoubtMessages(cm => {
        const updated = [...cm];
        if (updated[targetIdx]) {
          updated[targetIdx] = { ...updated[targetIdx], content: newText };
        }
        return updated;
      });
    });
  };

  useEffect(() => {
    doubtMessagesEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });
  }, [doubtMessages]);

  const handleListen = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    if (!content) return;
    const text = `${content.title}. ${content.intro}. ${content.sections.map(s => `${s.heading}. ${s.text}`).join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  if (!course) return <div className="course-page"><div className="container" style={{paddingTop: 120, textAlign: 'center'}}><h2>Course not found</h2><Link to="/tutorials" className="btn btn-primary" style={{marginTop: 20}}>Browse Tutorials</Link></div></div>;

  return (
    <div className="course-page" style={{'--cc': course.color}}>
      {/* Mobile sidebar toggle */}
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} id="sidebar-toggle">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>

      {/* Sidebar */}
      <aside className={`course-sidebar ${sidebarOpen ? 'open' : ''}`} id="course-sidebar">
        <div className="sidebar-header">
          <Link to="/tutorials" className="sidebar-back">← All Tutorials</Link>
          <div className="sidebar-course-info">
            <span className="sidebar-icon">{course.icon}</span>
            <h3>{course.title}</h3>
          </div>
        </div>
        <nav className="sidebar-nav">
          {course.modules.map((mod, mi) => (
            <div key={mi} className="sidebar-module">
              <div className="sidebar-module-title">{mod.name}</div>
              <div className="sidebar-topics">
                {mod.topics.map((topic, ti) => (
                  <Link
                    key={ti}
                    to={`/tutorials/${courseId}/${encodeURIComponent(topic)}`}
                    className={`sidebar-topic ${currentTopic === topic ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className="sidebar-dot"></span>
                    {topic}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="course-main">
        <div className="course-content-wrapper">
          <div className="course-breadcrumb">
            <Link to="/tutorials">Tutorials</Link>
            <span>/</span>
            <Link to={`/tutorials/${courseId}`}>{course.title}</Link>
            <span>/</span>
            <span className="breadcrumb-current">{currentTopic}</span>
          </div>

          {content ? (
             <article className="tutorial-article" id="tutorial-content">
              <div className="tutorial-header">
                <h1>{content.title}</h1>
                <div className="tutorial-actions">
                  <button className="btn btn-sm btn-gold" onClick={() => handleAITeach('read')} disabled={aiTeachingLoading} style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                    {aiTeachingLoading ? <><Loader2 size={16} className="lucide-spin"/> Thinking...</> : <><BookOpen size={16}/> AI Read Full</>}
                  </button>
                  <button className="btn btn-sm btn-gold" onClick={() => handleAITeach('listen')} disabled={aiTeachingLoading} style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                    {aiTeachingLoading ? <><Loader2 size={16} className="lucide-spin"/> Thinking...</> : <><Headphones size={16}/> AI Teach Me</>}
                  </button>
                  <button className={`btn btn-sm ${speaking ? 'btn-gold' : 'btn-secondary'}`} onClick={handleListen} id="listen-btn" style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                    {speaking ? <><Square size={16}/> Stop</> : <><Headphones size={16}/> Listen Text</>}
                  </button>
                </div>
              </div>

              {aiMode ? (
                <div className="ai-teaching-section">
                  <div className="ai-teaching-badge">Generating Unique Explanation</div>
                  {aiContent ? (
                    <div className="ai-content-wrapper">
                      {renderContent(aiContent)}
                    </div>
                  ) : (
                    <div className="ai-typing"><span></span><span></span><span></span></div>
                  )}
                  <button className="btn btn-secondary btn-sm" style={{marginTop: 20}} onClick={() => setAiMode(false)}>← Back to Standard Tutorial</button>
                </div>
              ) : (
                <>
                  <p className="tutorial-intro">{content.intro}</p>

                  {content.sections.map((sec, si) => (
                    <section key={si} className="tutorial-section">
                      <h2>{sec.heading}</h2>
                      <p>{sec.text}</p>
                      {sec.code && (
                        <div className="code-block">
                          <div className="code-block-header">
                            <span>Example</span>
                            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(sec.code)}>📋 Copy</button>
                          </div>
                          <pre><code>{sec.code}</code></pre>
                          {sec.output && (
                            <div className="code-output">
                              <span className="output-label">Output:</span>
                              <pre>{sec.output}</pre>
                            </div>
                          )}
                        </div>
                      )}
                    </section>
                  ))}
                </>
              )}

              {/* Code Playground */}
              <div className="try-it-section glass">
                <div className="playground-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
                  <h3 style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Monitor size={20}/> Code Playground</h3>
                  {content.problems && (
                    <select 
                      className="playground-select" 
                      value={selectedProblem || ''} 
                      onChange={(e) => {
                        setSelectedProblem(e.target.value);
                        if(e.target.value === '') {
                          setEditorCode(content.tryIt);
                        } else {
                          const p = content.problems.find(p => p.id.toString() === e.target.value);
                          if(p) setEditorCode(p.starter);
                        }
                      }}
                      style={{padding: '6px 10px', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)', borderRadius: 4}}
                    >
                      <option value="">Sandbox (Free Play)</option>
                      {content.problems.map(p => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                    </select>
                  )}
                </div>
                
                {selectedProblem && content.problems && (
                  <div className="problem-desc" style={{padding: '12px', background: 'rgba(168,85,247,0.1)', borderRadius: 8, fontSize: '0.9rem', marginBottom: 16}}>
                    <strong>Problem:</strong> {content.problems.find(p => p.id.toString() === selectedProblem)?.desc}
                  </div>
                )}
                
                <div className="try-it-editor">
                  <textarea 
                    value={editorCode || ''} 
                    onChange={e => setEditorCode(e.target.value)} 
                    spellCheck={false} 
                    id="try-it-editor"
                  ></textarea>
                  <div style={{display: 'flex', gap: 10}}>
                    <button className="btn btn-primary btn-sm" id="run-code-btn" onClick={() => {
                      if (courseId === 'javascript' || courseId === 'react') {
                        try {
                          const result = new Function(editorCode)();
                          alert('Code executed successfully! Check console for outputs.');
                        } catch (e) {
                          alert('Error: ' + e.message);
                        }
                      } else {
                        alert(`Simulating ${course.title} execution completed! Output generated successfully.`);
                      }
                    }} style={{display: 'flex', alignItems: 'center', gap: '6px'}}><Play size={16}/> Run Code</button>
                    {selectedProblem && <button className="btn btn-secondary btn-sm">Submit Solution</button>}
                  </div>
                </div>
              </div>

              {content.quiz && content.quiz.length > 0 && !aiMode && (
                <div className="quiz-section glass">
                  <h3 style={{display: 'flex', alignItems: 'center', gap: '8px'}}><CheckSquare size={20}/> Quick Quiz</h3>
                  {content.quiz.map((q, qi) => (
                    <div key={qi} className="quiz-question">
                      <p className="quiz-q">{qi + 1}. {q.q}</p>
                      <div className="quiz-options">
                        {q.options.map((opt, oi) => (
                          <button
                            key={oi}
                            className={`quiz-option ${quizAnswers[qi] === oi ? (oi === q.answer ? 'correct' : 'wrong') : ''}`}
                            onClick={() => setQuizAnswers(p => ({ ...p, [qi]: oi }))}
                            id={`quiz-${qi}-opt-${oi}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {quizAnswers[qi] !== undefined && (
                        <p className={`quiz-feedback ${quizAnswers[qi] === q.answer ? 'correct' : 'wrong'}`} style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                          {quizAnswers[qi] === q.answer ? <><CheckCircle size={16}/> Correct!</> : <><XCircle size={16}/> Incorrect. The answer is: {q.options[q.answer]}</>}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Navigation */}
              <div className="tutorial-nav">
                {currentIdx > 0 && (
                  <Link to={`/tutorials/${courseId}/${encodeURIComponent(allTopics[currentIdx - 1].topic)}`} className="nav-prev btn btn-secondary">
                    ← {allTopics[currentIdx - 1].topic}
                  </Link>
                )}
                <div style={{flex:1}}></div>
                {currentIdx < allTopics.length - 1 && (
                  <Link to={`/tutorials/${courseId}/${encodeURIComponent(allTopics[currentIdx + 1].topic)}`} className="nav-next btn btn-primary">
                    {allTopics[currentIdx + 1].topic} →
                  </Link>
                )}
              </div>
            </article>
          ) : (
            <div className="no-content">
              <div className="no-content-inner glass">
                <span className="no-content-icon">{course.icon}</span>
                <h2>{currentTopic}</h2>
                <p>This tutorial is coming soon! In the meantime, ask our AI assistant about this topic.</p>
                <Link to={`/ai-assistant?q=Explain ${currentTopic} in ${course.title}`} className="btn btn-primary">Ask AI About This →</Link>
              </div>
            </div>
          )}
        </div>
      </main>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

      {/* Floating Ask Doubt */}
      <div className={`doubt-widget ${doubtOpen ? 'open' : ''}`}>
        {!doubtOpen ? (
          <button className="doubt-toggle-btn" onClick={() => setDoubtOpen(true)}>
            <MessageCircle size={20}/> Ask Doubt
          </button>
        ) : (
          <div className="doubt-chat-window glass-strong">
            <div className="doubt-header">
              <h4>Ask AI a Doubt</h4>
              <button className="close-btn" onClick={() => setDoubtOpen(false)} style={{background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '4px'}}><X size={18}/></button>
            </div>
            <div className="doubt-messages">
              {doubtMessages.length === 0 ? (
                <div className="doubt-welcome">
                  <p>Stuck on <strong>{currentTopic}</strong>? Ask me anything.</p>
                </div>
              ) : (
                doubtMessages.map((msg, i) => (
                  <div key={i} className={`doubt-msg ${msg.role}`}>
                    <div className="msg-content" dangerouslySetInnerHTML={{
                      __html: msg.content.replace(/\n/g, '<br/>').replace(/`([^`]+)`/g, '<code>$1</code>')
                    }} />
                  </div>
                ))
              )}
              {doubtLoading && <div className="doubt-typing"><span></span><span></span><span></span></div>}
              <div ref={doubtMessagesEndRef}></div>
            </div>
            <div className="doubt-input">
              <input 
                type="text" 
                placeholder="Type your question..." 
                value={doubtInput} 
                onChange={e => setDoubtInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAskDoubt()}
              />
              <button onClick={handleAskDoubt} disabled={!doubtInput.trim() || doubtLoading}>➥</button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
