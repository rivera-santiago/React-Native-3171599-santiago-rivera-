import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Route } from '../types';

interface SavedState {
  savedRoutes: Route[];
  addRoute: (route: Route) => void;
  removeRoute: (routeId: string) => void;
  clearSaved: () => void;
}

export const useSavedStore = create<SavedState>()(
  persist(
    (set) => ({
      savedRoutes: [],
      addRoute: (route) =>
        set((state) => {
          if (state.savedRoutes.some((r) => r.id === route.id)) return state;
          return { savedRoutes: [...state.savedRoutes, route] };
        }),
      removeRoute: (routeId) =>
        set((state) => ({
          savedRoutes: state.savedRoutes.filter((r) => r.id !== routeId),
        })),
      clearSaved: () => set({ savedRoutes: [] }),
    }),
    {
      name: 'saved-routes-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
