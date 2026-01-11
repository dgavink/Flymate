import React from 'react';

const HoldFare = ({ holdFee, onHoldChange, isHeld }) => {
  const handleCheckboxChange = (e) => {
    const isIncluded = e.target.checked;
    onHoldChange(isIncluded);
  };

  return (
    <div className="warning-box" style={{ marginTop: '20px' }}>
      <h4 style={{ marginTop: 0 }}>🔒 Lock in This Price</h4>
      <p>
        Flight prices can change. Pay a small fee now to lock in this price for 24 hours.
      </p>
      <div style={{ marginTop: '15px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={isHeld}
            onChange={handleCheckboxChange}
            style={{ width: '20px', height: '20px' }}
          />
          <span style={{ fontWeight: 500 }}>
            Yes, hold this fare for <strong>${holdFee.toFixed(2)}</strong>.
          </span>
        </label>
      </div>
      {isHeld && (
        <p style={{ marginTop: '10px', fontWeight: 'bold' }}>
          Great! This fare is now locked for 24 hours. You can complete your purchase anytime within this period.
        </p>
      )}
    </div>
  );
};

export default HoldFare;
