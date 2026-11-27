import { ArrowRight, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { BoutiqueLoader } from '../components/BoutiqueLoader'
import { Reveal, useParallaxScroll } from '../components/Motion'
import { ProductCard } from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import type { CategorySlug } from '../types/store'

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export function CategoryPage() {
  const { slug } = useParams<{ slug?: CategorySlug }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const { products, categories, loading } = useStore()
  const scrollY = useParallaxScroll()

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [selectedFamily, setSelectedFamily] = useState<string>('all')
  const [maxPrice, setMaxPrice] = useState<number>(250)

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '')
    setSelectedFamily('all')
  }, [slug, searchParams])

  const activeCategory = categories.find((c) => c.slug === slug)

  const categoryProducts = useMemo(() => {
    return slug ? products.filter((p) => p.category === slug) : products
  }, [products, slug])

  const scentFamilies = useMemo(() => {
    const set = new Set<string>()
    categoryProducts.forEach((p) => {
      if (p.scentFamily) set.add(p.scentFamily)
      else if (p.collection) set.add(p.collection)
    })
    return ['all', ...Array.from(set)]
  }, [categoryProducts])

  const filtered = useMemo(() => {
    let list = [...categoryProducts]

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.scentFamily || '').toLowerCase().includes(q)
      )
    }

    if (selectedFamily !== 'all') {
      list = list.filter((p) => (p.scentFamily || p.collection) === selectedFamily)
    }

    list = list.filter((p) => {
      const lowestPrice = Math.min(...p.variants.map((v) => v.price))
      return lowestPrice <= maxPrice
    })

    if (sortBy === 'price-asc') {
      list.sort(
        (a, b) =>
          Math.min(...a.variants.map((v) => v.price)) -
          Math.min(...b.variants.map((v) => v.price))
      )
    } else if (sortBy === 'price-desc') {
      list.sort(
        (a, b) =>
          Math.min(...b.variants.map((v) => v.price)) -
          Math.min(...a.variants.map((v) => v.price))
      )
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating)
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured))
    }

    return list
  }, [categoryProducts, searchTerm, selectedFamily, maxPrice, sortBy])

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedFamily('all')
    setMaxPrice(250)
    setSortBy('featured')
    if (searchParams.has('q')) {
      searchParams.delete('q')
      setSearchParams(searchParams)
    }
  }

  const heroParallax = Math.min(scrollY * 0.1, 45)
  const isWideHero = !slug || slug === 'fragrance' || slug === 'haircare'

  // Dedicated distinct image per category
  const heroImageSrc =
    slug === 'haircare'
      ? '/images/banner-haircare-silk.jpg'
      : slug === 'skincare'
        ? '/images/real-skincare-duo.jpg'
        : slug === 'bodycare'
          ? '/images/real-bodycare-pedestal.jpg'
          : slug === 'makeup'
            ? '/images/real-makeup-duo.jpg'
            : '/images/real-amber-faceted.jpg'

  return (
    <div className="bg-[#FBF6F1]">
      {/* SEAMLESS EDITORIAL CATEGORY HERO */}
      <section className="relative min-h-[410px] overflow-hidden border-b border-[#E5D3C2] bg-gradient-to-br from-[#F6EBE1] via-[#EFE0D2] to-[#E6D0BC] lg:min-h-[460px]">
        {/* Wide Video / Silk Hero (for Fragrance, All, Haircare) */}
        {isWideHero ? (
          <>
            <div
              aria-hidden="true"
              style={{ transform: `translate3d(0, ${heroParallax}px, 0) scale(1.04)` }}
              className="pointer-events-none absolute inset-y-0 right-0 w-full transition-transform duration-150 ease-out lg:w-[68%]"
            >
              {slug === 'fragrance' || !slug ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={heroImageSrc}
                  className="h-full w-full object-cover object-center"
                >
                  <source
                    src={
                      slug === 'fragrance'
                        ? '/videos/lishe-campaign.mp4'
                        : '/videos/lishe-hero.mp4'
                    }
                    type="video/mp4"
                  />
                </video>
              ) : (
                <img
                  src={heroImageSrc}
                  alt={activeCategory?.name || 'Haircare'}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4E7DB] via-[#F4E7DB]/88 via-42% to-transparent"
            />
          </>
        ) : (
          /* Clean Split Studio Portrait Composition (Skincare, Bodycare, Makeup — full bottle/lipstick never cropped) */
          <>
            <div
              aria-hidden="true"
              style={{ transform: `translate3d(0, ${heroParallax * 0.5}px, 0)` }}
              className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-end px-4 transition-transform duration-150 ease-out sm:px-12 lg:w-[56%] lg:pr-16"
            >
              <div className="relative h-[370px] w-full max-w-[480px] overflow-hidden rounded-[2rem] border border-[#E2CBB7] bg-[#EAD6C5] shadow-[0_28px_60px_-20px_rgba(58,36,23,0.28)] sm:h-[400px]">
                <img
                  src={heroImageSrc}
                  alt={activeCategory?.name || 'LISHÉ Studio'}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            {/* Mobile & Tablet Shade Overlay so dark espresso copy reads crisply over the bottle photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4E7DB]/92 via-[#F4E7DB]/84 to-[#F4E7DB]/76 backdrop-blur-[1px] lg:hidden"
            />
          </>
        )}

        {/* Left Editorial Typography */}
        <div className="relative z-10 mx-auto flex min-h-[410px] max-w-7xl items-center px-4 py-12 sm:px-6 lg:min-h-[460px] lg:px-8">
          <div className="max-w-xl">
            <nav className="flex items-center gap-2 text-xs text-[#6D503C]">
              <Link to="/" className="hover:text-[#3A2417]">
                Home
              </Link>
              <span>/</span>
              <span className="font-medium text-[#3A2417]">
                {activeCategory ? activeCategory.name : 'All Collections'}
              </span>
            </nav>

            <h1 className="mt-4 font-display text-4xl leading-[1.08] font-medium text-[#3A2417] sm:text-5xl lg:text-[54px]">
              {activeCategory ? activeCategory.headline : 'All Fragrance & Beauty Rituals'}
            </h1>

            <p className="mt-3 font-display text-xl italic text-[#5B402D] sm:text-2xl">
              {activeCategory ? activeCategory.tagline : 'Look good. Feel beautiful.'}
            </p>

            {activeCategory?.description && (
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#63422F]">
                {activeCategory.description}
              </p>
            )}

            <div className="mt-7">
              <a
                href="#catalog-grid"
                className="btn-lishe-primary inline-flex items-center gap-3 rounded-full py-3 pl-6 pr-4 text-xs font-semibold tracking-[0.12em] uppercase"
              >
                <span>Explore {activeCategory ? activeCategory.name : 'Collection'}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#FBF6F1]/40 bg-[#FBF6F1]/12">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN SINGLE-ROW FILTER BAR & PRODUCT GRID */}
      <section id="catalog-grid" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 rounded-3xl border border-[#E6D7C8] bg-[#FAF3EC] p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:px-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A6A52]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by note or name..."
                className="w-full rounded-full border border-[#E2CEBC] bg-[#FBF6F1] py-2 pl-10 pr-4 text-xs text-[#3A2417] placeholder-[#9D826E] focus:border-[#3A2417] focus:outline-none"
              />
            </div>

            <select
              value={selectedFamily}
              onChange={(e) => setSelectedFamily(e.target.value)}
              className="rounded-full border border-[#E2CEBC] bg-[#FBF6F1] px-4 py-2 text-xs font-medium text-[#3A2417] focus:border-[#3A2417] focus:outline-none"
            >
              {scentFamilies.map((fam) => (
                <option key={fam} value={fam}>
                  {fam === 'all' ? 'All Notes & Rituals' : fam}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="flex items-center gap-2.5 text-xs font-medium text-[#593B29]">
              <span>Max Price: ${maxPrice}</span>
              <input
                type="range"
                min={40}
                max={250}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-[#3A2417]"
              />
            </label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-[#E2CEBC] bg-[#FBF6F1] px-4 py-2 text-xs font-medium text-[#3A2417] focus:border-[#3A2417] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-[#63422F]">
          <span>
            Showing <strong>{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'creation' : 'creations'}
          </span>
          {(searchTerm || selectedFamily !== 'all' || maxPrice < 250) && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-[#3A2417] underline underline-offset-4"
            >
              <X className="h-3.5 w-3.5" /> Reset Filters
            </button>
          )}
        </div>

        {loading ? (
          <BoutiqueLoader label="Loading collection..." />
        ) : filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#E5D5C4] bg-[#F5ECE3] p-12 text-center">
            <h3 className="font-display text-3xl text-[#3A2417]">No matching creations</h3>
            <p className="mt-2 text-sm text-[#63422F]">
              Try adjusting your price range or clearing your search filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn-lishe-primary mt-5 rounded-full px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 4) * 70}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
