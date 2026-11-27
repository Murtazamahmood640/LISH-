import cors from 'cors'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { initialCategories, initialOrders, initialProducts } from './seed.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataDir = path.join(__dirname, 'data')
const dbPath = path.join(dataDir, 'store.json')

function ensureDb() {
  fs.mkdirSync(dataDir, { recursive: true })
  if (!fs.existsSync(dbPath)) {
    const initial = {
      categories: initialCategories,
      products: initialProducts,
      orders: initialOrders,
      feedback: [],
      inquiries: [],
    }
    fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), 'utf8')
  }
}

function readDb() {
  ensureDb()
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'))
}

function writeDb(data) {
  fs.mkdirSync(dataDir, { recursive: true })
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8')
}

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

const app = express()
app.use(cors())
app.use(express.json({ limit: '5mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, brand: 'LISHÉ BEAUTY CO.' })
})

// Categories & Banners
app.get('/api/categories', (_req, res) => {
  const db = readDb()
  res.json(db.categories)
})

app.put('/api/categories/:slug', (req, res) => {
  const db = readDb()
  const idx = db.categories.findIndex((c) => c.slug === req.params.slug)
  if (idx === -1) return res.status(404).json({ error: 'Category not found' })
  db.categories[idx] = { ...db.categories[idx], ...req.body, slug: req.params.slug }
  writeDb(db)
  res.json(db.categories[idx])
})

// Products CRUD
app.get('/api/products', (req, res) => {
  const db = readDb()
  const { category, search, featured, bestseller } = req.query
  let items = [...db.products]
  if (category && category !== 'all') {
    items = items.filter((p) => p.category === category)
  }
  if (featured === 'true') {
    items = items.filter((p) => p.featured)
  }
  if (bestseller === 'true') {
    items = items.filter((p) => p.bestseller)
  }
  if (search) {
    const q = String(search).toLowerCase()
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.scentFamily || '').toLowerCase().includes(q)
    )
  }
  res.json(items)
})

app.get('/api/products/:idOrSlug', (req, res) => {
  const db = readDb()
  const key = req.params.idOrSlug
  const product = db.products.find((p) => p.id === key || p.slug === key)
  if (!product) return res.status(404).json({ error: 'Product not found' })
  res.json(product)
})

app.post('/api/products', (req, res) => {
  const db = readDb()
  const payload = req.body
  if (!payload.name || !payload.category || !Array.isArray(payload.variants) || payload.variants.length === 0) {
    return res.status(400).json({ error: 'Name, category, and at least one variant are required' })
  }
  const now = new Date().toISOString()
  const id = `prod-${Date.now()}`
  const baseSlug = slugify(payload.slug || payload.name)
  const slug = db.products.some((p) => p.slug === baseSlug) ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug

  const newProduct = {
    id,
    slug,
    name: payload.name.trim(),
    subtitle: payload.subtitle?.trim() || '',
    category: payload.category,
    collection: payload.collection?.trim() || 'Signature Collection',
    concentration: payload.concentration?.trim() || undefined,
    scentFamily: payload.scentFamily?.trim() || undefined,
    description: payload.description?.trim() || '',
    ritual: payload.ritual?.trim() || 'Apply generously as part of your daily LISHÉ ritual.',
    ingredients: payload.ingredients?.trim() || 'Curated botanical formulation.',
    image: payload.image || '/images/velvet-rose-edp.svg',
    gallery: Array.isArray(payload.gallery) && payload.gallery.length > 0 ? payload.gallery : [payload.image || '/images/velvet-rose-edp.svg'],
    rating: Number(payload.rating) || 4.9,
    reviewCount: Number(payload.reviewCount) || 12,
    featured: Boolean(payload.featured),
    bestseller: Boolean(payload.bestseller),
    isNew: Boolean(payload.isNew),
    intensity: payload.intensity ? Number(payload.intensity) : undefined,
    longevity: payload.longevity || undefined,
    sillage: payload.sillage || undefined,
    notes: payload.notes || undefined,
    keyActives: Array.isArray(payload.keyActives) ? payload.keyActives : undefined,
    variants: payload.variants.map((v, i) => ({
      id: v.id || `var-${Date.now()}-${i}`,
      label: v.label || '50 ml',
      price: Number(v.price) || 0,
      compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : undefined,
      stock: Number(v.stock) >= 0 ? Number(v.stock) : 0,
      sku: v.sku || `LSH-${Date.now().toString().slice(-5)}-${i + 1}`,
    })),
    createdAt: now,
    updatedAt: now,
  }

  db.products.unshift(newProduct)
  writeDb(db)
  res.status(201).json(newProduct)
})

