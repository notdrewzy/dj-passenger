import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

const AUTH_KEY = 'passengerdj.auth';

const initialDeck = {
  track: null,
  isPlaying: false,
  volume: 1,
  tempo: 1,
  eq: { low: 0, mid: 0, high: 0 },
};

const useAppStore = create((set, get) => ({
  deckMode: 'Beginner', // Beginner | Intermediate | Pro
  crossfader: 0.5,
  auth: {
    accessToken: null,
    expiresAt: 0,
  },
  deckA: { ...initialDeck },
  deckB: { ...initialDeck },

  setDeckMode: (mode) => set({ deckMode: mode }),
  setCrossfader: (value) => set({ crossfader: value }),

  setDeckTrack: (deck, track) => set({ [deck]: { ...get()[deck], track } }),
  setDeckPlaying: (deck, isPlaying) => set({ [deck]: { ...get()[deck], isPlaying } }),
  setDeckVolume: (deck, volume) => set({ [deck]: { ...get()[deck], volume } }),
  setDeckTempo: (deck, tempo) => set({ [deck]: { ...get()[deck], tempo } }),
  setDeckEq: (deck, eq) => set({ [deck]: { ...get()[deck], eq: { ...get()[deck].eq, ...eq } } }),

  setAuth: (accessToken, expiresAt) => set({ auth: { accessToken, expiresAt } }),
  clearAuth: async () => {
    await SecureStore.deleteItemAsync(AUTH_KEY);
    set({ auth: { accessToken: null, expiresAt: 0 } });
  },

  setAuthFromStorage: async () => {
    try {
      const raw = await SecureStore.getItemAsync(AUTH_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.expiresAt && parsed.expiresAt > Date.now()) {
        set({ auth: { accessToken: parsed.accessToken, expiresAt: parsed.expiresAt } });
      }
    } catch (_) {}
  },

  persistAuth: async () => {
    const { auth } = get();
    try {
      await SecureStore.setItemAsync(AUTH_KEY, JSON.stringify(auth));
    } catch (_) {}
  }
}));

export default useAppStore;
