import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { api, formatPrice } from '../lib/api'
import type { Order } from '../types/store'

export function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    promoCode,
    setPromoCode,
    discountAmount,
    clearCart,
    refreshCatalog,
    refreshOrders,
    notify,
  } = useStore()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [country, setCountry] = useState('United States')

  const [shippingOption, setShippingOption] = useState<'standard' | 'express' | 'courier'>('standard')
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'cod'>('card')
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242')
  const [cardExpiry, setCardExpiry] = useState('09/29')
  const [cardCvc, setCardCvc] = useState('842')
  const [giftNote, setGiftNote] = useState('')
  const [promoInput, setPromoInput] = useState(promoCode)

  const [submitting, setSubmitting] = useState(false)
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)

  const standardCost = cartSubtotal >= 95 ? 0 : 8
  const shippingMap = {
    standard: { label: 'Atelier Standard Delivery (3–5 Days)', cost: standardCost },
    express: { label: 'Express Couture Air (1–2 Days)', cost: 14 },
    courier: { label: 'Same-Day White-Glove Courier', cost: 24 },
  }

  const shippingCost = shippingMap[shippingOption].cost
  const taxableBase = Math.max(0, cartSubtotal - discountAmount)
  const tax = Math.round(taxableBase * 0.08 * 100) / 100
  const total = Math.round((taxableBase + shippingCost + tax) * 100) / 100

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = promoInput.trim().toUpperCase()
    setPromoCode(clean)
    if (['LISHE10', 'WELCOME15', 'ATELIER20'].includes(clean)) {
      notify(`Code ${clean} applied`, 'success')
    } else if (clean) {
      notify('Invalid promo code. Try LISHE10 or WELCOME15.', 'error')
    }
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (cart.length === 0) return

    setSubmitting(true)
    try {
      const paymentLabel =
        paymentMethod === 'card'
          ? `Credit Card (•••• ${cardNumber.slice(-4) || '4242'})`
          : paymentMethod === 'apple'
            ? 'Apple Pay Express'
            : 'Cash on Delivery'

      const order = await api.createOrder({
        customer: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          state: state.trim(),
          postalCode: postalCode.trim(),
          country: country.trim(),
        },
        items: cart.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          name: item.name,
          variantLabel: item.variantLabel,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: cartSubtotal,
        discount: discountAmount,
        promoCode: discountAmount > 0 ? promoCode : undefined,
        shippingCost,
        shippingMethod: shippingMap[shippingOption].label,
        tax,
        total,
        paymentMethod: paymentLabel,
        giftNote: giftNote.trim() || undefined,
      })

      setPlacedOrder(order)
      clearCart()
      await Promise.all([refreshCatalog(), refreshOrders()])
      notify(`Order ${order.orderNumber} confirmed!`, 'success')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to place order', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#DFCBB9] bg-[#FDF9F5] p-8 shadow-lg sm:p-12">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFE2D5] text-[#3A2618]">
              <CheckCircle2 className="h-9 w-9 text-[#6F8B58]" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9C6F44]">
              Order Confirmed
            </p>
            <h1 className="mt-1 font-display text-4xl font-medium text-[#3A2618]">
              Thank You, {placedOrder.customer.firstName}
            </h1>
            <p className="mt-2 text-sm text-[#6D503C]">
              Your LISHÉ Atelier order{' '}
              <strong className="font-mono text-[#3A2618]">{placedOrder.orderNumber}</strong> is
              being prepared with complimentary gift wrapping and two scent vials.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E8D9CA] bg-[#F6EFE8] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3A2618]">
              Order Receipt
            </h2>
            <div className="mt-4 space-y-3">
              {placedOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium text-[#3A2618]">{item.name}</p>
                      <p className="text-[#6D503C]">
                        {item.variantLabel} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-[#3A2618]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 border-t border-[#DECAB7] pt-4 text-xs text-[#6D503C]">
              <div className="flex justify-between">
                <span>Shipping ({placedOrder.shippingMethod})</span>
                <span>
                  {placedOrder.shippingCost === 0
                    ? 'Complimentary'
                    : formatPrice(placedOrder.shippingCost)}
                </span>
              </div>
              {placedOrder.discount > 0 && (
                <div className="flex justify-between text-[#8C5B32]">
                  <span>Discount ({placedOrder.promoCode})</span>
                  <span>-{formatPrice(placedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(placedOrder.tax)}</span>
              </div>
              <div className="flex justify-between pt-1.5 text-base font-semibold text-[#3A2618]">
                <span>Total Paid</span>
                <span>{formatPrice(placedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-[#3A2618] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#FBF7F3] uppercase"
            >
              Continue Shopping
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3A2618] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#3A2618] uppercase"
            >
              <ShieldCheck className="h-4 w-4" /> View Order in Admin Panel
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl text-[#3A2618]">Your Checkout Bag is Empty</h1>
        <p className="mt-2 text-sm text-[#6D503C]">
          Add your favorite fragrances or beauty rituals before checking out.
        </p>
        <Link
          to="/category/fragrance"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3A2618] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#FBF7F3] uppercase"
        >
          <ArrowLeft className="h-4 w-4" /> Explore Fragrance
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl overflow-x-hidden px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D5C4] pb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6A52]">
            LISHÉ Atelier Checkout
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#3A2618] sm:text-4xl">
            Complete Your Order
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#6D503C]">
          <Lock className="h-3.5 w-3.5 text-[#9C6F44]" /> Encrypted Checkout
        </span>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Form Steps */}
        <div className="min-w-0 space-y-6 lg:col-span-7 lg:space-y-8">
          {/* 1. Contact & Shipping */}
          <section className="rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5] p-4 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#3A2618]">
              1. Client &amp; Shipping Details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                  First Name *
                </label>
                <input
                  required
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Amira"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                  Last Name *
                </label>
                <input
                  required
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Khoury"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="amira@example.com"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0192"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                  Street Address *
                </label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="418 Mercer Street, Apt 6B"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">City *</label>
                <input
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                    State / Region *
                  </label>
                  <input
                    required
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="NY"
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                    Postal Code *
                  </label>
                  <input
                    required
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10013"
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                  Country *
                </label>
                <input
                  required
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Delivery Method & Gift Note */}
          <section className="rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5] p-4 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-medium text-[#3A2618]">
              <Truck className="h-5 w-5 text-[#9C6F44]" />
              2. Delivery &amp; Atelier Wrapping
            </h2>
            <div className="mt-4 space-y-3">
              {(['standard', 'express', 'courier'] as const).map((key) => {
                const opt = shippingMap[key]
                return (
                  <label
                    key={key}
                    className={`flex cursor-pointer flex-col gap-1.5 rounded-2xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:p-4 ${
                      shippingOption === key
                        ? 'border-[#3A2618] bg-[#F5ECE3]'
                        : 'border-[#DECAB7] bg-[#FBF7F3]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingOption === key}
                        onChange={() => setShippingOption(key)}
                        className="shrink-0 accent-[#3A2618]"
                      />
                      <span className="text-sm font-medium text-[#3A2618]">{opt.label}</span>
                    </div>
                    <span className="pl-6 text-sm font-semibold text-[#3A2618] sm:pl-0">
                      {opt.cost === 0 ? 'Complimentary' : formatPrice(opt.cost)}
                    </span>
                  </label>
                )
              })}
            </div>

            <div className="mt-5">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#5B402D]">
                <Gift className="h-3.5 w-3.5 text-[#9C6F44]" />
                Complimentary Handwritten Gift Card Message (Optional)
              </label>
              <textarea
                rows={2}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a personal note for our embossed champagne gift card..."
                className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
              />
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="rounded-3xl border border-[#E6D7C8] bg-[#FDF9F5] p-4 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-medium text-[#3A2618]">
              <CreditCard className="h-5 w-5 text-[#9C6F44]" />
              3. Payment Selection
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { id: 'card' as const, label: 'Credit / Debit Card' },
                { id: 'apple' as const, label: 'Apple Pay Express' },
                { id: 'cod' as const, label: 'Cash on Delivery' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`rounded-2xl border px-4 py-3 text-xs font-semibold tracking-wide transition-colors ${
                    paymentMethod === m.id
                      ? 'border-[#3A2618] bg-[#3A2618] text-[#FBF7F3]'
                      : 'border-[#DECAB7] bg-[#FBF7F3] text-[#3A2618]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-3">
                  <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                    Card Number
                  </label>
                  <input
                    required
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">
                    Expiry (MM/YY)
                  </label>
                  <input
                    required
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#5B402D]">CVC</label>
                  <input
                    required
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF7F3] px-4 py-2.5 text-sm text-[#3A2618] focus:border-[#3A2618] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Sticky Order Summary */}
        <div className="min-w-0 lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#DFCBB9] bg-[#F5ECE3] p-4 sm:p-7">
            <h2 className="font-display text-2xl font-medium text-[#3A2618]">
              Your Selection ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <div className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center gap-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-14 shrink-0 rounded-xl border border-[#E2D0BE] bg-[#FBF7F3] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-lg font-medium text-[#3A2618]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#6D503C]">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#3A2618]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[#E2D0BE] bg-[#FBF7F3] p-3 text-xs text-[#5B402D]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#9C6F44]" />
              <span>Includes 2 complimentary LISHÉ fragrance discovery vials.</span>
            </div>

            <div className="mt-5 flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (LISHE10)"
                className="min-w-0 flex-1 rounded-full border border-[#D8C1AE] bg-[#FBF7F3] px-3.5 py-2 text-xs text-[#3A2618] focus:border-[#3A2618] focus:outline-none sm:px-4"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="shrink-0 rounded-full border border-[#3A2618] px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase hover:bg-[#3A2618] hover:text-[#FBF7F3]"
              >
                Apply
              </button>
            </div>

            <div className="mt-5 space-y-2 border-t border-[#DECAB7] pt-4 text-xs text-[#6D503C]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#3A2618]">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#8C5B32]">
                  <span>Discount ({promoCode})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="font-medium text-[#3A2618]">
                  {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-medium text-[#3A2618]">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between border-t border-[#DECAB7] pt-3 text-base font-semibold text-[#3A2618]">
                <span>Total Due</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-lishe-primary mt-6 w-full rounded-full py-4 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-60"
            >
              {submitting ? 'Confirming Order...' : `Place Order • ${formatPrice(total)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
