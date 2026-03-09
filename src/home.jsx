import React from 'react';
import { useNavigate } from 'react-router-dom';
import './home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <header className="hero-section">
        <nav className="navbar">
          <div className="logo">Git Academy</div>
          <div className="nav-links">
            <a href="#features">Funcions</a>
            <a href="#about">Sobre nosaltres</a>
            <button className="cta-secondary" onClick={() => navigate('/login')}>
              Iniciar sessió
            </button>
            <button className="cta-primary-small" onClick={() => navigate('/register')}>
              Registra't
            </button>
          </div>
        </nav>

        <div className="hero-content">
          <h1 className="hero-title">
            Aprèn Git de manera<br />
            <span className="highlight">interactiva</span>
          </h1>
          <p className="hero-subtitle">
            La millor plataforma per dominar Git amb exercicis pràctics i tutorials guiats
          </p>
          <div className="hero-buttons">
            <button className="cta-primary" onClick={() => navigate('/editor')}>
              Comença ara
            </button>
            <button className="cta-outline" onClick={() => navigate('/test')}>
              Veure tutorials
            </button>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="code-block">
            <div className="code-line">$ git init</div>
            <div className="code-line">$ git add .</div>
            <div className="code-line">$ git commit -m "First commit"</div>
            <div className="code-line cursor">$ git push origin main_</div>
          </div>
        </div>
      </header>

      <section id="features" className="features-section">
        <h2 className="section-title">Per què Git Academy?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Editor integrat</h3>
            <p>Practica Git directament al navegador amb el nostre editor de codi</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Exercicis guiats</h3>
            <p>Aprèn pas a pas amb tutorials interactius i exemples reals</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Progrés instantani</h3>
            <p>Comprova els teus resultats en temps real i millora contínuament</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Aprèn fent</h3>
            <p>La millor manera d'aprendre és practicant. Executa comandes Git reals</p>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-content">
          <h2>Domina Git des de zero</h2>
          <p>
            Git Academy és la plataforma d'aprenentatge interactiu que et porta des dels conceptes
            bàsics fins a tècniques avançades de control de versions.
          </p>
          <p>
            Amb exercicis pràctics, feedback instantani i un entorn segur per experimentar,
            aprendràs Git de manera efectiva i divertida.
          </p>
          <button className="cta-primary" onClick={() => navigate('/editor')}>
            Començar a aprendre
          </button>
        </div>
        <div className="about-stats">
          <div className="stat">
            <div className="stat-number">100+</div>
            <div className="stat-label">Exercicis</div>
          </div>
          <div className="stat">
            <div className="stat-number">50+</div>
            <div className="stat-label">Tutorials</div>
          </div>
          <div className="stat">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Disponible</div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy. Tots els drets reservats.</p>
      </footer>
    </div>
  );
};

export default Home;
