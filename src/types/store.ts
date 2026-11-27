export type CategorySlug =
  | 'fragrance'
  | 'skincare'
  | 'haircare'
  | 'bodycare'
  | 'makeup'

export interface ProductVariant {
  id: string
  label: string
  price: number
  compareAtPrice?: number
  stock: number
  sku: string
}

export interface ScentNotes {
  top: string[]
  heart: string[]
  base: string[]
}

export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  category: CategorySlug
  collection: string
  concentration?: string
  scentFamily?: string
  description: string
  ritual: string
  ingredients: string
  image: string
  gallery: string[]
  rating: number
  reviewCount: number
  featured: boolean
  bestseller: boolean
  isNew?: boolean
  intensity?: number // 1-5
  longevity?: string
  sillage?: string
  notes?: ScentNotes
  keyActives?: string[]
  variants: ProductVariant[]
  createdAt: string
  updatedAt: string
}

export interface CategoryBanner {
  slug: CategorySlug
  name: string
  eyebrow: string
  headline: string
  tagline: string
  description: string
  heroImage: string
  featuredBadge: string
}

export interface CartItem {
  productId: string
  variantId: string
  name: string
  subtitle: string
  category: CategorySlug
  variantLabel: string
  price: number
  image: string
  quantity: number
  maxStock: number
}

export type OrderStatus =
  | 'Pending'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'

export interface OrderCustomer {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface OrderItem {
  productId: string
  variantId: string
  name: string
  variantLabel: string
  price: number
  quantity: number
  image: string
}

export interface Order {
  id: string
  orderNumber: string
  customer: OrderCustomer
  items: OrderItem[]
  subtotal: number
  discount: number
  promoCode?: string
  shippingCost: number
  shippingMethod: string
  tax: number
  total: number
  paymentMethod: string
  giftNote?: string
  status: OrderStatus
  createdAt: string
}
