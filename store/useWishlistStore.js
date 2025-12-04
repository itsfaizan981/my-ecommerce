import create from 'zustand';

export const useWishlistStore = create((set) => ({
  items: [],
  addToWishlist: (product) =>
    set((state) => ({
      items: state.items.find((p) => p._id === product._id)
        ? state.items
        : [...state.items, product],
    })),
  removeFromWishlist: (_id) =>
    set((state) => ({
      items: state.items.filter((p) => p._id !== _id),
    })),
  clearWishlist: () => set({ items: [] }),
}));
