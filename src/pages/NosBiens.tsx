import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Home, Users, Bath, Car, Calendar, Zap, BarChart3 } from 'lucide-react';
import PropertyFilters, { FilterState } from '@/components/PropertyFilters';
import { useFavorites } from '@/components/FavoritesSystem';
import { useComparison } from '@/components/ComparisonSystem';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { AnimatedSection, AnimatedCard } from '@/components/AnimatedComponents';
import { useProperties, type PropertyWithRelations } from '@/hooks/useProperties';

const NosBiens = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>({
    typeOffre: "all",
    type: "all",
    etat: "all",
    localite: "all",
    minPrice: "",
    maxPrice: "",
    // Filtres avancés
    hasElevator: false,
    hasParking: false,
    isFurnished: false,
    hasGarden: false,
    hasBalcony: false,
    hasTerrace: false,
    hasPool: false,
    hasSecurity: false,
    minRooms: "",
    maxRooms: "",
    minBathrooms: "",
    maxBathrooms: ""
  });
  const [visibleResidences, setVisibleResidences] = useState(9);
  const [forceUpdate, setForceUpdate] = useState(0);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { addToComparison, isInComparison } = useComparison();
  const navigate = useNavigate();
  const { properties, loading, error } = useProperties();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Appliquer les filtres depuis l'URL au chargement
  useEffect(() => {
    const urlFilters: FilterState = {
      typeOffre: searchParams.get("typeOffre") || "all",
      type: searchParams.get("type") || "all",
      etat: searchParams.get("etat") || "all",
      localite: searchParams.get("localite") || "all",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      // Filtres avancés
      hasElevator: searchParams.get("hasElevator") === "true",
      hasParking: searchParams.get("hasParking") === "true",
      isFurnished: searchParams.get("isFurnished") === "true",
      hasGarden: searchParams.get("hasGarden") === "true",
      hasBalcony: searchParams.get("hasBalcony") === "true",
      hasTerrace: searchParams.get("hasTerrace") === "true",
      hasPool: searchParams.get("hasPool") === "true",
      hasSecurity: searchParams.get("hasSecurity") === "true",
      minRooms: searchParams.get("minRooms") || "",
      maxRooms: searchParams.get("maxRooms") || "",
      minBathrooms: searchParams.get("minBathrooms") || "",
      maxBathrooms: searchParams.get("maxBathrooms") || ""
    };
    setFilters(urlFilters);
  }, [searchParams]);

  // Réinitialiser le nombre de biens affichés quand les filtres changent
  useEffect(() => {
    setVisibleResidences(9);
  }, [filters]);



  // Convertir les propriétés Supabase au format attendu par le composant
  const residences = properties.map(property => ({
    id: property.id,
    title: property.title,
    location: property.locality?.name || "Localité non spécifiée",
    description: property.description || "Aucune description disponible",
    image: property.image_url || "/placeholder.svg",
    typology: property.property_type?.name || "Non spécifié",
    status: property.status, // Garder le statut original pour le filtrage
    etat: "Neuf", // Valeur par défaut car pas dans la DB
    city: property.locality?.name || "Alger",
    price: property.prix_dinar || 0,
    surface: property.surface_m2 || 0,
    type: property.property_type?.name || "Appartement",
    // Nouveaux champs pour les cartes enrichies
    nb_rooms: property.nb_rooms,
    nb_bathrooms: property.nb_bathrooms,
    floor_number: property.floor_number,
    has_elevator: property.has_elevator,
    has_parking: property.has_parking,
    is_furnished: property.is_furnished,
    energy_class: property.energy_class,
    exact_address: property.exact_address,
    amenities: property.amenities || []
  }));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'lancement':
        return "bg-secondary/10 text-secondary border-secondary/20";
      case 'en_cours':
        return "bg-black/10 text-black border-black/20";
      case 'vendu':
        return "bg-green-500/10 text-green-500 border-green-500/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'lancement':
        return 'À vendre';
      case 'en_cours':
        return 'À louer';
      case 'vendu':
        return 'Vendu';
      default:
        return status;
    }
  };

  const filteredResidences = residences.filter(residence => {
    // Filtre par statut (typeOffre)
    if (filters.typeOffre && filters.typeOffre !== "all" && residence.status !== filters.typeOffre) return false;

    // Filtre par type de propriété
    if (filters.type && filters.type !== "all" && residence.type.toLowerCase() !== filters.type.toLowerCase()) return false;

    // Filtre par état (pour l'instant, tous les biens sont "Neuf")
    if (filters.etat && filters.etat !== "all" && residence.etat.toLowerCase() !== filters.etat.toLowerCase()) return false;

    // Filtre par localité
    if (filters.localite && filters.localite !== "all" && residence.city.toLowerCase() !== filters.localite.toLowerCase()) return false;

    // Filtre par prix minimum
    if (filters.minPrice && residence.price < parseInt(filters.minPrice)) return false;

    // Filtre par prix maximum
    if (filters.maxPrice && residence.price > parseInt(filters.maxPrice)) return false;

    // Filtres avancés - Équipements
    if (filters.hasElevator && !residence.has_elevator) return false;
    if (filters.hasParking && !residence.has_parking) return false;
    if (filters.isFurnished && !residence.is_furnished) return false;

    // Filtres avancés - Extérieurs (à implémenter selon les données disponibles)
    // if (filters.hasGarden && !residence.has_garden) return false;
    // if (filters.hasBalcony && !residence.has_balcony) return false;
    // if (filters.hasTerrace && !residence.has_terrace) return false;
    // if (filters.hasPool && !residence.has_pool) return false;
    // if (filters.hasSecurity && !residence.has_security) return false;

    // Filtres avancés - Pièces
    if (filters.minRooms && residence.nb_rooms && residence.nb_rooms < parseInt(filters.minRooms)) return false;
    if (filters.maxRooms && residence.nb_rooms && residence.nb_rooms > parseInt(filters.maxRooms)) return false;
    if (filters.minBathrooms && residence.nb_bathrooms && residence.nb_bathrooms < parseInt(filters.minBathrooms)) return false;
    if (filters.maxBathrooms && residence.nb_bathrooms && residence.nb_bathrooms > parseInt(filters.maxBathrooms)) return false;

    return true;
  });

  const displayedResidences = filteredResidences.slice(0, visibleResidences);

  const loadMore = () => {
    setVisibleResidences(prev => prev + 6);
  };

  const handleFilterSearch = (newFilters: FilterState) => {
    setFilters(newFilters);
    setVisibleResidences(9); // Reset à 9 éléments
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />

      {/* Hero Section */}
      <AnimatedSection className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Nos Biens Immobiliers
          </motion.h1>
          <motion.p
            className="text-xl text-primary-foreground/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Découvrez notre sélection de propriétés exceptionnelles à Alger et dans toute l'Algérie
          </motion.p>
        </div>
      </AnimatedSection>

      {/* Filtres */}
      <AnimatedSection className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <PropertyFilters onSearch={handleFilterSearch} />
        </div>
      </AnimatedSection>

      {/* Liste des biens */}
      <AnimatedSection className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Chargement des propriétés...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive mb-4">Erreur lors du chargement des propriétés</p>
              <p className="text-muted-foreground">{error}</p>
            </div>
          ) : residences.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Aucun bien disponible pour le moment</p>
              <Button onClick={() => window.location.reload()}>
                Actualiser
              </Button>
            </div>
          ) : (
            <>
              {/* Résultats de recherche */}
              <div className="mb-8">
                <motion.h2
                  className="text-2xl font-bold text-foreground mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {filteredResidences.length === residences.length
                    ? `${residences.length} bien${residences.length > 1 ? 's' : ''} disponible${residences.length > 1 ? 's' : ''}`
                    : `${filteredResidences.length} bien${filteredResidences.length > 1 ? 's' : ''} trouvé${filteredResidences.length > 1 ? 's' : ''} sur ${residences.length}`
                  }
                </motion.h2>
                {filteredResidences.length === 0 && (
                  <motion.p
                    className="text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    Aucun bien ne correspond à vos critères de recherche. Essayez de modifier vos filtres.
                  </motion.p>
                )}
              </div>

              {filteredResidences.length > 0 && (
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
                  {displayedResidences.map((residence, index) => (
                    <motion.div
                      key={residence.id}
                      initial={{ opacity: 0, y: 20, scale: 0.95, rotateX: -5 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.03,
                        ease: "easeOut"
                      }}
                      whileHover={{
                        y: -4,
                        scale: 1.01,
                        rotateX: 0.5,
                        rotateY: 0.2,
                        transition: {
                          duration: 0.15,
                          ease: "easeOut",
                          type: "spring",
                          stiffness: 200,
                          damping: 25
                        }
                      }}
                      whileTap={{
                        scale: 0.99,
                        y: -2,
                        rotateX: 0.2,
                        transition: {
                          duration: 0.08,
                          ease: "easeInOut"
                        }
                      }}
                      className="group cursor-pointer perspective-1000"
                      onClick={(e) => {
                        // Vérifier si le clic vient d'un bouton
                        const target = e.target as HTMLElement;
                        if (target.closest('button')) {
                          e.stopPropagation();
                          return;
                        }
                        navigate(`/bien/${residence.id}`);
                      }}
                    >
                      <div className="relative overflow-hidden rounded-xl bg-card border border-border shadow-lg hover:shadow-xl transition-all duration-200 transform-gpu">

                        <div className="relative overflow-hidden rounded-xl">
                          <motion.img
                            src={residence.image}
                            alt={residence.title}
                            className="w-full h-64 object-cover"
                            whileHover={{
                              scale: 1.05,
                              transition: { duration: 0.3, ease: "easeOut" }
                            }}
                          />

                          {/* Overlay dynamique */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-200" />

                          <div className="absolute top-4 left-4 z-20">
                            <motion.span
                              className={`px-3 py-1 rounded-full text-sm font-medium border shadow-lg ${getStatusColor(residence.status)}`}
                              whileHover={{
                                scale: 1.1,
                                y: -2,
                                transition: { duration: 0.15, ease: "easeOut" }
                              }}
                              whileTap={{ scale: 0.95 }}
                            >
                              {getStatusLabel(residence.status)}
                            </motion.span>
                          </div>

                          <div className="absolute top-4 right-4 flex gap-2 z-30">
                            <motion.div
                              whileHover={{
                                scale: 1.05,
                                y: -1,
                                transition: { duration: 0.15, ease: "easeOut" }
                              }}
                              whileTap={{ scale: 0.95 }}
                              className="p-1"
                            >
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  const propertyData = {
                                    id: residence.id,
                                    title: residence.title,
                                    price: residence.price,
                                    surface: residence.surface,
                                    location: residence.location,
                                    image: residence.image,
                                    type: residence.type
                                  };

                                  if (isFavorite(residence.id)) {
                                    removeFromFavorites(residence.id);
                                  } else {
                                    addToFavorites(propertyData);
                                  }
                                  setForceUpdate(prev => prev + 1);
                                }}
                                className="w-10 h-10 p-0 rounded-full bg-card/95 hover:bg-card border border-border/50 text-foreground hover:text-secondary transition-all duration-200 shadow-lg hover:shadow-xl"
                              >
                                <Heart className={`w-5 h-5 ${isFavorite(residence.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                              </Button>
                            </motion.div>

                            <motion.div
                              whileHover={{
                                scale: 1.05,
                                y: -1,
                                transition: { duration: 0.15, ease: "easeOut" }
                              }}
                              whileTap={{ scale: 0.95 }}
                              className="p-1"
                            >
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  const propertyData = {
                                    id: residence.id,
                                    title: residence.title,
                                    price: residence.price,
                                    surface: residence.surface,
                                    location: residence.location,
                                    image: residence.image,
                                    type: residence.type,
                                    status: residence.status,
                                    etat: residence.etat
                                  };

                                  addToComparison(propertyData);
                                  setForceUpdate(prev => prev + 1);
                                }}
                                disabled={isInComparison(residence.id)}
                                className="w-10 h-10 p-0 rounded-full bg-card/95 hover:bg-card border border-border/50 text-foreground hover:text-secondary transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <BarChart3 className={`w-5 h-5 ${isInComparison(residence.id) ? "text-secondary" : "text-muted-foreground"}`} />
                              </Button>
                            </motion.div>
                          </div>

                          {residence.price > 0 && (
                            <motion.div
                              className="absolute bottom-4 left-4 bg-secondary text-black px-3 py-1 rounded-full text-sm font-semibold shadow-xl z-20"
                              whileHover={{
                                scale: 1.1,
                                y: -2,
                                transition: { duration: 0.15, ease: "easeOut" }
                              }}
                              whileTap={{ scale: 0.95 }}
                            >
                              {formatCurrency(residence.price)}
                            </motion.div>
                          )}
                        </div>

                        <div className="p-6 relative z-10 flex flex-col h-full">
                          <motion.h3
                            className="text-xl font-bold mb-2 text-foreground group-hover:text-secondary transition-colors duration-200 line-clamp-2"
                            whileHover={{
                              x: 2,
                              transition: { duration: 0.15, ease: "easeOut" }
                            }}
                          >
                            {residence.title}
                          </motion.h3>

                          <div className="flex items-center text-muted-foreground mb-3">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span className="text-sm">{residence.location}</span>
                          </div>

                          {/* Informations essentielles */}
                          <div className="grid grid-cols-2 gap-3 mb-4 flex-grow">
                            <div className="flex items-center">
                              <Home className="h-4 w-4 mr-2 text-gray-500" />
                              <span className="text-sm font-medium">{residence.surface}m²</span>
                            </div>
                            <div className="flex items-center">
                              <span className="text-sm font-medium">{residence.type}</span>
                            </div>
                          </div>

                          {/* Équipements bonus (max 2) */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {residence.amenities && residence.amenities.length > 0 ? (
                              <>
                                {residence.amenities.slice(0, 2).map(amenity => (
                                  <Badge key={amenity.id} variant="secondary" className="text-xs">
                                    {amenity.name}
                                  </Badge>
                                ))}
                                {residence.amenities.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    ...
                                  </Badge>
                                )}
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground">Aucun équipement</span>
                            )}
                          </div>

                          {/* Bouton voir détails */}
                          <div className="mt-auto">
                            <motion.div
                              whileHover={{
                                scale: 1.05,
                                y: -2,
                                transition: { duration: 0.15, ease: "easeOut" }
                              }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full border-secondary/30 text-secondary hover:bg-secondary hover:text-black transition-all duration-200 shadow-lg hover:shadow-xl"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  navigate(`/bien/${residence.id}`);
                                }}
                              >
                                Voir détails
                              </Button>
                            </motion.div>
                          </div>
                        </div>

                        {/* Indicateur de cliquabilité subtil */}
                        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                          <motion.div
                            className="w-2 h-2 bg-secondary rounded-full shadow-lg"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.7, 1, 0.7]
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Bouton "Voir plus" */}
              {visibleResidences < filteredResidences.length && (
                <motion.div
                  className="text-center mt-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Button onClick={loadMore} size="lg" className="bg-primary hover:bg-primary/90">
                    Voir plus de biens
                  </Button>
                </motion.div>
              )}
            </>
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

export default NosBiens;