import { Link } from 'react-router-dom';
import { courses } from '../data/courses.jsx';
import './TutorialsPage.css';

export default function TutorialsPage() {
  return (
    <div className="tutorials-page">
      <div className="tut-hero">
        <div className="container">
          <h1 className="animate-fade-in-up">Explore <span className="gradient-text">Tutorials</span></h1>
          <p className="tut-hero-desc animate-fade-in-up stagger-2">Structured learning paths with interactive examples, quizzes, and real-world projects.</p>
        </div>
      </div>
      <div className="container">
        <div className="tut-courses-list">
          {courses.map((course, i) => (
            <div key={course.id} className="tut-course-block glass animate-fade-in-up" style={{animationDelay: `${i * 0.1}s`, '--cc': course.color}}>
              <div className="tut-course-header">
                <div className="tut-course-icon">{course.icon}</div>
                <div>
                  <h2>{course.title}</h2>
                  <p className="tut-course-desc">{course.description}</p>
                </div>
              </div>
              <div className="tut-modules-grid">
                {course.modules.map((mod, mi) => (
                  <Link to={`/tutorials/${course.id}/${encodeURIComponent(mod.topics[0])}`} key={mi} className="tut-module-card" id={`module-${course.id}-${mi}`}>
                    <div className="tut-module-num" style={{color: course.color}}>{String(mi + 1).padStart(2, '0')}</div>
                    <h3>{mod.name}</h3>
                    <div className="tut-topics-list">
                      {mod.topics.slice(0, 4).map((t, ti) => (
                        <span key={ti} className="tut-topic-pill">{t}</span>
                      ))}
                      {mod.topics.length > 4 && <span className="tut-topic-more">+{mod.topics.length - 4} more</span>}
                    </div>
                    <div className="tut-module-arrow">→</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
