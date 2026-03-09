import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de autenticación
    console.log('Login attempt:', formData);
    // Simular login exitoso
    navigate('/dashboard');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="shape"></div>
        <div className="shape"></div>
      </div>

      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <h1 className="login-logo" onClick={() => navigate('/home')}>
              Git Academy
            </h1>
            <h2 className="login-title">Benvingut de nou</h2>
            <p className="login-subtitle">Inicia sessió per continuar aprenent</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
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
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Recorda'm</span>
              </label>
              <a href="#" className="forgot-password">Has oblidat la contrasenya?</a>
            </div>

            <button type="submit" className="login-button">
              Iniciar sessió
            </button>
          </form>

          <div className="login-divider">
            <span>o continua amb</span>
          </div>

          <div className="social-login">
            <button className="social-button google">
              <span className="social-icon">G</span>
              Google
            </button>
            <button className="social-button github">
              <span className="social-icon">⚡</span>
              GitHub
            </button>
          </div>

          <div className="login-footer">
            <p>
              No tens compte? <button className="link-button" onClick={() => navigate('/register')}>Registra't</button>
            </p>
            <button className="back-home" onClick={() => navigate('/home')}>
              ← Tornar a l'inici
            </button>
          </div>
        </div>

        <div className="login-illustration">
          <div className="code-preview">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="code-body">
              <p className="code-comment">// Benvingut a Git Academy</p>
              <p className="code-line">const user = authenticate()</p>
              <p className="code-line">if (user.isValid) {'{'}</p>
              <p className="code-line indent">  navigate('/dashboard')</p>
              <p className="code-line">{'}'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
