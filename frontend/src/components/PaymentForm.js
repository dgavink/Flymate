import React, { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';

const PaymentForm = ({ flightData, passengerData, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const [paymentIntentId, setPaymentIntentId] = useState('');

  useEffect(() => {
    if (flightData && passengerData) {
      createPaymentIntent();
    }
  }, [flightData, passengerData]);

  const createPaymentIntent = async () => {
    try {
      const response = await axios.post('/api/payments/create-payment-intent', {
        flightId: flightData.id,
        passenger: {
          firstName: passengerData.firstName,
          lastName: passengerData.lastName,
          email: passengerData.email,
          phone: passengerData.phone,
          passportNumber: passengerData.passport
        },
        amount: Math.round(flightData.price * 100),
        currency: 'usd',
        seatNumber: passengerData.seatNumber
      });

      setClientSecret(response.data.clientSecret);
      setPaymentIntentId(response.data.paymentIntentId);
    } catch (error) {
      onError('Failed to initialize payment: ' + error.message);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (!stripe || !elements) {
      return;
    }

    const card = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: card,
        billing_details: {
          name: `${passengerData.firstName} ${passengerData.lastName}`,
          email: passengerData.email,
        },
      }
    });

    if (error) {
      onError('Payment failed: ' + error.message);
      setLoading(false);
    } else {
      try {
        const response = await axios.post(`/api/payments/confirm-payment?paymentIntentId=${paymentIntent.id}`);
        onSuccess(response.data);
      } catch (confirmError) {
        onError('Payment succeeded but booking confirmation failed');
      }
      setLoading(false);
    }
  };

  const cardStyle = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <div className="payment-form">
      <div className="payment-summary">
        <h3>Payment Summary</h3>
        <div className="flight-details">
          <p><strong>Flight:</strong> {flightData?.flightNumber}</p>
          <p><strong>Route:</strong> {flightData?.origin} → {flightData?.destination}</p>
          <p><strong>Date:</strong> {flightData?.departureTime}</p>
          <p><strong>Passenger:</strong> {passengerData?.firstName} {passengerData?.lastName}</p>
          <p><strong>Total Amount:</strong> ${flightData?.price}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="stripe-form">
        <div className="test-cards-info">
          <h4>Test Card Numbers</h4>
          <p><strong>Success:</strong> 4242 4242 4242 4242</p>
          <p><strong>Decline:</strong> 4000 0000 0000 0002</p>
          <p><strong>Exp:</strong> Any future date | <strong>CVC:</strong> Any 3 digits</p>
        </div>

        <div className="card-element-container">
          <label htmlFor="card-element">Credit or Debit Card</label>
          <CardElement id="card-element" options={cardStyle} />
        </div>

        <button 
          type="submit" 
          disabled={!stripe || loading || !clientSecret}
          className="pay-button"
        >
          {loading ? 'Processing...' : `Pay $${flightData?.price}`}
        </button>
      </form>

      <style jsx>{`
        .payment-form {
          max-width: 500px;
          margin: 0 auto;
          padding: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .payment-summary {
          margin-bottom: 30px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 6px;
        }

        .flight-details p {
          margin: 8px 0;
          color: #555;
        }

        .test-cards-info {
          background: #e7f3ff;
          padding: 15px;
          border-radius: 6px;
          margin-bottom: 20px;
          border-left: 4px solid #007bff;
        }

        .test-cards-info h4 {
          margin: 0 0 10px 0;
          color: #007bff;
        }

        .test-cards-info p {
          margin: 5px 0;
          font-size: 14px;
        }

        .card-element-container {
          margin-bottom: 20px;
        }

        .card-element-container label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #333;
        }

        .card-element-container > div {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          background: white;
        }

        .pay-button {
          width: 100%;
          padding: 15px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .pay-button:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .pay-button:hover:not(:disabled) {
          background: #0056b3;
        }
      `}</style>
    </div>
  );
};

export default PaymentForm;