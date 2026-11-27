import { ArrowRight, Award, Droplets, HeartHandshake, Leaf, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LisheWordmark } from '../components/BrandIcons'
import { LuxuryBackdrop } from '../components/LuxuryBackdrop'
import { Reveal } from '../components/Motion'

export function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Editorial Hero */}
      <section className="relative border-b border-[#E5D3C2] bg-gradient-to-br from-[#F7EDE3] via-[#EFE0D2] to-[#E2C9B5] py-16 lg:py-24">
        <LuxuryBackdrop variant="section" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B5683C]">
            The Story of Our Maison
          </p>
          <div className="mt-4 flex justify-center">
            <LisheWordmark />
          </div>
          <h1 className="mt-5 font-display text-4xl font-medium text-[#3A2417] sm:text-6xl">
            Perfumery &amp; Beauty Composed in Soft Light
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-display text-2xl italic text-[#593B29]">
            &ldquo;Look good. Feel beautiful.&rdquo;
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#593B29] sm:text-base">
            Founded with a reverence for unhurried French maceration and luminous botanical skincare,
            LISHÉ BEAUTY CO. bridges haute parfumerie with everyday rituals across Fragrance,
            Skincare, Haircare, Bodycare, and Makeup.
          </p>
        </div>
      </section>

      {/* Craft Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#DEC6B2] bg-[#EAD6C5] p-3 shadow-xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/real-amber-faceted.jpg"
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              >
                <source src="/videos/lishe-campaign.mp4" type="video/mp4" />
              </video>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B5683C]">
              Our Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
              Why Six Weeks of Cold Maceration Changes Everything
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#593B29]">
              Mass-market scents are blended and bottled within days, leaving sharp alcohol edges on
              the skin. At LISHÉ, every batch of Damask rose absolute, Florentine orris butter, and
              Madagascar vanilla rests in dark glass for six full weeks so each molecule marries into
              a velvety, seamless aura.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                {
                  icon: Droplets,
                  title: '20–28% Oil Concentration',
                  desc: 'High-extrait longevity without heavy synthetic fixatives.',
                },
                {
                  icon: Leaf,
                  title: 'Botanical First',
                  desc: 'Organic Damask rose hydrosol, squalane, and cold-pressed oils.',
                },
                {
                  icon: HeartHandshake,
                  title: '100% Cruelty-Free',
                  desc: 'Paraben-free, phthalate-free, and IFRA safety certified.',
                },
                {
                  icon: Award,
                  title: 'Small-Batch Atelier',
                  desc: 'Hand-finished flacons inspected before ribbon wrapping.',
                },
              ].map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#E5D3C2] bg-[#FDF9F5] p-4"
                  >
                    <Icon className="h-5 w-5 text-[#B5683C]" />
                    <h3 className="mt-2 font-display text-lg font-medium text-[#3A2417]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#63422F]">{pillar.desc}</p>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand Journey Banner */}
      <section className="border-y border-[#E5D3C2] bg-[#F4E8DC]/75 py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Sparkles className="mx-auto h-6 w-6 text-[#B5683C]" />
          <h2 className="mt-3 font-display text-3xl font-medium text-[#3A2417] sm:text-4xl">
            From Morning Ritual to Evening Sillage
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#593B29]">
            Whether you begin with our Rosewater Luminous Crème, layer Nectar Silk Body Lotion, or
            mist LISHÉ Signature Eau de Parfum before stepping out—every texture and scent note is
            harmonized to work together.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/scent-guide"
              className="btn-lishe-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
            >
              Take the Scent Finder <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/shop"
              className="btn-lishe-outline inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
            >
              Explore All Creations
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
