import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(persist(
  (set, get) => ({
    items: [],
    addItem: (product) => {
      const items = get().items
      const existing = items.find(i => i._id === product._id)
      if (existing) {
        set({ items: items.map(i => i._id === product._id ? { ...i, qty: i.qty + 1 } : i) })
      } else {
        set({ items: [...items, { ...product, qty: 1 }] })
      }
    },
    removeItem: (id) => set({ items: get().items.filter(i => i._id !== id) }),
    updateQty: (id, qty) => {
      if (qty < 1) {
        set({ items: get().items.filter(i => i._id !== id) })
        return
      }
      set({ items: get().items.map(i => i._id === id ? { ...i, qty } : i) })
    },
    clear: () => set({ items: [] }),
    total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
  }),
  { name: 'cart-storage' }
))
