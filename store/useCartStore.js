import create from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  addToCart: (product) =>
    set((state) => ({
      items: state.items.find((p) => p._id === product._id)
        ? state.items
        : [...state.items, { ...product, qty: 1 }],
    })),
  removeFromCart: (_id) =>
    set((state) => ({
      items: state.items.filter((p) => p._id !== _id),
    })),
  clearCart: () => set({ items: [] }),
}));
