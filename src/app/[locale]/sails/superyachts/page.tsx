import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Superyacht Sails',
  description: 'Bespoke grand-scale sails for superyachts and megayachts. Wilfer Sails — precision at any scale.',
}

export default function SuperyachtsPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <section className="bg-gradient-navy py-24 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-label mb-4">Sails / Superyachts</p>
          <h1 className="font-serif text-5xl font-bold text-white md:text-6xl mb-6">Superyacht Sails</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Grand-scale bespoke sails engineered to the exacting requirements of superyachts and megayachts.
            Every millimetre calculated. Every panel hand-finished.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 space-y-10">
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4">Precision at Any Scale</h2>
            <p className="text-slate-body leading-relaxed">
              Our 45,000 m² factory floor and skilled workforce can accommodate sails of any size. From
              65-metre ketch rigs to 100-metre staysail configurations, Wilfer Sails brings the same
              attention to detail that defines our OEM work to every superyacht commission.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900 mb-4">Custom Specification</h2>
            <p className="text-slate-body leading-relaxed">
              Every superyacht sail begins with a detailed brief from your captain, rigger, or naval architect.
              We work from your sail plan drawings, specifying materials, cut, reinforcement, and hardware
              in close collaboration before a single panel is cut.
            </p>
          </div>
          <div className="bg-sail-cream p-8">
            <p className="font-serif text-xl font-bold text-navy-900 mb-3">
              {/* TODO: Add superyacht portfolio images and client references when approved */}
              Portfolio available upon request
            </p>
            <p className="text-slate-body text-sm">
              Contact us to discuss your superyacht programme and request our superyacht sail portfolio.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-serif text-2xl font-bold text-white">Enquire about your superyacht programme.</p>
          <Link href="/contact" className="btn-primary">Contact Us <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
