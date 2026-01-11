import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LoadingProvider, useLoading } from './context/LoadingContext';
import ProtectedRoute from './components/ProtectedRoute';
import FlightSearch from './components/FlightSearch';
import BookingManagement from './components/BookingManagement';
import Navigation from './components/Navigation';
import AppHeader from './components/AppHeader';
import SkyWingsLanding from './components/SkyWingsLanding';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import EmailVerification from './components/EmailVerification';
import MultiCitySearch from './components/MultiCitySearch';
import PriceComparison from './components/PriceComparison';
import PageLoader from './components/PageLoader';

const AppContent = () => {
  const { isPageLoading } = useLoading();

  return (
    <div className="App">
      <PageLoader isVisible={isPageLoading} />
            <Routes>
            <Route path="/" element={<SkyWingsLanding />} />
            <Route path="/login" element={
              <ProtectedRoute requireAuth={false}>
                <Login />
              </ProtectedRoute>
            } />
            <Route path="/signup" element={
              <ProtectedRoute requireAuth={false}>
                <Signup />
              </ProtectedRoute>
            } />
            <Route path="/verify-email" element={
              <ProtectedRoute requireAuth={false}>
                <EmailVerification />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute requireAuth={true}>
                <>
                  <AppHeader currentPage="dashboard" />
                  <Dashboard />
                </>
              </ProtectedRoute>
            } />
            <Route path="/flights" element={
              <ProtectedRoute requireAuth={true}>
                <>
                  <AppHeader currentPage="flights" />
                  <FlightSearch />
                </>
              </ProtectedRoute>
            } />
            <Route path="/multi-city" element={
              <ProtectedRoute requireAuth={true}>
                <MultiCitySearch />
              </ProtectedRoute>
            } />
            <Route path="/price-comparison" element={
              <ProtectedRoute requireAuth={true}>
                <PriceComparison />
              </ProtectedRoute>
            } />
            <Route path="/bookings" element={
              <ProtectedRoute requireAuth={true}>
                <BookingManagement />
              </ProtectedRoute>
            } />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <LoadingProvider>
          <AppContent />
        </LoadingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;