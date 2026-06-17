'use client';

/**
 * context/AuthContext.tsx
 * Firebase Authentication context provider.
 * Exposes user state and auth methods to all child components.
 */

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User as FirebaseUser } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, signInWithGoogle, registerWithEmail, loginWithEmail, logoutUser } from '@/lib/firebase';

interface AuthContextType {
  user: FirebaseUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<FirebaseUser | undefined>;
  registerWithEmail: (email: string, password: string) => Promise<FirebaseUser | undefined>;
  loginWithEmail: (email: string, password: string) => Promise<FirebaseUser | undefined>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    signInWithGoogle: async () => {
      const result = await signInWithGoogle();
      return result?.user;
    },
    registerWithEmail: async (email, password) => {
      const result = await registerWithEmail(email, password);
      return result?.user;
    },
    loginWithEmail: async (email, password) => {
      const result = await loginWithEmail(email, password);
      return result?.user;
    },
    logout: () => logoutUser(),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to consume the AuthContext.
 * Must be used inside <AuthProvider>.
 */
export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
