import { MessageSquareHeart, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LuxuryBackdrop } from '../components/LuxuryBackdrop'
import { Reveal } from '../components/Motion'
import { useStore } from '../context/StoreContext'
import { api } from '../lib/api'

interface FeedbackItem {
  id: string
  name: string
  category: string
  rating: number
  title: string
  message: string
  createdAt: string
}

const SEEDED_FEEDBACK: FeedbackItem[] = [
  {
    id: 'seed-fb-1',
    name: 'Amira K.',
    category: 'fragrance',
    rating: 5,
    title: 'LISHÉ Signature is bottled sunlight',
    message:
      'I received the Signature Eau de Parfum with the silk ribbon box and immediately fell in love. Soft Damask rose and cashmere stay on my scarf for days.',
    createdAt: '2026-11-20T12:00:00Z',
  },
  {
    id: 'seed-fb-2',
    name: 'Claire B.',
    category: 'skincare',
    rating: 5,
    title: 'Glass-skin glow with Rosewater Crème',
    message:
      'The texture melts like whipped silk without feeling greasy. Paired with Champagne Nectar Serum, my skin stays calm and luminous all day.',
    createdAt: '2026-11-18T12:00:00Z',
  },
  {
    id: 'seed-fb-3',
    name: 'Zara M.',
    category: 'haircare',
    rating: 5,
    title: 'Alcohol-free hair mist that actually shines',
    message:
      'Most hair perfumes dry out my ends—Cashmere Silk Hair Perfume leaves zero residue and gives the prettiest soft movement trail.',
    createdAt: '2026-11-15T12:00:00Z',
  },
]

export function FeedbackPage() {
  const { notify } = useStore()
  const [items, setItems] = useState<FeedbackItem[]>(SEEDED_FEEDBACK)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('fragrance')
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    void api
      .getFeedback()
      .then((serverItems) => {
        if (serverItems.length > 0) {
          setItems([...serverItems, ...SEEDED_FEEDBACK])
        }
      })
      .catch(() => {})
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const created = await api.submitFeedback({ name, category, rating, title, message })
      setItems((prev) => [created, ...prev])
      setName('')
      setTitle('')
      setMessage('')
      notify('Thank you! Your feedback has been published.', 'success')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to save feedback', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="overflow-x-hidden">
      <section className="relative border-b border-[#E5D3C2] bg-gradient-to-br from-[#F7EDE3] via-[#EFE0D2] to-[#E2C9B5] py-14">
        <LuxuryBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5683C]">
            Client Impressions &amp; Reviews
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#3A2417] sm:text-5xl">
            Community Feedback
          </h1>
          <p className="mt-3 text-sm text-[#593B29] sm:text-base">
            Rated 4.9 / 5 across Fragrance, Skincare, Haircare, Bodycare, and Makeup. Share your
            ritual experience with our atelier.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Submit Feedback Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="sticky top-24 space-y-4 rounded-[2rem] border border-[#DFC7B3] bg-[#F5ECE3] p-6 shadow-sm sm:p-7"
            >
              <div className="flex items-center gap-2 text-[#B5683C]">
                <MessageSquareHeart className="h-5 w-5" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Share Your Experience
                </span>
              </div>
              <h2 className="font-display text-3xl font-medium text-[#3A2417]">
                Leave Atelier Feedback
              </h2>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">
                  Your Name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Layla R."
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3A2417]">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-3 py-2.5 text-sm capitalize"
                  >
                    <option value="fragrance">Fragrance</option>
                    <option value="skincare">Skincare</option>
                    <option value="haircare">Haircare</option>
                    <option value="bodycare">Bodycare</option>
                    <option value="makeup">Makeup</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3A2417]">Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-3 py-2.5 text-sm"
                  >
                    {[5, 4, 3].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">Headline</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Unforgettable longevity & packaging"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3A2417]">
                  Feedback *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How did your fragrance or beauty creation perform?"
                  className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-lishe-primary w-full rounded-full py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                {submitting ? 'Publishing...' : 'Publish Feedback'}
              </button>
            </form>
          </div>

          {/* Feedback Wall */}
          <div className="space-y-4 lg:col-span-7">
            {items.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 4) * 60}>
                <article className="rounded-3xl border border-[#E5D3C2] bg-[#FDF9F5] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex text-[#C98554]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full border border-[#DECAB7] bg-[#F5ECE3] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#3A2417]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#3A2417]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#593B29]">
                    &ldquo;{item.message}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#EFE4D8] pt-3 text-xs text-[#8A6A52]">
                    <span className="font-semibold text-[#3A2417]">{item.name}</span>
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
