import { create } from 'zustand';
import type { User, AuthResponse } from '../types/auth';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuth: (response: AuthResponse) => void;
  updateUser: (user: User) => void;
  clearAuth: () => void;
}

const STORAGE_KEY_ACCESS = 'scms_access_token';
const STORAGE_KEY_REFRESH = 'scms_refresh_token';
const STORAGE_KEY_USER = 'scms_user_profile';

const loadInitialState = () => {
  try {
    const accessToken = localStorage.getItem(STORAGE_KEY_ACCESS);
    const refreshToken = localStorage.getItem(STORAGE_KEY_REFRESH);
    const userStr = localStorage.getItem(STORAGE_KEY_USER);
    const user = userStr ? (JSON.parse(userStr) as User) : null;

    return {
      accessToken,
      refreshToken,
      user,
      isAuthenticated: Boolean(accessToken && user),
    };
  } catch {
    return { accessToken: null, refreshToken: null, user: null, isAuthenticated: false };
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  ...loadInitialState(),

  setAuth: (response: AuthResponse) => {
    localStorage.setItem(STORAGE_KEY_ACCESS, response.accessToken);
    localStorage.setItem(STORAGE_KEY_REFRESH, response.refreshToken);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(response.user));

    set({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
      user: response.user,
      isAuthenticated: true,
    });
  },

  updateUser: (user: User) => {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    set({ user });
  },

  clearAuth: () => {
    localStorage.removeItem(STORAGE_KEY_ACCESS);
    localStorage.removeItem(STORAGE_KEY_REFRESH);
    localStorage.removeItem(STORAGE_KEY_USER);

    set({
      accessToken: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,
    });
  },
}));
