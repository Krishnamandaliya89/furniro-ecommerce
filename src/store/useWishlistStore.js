import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlist: [],
      
      addToWishlist: (product) => {
        const currentWishlist = get().wishlist;
        const exists = currentWishlist.find((item) => item.id === product.id);
        
        if (!exists) {
          set({ wishlist: [...currentWishlist, product] });
        }
      },
      
      removeFromWishlist: (productId) => {
        set({
          wishlist: get().wishlist.filter((item) => item.id !== productId),
        });
      },
      
      isInWishlist: (productId) => {
        return get().wishlist.some((item) => item.id === productId);
      },

      toggleWishlist: (product) => {
        if (get().isInWishlist(product.id)) {
          get().removeFromWishlist(product.id);
        } else {
          get().addToWishlist(product);
        }
      },

      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: 'furniro-wishlist-storage',
    }
  )
);
