import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, X, ChevronDown, ChevronUp } from "lucide-react";
import { useProperties } from "@/hooks/useProperties";
import { motion } from "framer-motion";

interface PropertyFiltersProps {
  onSearch?: (filters: FilterState) => void;
  className?: string;
}

export interface FilterState {
  typeOffre: string;
  type: string;
  etat: string;
  localite: string;
  minPrice: string;
  maxPrice: string;
  // Filtres avancés
  hasElevator: boolean;
  hasParking: boolean;
  isFurnished: boolean;
  hasGarden: boolean;
  hasBalcony: boolean;
  hasTerrace: boolean;
  hasPool: boolean;
  hasSecurity: boolean;
  minRooms: string;
  maxRooms: string;
  minBathrooms: string;
  maxBathrooms: string;
}

const PropertyFilters = ({ onSearch, className = "" }: PropertyFiltersProps) => {
  const navigate = useNavigate();
  const { getPropertyTypes, getLocalities, getAmenities } = useProperties();
  const [propertyTypes, setPropertyTypes] = useState<Array<{ id: string; name: string }>>([]);
  const [localities, setLocalities] = useState<Array<{ id: string; name: string }>>([]);
  const [amenities, setAmenities] = useState<Array<{ id: string; name: string; category: string | null }>>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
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

  // Charger les données pour les filtres
  useEffect(() => {
    const loadFilterData = async () => {
      try {
        const [types, locs, amens] = await Promise.all([
          getPropertyTypes(),
          getLocalities(),
          getAmenities()
        ]);
        setPropertyTypes(types);
        setLocalities(locs);
        setAmenities(amens);
      } catch (error) {
        console.error('Erreur lors du chargement des données de filtres:', error);
      }
    };

    loadFilterData();
  }, [getPropertyTypes, getLocalities, getAmenities]);

  const handleFilterChange = (key: keyof FilterState, value: string | boolean) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onSearch?.(newFilters);
  };

  const handleSearch = () => {
    // Créer les paramètres d'URL
    const searchParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "all" && value !== false) {
        searchParams.set(key, value.toString());
      }
    });

    // Rediriger vers la page nos-biens avec les filtres
    navigate(`/nos-biens?${searchParams.toString()}`);
  };

  const resetFilters = () => {
    const resetState = {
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
    };
    setFilters(resetState);
    onSearch?.(resetState);
    navigate('/nos-biens');
  };

  return (
    <div className={`bg-card p-6 rounded-xl shadow-lg border border-border ${className}`}>
      {/* Filtres de base */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-end mb-4">
        {/* Typologie */}
        <div className="space-y-2">
          <label className="text-white text-sm font-semibold block">Typologie</label>
          <Select value={filters.type} onValueChange={(value) => handleFilterChange("type", value)}>
            <SelectTrigger className="bg-background border-secondary/30 h-12 text-foreground hover:border-secondary transition-colors">
              <SelectValue placeholder="Sélectionner la typologie" />
            </SelectTrigger>
            <SelectContent className="max-h-60 bg-background z-50 border-secondary/30">
              <SelectItem value="all">Toutes les typologies</SelectItem>
              {propertyTypes.map((type) => (
                <SelectItem key={type.id} value={type.name.toLowerCase()}>
                  {type.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Statut */}
        <div className="space-y-2">
          <label className="text-white text-sm font-semibold block">Statut</label>
          <Select value={filters.typeOffre} onValueChange={(value) => handleFilterChange("typeOffre", value)}>
            <SelectTrigger className="bg-background border-secondary/30 h-12 text-foreground hover:border-secondary transition-colors">
              <SelectValue placeholder="Sélectionner le statut" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50 border-secondary/30">
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="lancement">À vendre</SelectItem>
              <SelectItem value="en_cours">À louer</SelectItem>
              <SelectItem value="vendu">Vendu</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Localité */}
        <div className="space-y-2">
          <label className="text-white text-sm font-semibold block">Localité</label>
          <Select value={filters.localite} onValueChange={(value) => handleFilterChange("localite", value)}>
            <SelectTrigger className="bg-background border-secondary/30 h-12 text-foreground hover:border-secondary transition-colors">
              <SelectValue placeholder="Sélectionner la localité" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50 border-secondary/30">
              <SelectItem value="all">Toutes les localités</SelectItem>
              {localities.map((locality) => (
                <SelectItem key={locality.id} value={locality.name.toLowerCase()}>
                  {locality.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* État */}
        <div className="space-y-2">
          <label className="text-white text-sm font-semibold block">État</label>
          <Select value={filters.etat} onValueChange={(value) => handleFilterChange("etat", value)}>
            <SelectTrigger className="bg-background border-secondary/30 h-12 text-foreground hover:border-secondary transition-colors">
              <SelectValue placeholder="Sélectionner l'état" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50 border-secondary/30">
              <SelectItem value="all">Tous les états</SelectItem>
              <SelectItem value="neuf">Neuf</SelectItem>
              <SelectItem value="rénové">Rénové</SelectItem>
              <SelectItem value="bon état">Bon état</SelectItem>
              <SelectItem value="à rénover">À rénover</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Prix minimum */}
        <div className="space-y-2">
          <label className="text-white text-sm font-semibold block">Prix min (€)</label>
          <Input
            type="number"
            placeholder="Prix minimum"
            value={filters.minPrice}
            onChange={(e) => handleFilterChange("minPrice", e.target.value)}
            className="bg-background border-secondary/30 h-12 text-foreground hover:border-secondary transition-colors"
          />
        </div>

        {/* Prix maximum */}
        <div className="space-y-2">
          <label className="text-white text-sm font-semibold block">Prix max (€)</label>
          <Input
            type="number"
            placeholder="Prix maximum"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
            className="bg-background border-secondary/30 h-12 text-foreground hover:border-secondary transition-colors"
          />
        </div>

        {/* Boutons */}
        <div className="flex gap-2">
          <Button
            onClick={handleSearch}
            className="bg-secondary hover:bg-secondary/90 text-black font-semibold h-12 flex-1 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Search className="w-4 h-4 mr-2" />
            Rechercher
          </Button>
          <Button
            onClick={resetFilters}
            variant="outline"
            className="border-secondary/30 text-secondary hover:bg-secondary hover:text-black h-12 px-3 transition-all duration-300"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bouton Recherche avancée */}
      <div className="flex justify-center mb-4">
        <Button
          onClick={() => setShowAdvanced(!showAdvanced)}
          variant="ghost"
          className="text-secondary hover:text-secondary/80 hover:bg-secondary/10 transition-all duration-300"
        >
          {showAdvanced ? (
            <>
              <ChevronUp className="w-4 h-4 mr-2" />
              Masquer la recherche avancée
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 mr-2" />
              Recherche avancée
            </>
          )}
        </Button>
      </div>

      {/* Filtres avancés */}
      {showAdvanced && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="border-t border-border pt-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Équipements */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-lg">Équipements</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="elevator"
                    checked={filters.hasElevator}
                    onCheckedChange={(checked) => handleFilterChange("hasElevator", checked as boolean)}
                  />
                  <label htmlFor="elevator" className="text-sm text-white cursor-pointer">
                    Ascenseur
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="parking"
                    checked={filters.hasParking}
                    onCheckedChange={(checked) => handleFilterChange("hasParking", checked as boolean)}
                  />
                  <label htmlFor="parking" className="text-sm text-white cursor-pointer">
                    Parking
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="furnished"
                    checked={filters.isFurnished}
                    onCheckedChange={(checked) => handleFilterChange("isFurnished", checked as boolean)}
                  />
                  <label htmlFor="furnished" className="text-sm text-white cursor-pointer">
                    Meublé
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="garden"
                    checked={filters.hasGarden}
                    onCheckedChange={(checked) => handleFilterChange("hasGarden", checked as boolean)}
                  />
                  <label htmlFor="garden" className="text-sm text-white cursor-pointer">
                    Jardin
                  </label>
                </div>
              </div>
            </div>

            {/* Extérieurs */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-lg">Extérieurs</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="balcony"
                    checked={filters.hasBalcony}
                    onCheckedChange={(checked) => handleFilterChange("hasBalcony", checked as boolean)}
                  />
                  <label htmlFor="balcony" className="text-sm text-white cursor-pointer">
                    Balcon
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terrace"
                    checked={filters.hasTerrace}
                    onCheckedChange={(checked) => handleFilterChange("hasTerrace", checked as boolean)}
                  />
                  <label htmlFor="terrace" className="text-sm text-white cursor-pointer">
                    Terrasse
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="pool"
                    checked={filters.hasPool}
                    onCheckedChange={(checked) => handleFilterChange("hasPool", checked as boolean)}
                  />
                  <label htmlFor="pool" className="text-sm text-white cursor-pointer">
                    Piscine
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="security"
                    checked={filters.hasSecurity}
                    onCheckedChange={(checked) => handleFilterChange("hasSecurity", checked as boolean)}
                  />
                  <label htmlFor="security" className="text-sm text-white cursor-pointer">
                    Sécurité
                  </label>
                </div>
              </div>
            </div>

            {/* Pièces */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-lg">Pièces</h3>
              <div className="space-y-3">
                <div className="space-y-2">
                  <label className="text-sm text-white">Chambres</label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={filters.minRooms}
                      onChange={(e) => handleFilterChange("minRooms", e.target.value)}
                      className="bg-background border-secondary/30 h-10 text-foreground"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={filters.maxRooms}
                      onChange={(e) => handleFilterChange("maxRooms", e.target.value)}
                      className="bg-background border-secondary/30 h-10 text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white">Salles de bain</label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={filters.minBathrooms}
                      onChange={(e) => handleFilterChange("minBathrooms", e.target.value)}
                      className="bg-background border-secondary/30 h-10 text-foreground"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={filters.maxBathrooms}
                      onChange={(e) => handleFilterChange("maxBathrooms", e.target.value)}
                      className="bg-background border-secondary/30 h-10 text-foreground"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Équipements dynamiques */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-lg">Autres équipements</h3>
              <div className="space-y-3 max-h-40 overflow-y-auto">
                {amenities
                  .filter(amenity => !['ascenseur', 'parking', 'jardin', 'balcon', 'terrasse', 'piscine', 'sécurité'].includes(amenity.name.toLowerCase()))
                  .map((amenity) => (
                    <div key={amenity.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={amenity.id}
                        checked={false}
                        onCheckedChange={() => { }} // À implémenter si nécessaire
                      />
                      <label htmlFor={amenity.id} className="text-sm text-white cursor-pointer">
                        {amenity.name}
                      </label>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PropertyFilters;