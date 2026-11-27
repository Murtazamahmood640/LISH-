import { defaultCategories, defaultOrders, defaultProducts } from '../data/defaultStore'
import type { CategoryBanner, CategorySlug, Order, Product } from '../types/store'

const JSON_HEADERS = { 'Content-Type': 'application/json' }
const FALLBACK_KEY = 'lishe_fallback_db_v1'

interface FallbackDb {
  categories: CategoryBanner[]
  products: Product[]
  orders: Order[]
  feedback: {
    id: string
    name: string
    email: string
    category: string
    rating: number
    title: string
    message: string
    createdAt: string
  }[]
  inquiries: {
    id: string
    name: string
    email: string
    topic: string
    message: string
    createdAt: string
  }[]
}

function readFallbackDb(): FallbackDb {
  try {
    const raw = localStorage.getItem(FALLBACK_KEY)
    if (raw) return JSON.parse(raw) as FallbackDb
  } catch {
    // ignore parse errors
  }
  const initial: FallbackDb = {
    categories: defaultCategories,
    products: defaultProducts,
    orders: defaultOrders,
    feedback: [],
    inquiries: [],
  }
  writeFallbackDb(initial)
  return initial
}

function writeFallbackDb(db: FallbackDb) {
  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(db))
  } catch {
    // ignore storage quota
  }
}

async function fetchJsonWithFallback<T>(
  url: string,
  init: RequestInit | undefined,
  fallbackFn: () => T
): Promise<T> {
  try {
    const res = await fetch(url, init)
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('application/json')) {
      return fallbackFn()
    }
    return (await res.json()) as T
  } catch {
    return fallbackFn()
  }
}

function slugify(input: string) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

