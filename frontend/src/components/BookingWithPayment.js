import React, { useState } from 'react';
import StripeWrapper from './StripeWrapper';
import PaymentForm from './PaymentForm';
import PaymentSuccess from './PaymentSuccess';
import SeatMap from './SeatMap';
import CarbonOffset from './CarbonOffset';
import HoldFare from './HoldFare';
import WeatherForecast from './WeatherForecast';

const BookingWithPayment = ({ selectedFlight, onBack, onNewBooking }) => {
  // Mock duration and arrival time for now, this should come from the flight data
  const flightWithExtras = { 
    ...selectedFlight, 
    durationHours: 5.5,
    arrivalTime: new Date(new Date(selectedFlight.departureTime).getTime() + 5.5 * 60 * 60 * 1000).toISOString() 
  };
  const holdFee = 10; // Fixed hold fee

  const [currentStep, setCurrentStep] = useState('passenger-details');
  const [passengerData, setPassengerData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passport: '',
    seatNumber: ''
  });
  const [carbonOffsetCost, setCarbonOffsetCost] = useState(0);
  const [isFareHeld, setIsFareHeld] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);
  const [error, setError] = useState('');

  // For demonstration, let's assume some seats are already occupied
  const occupiedSeats = ['1A', '1B', '5C', '8F', '12E'];

  const handlePassengerSubmit = (e) => {
    e.preventDefault();
    
    if (!passengerData.firstName || !passengerData.lastName || !passengerData.email || !passengerData.phone || !passengerData.passport) {
      setError('Please fill in all required fields');
      return;
    }
    
    setError('');
    setCurrentStep('payment');
  };

  const handlePaymentSuccess = (result) => {
    setPaymentResult(result);
    setCurrentStep('success');
  };

  const handlePaymentError = (errorMessage) => {
    setError(errorMessage);
  };

  const handleInputChange = (field, value) => {
    setPassengerData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSeatSelect = (seatNumber) => {
    setPassengerData(prev => ({
      ...prev,
      seatNumber: seatNumber
    }));
  };

  const handleOffsetChange = (offsetCost) => {
    setCarbonOffsetCost(offsetCost);
  };

  const handleHoldFareChange = (isHeld) => {
    setIsFareHeld(isHeld);
  };

  const totalPrice = flightWithExtras.price + carbonOffsetCost + (isFareHeld ? holdFee : 0);

  if (currentStep === 'passenger-details') {
    return (
      <div className="booking-container">
        <div className="booking-header">
          <button onClick={onBack} className="back-btn">← Back to Flight Selection</button>
          <h2>Passenger Details & Seat Selection</h2>
        </div>

        <div className="flight-summary">
          <h3>Selected Flight</h3>
          <div className="flight-info">
            <p><strong>Flight:</strong> {flightWithExtras.flightNumber}</p>
            <p><strong>Route:</strong> {flightWithExtras.origin} → {flightWithExtras.destination}</p>
            <p><strong>Departure:</strong> {new Date(flightWithExtras.departureTime).toLocaleString()}</p>
            <p><strong>Arrival:</strong> {new Date(flightWithExtras.arrivalTime).toLocaleString()}</p>
            <div className="price-details">
              <p><strong>Base Price:</strong> ${flightWithExtras.price.toFixed(2)}</p>
              {carbonOffsetCost > 0 && (
                <p><strong>Carbon Offset:</strong> ${carbonOffsetCost.toFixed(2)}</p>
              )}
              {isFareHeld && (
                <p><strong>Fare Hold Fee:</strong> ${holdFee.toFixed(2)}</p>
              )}
              <p><strong>Total Price:</strong> ${totalPrice.toFixed(2)}</p>
            </div>
          </div>
          <WeatherForecast
            destination={flightWithExtras.destination}
            arrivalDate={flightWithExtras.arrivalTime}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handlePassengerSubmit} className="passenger-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                value={passengerData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                value={passengerData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={passengerData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                value={passengerData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Passport Number *</label>
              <input
                type="text"
                value={passengerData.passport}
                onChange={(e) => handleInputChange('passport', e.target.value)}
                required
              />
            </div>
             <div className="form-group">
              <label>Selected Seat</label>
              <input
                type="text"
                value={passengerData.seatNumber}
                readOnly
                placeholder="Select a seat from the map below"
              />
            </div>
          </div>

          <SeatMap
            selectedSeat={passengerData.seatNumber}
            onSeatSelect={handleSeatSelect}
            occupiedSeats={occupiedSeats}
          />

          <CarbonOffset 
            flightDurationHours={flightWithExtras.durationHours}
            onOffsetChange={handleOffsetChange}
          />

          <HoldFare
            holdFee={holdFee}
            onHoldChange={handleHoldFareChange}
            isHeld={isFareHeld}
          />

          <button type="submit" className="proceed-btn">
            Proceed to Payment
          </button>
        </form>

        <style jsx>{`
          .booking-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          }

          .booking-header {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #f0f0f0;
          }

          .back-btn {
            background: #6c757d;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          }

          .back-btn:hover {
            background: #5a6268;
          }

          .flight-summary {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
          }

          .flight-info p {
            margin: 8px 0;
            color: #555;
          }
          
          .price-details {
            margin-top: 10px;
            padding-top: 10px;
            border-top: 1px solid #eee;
          }

          .price-details p {
            margin: 4px 0;
          }

          .error-message {
            background: #f8d7da;
            color: #721c24;
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 20px;
            border: 1px solid #f5c6cb;
          }

          .passenger-form {
            space-y: 20px;
          }

          .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 20px;
          }

          .form-group {
            display: flex;
            flex-direction: column;
          }

          .form-group label {
            margin-bottom: 8px;
            font-weight: 600;
            color: #333;
          }

          .form-group input {
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-size: 16px;
          }

          .form-group input:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 0 2px rgba(0,123,255,0.25);
          }

          .proceed-btn {
            width: 100%;
            background: #007bff;
            color: white;
            border: none;
            padding: 15px;
            border-radius: 6px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 20px;
          }

          .proceed-btn:hover {
            background: #0056b3;
          }
        `}</style>
      </div>
    );
  }

  if (currentStep === 'payment') {
    // Create a new flight data object for the payment form that includes the total price
    const paymentFlightData = {
      ...flightWithExtras,
      price: totalPrice,
    };
    
    return (
      <div className="booking-container">
        <div className="booking-header">
          <button onClick={() => setCurrentStep('passenger-details')} className="back-btn">
            ← Back to Passenger Details
          </button>
          <h2>Payment</h2>
        </div>

        {error && <div className="error-message">{error}</div>}

        <StripeWrapper>
          <PaymentForm
            flightData={paymentFlightData}
            passengerData={passengerData}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
          />
        </StripeWrapper>

        <style jsx>{`
          .booking-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
          }

          .booking-header {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #f0f0f0;
          }

          .back-btn {
            background: #6c757d;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          }

          .back-btn:hover {
            background: #5a6268;
          }

          .error-message {
            background: #f8d7da;
            color: #721c24;
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 20px;
            border: 1px solid #f5c6cb;
          }
        `}</style>
      </div>
    );
  }

  if (currentStep === 'success') {
    return (
      <div className="booking-container">
        <PaymentSuccess 
          bookingData={paymentResult}
          onNewBooking={onNewBooking}
        />
        
        <style jsx>{`
          .booking-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
          }
        `}</style>
      </div>
    );
  }

  return null;
};

export default BookingWithPayment;