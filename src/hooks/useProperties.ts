import { useState, useEffect } from 'react';
import { supabase } from '../integrations/supabase/client';
import type { Tables } from '../integrations/supabase/types';

export type Property = Tables<'properties'>;
export type PropertyType = Tables<'property_types'>;
export type Locality = Tables<'localities'>;
export type Amenity = Tables<'amenities'>;

// Type étendu avec toutes les relations
export interface PropertyWithRelations extends Property {
  locality?: Locality | null;
  property_type?: PropertyType | null;
  amenities?: Amenity[];
}

interface UsePropertiesReturn {
  properties: PropertyWithRelations[];
  loading: boolean;
  error: string | null;
  refreshProperties: () => Promise<void>;
  addProperty: (property: Omit<Property, 'id' | 'created_at'>) => Promise<void>;
  updateProperty: (id: string, property: Partial<Property>) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  getPropertyById: (id: string) => PropertyWithRelations | undefined;
  getPropertyTypes: () => Promise<PropertyType[]>;
  getLocalities: () => Promise<Locality[]>;
  getAmenities: () => Promise<Amenity[]>;
}

export const useProperties = (): UsePropertiesReturn => {
  const [properties, setProperties] = useState<PropertyWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError(null);

      // Récupérer les propriétés
      const { data: propertiesData, error: propertiesError } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });

      if (propertiesError) {
        throw propertiesError;
      }

      if (!propertiesData) {
        setProperties([]);
        return;
      }

      // Récupérer les localités
      const { data: localitiesData, error: localitiesError } = await supabase
        .from('localities')
        .select('*');

      if (localitiesError) {
        throw localitiesError;
      }

      // Récupérer les types de propriétés
      const { data: propertyTypesData, error: propertyTypesError } = await supabase
        .from('property_types')
        .select('*');

      if (propertyTypesError) {
        throw propertyTypesError;
      }

      // Récupérer les équipements
      const { data: amenitiesData, error: amenitiesError } = await supabase
        .from('amenities')
        .select('*');

      if (amenitiesError) {
        throw amenitiesError;
      }

      // Récupérer les relations propriétés-équipements
      const { data: propertyAmenitiesData, error: propertyAmenitiesError } = await supabase
        .from('property_amenities')
        .select('property_id, amenity_id');

      if (propertyAmenitiesError) {
        throw propertyAmenitiesError;
      }

      // Créer des maps pour un accès rapide
      const localitiesMap = new Map(localitiesData?.map(l => [l.id, l]) || []);
      const propertyTypesMap = new Map(propertyTypesData?.map(pt => [pt.id, pt]) || []);
      const amenitiesMap = new Map(amenitiesData?.map(a => [a.id, a]) || []);

      // Créer un map des équipements par propriété
      const amenitiesByProperty = new Map<string, string[]>();
      propertyAmenitiesData?.forEach(pa => {
        if (!amenitiesByProperty.has(pa.property_id)) {
          amenitiesByProperty.set(pa.property_id, []);
        }
        amenitiesByProperty.get(pa.property_id)?.push(pa.amenity_id);
      });

      // Combiner les données
      const propertiesWithRelations: PropertyWithRelations[] = propertiesData.map(property => {
        const propertyAmenityIds = amenitiesByProperty.get(property.id) || [];
        const propertyAmenities = propertyAmenityIds
          .map(id => amenitiesMap.get(id))
          .filter(Boolean) as Amenity[];

        return {
          ...property,
          locality: property.locality_id ? localitiesMap.get(property.locality_id) || null : null,
          property_type: property.property_type_id ? propertyTypesMap.get(property.property_type_id) || null : null,
          amenities: propertyAmenities,
        };
      });

      setProperties(propertiesWithRelations);

      // Nettoyer les favoris des propriétés qui n'existent plus
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      const existingPropertyIds = new Set(propertiesWithRelations.map(p => p.id));
      const validFavorites = favorites.filter((fav: any) => existingPropertyIds.has(fav.id));

      if (validFavorites.length !== favorites.length) {
        localStorage.setItem('favorites', JSON.stringify(validFavorites));
        // Déclencher l'événement de mise à jour des favoris
        window.dispatchEvent(new CustomEvent('favoritesUpdated'));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement des propriétés');
    } finally {
      setLoading(false);
    }
  };

  const addProperty = async (property: Omit<Property, 'id' | 'created_at'>) => {
    try {
      setError(null);

      const { error: insertError } = await supabase
        .from('properties')
        .insert([property]);

      if (insertError) {
        throw insertError;
      }

      await fetchProperties();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l\'ajout de la propriété');
      throw err;
    }
  };

  const updateProperty = async (id: string, property: Partial<Property>) => {
    try {
      setError(null);

      const { error: updateError } = await supabase
        .from('properties')
        .update(property)
        .eq('id', id);

      if (updateError) {
        throw updateError;
      }

      await fetchProperties();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la modification de la propriété');
      throw err;
    }
  };

  const deleteProperty = async (id: string) => {
    try {
      setError(null);

      const { error: deleteError } = await supabase
        .from('properties')
        .delete()
        .eq('id', id);

      if (deleteError) {
        throw deleteError;
      }

      // Nettoyer les favoris de la propriété supprimée
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      const updatedFavorites = favorites.filter((fav: any) => fav.id !== id);
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));

      // Déclencher l'événement de mise à jour des favoris
      window.dispatchEvent(new CustomEvent('favoritesUpdated'));

      await fetchProperties();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de la propriété');
      throw err;
    }
  };

  const getPropertyById = (id: string): PropertyWithRelations | undefined => {
    return properties.find(property => property.id === id);
  };

  const getPropertyTypes = async (): Promise<PropertyType[]> => {
    try {
      const { data, error } = await supabase
        .from('property_types')
        .select('*')
        .order('name');

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Erreur lors du chargement des types de propriétés:', err);
      return [];
    }
  };

  const getLocalities = async (): Promise<Locality[]> => {
    try {
      const { data, error } = await supabase
        .from('localities')
        .select('*')
        .order('name');

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Erreur lors du chargement des localités:', err);
      return [];
    }
  };

  const getAmenities = async (): Promise<Amenity[]> => {
    try {
      const { data, error } = await supabase
        .from('amenities')
        .select('*')
        .order('category, name');

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Erreur lors du chargement des équipements:', err);
      return [];
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return {
    properties,
    loading,
    error,
    refreshProperties: fetchProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    getPropertyById,
    getPropertyTypes,
    getLocalities,
    getAmenities,
  };
}; 