export const api = {
  getCategories: () =>
    fetchJsonWithFallback<CategoryBanner[]>('/api/categories', undefined, () => {
      return readFallbackDb().categories
    }),

  updateCategory: (slug: CategorySlug, data: Partial<CategoryBanner>) =>
    fetchJsonWithFallback<CategoryBanner>(
      `/api/categories/${slug}`,
      { method: 'PUT', headers: JSON_HEADERS, body: JSON.stringify(data) },
      () => {
        const db = readFallbackDb()
        const idx = db.categories.findIndex((c) => c.slug === slug)
        if (idx === -1) throw new Error('Category not found')
        db.categories[idx] = { ...db.categories[idx], ...data, slug }
        writeFallbackDb(db)
        return db.categories[idx]
      }
    ),

  getProducts: (params?: { category?: string; search?: string }) => {
    const query = new URLSearchParams()
    if (params?.category) query.set('category', params.category)
    if (params?.search) query.set('search', params.search)
    const qs = query.toString()
    return fetchJsonWithFallback<Product[]>(
      `/api/products${qs ? `?${qs}` : ''}`,
      undefined,
      () => {
        let items = [...readFallbackDb().products]
        if (params?.category && params.category !== 'all') {
          items = items.filter((p) => p.category === params.category)
        }
        if (params?.search) {
          const q = params.search.toLowerCase()
          items = items.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.subtitle.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q)
          )
        }
        return items
      }
    )
  },

  getProduct: (idOrSlug: string) =>
    fetchJsonWithFallback<Product>(
      `/api/products/${encodeURIComponent(idOrSlug)}`,
      undefined,
      () => {
        const prod = readFallbackDb().products.find(
          (p) => p.id === idOrSlug || p.slug === idOrSlug
        )
        if (!prod) throw new Error('Product not found')
        return prod
      }
    ),

  createProduct: (data: Partial<Product>) =>
    fetchJsonWithFallback<Product>(
      '/api/products',
      { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(data) },
      () => {
        const db = readFallbackDb()
        const now = new Date().toISOString()
        const newProd: Product = {
          id: `prod-${Date.now()}`,
          slug: slugify(data.slug || data.name || `item-${Date.now()}`),
          name: data.name || 'Untitled Creation',
          subtitle: data.subtitle || '',
          category: (data.category as CategorySlug) || 'fragrance',
          collection: data.collection || 'Signature Collection',
          concentration: data.concentration,
          scentFamily: data.scentFamily,
          description: data.description || '',
          ritual: data.ritual || '',
          ingredients: data.ingredients || '',
          image: data.image || '/images/lishe-bottle-real.jpg',
          gallery: data.gallery || [data.image || '/images/lishe-bottle-real.jpg'],
          rating: 4.9,
          reviewCount: 12,
          featured: Boolean(data.featured),
          bestseller: Boolean(data.bestseller),
          isNew: Boolean(data.isNew),
          intensity: data.intensity,
          longevity: data.longevity,
          sillage: data.sillage,
          notes: data.notes,
          keyActives: data.keyActives,
          variants: data.variants || [],
          createdAt: now,
          updatedAt: now,
        }
        db.products.unshift(newProd)
        writeFallbackDb(db)
        return newProd
      }
    ),

  updateProduct: (id: string, data: Partial<Product>) =>
    fetchJsonWithFallback<Product>(
      `/api/products/${id}`,
      { method: 'PUT', headers: JSON_HEADERS, body: JSON.stringify(data) },
      () => {
        const db = readFallbackDb()
        const idx = db.products.findIndex((p) => p.id === id)
        if (idx === -1) throw new Error('Product not found')
        db.products[idx] = {
          ...db.products[idx],
          ...data,
          id,
          updatedAt: new Date().toISOString(),
        }
        writeFallbackDb(db)
        return db.products[idx]
      }
    ),

  deleteProduct: (id: string) =>
    fetchJsonWithFallback<{ deleted: boolean; id: string }>(
      `/api/products/${id}`,
      { method: 'DELETE' },
      () => {
        const db = readFallbackDb()
        db.products = db.products.filter((p) => p.id !== id)
        writeFallbackDb(db)
        return { deleted: true, id }
      }
    ),

  getOrders: () =>
    fetchJsonWithFallback<Order[]>('/api/orders', undefined, () => {
      return readFallbackDb().orders
    }),

  createOrder: (data: Omit<Order, 'id' | 'orderNumber' | 'status' | 'createdAt'>) =>
    fetchJsonWithFallback<Order>(
      '/api/orders',
      { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(data) },
      () => {
        const db = readFallbackDb()
        for (const item of data.items) {
          const prod = db.products.find((p) => p.id === item.productId)
          const variant = prod?.variants.find((v) => v.id === item.variantId)
          if (variant) variant.stock = Math.max(0, variant.stock - item.quantity)
        }
        const order: Order = {
          ...data,
          id: `ord-${Date.now()}`,
          orderNumber: `LSH-2026-${Math.floor(1050 + Math.random() * 8900)}`,
          status: 'Processing',
          createdAt: new Date().toISOString(),
        }
        db.orders.unshift(order)
        writeFallbackDb(db)
        return order
      }
    ),

  updateOrderStatus: (id: string, status: Order['status']) =>
    fetchJsonWithFallback<Order>(
      `/api/orders/${id}`,
      { method: 'PATCH', headers: JSON_HEADERS, body: JSON.stringify({ status }) },
      () => {
        const db = readFallbackDb()
        const idx = db.orders.findIndex((o) => o.id === id)
        if (idx === -1) throw new Error('Order not found')
        db.orders[idx].status = status
        writeFallbackDb(db)
        return db.orders[idx]
      }
    ),

  resetDemo: () =>
    fetchJsonWithFallback<{ ok: boolean }>('/api/admin/reset-demo', { method: 'POST' }, () => {
      writeFallbackDb({
        categories: defaultCategories,
        products: defaultProducts,
        orders: defaultOrders,
        feedback: [],
        inquiries: [],
      })
      return { ok: true }
    }),

  getFeedback: () =>
    fetchJsonWithFallback<FallbackDb['feedback']>('/api/feedback', undefined, () => {
      return readFallbackDb().feedback
    }),

  submitFeedback: (data: {
    name: string
    email?: string
    category: string
    rating: number
    title: string
    message: string
  }) =>
    fetchJsonWithFallback<FallbackDb['feedback'][number]>(
      '/api/feedback',
      { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(data) },
      () => {
        const db = readFallbackDb()
        const entry = {
          id: `fb-${Date.now()}`,
          name: data.name,
          email: data.email || '',
          category: data.category,
          rating: data.rating,
          title: data.title || 'Atelier Experience',
          message: data.message,
          createdAt: new Date().toISOString(),
        }
        db.feedback.unshift(entry)
        writeFallbackDb(db)
        return entry
      }
    ),

  submitInquiry: (data: { name: string; email: string; topic: string; message: string }) =>
    fetchJsonWithFallback<FallbackDb['inquiries'][number]>(
      '/api/inquiries',
      { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(data) },
      () => {
        const db = readFallbackDb()
        const entry = {
          id: `inq-${Date.now()}`,
          ...data,
          createdAt: new Date().toISOString(),
        }
        db.inquiries.unshift(entry)
        writeFallbackDb(db)
        return entry
      }
    ),
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
