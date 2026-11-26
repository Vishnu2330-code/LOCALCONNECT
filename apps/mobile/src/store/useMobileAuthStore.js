import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const STORAGE_KEY_TOKEN = 'lc_mobile_token';
const STORAGE_KEY_USER = 'lc_mobile_user';

export const useMobileAuthStore = create((set) => ({
  user: null,
  token: null,
  role: 'customer', // 'customer' or 'provider'
  language: 'en', // 'en' or 'ta'
  isReady: false,

  initAuth: async () => {
    try {
      let savedToken = null;
      let savedUser = null;

      if (Platform.OS !== 'web') {
        savedToken = await SecureStore.getItemAsync(STORAGE_KEY_TOKEN);
        const userStr = await SecureStore.getItemAsync(STORAGE_KEY_USER);
        if (userStr) savedUser = JSON.parse(userStr);
      }

      set({
        token: savedToken,
        user: savedUser,
        role: savedUser?.role || 'customer',
        isReady: true,
      });
    } catch (e) {
      set({ isReady: true });
    }
  },

  setAuth: async (user, token) => {
    try {
      if (Platform.OS !== 'web' && token) {
        await SecureStore.setItemAsync(STORAGE_KEY_TOKEN, token);
        await SecureStore.setItemAsync(STORAGE_KEY_USER, JSON.stringify(user));
      }
    } catch (e) {}

    set({ user, token, role: user?.role || 'customer' });
  },

  setLanguage: (lang) => set({ language: lang }),

  logout: async () => {
    try {
      if (Platform.OS !== 'web') {
        await SecureStore.deleteItemAsync(STORAGE_KEY_TOKEN);
        await SecureStore.deleteItemAsync(STORAGE_KEY_USER);
      }
    } catch (e) {}

    set({ user: null, token: null });
  },
}));
