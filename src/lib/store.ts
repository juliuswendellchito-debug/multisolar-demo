import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from './products'

export interface CartItem {
  product: Product
  quantity: number
}

interface CartStore {
  items: CartItem[]
  wishlist: Set<string>
  cartOpen: boolean

  addItem: (product: Product) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void
  toggleWishlist: (id: string) => void
  setCartOpen: (open: boolean) => void

  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: new Set<string>(),
      cartOpen: false,

      addItem: (product) => {
        const existing = get().items.find((i) => i.product.id === product.id)
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          }))
        } else {
          set((state) => ({ items: [...state.items, { product, quantity: 1 }] }))
        }
      },

      removeItem: (id) => {
        set((state) => ({ items: state.items.filter((i) => i.product.id !== id) }))
      },

      updateQty: (id, qty) => {
        if (qty <= 0) {
          get().removeItem(id)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === id ? { ...i, quantity: qty } : i
          ),
        }))
      },

      clearCart: () => set({ items: [] }),

      toggleWishlist: (id) => {
        set((state) => {
          const next = new Set(state.wishlist)
          if (next.has(id)) {
            next.delete(id)
          } else {
            next.add(id)
          }
          return { wishlist: next }
        })
      },

      setCartOpen: (open) => set({ cartOpen: open }),

      total: () =>
        get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),

      itemCount: () =>
        get().items.reduce((acc, i) => acc + i.quantity, 0),
    }),
    {
      name: 'multi-solar-cart',
      // Zustand persist does not natively handle Set — serialise manually
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name)
          if (!str) return null
          const parsed = JSON.parse(str)
          if (parsed.state?.wishlist) {
            parsed.state.wishlist = new Set(parsed.state.wishlist)
          }
          return parsed
        },
        setItem: (name, value) => {
          const toStore = {
            ...value,
            state: {
              ...value.state,
              wishlist: Array.from(value.state.wishlist ?? []),
            },
          }
          localStorage.setItem(name, JSON.stringify(toStore))
        },
        removeItem: (name) => localStorage.removeItem(name),
      },
    }
  )
)
