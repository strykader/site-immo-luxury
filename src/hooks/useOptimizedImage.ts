import { useState, useEffect, useRef } from 'react';

interface UseOptimizedImageOptions {
  src: string;
  alt: string;
  sizes?: string;
  loading?: 'lazy' | 'eager';
  placeholder?: string;
  onLoad?: () => void;
  onError?: () => void;
}

interface UseOptimizedImageReturn {
  src: string;
  alt: string;
  loading: 'lazy' | 'eager';
  sizes: string;
  onLoad: () => void;
  onError: () => void;
  isLoaded: boolean;
  isError: boolean;
  ref: React.RefObject<HTMLImageElement>;
}

export const useOptimizedImage = ({
  src,
  alt,
  sizes = '100vw',
  loading = 'lazy',
  placeholder,
  onLoad,
  onError,
}: UseOptimizedImageOptions): UseOptimizedImageReturn => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const [optimizedSrc, setOptimizedSrc] = useState(placeholder || src);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!src) return;

    // Fonction pour optimiser l'URL de l'image
    const optimizeImageUrl = (url: string): string => {
      // Si c'est déjà une URL optimisée, on la retourne
      if (url.includes('webp') || url.includes('avif')) {
        return url;
      }

      // Pour les images locales, on peut ajouter des paramètres d'optimisation
      if (url.startsWith('/') || url.startsWith('./')) {
        // Ici on pourrait intégrer avec un service d'optimisation d'images
        return url;
      }

      return url;
    };

    setOptimizedSrc(optimizeImageUrl(src));
  }, [src]);

  const handleLoad = () => {
    setIsLoaded(true);
    setIsError(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsError(true);
    setIsLoaded(false);
    onError?.();
    
    // Fallback vers l'image originale si l'optimisation échoue
    if (optimizedSrc !== src) {
      setOptimizedSrc(src);
    }
  };

  return {
    src: optimizedSrc,
    alt,
    loading,
    sizes,
    onLoad: handleLoad,
    onError: handleError,
    isLoaded,
    isError,
    ref: imgRef,
  };
}; 