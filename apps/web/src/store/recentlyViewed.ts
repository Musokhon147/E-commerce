import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface RecentlyViewedState {
  ids: string[];
  push: (id: string) => void;
  clear: () => void;
}

const MAX = 12;

export const useRecentlyViewed = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      ids: [],
      push: (id) =>
        set((s) => {
          const filtered = s.ids.filter((x) => x !== id);
          return { ids: [id, ...filtered].slice(0, MAX) };
        }),
      clear: () => set({ ids: [] }),
    }),
    { name: 'commerce-recently-viewed' },
  ),
);
