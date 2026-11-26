import { create } from 'zustand';
import api from '@localconnect/api-client';

export const useAuthStore = create((set) => {
  // Check if session token exists in localStorage
  const savedToken = typeof window !== 'undefined' ? localStorage.getItem('lc_access_token') : null;
  const savedUser = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('lc_user') || 'null') : null;

  if (savedToken) {
    api.setTokens(savedToken, localStorage.getItem('lc_refresh_token'));
  }

  return {
    user: savedUser,
    accessToken: savedToken,
    isAuthenticated: !!savedToken,
    selectedCity: 'Madurai',
    selectedLocality: 'All Localities',

    setUser: (user, tokens) => {
      if (tokens) {
        localStorage.setItem('lc_access_token', tokens.accessToken);
        localStorage.setItem('lc_refresh_token', tokens.refreshToken);
        api.setTokens(tokens.accessToken, tokens.refreshToken);
      }
      localStorage.setItem('lc_user', JSON.stringify(user));
      set({ user, accessToken: tokens?.accessToken || null, isAuthenticated: true });
    },

    logout: async () => {
      try {
        await api.logout();
      } catch (err) {
        // ignore
      }
      localStorage.removeItem('lc_access_token');
      localStorage.removeItem('lc_refresh_token');
      localStorage.removeItem('lc_user');
      api.clearTokens();
      set({ user: null, accessToken: null, isAuthenticated: false });
    },

    setLocality: (locality) => set({ selectedLocality: locality }),
  };
});
