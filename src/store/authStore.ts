import { create } from 'zustand';

interface AuthStore {
  token: string | null;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: sessionStorage.getItem('token'),
  login: () => {
    sessionStorage.setItem('token', 'fake-token');
    set({ token: 'fake-token' });
  },
  logout: () => {
    sessionStorage.removeItem('token');
    set({ token: null });
  },
}));