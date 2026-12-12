import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, BarChart3, MapPin, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";

import { useFavorites } from "@/components/FavoritesSystem";
import { useComparison } from "@/components/ComparisonSystem";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedComponents";

const Favoris = () => {
  const navigate = useNavigate();
  const { favorites, removeFromFavorites } = useFavorites();
  const { addToComparison, isInComparison } = useComparison();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Nettoyer les favoris des propriétés qui n'existent plus
  useEffect(() => {
    const cleanInvalidFavorites = () => {
      const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      // Ici on pourrait vérifier contre la base de données, mais pour l'instant
      // on se contente de nettoyer les favoris avec des IDs invalides
      const validFavorites = storedFavorites.filter((fav: any) =>
        fav.id && fav.title && fav.price !== undefined
      );

      if (validFavorites.length !== storedFavorites.length) {
        localStorage.setItem('favorites', JSON.stringify(validFavorites));
        window.dispatchEvent(new CustomEvent('favoritesUpdated'));
      }
    };

    cleanInvalidFavorites();
  }, []);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCompare = () => {
    navigate('/comparaison');
  };

  const handleViewOnMap = () => {
    navigate('/nos-biens');
  };

  const totalPages = Math.ceil(favorites.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFavorites = favorites.slice(startIndex, endIndex);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />

        <AnimatedSection className="py-40">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-md mx-auto">
                <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-8" />
                <h2 className="text-2xl font-bold text-foreground mb-8">
                  Aucun favori pour le moment
                </h2>
                <p className="text-muted-foreground mb-12">
                  Explorez nos biens immobiliers et ajoutez vos coups de cœur à vos favoris.
                </p>
                <Button
                  onClick={() => navigate('/nos-biens')}
                  className="bg-secondary hover:bg-secondary/90 text-black"
                >
                  Découvrir nos biens
                </Button>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        <Footer />
        <ScrollToTop />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />

      {/* Hero Section */}
      <motion.section
        className="bg-card text-foreground py-32"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 text-gradient"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Mes Favoris
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Retrouvez tous vos biens immobiliers favoris en un seul endroit
          </motion.p>

          {/* Boutons d'action */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button
              variant="outline"
              onClick={handleCompare}
              className="border-secondary text-secondary hover:bg-secondary hover:text-black transition-all duration-200"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Comparer
            </Button>
            <Button
              variant="outline"
              onClick={handleViewOnMap}
              className="border-secondary text-secondary hover:bg-secondary hover:text-black transition-all duration-200"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Voir sur la carte
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/nos-biens')}
              className="border-secondary text-secondary hover:bg-secondary hover:text-black transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Liste des favoris */}
      <AnimatedSection className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            animate="show"
          >
            {currentFavorites.map((favorite) => (
              <motion.div
                key={favorite.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5 }}
              >
                <AnimatedCard className="group overflow-hidden hover:shadow-xl transition-all duration-300 bg-card border border-border">
                  <div className="relative overflow-hidden">
                    <img
                      src={favorite.image}
                      alt={favorite.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromFavorites(favorite.id)}
                        className="w-8 h-8 p-0 rounded-full bg-card/80 hover:bg-card"
                      >
                        <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => addToComparison(favorite)}
                        disabled={isInComparison(favorite.id)}
                        className="w-8 h-8 p-0 rounded-full bg-card/80 hover:bg-card"
                      >
                        <BarChart3 className={`w-4 h-4 ${isInComparison(favorite.id) ? "text-secondary" : "text-muted-foreground"}`} />
                      </Button>
                    </div>
                    {favorite.price > 0 && (
                      <div className="absolute bottom-4 left-4 bg-secondary text-black px-3 py-1 rounded-full text-sm font-semibold">
                        {formatCurrency(favorite.price)}
                      </div>
                    )}
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-foreground">
                      {favorite.title}
                    </h3>
                    <div className="flex items-center text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{favorite.location}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        <span className="text-sm px-3 py-1 bg-muted rounded-full text-muted-foreground">
                          {favorite.type}
                        </span>
                      </div>
                      <Button variant="outline" size="sm">
                        En savoir plus
                      </Button>
                    </div>
                  </CardContent>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              className="flex justify-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Précédent
                </Button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    onClick={() => setCurrentPage(page)}
                    className="w-10 h-10 p-0"
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Suivant
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </AnimatedSection>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default Favoris; 