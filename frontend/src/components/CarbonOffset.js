import React, { useState, useMemo } from 'react';

const CarbonOffset = ({ flightDurationHours, onOffsetChange }) => {
  const [includeOffset, setIncludeOffset] = useState(false);

  const { co2Emissions, offsetCost } = useMemo(() => {
    // Simplified calculation: ~90kg of CO2 per hour of flight per passenger.
    // Offset cost is an estimate, e.g., $0.015 per kg of CO2.
    const co2Kg = Math.round(flightDurationHours * 90);
    const cost = Math.round(co2Kg * 0.015 * 100) / 100; // in dollars
    return { co2Emissions: co2Kg, offsetCost: cost };
  }, [flightDurationHours]);

  const handleCheckboxChange = (e) => {
    const isIncluded = e.target.checked;
    setIncludeOffset(isIncluded);
    onOffsetChange(isIncluded ? offsetCost : 0);
  };

  return (
    <div className="info-box" style={{ marginTop: '20px', background: '#f0f7ff' }}>
      <h4 style={{ marginTop: 0, color: '#0056b3' }}>✈️ Help Us Fly Greener</h4>
      <p>
        Your flight of {flightDurationHours.toFixed(1)} hours will produce approximately <strong>{co2Emissions} kg of CO₂</strong>.
      </p>
      <p>
        You can help offset this environmental impact.
      </p>
      <div style={{ marginTop: '15px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={includeOffset}
            onChange={handleCheckboxChange}
            style={{ width: '20px', height: '20px' }}
          />
          <span style={{ fontWeight: 500 }}>
            Yes, add <strong>${offsetCost.toFixed(2)}</strong> to my booking to offset my carbon footprint.
          </span>
        </label>
      </div>
    </div>
  );
};

export default CarbonOffset;
