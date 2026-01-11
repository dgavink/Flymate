import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const navStyle = {
    backgroundColor: '#333',
    padding: '1rem 0',
    marginBottom: '2rem'
  };

  const navListStyle = {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem'
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.3s'
  };

  const activeLinkStyle = {
    ...linkStyle,
    backgroundColor: '#1976d2'
  };

  return (
    <nav style={navStyle}>
      <div className="container">
        <ul style={navListStyle}>
          <li>
            <Link 
              to="/" 
              style={location.pathname === '/' ? activeLinkStyle : linkStyle}
            >
              <i className="fas fa-search"></i> Search Flights
            </Link>
          </li>
          <li>
            <Link 
              to="/multi-city" 
              style={location.pathname === '/multi-city' ? activeLinkStyle : linkStyle}
            >
              <i className="fas fa-route"></i> Multi-City
            </Link>
          </li>
          <li>
            <Link 
              to="/price-comparison" 
              style={location.pathname === '/price-comparison' ? activeLinkStyle : linkStyle}
            >
              <i className="fas fa-chart-line"></i> Price Comparison
            </Link>
          </li>
          <li>
            <Link 
              to="/bookings" 
              style={location.pathname === '/bookings' ? activeLinkStyle : linkStyle}
            >
              <i className="fas fa-list"></i> Manage Bookings
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;