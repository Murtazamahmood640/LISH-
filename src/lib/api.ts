import type { CategoryBanner, CategorySlug, Order, Product } from '../types/store'

const JSON_HEADERS = { 'Content-Type': 'application/json' }

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error || `HTTP ${res.status}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  getCategories: () => fetch('/api/categories').then((r) => handleResponse<CategoryBanner[]>(r)),

  updateCategory: (slug: CategorySlug, data: Partial<CategoryBanner>) =>
    fetch(`/api/categories/${slug}`, {
      method: 'PUT',
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    }).then((r) => handleResponse<CategoryBanner>(r)),

  getProducts: (params?: { category?: string; search?: string }) => {
    const query = new URLSearchParams()
    if (params?.category) query.set('category', params.category)
    if (params?.search) query.set('search', params.search)
    const qs = query.toString()
    return fetch(`/api/products${qs ? `?${qs}` : ''}`).then((r) => handleResponse<Product[]>(r))
  },

  getProduct: (idOrSlug: string) =>
    fetch(`/api/products/${encodeURIComponent(idOrSlug)}`).then((r) => handleResponse<Product>(r)),

  createProduct: (data: Partial<Product>) =>
    fetch('/api/products', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    }).then((r) => handleResponse<Product>(r)),

  updateProduct: (id: string, data: Partial<Product>) =>
    fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    }).then((r) => handleResponse<Product>(r)),

  deleteProduct: (id: string) =>
    fetch(`/api/products/${id}`, { method: 'DELETE' }).then((r) =>
      handleResponse<{ deleted: boolean; id: string }>(r)
    ),

  getOrders: () => fetch('/api/orders').then((r) => handleResponse<Order[]>(r)),

  createOrder: (data: Omit<Order, 'id' | 'orderNumber' | 'status' | 'createdAt'>) =>
    fetch('/api/orders', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    }).then((r) => handleResponse<Order>(r)),

  updateOrderStatus: (id: string, status: Order['status']) =>
    fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: JSON_HEADERS,
      body: JSON.stringify({ status }),
    }).then((r) => handleResponse<Order>(r)),

  resetDemo: () =>
    fetch('/api/admin/reset-demo', { method: 'POST' }).then((r) =>
      handleResponse<{ ok: boolean }>(r)
    ),

  getFeedback: () =>
    fetch('/api/feedback').then((r) =>
      handleResponse<
        {
          id: string
          name: string
          email: string
          category: string
          rating: number
          title: string
          message: string
          createdAt: string
        }[]
      >(r)
    ),

  submitFeedback: (data: {
    name: string
    email?: string
    category: string
    rating: number
    title: string
    message: string
  }) =>
    fetch('/api/feedback', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    }).then((r) =>
      handleResponse<{
        id: string
        name: string
        email: string
        category: string
        rating: number
        title: string
        message: string
        createdAt: string
      }>(r)
    ),

  submitInquiry: (data: {
    name: string
    email: string
    topic: string
    message: string
  }) =>
    fetch('/api/inquiries', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    }).then((r) =>
      handleResponse<{
        id: string
        name: string
        email: string
        topic: string
        message: string
        createdAt: string
      }>(r)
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
