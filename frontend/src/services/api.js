import axios from 'axios';

const API_BASE_URL = 'http://localhost:8082/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const flightAPI = {
  searchFlights: (origin, destination, departureDate) =>
    api.get('/flights/search', {
      params: { origin, destination, departureDate }
    }),
  
  getAllFlights: () => api.get('/flights'),
  
  getFlightById: (id) => api.get(`/flights/${id}`),
  
  getOrigins: () => api.get('/flights/origins'),
  
  getDestinations: () => api.get('/flights/destinations')
};

export const bookingAPI = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  
  getBookingByReference: (reference) => api.get(`/bookings/${reference}`),
  
  getBookingsByEmail: (email) => api.get(`/bookings/passenger/${email}`),
  
  cancelBooking: (reference) => api.put(`/bookings/${reference}/cancel`)
};

export default api;