import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLoading } from '../context/LoadingContext';
import { bookingAPI } from '../services/api';
import AirportDropdown from './AirportDropdown';
import BookingWithPayment from './BookingWithPayment';

const BookingManagement = () => {
  const { user } = useAuth();
  const { navigateWithLoading } = useLoading();
  const [activeTab, setActiveTab] = useState('new-booking');
  const [headerBg, setHeaderBg] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  // New Booking State
  const [flightSearch, setFlightSearch] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    tripType: 'ONE_WAY',
    passengerCount: 1,
    cabinClass: 'ECONOMY'
  });
  const [searchResults, setSearchResults] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  
  // Passenger Details State
  const [passengers, setPassengers] = useState([{
    id: 1,
    title: 'Mr',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    passport: '',
    nationality: ''
  }]);

  // Booking Management State
  const [searchType, setSearchType] = useState('reference');
  const [searchValue, setSearchValue] = useState('');
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderBg(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Update passengers array when passenger count changes
    const newPassengers = Array.from({ length: flightSearch.passengerCount }, (_, index) => 
      passengers[index] || {
        id: index + 1,
        title: 'Mr',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        passport: '',
        nationality: ''
      }
    );
    setPassengers(newPassengers);
  }, [flightSearch.passengerCount]);

  const handleFlightSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSearchResults([]);

    try {
      // Simulate flight search API call
      setTimeout(() => {
        const mockFlights = [
          {
            id: 1,
            flightNumber: 'UL123',
            airline: 'SriLankan Airlines',
            origin: flightSearch.origin,
            destination: flightSearch.destination,
            departureTime: `${flightSearch.departureDate}T08:00:00Z`,
            arrivalTime: `${flightSearch.departureDate}T14:30:00Z`,
            duration: 390,
            price: 450.00,
            cabinClass: flightSearch.cabinClass,
            seatsAvailable: 25
          },
          {
            id: 2,
            flightNumber: 'EK456',
            airline: 'Emirates',
            origin: flightSearch.origin,
            destination: flightSearch.destination,
            departureTime: `${flightSearch.departureDate}T15:30:00Z`,
            arrivalTime: `${flightSearch.departureDate}T22:00:00Z`,
            duration: 390,
            price: 650.00,
            cabinClass: flightSearch.cabinClass,
            seatsAvailable: 12
          },
          {
            id: 3,
            flightNumber: 'QR789',
            airline: 'Qatar Airways',
            origin: flightSearch.origin,
            destination: flightSearch.destination,
            departureTime: `${flightSearch.departureDate}T22:45:00Z`,
            arrivalTime: `${flightSearch.departureDate}T05:15:00Z`,
            duration: 390,
            price: 580.00,
            cabinClass: flightSearch.cabinClass,
            seatsAvailable: 8
          }
        ];
        setSearchResults(mockFlights);
        setLoading(false);
      }, 2000);
    } catch (error) {
      setError('Error searching flights. Please try again.');
      setLoading(false);
    }
  };

  const handleFlightSelection = (flight) => {
    setSelectedFlight(flight);
    setActiveTab('passenger-details');
  };

  const updatePassenger = (index, field, value) => {
    const updatedPassengers = passengers.map((passenger, i) => 
      i === index ? { ...passenger, [field]: value } : passenger
    );
    setPassengers(updatedPassengers);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      // Validate passenger details
      const incompletePassenger = passengers.find(p => 
        !p.firstName || !p.lastName || !p.email || !p.phone || !p.passport
      );
      
      if (incompletePassenger) {
        throw new Error('Please fill in all required passenger details');
      }

      setShowPayment(true);
      setLoading(false);

    } catch (error) {
      setError(error.message || 'Booking failed. Please try again.');
      setLoading(false);
    }
  };

  const handlePaymentBack = () => {
    setShowPayment(false);
  };

  const handleNewBooking = () => {
    setShowPayment(false);
    setSelectedFlight(null);
    setActiveTab('new-booking');
    setPassengers([{
      id: 1,
      title: 'Mr',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      passport: '',
      nationality: ''
    }]);
  };

  const handleBookingSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    setBookings([]);

    try {
      let response;
      if (searchType === 'reference') {
        response = await bookingAPI.getBookingByReference(searchValue);
        setBookings([response.data]);
      } else {
        response = await bookingAPI.getBookingsByEmail(searchValue);
        setBookings(response.data);
      }
      
      if (bookings.length === 0 && response.data.length === 0) {
        setMessage('No bookings found.');
      }
    } catch (error) {
      setError('Error searching bookings. Please check your input and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingReference) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    setLoading(true);
    try {
      await bookingAPI.cancelBooking(bookingReference);
      setMessage('Booking cancelled successfully.');
      
      setBookings(prevBookings =>
        prevBookings.map(booking =>
          booking.bookingReference === bookingReference
            ? { ...booking, status: 'CANCELLED' }
            : booking
        )
      );
    } catch (error) {
      setError('Error cancelling booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateTimeString) => {
    return new Date(dateTimeString).toLocaleString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return '#4caf50';
      case 'CANCELLED':
        return '#f44336';
      case 'PENDING':
        return '#ff9800';
      default:
        return '#666';
    }
  };

  if (showPayment && selectedFlight) {
    return (
      <BookingWithPayment
        selectedFlight={selectedFlight}
        passengerData={passengers[0]}
        onBack={handlePaymentBack}
        onNewBooking={handleNewBooking}
      />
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
          background: linear-gradient(135deg, rgba(26, 54, 93, 0.8) 0%, rgba(44, 82, 130, 0.7) 30%, rgba(43, 108, 176, 0.6) 70%, rgba(49, 130, 206, 0.8) 100%),
                      url('/images/bookbg.jpg') center center/cover no-repeat;
          min-height: 100vh;
          background-attachment: fixed;
        }

        /* Header Styling */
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

        .nav-links {
          display: flex;
          list-style: none;
          gap: 1.5rem;
          margin: 0;
          flex-wrap: nowrap;
        }

        .nav-link {
         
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

        .hero-section::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 30%;
        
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

        /* Tab Navigation */
        .tab-navigation {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          background: rgba(255, 255, 255, 0.1);
          padding: 0.5rem;
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .tab-btn {
          flex: 1;
          padding: 1rem 2rem;
          border: none;
          background: transparent;
          color: rgba(255, 255, 255, 0.8);
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          font-size: 0.95rem;
          font-family: "Lexend", sans-serif;
        }

        .tab-btn.active {
          background: white;
          color: #2b6cb0;
          font-weight: 600;
          transform: translateY(-1px);
          box-shadow: 0 4px 15px rgba(255, 255, 255, 0.2);
        }

        .tab-btn:hover:not(.active) {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        /* Form Sections */
        .form-section {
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

        .form-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .section-title i {
          color: #2b6cb0;
          font-size: 1.3rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .form-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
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

        /* Flight Results */
        .flight-results {
          margin-top: 2rem;
        }

        .flight-card {
          border: 2px solid #e2e8f0;
          border-radius: 16px;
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
          height: 3px;
          background: linear-gradient(90deg, #2b6cb0, #3182ce);
        }

        .flight-card:hover {
          border-color: #2b6cb0;
          box-shadow: 0 15px 40px rgba(43, 108, 176, 0.15);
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
          font-size: 1.2rem;
          color: #1a202c;
        }

        .price {
          font-size: 2rem;
          font-weight: 700;
          color: #2b6cb0;
        }

        .flight-details {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          font-size: 0.95rem;
          color: #4a5568;
          margin-bottom: 1.5rem;
        }

        .flight-details div {
          padding: 0.5rem 0;
        }

        .flight-details strong {
          color: #1a202c;
          margin-right: 0.5rem;
        }

        /* Passenger Cards */
        .passenger-card {
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .passenger-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #48bb78, #38a169);
        }

        .passenger-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .passenger-number {
          background: linear-gradient(135deg, #48bb78, #38a169);
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1rem;
        }

        /* Booking Summary */
        .booking-summary {
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          padding: 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          border-left: 4px solid #2b6cb0;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .summary-item:last-child {
          border-bottom: none;
          font-weight: 700;
          font-size: 1.1rem;
          color: #2b6cb0;
        }

        /* Buttons */
        .btn-primary {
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
          font-size: 0.95rem;
          font-family: "Lexend", sans-serif;
        }

        .btn-primary:hover:not(:disabled) {
          background: linear-gradient(135deg, #1a365d, #2c5282);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(43, 108, 176, 0.3);
        }

        .btn-primary:disabled {
          background: #a0aec0;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .btn-secondary {
          background: linear-gradient(135deg, #48bb78, #38a169);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
        }

        .btn-secondary:hover {
          background: linear-gradient(135deg, #38a169, #2f855a);
          transform: translateY(-1px);
        }

        .btn-danger {
          background: linear-gradient(135deg, #e53e3e, #c53030);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
        }

        .btn-danger:hover {
          background: linear-gradient(135deg, #c53030, #9b2c2c);
          transform: translateY(-1px);
        }

        .btn-full {
          width: 100%;
          justify-content: center;
        }

        /* Messages */
        .error-message {
          background: linear-gradient(135deg, #fed7d7, #feb2b2);
          color: #c53030;
          padding: 1.25rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
          border-left: 4px solid #e53e3e;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 500;
        }

        .success-message {
          background: linear-gradient(135deg, #c6f6d5, #9ae6b4);
          color: #22543d;
          padding: 1.25rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
          border-left: 4px solid #48bb78;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 500;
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

        .hidden {
          display: none;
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

          .form-grid,
          .form-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .flight-details {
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
          
          .user-info {
            display: none;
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
          
          .form-section {
            padding: 1.5rem;
          }
          
          .form-grid,
          .form-grid-2,
          .form-grid-4 {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .flight-details {
            grid-template-columns: 1fr;
          }

          .tab-navigation {
            flex-direction: column;
            gap: 0.5rem;
          }

          .tab-btn {
            padding: 0.75rem 1rem;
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
          
          .form-section {
            padding: 1rem;
            margin: 0 0.5rem 2rem;
          }

          .flight-card,
          .passenger-card {
            padding: 1.5rem;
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
              <li className="nav-link" onClick={() => navigateWithLoading('/price-comparison')}>
                Price Comparison
              </li>
              <li className="nav-link active">
                My Bookings
              </li>
              <li className="nav-link" onClick={() => navigateWithLoading('/dashboard')}>
                Dashboard
              </li>
            </ul>
          </div>
          <div className="nav-right">
            <span className="user-info">Welcome, {user?.email || 'User'}</span>
            <button className="logout-btn" onClick={() => window.location.href = '/logout'}>Logout</button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Book your Flight</h1>
        </div>
      </section>

      <div className="main-container">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'new-booking' ? 'active' : ''}`}
            onClick={() => setActiveTab('new-booking')}
          >
            <i className="fas fa-plane"></i> New Booking
          </button>
          <button 
            className={`tab-btn ${activeTab === 'passenger-details' ? 'active' : ''}`}
            onClick={() => setActiveTab('passenger-details')}
            disabled={!selectedFlight}
          >
            <i className="fas fa-users"></i> Passenger Details
          </button>
          <button 
            className={`tab-btn ${activeTab === 'manage-bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage-bookings')}
          >
            <i className="fas fa-list"></i> Manage Bookings
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}
        {message && (
          <div className="success-message">
            <i className="fas fa-check-circle"></i>
            {message}
          </div>
        )}

        {/* New Booking Tab */}
        <div className={`${activeTab !== 'new-booking' ? 'hidden' : ''}`}>
          <div className="form-section">
            <h2 className="section-title">
              <i className="fas fa-search"></i>
              Search Flights
            </h2>

            <div className="trip-type-tabs">
              <button
                className={`tab ${flightSearch.tripType === 'ONE_WAY' ? 'active' : ''}`}
                onClick={() => setFlightSearch({...flightSearch, tripType: 'ONE_WAY'})}
              >
                One Way
              </button>
              <button
                className={`tab ${flightSearch.tripType === 'ROUND_TRIP' ? 'active' : ''}`}
                onClick={() => setFlightSearch({...flightSearch, tripType: 'ROUND_TRIP'})}
              >
                Transit
              </button>
            </div>

            <form onSubmit={handleFlightSearch}>
              <div className="form-grid">
                <div className="field-group">
                  <label className="field-label">From</label>
                  <AirportDropdown
                    value={flightSearch.origin}
                    onChange={(code) => setFlightSearch({...flightSearch, origin: code})}
                    placeholder="Select departure airport..."
                    required
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">To</label>
                  <AirportDropdown
                    value={flightSearch.destination}
                    onChange={(code) => setFlightSearch({...flightSearch, destination: code})}
                    placeholder="Select destination airport..."
                    required
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Departure</label>
                  <input
                    type="date"
                    className="field-input"
                    value={flightSearch.departureDate}
                    onChange={(e) => setFlightSearch({...flightSearch, departureDate: e.target.value})}
                    required
                  />
                </div>

                {flightSearch.tripType === 'ROUND_TRIP' && (
                  <div className="field-group">
                    <label className="field-label">Return</label>
                    <input
                      type="date"
                      className="field-input"
                      value={flightSearch.returnDate}
                      onChange={(e) => setFlightSearch({...flightSearch, returnDate: e.target.value})}
                    />
                  </div>
                )}

                <div className="field-group">
                  <label className="field-label">Passengers</label>
                  <select
                    className="field-input"
                    value={flightSearch.passengerCount}
                    onChange={(e) => setFlightSearch({...flightSearch, passengerCount: parseInt(e.target.value)})}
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
                    value={flightSearch.cabinClass}
                    onChange={(e) => setFlightSearch({...flightSearch, cabinClass: e.target.value})}
                  >
                    <option value="ECONOMY">Economy</option>
                    <option value="PREMIUM_ECONOMY">Premium Economy</option>
                    <option value="BUSINESS">Business</option>
                    <option value="FIRST">First Class</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary btn-full" disabled={loading}>
                {loading ? <i className="fas fa-plane loading-spinner"></i> : <i className="fas fa-search"></i>}
                {loading ? 'Searching...' : 'Search Flights'}
              </button>
            </form>
          </div>

          {/* Flight Results */}
          {searchResults.length > 0 && (
            <div className="form-section">
              <h2 className="section-title">
                <i className="fas fa-plane-departure"></i>
                Available Flights ({searchResults.length})
              </h2>
              
              <div className="flight-results">
                {searchResults.map((flight) => (
                  <div key={flight.id} className="flight-card">
                    <div className="flight-header">
                      <div className="airline-info">
                        <strong>{flight.airline}</strong>
                        <span>{flight.flightNumber}</span>
                      </div>
                      <div className="price">${flight.price.toFixed(2)}</div>
                    </div>
                    <div className="flight-details">
                      <div>
                        <strong>Route:</strong> {flight.origin} → {flight.destination}
                      </div>
                      <div>
                        <strong>Departure:</strong> {formatDateTime(flight.departureTime)}
                      </div>
                      <div>
                        <strong>Duration:</strong> {Math.floor(flight.duration / 60)}h {flight.duration % 60}m
                      </div>
                      <div>
                        <strong>Class:</strong> {flight.cabinClass}
                      </div>
                      <div>
                        <strong>Seats Available:</strong> {flight.seatsAvailable}
                      </div>
                      <div>
                        <strong>Total Price:</strong> ${(flight.price * flightSearch.passengerCount).toFixed(2)}
                      </div>
                    </div>
                    <button
                      className="btn-secondary"
                      onClick={() => handleFlightSelection(flight)}
                    >
                      <i className="fas fa-check"></i>
                      Select This Flight
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Passenger Details Tab */}
        <div className={`${activeTab !== 'passenger-details' ? 'hidden' : ''}`}>
          {selectedFlight && (
            <>
              <div className="form-section">
                <h2 className="section-title">
                  <i className="fas fa-plane"></i>
                  Selected Flight
                </h2>
                <div className="booking-summary">
                  <div className="summary-item">
                    <span>Flight:</span>
                    <span>{selectedFlight.airline} {selectedFlight.flightNumber}</span>
                  </div>
                  <div className="summary-item">
                    <span>Route:</span>
                    <span>{selectedFlight.origin} → {selectedFlight.destination}</span>
                  </div>
                  <div className="summary-item">
                    <span>Departure:</span>
                    <span>{formatDateTime(selectedFlight.departureTime)}</span>
                  </div>
                  <div className="summary-item">
                    <span>Passengers:</span>
                    <span>{flightSearch.passengerCount}</span>
                  </div>
                  <div className="summary-item">
                    <span>Total Amount:</span>
                    <span>${(selectedFlight.price * flightSearch.passengerCount).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2 className="section-title">
                  <i className="fas fa-users"></i>
                  Passenger Details
                </h2>

                <form onSubmit={handleBookingSubmit}>
                  {passengers.map((passenger, index) => (
                    <div key={passenger.id} className="passenger-card">
                      <div className="passenger-header">
                        <div className="passenger-number">{index + 1}</div>
                        <h3>Passenger {index + 1}</h3>
                      </div>

                      <div className="form-grid-4">
                        <div className="field-group">
                          <label className="field-label">Title</label>
                          <select
                            className="field-input"
                            value={passenger.title}
                            onChange={(e) => updatePassenger(index, 'title', e.target.value)}
                          >
                            <option value="Mr">Mr</option>
                            <option value="Ms">Ms</option>
                            <option value="Mrs">Mrs</option>
                            <option value="Dr">Dr</option>
                          </select>
                        </div>

                        <div className="field-group">
                          <label className="field-label">First Name *</label>
                          <input
                            type="text"
                            className="field-input"
                            value={passenger.firstName}
                            onChange={(e) => updatePassenger(index, 'firstName', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field-group">
                          <label className="field-label">Last Name *</label>
                          <input
                            type="text"
                            className="field-input"
                            value={passenger.lastName}
                            onChange={(e) => updatePassenger(index, 'lastName', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field-group">
                          <label className="field-label">Date of Birth *</label>
                          <input
                            type="date"
                            className="field-input"
                            value={passenger.dateOfBirth}
                            onChange={(e) => updatePassenger(index, 'dateOfBirth', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="form-grid">
                        <div className="field-group">
                          <label className="field-label">Email *</label>
                          <input
                            type="email"
                            className="field-input"
                            value={passenger.email}
                            onChange={(e) => updatePassenger(index, 'email', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field-group">
                          <label className="field-label">Phone *</label>
                          <input
                            type="tel"
                            className="field-input"
                            value={passenger.phone}
                            onChange={(e) => updatePassenger(index, 'phone', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field-group">
                          <label className="field-label">Nationality</label>
                          <input
                            type="text"
                            className="field-input"
                            value={passenger.nationality}
                            onChange={(e) => updatePassenger(index, 'nationality', e.target.value)}
                            placeholder="e.g., Sri Lankan"
                          />
                        </div>
                      </div>

                      <div className="form-grid-2">
                        <div className="field-group">
                          <label className="field-label">Passport Number</label>
                          <input
                            type="text"
                            className="field-input"
                            value={passenger.passport}
                            onChange={(e) => updatePassenger(index, 'passport', e.target.value)}
                            placeholder="For international flights"
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <button type="submit" className="btn-primary btn-full" disabled={loading}>
                    {loading ? <i className="fas fa-plane loading-spinner"></i> : <i className="fas fa-credit-card"></i>}
                    {loading ? 'Processing...' : `Proceed to Payment - $${(selectedFlight.price * flightSearch.passengerCount).toFixed(2)}`}
                  </button>
                </form>
              </div>
            </>
          )}
        </div>

        {/* Manage Bookings Tab */}
        <div className={`${activeTab !== 'manage-bookings' ? 'hidden' : ''}`}>
          <div className="form-section">
            <h2 className="section-title">
              <i className="fas fa-search"></i>
              Find Your Bookings
            </h2>
            
            <form onSubmit={handleBookingSearch}>
              <div className="form-grid">
                <div className="field-group">
                  <label className="field-label">Search By</label>
                  <select
                    className="field-input"
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                  >
                    <option value="reference">Booking Reference</option>
                    <option value="email">Email Address</option>
                  </select>
                </div>

                <div className="field-group">
                  <label className="field-label">
                    {searchType === 'reference' ? 'Booking Reference' : 'Email Address'}
                  </label>
                  <input
                    type={searchType === 'email' ? 'email' : 'text'}
                    className="field-input"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder={
                      searchType === 'reference' 
                        ? 'Enter booking reference (e.g., BK12345678)' 
                        : 'Enter email address'
                    }
                    required
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">&nbsp;</label>
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? <i className="fas fa-plane loading-spinner"></i> : <i className="fas fa-search"></i>}
                    {loading ? 'Searching...' : 'Search Bookings'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {bookings.length > 0 && (
            <div className="form-section">
              <h2 className="section-title">
                <i className="fas fa-list"></i>
                Your Bookings ({bookings.length})
              </h2>
              
              {bookings.map(booking => (
                <div key={booking.id} className="flight-card">
                  <div className="flight-header">
                    <div className="airline-info">
                      <strong>Reference: {booking.bookingReference}</strong>
                      <span style={{ 
                        color: getStatusColor(booking.status), 
                        fontWeight: 'bold',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '15px',
                        background: `${getStatusColor(booking.status)}20`,
                        fontSize: '0.8rem'
                      }}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="price">${booking.totalPrice}</div>
                  </div>
                  
                  <div className="flight-details">
                    <div>
                      <strong>Flight:</strong> {booking.flight.flightNumber} - {booking.flight.airline}
                    </div>
                    <div>
                      <strong>Route:</strong> {booking.flight.origin} → {booking.flight.destination}
                    </div>
                    <div>
                      <strong>Departure:</strong> {formatDateTime(booking.flight.departureTime)}
                    </div>
                    <div>
                      <strong>Passenger:</strong> {booking.passenger.firstName} {booking.passenger.lastName}
                    </div>
                    <div>
                      <strong>Email:</strong> {booking.passenger.email}
                    </div>
                    <div>
                      <strong>Booked:</strong> {formatDateTime(booking.bookingTime)}
                    </div>
                  </div>

                  {booking.status === 'CONFIRMED' && (
                    <div style={{marginTop: '1rem'}}>
                      <button 
                        className="btn-danger"
                        onClick={() => handleCancelBooking(booking.bookingReference)}
                        disabled={loading}
                      >
                        <i className="fas fa-times"></i>
                        Cancel Booking
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingManagement;