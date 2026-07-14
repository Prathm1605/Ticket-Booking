import { create } from 'zustand';
import { clearAuthStorage } from '../utils/auth-storage';
import { clearAllQueries } from '../../../shared/lib/queryCache';

/**
 * Global Authentication Store (Zustand)
 * Single source of truth for auth state across the application.
 */
export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isInitialized: false,

  // Set the current user upon login or session restore
  setUser: (user) => set({
    user,
    isAuthenticated: !!user,
  }),

  // Mark the app as initialized after the first session check
  setInitialized: (status = true) => set({
    isInitialized: status,
  }),

  // Fully clear the authentication session
  clearSession: () => {
    clearAuthStorage();
    clearAllQueries(); // Purge React Query cache
    set({
      user: null,
      isAuthenticated: false,
    });
  },
}));
