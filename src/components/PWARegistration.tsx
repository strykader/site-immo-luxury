import React, { useEffect } from 'react';

const PWARegistration: React.FC = () => {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          // Service Worker enregistré avec succès
          if (process.env.NODE_ENV === 'development') {
            console.log('Service Worker enregistré:', registration);
          }
        })
        .catch((registrationError) => {
          // Gestion silencieuse des erreurs en production
          if (process.env.NODE_ENV === 'development') {
            console.error('Erreur d\'enregistrement du Service Worker:', registrationError);
          }
        });
    }
  }, []);

  return null;
};

export default PWARegistration; 