import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BoutiqueLoader } from '../components/BoutiqueLoader'
import {
  CategoryLineIcon,
  InstagramIcon,
  LisheSparkle,
} from '../components/BrandIcons'
import { LuxuryBackdrop } from '../components/LuxuryBackdrop'
import { Reveal, useParallaxScroll } from '../components/Motion'
import { ProductCard } from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../lib/api'
import type { CategorySlug } from '../types/store'

const BANNER_CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: 'fragrance', label: 'Fragrance' },
  { slug: 'skincare', label: 'Skincare' },
  { slug: 'haircare', label: 'Haircare' },
  { slug: 'bodycare', label: 'Bodycare' },
  { slug: 'makeup', label: 'Makeup' },
]

export function HomePage() {
  const { products, categories, loading, addToCart } = useStore()
  const [activeTab, setActiveTab] = useState<'all' | CategorySlug>('all')
  const scrollY = useParallaxScroll()

  const filteredProducts =
    activeTab === 'all'
      ? products.filter((p) => p.featured || p.bestseller).slice(0, 8)
      : products.filter((p) => p.category === activeTab)

  const fragranceProducts = products.filter((p) => p.category === 'fragrance')
  const signatureProduct =
    products.find((p) => p.id === 'prod-lishe-signature') || fragranceProducts[0]
  const bodyLotion = products.find((p) => p.id === 'prod-nectar-body-lotion')
  const hairMist = products.find((p) => p.id === 'prod-silk-hair-mist')

  const handleAddRitualTrio = () => {
    if (bodyLotion?.variants[0]) addToCart(bodyLotion, bodyLotion.variants[0], 1)
    if (signatureProduct?.variants[1] || signatureProduct?.variants[0]) {
      addToCart(signatureProduct, signatureProduct.variants[1] || signatureProduct.variants[0], 1)
    }
    if (hairMist?.variants[0]) addToCart(hairMist, hairMist.variants[0], 1)
  }

  // Clamped parallax offsets for silky smooth GPU motion
  const heroBgShift = Math.min(scrollY * 0.16, 80)
  const [heroVideoReady, setHeroVideoReady] = useState(false)
  const [videoMissing, setVideoMissing] = useState(false)
  const [campaignMuted, setCampaignMuted] = useState(true)
  const campaignVideoRef = useRef<HTMLVideoElement>(null)

  const toggleCampaignAudio = () => {
    if (!campaignVideoRef.current) return
    const nextMuted = !campaignMuted
    campaignVideoRef.current.muted = nextMuted
    setCampaignMuted(nextMuted)
  }

  return (
    <div className="overflow-x-hidden">
      {/* HERO BANNER — Clean Full-Bleed Video Background + Crisp Fallback Photo + White Left Copy */}
      <section className="relative min-h-[580px] overflow-hidden border-b border-[#DEC6B2] bg-[#3A2417] lg:min-h-[650px]">
        {/* High-craft Studio Fallback Layer visible smoothly while MP4 buffers */}
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(0, ${heroBgShift * 0.24}px, 0) scale(1.04)` }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/real-amber-faceted.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Full-Bleed Parallax Hero Video fading in seamlessly once ready */}
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(0, ${heroBgShift * 0.28}px, 0) scale(1.06)` }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
            heroVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setHeroVideoReady(true)}
            onLoadedData={() => setHeroVideoReady(true)}
            className="h-full w-full object-cover object-center"
          >
            <source src="/videos/lishe-hero.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Subtle Dark Left Scrim so White Text & Buttons Read Effortlessly Without Washing Out Video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1E1008]/78 via-[#26150C]/42 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1008]/35 via-transparent to-[#1E1008]/15"
        />

        <div className="relative z-10 mx-auto flex min-h-[580px] max-w-7xl items-center px-4 py-16 sm:px-6 lg:min-h-[650px] lg:px-8">
          <div className="max-w-xl text-white">
            <div className="animate-hero-enter inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-4 py-1.5 text-[11px] font-medium tracking-[0.24em] text-[#FBE9D7] uppercase backdrop-blur-sm">
              <LisheSparkle className="h-3 w-3 text-[#E8BC96]" />
              LISHÉ Beauty Co. • Haute Parfumerie
            </div>

            <h1 className="animate-hero-enter-delay-1 mt-5 font-display text-5xl leading-[1.05] font-medium tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-[66px]">
              Look good.
              <br />
              <span className="italic text-[#F4D4B8]">Feel beautiful.</span>
            </h1>

            <p className="animate-hero-enter-delay-2 mt-5 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              Sunlit Eau de Parfums, velvet rose extraits, and botanical beauty rituals crafted in
              soft light to linger effortlessly on skin.
            </p>

            <div className="animate-hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/category/fragrance"
                className="btn-lishe-primary inline-flex items-center gap-2.5 rounded-full border border-[#E8BC96]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-xl"
              >
                Shop Fine Fragrance
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/product/lishe-discovery-coffret"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/14 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#2A180E]"
              >
                Discovery Coffret
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BELOW-HERO CATEGORY ICONS BAR — Clean Responsive Pillars */}
      <section className="border-b border-[#E5D3C2] bg-[#FBF6F1] py-7">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-4">
            {BANNER_CATEGORIES.map((cat, idx) => {
              const count = products.filter((p) => p.category === cat.slug).length
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className={`group flex flex-col items-center rounded-2xl border border-[#E5D3C2] bg-[#F6ECE3]/75 px-3 py-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B5683C] hover:bg-[#FBF6F1] hover:shadow-md ${
                    idx === BANNER_CATEGORIES.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF6F1] to-[#EAD3BF] text-[#3A2417] ring-1 ring-[#D7B99F]/60 transition-transform duration-300 group-hover:scale-105 group-hover:text-[#B5683C]">
                    <CategoryLineIcon category={cat.slug} className="h-7 w-7" />
                  </div>
                  <span className="mt-2 text-xs font-semibold tracking-wide text-[#3A2417]">
                    {cat.label}
                  </span>
                  <span className="text-[10px] text-[#8A6A52]">
                    {count} {count === 1 ? 'Item' : 'Items'}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CATEGORY BANNERS SECTION — Animated Scroll-Reveal + Dual-Tone Icons */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5683C]">
                The Five Pillars of LISHÉ
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
                Explore by Category
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-[#3A2417] uppercase underline-offset-4 hover:underline"
            >
              View Complete Catalog <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {categories.map((cat, idx) => {
            const count = products.filter((p) => p.category === cat.slug).length
            const isHeroCategory = idx === 0
            return (
              <Reveal
                key={cat.slug}
                delay={idx * 90}
                className={
                  isHeroCategory ? 'lg:col-span-6 lg:row-span-2' : 'lg:col-span-3'
                }
              >
                <Link
                  to={`/category/${cat.slug}`}
                  className={`group relative flex h-full overflow-hidden rounded-3xl border border-[#E2CEBC] bg-[#EFE0D2] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B5683C]/60 hover:shadow-[0_24px_50px_-18px_rgba(58,36,23,0.3)] ${
                    isHeroCategory ? 'min-h-[340px] lg:min-h-[460px]' : 'min-h-[220px]'
                  }`}
                >
                  <img
                    src={cat.heroImage}
                    alt={cat.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isHeroCategory
                        ? 'bg-gradient-to-t from-[#2A180E]/88 via-[#2A180E]/32 to-transparent'
                        : 'bg-gradient-to-t from-[#2A180E]/85 via-[#2A180E]/38 to-[#2A180E]/12'
                    }`}
                  />

                  <div className="relative flex w-full flex-col justify-between p-6 text-[#FBF6F1]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#FBF6F1]/30 bg-[#3A2417]/60 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase backdrop-blur-xs">
                        <CategoryLineIcon category={cat.slug} className="h-4 w-4 text-[#F3CFB1]" />
                        {cat.featuredBadge}
                      </span>
                      <span className="text-[11px] tracking-wider text-[#EAD7C6]">
                        {count} {count === 1 ? 'Creation' : 'Creations'}
                      </span>
                    </div>

                    <div className="mt-auto">
                      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8BC96]">
                        {cat.eyebrow}
                      </p>
                      <h3
                        className={`mt-1 font-display font-medium ${
                          isHeroCategory ? 'text-4xl' : 'text-2xl'
                        }`}
                      >
                        {cat.name}
                      </h3>
                      {isHeroCategory && (
                        <p className="mt-2 max-w-md text-xs leading-relaxed text-[#F1E4D8]">
                          {cat.description}
                        </p>
                      )}
                      <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#F9EBDD] uppercase">
                        Explore {cat.name}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* FILTERABLE BESTSELLERS & SIGNATURE CREATIONS */}
      <section className="border-y border-[#E5D3C2] bg-[#F4E8DC]/75 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5683C]">
                  Curated Atelier Edit
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
                  Most-Loved Signatures
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all ${
                    activeTab === 'all'
                      ? 'bg-[#3A2417] text-[#FBF6F1] shadow-sm'
                      : 'border border-[#DEC6B2] bg-[#FBF6F1] text-[#593B29] hover:border-[#3A2417]'
                  }`}
                >
                  Featured
                </button>
                {BANNER_CATEGORIES.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setActiveTab(c.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all ${
                      activeTab === c.slug
                        ? 'bg-[#3A2417] text-[#FBF6F1] shadow-sm'
                        : 'border border-[#DEC6B2] bg-[#FBF6F1] text-[#593B29] hover:border-[#3A2417]'
                    }`}
                  >
                    <CategoryLineIcon category={c.slug} className="h-3.5 w-3.5" />
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {loading ? (
            <BoutiqueLoader label="Curating signature creations..." />
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product, idx) => (
                <Reveal key={product.id} delay={(idx % 4) * 80}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              to={activeTab === 'all' ? '/shop' : `/category/${activeTab}`}
              className="btn-luxury-sheen inline-flex items-center gap-2 rounded-full border border-[#3A2417] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#3A2417] uppercase transition-colors hover:bg-[#3A2417] hover:text-[#FBF6F1]"
            >
              Shop {activeTab === 'all' ? 'All Creations' : activeTab}{' '}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ATELIER CAMPAIGN FILM & PARALLAX STORY BAND (Video-ready for Google Vids MP4) */}
      <section className="relative overflow-hidden border-b border-[#DEC6B2] bg-gradient-to-b from-[#EFE0D2] to-[#F7EDE3] py-16">
        <LuxuryBackdrop variant="section" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#D9BFA9] bg-[#E6CFC0] p-2.5 shadow-[0_28px_60px_-20px_rgba(58,36,23,0.3)]">
              <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-[#3A2417]">
                {!videoMissing ? (
                  <video
                    ref={campaignVideoRef}
                    autoPlay
                    muted={campaignMuted}
                    loop
                    playsInline
                    poster="/images/lishe-bottle-real.jpg"
                    onError={() => setVideoMissing(true)}
                    className="h-full w-full object-cover"
                  >
                    <source src="/videos/lishe-campaign.mp4" type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src="/images/lishe-bottle-real.jpg"
                    alt="LISHÉ BEAUTY CO. Atelier Film Still"
                    style={{
                      transform: `translate3d(0, ${((scrollY % 1000) - 500) * 0.03}px, 0) scale(1.08)`,
                    }}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A180E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FBF6F1]">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8BC96]">
                      Maison Film • Autumn/Winter
                    </p>
                    <p className="font-display text-2xl italic">The Scent of Soft Light</p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleCampaignAudio}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF6F1]/45 bg-[#3A2417]/75 text-[#FBF6F1] backdrop-blur-xs transition-colors hover:bg-[#B5683C]"
                    aria-label={campaignMuted ? 'Unmute campaign film' : 'Mute campaign film'}
                    title={campaignMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
                  >
                    {campaignMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5683C]">
              Atelier Craftsmanship
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
              Macerated in Small Batches for Luminous Skin Chemistry
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#593B29]">
              Every LISHÉ flacon rests for six weeks in temperature-controlled glass before
              bottling—allowing hand-harvested Damask rose petals, Florentine orris butter, and
              golden ambergris to fuse into an intimate, sunlit second-skin veil.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#DEC6B2] py-5">
              <div>
                <p className="font-display text-2xl font-semibold text-[#3A2417]">6 Weeks</p>
                <p className="text-[11px] text-[#63422F]">Cold Maceration</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#3A2417]">22–28%</p>
                <p className="text-[11px] text-[#63422F]">Pure Parfum Oil</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#3A2417]">5 Pillars</p>
                <p className="text-[11px] text-[#63422F]">Full Ritual Care</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/product/lishe-signature-eau-de-parfum"
                className="btn-luxury-sheen rounded-full bg-[#3A2417] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#FBF6F1] uppercase hover:bg-[#523321]"
              >
                Explore Signature EDP
              </Link>
              <Link
                to="/category/skincare"
                className="rounded-full border border-[#3A2417] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#3A2417] uppercase hover:bg-[#3A2417] hover:text-[#FBF6F1]"
              >
                Explore Skincare
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SCENT LAYERING RITUAL PARALLAX BANNER WITH FULL-BLEED BACKGROUND VIDEO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#DEC6B2] bg-[#3A2417] text-[#FBF6F1] shadow-2xl">
            {/* Atmospheric Background Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/images/real-amber-faceted.jpg"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
            >
              <source src="/videos/lishe-montage.mp4" type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D1A0F]/92 via-[#3A2417]/82 to-[#2D1A0F]/68" />
            <div className="relative z-10 grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D39567]/40 bg-[#D39567]/15 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8BC96] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  The LISHÉ Layering Architecture
                </div>
                <h2 className="mt-4 font-display text-3xl font-medium sm:text-4xl">
                  Double Your Fragrance Longevity in Three Silk Steps
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E6D4C4]">
                  Perfume molecules evaporate faster on dry skin. Anchor your Eau de Parfum with
                  Nectar Silk Body Lotion and finish with our alcohol-free Cashmere Silk Hair
                  Perfume.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[#FBF6F1]/15 bg-[#FBF6F1]/8 p-4 transition-transform duration-300 hover:-translate-y-1">
                    <span className="text-[10px] tracking-[0.2em] text-[#E8BC96] uppercase">
                      01 • Bodycare
                    </span>
                    <p className="mt-1 font-display text-lg">Nectar Silk Lotion</p>
                    <p className="mt-0.5 text-xs text-[#D8C4B2]">
                      Hydrates &amp; primes pulse points
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#FBF6F1]/15 bg-[#FBF6F1]/8 p-4 transition-transform duration-300 hover:-translate-y-1">
                    <span className="text-[10px] tracking-[0.2em] text-[#E8BC96] uppercase">
                      02 • Fragrance
                    </span>
                    <p className="mt-1 font-display text-lg">LISHÉ Signature EDP</p>
                    <p className="mt-0.5 text-xs text-[#D8C4B2]">22% oil concentration trail</p>
                  </div>
                  <div className="rounded-2xl border border-[#FBF6F1]/15 bg-[#FBF6F1]/8 p-4 transition-transform duration-300 hover:-translate-y-1">
                    <span className="text-[10px] tracking-[0.2em] text-[#E8BC96] uppercase">
                      03 • Haircare
                    </span>
                    <p className="mt-1 font-display text-lg">Cashmere Hair Mist</p>
                    <p className="mt-0.5 text-xs text-[#D8C4B2]">Luminous movement halo</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleAddRitualTrio}
                    className="btn-luxury-sheen inline-flex items-center gap-2 rounded-full bg-[#E8BC96] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#2A180E] uppercase transition-colors hover:bg-[#F3D2B5]"
                  >
                    Add Complete 3-Step Ritual ({formatPrice(238)})
                  </button>
                  <Link
                    to="/category/fragrance"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8BC96]/50 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FBF6F1] uppercase hover:bg-[#FBF6F1]/10"
                  >
                    Customize Yours
                  </Link>
                </div>
              </div>

              {/* 5-Category Ritual Montage Reel */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-[#FBF6F1]/25 bg-[#2A180E]/50 p-2 shadow-2xl">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/real-amber-faceted.jpg"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  >
                    <source src="/videos/lishe-montage.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* @lishe.beauty SOCIAL COMMUNITY LOOKBOOK */}
      <section className="border-t border-[#E5D3C2] bg-[#F4E8DC]/65 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#B5683C] uppercase">
                  <InstagramIcon className="h-4 w-4" />
                  @lishe.beauty • 287K Followers
                </div>
                <h2 className="mt-1 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
                  Moments in Soft Light
                </h2>
              </div>
              <p className="font-display text-lg italic text-[#63422F]">
                Skincare • Haircare • Fragrance • Bodycare • #LISHÉ
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              {
                img: '/images/lishe-bottle-real.jpg',
                title: 'Signature EDP',
                to: '/product/lishe-signature-eau-de-parfum',
              },
              {
                img: '/images/real-velvet-ribbed.jpg',
                title: 'Velvet Rose',
                to: '/product/velvet-rose-eau-de-parfum',
              },
              {
                img: '/images/real-amber-faceted.jpg',
                title: 'Amber Silk',
                to: '/product/amber-silk-extrait-de-parfum',
              },
              {
                img: '/images/real-skincare-duo.jpg',
                title: 'Rosewater Crème',
                to: '/product/rosewater-luminous-creme',
              },
              {
                img: '/images/real-hair-mist-silk.jpg',
                title: 'Hair Perfume',
                to: '/product/cashmere-silk-hair-perfume',
              },
              {
                img: '/images/real-fleur-mist-shadows.jpg',
                title: 'Ivory Oud',
                to: '/product/ivory-oud-reserve',
              },
            ].map((tile, idx) => (
              <Reveal key={tile.title} delay={idx * 65}>
                <Link
                  to={tile.to}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-[#E0CEBC] bg-[#EFE0D2] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    src={tile.img}
                    alt={tile.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A180E]/80 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-[11px] font-medium tracking-wider text-[#FBF6F1] uppercase">
                      {tile.title}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
