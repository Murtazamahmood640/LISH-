import { ChevronDown, Menu, Search, ShieldCheck, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../lib/api'
import type { CategorySlug } from '../types/store'
import { CategoryLineIcon, LisheWordmark } from './BrandIcons'

const CATEGORY_LINKS: { slug: CategorySlug; label: string; subTags: string[] }[] = [
  {
    slug: 'fragrance',
    label: 'Fragrance',
    subTags: ['Eau de Parfum', 'Private Extrait', 'Discovery Coffrets', 'Floral Musk', 'Warm Amber'],
  },
  {
    slug: 'skincare',
    label: 'Skincare',
    subTags: ['Rosewater Crèmes', 'Radiance Serums', 'Barrier Repair', 'Peptide Elixirs'],
  },
  {
    slug: 'haircare',
    label: 'Haircare',
    subTags: ['Alcohol-Free Hair Mists', 'Camellia Shine Oils', 'Silk Conditioning'],
  },
  {
    slug: 'bodycare',
    label: 'Bodycare',
    subTags: ['Scent Layering Lotions', 'Botanical Body Oils', 'Whipped Shea Emulsions'],
  },
  {
    slug: 'makeup',
    label: 'Makeup',
    subTags: ['Satin Lip Veils', 'Lumière Cream Blush', 'Rose-Nude Complexion'],
  },
]

const PAGE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Scent Guide', to: '/scent-guide' },
  { label: 'About Us', to: '/about' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const { cartCount, setCartOpen, products, categories } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [megaOpen, setMegaOpen] = useState(false)
  const [activeMegaSlug, setActiveMegaSlug] = useState<CategorySlug>('fragrance')
  const navigate = useNavigate()

  const activeCategoryMeta =
    categories.find((c) => c.slug === activeMegaSlug) || categories[0]
  const activeCategoryConfig =
    CATEGORY_LINKS.find((c) => c.slug === activeMegaSlug) || CATEGORY_LINKS[0]
  const activeCategoryProducts = products
    .filter((p) => p.category === activeMegaSlug)
    .slice(0, 3)

  const searchResults = query.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5)
    : []

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setSearchOpen(false)
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <>
      {/* Announcement Ribbon */}
      <div className="bg-[#3A2417] px-4 py-2 text-center text-[11px] tracking-[0.18em] text-[#F5EAE0] uppercase">
        Complimentary Atelier Gift Box &amp; Fragrance Samples Over $95 •{' '}
        <span className="font-medium text-[#E8BC96]">Code: LISHE10</span> for 10% Off
      </div>

      {/* Main Sticky Header + Hover Mega Menu Wrapper */}
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className="sticky top-0 z-40 border-b border-[#E5D3C2]/90 bg-[#FBF6F1]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          {/* Mobile menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-full p-2 text-[#3A2417] hover:bg-[#EFE2D5]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <Link
            to="/"
            onClick={() => setMegaOpen(false)}
            className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          >
            <LisheWordmark compact />
          </Link>

          {/* Desktop Navigation — Categories inside Mega Dropdown ONLY */}
          <nav className="hidden items-center gap-7 lg:flex">
            <NavLink
              to="/"
              onMouseEnter={() => setMegaOpen(false)}
              className={({ isActive }) =>
                `relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#3A2417] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#B5683C]'
                    : 'text-[#63422F] hover:text-[#3A2417]'
                }`
              }
            >
              Home
            </NavLink>

            {/* Mega Trigger Button */}
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                megaOpen ? 'text-[#B5683C]' : 'text-[#3A2417] hover:text-[#B5683C]'
              }`}
            >
              Categories
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {PAGE_LINKS.slice(1).map((p) => (
              <NavLink
                key={p.to}
                to={p.to}
                onMouseEnter={() => setMegaOpen(false)}
                className={({ isActive }) =>
                  `relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#3A2417] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#B5683C]'
                      : 'text-[#63422F] hover:text-[#3A2417]'
                  }`
                }
              >
                {p.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2 text-[#3A2417] transition-colors hover:bg-[#EFE2D5]"
              aria-label="Search boutique"
            >
              <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            <Link
              to="/admin"
              className="hidden items-center gap-1.5 rounded-full border border-[#D9C4B1] bg-[#F5ECE3] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] text-[#3A2417] uppercase transition-colors hover:border-[#3A2417] hover:bg-[#3A2417] hover:text-[#FBF6F1] sm:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="btn-lishe-primary relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8BC96] px-1 text-[10px] font-semibold text-[#2A180E]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* FULL-WIDTH CATEGORY MEGA DROPDOWN */}
        {megaOpen && (
          <div className="hidden border-t border-[#E5D3C2] bg-[#FBF6F1]/98 shadow-[0_28px_60px_-20px_rgba(42,24,14,0.28)] backdrop-blur-lg lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              {/* Column 1: Category Selector Rail */}
              <div className="col-span-3 border-r border-[#EAE0D5] pr-6">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                  Categories
                </p>
                <div className="space-y-1.5">
                  {CATEGORY_LINKS.map((cat) => {
                    const active = activeMegaSlug === cat.slug
                    return (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        onMouseEnter={() => setActiveMegaSlug(cat.slug)}
                        onClick={() => setMegaOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                          active
                            ? 'bg-[#3A2417] text-[#FBF6F1] shadow-sm'
                            : 'text-[#3A2417] hover:bg-[#F3E5D8]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <CategoryLineIcon
                            category={cat.slug}
                            className={`h-5 w-5 ${active ? 'text-[#E8BC96]' : 'text-[#B5683C]'}`}
                          />
                          {cat.label}
                        </span>
                        <span className="text-[10px] opacity-75">
                          {products.filter((p) => p.category === cat.slug).length}
                        </span>
                      </Link>
                    )
                  })}
                  <Link
                    to="/shop"
                    onClick={() => setMegaOpen(false)}
                    className="mt-2 block rounded-xl border border-[#DFC7B3] bg-[#F6ECE3] px-3.5 py-2 text-center text-[11px] font-semibold tracking-[0.14em] text-[#3A2417] uppercase hover:border-[#3A2417]"
                  >
                    Browse All Creations
                  </Link>
                </div>
              </div>

              {/* Column 2: Sub-collections & Editorial Mood */}
              <div className="col-span-3 flex flex-col justify-between pr-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                    {activeCategoryMeta?.eyebrow || 'LISHÉ COLLECTION'}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#3A2417]">
                    {activeCategoryMeta?.name || activeCategoryConfig.label}
                  </h3>
                  <p className="mt-1 font-display text-sm italic text-[#63422F]">
                    {activeCategoryMeta?.tagline}
                  </p>

                  <p className="mt-4 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6A52]">
                    Curated Highlights
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#593B29]">
                    {activeCategoryConfig.subTags.map((tag) => (
                      <li key={tag}>
                        <Link
                          to={`/category/${activeMegaSlug}`}
                          onClick={() => setMegaOpen(false)}
                          className="inline-block hover:text-[#B5683C] hover:underline"
                        >
                          • {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/category/${activeMegaSlug}`}
                  onClick={() => setMegaOpen(false)}
                  className="btn-lishe-outline mt-5 inline-flex items-center justify-center rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase"
                >
                  Explore {activeCategoryConfig.label} →
                </Link>
              </div>

              {/* Columns 3-4: Featured Products in Active Category */}
              <div className="col-span-6">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
                  Signature {activeCategoryConfig.label} Creations
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {activeCategoryProducts.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group overflow-hidden rounded-2xl border border-[#E5D3C2] bg-[#F6ECE3]/65 transition-all hover:-translate-y-1 hover:border-[#B5683C] hover:shadow-md"
                    >
                      <div className="aspect-[4/5] overflow-hidden bg-[#EFE0D2]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <p className="truncate font-display text-base font-medium text-[#3A2417]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#B5683C]">
                          {formatPrice(item.variants[0]?.price ?? 0)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#2C1C11]/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex w-80 max-w-[85vw] flex-col justify-between overflow-y-auto bg-[#FBF6F1] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#E8D9CA] pb-4">
                <LisheWordmark compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 text-[#3A2417] hover:bg-[#EFE2D5]"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B5683C]">
                  Categories
                </p>
                {CATEGORY_LINKS.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium tracking-[0.1em] text-[#3A2417] uppercase hover:bg-[#F2E6DA]"
                  >
                    <CategoryLineIcon category={cat.slug} className="h-5 w-5 text-[#B5683C]" />
                    {cat.label}
                  </Link>
                ))}
                <Link
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium tracking-[0.1em] text-[#3A2417] uppercase hover:bg-[#F2E6DA]"
                >
                  All Collections
                </Link>

                <p className="mt-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B5683C]">
                  The Maison
                </p>
                {PAGE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium tracking-[0.1em] text-[#3A2417] uppercase hover:bg-[#F2E6DA]"
                  >
                    {item.label}
                  </Link>
                ))}

                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#D9C4B1] bg-[#F5ECE3] px-3 py-2.5 text-sm font-medium tracking-[0.12em] text-[#3A2417] uppercase"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Panel
                </Link>
              </div>
            </div>
            <p className="mt-6 font-display text-lg italic text-[#63422F]">
              Look good. Feel beautiful.
            </p>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#2C1C11]/45 p-4 pt-20 backdrop-blur-xs">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DFCBB9] bg-[#FBF6F1] shadow-2xl">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center border-b border-[#E8D9CA] px-5 py-4"
            >
              <Search className="mr-3 h-5 w-5 text-[#8A6A52]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Eau de Parfum, Velvet Rose, Skincare, Hair Mist..."
                className="w-full bg-transparent text-sm text-[#3A2417] placeholder-[#9D826E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1.5 text-[#63422F] hover:bg-[#EFE2D5]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
            <div className="max-h-96 overflow-y-auto p-4">
              {!query.trim() ? (
                <div className="py-4 text-center">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8A6A52]">
                    Popular Searches
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {[
                      'Signature',
                      'Amber Silk',
                      'Rosewater',
                      'Hair Perfume',
                      'Discovery Coffret',
                    ].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="rounded-full border border-[#DFCBB9] bg-[#F5ECE3] px-3.5 py-1.5 text-xs text-[#3A2417] hover:border-[#3A2417]"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#63422F]">
                  No creations matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="divide-y divide-[#EDE0D3]">
                  {searchResults.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-4 rounded-xl p-2.5 transition-colors hover:bg-[#F3E9DF]"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-14 w-12 rounded-lg bg-[#EFE2D5] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#8A6A52]">
                          {p.category}
                        </p>
                        <p className="truncate font-display text-lg font-medium text-[#3A2417]">
                          {p.name}
                        </p>
                        <p className="truncate text-xs text-[#63422F]">{p.subtitle}</p>
                      </div>
                      <span className="text-sm font-medium text-[#3A2417]">
                        {formatPrice(p.variants[0]?.price ?? 0)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
