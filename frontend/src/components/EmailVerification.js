import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const EmailVerification = () => {
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [email, setEmail] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  useEffect(() => {
    // Get email from location state or redirect to signup
    const emailFromState = location.state?.email;
    if (!emailFromState) {
      navigate('/signup');
      return;
    }
    setEmail(emailFromState);
  }, [location.state, navigate]);

  useEffect(() => {
    // Countdown for resend cooldown
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleInputChange = (index, value) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    setError('');
    setSuccess('');

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d{6}$/.test(pastedData)) {
      const newCode = pastedData.split('');
      setVerificationCode(newCode);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const code = verificationCode.join('');
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/auth/verify-email', {
        email,
        code
      });

      if (response.data.success) {
        // Show success message first
        setSuccess('Email verified successfully! Redirecting to dashboard...');
        setError('');
        
        // Store tokens and redirect to dashboard after a short delay
        setTimeout(() => {
          const { userId, firstName, lastName, email: userEmail, token, refreshToken } = response.data;
          const user = { userId, firstName, lastName, email: userEmail };

          localStorage.setItem('token', token);
          localStorage.setItem('refreshToken', refreshToken);
          localStorage.setItem('user', JSON.stringify(user));

          navigate('/dashboard', { replace: true });
        }, 2000); // 2 second delay to show success message
      } else {
        setError(response.data.message);
        setSuccess('');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setResendLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('/api/auth/resend-verification', { email });
      
      if (response.data.success) {
        setResendCooldown(60); // 60 seconds cooldown
        setVerificationCode(['', '', '', '', '', '']);
        setSuccess('New verification code sent! Check your email.');
        setTimeout(() => setSuccess(''), 3000); // Clear success message after 3 seconds
      } else {
        setError(response.data.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to resend code. Please try again.');
    } finally {
      setResendLoading(false);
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

        .verification-container {
          min-height: 100vh;
          background: url('/images/authbg.png') center center/cover no-repeat;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .verification-card {
          background: white;
          padding: 3rem;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          width: 100%;
          max-width: 500px;
          text-align: center;
        }

        .logo-section {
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
          margin-bottom: 1rem;
        }

        .email-info {
          background: #f7fafc;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 2rem;
          border-left: 4px solid #2b6cb0;
        }

        .email-text {
          color: #2d3748;
          font-weight: 500;
        }

        .code-input-container {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          margin: 2rem 0;
        }

        .code-input {
          width: 50px;
          height: 50px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          text-align: center;
          font-size: 1.5rem;
          font-weight: bold;
          font-family: 'Courier New', monospace;
          transition: all 0.3s ease;
        }

        .code-input:focus {
          outline: none;
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.1);
        }

        .code-input.error {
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

        .success-message {
          background: #c6f6d5;
          color: #22543d;
          padding: 0.75rem;
          border-radius: 6px;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          border: 1px solid #9ae6b4;
          text-align: center;
          font-weight: 600;
        }

        .verify-button {
          width: 100%;
          background: #2b6cb0;
          color: white;
          padding: 0.75rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-bottom: 1.5rem;
        }

        .verify-button:hover:not(:disabled) {
          background: #1a365d;
          transform: translateY(-1px);
        }

        .verify-button:disabled {
          background: #a0aec0;
          cursor: not-allowed;
          transform: none;
        }

        .resend-section {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e2e8f0;
        }

        .resend-text {
          color: #4a5568;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .resend-button {
          background: transparent;
          color: #2b6cb0;
          border: 2px solid #2b6cb0;
          padding: 0.5rem 1.5rem;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .resend-button:hover:not(:disabled) {
          background: #2b6cb0;
          color: white;
        }

        .resend-button:disabled {
          border-color: #a0aec0;
          color: #a0aec0;
          cursor: not-allowed;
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

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-top: 2px solid currentColor;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          display: inline-block;
          margin-right: 0.5rem;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 480px) {
          .verification-card {
            padding: 2rem;
          }
          
          .welcome-text {
            font-size: 1.5rem;
          }
          
          .code-input {
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
          }
          
          .code-input-container {
            gap: 0.3rem;
          }
        }
      `}</style>

      <div className="verification-container">
        <div className="verification-card">
          <div className="logo-section">
            <img src="/images/logo2.png" alt="Flymate Logo" className="logo" />
            <h1 className="welcome-text">Verify Your Email</h1>
            <p className="subtitle">Enter the 6-digit code sent to your email</p>
          </div>

          <div className="email-info">
            <p className="email-text"><i className="fas fa-envelope"></i> {email}</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            
            {success && (
              <div className="success-message">
                <i className="fas fa-check-circle"></i> {success}
              </div>
            )}

            <div className="code-input-container">
              {verificationCode.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  maxLength="1"
                  className={`code-input ${error ? 'error' : ''}`}
                  value={digit}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  autoComplete="off"
                />
              ))}
            </div>

            <button 
              type="submit" 
              className="verify-button"
              disabled={loading || verificationCode.join('').length !== 6}
            >
              {loading && <span className="loading-spinner"></span>}
              {loading ? 'Verifying...' : 'Verify Email'}
            </button>
          </form>

          <div className="resend-section">
            <p className="resend-text">Didn't receive the code?</p>
            <button 
              className="resend-button"
              onClick={handleResendCode}
              disabled={resendLoading || resendCooldown > 0}
            >
              {resendLoading && <span className="loading-spinner"></span>}
              {resendLoading ? 'Sending...' : 
               resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
            </button>
          </div>

          <div className="back-home">
            <a href="/" className="back-link">← Back to Home</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;