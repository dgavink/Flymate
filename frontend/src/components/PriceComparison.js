import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLoading } from '../context/LoadingContext';
import AirportDropdown from './AirportDropdown';
import axios from 'axios';

const PriceComparison = () => {
  const { user } = useAuth();
  const { navigateWithLoading } = useLoading();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengerCount, setPassengerCount] = useState(1);
  const [cabinClass, setCabinClass] = useState('ECONOMY');
  const [tripType, setTripType] = useState('ONE_WAY');
  const [searchResults, setSearchResults] = useState(null);
  const [priceAlerts, setPriceAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alertLoading, setAlertLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [targetPrice, setTargetPrice] = useState('');
  const [headerBg, setHeaderBg] = useState(false);

  useEffect(() => {
    if (user) {
      fetchPriceAlerts();
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderBg(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchPriceAlerts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/price-alerts/my-alerts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setPriceAlerts(response.data.alerts);
      }
    } catch (error) {
      console.error('Error fetching price alerts:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSearchResults(null);

    try {
      if (!origin || !destination || !departureDate) {
        throw new Error('Please fill in all required fields');
      }

      const segments = [{
        origin: origin,
        destination: destination,
        departureDate: departureDate,
        segmentOrder: 1
      }];

      if (tripType === 'ROUND_TRIP' && returnDate) {
        segments.push({
          origin: destination,
          destination: origin,
          departureDate: returnDate,
          segmentOrder: 2
        });
      }

      const searchRequest = {
        segments: segments,
        passengerCount: passengerCount,
        cabinClass: cabinClass,
        flexibleDates: true,
        flexibilityDays: 3,
        includeNearbyAirports: true,
        nearbyAirportRadius: 50
      };

      const response = await axios.post('/api/multi-city/search', searchRequest);
      
      if (response.data.success) {
        setSearchResults(response.data.data);
      } else {
        setError(response.data.message || 'Search failed');
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const createPriceAlert = async (e) => {
    e.preventDefault();
    setAlertLoading(true);

    try {
      if (!user) {
        throw new Error('Please login to create price alerts');
      }

      const token = localStorage.getItem('token');
      const response = await axios.post('/api/price-alerts/create', {
        origin: origin,
        destination: destination,
        departureDate: departureDate,
        targetPrice: parseFloat(targetPrice),
        tripType: tripType
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setShowCreateAlert(false);
        setTargetPrice('');
        fetchPriceAlerts();
        alert('Price alert created successfully!');
      } else {
        setError(response.data.message || 'Failed to create price alert');
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message || 'Failed to create price alert');
    } finally {
      setAlertLoading(false);
    }
  };

  const deactivateAlert = async (alertId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/price-alerts/${alertId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPriceAlerts();
    } catch (error) {
      console.error('Error deactivating alert:', error);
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
          background: linear-gradient(135deg, rgba(26, 54, 93, 0.8) 0%, rgba(44, 82, 130, 0.7) 30%, rgba(43, 108, 176, 0.6) 70%, rgba(49, 130, 206, 0.8) 100%),
                      url('/images/landingbg.jpg') center center/cover no-repeat;
          min-height: 100vh;
          background-attachment: fixed;
        }

        /* Header Styling - Landing Page Style with Current Content */
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: ${headerBg ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
          backdrop-filter: blur(10px);
          z-index: 1000;
          padding: 1rem 0;
          transition: all 0.3s ease;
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
        }

        .brand-text {
          font-size: 1.5rem;
          font-weight: 700;
          color: ${headerBg ? '#2b6cb0' : 'white'};
          cursor: pointer;
          transition: color 0.3s ease;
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

        /* Hero Section */
        .hero-section {
          min-height: 50vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
          position: relative;
          margin-top: 0;
          padding-top: 100px;
        }

       

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          padding: 0 2rem;
          animation: fadeInUp 1s ease 0.3s both;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.1;
        }

        .hero-subtitle {
          font-size: 1.2rem;
          opacity: 0.95;
          font-weight: 300;
          margin-bottom: 2rem;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .main-container {
          max-width: 1200px;
          margin: -80px auto 0;
          padding: 0 2rem;
          position: relative;
          z-index: 10;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        /* Search Section */
        .search-section {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.3);
          margin-bottom: 2rem;
          backdrop-filter: blur(15px);
          position: relative;
          overflow: hidden;
        }

        .search-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #2b6cb0, #3182ce, #4299e1);
        }

        .section-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .section-title i {
          color: #2b6cb0;
          font-size: 1.2rem;
        }

        .trip-type-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          background: #f7fafc;
          padding: 0.5rem;
          border-radius: 8px;
          width: fit-content;
        }

        .tab {
          padding: 0.75rem 1.5rem;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          color: #4a5568;
          font-family: "Lexend", sans-serif;
        }

        .tab.active {
          background: #2b6cb0;
          color: white;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(43, 108, 176, 0.3);
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .field-group {
          display: flex;
          flex-direction: column;
        }

        .field-label {
          font-weight: 600;
          color: #1a202c;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
        }

        .field-input {
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
          background: white;
        }

        .field-input:focus {
          outline: none;
          border-color: #2b6cb0;
          box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.15);
          transform: translateY(-1px);
        }

        .button-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .search-btn {
          background: linear-gradient(135deg, #2b6cb0 0%, #3182ce 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          box-shadow: 0 4px 15px rgba(43, 108, 176, 0.3);
        }

        .search-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(43, 108, 176, 0.4);
        }

        .search-btn:disabled {
          background: #a0aec0;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .alert-btn {
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          box-shadow: 0 4px 15px rgba(72, 187, 120, 0.3);
        }

        .alert-btn:hover {
          background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(72, 187, 120, 0.4);
        }

        .results-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        /* Results Section */
        .results-section {
          background: white;
          padding: 3rem;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          position: relative;
        }

        .results-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: #2b6cb0;
          border-radius: 0 0 4px 4px;
        }

        .price-analysis {
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          padding: 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          border-left: 4px solid #2b6cb0;
        }

        .analysis-title {
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 1.5rem;
          font-size: 1.2rem;
        }

        .price-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .stat {
          text-align: center;
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .stat-label {
          font-size: 0.85rem;
          color: #4a5568;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .stat-value {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2b6cb0;
        }

        .recommendation {
          background: linear-gradient(135deg, #c6f6d5 0%, #9ae6b4 100%);
          color: #22543d;
          padding: 1.25rem;
          border-radius: 8px;
          font-size: 0.95rem;
          border-left: 4px solid #48bb78;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .flight-card {
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 2rem;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
          background: white;
          position: relative;
          overflow: hidden;
        }

        .flight-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #2b6cb0 0%, #3182ce 100%);
        }

        .flight-card:hover {
          border-color: #2b6cb0;
          box-shadow: 0 10px 30px rgba(43, 108, 176, 0.15);
          transform: translateY(-2px);
        }

        .flight-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .airline-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .airline-info strong {
          font-size: 1.1rem;
          color: #1a202c;
        }

        .price {
          font-size: 2rem;
          font-weight: 700;
          color: #2b6cb0;
        }

        .flight-details {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          font-size: 0.95rem;
          color: #4a5568;
        }

        .flight-details div {
          padding: 0.5rem 0;
        }

        .flight-details strong {
          color: #1a202c;
          margin-right: 0.5rem;
        }

        /* Alert Section */
        .alert-section {
          background: white;
          padding: 3rem;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          position: relative;
          height: fit-content;
        }

        .alert-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: #48bb78;
          border-radius: 0 0 4px 4px;
        }

        .alert-card {
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
          background: white;
          position: relative;
          overflow: hidden;
        }

        .alert-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #48bb78 0%, #38a169 100%);
        }

        .alert-card:hover {
          border-color: #48bb78;
          box-shadow: 0 8px 25px rgba(72, 187, 120, 0.15);
          transform: translateY(-1px);
        }

        .alert-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .alert-route {
          font-weight: 700;
          color: #1a202c;
          font-size: 1.1rem;
        }

        .alert-status {
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-monitoring {
          background: linear-gradient(135deg, #bee3f8 0%, #90cdf4 100%);
          color: #1a365d;
        }

        .status-target-met {
          background: linear-gradient(135deg, #c6f6d5 0%, #9ae6b4 100%);
          color: #22543d;
        }

        .alert-details {
          font-size: 0.9rem;
          color: #4a5568;
          line-height: 1.6;
        }

        .alert-details > div {
          margin-bottom: 0.5rem;
        }

        .delete-btn {
          background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-size: 0.8rem;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          margin-top: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .delete-btn:hover {
          background: linear-gradient(135deg, #c53030 0%, #9b2c2c 100%);
          transform: translateY(-1px);
        }

        .error-message {
          background: linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%);
          color: #c53030;
          padding: 1.25rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          border-left: 4px solid #e53e3e;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .no-alerts {
          text-align: center;
          color: #4a5568;
          padding: 3rem 2rem;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          border-radius: 12px;
          border: 2px dashed #cbd5e0;
        }

        .no-alerts i {
          font-size: 3rem;
          color: #cbd5e0;
          margin-bottom: 1rem;
          display: block;
        }

        .no-alerts h3 {
          font-size: 1.2rem;
          font-weight: 600;
          color: #1a202c;
          margin-bottom: 0.5rem;
        }

        /* Modal */
        .modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(26, 54, 93, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(5px);
        }

        .modal-content {
          background: white;
          padding: 3rem;
          border-radius: 15px;
          max-width: 500px;
          width: 90%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          position: relative;
        }

        .modal-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: #2b6cb0;
          border-radius: 0 0 4px 4px;
        }

        .modal-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .modal-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
        }

        .btn-secondary {
          background: #e2e8f0;
          color: #1a202c;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          background: #cbd5e0;
          transform: translateY(-1px);
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          color: currentColor;
          animation: fly 1.5s ease-in-out infinite;
        }

        @keyframes fly {
          0% { transform: translateX(-10px) rotate(0deg); opacity: 0.7; }
          50% { transform: translateX(10px) rotate(10deg); opacity: 1; }
          100% { transform: translateX(-10px) rotate(0deg); opacity: 0.7; }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .nav-links {
            gap: 1rem;
          }
          
          .nav-link {
            font-size: 0.8rem;
            padding: 0.4rem 0.8rem;
          }

          .results-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .price-stats {
            grid-template-columns: repeat(2, 1fr);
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

          .main-container {
            padding: 1rem;
            margin: -60px auto 0;
          }
          
          .hero-title {
            font-size: 2.2rem;
          }
          
          .hero-subtitle {
            font-size: 1rem;
          }
          
          .search-section,
          .results-section,
          .alert-section {
            padding: 1.5rem;
          }
          
          .form-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          
          .price-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          
          .flight-details {
            grid-template-columns: 1fr;
          }
          
          .button-row {
            flex-direction: column;
            gap: 1rem;
          }
          
          .search-btn,
          .alert-btn {
            width: 100%;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .nav {
            max-width: 1000px;
            padding: 0 20px;
          }

          .hero-content {
            padding: 0 1rem;
          }
          
          .hero-title {
            font-size: 1.8rem;
          }
          
          .search-section,
          .results-section,
          .alert-section {
            padding: 1rem;
            margin: 0 0.5rem 2rem;
          }
          
          .trip-type-tabs {
            width: 100%;
            flex-direction: column;
            gap: 0.5rem;
          }
          
          .tab {
            text-align: center;
          }
          
          .price-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Header with Landing Page Style */}
      <header className="header">
        <nav className="nav">
          <div className="nav-left">
            <div className="logo">
              <img src="/images/logo2.png" alt="Flymate Logo" />
            </div>
            <ul className="nav-links">
              <li className="nav-link" onClick={() => navigateWithLoading('/')}>
                Search Flights
              </li>
              <li className="nav-link" onClick={() => navigateWithLoading('/multi-city')}>
                Multi-City Search
              </li>
              <li className="nav-link active">
                Price Comparison
              </li>
              <li className="nav-link" onClick={() => navigateWithLoading('/bookings')}>
                My Bookings
              </li>
              <li className="nav-link" onClick={() => navigateWithLoading('/dashboard')}>
                Dashboard
              </li>
            </ul>
          </div>
          <div className="nav-right">
            <span className="user-info">Welcome, User</span>
            <button className="logout-btn" onClick={() => window.location.href = '/logout'}>Logout</button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Price Comparison & Alerts</h1>
          <p className="hero-subtitle">
            Compare prices across airlines and get notified when prices drop. 
            Find the best deals for your next journey with our intelligent price tracking system.
          </p>
        </div>
      </section>

      <div className="main-container">
        <div className="search-section">
          <h2 className="section-title">
            <i className="fas fa-search"></i>
            Flight Search & Price Discovery
          </h2>

          <div className="trip-type-tabs">
            <button
              className={`tab ${tripType === 'ONE_WAY' ? 'active' : ''}`}
              onClick={() => setTripType('ONE_WAY')}
            >
              One Way
            </button>
            <button
              className={`tab ${tripType === 'ROUND_TRIP' ? 'active' : ''}`}
              onClick={() => setTripType('ROUND_TRIP')}
            >
              Round Trip
            </button>
          </div>

          <form onSubmit={handleSearch}>
            <div className="form-grid">
              <div className="field-group">
                <label className="field-label">From</label>
                <AirportDropdown
                  value={origin}
                  onChange={(code) => setOrigin(code)}
                  placeholder="Select departure airport..."
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label">To</label>
                <AirportDropdown
                  value={destination}
                  onChange={(code) => setDestination(code)}
                  placeholder="Select destination airport..."
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label">Departure</label>
                <input
                  type="date"
                  className="field-input"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                />
              </div>

              {tripType === 'ROUND_TRIP' && (
                <div className="field-group">
                  <label className="field-label">Return</label>
                  <input
                    type="date"
                    className="field-input"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                  />
                </div>
              )}

              <div className="field-group">
                <label className="field-label">Passengers</label>
                <select
                  className="field-input"
                  value={passengerCount}
                  onChange={(e) => setPassengerCount(parseInt(e.target.value))}
                >
                  {[1,2,3,4,5,6].map(num => (
                    <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label className="field-label">Class</label>
                <select
                  className="field-input"
                  value={cabinClass}
                  onChange={(e) => setCabinClass(e.target.value)}
                >
                  <option value="ECONOMY">Economy</option>
                  <option value="PREMIUM_ECONOMY">Premium Economy</option>
                  <option value="BUSINESS">Business</option>
                  <option value="FIRST">First Class</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="error-message">
                <i className="fas fa-exclamation-circle"></i> 
                <span>{error}</span>
              </div>
            )}

            <div className="button-row">
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? <i className="fas fa-plane loading-spinner"></i> : <i className="fas fa-search"></i>}
                {loading ? 'Searching...' : 'Search & Compare'}
              </button>

              {user && (
                <button
                  type="button"
                  className="alert-btn"
                  onClick={() => setShowCreateAlert(true)}
                >
                  <i className="fas fa-bell"></i>
                  Create Price Alert
                </button>
              )}
            </div>
          </form>
        </div>

        {searchResults && (
          <div className="results-grid">
            <div className="results-section">
              <h2 className="section-title">
                <i className="fas fa-plane"></i>
                Flight Options ({searchResults.flightOptions?.length || 0})
              </h2>

              {searchResults.priceAnalysis && (
                <div className="price-analysis">
                  <h3 className="analysis-title">Price Analysis Dashboard</h3>
                  <div className="price-stats">
                    <div className="stat">
                      <div className="stat-label">Lowest</div>
                      <div className="stat-value">${searchResults.priceAnalysis.lowestPrice?.toFixed(2)}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-label">Average</div>
                      <div className="stat-value">${searchResults.priceAnalysis.averagePrice?.toFixed(2)}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-label">Highest</div>
                      <div className="stat-value">${searchResults.priceAnalysis.highestPrice?.toFixed(2)}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-label">Savings</div>
                      <div className="stat-value">${searchResults.priceAnalysis.savingsFromAverage?.toFixed(2)}</div>
                    </div>
                  </div>
                  {searchResults.priceAnalysis.recommendation && (
                    <div className="recommendation">
                      <i className="fas fa-lightbulb"></i> 
                      <span>{searchResults.priceAnalysis.recommendation}</span>
                    </div>
                  )}
                </div>
              )}

              {searchResults.flightOptions?.map((flight, index) => (
                <div key={index} className="flight-card">
                  <div className="flight-header">
                    <div className="airline-info">
                      <strong>{flight.airline}</strong>
                      <span>{flight.flightNumber}</span>
                    </div>
                    <div className="price">${flight.price?.toFixed(2)}</div>
                  </div>
                  <div className="flight-details">
                    <div>
                      <strong>Route:</strong> {flight.origin} → {flight.destination}
                    </div>
                    <div>
                      <strong>Duration:</strong> {Math.floor(flight.duration / 60)}h {flight.duration % 60}m
                    </div>
                    <div>
                      <strong>Departure:</strong> {new Date(flight.departureTime).toLocaleString()}
                    </div>
                    <div>
                      <strong>Arrival:</strong> {new Date(flight.arrivalTime).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="alert-section">
              <h2 className="section-title">
                <i className="fas fa-bell"></i>
                My Price Alerts ({priceAlerts.length})
              </h2>

              {priceAlerts.length === 0 ? (
                <div className="no-alerts">
                  <i className="fas fa-bell-slash"></i>
                  <h3>No price alerts yet</h3>
                  <p>Create one to get notified when prices drop!</p>
                </div>
              ) : (
                priceAlerts.map((alert) => (
                  <div key={alert.id} className="alert-card">
                    <div className="alert-header">
                      <div className="alert-route">
                        {alert.origin} → {alert.destination}
                      </div>
                      <div className={`alert-status status-${alert.status.toLowerCase().replace('_', '-')}`}>
                        {alert.status.replace('_', ' ')}
                      </div>
                    </div>
                    <div className="alert-details">
                      <div><strong>Target:</strong> ${alert.targetPrice} | <strong>Current:</strong> ${alert.currentPrice || 'Checking...'}</div>
                      <div><strong>Date:</strong> {alert.departureDate}</div>
                      <button
                        onClick={() => deactivateAlert(alert.id)}
                        className="delete-btn"
                      >
                        <i className="fas fa-trash"></i> Delete Alert
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {showCreateAlert && (
          <div className="modal" onClick={() => setShowCreateAlert(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3 className="modal-title">Create Price Alert</h3>
              <form onSubmit={createPriceAlert}>
                <div className="field-group">
                  <label className="field-label">Target Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="field-input"
                    placeholder="Enter your target price"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    required
                  />
                </div>
                <p style={{fontSize: '0.9rem', color: '#4a5568', margin: '1.5rem 0', textAlign: 'center', lineHeight: '1.6'}}>
                  You'll receive notifications when prices for <strong>{origin} → {destination}</strong> on <strong>{departureDate}</strong> drop to or below your target price.
                </p>
                <div className="modal-buttons">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setShowCreateAlert(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="search-btn"
                    disabled={alertLoading}
                  >
                    {alertLoading ? <i className="fas fa-plane loading-spinner"></i> : <i className="fas fa-bell"></i>}
                    Create Alert
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceComparison;