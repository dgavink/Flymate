import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import axios from 'axios';

const StripeWrapper = ({ children }) => {
  const [stripePromise, setStripePromise] = useState(null);

  useEffect(() => {
    const initializeStripe = async () => {
      try {
        const response = await axios.get('/api/payments/config');
        const stripe = await loadStripe(response.data.publishableKey);
        setStripePromise(stripe);
      } catch (error) {
        console.error('Failed to load Stripe:', error);
      }
    };

    initializeStripe();
  }, []);

  if (!stripePromise) {
    return <div>Loading payment system...</div>;
  }

  return (
    <Elements stripe={stripePromise}>
      {children}
    </Elements>
  );
};

export default StripeWrapper;