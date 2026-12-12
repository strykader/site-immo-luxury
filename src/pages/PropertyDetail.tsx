import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, Ruler, DollarSign, Phone, Mail, Calendar, Heart, Share2, BarChart3, Users, Home, Bath, Car, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useComparison } from '@/components/ComparisonSystem';
import { useFavorites } from '@/components/FavoritesSystem';
import { useProperties, type PropertyWithRelations } from '@/hooks/useProperties';

interface PropertyDetailData {
  id: string;
  title: string;
  description?: string;
  surface: number;
  price: number;
  status: string;
  image: string;
  location: string;
  type: string;
  etat: string;
  city: string;
  // Nouveaux champs détaillés
  nb_pieces?: number;
  nb_rooms?: number;
  nb_bathrooms?: number;
  floor_number?: number | null;
  has_elevator?: boolean;
  has_parking?: boolean;
  year_built?: number;
  energy_class?: string;
  is_furnished?: boolean;
  available_from?: string;
  exact_address?: string;
  amenities?: Array<{ id: string; name: string }>;
  contact_phone?: string;
  contact_email?: string;
}

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<PropertyDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToComparison, isInComparison } = useComparison();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { properties, loading: propertiesLoading, getPropertyById } = useProperties();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;

      try {
        // Attendre que les propriétés soient chargées
        if (propertiesLoading) return;

        const foundProperty = getPropertyById(id);

        if (foundProperty) {
          // Convertir la propriété Supabase au format attendu
          const propertyData: PropertyDetailData = {
            id: foundProperty.id,
            title: foundProperty.title,
            description: foundProperty.description || undefined,
            surface: foundProperty.surface_m2 || 0,
            price: foundProperty.prix_dinar || 0,
            status: foundProperty.status === 'lancement' ? 'À vendre' :
              foundProperty.status === 'en_cours' ? 'À louer' : 'Vendu',
            image: foundProperty.image_url || '/placeholder.svg',
            location: foundProperty.locality?.name || 'Localité non spécifiée',
            type: foundProperty.property_type?.name || 'Appartement',
            etat: 'Neuf', // Valeur par défaut
            city: foundProperty.locality?.name || 'Alger',
            // Nouveaux champs détaillés
            nb_pieces: foundProperty.nb_pieces,
            nb_rooms: foundProperty.nb_rooms,
            nb_bathrooms: foundProperty.nb_bathrooms,
            floor_number: foundProperty.floor_number,
            has_elevator: foundProperty.has_elevator,
            has_parking: foundProperty.has_parking,
            year_built: foundProperty.year_built,
            energy_class: foundProperty.energy_class,
            is_furnished: foundProperty.is_furnished,
            available_from: foundProperty.available_from,
            exact_address: foundProperty.exact_address,
            amenities: foundProperty.amenities || [],
            contact_phone: foundProperty.contact_phone,
            contact_email: foundProperty.contact_email
          };
          setProperty(propertyData);
        } else {
          // Propriété non trouvée
          setProperty(null);
        }
      } catch (error) {
        console.error('Erreur lors du chargement de la propriété:', error);
        setProperty(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id, properties, propertiesLoading, getPropertyById]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'À vendre':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'À louer':
        return 'bg-black/10 text-black border-black/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const handleAddToComparison = () => {
    if (property) {
      const propertyData = {
        id: property.id,
        title: property.title,
        price: property.price,
        surface: property.surface,
        location: property.location,
        image: property.image,
        type: property.type,
        status: property.status,
        etat: property.etat
      };
      addToComparison(propertyData);
    }
  };

  const handleToggleFavorite = () => {
    if (property) {
      const propertyData = {
        id: property.id,
        title: property.title,
        price: property.price,
        surface: property.surface,
        location: property.location,
        image: property.image,
        type: property.type
      };

      if (isFavorite(property.id)) {
        removeFromFavorites(property.id);
      } else {
        addToFavorites(propertyData);
      }
    }
  };

  if (propertiesLoading || loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <motion.main
          className="container mx-auto px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-secondary border-t-transparent rounded-full"
            />
          </div>
        </motion.main>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <motion.main
          className="container mx-auto px-4 py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Propriété non trouvée</h2>
                  <p className="text-muted-foreground mb-6">Cette propriété n'existe pas ou a été supprimée.</p>
                  <Link to="/nos-biens">
                    <Button className="bg-secondary hover:bg-secondary/90 text-black">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Retour à la liste
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />

      <motion.main
        className="container mx-auto px-4 py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Bouton retour */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link to="/nos-biens">
            <Button variant="outline" className="border-secondary/30 text-secondary hover:bg-secondary hover:text-black transition-all duration-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la liste
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="aspect-video rounded-lg overflow-hidden bg-card border border-border shadow-lg">
              {property.image ? (
                <motion.img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-muted">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Aucune image disponible
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Informations */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Titre et localisation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h1 className="text-3xl font-bold mb-2 text-foreground">{property.title}</h1>
              <div className="flex items-center text-muted-foreground mb-4">
                <MapPin className="w-4 h-4 mr-2" />
                {property.location}
              </div>
              <motion.div
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(property.status)}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                {property.status}
              </motion.div>
            </motion.div>

            {/* Statistiques principales */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-card border-border hover:border-secondary/30 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <div className="font-semibold text-foreground">Type</div>
                    <div className="text-muted-foreground">{property.type}</div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-card border-border hover:border-secondary/30 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <Ruler className="w-5 h-5 mx-auto mb-1 text-secondary" />
                    <div className="font-semibold text-foreground">{property.surface} m²</div>
                    <div className="text-sm text-muted-foreground">Surface</div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-card border-border hover:border-secondary/30 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-5 h-5 mx-auto mb-1 text-secondary" />
                    <div className="font-semibold text-secondary">{formatPrice(property.price)}</div>
                    <div className="text-sm text-muted-foreground">Prix</div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-card border-border hover:border-secondary/30 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <Users className="w-5 h-5 mx-auto mb-1 text-secondary" />
                    <div className="font-semibold text-foreground">
                      {property.nb_rooms || 'Information non disponible'}
                    </div>
                    <div className="text-sm text-muted-foreground">Chambres</div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Actions */}
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={handleToggleFavorite}
                  className="bg-card hover:bg-card/80 text-foreground border border-border hover:border-secondary/30 transition-all duration-300"
                >
                  <Heart className={`w-4 h-4 mr-2 ${isFavorite(property.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                  {isFavorite(property.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={handleAddToComparison}
                  disabled={isInComparison(property.id)}
                  className="bg-secondary hover:bg-secondary/90 text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {isInComparison(property.id) ? 'Déjà comparé' : 'Ajouter à la comparaison'}
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button variant="outline" className="border-secondary/30 text-secondary hover:bg-secondary hover:text-black transition-all duration-300">
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager
                </Button>
              </motion.div>
            </motion.div>

            {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                    {property.description || 'Aucune description disponible'}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Caractéristiques détaillées */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Caractéristiques détaillées</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Nombre de pièces :</span>
                        <span className="text-muted-foreground">
                          {property.nb_pieces || 'Information non disponible'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Nombre de chambres :</span>
                        <span className="text-muted-foreground">
                          {property.nb_rooms || 'Information non disponible'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Nombre de salles de bain :</span>
                        <span className="text-muted-foreground">
                          {property.nb_bathrooms || 'Information non disponible'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Étage :</span>
                        <span className="text-muted-foreground">
                          {property.floor_number !== null ? `Étage ${property.floor_number}` : 'Information non disponible'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Année de construction :</span>
                        <span className="text-muted-foreground">
                          {property.year_built || 'Information non disponible'}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Ascenseur :</span>
                        <span className="text-muted-foreground">
                          {property.has_elevator ? 'Oui' : 'Non'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-border/50">
                        <span className="font-medium text-foreground">Parking :</span>
                        <span className="text-muted-foreground">
                          {property.has_parking ? 'Oui' : 'Non'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Meublé :</span>
                        <span className="text-muted-foreground">
                          {property.is_furnished ? 'Oui' : 'Non'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Classe énergétique :</span>
                        <span className="text-muted-foreground">
                          {property.energy_class || 'Information non disponible'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="font-medium text-foreground">Disponible à partir de :</span>
                        <span className="text-muted-foreground">
                          {property.available_from ? new Date(property.available_from).toLocaleDateString('fr-FR') : 'Information non disponible'}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Adresse exacte */}
            {property.exact_address && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Adresse exacte</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="w-5 h-5 mr-2" />
                      <span>{property.exact_address}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Équipements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Équipements</CardTitle>
                </CardHeader>
                <CardContent>
                  {property.amenities && property.amenities.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.map(amenity => (
                        <Badge key={amenity.id} variant="secondary" className="text-sm">
                          {amenity.name}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Aucun équipement renseigné</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Informations de contact */}
            {(property.contact_phone || property.contact_email) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Informations de contact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {property.contact_phone && (
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 text-secondary" />
                          <span className="text-muted-foreground">{property.contact_phone}</span>
                        </div>
                      )}
                      {property.contact_email && (
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-2 text-secondary" />
                          <span className="text-muted-foreground">{property.contact_email}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Intéressé par cette propriété ?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Contactez-nous pour plus d'informations ou pour organiser une visite.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link to="/contact">
                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-black transition-all duration-300">
                          <Phone className="w-4 h-4 mr-2" />
                          Appeler
                        </Button>
                      </Link>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link to="/contact">
                        <Button variant="outline" className="w-full border-secondary/30 text-secondary hover:bg-secondary hover:text-black transition-all duration-300">
                          <Mail className="w-4 h-4 mr-2" />
                          Email
                        </Button>
                      </Link>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link to="/contact">
                        <Button variant="outline" className="w-full border-secondary/30 text-secondary hover:bg-secondary hover:text-black transition-all duration-300">
                          <Calendar className="w-4 h-4 mr-2" />
                          RDV
                        </Button>
                      </Link>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.main>

      <Footer />
    </div>
  );
};

export default PropertyDetail;