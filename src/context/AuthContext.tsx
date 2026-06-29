import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  signIn: (userData: User, token: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('sk_user');
      const storedToken = localStorage.getItem('sk_token');
      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (error) {
      console.error('Failed to restore auth session', error);
      localStorage.removeItem('sk_user');
      localStorage.removeItem('sk_token');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signIn = (userData: User, authToken: string) => {
    localStorage.setItem('sk_user', JSON.stringify(userData));
    localStorage.setItem('sk_token', authToken);
    setUser(userData);
    setToken(authToken);
  };

  const signOut = () => {
    localStorage.removeItem('sk_user');
    localStorage.removeItem('sk_token');
    setUser(null);
    setToken(null);
  };

  const value: AuthContextType = { user, token, isAuthenticated: !!user, signIn, signOut };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
