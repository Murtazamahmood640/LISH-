import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { LuxuryBackdrop } from '../components/LuxuryBackdrop'
import { useStore } from '../context/StoreContext'
import { api } from '../lib/api'

export function ContactPage() {
  const { notify } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('Fragrance Consultation')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.submitInquiry({ name, email, topic, message })
      setSent(true)
      setName('')
      setEmail('')
      setMessage('')
      notify('Your inquiry was received by our Atelier Concierge.', 'success')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to send message', 'error')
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
            Atelier Concierge
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#3A2417] sm:text-5xl">
            Contact LISHÉ BEAUTY CO.
          </h1>
          <p className="mt-3 text-sm text-[#593B29] sm:text-base">
            Bespoke fragrance consultations, private bridal gifting, order care, or boutique
            inquiries—our perfumery specialists are delighted to assist.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5D3C2] bg-[#FDF9F5] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2E2D4] text-[#B5683C]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#3A2417]">
                    Flagship Fragrance Atelier
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#63422F]">
                    418 Mercer Street, SoHo
                    <br />
                    New York, NY 10013
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E5D3C2] bg-[#FDF9F5] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2E2D4] text-[#B5683C]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#3A2417]">
                    Concierge &amp; Press
                  </h2>
                  <p className="mt-1 text-xs text-[#63422F]">concierge@lishebeauty.com</p>
                  <p className="mt-0.5 text-xs text-[#63422F]">atelier@lishebeauty.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E5D3C2] bg-[#FDF9F5] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2E2D4] text-[#B5683C]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#3A2417]">
                    Client Line &amp; Hours
                  </h2>
                  <p className="mt-1 text-xs text-[#63422F]">+1 (212) 555-0199</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#8A6A52]">
                    <Clock className="h-3.5 w-3.5" /> Mon–Sat: 10:00 AM – 7:00 PM EST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Concierge Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#DFC7B3] bg-[#FDF9F5] p-6 shadow-sm sm:p-8">
              {sent ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#6F8B58]" />
                  <h2 className="mt-4 font-display text-3xl text-[#3A2417]">Message Received</h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#63422F]">
                    Thank you for reaching out to LISHÉ BEAUTY CO. A fragrance specialist will reply
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-lishe-outline mt-6 rounded-full px-6 py-2.5 text-xs font-semibold uppercase"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-3xl font-medium text-[#3A2417]">
                    Send an Atelier Inquiry
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#3A2417]">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Soraya Mansoor"
                        className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm focus:border-[#3A2417] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#3A2417]">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="soraya@example.com"
                        className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm focus:border-[#3A2417] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3A2417]">
                      Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm focus:border-[#3A2417] focus:outline-none"
                    >
                      <option>Fragrance Consultation</option>
                      <option>Order &amp; Shipping Support</option>
                      <option>Bridal &amp; Custom Gifting</option>
                      <option>Wholesale &amp; Boutique Partnerships</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3A2417]">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the scents, notes, or order details you need help with..."
                      className="w-full rounded-xl border border-[#DECAB7] bg-[#FBF6F1] px-4 py-2.5 text-sm focus:border-[#3A2417] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-lishe-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
