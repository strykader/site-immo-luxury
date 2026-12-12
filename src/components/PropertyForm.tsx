import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useProperties, type PropertyWithRelations } from '@/hooks/useProperties';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

interface PropertyFormProps {
  property?: PropertyWithRelations;
  onSuccess?: () => void;
  onCancel?: () => void;
}

interface Amenity {
  id: string;
  name: string;
  icon: string | null;
  category: string | null;
}

interface PropertyType {
  id: string;
  name: string;
  description: string | null;
}

interface Locality {
  id: string;
  name: string;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({ property, onSuccess, onCancel }) => {
  const { addProperty, updateProperty, getPropertyTypes, getLocalities, getAmenities } = useProperties();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [propertyTypes, setPropertyTypes] = useState<PropertyType[]>([]);
  const [localities, setLocalities] = useState<Locality[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    title: property?.title || '',
    description: property?.description || '',
    prix_dinar: property?.prix_dinar || '',
    surface_m2: property?.surface_m2 || '',
    nb_pieces: property?.nb_pieces || '',
    nb_chambres: property?.nb_chambres || '',
    nb_sdb: property?.nb_sdb || '',
    status: property?.status || 'lancement',
    image_url: property?.image_url || '/placeholder.svg',
    locality_id: property?.locality_id || '',
    property_type_id: property?.property_type_id || '',
    exact_address: property?.exact_address || '',
    nb_rooms: property?.nb_rooms || '',
    nb_bathrooms: property?.nb_bathrooms || '',
    floor_number: property?.floor_number || '',
    has_elevator: property?.has_elevator || false,
    has_parking: property?.has_parking || false,
    year_built: property?.year_built || '',
    energy_class: property?.energy_class || '',
    is_furnished: property?.is_furnished || false,
    available_from: property?.available_from || '',
    contact_phone: property?.contact_phone || '',
    contact_email: property?.contact_email || '',
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [types, locs, amens] = await Promise.all([
          getPropertyTypes(),
          getLocalities(),
          getAmenities()
        ]);
        setPropertyTypes(types);
        setLocalities(locs);
        setAmenities(amens);

        // Charger les équipements sélectionnés si on édite une propriété
        if (property?.amenities) {
          setSelectedAmenities(property.amenities.map(a => a.id));
        }
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        toast.error('Erreur lors du chargement des données');
      }
    };

