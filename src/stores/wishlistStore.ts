import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ShopifyProduct } from '@/lib/shopify';

interface WishlistStore {
  wishlist: ShopifyProduct[];
  toggleWishlist: (product: ShopifyProduct) => void;
  isInWishlist: (id: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishlist: [],
      toggleWishlist: (product) => {
        const { wishlist } = get();
        const exists = wishlist.some((p) => p.node.id === product.node.id);
        if (exists) {
          set({ wishlist: wishlist.filter((p) => p.node.id !== product.node.id) });
        } else {
          set({ wishlist: [...wishlist, product] });
        }
      },
      isInWishlist: (id) => {
        return get().wishlist.some((p) => p.node.id === id);
      },
      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: 'nomad-wishlist',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
