import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './register.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Les contrasenyes no coincideixen');
      return;
    }
    if (!acceptTerms) {
      alert('Has d\'acceptar els termes i condicions');
      return;
    }
    console.log('Register attempt:', formData);
    navigate('/dashboard');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="register-container">
      <div className="register-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="register-content">
        <div className="register-card">
          <div className="register-header">
            <h1 className="register-logo" onClick={() => navigate('/home')}>
              Git Academy
            </h1>
            <h2 className="register-title">Comença la teva aventura</h2>
            <p className="register-subtitle">Crea el teu compte i aprèn Git de manera interactiva</p>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="El teu nom"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correu electrònic</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="exemple@email.com"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Contrasenya</label>
                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirma contrasenya</label>
                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="password-toggle-group">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                <span>Mostra contrasenyes</span>
              </label>
            </div>

            <div className="password-strength">
              <div className="strength-bar">
                <div className="strength-fill"></div>
              </div>
              <p className="strength-text">Usa 8+ caràcters amb lletres, números i símbols</p>
            </div>

            <div className="terms-group">
              <label className="checkbox-label">
                <input 
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  required
                />
                <span>
                  Accepto els <a href="#">termes i condicions</a> i la{' '}
                  <a href="#">política de privacitat</a>
                </span>
              </label>
            </div>

            <button type="submit" className="register-button">
              Crear compte
            </button>
          </form>

          <div className="register-divider">
            <span>o registra't amb</span>
          </div>

          <div className="social-register">
            <button className="social-btn google">
              <span className="social-icon">G</span>
              Google
            </button>
            <button className="social-btn github">
              <span className="social-icon">⚡</span>
              GitHub
            </button>
          </div>

          <div className="register-footer">
            <p>
              Ja tens compte? <button className="link-btn" onClick={() => navigate('/login')}>Inicia sessió</button>
            </p>
            <button className="back-home" onClick={() => navigate('/home')}>
              ← Tornar a l'inici
            </button>
          </div>
        </div>

        <div className="register-features">
          <h3>Què obtindràs?</h3>
          <div className="feature-list">
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <div className="feature-text">
                <h4>Exercicis interactius</h4>
                <p>Practica Git amb exercicis reals</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🚀</div>
              <div className="feature-text">
                <h4>Progressió personalitzada</h4>
                <p>Seguiment del teu aprenentatge</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💡</div>
              <div className="feature-text">
                <h4>Editor de codi integrat</h4>
                <p>Escriu i prova codi a temps real</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🏆</div>
              <div className="feature-text">
                <h4>Certificats d'èxit</h4>
                <p>Demostra les teves habilitats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
