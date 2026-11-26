import { create } from 'zustand';
import api from '@localconnect/api-client';

export const useAdminAuthStore = create((set) => {
  const savedToken = typeof window !== 'undefined' ? localStorage.getItem('lc_admin_token') : null;
  const savedUser = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('lc_admin_user') || 'null') : null;

  if (savedToken) {
    api.setTokens(savedToken, localStorage.getItem('lc_admin_refresh_token'));
  }

  return {
    admin: savedUser,
    accessToken: savedToken,
    isAuthenticated: !!savedToken,

    setAdmin: (admin, tokens) => {
      if (tokens) {
        localStorage.setItem('lc_admin_token', tokens.accessToken);
        localStorage.setItem('lc_admin_refresh_token', tokens.refreshToken);
        api.setTokens(tokens.accessToken, tokens.refreshToken);
      }
      localStorage.setItem('lc_admin_user', JSON.stringify(admin));
      set({ admin, accessToken: tokens?.accessToken || null, isAuthenticated: true });
    },

    logout: () => {
      localStorage.removeItem('lc_admin_token');
      localStorage.removeItem('lc_admin_refresh_token');
      localStorage.removeItem('lc_admin_user');
      api.clearTokens();
      set({ admin: null, accessToken: null, isAuthenticated: false });
    },
  };
});
