import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../lib/api'

const FREE_SHIPPING_THRESHOLD = 95

export function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    promoCode,
    setPromoCode,
    discountRate,
    discountAmount,
    notify,
  } = useStore()

  const [codeInput, setCodeInput] = useState(promoCode)
  const navigate = useNavigate()

  const shippingEstimate = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 8
  const taxEstimate = Math.round(Math.max(0, cartSubtotal - discountAmount) * 0.08 * 100) / 100
  const grandTotal = Math.max(0, cartSubtotal - discountAmount) + shippingEstimate + taxEstimate

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = codeInput.trim().toUpperCase()
    setPromoCode(clean)
    if (['LISHE10', 'WELCOME15', 'ATELIER20'].includes(clean)) {
      notify(`Promo ${clean} applied`, 'success')
    } else if (clean) {
      notify('Try LISHE10 (10% off) or WELCOME15 (15% off)', 'error')
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#E5D5C4] pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6A52]">
          LISHÉ BEAUTY CO.
        </p>
        <h1 className="mt-1 font-display text-4xl font-medium text-[#3A2618]">
          Your Shopping Bag
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="my-16 flex flex-col items-center rounded-3xl border border-[#E5D5C4] bg-[#F5ECE3]/70 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAD9C8] text-[#3A2618]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-3xl text-[#3A2618]">Your bag is empty</h2>
          <p className="mt-2 max-w-md text-sm text-[#6D503C]">
            Begin with our signature Damask Rose &amp; Cashmere Eau de Parfum or explore the
            4-piece Discovery Coffret.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/category/fragrance"
              className="rounded-full bg-[#3A2618] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#FBF7F3] uppercase"
            >
              Shop Fragrance
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-[#3A2618] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#3A2618] uppercase"
            >
              Browse All Categories
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Bag Items */}
          <div className="min-w-0 space-y-4 lg:col-span-8">
            <div className="flex items-center gap-3 rounded-2xl border border-[#DFCBB9] bg-[#F5ECE3] px-4 py-3.5 text-xs text-[#3A2618] sm:px-5">
              <Gift className="h-4 w-4 shrink-0 text-[#9C6F44]" />
              {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
                <span>
                  Complimentary Atelier Gift Wrapping, Free Shipping &amp; 2 Fragrance Vials
                  unlocked!
                </span>
              ) : (
                <span>
                  Add <strong>{formatPrice(FREE_SHIPPING_THRESHOLD - cartSubtotal)}</strong> more
                  to unlock complimentary shipping and luxury gift wrapping.
                </span>
              )}
            </div>

            <div className="divide-y divide-[#E6D7C8] rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5] px-4 sm:px-6">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-24 shrink-0 rounded-2xl border border-[#E8D9CA] bg-[#F2E7DC] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6A52]">
                      {item.category}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#3A2618]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#6D503C]">
                      Size / Variant: <strong>{item.variantLabel}</strong>
                    </p>
                    <p className="mt-1 text-xs text-[#8A6A52]">
                      Unit Price: {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <div className="inline-flex items-center rounded-full border border-[#DECAB7] bg-[#F5ECE3]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.variantId, item.quantity - 1)
                        }
                        className="p-2 text-[#3A2618]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.variantId, item.quantity + 1)
                        }
                        className="p-2 text-[#3A2618]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="min-w-20 text-right text-base font-semibold text-[#3A2618]">
                      {formatPrice(item.price * item.quantity)}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="rounded-full p-2 text-[#9A7D69] hover:bg-[#F3E5DA] hover:text-[#8E3A30]"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="min-w-0 lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#DFCBB9] bg-[#F5ECE3] p-4 sm:p-6">
              <h2 className="font-display text-2xl font-medium text-[#3A2618]">Order Summary</h2>

              <form onSubmit={handlePromo} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Promo code (LISHE10)"
                  className="min-w-0 flex-1 rounded-full border border-[#D8C1AE] bg-[#FBF7F3] px-3.5 py-2 text-xs text-[#3A2618] focus:border-[#3A2618] focus:outline-none sm:px-4"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full border border-[#3A2618] px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase hover:bg-[#3A2618] hover:text-[#FBF7F3]"
                >
                  Apply
                </button>
              </form>

              <div className="mt-6 space-y-2.5 text-xs text-[#6D503C]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#3A2618]">{formatPrice(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#8C5B32]">
                    <span>Privilege ({Math.round(discountRate * 100)}% Off)</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-[#3A2618]">
                    {shippingEstimate === 0 ? 'Complimentary' : formatPrice(shippingEstimate)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-[#3A2618]">{formatPrice(taxEstimate)}</span>
                </div>
                <div className="flex justify-between border-t border-[#DECAB7] pt-3 text-base font-semibold text-[#3A2618]">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#3A2618] py-3.5 text-xs font-medium tracking-[0.16em] text-[#FBF7F3] uppercase transition-colors hover:bg-[#513726]"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
