'use client';

/**
 * context/AuthContext.jsx
 * Firebase Authentication context provider.
 * Exposes user state and auth methods to all child components.
 */

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, signInWithGoogle, registerWithEmail, loginWithEmail, logoutUser } from '@/lib/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    signInWithGoogle: async () => {
      const result = await signInWithGoogle();
      return result.user;
    },
    registerWithEmail: async (email, password) => {
      const result = await registerWithEmail(email, password);
      return result.user;
    },
    loginWithEmail: async (email, password) => {
      const result = await loginWithEmail(email, password);
      return result.user;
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
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
