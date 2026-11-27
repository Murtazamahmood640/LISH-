import {
  AlertTriangle,
  BarChart3,
  Edit3,
  ExternalLink,
  Layers,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { api, formatPrice } from '../lib/api'
import type {
  CategoryBanner,
  CategorySlug,
  OrderStatus,
  Product,
  ProductVariant,
} from '../types/store'

type AdminTab = 'products' | 'categories' | 'orders'

const PRESET_IMAGES = [
  { label: 'Signature Bottle (Photo)', url: '/images/lishe-bottle-real.jpg' },
  { label: 'Velvet Ribbed Bottle', url: '/images/real-velvet-ribbed.jpg' },
  { label: 'Amber Faceted Bottle', url: '/images/real-amber-faceted.jpg' },
  { label: 'Fleur Mist Shadows', url: '/images/real-fleur-mist-shadows.jpg' },
  { label: 'Hair Mist on Silk', url: '/images/real-hair-mist-silk.jpg' },
  { label: 'Skincare Duo (Photo)', url: '/images/real-skincare-duo.jpg' },
  { label: 'Radiance Serum (Photo)', url: '/images/real-serum-warm.jpg' },
  { label: 'Bodycare Duo (Photo)', url: '/images/real-bodycare-pedestal.jpg' },
  { label: 'Makeup Duo (Photo)', url: '/images/real-makeup-duo.jpg' },
  { label: 'Discovery Coffret', url: '/images/discovery-coffret.svg' },
]

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
]

function emptyProductForm(): ProductFormState {
  return {
    name: '',
    subtitle: '',
    category: 'fragrance',
    collection: 'Signature Collection',
    concentration: 'Eau de Parfum • 20% Oil',
    scentFamily: 'Floral Musk',
    description: '',
    ritual: 'Apply to pulse points as part of your daily LISHÉ ritual.',
    ingredients: 'Alcohol Denat., Parfum (Fragrance), Aqua, Rosa Damascena Extract.',
    image: '/images/velvet-rose-edp.svg',
    featured: true,
    bestseller: false,
    isNew: true,
    longevity: '8–10 Hours',
    sillage: 'Moderate',
    intensity: 4,
    topNotes: 'Bergamot, White Pear',
    heartNotes: 'Damask Rose, Peony',
    baseNotes: 'Cashmere Musk, Vanilla',
    keyActives: '',
    variants: [
      { id: `var-${Date.now()}-1`, label: '30 ml', price: 88, stock: 20, sku: 'LSH-NEW-30' },
      { id: `var-${Date.now()}-2`, label: '50 ml', price: 128, stock: 30, sku: 'LSH-NEW-50' },
    ],
  }
}

interface ProductFormState {
  id?: string
  name: string
  subtitle: string
  category: CategorySlug
  collection: string
  concentration: string
  scentFamily: string
  description: string
  ritual: string
  ingredients: string
  image: string
  featured: boolean
  bestseller: boolean
  isNew: boolean
  longevity: string
  sillage: string
  intensity: number
  topNotes: string
  heartNotes: string
  baseNotes: string
  keyActives: string
  variants: ProductVariant[]
}

function productToForm(p: Product): ProductFormState {
  return {
    id: p.id,
    name: p.name,
    subtitle: p.subtitle,
    category: p.category,
    collection: p.collection,
    concentration: p.concentration || '',
    scentFamily: p.scentFamily || '',
    description: p.description,
    ritual: p.ritual,
    ingredients: p.ingredients,
    image: p.image,
    featured: p.featured,
    bestseller: p.bestseller,
    isNew: Boolean(p.isNew),
    longevity: p.longevity || '',
    sillage: p.sillage || '',
    intensity: p.intensity || 3,
    topNotes: p.notes?.top.join(', ') || '',
    heartNotes: p.notes?.heart.join(', ') || '',
    baseNotes: p.notes?.base.join(', ') || '',
    keyActives: p.keyActives?.join(', ') || '',
    variants: p.variants.map((v) => ({ ...v })),
  }
}

