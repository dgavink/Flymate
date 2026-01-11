import React from 'react';

const PaymentSuccess = ({ bookingData, onNewBooking }) => {
  return (
    <div className="payment-success">
      <div className="success-icon">
        ✅
      </div>
      
      <h2>Payment Successful!</h2>
      <p>Your flight has been booked successfully.</p>
      
      <div className="booking-details">
        <h3>Booking Details</h3>
        <div className="detail-row">
          <span className="label">Booking Reference:</span>
          <span className="value">{bookingData?.bookingReference}</span>
        </div>
        <div className="detail-row">
          <span className="label">Payment ID:</span>
          <span className="value">{bookingData?.paymentIntentId}</span>
        </div>
        <div className="detail-row">
          <span className="label">Status:</span>
          <span className="value">Confirmed</span>
        </div>
      </div>

      <div className="next-steps">
        <h4>What's Next?</h4>
        <ul>
          <li>A confirmation email will be sent to your registered email address</li>
          <li>Please arrive at the airport at least 2 hours before departure</li>
          <li>Keep your booking reference handy for check-in</li>
        </ul>
      </div>

      <div className="actions">
        <button onClick={onNewBooking} className="new-booking-btn">
          Book Another Flight
        </button>
      </div>

      <style jsx>{`
        .payment-success {
          max-width: 600px;
          margin: 0 auto;
          padding: 40px 20px;
          text-align: center;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .success-icon {
          font-size: 80px;
          margin-bottom: 20px;
        }

        h2 {
          color: #28a745;
          margin-bottom: 10px;
          font-size: 28px;
        }

        p {
          color: #666;
          margin-bottom: 30px;
          font-size: 18px;
        }

        .booking-details {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 8px;
          margin-bottom: 30px;
          text-align: left;
        }

        .booking-details h3 {
          margin: 0 0 20px 0;
          color: #333;
          text-align: center;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 8px 0;
          border-bottom: 1px solid #eee;
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .label {
          font-weight: 600;
          color: #555;
        }

        .value {
          color: #333;
          font-family: monospace;
        }

        .next-steps {
          background: #e7f3ff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 30px;
          text-align: left;
        }

        .next-steps h4 {
          margin: 0 0 15px 0;
          color: #007bff;
        }

        .next-steps ul {
          margin: 0;
          padding-left: 20px;
        }

        .next-steps li {
          margin-bottom: 8px;
          color: #555;
        }

        .actions {
          margin-top: 30px;
        }

        .new-booking-btn {
          background: #007bff;
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .new-booking-btn:hover {
          background: #0056b3;
        }
      `}</style>
    </div>
  );
};

export default PaymentSuccess;