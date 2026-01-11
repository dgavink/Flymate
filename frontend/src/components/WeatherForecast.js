import React, { useState, useEffect } from 'react';

const WeatherForecast = ({ destination, arrivalDate }) => {
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    // Mocking weather data since we don't have a real API
    const getMockForecast = () => {
      const day = new Date(arrivalDate).getDay();
      const mockData = [
        { temp: '15°C', condition: '☀️', description: 'Sunny' },
        { temp: '12°C', condition: '☁️', description: 'Cloudy' },
        { temp: '10°C', condition: '🌦️', description: 'Light Rain' },
        { temp: '18°C', condition: '☀️', description: 'Sunny' },
        { temp: '20°C', condition: '🌤️', description: 'Partly Cloudy' },
        { temp: '8°C', condition: '🌧️', description: 'Heavy Rain' },
        { temp: '16°C', condition: '☀️', description: 'Sunny' },
      ];
      setForecast(mockData[day % 7]);
    };

    getMockForecast();
  }, [destination, arrivalDate]);

  if (!forecast) {
    return null;
  }

  return (
    <div className="info-box" style={{ marginTop: '15px' }}>
      <h5 style={{ marginTop: 0, marginBottom: '10px' }}>Weather in {destination} on arrival</h5>
      <div className="weather-info">
        <span className="weather-icon">{forecast.condition}</span>
        <span className="weather-temp">{forecast.temp}</span>
        <span className="weather-desc">{forecast.description}</span>
      </div>
    </div>
  );
};

export default WeatherForecast;
