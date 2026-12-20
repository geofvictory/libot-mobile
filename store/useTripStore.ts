import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type SpotSource = 'map' | 'tiktok' | 'instagram';

export interface TripItem {
  id: string;
  name: string;
  category: string;
  note: string;
  // Optional social video fields (matches TikTok Display API fields)
  source?: SpotSource;
  embedUrl?: string;
  thumbnailUrl?: string;
}

interface TripState {
  savedSpots: TripItem[];
  addSpot: (spot: TripItem) => void;
  removeSpot: (id: string) => void;
}

export const useTripStore = create<TripState>()(
  persist(
    (set) => ({
      savedSpots: [],
      addSpot: (spot) =>
        set((state) => ({
          savedSpots: state.savedSpots.some((s) => s.id === spot.id)
            ? state.savedSpots
            : [...state.savedSpots, spot],
        })),
      removeSpot: (id) =>
        set((state) => ({
          savedSpots: state.savedSpots.filter((s) => s.id !== id),
        })),
    }),
    {
      name: 'libot-trip-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);