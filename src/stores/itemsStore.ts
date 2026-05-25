import { create } from 'zustand';
import { Route } from '../types';
import { MOCK_ROUTES } from '../data/mockData';

interface ItemsState {
  routes: Route[];
  setRoutes: (routes: Route[]) => void;
}

export const useItemsStore = create<ItemsState>((set) => ({
  routes: MOCK_ROUTES,
  setRoutes: (routes) => set({ routes }),
}));
