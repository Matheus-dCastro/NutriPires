import { useCallback, useEffect, useState } from 'react';
import {
  getCurrentAdminSession,
  signInDemo,
  signInWithGoogle,
  signOutAdmin,
  subscribeToAuthChanges,
} from '../services/authService';
import type { AdminSession } from '../types/portfolio';

export function useAuth() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getCurrentAdminSession().then(({ session: initial, error }) => {
      if (!active) return;
      setSession(initial);
      setAuthError(error);
      setLoading(false);
    });

    const unsubscribe = subscribeToAuthChanges((nextSession, error) => {
      if (!active) return;
      setSession(nextSession);
      setAuthError(error);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const loginWithGoogle = useCallback(async () => {
    setAuthError(null);
    const { error } = await signInWithGoogle();
    if (error) setAuthError(error);
  }, []);

  const loginDemo = useCallback((email?: string) => {
    setAuthError(null);
    const demoSession = signInDemo(email);
    setSession(demoSession);
  }, []);

  const logout = useCallback(async () => {
    await signOutAdmin();
    setSession(null);
    setAuthError(null);
  }, []);

  return {
    session,
    isAdmin: Boolean(session),
    loading,
    authError,
    clearError: () => setAuthError(null),
    loginWithGoogle,
    loginDemo,
    logout,
  };
}