export function AdminPage() {
  const { products, categories, orders, refreshCatalog, refreshOrders, notify } = useStore()
  const [tab, setTab] = useState<AdminTab>('products')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategorySlug>('all')

  const [editingProduct, setEditingProduct] = useState<ProductFormState | null>(null)
  const [savingProduct, setSavingProduct] = useState(false)

  const [editingCategory, setEditingCategory] = useState<CategoryBanner | null>(null)
  const [savingCategory, setSavingCategory] = useState(false)

  const stats = useMemo(() => {
    const revenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0)
    const lowStock = products.filter(
      (p) => p.variants.reduce((acc, v) => acc + v.stock, 0) <= 15
    ).length
    const totalUnits = products.reduce(
      (sum, p) => sum + p.variants.reduce((s, v) => s + v.stock, 0),
      0
    )
    return { revenue, lowStock, totalUnits }
  }, [orders, products])

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        return (
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.variants.some((v) => v.sku.toLowerCase().includes(q))
        )
      }
      return true
    })
  }, [products, categoryFilter, search])

  const handleQuickToggle = async (
    product: Product,
    field: 'featured' | 'bestseller' | 'isNew'
  ) => {
    try {
      await api.updateProduct(product.id, { [field]: !product[field] })
      await refreshCatalog()
      notify(`Updated ${product.name}`, 'success')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to update product', 'error')
    }
  }

  const handleDeleteProduct = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}" from the catalog?`)) return
    try {
      await api.deleteProduct(product.id)
      await refreshCatalog()
      notify(`Deleted ${product.name}`, 'default')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to delete product', 'error')
    }
  }

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct) return
    if (editingProduct.variants.length === 0) {
      notify('Add at least one size/price variant', 'error')
      return
    }

    setSavingProduct(true)
    try {
      const splitList = (val: string) =>
        val
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)

      const hasNotes =
        editingProduct.category === 'fragrance' ||
        editingProduct.topNotes.trim() ||
        editingProduct.heartNotes.trim() ||
        editingProduct.baseNotes.trim()

      const payload: Partial<Product> = {
        name: editingProduct.name,
        subtitle: editingProduct.subtitle,
        category: editingProduct.category,
        collection: editingProduct.collection,
        concentration: editingProduct.concentration || undefined,
        scentFamily: editingProduct.scentFamily || undefined,
        description: editingProduct.description,
        ritual: editingProduct.ritual,
        ingredients: editingProduct.ingredients,
        image: editingProduct.image,
        gallery: [editingProduct.image],
        featured: editingProduct.featured,
        bestseller: editingProduct.bestseller,
        isNew: editingProduct.isNew,
        longevity: editingProduct.longevity || undefined,
        sillage: editingProduct.sillage || undefined,
        intensity: Number(editingProduct.intensity) || undefined,
        notes: hasNotes
          ? {
              top: splitList(editingProduct.topNotes),
              heart: splitList(editingProduct.heartNotes),
              base: splitList(editingProduct.baseNotes),
            }
          : undefined,
        keyActives: editingProduct.keyActives.trim()
          ? splitList(editingProduct.keyActives)
          : undefined,
        variants: editingProduct.variants.map((v) => ({
          ...v,
          price: Number(v.price) || 0,
          compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : undefined,
          stock: Number(v.stock) >= 0 ? Number(v.stock) : 0,
        })),
      }

      if (editingProduct.id) {
        await api.updateProduct(editingProduct.id, payload)
        notify(`Saved changes to ${editingProduct.name}`, 'success')
      } else {
        await api.createProduct(payload)
        notify(`Created ${editingProduct.name}`, 'success')
      }

      await refreshCatalog()
      setEditingProduct(null)
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to save product', 'error')
    } finally {
      setSavingProduct(false)
    }
  }

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory) return
    setSavingCategory(true)
    try {
      await api.updateCategory(editingCategory.slug, editingCategory)
      await refreshCatalog()
      notify(`Updated ${editingCategory.name} banner`, 'success')
      setEditingCategory(null)
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to update banner', 'error')
    } finally {
      setSavingCategory(false)
    }
  }

  const handleOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await api.updateOrderStatus(orderId, status)
      await refreshOrders()
      notify(`Order marked ${status}`, 'success')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to update order', 'error')
    }
  }

  const handleResetDemo = async () => {
    if (!window.confirm('Restore default LISHÉ products, banners, and sample orders?')) return
    await api.resetDemo()
    await Promise.all([refreshCatalog(), refreshOrders()])
    notify('Demo store data restored', 'success')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5D5C4] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9C6F44]">
            LISHÉ BEAUTY CO. • Atelier Management
          </p>
          <h1 className="mt-1 font-display text-4xl font-medium text-[#3A2618]">
            Admin Panel &amp; Catalog Studio
          </h1>
          <p className="mt-1 text-xs text-[#6D503C]">
            Create, edit, or restock products, customize category banners, and manage customer
            orders in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C1AE] bg-[#F5ECE3] px-4 py-2 text-xs font-medium text-[#5B402D] hover:border-[#3A2618]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reset Demo Data
          </button>
          <button
            type="button"
            onClick={() => setEditingProduct(emptyProductForm())}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3A2618] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#FBF7F3] uppercase hover:bg-[#513726]"
          >
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>
      </div>

      {/* KPI Metrics Cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E6D7C8] bg-[#FDF9F5] p-5">
          <div className="flex items-center justify-between text-xs text-[#8A6A52]">
            <span className="uppercase tracking-[0.16em]">Atelier Revenue</span>
            <BarChart3 className="h-4 w-4 text-[#9C6F44]" />
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-[#3A2618]">
            {formatPrice(stats.revenue)}
          </p>
          <p className="mt-1 text-[11px] text-[#6D503C]">{orders.length} orders recorded</p>
        </div>

        <div className="rounded-2xl border border-[#E6D7C8] bg-[#FDF9F5] p-5">
          <div className="flex items-center justify-between text-xs text-[#8A6A52]">
            <span className="uppercase tracking-[0.16em]">Active Creations</span>
            <Package className="h-4 w-4 text-[#9C6F44]" />
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-[#3A2618]">
            {products.length}
          </p>
          <p className="mt-1 text-[11px] text-[#6D503C]">Across 5 luxury categories</p>
        </div>

        <div className="rounded-2xl border border-[#E6D7C8] bg-[#FDF9F5] p-5">
          <div className="flex items-center justify-between text-xs text-[#8A6A52]">
            <span className="uppercase tracking-[0.16em]">Inventory Units</span>
            <Sparkles className="h-4 w-4 text-[#9C6F44]" />
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-[#3A2618]">
            {stats.totalUnits}
          </p>
          <p className="mt-1 text-[11px] text-[#6D503C]">Total flacons &amp; jars in stock</p>
        </div>

        <div className="rounded-2xl border border-[#E6D7C8] bg-[#FDF9F5] p-5">
          <div className="flex items-center justify-between text-xs text-[#8A6A52]">
            <span className="uppercase tracking-[0.16em]">Low Stock Alerts</span>
            <AlertTriangle className="h-4 w-4 text-[#B66A43]" />
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-[#3A2618]">
            {stats.lowStock}
          </p>
          <p className="mt-1 text-[11px] text-[#6D503C]">Products with ≤ 15 total units</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E5D5C4] pb-3">
        {[
          { id: 'products' as const, label: `Products (${products.length})`, icon: Package },
          { id: 'categories' as const, label: `Category Banners (${categories.length})`, icon: Layers },
          { id: 'orders' as const, label: `Orders (${orders.length})`, icon: ShoppingCart },
        ].map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                active
                  ? 'bg-[#3A2618] text-[#FBF7F3]'
                  : 'border border-[#DECAB7] bg-[#F5ECE3] text-[#5B402D] hover:border-[#3A2618]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* TAB 1: PRODUCTS CRUD */}
      {tab === 'products' && (
        <div className="mt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A6A52]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search product or SKU..."
                className="w-full rounded-full border border-[#DECAB7] bg-[#FDF9F5] py-2 pl-10 pr-4 text-xs text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'fragrance', 'skincare', 'haircare', 'bodycare', 'makeup'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider transition-colors ${
                      categoryFilter === cat
                        ? 'bg-[#3A2618] text-[#FBF7F3]'
                        : 'border border-[#DECAB7] bg-[#F5ECE3] text-[#5B402D]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5]">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="border-b border-[#E8D9CA] bg-[#F5ECE3] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6D503C]">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Variants &amp; Price</th>
                  <th className="px-4 py-3.5">Stock</th>
                  <th className="px-4 py-3.5">Merchandising</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE4D8]">
                {filteredProducts.map((product) => {
                  const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0)
                  const minPrice = Math.min(...product.variants.map((v) => v.price))
                  const maxPrice = Math.max(...product.variants.map((v) => v.price))
                  return (
                    <tr key={product.id} className="hover:bg-[#F9F3EC]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-14 w-12 shrink-0 rounded-xl border border-[#E5D5C4] object-cover"
                          />
                          <div>
                            <p className="font-display text-lg font-medium text-[#3A2618]">
                              {product.name}
                            </p>
                            <p className="max-w-xs truncate text-[11px] text-[#6D503C]">
                              {product.subtitle}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full border border-[#DECAB7] bg-[#F5ECE3] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#3A2618]">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-4 py-4 font-medium text-[#3A2618]">
                        {minPrice === maxPrice
                          ? formatPrice(minPrice)
                          : `${formatPrice(minPrice)} – ${formatPrice(maxPrice)}`}
                        <p className="text-[11px] font-normal text-[#8A6A52]">
                          {product.variants.map((v) => v.label).join(' • ')}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            totalStock === 0
                              ? 'bg-[#F3D7D3] text-[#8E3A30]'
                              : totalStock <= 15
                                ? 'bg-[#F8E7D2] text-[#9A5D28]'
                                : 'bg-[#E5EFE0] text-[#4B6B3B]'
                          }`}
                        >
                          {totalStock} units
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleQuickToggle(product, 'featured')}
                            className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                              product.featured
                                ? 'bg-[#3A2618] text-[#FBF7F3]'
                                : 'border border-[#DECAB7] text-[#8A6A52]'
                            }`}
                          >
                            Featured
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickToggle(product, 'bestseller')}
                            className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                              product.bestseller
                                ? 'bg-[#C49A6C] text-[#2A1A10]'
                                : 'border border-[#DECAB7] text-[#8A6A52]'
                            }`}
                          >
                            Bestseller
                          </button>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            to={`/product/${product.slug}`}
                            className="rounded-full p-2 text-[#6D503C] hover:bg-[#EFE2D5] hover:text-[#3A2618]"
                            title="View live product page"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setEditingProduct(productToForm(product))}
                            className="inline-flex items-center gap-1 rounded-full border border-[#DECAB7] bg-[#F5ECE3] px-3 py-1.5 text-[11px] font-medium text-[#3A2618] hover:border-[#3A2618]"
                          >
                            <Edit3 className="h-3.5 w-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product)}
                            className="rounded-full p-2 text-[#9A7D69] hover:bg-[#F3D7D3] hover:text-[#8E3A30]"
                            title="Delete product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORY BANNERS */}
      {tab === 'categories' && (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.slug}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5]"
            >
              <div>
                <div className="relative h-44 bg-[#EFE3D6]">
                  <img
                    src={cat.heroImage}
                    alt={cat.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#3A2618]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FBF7F3]">
                    {cat.featuredBadge}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9C6F44]">
                    {cat.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#3A2618]">
                    {cat.name} — {cat.headline}
                  </h3>
                  <p className="mt-1 font-display italic text-[#6D503C]">{cat.tagline}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6D503C]">{cat.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#EFE4D8] px-5 py-3.5">
                <Link
                  to={`/category/${cat.slug}`}
                  className="text-xs font-medium text-[#6D503C] hover:text-[#3A2618] hover:underline"
                >
                  Preview Banner →
                </Link>
                <button
                  type="button"
                  onClick={() => setEditingCategory({ ...cat })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3A2618] px-4 py-1.5 text-[11px] font-medium text-[#FBF7F3] uppercase"
                >
                  <Edit3 className="h-3.5 w-3.5" /> Edit Banner
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: ORDERS MANAGEMENT */}
      {tab === 'orders' && (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE4D8] pb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-[#3A2618]">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-[#8A6A52]">
                      {new Date(order.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#3A2618]">
                    {order.customer.firstName} {order.customer.lastName} •{' '}
                    <span className="font-normal text-[#6D503C]">{order.customer.email}</span>
                  </p>
                  <p className="text-xs text-[#6D503C]">
                    {order.customer.address}, {order.customer.city}, {order.customer.state}{' '}
                    {order.customer.postalCode}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-[#8A6A52]">Total</p>
                    <p className="text-lg font-semibold text-[#3A2618]">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => handleOrderStatus(order.id, e.target.value as OrderStatus)}
                    className="rounded-full border border-[#3A2618] bg-[#F5ECE3] px-4 py-2 text-xs font-semibold text-[#3A2618] focus:outline-none"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-3">
                  {order.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E8D9CA] bg-[#F6EFE8] px-3 py-2 text-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-9 w-8 rounded-md object-cover"
                      />
                      <div>
                        <p className="font-medium text-[#3A2618]">{item.name}</p>
                        <p className="text-[11px] text-[#6D503C]">
                          {item.variantLabel} × {item.quantity} • {formatPrice(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {order.giftNote && (
                  <p className="rounded-xl bg-[#F5ECE3] px-3.5 py-2 text-xs italic text-[#5B402D]">
                    Gift Note: &ldquo;{order.giftNote}&rdquo;
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: CREATE / EDIT PRODUCT */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1C11]/55 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#DFCBB9] bg-[#FBF7F3] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E5D5C4] pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9C6F44]">
                  Catalog Studio
                </p>
                <h2 className="font-display text-3xl font-medium text-[#3A2618]">
                  {editingProduct.id ? `Edit: ${editingProduct.name}` : 'Create New Product'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-full p-2 text-[#6D503C] hover:bg-[#EFE2D5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-5 text-xs">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">Product Name *</label>
                  <input
                    required
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, name: e.target.value })
                    }
                    placeholder="e.g. Velvet Peony Eau de Parfum"
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2.5 text-sm text-[#3A2618]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">Category *</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as CategorySlug,
                      })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2.5 text-sm text-[#3A2618]"
                  >
                    <option value="fragrance">Fragrance</option>
                    <option value="skincare">Skincare</option>
                    <option value="haircare">Haircare</option>
                    <option value="bodycare">Bodycare</option>
                    <option value="makeup">Makeup</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold text-[#3A2618]">
                    Subtitle / Key Accord *
                  </label>
                  <input
                    required
                    type="text"
                    value={editingProduct.subtitle}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, subtitle: e.target.value })
                    }
                    placeholder="Damask Rose, White Pear & Cashmere Musk"
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2.5 text-sm text-[#3A2618]"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">Collection</label>
                  <input
                    type="text"
                    value={editingProduct.collection}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, collection: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-sm text-[#3A2618]"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">
                    Concentration / Format
                  </label>
                  <input
                    type="text"
                    value={editingProduct.concentration}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, concentration: e.target.value })
                    }
                    placeholder="Eau de Parfum • 22% Oil"
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-sm text-[#3A2618]"
                  />
                </div>
              </div>

              {/* Image Picker */}
              <div>
                <label className="mb-1.5 block font-semibold text-[#3A2618]">
                  Product Visual (Select Studio Image or Enter Custom URL)
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setEditingProduct({ ...editingProduct, image: img.url })}
                      className={`flex items-center gap-2 rounded-xl border p-1.5 pr-3 text-[11px] ${
                        editingProduct.image === img.url
                          ? 'border-[#3A2618] bg-[#3A2618] text-[#FBF7F3]'
                          : 'border-[#DECAB7] bg-white text-[#3A2618]'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.label}
                        className="h-8 w-7 rounded-lg object-cover"
                      />
                      <span>{img.label}</span>
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={editingProduct.image}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-xs text-[#3A2618]"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#3A2618]">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-sm text-[#3A2618]"
                />
              </div>

              {/* Variants Editor */}
              <div className="rounded-2xl border border-[#E5D5C4] bg-[#F5ECE3] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold uppercase tracking-wider text-[#3A2618]">
                    Sizes, Pricing &amp; Stock Variants
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({
                        ...editingProduct,
                        variants: [
                          ...editingProduct.variants,
                          {
                            id: `var-${Date.now()}`,
                            label: '100 ml',
                            price: 165,
                            stock: 15,
                            sku: `LSH-${Date.now().toString().slice(-4)}`,
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#3A2618] px-3 py-1 text-[10px] font-medium text-[#FBF7F3] uppercase"
                  >
                    <Plus className="h-3 w-3" /> Add Size
                  </button>
                </div>

                <div className="mt-3 space-y-2.5">
                  {editingProduct.variants.map((variant, idx) => (
                    <div
                      key={variant.id}
                      className="grid grid-cols-12 items-center gap-2 rounded-xl bg-[#FBF7F3] p-2.5"
                    >
                      <input
                        required
                        type="text"
                        value={variant.label}
                        onChange={(e) => {
                          const next = [...editingProduct.variants]
                          next[idx] = { ...next[idx], label: e.target.value }
                          setEditingProduct({ ...editingProduct, variants: next })
                        }}
                        placeholder="50 ml"
                        className="col-span-3 rounded-lg border border-[#DECAB7] px-2.5 py-1.5 text-xs"
                      />
                      <input
                        required
                        type="number"
                        min={0}
                        step="0.01"
                        value={variant.price}
                        onChange={(e) => {
                          const next = [...editingProduct.variants]
                          next[idx] = { ...next[idx], price: Number(e.target.value) }
                          setEditingProduct({ ...editingProduct, variants: next })
                        }}
                        placeholder="Price $"
                        className="col-span-2 rounded-lg border border-[#DECAB7] px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="number"
                        min={0}
                        value={variant.compareAtPrice || ''}
                        onChange={(e) => {
                          const next = [...editingProduct.variants]
                          next[idx] = {
                            ...next[idx],
                            compareAtPrice: e.target.value ? Number(e.target.value) : undefined,
                          }
                          setEditingProduct({ ...editingProduct, variants: next })
                        }}
                        placeholder="Compare $"
                        className="col-span-2 rounded-lg border border-[#DECAB7] px-2.5 py-1.5 text-xs"
                      />
                      <input
                        required
                        type="number"
                        min={0}
                        value={variant.stock}
                        onChange={(e) => {
                          const next = [...editingProduct.variants]
                          next[idx] = { ...next[idx], stock: Number(e.target.value) }
                          setEditingProduct({ ...editingProduct, variants: next })
                        }}
                        placeholder="Stock"
                        className="col-span-2 rounded-lg border border-[#DECAB7] px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={variant.sku}
                        onChange={(e) => {
                          const next = [...editingProduct.variants]
                          next[idx] = { ...next[idx], sku: e.target.value }
                          setEditingProduct({ ...editingProduct, variants: next })
                        }}
                        placeholder="SKU"
                        className="col-span-2 rounded-lg border border-[#DECAB7] px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        disabled={editingProduct.variants.length <= 1}
                        onClick={() => {
                          const next = editingProduct.variants.filter((_, i) => i !== idx)
                          setEditingProduct({ ...editingProduct, variants: next })
                        }}
                        className="col-span-1 flex justify-center text-[#8E3A30] disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fragrance Notes / Actives */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">
                    Top Notes (comma-sep)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.topNotes}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, topNotes: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">
                    Heart Notes (comma-sep)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.heartNotes}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, heartNotes: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">
                    Base Notes (comma-sep)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.baseNotes}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, baseNotes: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2 font-medium text-[#3A2618]">
                  <input
                    type="checkbox"
                    checked={editingProduct.featured}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, featured: e.target.checked })
                    }
                    className="accent-[#3A2618]"
                  />
                  Featured on Home
                </label>
                <label className="inline-flex items-center gap-2 font-medium text-[#3A2618]">
                  <input
                    type="checkbox"
                    checked={editingProduct.bestseller}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, bestseller: e.target.checked })
                    }
                    className="accent-[#3A2618]"
                  />
                  Bestseller Badge
                </label>
                <label className="inline-flex items-center gap-2 font-medium text-[#3A2618]">
                  <input
                    type="checkbox"
                    checked={editingProduct.isNew}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, isNew: e.target.checked })
                    }
                    className="accent-[#3A2618]"
                  />
                  New Arrival Badge
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#E5D5C4] pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-full border border-[#DECAB7] px-6 py-2.5 text-xs font-medium uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="rounded-full bg-[#3A2618] px-7 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FBF7F3] uppercase hover:bg-[#513726]"
                >
                  {savingProduct ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT CATEGORY BANNER */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1C11]/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-3xl border border-[#DFCBB9] bg-[#FBF7F3] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E5D5C4] pb-4">
              <h2 className="font-display text-3xl font-medium text-[#3A2618]">
                Edit {editingCategory.name} Banner
              </h2>
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="rounded-full p-2 text-[#6D503C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="mt-5 space-y-4 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-[#3A2618]">Eyebrow Label</label>
                <input
                  required
                  type="text"
                  value={editingCategory.eyebrow}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, eyebrow: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#3A2618]">Banner Headline</label>
                <input
                  required
                  type="text"
                  value={editingCategory.headline}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, headline: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">Italic Tagline</label>
                  <input
                    required
                    type="text"
                    value={editingCategory.tagline}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, tagline: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-[#3A2618]">Banner Badge</label>
                  <input
                    required
                    type="text"
                    value={editingCategory.featuredBadge}
                    onChange={(e) =>
                      setEditingCategory({ ...editingCategory, featuredBadge: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#3A2618]">Description</label>
                <textarea
                  rows={3}
                  value={editingCategory.description}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="rounded-full border border-[#DECAB7] px-5 py-2 text-xs font-medium uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="rounded-full bg-[#3A2618] px-6 py-2 text-xs font-semibold text-[#FBF7F3] uppercase"
                >
                  {savingCategory ? 'Saving...' : 'Update Banner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
