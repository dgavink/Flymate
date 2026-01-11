import React, { createContext, useContext, useState } from 'react';

const LoadingContext = createContext();

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};

export const LoadingProvider = ({ children }) => {
  const [isPageLoading, setIsPageLoading] = useState(false);

  const showPageLoader = () => {
    setIsPageLoading(true);
  };

  const hidePageLoader = () => {
    setIsPageLoading(false);
  };

  const navigateWithLoading = (url, delay = 800) => {
    showPageLoader();
    setTimeout(() => {
      window.location.href = url;
    }, delay);
  };

  const value = {
    isPageLoading,
    showPageLoader,
    hidePageLoader,
    navigateWithLoading
  };

  return (
    <LoadingContext.Provider value={value}>
      {children}
    </LoadingContext.Provider>
  );
};

export default LoadingContext;