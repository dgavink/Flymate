import React, { useState, useEffect } from 'react';
import { flightAPI, bookingAPI } from '../services/api';

const FlightSearch = () => {
  const [searchParams, setSearchParams] = useState({
    origin: '',
    destination: '',
    departureDate: ''
  });
  const [flights, setFlights] = useState([]);
  const [origins, setOrigins] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passportNumber: ''
  });
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrigins();
    loadDestinations();
  }, []);

  const loadOrigins = async () => {
    try {
      const response = await flightAPI.getOrigins();
      setOrigins(response.data);
    } catch (error) {
      console.error('Error loading origins:', error);
    }
  };

  const loadDestinations = async () => {
    try {
      const response = await flightAPI.getDestinations();
      setDestinations(response.data);
    } catch (error) {
      console.error('Error loading destinations:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await flightAPI.searchFlights(
        searchParams.origin,
        searchParams.destination,
        searchParams.departureDate
      );
      setFlights(response.data);
    } catch (error) {
      setError('Error searching flights. Please try again.');
      console.error('Error searching flights:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookFlight = (flight) => {
    setSelectedFlight(flight);
    setShowBookingForm(true);
    setBookingConfirmation(null);
    setError('');
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await bookingAPI.createBooking({
        flightId: selectedFlight.id,
        passenger: bookingData
      });
      
      setBookingConfirmation(response.data);
      setShowBookingForm(false);
      setBookingData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        passportNumber: ''
      });
    } catch (error) {
      setError('Error creating booking. Please try again.');
      console.error('Error creating booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateTimeString) => {
    return new Date(dateTimeString).toLocaleString();
  };

  return (
    <div>
      <div className="search-form">
        <h2>Search Flights</h2>
        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group">
              <label>From</label>
              <select
                value={searchParams.origin}
                onChange={(e) => setSearchParams({...searchParams, origin: e.target.value})}
                required
              >
                <option value="">Select Origin</option>
                {origins.map(origin => (
                  <option key={origin} value={origin}>{origin}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>To</label>
              <select
                value={searchParams.destination}
                onChange={(e) => setSearchParams({...searchParams, destination: e.target.value})}
                required
              >
                <option value="">Select Destination</option>
                {destinations.map(destination => (
                  <option key={destination} value={destination}>{destination}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Departure Date</label>
              <input
                type="datetime-local"
                value={searchParams.departureDate}
                onChange={(e) => setSearchParams({...searchParams, departureDate: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Searching...' : 'Search Flights'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {error && <div className="error-message">{error}</div>}

      {bookingConfirmation && (
        <div className="booking-confirmation">
          <h3>Booking Confirmed!</h3>
          <p><strong>Booking Reference:</strong> {bookingConfirmation.bookingReference}</p>
          <p><strong>Flight:</strong> {bookingConfirmation.flight.flightNumber}</p>
          <p><strong>Route:</strong> {bookingConfirmation.flight.origin} → {bookingConfirmation.flight.destination}</p>
          <p><strong>Total Price:</strong> ${bookingConfirmation.totalPrice}</p>
        </div>
      )}

      {loading && <div className="loading">Loading...</div>}

      {flights.length > 0 && (
        <div className="flight-list">
          <h2>Available Flights</h2>
          {flights.map(flight => (
            <div key={flight.id} className="flight-card">
              <div className="flight-info">
                <div className="flight-route">
                  {flight.origin} → {flight.destination}
                </div>
                <div className="flight-details">
                  <strong>{flight.flightNumber}</strong> - {flight.airline}
                </div>
                <div className="flight-details">
                  Departure: {formatDateTime(flight.departureTime)}
                </div>
                <div className="flight-details">
                  Arrival: {formatDateTime(flight.arrivalTime)}
                </div>
                <div className="flight-details">
                  Available Seats: {flight.availableSeats}
                </div>
              </div>
              <div>
                <div className="flight-price">${flight.price}</div>
                <button 
                  className="btn btn-success"
                  onClick={() => handleBookFlight(flight)}
                  disabled={flight.availableSeats === 0}
                >
                  {flight.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showBookingForm && selectedFlight && (
        <div className="booking-form">
          <h3>Book Flight {selectedFlight.flightNumber}</h3>
          <p>{selectedFlight.origin} → {selectedFlight.destination}</p>
          <p>Price: ${selectedFlight.price}</p>
          
          <form onSubmit={handleBookingSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  value={bookingData.firstName}
                  onChange={(e) => setBookingData({...bookingData, firstName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  value={bookingData.lastName}
                  onChange={(e) => setBookingData({...bookingData, lastName: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Passport Number</label>
              <input
                type="text"
                value={bookingData.passportNumber}
                onChange={(e) => setBookingData({...bookingData, passportNumber: e.target.value})}
                required
              />
            </div>
            <div className="form-row">
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Booking...' : 'Confirm Booking'}
              </button>
              <button 
                type="button" 
                className="btn"
                onClick={() => setShowBookingForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default FlightSearch;