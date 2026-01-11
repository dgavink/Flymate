import React, { useState, useEffect } from 'react';
import { useLoading } from '../context/LoadingContext';
import AirportDropdown from './AirportDropdown';

const MultiCitySearch = () => {
  const { navigateWithLoading } = useLoading();
  const [segments, setSegments] = useState([
    { origin: '', destination: '', departureDate: '', segmentOrder: 1 }
  ]);
  const [passengerCount, setPassengerCount] = useState(1);
  const [cabinClass, setCabinClass] = useState('ECONOMY');
  const [flexibleDates, setFlexibleDates] = useState(false);
  const [flexibilityDays, setFlexibilityDays] = useState(3);
  const [includeNearbyAirports, setIncludeNearbyAirports] = useState(false);
  const [nearbyAirportRadius, setNearbyAirportRadius] = useState(50);
  const [maxPrice, setMaxPrice] = useState('');
  const [maxLayoverHours, setMaxLayoverHours] = useState(24);
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [headerBg, setHeaderBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderBg(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addSegment = () => {
    const newSegment = {
      origin: '',
      destination: '',
      departureDate: '',
      segmentOrder: segments.length + 1
    };
    setSegments([...segments, newSegment]);
  };

  const removeSegment = (index) => {
    if (segments.length > 1) {
      const updatedSegments = segments.filter((_, i) => i !== index);
      const reorderedSegments = updatedSegments.map((segment, i) => ({
        ...segment,
        segmentOrder: i + 1
      }));
      setSegments(reorderedSegments);
    }
  };

  const updateSegment = (index, field, value) => {
    const updatedSegments = segments.map((segment, i) => {
      if (i === index) {
        return { ...segment, [field]: value };
      }
      return segment;
    });
    setSegments(updatedSegments);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSearchResults(null);

    try {
      // Validate segments
      for (let segment of segments) {
        if (!segment.origin || !segment.destination || !segment.departureDate) {
          throw new Error('Please fill in all flight segments');
        }
      }

      const searchRequest = {
        segments: segments,
        passengerCount: passengerCount,
        cabinClass: cabinClass,
        flexibleDates: flexibleDates,
        flexibilityDays: flexibilityDays,
        includeNearbyAirports: includeNearbyAirports,
        nearbyAirportRadius: nearbyAirportRadius,
        maxPrice: maxPrice ? parseFloat(maxPrice) : null,
        maxLayoverHours: maxLayoverHours
      };

      // Simulate API call
      setTimeout(() => {
        setSearchResults({ flightOptions: [] });
        setLoading(false);
      }, 2000);
    } catch (error) {
      setError(error.message || 'Search failed');
      setLoading(false);
    }
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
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
          padding-top: 70px;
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

        .search-form {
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

        .search-form::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
      
        }

        .segments-section {
          margin-bottom: 2rem;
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

        .segment-card {
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 1.5rem;
          position: relative;
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }

        .segment-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
         
          
          
        }

        .segment-card:hover {
          border-color: #2b6cb0;
          box-shadow: 0 20px 40px rgba(43, 108, 176, 0.15);
          transform: translateY(-2px);
        }

        .segment-card:hover::before {
          transform: translateX(0);
        }

        .segment-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .segment-number {
          background: linear-gradient(135deg, #2b6cb0, #1a365d);
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1rem;
          box-shadow: 0 4px 12px rgba(43, 108, 176, 0.3);
        }

        .remove-segment-btn {
          background: linear-gradient(135deg, #e53e3e, #c53030);
          color: white;
          border: none;
          padding: 0.6rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .remove-segment-btn:hover {
          background: linear-gradient(135deg, #c53030, #9c2222);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(197, 48, 48, 0.3);
        }

        .segment-fields {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .field-group {
          display: flex;
          flex-direction: column;
        }

        .field-label {
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.6rem;
          font-size: 0.9rem;
        }

        .field-input {
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
          background: white;
        }

        .field-input:focus {
          outline: none;
          border-color: #2b6cb0;
          box-shadow: 0 0 0 4px rgba(43, 108, 176, 0.1);
          background: #fafbfc;
        }

        .add-segment-btn {
          background: linear-gradient(135deg, #2b6cb0, #1a365d);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-top: 1rem;
          font-size: 0.95rem;
        }

        .add-segment-btn:hover {
          background: linear-gradient(135deg, #1a365d, #2c5282);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(43, 108, 176, 0.3);
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .options-section {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          border: 2px solid #f1f5f9;
          transition: all 0.3s ease;
        }

        .options-section:hover {
          border-color: #e2e8f0;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.12);
        }

        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.2rem;
          padding: 0.5rem 0;
        }

        .checkbox {
          width: 20px;
          height: 20px;
          accent-color: #2b6cb0;
          cursor: pointer;
        }

        .search-btn {
          width: 100%;
          background: linear-gradient(135deg, #2b6cb0, #1a365d);
          color: white;
          border: none;
          padding: 1.2rem;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          box-shadow: 0 8px 20px rgba(43, 108, 176, 0.3);
        }

        .search-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #1a365d, #2c5282);
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(43, 108, 176, 0.4);
        }

        .search-btn:disabled {
          background: #a0aec0;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .error-message {
          background: linear-gradient(135deg, #fed7d7, #feb2b2);
          color: #c53030;
          padding: 1rem 1.5rem;
          border-radius: 10px;
          margin-bottom: 1rem;
          border: 1px solid #fbb6ce;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
        }

        .results-section {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.3);
          margin-top: 2rem;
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
          
          .search-form {
            padding: 1.5rem;
          }
          
          .segment-card {
            padding: 1.5rem;
          }
          
          .segment-fields {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          
          .options-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          
          .options-section {
            padding: 1.5rem;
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
          
          .search-form {
            padding: 1rem;
            margin: 0 0.5rem;
          }
          
          .segment-card {
            padding: 1rem;
          }
          
          .add-segment-btn {
            padding: 0.8rem 1.5rem;
            font-size: 0.9rem;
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
              <li className="nav-link active">
                Multi-City Search
              </li>
              <li className="nav-link" onClick={() => navigateWithLoading('/price-comparison')}>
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
          <h1 className="hero-title">Multi-City Flight Search</h1>
          <p className="hero-subtitle">
            Plan complex journeys across multiple cities with our advanced search engine
          </p>
        </div>
      </section>

      <div className="main-container">
        <div className="search-form" id="search">
          <div className="segments-section">
            <h2 className="section-title">
              <i className="fas fa-route"></i>
              Flight Segments
            </h2>
            
            {segments.map((segment, index) => (
              <div key={index} className="segment-card">
                <div className="segment-header">
                  <div className="segment-number">{index + 1}</div>
                  {segments.length > 1 && (
                    <button
                      type="button"
                      className="remove-segment-btn"
                      onClick={() => removeSegment(index)}
                    >
                      <i className="fas fa-times"></i> Remove
                    </button>
                  )}
                </div>
                
                <div className="segment-fields">
                  <div className="field-group">
                    <label className="field-label">From</label>
                    <AirportDropdown
                      value={segment.origin}
                      onChange={(code) => updateSegment(index, 'origin', code)}
                      placeholder="Select departure airport..."
                      required
                    />
                  </div>
                  
                  <div className="field-group">
                    <label className="field-label">To</label>
                    <AirportDropdown
                      value={segment.destination}
                      onChange={(code) => updateSegment(index, 'destination', code)}
                      placeholder="Select destination airport..."
                      required
                    />
                  </div>
                  
                  <div className="field-group">
                    <label className="field-label">Departure Date</label>
                    <input
                      type="date"
                      className="field-input"
                      value={segment.departureDate}
                      onChange={(e) => updateSegment(index, 'departureDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}

            <button type="button" className="add-segment-btn" onClick={addSegment}>
              <i className="fas fa-plus"></i>
              Add Another Segment
            </button>
          </div>

          <div className="options-grid" id="options">
            <div className="options-section">
              <h3 className="section-title">
                <i className="fas fa-users"></i>
                Travel Details
              </h3>
              
              <div className="field-group">
                <label className="field-label">Passengers</label>
                <select
                  className="field-input"
                  value={passengerCount}
                  onChange={(e) => setPassengerCount(parseInt(e.target.value))}
                >
                  {[1,2,3,4,5,6,7,8,9].map(num => (
                    <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              
              <div className="field-group">
                <label className="field-label">Cabin Class</label>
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

              <div className="field-group">
                <label className="field-label">Max Price (Optional)</label>
                <input
                  type="number"
                  className="field-input"
                  placeholder="Maximum total price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="options-section">
              <h3 className="section-title">
                <i className="fas fa-cog"></i>
                Search Options
              </h3>
              
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={flexibleDates}
                  onChange={(e) => setFlexibleDates(e.target.checked)}
                />
                <label className="field-label">Flexible dates (±{flexibilityDays} days)</label>
              </div>
              
              {flexibleDates && (
                <div className="field-group">
                  <label className="field-label">Flexibility Days</label>
                  <select
                    className="field-input"
                    value={flexibilityDays}
                    onChange={(e) => setFlexibilityDays(parseInt(e.target.value))}
                  >
                    <option value={1}>± 1 day</option>
                    <option value={2}>± 2 days</option>
                    <option value={3}>± 3 days</option>
                    <option value={5}>± 5 days</option>
                    <option value={7}>± 7 days</option>
                  </select>
                </div>
              )}
              
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={includeNearbyAirports}
                  onChange={(e) => setIncludeNearbyAirports(e.target.checked)}
                />
                <label className="field-label">Include nearby airports</label>
              </div>

              <div className="field-group">
                <label className="field-label">Max Layover Hours</label>
                <select
                  className="field-input"
                  value={maxLayoverHours}
                  onChange={(e) => setMaxLayoverHours(parseInt(e.target.value))}
                >
                  <option value={6}>6 hours</option>
                  <option value={12}>12 hours</option>
                  <option value={24}>24 hours</option>
                  <option value={48}>48 hours</option>
                </select>
              </div>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <i className="fas fa-exclamation-circle"></i> {error}
            </div>
          )}

          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? <i className="fas fa-plane loading-spinner"></i> : <i className="fas fa-search"></i>}
            {loading ? 'Searching Flights...' : 'Search Multi-City Flights'}
          </button>
        </div>

        {searchResults && (
          <div className="results-section">
            <h2 className="section-title">
              <i className="fas fa-plane"></i>
              Search Results
            </h2>
            <p>Found {searchResults.flightOptions?.length || 0} flight options</p>
            {/* Results will be displayed here - can be expanded */}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiCitySearch;