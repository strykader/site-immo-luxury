import React, { useState, useEffect, createContext, useContext } from "react";
import { X, BarChart3, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

interface Property {
  id: string;
  title: string;
  price: number;
  surface: number;
  location: string;
  image: string;
  type: string;
  status?: string;
  etat?: string;
}

interface ComparisonContextType {
  comparisonItems: Property[];
  addToComparison: (property: Property) => void;
  removeFromComparison: (propertyId: string) => void;
  clearComparison: () => void;
  isInComparison: (propertyId: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};

interface ComparisonProviderProps {
  children: React.ReactNode;
}

export const ComparisonProvider: React.FC<ComparisonProviderProps> = ({ children }) => {
  const [comparisonItems, setComparisonItems] = useState<Property[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('comparison') || '[]');
    setComparisonItems(stored);
  }, []);

  const addToComparison = (property: Property) => {
    if (comparisonItems.length >= 5) {
      alert('Vous ne pouvez comparer que 5 biens maximum.');
      return;
    }

    if (comparisonItems.some(item => item.id === property.id)) {
      alert('Ce bien est déjà dans la comparaison.');
      return;
    }

    const newComparison = [...comparisonItems, property];
    setComparisonItems(newComparison);
    localStorage.setItem('comparison', JSON.stringify(newComparison));
  };

  const removeFromComparison = (propertyId: string) => {
    const newComparison = comparisonItems.filter(item => item.id !== propertyId);
    setComparisonItems(newComparison);
    localStorage.setItem('comparison', JSON.stringify(newComparison));
  };

  const clearComparison = () => {
    setComparisonItems([]);
    localStorage.removeItem('comparison');
  };

  const isInComparison = (propertyId: string) => {
    return comparisonItems.some(item => item.id === propertyId);
  };

  return (
    <ComparisonContext.Provider value={{
      comparisonItems,
      addToComparison,
      removeFromComparison,
      clearComparison,
      isInComparison
    }}>
      {children}
    </ComparisonContext.Provider>
  );
};

interface ComparisonSystemProps {
  className?: string;
}

const ComparisonSystem: React.FC<ComparisonSystemProps> = ({ className = "" }) => {
  const { comparisonItems, removeFromComparison, clearComparison } = useComparison();
  const navigate = useNavigate();
  const location = useLocation();
  const maxItems = 5;

  const formatPrice = (price: number, status?: string) => {
    const isRental = status === "À louer" || status === "Loué";
    return `${price.toLocaleString('fr-FR')} €${isRental ? '/mois' : ''}`;
  };

  // Ne pas afficher la barre sur la page de comparaison elle-même
  if (comparisonItems.length === 0 || location.pathname === '/comparaison') {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        className={`fixed bottom-4 left-4 right-4 z-50 ${className}`}
        initial={{ opacity: 0, y: 100, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 100, scale: 0.9 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Card className="bg-card border border-border shadow-2xl hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.3)] transition-all duration-300">
          <CardContent className="p-4">
            {/* Header */}
            <motion.div
              className="flex items-center justify-between mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  initial={{ rotate: -10 }}
                  animate={{ rotate: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <BarChart3 className="w-5 h-5 text-secondary" />
                </motion.div>
                <div>
                  <h3 className="font-semibold text-foreground">Comparaison ({comparisonItems.length}/5)</h3>
                  <p className="text-xs text-muted-foreground">Sélectionnez jusqu'à 5 biens à comparer</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    y: -1,
                    transition: { duration: 0.15, ease: "easeOut" }
                  }}
                  whileTap={{
                    scale: 0.98,
                    y: 0,
                    transition: { duration: 0.1, ease: "easeInOut" }
                  }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearComparison}
                    className="border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Vider
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    y: -1,
                    transition: { duration: 0.15, ease: "easeOut" }
                  }}
                  whileTap={{
                    scale: 0.98,
                    y: 0,
                    transition: { duration: 0.1, ease: "easeInOut" }
                  }}
                >
                  <Button
                    size="sm"
                    onClick={() => navigate('/comparaison')}
                    className="bg-secondary hover:bg-secondary/90 text-black transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Comparer
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Liste des biens */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            >
              <AnimatePresence mode="popLayout">
                {comparisonItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="relative group"
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{
                      delay: 0.05 * index,
                      duration: 0.25,
                      ease: "easeOut"
                    }}
                    whileHover={{
                      y: -2,
                      scale: 1.01,
                      transition: { duration: 0.15, ease: "easeOut" }
                    }}
                    whileTap={{
                      scale: 0.99,
                      y: -1,
                      transition: { duration: 0.1, ease: "easeInOut" }
                    }}
                  >
                    <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-md hover:shadow-lg transition-all duration-200 group-hover:border-secondary/30">
                      <motion.img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-20 object-cover"
                        whileHover={{
                          scale: 1.03,
                          transition: { duration: 0.2, ease: "easeOut" }
                        }}
                      />

                      {/* Overlay avec gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-200" />

                      {/* Bouton supprimer - Toujours visible et plus réactif */}
                      <motion.div
                        className="absolute top-1 right-1 z-20"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{
                          scale: 1.1,
                          transition: { duration: 0.1, ease: "easeOut" }
                        }}
                        whileTap={{
                          scale: 0.9,
                          transition: { duration: 0.05, ease: "easeInOut" }
                        }}
                      >
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            removeFromComparison(item.id);
                          }}
                          className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-150 border border-red-400/30 focus:ring-2 focus:ring-red-500/50"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </motion.div>

                      {/* Info du bien */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2">
                        <p className="text-white text-xs font-semibold truncate mb-1">
                          {item.title}
                        </p>
                        <motion.p
                          className="text-secondary text-xs font-bold"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.2, ease: "easeOut" }}
                        >
                          {formatPrice(item.price, item.status)}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonSystem; 