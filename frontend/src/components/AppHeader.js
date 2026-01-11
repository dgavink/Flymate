import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AppHeader = ({ currentPage }) => {
  const [headerBg, setHeaderBg] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isDashboard = currentPage === 'dashboard';

  useEffect(() => {
    const handleScroll = () => {
      setHeaderBg(window.scrollY > 100);
    };

    if (isDashboard) {
      setHeaderBg(true);
    } else {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isDashboard]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&family=Outfit:wght@100..900&display=swap');
        
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: ${headerBg ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
          backdrop-filter: blur(10px);
          z-index: 1000;
          padding: 1rem 0;
          transition: all 0.3s ease;
          border-bottom: 1px solid ${headerBg ? '#e2e8f0' : 'transparent'};
        }

        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 60px;
        }

        .nav-left {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .logo {
          height: 70px;
          cursor: pointer;
        }

        .logo img {
          height: 100%;
          width: auto;
          object-fit: contain;
          filter: ${headerBg ? 'none' : 'brightness(0) invert(1)'};
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 1.5rem;
          margin: 0;
          flex-wrap: nowrap;
        }

        .nav-link {
          color: ${headerBg ? '#4a5568' : 'rgba(255,255,255,0.9)'};
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          white-space: nowrap;
          position: relative;
          text-decoration: none;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: ${headerBg ? '#2b6cb0' : 'white'};
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        .nav-link:hover {
          color: ${headerBg ? '#2b6cb0' : 'white'};
        }

        .nav-link:hover::after {
          width: 80%;
        }

        .nav-link.active {
          color: ${headerBg ? '#2b6cb0' : 'white'};
          font-weight: 600;
        }

        .nav-link.active::after {
          width: 80%;
        }

        .nav-right {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .user-info {
          color: ${headerBg ? '#4a5568' : 'rgba(255,255,255,0.9)'};
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .logout-btn {
          background: transparent;
          color: ${headerBg ? '#2b6cb0' : 'white'};
          border: 2px solid ${headerBg ? '#2b6cb0' : 'white'};
          padding: 0.5rem 1.5rem;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .logout-btn:hover {
          background: ${headerBg ? '#2b6cb0' : 'white'};
          color: ${headerBg ? 'white' : '#2b6cb0'};
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #4a5568;
          font-size: 1.5rem;
          cursor: pointer;
        }

        @media (max-width: 1024px) {
          .nav-links {
            gap: 1rem;
          }
          
          .nav-link {
            font-size: 0.8rem;
            padding: 0.4rem 0.8rem;
          }
        }

        @media (max-width: 768px) {
          .nav {
            max-width: 1200px;
            padding: 0 40px;
          }
          
          .nav-links {
            display: none;
          }
          
          .nav-right {
            gap: 0.5rem;
          }
          
          .user-info {
            display: none;
          }
          
          .logout-btn {
            padding: 0.4rem 1rem;
            font-size: 0.8rem;
          }
        }

        @media (max-width: 480px) {
          .nav {
            max-width: 1000px;
            padding: 0 20px;
          }
        }
      `}</style>

      <header className="header">
        <nav className="nav">
          <div className="nav-left">
            <div className="logo">
              <img src="/images/logo2.png" alt="Flymate Logo" />
            </div>
            <ul className="nav-links">
              <li className={`nav-link ${currentPage === 'flights' ? 'active' : ''}`} onClick={() => window.location.href = '/'}>
                Search Flights
              </li>
              <li className={`nav-link ${currentPage === 'multi-city' ? 'active' : ''}`} onClick={() => window.location.href = '/multi-city'}>
                Multi-City Search
              </li>
              <li className={`nav-link ${currentPage === 'price-comparison' ? 'active' : ''}`} onClick={() => window.location.href = '/price-comparison'}>
                Price Comparison
              </li>
              <li className={`nav-link ${currentPage === 'bookings' ? 'active' : ''}`} onClick={() => window.location.href = '/bookings'}>
                My Bookings
              </li>
              <li className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`} onClick={() => window.location.href = '/dashboard'}>
                Dashboard
              </li>
            </ul>
          </div>
          <div className="nav-right">
            {user && (
              <span className="user-info">Welcome, {user.firstName} {user.lastName}</span>
            )}
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </nav>
      </header>

      {/* Spacer to account for fixed header */}
      <div style={{ height: '80px' }}></div>
    </>
  );
};

export default AppHeader;