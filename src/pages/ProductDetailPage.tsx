import {
  ArrowLeft,
  Check,
  Droplets,
  Gift,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Truck,
  Wind,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BoutiqueLoader } from '../components/BoutiqueLoader'
import { CategoryLineIcon, LisheSparkle } from '../components/BrandIcons'
import { LuxuryBackdrop } from '../components/LuxuryBackdrop'
import { Reveal, useParallaxScroll } from '../components/Motion'
import { ProductCard } from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { api, formatPrice } from '../lib/api'
import type { Product } from '../types/store'

interface LocalReview {
  id: string
  author: string
  location: string
  rating: number
  title: string
  comment: string
  date: string
}

const DEFAULT_REVIEWS: LocalReview[] = [
  {
    id: 'rev-1',
    author: 'Nadia V.',
    location: 'New York, NY',
    rating: 5,
    title: 'Pure sunlit cashmere in a bottle',
    comment:
      'Opens crisp and luminous, then melts into the warmest rose-cashmere veil that lasts well into the evening on coats and skin.',
    date: 'Verified Atelier Client',
  },
  {
    id: 'rev-2',
    author: 'Soraya M.',
    location: 'Beverly Hills, CA',
    rating: 5,
    title: 'My most complimented signature',
    comment:
      'The packaging feels like opening fine jewelry. Layering it over Nectar Silk Body Lotion easily doubles the wear time.',
    date: 'Verified Atelier Client',
  },
  {
    id: 'rev-3',
    author: 'Camille R.',
    location: 'Chicago, IL',
    rating: 5,
    title: 'Effortless, never overpowering',
    comment:
      'Soft, velvety, and intimate. I love that it stays radiant around me without feeling sharp or synthetic.',
    date: 'Verified Atelier Client',
  },
]

