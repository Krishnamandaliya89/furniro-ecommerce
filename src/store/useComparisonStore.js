import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useComparisonStore = create(
  persist(
    (set, get) => ({
      comparisonList: [],
      
      addToComparison: (product) => {
        const list = get().comparisonList;
        if (list.length >= 4) {
          alert("You can compare up to 4 products at a time.");
          return;
        }
        if (!list.find((p) => p.id === product.id)) {
          set({ comparisonList: [...list, product] });
        }
      },
      
      removeFromComparison: (productId) => {
        set({
          comparisonList: get().comparisonList.filter((p) => p.id !== productId),
        });
      },
      
      clearComparison: () => set({ comparisonList: [] }),
    }),
    {
      name: 'furniro-comparison-storage',
    }
  )
);
