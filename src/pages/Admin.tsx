import React, { useState } from 'react';
import { useSharedAuth } from '@/hooks/useSharedAuth';
import { useProperties, type PropertyWithRelations } from '@/hooks/useProperties';
import { SharedAuthForm } from '@/components/SharedAuthForm';
import { PropertyForm } from '@/components/PropertyForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  Plus,
  Edit,
  Trash2,
  LogOut,
  Eye,
  Home,
  Building2,
  MapPin,
  DollarSign
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Property } from '@/hooks/useProperties';

const Admin: React.FC = () => {
  const { isAuthenticated, isEmailVerified, signOut } = useSharedAuth();
  const {
    properties,
    loading,
    error,
    addProperty,
    updateProperty,
    deleteProperty,
    refreshProperties
  } = useProperties();

  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState<PropertyWithRelations | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (err) {
      console.error('Erreur lors de la déconnexion:', err);
    }
  };

  const handleFormSuccess = async () => {
    // Rafraîchir la liste des propriétés
    await refreshProperties();
    setShowForm(false);
    setEditingProperty(null);
    setSuccessMessage('Propriété sauvegardée avec succès !');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleDeleteProperty = async (id: string) => {
    try {
      await deleteProperty(id);
      setSuccessMessage('Propriété supprimée avec succès !');

      // Rafraîchir la liste des propriétés
      await refreshProperties();

      // Nettoyer les favoris de la propriété supprimée (double sécurité)
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      const updatedFavorites = favorites.filter((fav: any) => fav.id !== id);
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
      window.dispatchEvent(new CustomEvent('favoritesUpdated'));

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'lancement':
        return 'bg-blue-500';
      case 'en_cours':
        return 'bg-yellow-500';
      case 'livré':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-DZ', {
      style: 'currency',
      currency: 'DZD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Si l'utilisateur n'est pas connecté, afficher le formulaire d'authentification partagée
  if (!isAuthenticated || !isEmailVerified) {
    return <SharedAuthForm onSuccess={() => { }} />;
  }

  // Si on affiche le formulaire d'ajout/modification
  if (showForm || editingProperty) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Button variant="outline" onClick={() => {
              setShowForm(false);
              setEditingProperty(null);
            }}>
              ← Retour à l'administration
            </Button>
            <Button variant="outline" onClick={() => navigate('/')}>
              <Home className="h-4 w-4 mr-2" />
              Accueil
            </Button>
          </div>

          <PropertyForm
            property={editingProperty || undefined}
            onSuccess={handleFormSuccess}
            onCancel={() => {
              setShowForm(false);
              setEditingProperty(null);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Administration</h1>
              <p className="text-muted-foreground">
                Connecté avec les identifiants partagés de l'agence
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate('/')}>
                <Home className="h-4 w-4 mr-2" />
                Accueil
              </Button>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Messages de succès/erreur */}
        {successMessage && (
          <Alert className="mb-6">
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total propriétés</p>
                  <p className="text-2xl font-bold">{properties.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">En lancement</p>
                  <p className="text-2xl font-bold">
                    {properties.filter(p => p.status === 'lancement').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-muted-foreground">En cours</p>
                  <p className="text-2xl font-bold">
                    {properties.filter(p => p.status === 'en_cours').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Livrés</p>
                  <p className="text-2xl font-bold">
                    {properties.filter(p => p.status === 'livré').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Gestion des propriétés</h2>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Ajouter une propriété
          </Button>
        </div>

        {/* Table des propriétés */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des propriétés</CardTitle>
            <CardDescription>
              Gérez vos propriétés immobilières
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <p>Chargement...</p>
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Aucune propriété trouvée</p>
                <Button
                  onClick={() => setShowForm(true)}
                  className="mt-2"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter la première propriété
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Image</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Localité</TableHead>
                      <TableHead>Typologie</TableHead>
                      <TableHead>Prix</TableHead>
                      <TableHead>Surface</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {properties.map((property) => (
                      <TableRow key={property.id}>
                        <TableCell>
                          {property.image_url ? (
                            <img
                              src={property.image_url}
                              alt={property.title}
                              className="w-12 h-12 object-cover rounded"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-muted rounded flex items-center justify-center">
                              <Building2 className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{property.title}</p>
                            {property.description && (
                              <p className="text-sm text-muted-foreground truncate max-w-xs">
                                {property.description}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {property.locality?.name || 'Non spécifiée'}
                        </TableCell>
                        <TableCell>
                          {property.typology?.name || 'Non spécifiée'}
                        </TableCell>
                        <TableCell>
                          {property.prix_dinar ? formatCurrency(property.prix_dinar) : 'N/A'}
                        </TableCell>
                        <TableCell>
                          {property.surface_m2 ? `${property.surface_m2} m²` : 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(property.status)}>
                            {property.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setEditingProperty(property)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Êtes-vous sûr de vouloir supprimer la propriété "{property.title}" ?
                                    Cette action est irréversible.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDeleteProperty(property.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Supprimer
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin; 