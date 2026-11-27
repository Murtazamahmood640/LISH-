import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../lib/api'

const FREE_GIFT_THRESHOLD = 95

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    promoCode,
    setPromoCode,
    discountRate,
    discountAmount,
    notify,
  } = useStore()
  const [promoInput, setPromoInput] = useState(promoCode)
  const navigate = useNavigate()

  if (!cartOpen) return null

  const remainingForFreeShipping = Math.max(0, FREE_GIFT_THRESHOLD - cartSubtotal)
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_GIFT_THRESHOLD) * 100))
  const finalEstimate = Math.max(0, cartSubtotal - discountAmount)

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = promoInput.trim().toUpperCase()
    setPromoCode(clean)
    if (['LISHE10', 'WELCOME15', 'ATELIER20'].includes(clean)) {
      notify(`Promo code ${clean} applied`, 'success')
    } else if (clean) {
      notify('Invalid code. Try LISHE10 or WELCOME15.', 'error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#2C1C11]/45 backdrop-blur-xs transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative flex h-full w-full max-w-md flex-col bg-[#FBF7F3] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8D9CA] px-6 py-5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8A6A52]">
              LISHÉ BEAUTY CO.
            </p>
            <h2 className="font-display text-2xl font-medium text-[#3A2618]">Your Atelier Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-full p-2 text-[#6D503C] transition-colors hover:bg-[#EFE4D8] hover:text-[#3A2618]"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Complimentary Gift Progress */}
        <div className="border-b border-[#EDE0D3] bg-[#F5ECE3] px-6 py-3.5">
          <div className="flex items-center gap-2 text-xs text-[#3A2618]">
            <Gift className="h-4 w-4 shrink-0 text-[#B48454]" />
            {remainingForFreeShipping > 0 ? (
              <span>
                Add <strong>{formatPrice(remainingForFreeShipping)}</strong> for complimentary luxury
                gift wrap &amp; 2 discovery vials.
              </span>
            ) : (
              <span className="font-medium text-[#3A2618]">
                Unlocked: Complimentary Atelier Gift Box &amp; 2 Scent Vials!
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E3D1C0]">
            <div
              className="h-full rounded-full bg-[#3A2618] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F2E7DC] text-[#8A6A52]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl text-[#3A2618]">Your bag is empty</h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6D503C]">
                Explore our signature Eau de Parfums, rosewater skincare, and scented layering
                rituals.
              </p>
              <Link
                to="/category/fragrance"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3A2618] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#FBF7F3] uppercase hover:bg-[#513726]"
              >
                Explore Fragrance <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-4 border-b border-[#EDE0D3] pb-5 last:border-none"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 shrink-0 rounded-xl border border-[#E8D9CA] bg-[#F4EAE0] object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-lg leading-tight font-medium text-[#3A2618]">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          className="text-[#9A7D69] hover:text-[#8E3A30]"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6D503C]">{item.variantLabel}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#DECAB7] bg-[#F5ECE3]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.variantId, item.quantity - 1)
                          }
                          className="p-1.5 text-[#3A2618] hover:opacity-70"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-medium text-[#3A2618]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.variantId, item.quantity + 1)
                          }
                          className="p-1.5 text-[#3A2618] hover:opacity-70"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#3A2618]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-[#E8D9CA] bg-[#F5ECE3] px-6 py-5">
            <form onSubmit={handleApplyPromo} className="mb-4 flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (try LISHE10)"
                className="flex-1 rounded-full border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2 text-xs text-[#3A2618] placeholder-[#9D826E] focus:border-[#3A2618] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full border border-[#3A2618] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#3A2618] uppercase hover:bg-[#3A2618] hover:text-[#FBF7F3]"
              >
                Apply
              </button>
            </form>

            <div className="space-y-1.5 text-xs text-[#6D503C]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#3A2618]">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#8C5B32]">
                  <span>Privilege Discount ({Math.round(discountRate * 100)}%)</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {cartSubtotal >= FREE_GIFT_THRESHOLD ? 'Complimentary' : 'Calculated at checkout'}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2D0BE] pt-2 text-sm font-semibold text-[#3A2618]">
                <span>Estimated Total</span>
                <span>{formatPrice(finalEstimate)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="flex items-center justify-center rounded-full border border-[#3A2618] py-3 text-xs font-medium tracking-[0.14em] text-[#3A2618] uppercase transition-colors hover:bg-[#EFE2D5]"
              >
                View Bag
              </Link>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false)
                  navigate('/checkout')
                }}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#3A2618] py-3 text-xs font-medium tracking-[0.14em] text-[#FBF7F3] uppercase transition-colors hover:bg-[#513726]"
              >
                Checkout <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
