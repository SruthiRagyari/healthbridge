// ============================================
// useGeolocation.js — Browser Geolocation Hook
// Requests and manages the user's coordinates
// HealthBridge Location Services Module
// ============================================

import { useState, useCallback } from 'react';

const useGeolocation = () => {
  const [location, setLocation]   = useState(null);   // { lat, lng, accuracy }
  const [status,   setStatus]     = useState('idle');  // idle | requesting | granted | denied | unavailable
  const [error,    setError]       = useState(null);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('unavailable');
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setStatus('requesting');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy, // metres
        });
        setStatus('granted');
      },
      (err) => {
        setStatus('denied');
        switch (err.code) {
          case 1:  setError('Location access denied. Please allow location in your browser settings.'); break;
          case 2:  setError('Unable to determine your location. Please try again.'); break;
          case 3:  setError('Location request timed out. Please try again.'); break;
          default: setError('An unknown location error occurred.');
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000, // cache for 5 min
      }
    );
  }, []);

  return { location, status, error, requestLocation };
};

export default useGeolocation;
