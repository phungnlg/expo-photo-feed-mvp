import { create } from 'zustand';
import type { User } from '../models';
import * as backend from '../services/backend';

interface AuthState {
  user: User | null;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  hydrated: false,
  hydrate: async () => {
    const user = await backend.currentUser();
    set({ user, hydrated: true });
  },
  signIn: async (email, password) => {
    const user = await backend.signIn({ email, password });
    set({ user });
  },
  signUp: async (email, password, username) => {
    const user = await backend.signUp({ email, password, username });
    set({ user });
  },
  signOut: async () => {
    await backend.signOut();
    set({ user: null });
  },
}));