    loadData();
  }, [property, getPropertyTypes, getLocalities, getAmenities]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAmenityToggle = (amenityId: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenityId)
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const propertyData = {
        title: formData.title,
        description: formData.description,
        prix_dinar: parseFloat(formData.prix_dinar as string) || 0,
        surface_m2: parseFloat(formData.surface_m2 as string) || 0,
        nb_pieces: parseInt(formData.nb_pieces as string) || 0,
        nb_chambres: parseInt(formData.nb_chambres as string) || 0,
        nb_sdb: parseInt(formData.nb_sdb as string) || 0,
        status: formData.status,
        image_url: formData.image_url,
        locality_id: formData.locality_id || null,
        typology_id: null, // Champ requis mais non utilisé dans le nouveau système
        property_type_id: formData.property_type_id || null,
        exact_address: formData.exact_address,
        nb_rooms: parseInt(formData.nb_rooms as string) || 0,
        nb_bathrooms: parseInt(formData.nb_bathrooms as string) || 0,
        floor_number: parseInt(formData.floor_number as string) || 0,
        has_elevator: formData.has_elevator,
        has_parking: formData.has_parking,
        year_built: parseInt(formData.year_built as string) || null,
        energy_class: formData.energy_class,
        is_furnished: formData.is_furnished,
        available_from: formData.available_from || null,
        contact_phone: formData.contact_phone,
        contact_email: formData.contact_email,
        updated_at: null,
      };

      if (property) {
        await updateProperty(property.id, propertyData);

        // Gérer les équipements pour la mise à jour
        if (selectedAmenities.length > 0) {
          // Supprimer les anciens équipements
          await supabase
            .from('property_amenities')
            .delete()
            .eq('property_id', property.id);

          // Ajouter les nouveaux équipements
          const amenityRelations = selectedAmenities.map(amenityId => ({
            property_id: property.id,
            amenity_id: amenityId
          }));

          await supabase
            .from('property_amenities')
            .insert(amenityRelations);
        }

        toast.success('Propriété mise à jour avec succès');
        onSuccess?.();
      } else {
        await addProperty(propertyData);

        // Récupérer l'ID de la propriété nouvellement créée
        const { data: newProperty, error: fetchError } = await supabase
          .from('properties')
          .select('id')
          .eq('title', propertyData.title)
          .eq('prix_dinar', propertyData.prix_dinar)
          .eq('surface_m2', propertyData.surface_m2)
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (fetchError) {
          console.error('Erreur lors de la récupération de la nouvelle propriété:', fetchError);
        } else if (newProperty && selectedAmenities.length > 0) {
          // Gérer les équipements pour la nouvelle propriété
          const amenityRelations = selectedAmenities.map(amenityId => ({
            property_id: newProperty.id,
            amenity_id: amenityId
          }));

          await supabase
            .from('property_amenities')
            .insert(amenityRelations);
        }

        toast.success('Propriété ajoutée avec succès');
        onSuccess?.();
      }

      onSuccess?.();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      toast.error('Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  const groupedAmenities = amenities.reduce((acc, amenity) => {
    const category = amenity.category || 'other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(amenity);
    return acc;
  }, {} as Record<string, Amenity[]>);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informations de base</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Titre *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="status">Statut</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lancement">Lancement</SelectItem>
                  <SelectItem value="en_cours">En cours</SelectItem>
                  <SelectItem value="livré">Livré</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="prix_dinar">Prix (DA) *</Label>
              <Input
                id="prix_dinar"
                type="number"
                value={formData.prix_dinar}
                onChange={(e) => handleInputChange('prix_dinar', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="surface_m2">Surface (m²) *</Label>
              <Input
                id="surface_m2"
                type="number"
                value={formData.surface_m2}
                onChange={(e) => handleInputChange('surface_m2', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="year_built">Année de construction</Label>
              <Input
                id="year_built"
                type="number"
                value={formData.year_built}
                onChange={(e) => handleInputChange('year_built', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Type et localisation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="property_type">Type de bien *</Label>
              <Select value={formData.property_type_id} onValueChange={(value) => handleInputChange('property_type_id', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map(type => (
                    <SelectItem key={type.id} value={type.id}>
                      {type.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="locality">Localité *</Label>
              <Select value={formData.locality_id} onValueChange={(value) => handleInputChange('locality_id', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une localité" />
                </SelectTrigger>
                <SelectContent>
                  {localities.map(locality => (
                    <SelectItem key={locality.id} value={locality.id}>
                      {locality.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="exact_address">Adresse exacte</Label>
            <Input
              id="exact_address"
              value={formData.exact_address}
              onChange={(e) => handleInputChange('exact_address', e.target.value)}
              placeholder="Ex: 123 Rue des Palmiers, Hydra, Alger"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Caractéristiques</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="nb_pieces">Nombre de pièces</Label>
              <Input
                id="nb_pieces"
                type="number"
                value={formData.nb_pieces}
                onChange={(e) => handleInputChange('nb_pieces', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="nb_rooms">Nombre de chambres</Label>
              <Input
                id="nb_rooms"
                type="number"
                value={formData.nb_rooms}
                onChange={(e) => handleInputChange('nb_rooms', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="nb_bathrooms">Nombre de salles de bain</Label>
              <Input
                id="nb_bathrooms"
                type="number"
                value={formData.nb_bathrooms}
                onChange={(e) => handleInputChange('nb_bathrooms', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="floor_number">Étage</Label>
              <Input
                id="floor_number"
                type="number"
                value={formData.floor_number}
                onChange={(e) => handleInputChange('floor_number', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="energy_class">Classe énergétique</Label>
              <Select value={formData.energy_class} onValueChange={(value) => handleInputChange('energy_class', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une classe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A">A</SelectItem>
                  <SelectItem value="B">B</SelectItem>
                  <SelectItem value="C">C</SelectItem>
                  <SelectItem value="D">D</SelectItem>
                  <SelectItem value="E">E</SelectItem>
                  <SelectItem value="F">F</SelectItem>
                  <SelectItem value="G">G</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="available_from">Disponible à partir de</Label>
              <Input
                id="available_from"
                type="date"
                value={formData.available_from}
                onChange={(e) => handleInputChange('available_from', e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="has_elevator"
                checked={formData.has_elevator}
                onCheckedChange={(checked) => handleInputChange('has_elevator', checked)}
              />
              <Label htmlFor="has_elevator">Ascenseur</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="has_parking"
                checked={formData.has_parking}
                onCheckedChange={(checked) => handleInputChange('has_parking', checked)}
              />
              <Label htmlFor="has_parking">Parking</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="is_furnished"
                checked={formData.is_furnished}
                onCheckedChange={(checked) => handleInputChange('is_furnished', checked)}
              />
              <Label htmlFor="is_furnished">Meublé</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Équipements et plus</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(groupedAmenities).map(([category, categoryAmenities]) => (
              <div key={category}>
                <h4 className="font-medium mb-2 capitalize">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {categoryAmenities.map(amenity => (
                    <div key={amenity.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={amenity.id}
                        checked={selectedAmenities.includes(amenity.id)}
                        onCheckedChange={() => handleAmenityToggle(amenity.id)}
                      />
                      <Label htmlFor={amenity.id} className="text-sm">
                        {amenity.name}
                      </Label>
                    </div>
                  ))}
                </div>
                <Separator className="mt-4" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact_phone">Téléphone de contact</Label>
              <Input
                id="contact_phone"
                value={formData.contact_phone}
                onChange={(e) => handleInputChange('contact_phone', e.target.value)}
                placeholder="+213 770 123 456"
              />
            </div>
            <div>
              <Label htmlFor="contact_email">Email de contact</Label>
              <Input
                id="contact_email"
                type="email"
                value={formData.contact_email}
                onChange={(e) => handleInputChange('contact_email', e.target.value)}
                placeholder="contact@hydraluxury.com"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Sauvegarde...' : property ? 'Mettre à jour' : 'Ajouter'}
        </Button>
      </div>
    </form>
  );
}; 