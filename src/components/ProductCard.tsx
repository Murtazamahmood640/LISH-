import { ArrowUpRight, Heart, ShoppingBag, Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../lib/api'
import type { Product } from '../types/store'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore()
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    product.variants.length > 1 ? 1 : 0
  )

  const activeVariant = product.variants[selectedVariantIdx] || product.variants[0]
  const isWishlisted = wishlist.includes(product.id)

  const quickNotes = product.notes
    ? [...product.notes.top.slice(0, 1), ...product.notes.heart.slice(0, 1), ...product.notes.base.slice(0, 1)]
    : product.keyActives?.slice(0, 3) || []

  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-[#E2CEBC] bg-[#EFE0D2] shadow-[0_12px_32px_-16px_rgba(58,36,23,0.28)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C98C5E] hover:shadow-[0_26px_54px_-18px_rgba(58,36,23,0.45)]">
      {/* Full-Bleed Product Visual (Blurs & zooms slightly on hover like Uiverse glass card) */}
      <Link to={`/product/${product.slug}`} className="block h-full w-full">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-[0.65] group-hover:blur-[2px]"
        />
      </Link>

      {/* Subtle Resting Bottom Gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#24140B]/82 via-[#24140B]/30 to-transparent transition-opacity duration-300 group-hover:opacity-0" />

      {/* Top Floating Badges */}
      <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="rounded-full bg-[#3A2417]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#FBF6F1] uppercase backdrop-blur-xs">
            New
          </span>
        )}
        {product.bestseller && (
          <span className="rounded-full border border-[#FBF6F1]/40 bg-[#FBF6F1]/88 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#3A2417] uppercase backdrop-blur-xs">
            Bestseller
          </span>
        )}
        {activeVariant?.compareAtPrice && activeVariant.compareAtPrice > activeVariant.price && (
          <span className="rounded-full bg-[#C98554] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#24140B] uppercase">
            Save {formatPrice(activeVariant.compareAtPrice - activeVariant.price)}
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        type="button"
        onClick={() => toggleWishlist(product.id)}
        className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#FBF6F1]/45 bg-[#FBF6F1]/85 text-[#3A2417] shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[#3A2417] hover:text-[#FBF6F1]"
        aria-label="Save to wishlist"
      >
        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#B5683C] text-[#B5683C]' : ''}`} />
      </button>

      {/* Resting Minimal Caption (Fades out smoothly on hover) */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 text-[#FBF6F1] transition-all duration-300 group-hover:translate-y-3 group-hover:opacity-0">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E8BC96]">
            {product.category}
          </p>
          <h3 className="truncate font-display text-xl leading-tight font-medium">
            {product.name}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-[#FBF6F1]/30 bg-[#2A180E]/65 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
          {formatPrice(activeVariant?.price ?? 0)}
        </span>
      </div>

      {/* Uiverse-Style Glassmorphic Hover-Reveal Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-[#1F1109]/95 via-[#2C180D]/80 to-[#3A2417]/35 p-5 opacity-0 backdrop-blur-[3px] transition-all duration-500 ease-out group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="translate-y-4 transition-transform duration-500 ease-out group-hover:translate-y-0">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8BC96]">
            <span>{product.concentration || product.collection}</span>
            <span className="inline-flex items-center gap-1 text-[#FBF6F1]">
              <Star className="h-3 w-3 fill-[#D89A6C] text-[#D89A6C]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-display text-2xl leading-tight font-medium text-[#FBF6F1] transition-colors hover:text-[#E8BC96]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 line-clamp-2 font-display text-sm italic text-[#E7D2C0]">
            {product.subtitle}
          </p>

          {/* Scent Notes / Key Actives Pills */}
          {quickNotes.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {quickNotes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-[#FBF6F1]/20 bg-[#FBF6F1]/10 px-2.5 py-0.5 text-[10px] text-[#F5E5D6]"
                >
                  {note}
                </span>
              ))}
            </div>
          )}

          {/* Size / Shade Variant Pills */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.variants.map((variant, idx) => (
              <button
                key={variant.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  setSelectedVariantIdx(idx)
                }}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide transition-all ${
                  idx === selectedVariantIdx
                    ? 'bg-[#E8BC96] text-[#24140B] shadow-sm'
                    : 'border border-[#FBF6F1]/25 bg-[#FBF6F1]/10 text-[#FBF6F1] hover:border-[#E8BC96]'
                }`}
              >
                {variant.label}
              </button>
            ))}
          </div>

          {/* Animated Action Buttons */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              disabled={!activeVariant || activeVariant.stock <= 0}
              onClick={() => activeVariant && addToCart(product, activeVariant, 1)}
              className="btn-lishe-primary flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E8BC96]/40 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase disabled:opacity-50"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {activeVariant && activeVariant.stock > 0
                ? `Add • ${formatPrice(activeVariant.price)}`
                : 'Sold Out'}
            </button>

            <Link
              to={`/product/${product.slug}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FBF6F1]/40 bg-[#FBF6F1]/15 text-[#FBF6F1] backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:border-[#E8BC96] hover:bg-[#E8BC96] hover:text-[#24140B]"
              aria-label={`View ${product.name} details`}
              title="View full product page"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
