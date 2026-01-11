import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await login(formData);
    
    if (result.success) {
      // Redirect to intended page or dashboard
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&family=Outfit:wght@100..900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "Lexend", -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        

        }

        .login-container {
          min-height: 100vh;
          background: 
            url('/images/authbg.png') center center/cover no-repeat;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .login-card {
          background: white;
          padding: 3rem;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          width: 100%;
          max-width: 450px;
        }

        .logo-section {
          text-align: center;
          margin-bottom: 2rem;
        }

        .logo {
          height: 60px;
          margin-bottom: 1rem;
        }

        .welcome-text {
          font-size: 1.8rem;
          font-weight: 600;
          color: #1a202c;
          margin-bottom: 0.5rem;
        }

        .subtitle {
          color: #4a5568;
          font-size: 0.95rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #2d3748;
          font-size: 0.9rem;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
        }

        .form-input:focus {
          outline: none;
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .form-input.error {
          border-color: #e53e3e;
        }

        .error-message {
          background: #fed7d7;
          color: #c53030;
          padding: 0.75rem;
          border-radius: 6px;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          border: 1px solid #feb2b2;
        }

        .login-button {
          width: 100%;
          background: #2b6cb0;
          color: white;
          padding: 0.875rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
        }

        .login-button:hover:not(:disabled) {
          background: #1a365d;
          transform: translateY(-1px);
        }

        .login-button:disabled {
          background: #a0aec0;
          cursor: not-allowed;
        }

        .forgot-password {
          text-align: center;
          margin: 1.5rem 0;
        }

        .forgot-link {
          color: #2b6cb0;
          text-decoration: none;
          font-size: 0.9rem;
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .divider {
          text-align: center;
          margin: 2rem 0;
          position: relative;
          color: #718096;
          font-size: 0.9rem;
        }

        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: #e2e8f0;
          z-index: 1;
        }

        .divider span {
          background: white;
          padding: 0 1rem;
          position: relative;
          z-index: 2;
        }

        .signup-link {
          text-align: center;
          color: #4a5568;
          font-size: 0.9rem;
        }

        .signup-link a {
          color: #2b6cb0;
          text-decoration: none;
          font-weight: 600;
        }

        .signup-link a:hover {
          text-decoration: underline;
        }

        .back-home {
          text-align: center;
          margin-top: 2rem;
        }

        .back-link {
          color: #2b6cb0;
          text-decoration: none;
          font-size: 0.9rem;
        }

        .back-link:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 2rem;
          }
          
          .welcome-text {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-card">
          <div className="logo-section">
            <img src="/images/logo2.png" alt="Flymate Logo" className="logo" />
            <h1 className="welcome-text">Welcome Back</h1>
            <p className="subtitle">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className={`form-input ${error ? 'error' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className={`form-input ${error ? 'error' : ''}`}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button 
              type="submit" 
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="forgot-password">
            <a href="#" className="forgot-link">Forgot your password?</a>
          </div>

          <div className="divider">
            <span>or</span>
          </div>

          <div className="signup-link">
            Don't have an account? <a href="/signup">Sign up here</a>
          </div>

          <div className="back-home">
            <a href="/" className="back-link">← Back to Home</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;