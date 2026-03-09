import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user] = useState({
    name: 'Joan García',
    email: 'joan@example.com',
    level: 'Intermedi',
    progress: 65
  });

  const courses = [
    { id: 1, title: 'Git Basics', progress: 100, lessons: 12, completed: 12, color: '#10b981' },
    { id: 2, title: 'Branching & Merging', progress: 75, lessons: 10, completed: 8, color: '#6366f1' },
    { id: 3, title: 'Advanced Git', progress: 30, lessons: 15, completed: 4, color: '#f59e0b' },
    { id: 4, title: 'Git Workflows', progress: 0, lessons: 8, completed: 0, color: '#8b5cf6' }
  ];

  const recentActivity = [
    { id: 1, action: 'Completat', item: 'Leçó: Git Rebase', time: 'Fa 2 hores' },
    { id: 2, action: 'Iniciat', item: 'Curs: Advanced Git', time: 'Ahir' },
    { id: 3, action: 'Aconseguit', item: 'Insígnia: Git Master', time: 'Fa 3 dies' },
    { id: 4, action: 'Completat', item: 'Exercici: Merge Conflict', time: 'Fa 5 dies' }
  ];

  const stats = [
    { label: 'Cursos completats', value: '1', icon: '📚' },
    { label: 'Hores d\'aprenentatge', value: '24', icon: '⏰' },
    { label: 'Exercicis resolts', value: '48', icon: '✅' },
    { label: 'Insígnies', value: '5', icon: '🏆' }
  ];

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-logo" onClick={() => navigate('/home')}>Git Academy</h1>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <span className="nav-icon">🏠</span>
            Dashboard
          </a>
          <a href="#" className="nav-item" onClick={() => navigate('/editor')}>
            <span className="nav-icon">📝</span>
            Editor
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">📚</span>
            Els meus cursos
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">🏆</span>
            Assoliments
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">👥</span>
            Comunitat
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">⚙️</span>
            Configuració
          </a>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={() => navigate('/login')}>
            <span>🚪</span> Tancar sessió
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <h2>Benvingut, {user.name}! 👋</h2>
            <p>Continua el teu camí d'aprenentatge</p>
          </div>
          <div className="header-right">
            <button className="icon-btn">🔔</button>
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <section className="progress-section">
          <div className="section-header">
            <h3>Progressió general</h3>
            <span className="progress-badge">{user.progress}%</span>
          </div>
          <div className="progress-bar-large">
            <div className="progress-fill" style={{ width: `${user.progress}%` }}></div>
          </div>
          <p className="progress-text">Nivell: <strong>{user.level}</strong> - Continua així!</p>
        </section>

        <section className="courses-section">
          <div className="section-header">
            <h3>Els meus cursos</h3>
            <button className="view-all-btn">Veure tots →</button>
          </div>

          <div className="courses-grid">
            {courses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-header">
                  <div className="course-icon" style={{ background: course.color }}>
                    📖
                  </div>
                  <div className="course-progress-circle">
                    <svg width="50" height="50" viewBox="0 0 50 50">
                      <circle cx="25" cy="25" r="20" fill="none" stroke="#e2e8f0" strokeWidth="4"/>
                      <circle 
                        cx="25" 
                        cy="25" 
                        r="20" 
                        fill="none" 
                        stroke={course.color}
                        strokeWidth="4"
                        strokeDasharray={`${course.progress * 1.25} 125`}
                        strokeLinecap="round"
                        transform="rotate(-90 25 25)"
                      />
                    </svg>
                    <span className="circle-text">{course.progress}%</span>
                  </div>
                </div>
                <h4 className="course-title">{course.title}</h4>
                <p className="course-meta">
                  {course.completed} de {course.lessons} lliçons completades
                </p>
                <button className="course-btn" onClick={() => navigate('/editor')}>
                  {course.progress === 0 ? 'Començar' : 'Continuar'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="activity-section">
          <h3>Activitat recent</h3>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p>
                    <strong>{activity.action}:</strong> {activity.item}
                  </p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
