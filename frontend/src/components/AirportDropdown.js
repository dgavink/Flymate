import React, { useState, useEffect, useRef } from 'react';
import { searchAirports, getAirportByCode } from '../data/airports';

const AirportDropdown = ({ value, onChange, placeholder, label, required }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredAirports, setFilteredAirports] = useState([]);
  const [selectedAirport, setSelectedAirport] = useState(null);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Initialize with selected airport if value exists
    if (value) {
      const airport = getAirportByCode(value);
      if (airport) {
        setSelectedAirport(airport);
        setSearchTerm(`${airport.code} - ${airport.city}, ${airport.country}`);
      }
    }
  }, [value]);

  useEffect(() => {
    // Filter airports based on search term
    const results = searchAirports(searchTerm);
    setFilteredAirports(results.slice(0, 10)); // Limit to 10 results for performance
    setHighlightedIndex(-1);
  }, [searchTerm]);

  useEffect(() => {
    // Handle click outside to close dropdown
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        // Reset display text if no selection made
        if (!selectedAirport && searchTerm) {
          setSearchTerm('');
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedAirport, searchTerm]);

  const handleInputChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    setSelectedAirport(null);
    setIsOpen(true);
    
    // Clear the parent value if search is cleared
    if (!term) {
      onChange('');
    }
  };

  const handleInputFocus = () => {
    setIsOpen(true);
    if (!searchTerm) {
      setFilteredAirports(searchAirports('').slice(0, 10));
    }
  };

  const handleAirportSelect = (airport) => {
    setSelectedAirport(airport);
    setSearchTerm(`${airport.code} - ${airport.city}, ${airport.country}`);
    setIsOpen(false);
    onChange(airport.code);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < filteredAirports.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : 0);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredAirports.length) {
          handleAirportSelect(filteredAirports[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="airport-dropdown" ref={dropdownRef}>
      <style jsx>{`
        .airport-dropdown {
          position: relative;
          width: 100%;
        }

        .airport-input {
          width: 100%;
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
          font-family: "Lexend", sans-serif;
          background: white;
          cursor: text;
        }

        .airport-input:focus {
          outline: none;
          border-color: #2b6cb0;
          box-shadow: 0 0 0 4px rgba(43, 108, 176, 0.1);
          background: #fafbfc;
        }

        .airport-input.has-value {
          color: #1a202c;
          font-weight: 500;
        }

        .dropdown-list {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 2px solid #e2e8f0;
          border-top: none;
          border-radius: 0 0 10px 10px;
          max-height: 300px;
          overflow-y: auto;
          z-index: 1000;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .dropdown-item {
          padding: 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border-bottom: 1px solid #f7fafc;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .dropdown-item:hover,
        .dropdown-item.highlighted {
          background: #f7fafc;
          border-color: #2b6cb0;
        }

        .dropdown-item.highlighted {
          background: #ebf4ff;
        }

        .dropdown-item:last-child {
          border-bottom: none;
          border-radius: 0 0 10px 10px;
        }

        .airport-code {
          font-weight: 700;
          color: #2b6cb0;
          font-size: 1rem;
        }

        .airport-name {
          font-size: 0.9rem;
          color: #4a5568;
          font-weight: 500;
        }

        .airport-location {
          font-size: 0.8rem;
          color: #718096;
          font-weight: 400;
        }

        .no-results {
          padding: 1rem;
          text-align: center;
          color: #718096;
          font-style: italic;
        }

        .dropdown-icon {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #a0aec0;
          font-size: 0.8rem;
          pointer-events: none;
          transition: transform 0.3s ease;
        }

        .dropdown-icon.open {
          transform: translateY(-50%) rotate(180deg);
        }

        /* Scrollbar styling */
        .dropdown-list::-webkit-scrollbar {
          width: 6px;
        }

        .dropdown-list::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }

        .dropdown-list::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }

        .dropdown-list::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }
      `}</style>

      <input
        ref={inputRef}
        type="text"
        className={`airport-input ${selectedAirport ? 'has-value' : ''}`}
        value={searchTerm}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || 'Search airports...'}
        autoComplete="off"
        required={required}
      />
      
      <i className={`fas fa-chevron-down dropdown-icon ${isOpen ? 'open' : ''}`}></i>

      {isOpen && (
        <div className="dropdown-list">
          {filteredAirports.length > 0 ? (
            filteredAirports.map((airport, index) => (
              <div
                key={airport.code}
                className={`dropdown-item ${index === highlightedIndex ? 'highlighted' : ''}`}
                onClick={() => handleAirportSelect(airport)}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                <div className="airport-code">{airport.code}</div>
                <div className="airport-name">{airport.name}</div>
                <div className="airport-location">{airport.city}, {airport.country}</div>
              </div>
            ))
          ) : (
            <div className="no-results">
              {searchTerm ? 'No airports found' : 'Start typing to search airports...'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AirportDropdown;