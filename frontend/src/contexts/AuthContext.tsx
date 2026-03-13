import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (userData: User, token: string) => void;
  logout: () => void;
  loading: boolean;
  showAuthLoader: boolean;
  setShowAuthLoader: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthLoader, setShowAuthLoader] = useState(false);

  const logout = useCallback(async () => {
    try {
      const { userAPI } = await import('../services/api');
      await userAPI.logout();
    } catch {
      // Ignore — on déconnecte quand même côté client
    }
    setUser(null);
  }, []);

  // Vérifier l'authentification au chargement (via cookie httpOnly)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { userAPI } = await import('../services/api');
        const response = await userAPI.getProfile();
        if (response.success && response.user) {
          setUser(response.user);
        }
      } catch {
        // Pas de session valide — l'utilisateur n'est pas connecté
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = (userData: User, _token: string) => {
    // Le token est dans un cookie httpOnly, pas besoin de stocker quoi que ce soit
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, showAuthLoader, setShowAuthLoader }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};
