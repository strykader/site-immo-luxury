import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Variantes d'animation
export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Composants animés
export const AnimatedSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => (
  <motion.section
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px 0px" }}
    transition={{
      duration: 0.4,
      delay,
      ease: "easeOut"
    }}
    className={className}
  >
    {children}
  </motion.section>
);

export const AnimatedCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-20px 0px" }}
    whileHover={{
      y: -6,
      scale: 1.02,
      transition: { duration: 0.2, ease: "easeOut" }
    }}
    whileTap={{
      scale: 0.98,
      y: -3,
      transition: { duration: 0.1, ease: "easeInOut" }
    }}
    transition={{
      duration: 0.3,
      delay,
      ease: "easeOut"
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}> = ({ children, className = "", onClick, disabled = false }) => (
  <motion.button
    className={className}
    onClick={onClick}
    disabled={disabled}
    whileHover={{
      y: -3,
      scale: 1.05,
      transition: { duration: 0.15, ease: "easeOut" }
    }}
    whileTap={{
      scale: 0.95,
      y: -1,
      transition: { duration: 0.1, ease: "easeInOut" }
    }}
  >
    {children}
  </motion.button>
);

export const AnimatedImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className = "" }) => (
  <motion.img
    src={src}
    alt={alt}
    className={className}
    initial={{ opacity: 0, scale: 1.1 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-30px 0px" }}
    whileHover={{
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeOut" }
    }}
    transition={{
      duration: 0.6,
      ease: "easeOut"
    }}
  />
);

export const AnimatedText: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-20px 0px" }}
    transition={{
      duration: 0.4,
      delay,
      ease: "easeOut"
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedCounter: React.FC<{
  value: number;
  className?: string;
  delay?: number;
}> = ({ value, className = "", delay = 0 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCount(value);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px 0px" }}
      transition={{
        duration: 0.3,
        delay,
        ease: "easeOut"
      }}
      className={className}
    >
      {count}
    </motion.span>
  );
};

// Hook pour les animations au scroll
export const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return { ref, isVisible };
}; 