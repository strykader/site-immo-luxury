import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Eye, EyeOff, Mail, ArrowLeft, CheckCircle, Shield } from 'lucide-react';
import { useSharedAuth } from '@/hooks/useSharedAuth';

interface SharedAuthFormProps {
  onSuccess?: () => void;
}

export const SharedAuthForm: React.FC<SharedAuthFormProps> = ({
  onSuccess
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<'login' | 'verification' | 'success'>('login');

  const {
    isAuthenticated,
    isEmailVerified,
    isLoading,
    error,
    verifyCode,
    resendVerificationCode,
    signInWithSharedCredentials,
  } = useSharedAuth();

  useEffect(() => {
    if (isAuthenticated && isEmailVerified) {
      setStep('success');
      onSuccess?.();
    }
  }, [isAuthenticated, isEmailVerified, onSuccess]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log('🔄 Tentative de connexion...');
      await signInWithSharedCredentials(email, password);
      console.log('✅ Connexion réussie, passage à l\'étape de vérification');
      setStep('verification');
    } catch (error) {
      console.log('❌ Erreur de connexion:', error);
      // L'erreur est gérée par le hook
    }
  };

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await verifyCode(verificationCode);
      setStep('success');
    } catch (error) {
      // L'erreur est gérée par le hook
    }
  };

  const handleResendCode = async () => {
    try {
      await resendVerificationCode();
    } catch (error) {
      // L'erreur est gérée par le hook
    }
  };

  const goBackToLogin = () => {
    setStep('login');
    setVerificationCode('');
  };

  const handleAccessAdmin = () => {
    // Rediriger vers la page d'administration
    window.location.href = '/admin';
  };

  // Si l'utilisateur est complètement authentifié, ne rien afficher
  if (isAuthenticated && isEmailVerified && step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-green-600">
              Authentification Validée
            </CardTitle>
            <CardDescription>
              Votre identité a été vérifiée avec succès. Vous pouvez maintenant accéder au panel d'administration.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>Accès sécurisé autorisé</span>
            </div>
            <Button
              onClick={handleAccessAdmin}
              className="w-full bg-green-600 hover:bg-green-700"
              size="lg"
            >
              <Shield className="mr-2 h-4 w-4" />
              Accéder à l'Administration
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Afficher l'étape de vérification si on est à cette étape OU si l'utilisateur est authentifié mais pas vérifié
  console.log('🔍 État actuel:', { step, isAuthenticated, isEmailVerified });
  if (step === 'verification' || (isAuthenticated && !isEmailVerified)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                console.log('Bouton "Retour" cliqué');
                goBackToLogin();
              }}
              className="absolute left-4 top-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
            <CardTitle className="text-2xl font-bold">
              Vérification par code
            </CardTitle>
            <CardDescription>
              Un code de vérification à 6 chiffres a été généré et affiché dans la console du navigateur
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleVerification} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-2">
                <Label htmlFor="verification-code">Code de vérification</Label>
                <Input
                  id="verification-code"
                  type="text"
                  placeholder="123456"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  maxLength={6}
                  required
                  disabled={isLoading}
                  className="text-center text-lg tracking-widest"
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || verificationCode.length !== 6}
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Vérifier le code
              </Button>
              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  onClick={handleResendCode}
                  disabled={isLoading}
                  className="text-sm"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Générer un nouveau code
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Afficher le formulaire de connexion
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            Connexion Administration
          </CardTitle>
          <CardDescription>
            Utilisez les identifiants partagés de l'équipe.
            Un code de vérification sera généré et affiché dans la console.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hydraluxury.com"
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mot de passe"
                  required
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !email || !password}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Se connecter
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}; 