export function ProductDetailPage() {
  const { idOrSlug } = useParams<{ idOrSlug: string }>()
  const navigate = useNavigate()
  const { products, addToCart, wishlist, toggleWishlist, notify } = useStore()
  const scrollY = useParallaxScroll()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<string>('')
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [giftWrap, setGiftWrap] = useState(true)
  const [activeDossierTab, setActiveDossierTab] = useState<
    'story' | 'ritual' | 'ingredients' | 'shipping'
  >('story')

  const [reviews, setReviews] = useState<LocalReview[]>(DEFAULT_REVIEWS)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [revName, setRevName] = useState('')
  const [revTitle, setRevTitle] = useState('')
  const [revComment, setRevComment] = useState('')
  const [revRating, setRevRating] = useState(5)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!idOrSlug) return
      setLoading(true)
      const localMatch = products.find((p) => p.slug === idOrSlug || p.id === idOrSlug)
      if (localMatch) {
        setProduct(localMatch)
        setSelectedImage(localMatch.image)
        setSelectedVariantIdx(localMatch.variants.length > 1 ? 1 : 0)
        setQuantity(1)
        setLoading(false)
        return
      }
      try {
        const fetched = await api.getProduct(idOrSlug)
        if (!cancelled) {
          setProduct(fetched)
          setSelectedImage(fetched.image)
          setSelectedVariantIdx(fetched.variants.length > 1 ? 1 : 0)
          setQuantity(1)
        }
      } catch {
        if (!cancelled) setProduct(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [idOrSlug, products])

  if (loading) {
    return (
      <div className="min-h-[65vh] bg-gradient-to-b from-[#F6EBE1] to-[#FBF6F1] py-16">
        <BoutiqueLoader label="Unveiling olfactory notes & flacon details..." />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl text-[#3A2417]">Creation Not Found</h1>
        <p className="mt-3 text-sm text-[#63422F]">
          This fragrance or beauty piece may have been archived.
        </p>
        <Link
          to="/shop"
          className="btn-lishe-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase"
        >
          <ArrowLeft className="h-4 w-4" /> Return to Boutique
        </Link>
      </div>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const activeVariant = product.variants[selectedVariantIdx] || product.variants[0]
  const isWishlisted = wishlist.includes(product.id)

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.featured))
    .slice(0, 4)

  const handleBuyNow = () => {
    if (!activeVariant) return
    addToCart(product, activeVariant, quantity)
    navigate('/checkout')
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!revName.trim() || !revComment.trim()) return
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: revName.trim(),
        location: 'LISHÉ Client',
        rating: revRating,
        title: revTitle.trim() || 'A radiant addition to my collection',
        comment: revComment.trim(),
        date: 'Just now',
      },
      ...prev,
    ])
    setRevName('')
    setRevTitle('')
    setRevComment('')
    setShowReviewForm(false)
    notify('Thank you for sharing your scent impression!', 'success')
  }

  const showStickyBar = scrollY > 560

  return (
    <div className="overflow-x-hidden">
      {/* HERO SHOWCASE STAGE WITH SUNLIT BOTANICAL PARALLAX BACKDROP */}
      <section className="relative border-b border-[#E5D3C2] bg-gradient-to-br from-[#F7EDE3] via-[#EFE0D2] to-[#E5CEBA] pb-14 pt-6">
        <LuxuryBackdrop variant="section" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#63422F]">
            <Link to="/" className="hover:text-[#3A2417]">
              Home
            </Link>
            <span>/</span>
            <Link
              to={`/category/${product.category}`}
              className="inline-flex items-center gap-1 capitalize hover:text-[#3A2417]"
            >
              <CategoryLineIcon category={product.category} className="h-3.5 w-3.5" />
              {product.category}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#3A2417]">{product.name}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Framed Gallery Stage */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="relative overflow-hidden rounded-[2.25rem] border border-[#DEC6B2] bg-[#EAD6C5] p-3.5 shadow-[0_32px_70px_-20px_rgba(58,36,23,0.3)]">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#EFE3D6]">
                  <img
                    src={selectedImage || product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* Floating Glass Pill */}
                  <div className="animate-float-slow absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#FBF6F1]/50 bg-[#FBF6F1]/88 px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#3A2417] uppercase shadow-sm backdrop-blur-md">
                    <LisheSparkle className="h-3 w-3 text-[#B5683C]" />
                    {product.concentration || product.collection}
                  </div>

                  {/* Floating Craft Tag */}
                  <div className="animate-float-delayed absolute bottom-4 left-4 rounded-2xl border border-[#FBF6F1]/40 bg-[#2C180D]/80 px-4 py-2.5 text-[#FBF6F1] shadow-lg backdrop-blur-md">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#E8BC96]">
                      Atelier Batch
                    </p>
                    <p className="font-display text-base italic">
                      Cold-Macerated • Cruelty-Free
                    </p>
                  </div>
                </div>
              </div>

              {/* Thumbnail Switcher */}
              {gallery.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                        (selectedImage || product.image) === imgUrl
                          ? 'scale-105 border-[#B5683C] shadow-md'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        className="h-20 w-16 bg-[#EFE3D6] object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Rich Editorial Purchase Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-[#E2CEBC] bg-[#FBF6F1]/90 p-6 shadow-[0_24px_60px_-24px_rgba(58,36,23,0.22)] backdrop-blur-md sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DEC6B2] bg-[#F5EAE0] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B5683C]">
                    <CategoryLineIcon category={product.category} className="h-3.5 w-3.5" />
                    {product.collection}
                  </span>
                  <a
                    href="#client-reviews"
                    className="flex items-center gap-1.5 text-xs text-[#593B29] hover:text-[#3A2417]"
                  >
                    <div className="flex text-[#C98554]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-semibold text-[#3A2417]">{product.rating.toFixed(1)}</span>
                    <span className="underline underline-offset-4">
                      ({product.reviewCount} reviews)
                    </span>
                  </a>
                </div>

                <h1 className="mt-3 font-display text-4xl leading-[1.1] font-medium text-[#3A2417] sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-2 font-display text-xl italic text-[#63422F]">{product.subtitle}</p>

                {/* Price & SKU */}
                <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[#E8D9CA] py-4">
                  <span className="text-3xl font-semibold text-[#3A2417]">
                    {formatPrice(activeVariant?.price ?? 0)}
                  </span>
                  {activeVariant?.compareAtPrice &&
                    activeVariant.compareAtPrice > activeVariant.price && (
                      <>
                        <span className="text-base text-[#9C816D] line-through">
                          {formatPrice(activeVariant.compareAtPrice)}
                        </span>
                        <span className="rounded-full bg-[#C98554] px-2.5 py-0.5 text-[10px] font-semibold text-[#24140B] uppercase">
                          Save {formatPrice(activeVariant.compareAtPrice - activeVariant.price)}
                        </span>
                      </>
                    )}
                  <span className="ml-auto text-[11px] text-[#63422F]">
                    SKU: <span className="font-mono font-medium">{activeVariant?.sku}</span>
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#593B29]">{product.description}</p>

                {/* Size / Shade Variant Cards */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-[#3A2417]">
                      Select Size / Edition
                    </span>
                    <span
                      className={`font-medium ${
                        (activeVariant?.stock ?? 0) > 5 ? 'text-[#5A7049]' : 'text-[#A45D44]'
                      }`}
                    >
                      {activeVariant && activeVariant.stock > 0
                        ? `${activeVariant.stock} flacons ready to ship`
                        : 'Currently out of stock'}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {product.variants.map((variant, idx) => {
                      const active = idx === selectedVariantIdx
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => {
                            setSelectedVariantIdx(idx)
                            setQuantity(1)
                          }}
                          className={`group relative flex flex-col items-start rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                            active
                              ? 'border-[#B5683C] bg-gradient-to-br from-[#3A2417] to-[#563420] text-[#FBF6F1] shadow-md'
                              : 'border-[#DECAB7] bg-[#F6EFE8] text-[#3A2417] hover:-translate-y-0.5 hover:border-[#B5683C]'
                          }`}
                        >
                          <span className="text-xs font-semibold">{variant.label}</span>
                          <span
                            className={`mt-0.5 text-xs ${
                              active ? 'text-[#E8BC96]' : 'text-[#63422F]'
                            }`}
                          >
                            {formatPrice(variant.price)}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Complimentary Gift Box Switch */}
                <label className="mt-5 flex cursor-pointer items-center justify-between rounded-2xl border border-[#E5D3C2] bg-[#F5ECE3] px-4 py-3 text-xs">
                  <span className="flex items-center gap-2.5 font-medium text-[#3A2417]">
                    <Gift className="h-4 w-4 text-[#B5683C]" />
                    Include signature LISHÉ ribbon gift box &amp; 2 sample vials
                  </span>
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="h-4 w-4 accent-[#B5683C]"
                  />
                </label>

                {/* Quantity + Uiverse Animated Purchase Buttons */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-center justify-between gap-3 sm:contents">
                    <div className="inline-flex items-center rounded-full border border-[#D8C1AE] bg-[#F5ECE3] px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="rounded-full p-2 text-[#3A2417] hover:bg-[#E7D6C5]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-semibold text-[#3A2417]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity((q) => Math.min(activeVariant?.stock || 1, q + 1))
                        }
                        className="rounded-full p-2 text-[#3A2417] hover:bg-[#E7D6C5]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8C1AE] bg-[#F5ECE3] text-[#3A2417] transition-all duration-300 hover:scale-105 hover:border-[#B5683C] sm:order-3"
                      aria-label="Save to wishlist"
                    >
                      <Heart
                        className={`h-5 w-5 ${isWishlisted ? 'fill-[#B5683C] text-[#B5683C]' : ''}`}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!activeVariant || activeVariant.stock <= 0}
                    onClick={() => activeVariant && addToCart(product, activeVariant, quantity)}
                    className="btn-lishe-primary flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase disabled:cursor-not-allowed disabled:opacity-50 sm:order-2 sm:flex-1"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" />
                    <span>Add to Bag • {formatPrice((activeVariant?.price ?? 0) * quantity)}</span>
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!activeVariant || activeVariant.stock <= 0}
                  onClick={handleBuyNow}
                  className="btn-lishe-outline mt-3 w-full rounded-full py-3.5 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-50"
                >
                  Instant Checkout
                </button>

                {/* Trust Pillars */}
                <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#E8D9CA] bg-[#F5ECE3]/80 p-3.5 text-center text-[11px] text-[#593B29]">
                  <div className="flex flex-col items-center gap-1">
                    <Gift className="h-4 w-4 text-[#B5683C]" />
                    <span>Silk Ribbon Box</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Truck className="h-4 w-4 text-[#B5683C]" />
                    <span>Free Over $95</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-[#B5683C]" />
                    <span>Try-First Vials</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OLFACTORY ARCHITECTURE / BOTANICAL ACTIVES + DOSSIER TABS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Visual Pyramid / Actives Visualizer */}
          <Reveal className="lg:col-span-6">
            {product.notes ? (
              <div className="h-full rounded-[2rem] border border-[#E2CEBC] bg-gradient-to-br from-[#F6ECE3] to-[#EFE0D2] p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                      Scent Composition
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417]">
                      Olfactory Pyramid
                    </h2>
                  </div>
                  {product.scentFamily && (
                    <span className="rounded-full bg-[#3A2417] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#FBF6F1] uppercase">
                      {product.scentFamily}
                    </span>
                  )}
                </div>

                {/* Pyramid Levels with Accord Depth Bars */}
                <div className="mt-6 space-y-4">
                  {[
                    {
                      stage: 'Top Notes • First Impression',
                      icon: Sun,
                      items: product.notes.top,
                      fill: '68%',
                    },
                    {
                      stage: 'Heart Notes • Floral & Silk Core',
                      icon: Sparkles,
                      items: product.notes.heart,
                      fill: '88%',
                    },
                    {
                      stage: 'Base Notes • Lingering Drydown',
                      icon: Wind,
                      items: product.notes.base,
                      fill: '96%',
                    },
                  ].map((layer) => {
                    const Icon = layer.icon
                    return (
                      <div
                        key={layer.stage}
                        className="rounded-2xl border border-[#E5D3C2] bg-[#FBF6F1] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B5683C]">
                            <Icon className="h-3.5 w-3.5" />
                            {layer.stage}
                          </span>
                          <span className="text-[10px] text-[#8A6A52]">Accord Depth</span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {layer.items.map((note) => (
                            <span
                              key={note}
                              className="rounded-full border border-[#DFC7B3] bg-[#F5EAE0] px-3 py-1 text-xs font-medium text-[#3A2417]"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EAE0D5]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#B5683C] to-[#D89A6C]"
                            style={{ width: layer.fill }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Performance Meters */}
                <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#DFC7B3] bg-[#3A2417] p-4 text-[#FBF6F1]">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#E8BC96]">
                      Longevity
                    </span>
                    <p className="mt-1 font-display text-lg">{product.longevity || '8–10 Hours'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#E8BC96]">
                      Sillage
                    </span>
                    <p className="mt-1 font-display text-lg">{product.sillage || 'Moderate'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#E8BC96]">
                      Intensity
                    </span>
                    <div className="mt-2 flex gap-1">
                      {[1, 2, 3, 4, 5].map((lvl) => (
                        <span
                          key={lvl}
                          className={`h-2 w-4 rounded-full ${
                            lvl <= (product.intensity || 4) ? 'bg-[#E8BC96]' : 'bg-[#63422F]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full rounded-[2rem] border border-[#E2CEBC] bg-gradient-to-br from-[#F6ECE3] to-[#EFE0D2] p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                  Formulation Standard
                </p>
                <h2 className="mt-1 flex items-center gap-2 font-display text-3xl font-medium text-[#3A2417]">
                  Key Botanical Actives
                </h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {(product.keyActives || ['Damask Rose Hydrosol', 'Plant Squalane']).map(
                    (active) => (
                      <div
                        key={active}
                        className="flex items-center gap-3 rounded-2xl border border-[#E5D3C2] bg-[#FBF6F1] p-4 text-sm font-medium text-[#3A2417]"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2E2D4] text-[#B5683C]">
                          <Check className="h-4 w-4" />
                        </div>
                        {active}
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </Reveal>

          {/* Right: Interactive Editorial Dossier Tabs */}
          <Reveal delay={120} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-[#E2CEBC] bg-[#FDF9F5] p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                  Atelier Dossier
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417]">
                  Craft, Ritual &amp; Ingredients
                </h2>

                <div className="mt-5 flex flex-wrap gap-2 border-b border-[#E8D9CA] pb-4">
                  {[
                    { id: 'story' as const, label: 'Scent Story' },
                    { id: 'ritual' as const, label: 'Application Ritual' },
                    { id: 'ingredients' as const, label: 'Ingredients' },
                    { id: 'shipping' as const, label: 'Packaging & Delivery' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveDossierTab(t.id)}
                      className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                        activeDossierTab === t.id
                          ? 'bg-[#3A2417] text-[#FBF6F1] shadow-xs'
                          : 'border border-[#DEC6B2] bg-[#F6ECE3] text-[#593B29] hover:border-[#3A2417]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 min-h-[160px]">
                  {activeDossierTab === 'story' && (
                    <div className="space-y-3 text-sm leading-relaxed text-[#593B29]">
                      <p>{product.description}</p>
                      <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                        <div className="rounded-xl bg-[#F5EAE0] p-3">
                          <span className="text-[10px] uppercase tracking-wider text-[#B5683C]">
                            Best Worn
                          </span>
                          <p className="mt-0.5 font-semibold text-[#3A2417]">
                            Sunlit Daytime &amp; Intimate Evenings
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#F5EAE0] p-3">
                          <span className="text-[10px] uppercase tracking-wider text-[#B5683C]">
                            Layering Partner
                          </span>
                          <p className="mt-0.5 font-semibold text-[#3A2417]">
                            Nectar Silk Body Lotion
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeDossierTab === 'ritual' && (
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 rounded-2xl bg-[#F5EAE0] p-4 text-sm leading-relaxed text-[#3A2417]">
                        <Droplets className="mt-0.5 h-5 w-5 shrink-0 text-[#B5683C]" />
                        <p>{product.ritual}</p>
                      </div>
                    </div>
                  )}

                  {activeDossierTab === 'ingredients' && (
                    <p className="rounded-2xl border border-[#E8D9CA] bg-[#F8F1EA] p-4 font-mono text-xs leading-relaxed text-[#593B29]">
                      {product.ingredients}
                    </p>
                  )}

                  {activeDossierTab === 'shipping' && (
                    <div className="space-y-3 text-sm leading-relaxed text-[#593B29]">
                      <p>
                        Every LISHÉ creation arrives nestled inside our embossed champagne keepsake
                        box with complimentary silk ribbon wrapping and two fragrance vials so you
                        can experience the scent on skin before breaking the outer seal.
                      </p>
                      <p className="text-xs text-[#8A6A52]">
                        Complimentary Atelier Delivery on orders over $95 • 30-Day Sealed Returns.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E8D9CA] pt-4 text-xs text-[#63422F]">
                <span>Dermatologist &amp; IFRA Compliant</span>
                <span className="font-display text-base italic text-[#3A2417]">
                  Look good. Feel beautiful.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: CLIENT IMPRESSIONS & INTERACTIVE REVIEWS */}
      <section
        id="client-reviews"
        className="border-y border-[#E5D3C2] bg-[#F4E8DC]/70 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                Client Impressions
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
                {product.rating.toFixed(1)} Out of 5 Stars ({product.reviewCount} Reviews)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewForm((v) => !v)}
              className="btn-lishe-outline rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
            >
              {showReviewForm ? 'Close Form' : 'Write an Impression'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mt-6 grid gap-4 rounded-3xl border border-[#DEC6B2] bg-[#FBF6F1] p-6 shadow-sm sm:grid-cols-2"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">
                  Your Name *
                </label>
                <input
                  required
                  type="text"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Elena S."
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">Rating</label>
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-4 py-2 text-sm"
                >
                  {[5, 4, 3].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">Headline</label>
                <input
                  type="text"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  placeholder="Soft, luminous, and unforgettable"
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-4 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">
                  Your Impression *
                </label>
                <textarea
                  required
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share how this fragrance or ritual wears on your skin..."
                  className="w-full rounded-xl border border-[#DECAB7] bg-white px-4 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="btn-lishe-primary rounded-full px-7 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
                >
                  Publish Impression
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2CEBC] bg-[#FBF6F1] p-6"
              >
                <div>
                  <div className="flex text-[#C98554]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#3A2417]">
                    {rev.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#593B29]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#EFE4D8] pt-3 text-[11px] text-[#8A6A52]">
                  <span className="font-semibold text-[#3A2417]">{rev.author}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED CREATIONS */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                Pair It With
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417]">
                Complete Your LISHÉ Ritual
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-medium tracking-[0.14em] text-[#3A2417] uppercase underline-offset-4 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p, idx) => (
              <Reveal key={p.id} delay={idx * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* STICKY QUICK-ADD BAR ON SCROLL */}
      {showStickyBar && (
        <div className="fixed bottom-3 left-1/2 z-30 flex w-[94vw] max-w-2xl -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-[#DEC6B2] bg-[#FBF6F1]/96 px-3.5 py-2 shadow-2xl backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={product.image}
              alt={product.name}
              className="h-10 w-9 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-medium text-[#3A2417] sm:text-lg">
                {product.name}
              </p>
              <p className="truncate text-[11px] text-[#63422F]">
                {activeVariant?.label} • {formatPrice(activeVariant?.price ?? 0)}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={!activeVariant || activeVariant.stock <= 0}
            onClick={() => activeVariant && addToCart(product, activeVariant, 1)}
            className="btn-lishe-primary shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase sm:px-5"
          >
            Add to Bag
          </button>
        </div>
      )}
    </div>
  )
}