app.put('/api/products/:id', (req, res) => {
  const db = readDb()
  const idx = db.products.findIndex((p) => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Product not found' })

  const existing = db.products[idx]
  const payload = req.body
  const updated = {
    ...existing,
    ...payload,
    id: existing.id,
    variants: Array.isArray(payload.variants)
      ? payload.variants.map((v, i) => ({
          id: v.id || `var-${Date.now()}-${i}`,
          label: v.label || '50 ml',
          price: Number(v.price) || 0,
          compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : undefined,
          stock: Number(v.stock) >= 0 ? Number(v.stock) : 0,
          sku: v.sku || `LSH-${Date.now().toString().slice(-5)}-${i + 1}`,
        }))
      : existing.variants,
    updatedAt: new Date().toISOString(),
  }

  db.products[idx] = updated
  writeDb(db)
  res.json(updated)
})

app.delete('/api/products/:id', (req, res) => {
  const db = readDb()
  const next = db.products.filter((p) => p.id !== req.params.id)
  if (next.length === db.products.length) return res.status(404).json({ error: 'Product not found' })
  db.products = next
  writeDb(db)
  res.json({ deleted: true, id: req.params.id })
})

// Orders
app.get('/api/orders', (_req, res) => {
  const db = readDb()
  res.json(db.orders)
})

app.post('/api/orders', (req, res) => {
  const db = readDb()
  const payload = req.body
  if (!payload.customer || !Array.isArray(payload.items) || payload.items.length === 0) {
    return res.status(400).json({ error: 'Customer details and cart items are required' })
  }

  // Decrement stock on matching product variants
  for (const item of payload.items) {
    const prod = db.products.find((p) => p.id === item.productId)
    if (prod) {
      const variant = prod.variants.find((v) => v.id === item.variantId)
      if (variant) {
        variant.stock = Math.max(0, variant.stock - Number(item.quantity || 1))
      }
      prod.updatedAt = new Date().toISOString()
    }
  }

  const orderNum = `LSH-2026-${Math.floor(1050 + Math.random() * 8900)}`
  const newOrder = {
    id: `ord-${Date.now()}`,
    orderNumber: orderNum,
    customer: payload.customer,
    items: payload.items,
    subtotal: Number(payload.subtotal) || 0,
    discount: Number(payload.discount) || 0,
    promoCode: payload.promoCode || undefined,
    shippingCost: Number(payload.shippingCost) || 0,
    shippingMethod: payload.shippingMethod || 'Complimentary Atelier Delivery',
    tax: Number(payload.tax) || 0,
    total: Number(payload.total) || 0,
    paymentMethod: payload.paymentMethod || 'Credit Card',
    giftNote: payload.giftNote || undefined,
    status: 'Processing',
    createdAt: new Date().toISOString(),
  }

  db.orders.unshift(newOrder)
  writeDb(db)
  res.status(201).json(newOrder)
})

app.patch('/api/orders/:id', (req, res) => {
  const db = readDb()
  const idx = db.orders.findIndex((o) => o.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Order not found' })
  if (req.body.status) {
    db.orders[idx].status = req.body.status
  }
  writeDb(db)
  res.json(db.orders[idx])
})

// Feedback & Inquiries
app.get('/api/feedback', (_req, res) => {
  const db = readDb()
  res.json(db.feedback || [])
})

app.post('/api/feedback', (req, res) => {
  const db = readDb()
  const { name, email, category, rating, title, message } = req.body || {}
  if (!name || !message) {
    return res.status(400).json({ error: 'Name and feedback message are required' })
  }
  const entry = {
    id: `fb-${Date.now()}`,
    name: String(name).trim(),
    email: email ? String(email).trim() : '',
    category: category || 'fragrance',
    rating: Number(rating) || 5,
    title: title ? String(title).trim() : 'Atelier Experience',
    message: String(message).trim(),
    createdAt: new Date().toISOString(),
  }
  db.feedback = [entry, ...(db.feedback || [])]
  writeDb(db)
  res.status(201).json(entry)
})

app.post('/api/inquiries', (req, res) => {
  const db = readDb()
  const { name, email, topic, message } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' })
  }
  const inquiry = {
    id: `inq-${Date.now()}`,
    name: String(name).trim(),
    email: String(email).trim(),
    topic: topic || 'Fragrance Consultation',
    message: String(message).trim(),
    createdAt: new Date().toISOString(),
  }
  db.inquiries = [inquiry, ...(db.inquiries || [])]
  writeDb(db)
  res.status(201).json(inquiry)
})

// Reset seed helper for admin
app.post('/api/admin/reset-demo', (_req, res) => {
  const resetData = {
    categories: initialCategories,
    products: initialProducts,
    orders: initialOrders,
    feedback: [],
    inquiries: [],
  }
  writeDb(resetData)
  res.json({ ok: true })
})

// Serve built frontend in production
const distDir = path.resolve(__dirname, '../dist')
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  ensureDb()
  console.log(`LISHÉ BEAUTY CO. API server listening on http://localhost:${PORT}`)
})
