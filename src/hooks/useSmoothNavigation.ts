import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';

export const useSmoothNavigation = () => {
  const navigate = useNavigate();

  const smoothNavigate = useCallback((to: string) => {
    // Navigation directe sans délai pour éviter le double chargement
    navigate(to);
  }, [navigate]);

  return smoothNavigate;
}; 