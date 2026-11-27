import { ArrowRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LuxuryBackdrop } from '../components/LuxuryBackdrop'
import { ProductCard } from '../components/ProductCard'
import { useStore } from '../context/StoreContext'

const MOODS = [
  {
    id: 'floral-musk',
    title: 'Sunlit & Cashmere Soft',
    accord: 'Floral Musk',
    desc: 'Dewy white pear, Damask rose, and warm skin musk for effortless daily poise.',
    matchIds: ['prod-lishe-signature', 'prod-velvet-rose', 'prod-discovery-coffret'],
  },
  {
    id: 'warm-amber',
    title: 'Golden & Enveloping',
    accord: 'Warm Amber',
    desc: 'Saffron thread, jasmine sambac, and Mysore sandalwood for velvet evening presence.',
    matchIds: ['prod-amber-silk', 'prod-ivory-oud', 'prod-discovery-coffret'],
  },
  {
    id: 'sheer-veil',
    title: 'Airy & Botanical Sheer',
    accord: 'Sheer White Floral',
    desc: 'Neroli blossom, orange flower, and alcohol-free hair mist for post-bath freshness.',
    matchIds: ['prod-fleur-blanche', 'prod-silk-hair-mist', 'prod-nectar-body-lotion'],
  },
]

export function ScentGuidePage() {
  const { products } = useStore()
  const [selectedMood, setSelectedMood] = useState(MOODS[0].id)

  const currentMood = MOODS.find((m) => m.id === selectedMood) || MOODS[0]
  const recommended = products.filter((p) => currentMood.matchIds.includes(p.id))

  return (
    <div className="overflow-x-hidden">
      <section className="relative border-b border-[#E5D3C2] bg-gradient-to-br from-[#F7EDE3] via-[#EFE0D2] to-[#E2C9B5] py-14">
        <LuxuryBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5683C]">
            <Sparkles className="h-3.5 w-3.5" />
            Olfactory Consultation
          </div>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#3A2417] sm:text-5xl">
            Find Your Signature Scent
          </h1>
          <p className="mt-3 text-sm text-[#593B29] sm:text-base">
            Select the mood you wish to wear on your skin and explore our matched Eau de Parfums
            and layering partners.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {MOODS.map((mood) => {
            const active = mood.id === selectedMood
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => setSelectedMood(mood.id)}
                className={`rounded-3xl border p-6 text-left transition-all duration-300 ${
                  active
                    ? 'border-[#B5683C] bg-[#3A2417] text-[#FBF6F1] shadow-xl'
                    : 'border-[#E5D3C2] bg-[#FDF9F5] text-[#3A2417] hover:-translate-y-1 hover:border-[#B5683C]'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    active ? 'text-[#E8BC96]' : 'text-[#B5683C]'
                  }`}
                >
                  {mood.accord}
                </span>
                <h2 className="mt-1 font-display text-2xl font-medium">{mood.title}</h2>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    active ? 'text-[#EAD7C6]' : 'text-[#63422F]'
                  }`}
                >
                  {mood.desc}
                </p>
              </button>
            )
          })}
        </div>

        <div className="mt-12 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
              Tailored Match • {currentMood.accord}
            </p>
            <h3 className="mt-1 font-display text-3xl font-medium text-[#3A2417]">
              Recommended for You
            </h3>
          </div>
          <Link
            to="/category/fragrance"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#3A2417] uppercase hover:underline"
          >
            All Fragrances <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
