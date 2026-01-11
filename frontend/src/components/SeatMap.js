import React from 'react';

const Seat = ({ status, seatNumber, onSelect }) => {
  const seatClass = `seat ${status}`; // status: 'available', 'occupied', 'selected'
  
  const handleClick = () => {
    if (status === 'available') {
      onSelect(seatNumber);
    }
  };

  return (
    <div className={seatClass} onClick={handleClick}>
      <span className="seat-number">{seatNumber}</span>
      <style jsx>{`
        .seat {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 2px solid #ccc;
        }
        .seat.available {
          background: #e0e0e0;
        }
        .seat.available:hover {
          background: #c7e3ff;
          border-color: #1976d2;
        }
        .seat.occupied {
          background: #888;
          cursor: not-allowed;
        }
        .seat.selected {
          background: #1976d2;
          color: white;
          border-color: #1565c0;
        }
        .seat-number {
          font-size: 12px;
        }
      `}</style>
    </div>
  );
};

const SeatMap = ({ selectedSeat, onSeatSelect, occupiedSeats }) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const cols = 15;

  const renderSeats = () => {
    let seatGrid = [];
    for (let i = 1; i <= cols; i++) {
      let rowSeats = [];
      for (const row of rows) {
        const seatNumber = `${i}${row}`;
        let status = 'available';
        if (occupiedSeats.includes(seatNumber)) {
          status = 'occupied';
        } else if (selectedSeat === seatNumber) {
          status = 'selected';
        }
        
        rowSeats.push(
          <Seat 
            key={seatNumber}
            seatNumber={seatNumber}
            status={status}
            onSelect={onSeatSelect}
          />
        );

        if (row === 'C') {
          rowSeats.push(<div key={`aisle-${i}`} className="aisle"></div>);
        }
      }
      seatGrid.push(<div key={i} className="seat-row">{rowSeats}</div>);
    }
    return seatGrid;
  };

  return (
    <div className="search-form" style={{ marginTop: '20px' }}>
      <h3 style={{ marginTop: 0 }}>Select Your Seat</h3>
      <div className="seat-map">
        {renderSeats()}
      </div>
      <div className="seat-legend">
        <div className="legend-item">
          <div className="seat available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="seat selected"></div>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="seat occupied"></div>
          <span>Occupied</span>
        </div>
      </div>
      <style jsx>{`
        .seat-map {
          display: flex;
          overflow-x: auto;
          padding: 10px;
        }
        .seat-row {
          display: flex;
          flex-direction: column;
          margin-right: 10px;
        }
        .aisle {
          height: 20px;
        }
        .seat-legend {
          display: flex;
          gap: 20px;
          margin-top: 20px;
          justify-content: center;
        }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .legend-item .seat {
          width: 25px;
          height: 25px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default SeatMap;