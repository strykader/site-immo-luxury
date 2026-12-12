import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, BarChart3, X, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

import { useComparison } from "@/components/ComparisonSystem";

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

const Comparaison: React.FC = () => {
  const navigate = useNavigate();
  const { comparisonItems, removeFromComparison, clearComparison } = useComparison();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const formatPrice = (price: number, status?: string) => {
    const isRental = status === "À louer" || status === "Loué";
    return `${price.toLocaleString('fr-FR')} €${isRental ? '/mois' : ''}`;
  };

  if (comparisonItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <motion.div
          className="flex items-center justify-center h-screen"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            </motion.div>
            <motion.h2
              className="text-2xl font-bold text-foreground mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            >
              Aucun bien à comparer
            </motion.h2>
            <motion.p
              className="text-muted-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            >
              Ajoutez des biens à votre comparaison depuis la page des biens.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            >
              <Button
                onClick={() => navigate('/nos-biens')}
                className="bg-secondary hover:bg-secondary/90 text-black transition-all duration-300 hover:scale-105"
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter des biens
              </Button>
            </motion.div>
          </div>
        </motion.div>
        <Footer />
      </div>
    );
  }

  const comparisonFields = [
    { key: 'image', label: 'Photo', type: 'image' },
    { key: 'title', label: 'Titre', type: 'text' },
    { key: 'price', label: 'Prix', type: 'price' },
    { key: 'location', label: 'Localisation', type: 'text' },
    { key: 'type', label: 'Typologie', type: 'text' },
    { key: 'status', label: 'Statut', type: 'text' },
    { key: 'etat', label: 'État', type: 'text' },
    { key: 'surface', label: 'Surface', type: 'text' },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />

      {/* Header */}
      <motion.div
        className="bg-card shadow-sm"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <Button
                  variant="outline"
                  onClick={() => navigate('/nos-biens')}
                  className="flex items-center gap-2 border-secondary/30 text-secondary hover:bg-secondary hover:text-black transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Retour
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              >
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Comparaison de Biens
                </h1>
                <p className="text-lg text-muted-foreground">
                  {comparisonItems.length} bien{comparisonItems.length > 1 ? 's' : ''} à comparer
                </p>
              </motion.div>
            </div>
            <motion.div
              className="flex gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <Button
                  onClick={() => navigate('/nos-biens')}
                  className="bg-secondary hover:bg-secondary/90 text-black transition-all duration-300"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter des biens
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <Button
                  variant="outline"
                  onClick={clearComparison}
                  className="border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Vider la comparaison
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Tableau de comparaison */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      >
        <motion.div
          className="bg-card rounded-lg shadow overflow-hidden border border-border"
          whileHover={{ boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Critères
                  </th>
                  <AnimatePresence>
                    {comparisonItems.map((property, index) => (
                      <motion.th
                        key={property.id}
                        className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3, delay: index * 0.1, ease: "easeOut" }}
                      >
                        <div className="flex items-center justify-between">
                          <span>Bien {index + 1}</span>
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromComparison(property.id)}
                              className="text-red-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </motion.div>
                        </div>
                      </motion.th>
                    ))}
                  </AnimatePresence>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {comparisonFields.map((field, fieldIndex) => (
                  <motion.tr
                    key={field.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: fieldIndex * 0.05, ease: "easeOut" }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground bg-muted">
                      {field.label}
                    </td>
                    <AnimatePresence>
                      {comparisonItems.map((property, propertyIndex) => (
                        <motion.td
                          key={`${property.id}-${field.key}`}
                          className="px-6 py-4 whitespace-nowrap text-sm text-foreground"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3, delay: propertyIndex * 0.1, ease: "easeOut" }}
                        >
                          {field.type === 'image' ? (
                            <motion.img
                              src={property.image}
                              alt={property.title}
                              className="w-20 h-20 object-cover rounded-lg"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.2, ease: "easeInOut" }}
                            />
                          ) : field.type === 'price' ? (
                            <motion.span
                              className="font-semibold text-secondary"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
                            >
                              {formatPrice(property.price, property.status)}
                            </motion.span>
                          ) : (
                            <span>{property[field.key as keyof Property] || 'N/A'}</span>
                          )}
                        </motion.td>
                      ))}
                    </AnimatePresence>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px 0px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Footer />
      </motion.div>
    </div>
  );
};

export default Comparaison; 