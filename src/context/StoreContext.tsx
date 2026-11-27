import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import type { CartItem, CategoryBanner, Order, Product, ProductVariant } from '../types/store'

interface ToastMessage {
  id: number
  text: string
  tone?: 'default' | 'success' | 'error'
}

interface StoreContextValue {
  products: Product[]
  categories: CategoryBanner[]
  orders: Order[]
  loading: boolean
  refreshCatalog: () => Promise<void>
  refreshOrders: () => Promise<void>
  cart: CartItem[]
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void
  updateCartQuantity: (productId: string, variantId: string, quantity: number) => void
  removeFromCart: (productId: string, variantId: string) => void
  clearCart: () => void
  cartCount: number
  cartSubtotal: number
  promoCode: string
  setPromoCode: (code: string) => void
  discountRate: number
  discountAmount: number
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  notify: (text: string, tone?: 'default' | 'success' | 'error') => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const CART_STORAGE_KEY = 'lishe_cart_v1'
const WISHLIST_STORAGE_KEY = 'lishe_wishlist_v1'

const PROMO_CODES: Record<string, number> = {
  LISHE10: 0.1,
  WELCOME15: 0.15,
  ATELIER20: 0.2,
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<CategoryBanner[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      return saved ? (JSON.parse(saved) as CartItem[]) : []
    } catch {
      return []
    }
  })
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY)
      return saved ? (JSON.parse(saved) as string[]) : []
    } catch {
      return []
    }
  })

  const [cartOpen, setCartOpen] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const notify = useCallback((text: string, tone: 'default' | 'success' | 'error' = 'default') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, text, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const refreshCatalog = useCallback(async () => {
    try {
      const [cats, prods] = await Promise.all([api.getCategories(), api.getProducts()])
      setCategories(cats)
      setProducts(prods)
    } catch (err) {
      console.error('Failed to load catalog:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const refreshOrders = useCallback(async () => {
    try {
      const data = await api.getOrders()
      setOrders(data)
    } catch (err) {
      console.error('Failed to load orders:', err)
    }
  }, [])

  useEffect(() => {
    void refreshCatalog()
    void refreshOrders()
  }, [refreshCatalog, refreshOrders])

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      if (variant.stock <= 0) {
        notify('This selection is currently out of stock.', 'error')
        return
      }
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === variant.id
        )
        if (existingIdx > -1) {
          const updated = [...prev]
          const nextQty = Math.min(variant.stock, updated[existingIdx].quantity + quantity)
          updated[existingIdx] = { ...updated[existingIdx], quantity: nextQty, price: variant.price }
          return updated
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: variant.id,
            name: product.name,
            subtitle: product.subtitle,
            category: product.category,
            variantLabel: variant.label,
            price: variant.price,
            image: product.image,
            quantity: Math.min(variant.stock, quantity),
            maxStock: variant.stock,
          },
        ]
      })
      setCartOpen(true)
      notify(`Added ${product.name} (${variant.label}) to your bag`, 'success')
    },
    [notify]
  )

  const updateCartQuantity = useCallback((productId: string, variantId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
      }
      return prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity: Math.min(item.maxStock || 99, quantity) }
          : item
      )
    })
  }, [])

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.variantId === variantId)))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setPromoCode('')
  }, [])

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId)
        notify(exists ? 'Removed from saved rituals' : 'Saved to your wishlist', 'default')
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId]
      })
    },
    [notify]
  )

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart])
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  )
  const discountRate = useMemo(() => {
    const clean = promoCode.trim().toUpperCase()
    return PROMO_CODES[clean] || 0
  }, [promoCode])
  const discountAmount = useMemo(
    () => Math.round(cartSubtotal * discountRate * 100) / 100,
    [cartSubtotal, discountRate]
  )

  const value: StoreContextValue = {
    products,
    categories,
    orders,
    loading,
    refreshCatalog,
    refreshOrders,
    cart,
    cartOpen,
    setCartOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    promoCode,
    setPromoCode,
    discountRate,
    discountAmount,
    wishlist,
    toggleWishlist,
    notify,
  }

  return (
    <StoreContext.Provider value={value}>
      {children}
      {/* Floating luxury toast notifications */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-full border px-5 py-3 text-xs font-medium tracking-wide shadow-lg backdrop-blur-md transition-all ${
              toast.tone === 'error'
                ? 'border-[#B86E65] bg-[#4A2521]/95 text-[#FDF6F0]'
                : 'border-[#D8C1AE] bg-[#3A2618]/95 text-[#FBF7F3]'
            }`}
          >
            <span className="text-[#E5C29B]">✦</span>
            <span>{toast.text}</span>
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
