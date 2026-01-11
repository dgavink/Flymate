import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontSize: '1.2rem'
      }}>
        Loading...
      </div>
    );
  }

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
          background: #f7fafc;
        }


        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .dashboard-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .dashboard-subtitle {
          color: #4a5568;
          margin-bottom: 3rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          background: #2b6cb0;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
          font-size: 1.5rem;
          color: white;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #4a5568;
          font-size: 0.9rem;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .main-content {
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }

        .sidebar {
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          height: fit-content;
        }

        .card-header {
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .card-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2d3748;
        }

        .card-content {
          padding: 1.5rem;
        }

        .recent-bookings {
          list-style: none;
        }

        .booking-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .booking-item:last-child {
          border-bottom: none;
        }

        .booking-route {
          font-weight: 600;
          color: #2d3748;
        }

        .booking-date {
          color: #4a5568;
          font-size: 0.9rem;
        }

        .booking-status {
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .status-confirmed {
          background: #c6f6d5;
          color: #22543d;
        }

        .status-pending {
          background: #fef5e7;
          color: #744210;
        }

        .quick-actions {
          display: grid;
          gap: 1rem;
        }

        .action-btn {
          width: 100%;
          background: #2b6cb0;
          color: white;
          padding: 0.75rem;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
        }

        .action-btn:hover {
          background: #1a365d;
          transform: translateY(-1px);
        }

        .action-btn.secondary {
          background: #e2e8f0;
          color: #2d3748;
        }

        .action-btn.secondary:hover {
          background: #cbd5e0;
        }

        .empty-state {
          text-align: center;
          color: #4a5568;
          padding: 2rem;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        @media (max-width: 768px) {
          .dashboard-container {
            padding: 1rem;
          }
          
          .header-content {
            padding: 0 1rem;
          }
          
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .user-info {
            flex-direction: column;
            align-items: flex-end;
            gap: 0.5rem;
          }
        }
      `}</style>

      {/* Dashboard Content */}
      <div className="dashboard-container" style={{ paddingTop: '6rem' }}>
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Manage your flights and bookings</p>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><i className="fas fa-plane"></i></div>
            <div className="stat-number">0</div>
            <div className="stat-label">Total Bookings</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><i className="fas fa-calendar-alt"></i></div>
            <div className="stat-number">0</div>
            <div className="stat-label">Upcoming Flights</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><i className="fas fa-globe-americas"></i></div>
            <div className="stat-number">0</div>
            <div className="stat-label">Countries Visited</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><i className="fas fa-dollar-sign"></i></div>
            <div className="stat-number">$0</div>
            <div className="stat-label">Total Saved</div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="dashboard-grid">
          {/* Recent Bookings */}
          <div className="main-content">
            <div className="card-header">
              <h2 className="card-title">Recent Bookings</h2>
            </div>
            <div className="card-content">
              <div className="empty-state">
                <div className="empty-icon"><i className="fas fa-clipboard-list"></i></div>
                <p>No bookings yet</p>
                <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>
                  Start by searching for flights on our homepage
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="sidebar">
            <div className="card-header">
              <h2 className="card-title">Quick Actions</h2>
            </div>
            <div className="card-content">
              <div className="quick-actions">
                <button className="action-btn" onClick={() => window.location.href = '/'}>
                  <i className="fas fa-search"></i> Search Flights
                </button>
                <button className="action-btn" onClick={() => window.location.href = '/multi-city'}>
                  <i className="fas fa-route"></i> Multi-City Search
                </button>
                <button className="action-btn secondary" onClick={() => window.location.href = '/price-comparison'}>
                  <i className="fas fa-chart-line"></i> Price Comparison
                </button>
                <button className="action-btn secondary" onClick={() => window.location.href = '/bookings'}>
                  <i className="fas fa-list"></i> My Bookings
                </button>
                <button className="action-btn secondary">
                  <i className="fas fa-user-edit"></i> Edit Profile
                </button>
                <button className="action-btn secondary">
                  <i className="fas fa-credit-card"></i> Payment Methods
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="main-content">
          <div className="card-header">
            <h2 className="card-title">Recent Activity</h2>
          </div>
          <div className="card-content">
            <div className="empty-state">
              <div className="empty-icon"><i className="fas fa-clock"></i></div>
              <p>No recent activity</p>
              <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>
                Your booking history and activities will appear here
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;