import React, { createContext, useContext, useState } from 'react';
import {
  AuthUser,
  clearStoredSession,
  getStoredSession,
  signInDemoPreview,
  signInWithCredentials,
} from '../services/authService';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string, remember?: boolean) => Promise<AuthUser>;
  signInAsDemo: () => Promise<AuthUser>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredSession());

  const signIn = async (email: string, password: string, remember = true) => {
    const loggedIn = await signInWithCredentials({ email, password, remember });
    setUser(loggedIn);
    return loggedIn;
  };

  const signInAsDemo = async () => {
    const loggedIn = await signInDemoPreview();
    setUser(loggedIn);
    return loggedIn;
  };

  const signOut = () => {
    clearStoredSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signIn,
        signInAsDemo,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
