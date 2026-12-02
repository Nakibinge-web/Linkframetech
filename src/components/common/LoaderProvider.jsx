import React, { createContext, useContext, useState } from 'react';
import Loader from './Loader';

const LoaderContext = createContext();

export const useLoaderContext = () => {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoaderContext must be used within a LoaderProvider');
  }
  return context;
};

export const LoaderProvider = ({ children, minLoadTime = 5500 }) => {
  const [isLoading, setIsLoading] = useState(() => !sessionStorage.getItem('hasVisited'));

  const showLoader = () => setIsLoading(true);
  const hideLoader = () => setIsLoading(false);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    sessionStorage.setItem('hasVisited', 'true');
  };

  return (
    <LoaderContext.Provider value={{ isLoading, showLoader, hideLoader }}>
      {isLoading ? (
        <Loader duration={minLoadTime} onComplete={handleLoaderComplete} />
      ) : (
        children
      )}
    </LoaderContext.Provider>
  );
};

export default LoaderProvider;