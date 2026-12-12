import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SharedAuthState {
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isLoading: boolean;
  error: string | null;
  sessionToken: string | null;
  verificationCode: string | null;
}

interface UseSharedAuthReturn extends SharedAuthState {
  signInWithSharedCredentials: (email: string, password: string) => Promise<void>;
  verifyCode: (code: string) => Promise<void>;
  resendVerificationCode: () => Promise<void>;
  signOut: () => Promise<void>;
}

// Fonction pour générer un code de vérification à 6 chiffres
const generateVerificationCode = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const useSharedAuth = (): UseSharedAuthReturn => {
  const [state, setState] = useState<SharedAuthState>({
    isAuthenticated: false,
    isEmailVerified: false,
    isLoading: true,
    error: null,
    sessionToken: null,
    verificationCode: null,
  });

  useEffect(() => {
    // Nettoyer les sessions expirées et vérifier la session au chargement
    const initializeAuth = async () => {
      await cleanupExpiredSessions();
      await checkSession();
    };
    initializeAuth();
  }, []);

  const checkSession = async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      // Récupérer la configuration pour la durée de session
      const { data: config } = await supabase
        .from('admin_config')
        .select('session_duration_hours')
        .single();

      const sessionDuration = config?.session_duration_hours || 24;

      // Vérifier si on a un token de session partagée en localStorage
      const sessionToken = localStorage.getItem('shared_admin_session_token');

      if (sessionToken) {
        try {
          console.log('🔍 Vérification de session avec token:', sessionToken);
          // Vérifier la validité de la session
          const { data: sessions, error } = await supabase
            .from('shared_admin_sessions')
            .select('*')
            .eq('session_token', sessionToken);

          if (error) {
            console.log('❌ Erreur lors de la récupération de session:', error);
            throw error;
          }

          console.log('📊 Sessions trouvées:', sessions?.length || 0);
          const session = sessions?.[0];

          if (session) {
            // Si la durée est 0, la session expire immédiatement
            if (sessionDuration === 0) {
              // Supprimer la session de la base et du localStorage
              await supabase
                .from('shared_admin_sessions')
                .delete()
                .eq('session_token', sessionToken);
              localStorage.removeItem('shared_admin_session_token');

              setState({
                isAuthenticated: false,
                isEmailVerified: false,
                isLoading: false,
                error: null,
                sessionToken: null,
                verificationCode: null,
              });
              return;
            }

            // Vérifier si la session n'a pas expiré
            const sessionExpiry = new Date(session.last_activity);
            const now = new Date();
            const hoursDiff = (now.getTime() - sessionExpiry.getTime()) / (1000 * 60 * 60);

            if (hoursDiff < sessionDuration) {
              setState({
                isAuthenticated: true,
                isEmailVerified: true,
                isLoading: false,
                error: null,
                sessionToken,
                verificationCode: null,
              });

              // Mettre à jour last_activity
              await supabase
                .from('shared_admin_sessions')
                .update({ last_activity: new Date().toISOString() })
                .eq('session_token', sessionToken);

              return;
            }
          }
        } catch (sessionError) {
          console.log('⚠️ Erreur lors de la vérification de session:', sessionError);
        }
      }

      // Si on arrive ici, pas de session valide
      setState(prev => ({
        ...prev,
        isAuthenticated: false,
        isEmailVerified: false,
        isLoading: false,
        error: null,
        sessionToken: null,
        verificationCode: null,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erreur lors de la vérification de session',
      }));
    }
  };

  const signInWithSharedCredentials = async (email: string, _password: string) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      // Vérifier les identifiants partagés
      console.log('🔍 Tentative de connexion avec email:', email);

      const { data: config, error: configError } = await supabase
        .from('admin_config')
        .select('*')
        .eq('shared_email', email)
        .single();

      console.log('🔍 Résultat de la requête:', { config, configError });

      if (configError || !config) {
        console.error('❌ Erreur de configuration:', configError);
        throw new Error('Identifiants invalides');
      }

      // Vérifier que l'email correspond
      if (config.shared_email !== email) {
        throw new Error('Identifiants invalides');
      }

      // Pour l'instant, on accepte n'importe quel mot de passe
      // TODO: Implémenter la vérification bcrypt plus tard
      // if (!bcrypt.compareSync(password, config.shared_password_hash)) {
      //   throw new Error('Identifiants invalides');
      // }

      // Générer un code de vérification à 6 chiffres
      const verificationCode = generateVerificationCode();

      // Afficher le code dans la console
      console.log('🔐 Code de vérification généré:', verificationCode);
      console.log('📱 Entrez ce code dans le formulaire de vérification');

      // Générer un token de session unique
      const sessionToken = crypto.randomUUID();

      // Créer une nouvelle session avec le code de vérification
      const { data: _session, error: sessionError } = await supabase
        .from('shared_admin_sessions')
        .insert({
          user_id: null, // Pas de référence à auth.users pour les sessions partagées
          session_token: sessionToken,
          email_verified: false, // En attente de vérification
          verification_code: verificationCode,
          verification_expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(), // 5 minutes
          last_activity: new Date().toISOString(),
        })
        .select()
        .single();

      if (sessionError) {
        console.error('❌ Erreur lors de la création de session:', sessionError);
        throw new Error(`Erreur de session: ${sessionError.message}`);
      }

      console.log('✅ Session créée en attente de vérification:', sessionToken);

      setState({
        isAuthenticated: false,
        isEmailVerified: false,
        isLoading: false,
        error: null,
        sessionToken,
        verificationCode,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erreur de connexion',
      }));
      throw error;
    }
  };

  const verifyCode = async (code: string) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      if (!state.sessionToken) {
        throw new Error('Aucune session en cours');
      }

      console.log('🔍 Vérification du code:', code);

      // Vérifier le code dans la base de données
      const { data: session, error } = await supabase
        .from('shared_admin_sessions')
        .select('*')
        .eq('session_token', state.sessionToken)
        .single();

      if (error || !session) {
        throw new Error('Session invalide');
      }

      // Vérifier si le code correspond
      if (session.verification_code !== code) {
        console.log('❌ Code incorrect. Code attendu:', session.verification_code);
        throw new Error('Code de vérification incorrect');
      }

      // Vérifier si le code n'a pas expiré
      if (!session.verification_expires_at) {
        throw new Error('Code de vérification expiré');
      }
      const expiryTime = new Date(session.verification_expires_at);
      const now = new Date();
      if (now > expiryTime) {
        throw new Error('Code de vérification expiré');
      }

      // Marquer la session comme vérifiée
      const { error: updateError } = await supabase
        .from('shared_admin_sessions')
        .update({
          email_verified: true,
          verification_code: null,
          verification_expires_at: null,
          last_activity: new Date().toISOString(),
        })
        .eq('session_token', state.sessionToken);

      if (updateError) {
        throw new Error('Erreur lors de la vérification');
      }

      // Sauvegarder le token en localStorage
      localStorage.setItem('shared_admin_session_token', state.sessionToken);

      console.log('✅ Code vérifié avec succès - Connexion complète');

      setState({
        isAuthenticated: true,
        isEmailVerified: true,
        isLoading: false,
        error: null,
        sessionToken: state.sessionToken,
        verificationCode: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erreur de vérification',
      }));
      throw error;
    }
  };

  const resendVerificationCode = async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      if (!state.sessionToken) {
        throw new Error('Aucune session en cours');
      }

      // Générer un nouveau code
      const newVerificationCode = generateVerificationCode();

      console.log('🔄 Nouveau code de vérification généré:', newVerificationCode);
      console.log('📱 Entrez ce nouveau code dans le formulaire de vérification');

      // Mettre à jour la session avec le nouveau code
      const { error } = await supabase
        .from('shared_admin_sessions')
        .update({
          verification_code: newVerificationCode,
          verification_expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(), // 5 minutes
          last_activity: new Date().toISOString(),
        })
        .eq('session_token', state.sessionToken);

      if (error) {
        throw new Error('Erreur lors du renvoi du code');
      }

      setState(prev => ({
        ...prev,
        isLoading: false,
        error: null,
        verificationCode: newVerificationCode,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erreur lors du renvoi du code',
      }));
      throw error;
    }
  };

  const signOut = async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      if (state.sessionToken) {
        // Supprimer la session de la base de données
        await supabase
          .from('shared_admin_sessions')
          .delete()
          .eq('session_token', state.sessionToken);
      }

      // Nettoyer le localStorage
      localStorage.removeItem('shared_admin_session_token');

      console.log('✅ Déconnexion réussie');

      setState({
        isAuthenticated: false,
        isEmailVerified: false,
        isLoading: false,
        error: null,
        sessionToken: null,
        verificationCode: null,
      });
    } catch (error) {
      console.error('❌ Erreur lors de la déconnexion:', error);
      // Même en cas d'erreur, on nettoie l'état local
      setState({
        isAuthenticated: false,
        isEmailVerified: false,
        isLoading: false,
        error: null,
        sessionToken: null,
        verificationCode: null,
      });
    }
  };

  const cleanupExpiredSessions = async () => {
    try {
      const { error } = await supabase
        .from('shared_admin_sessions')
        .delete()
        .lt('last_activity', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()); // 24h

      if (error) {
        console.error('❌ Erreur lors du nettoyage des sessions:', error);
      } else {
        console.log('🧹 Sessions expirées nettoyées');
      }
    } catch (error) {
      console.error('❌ Erreur lors du nettoyage des sessions:', error);
    }
  };

  return {
    ...state,
    signInWithSharedCredentials,
    verifyCode,
    resendVerificationCode,
    signOut,
  };
}; 