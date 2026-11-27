import { Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { InstagramIcon, LisheWordmark } from './BrandIcons'

export function Footer() {
  const { notify } = useStore()
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    notify('Welcome to the LISHÉ Privé list. Enjoy code WELCOME15 for 15% off.', 'success')
    setEmail('')
  }

  return (
    <footer className="border-t border-[#E5D5C4] bg-[#EFE3D6] text-[#3A2618]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <LisheWordmark compact />
            <p className="mt-3 font-display text-xl italic text-[#5B402D]">
              Look good. Feel beautiful.
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6D503C]">
              A modern fragrance and beauty atelier crafting sunlit Eau de Parfums, rosewater
              skincare, and silk layering rituals designed to linger effortlessly.
            </p>
            <div className="mt-5 flex items-center gap-3 text-xs text-[#5B402D]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C1AE] bg-[#F8F1EA] px-3 py-1">
                <InstagramIcon className="h-3.5 w-3.5" />
                @lishe.beauty • 287K
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C1AE] bg-[#F8F1EA] px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" />
                Cruelty-Free
              </span>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6D503C]">
              Collections
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link to="/category/fragrance" className="hover:underline">
                  Fragrance
                </Link>
              </li>
              <li>
                <Link to="/category/skincare" className="hover:underline">
                  Skincare
                </Link>
              </li>
              <li>
                <Link to="/category/haircare" className="hover:underline">
                  Haircare
                </Link>
              </li>
              <li>
                <Link to="/category/bodycare" className="hover:underline">
                  Bodycare
                </Link>
              </li>
              <li>
                <Link to="/category/makeup" className="hover:underline">
                  Makeup
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care & Maison */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6D503C]">
              The Maison
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link to="/about" className="hover:underline">
                  About LISHÉ
                </Link>
              </li>
              <li>
                <Link to="/scent-guide" className="hover:underline">
                  Scent Finder Guide
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="hover:underline">
                  Client Feedback
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 font-medium text-[#3A2618] hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6D503C]">
              Join LISHÉ Privé
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-[#6D503C]">
              Receive early access to private extraits, limited discovery coffrets, and 15% off
              your first atelier order.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A6A52]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-[#D7C0AC] bg-[#FBF7F3] py-2.5 pl-9 pr-4 text-xs text-[#3A2618] placeholder-[#9D826E] focus:border-[#3A2618] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#3A2618] px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#FBF7F3] uppercase transition-colors hover:bg-[#513726]"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#DECAB7] pt-6 text-[11px] text-[#7A5E4B] sm:flex-row">
          <p>© {new Date().getFullYear()} LISHÉ BEAUTY CO. All rights reserved.</p>
          <p>www.lishebeauty.com • Crafted for Fine Perfumery &amp; Ritual Beauty</p>
        </div>
      </div>
    </footer>
  )
}
